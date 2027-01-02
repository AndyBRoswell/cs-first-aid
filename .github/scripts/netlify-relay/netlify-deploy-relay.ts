import { DurableObject } from 'cloudflare:workers'

const required_env_vars = ['NETLIFY_SITE_ID', 'NETLIFY_WEBHOOK_SECRET', 'NETLIFY_WAIT_TOKEN'] as const
const final_states = ['ready', 'error', 'failed', 'rejected', 'canceled'] as const
type State = typeof final_states[number]
type Deploy = { site_id?: string, id?: string, state?: string }

const encoder = new TextEncoder()
const decoder = new TextDecoder()

// Match the characters accepted by Deploy Netlify.ps1. Netlify specifies no maximum length for deploy.id.
// https://github.com/netlify/open-api/blob/d9d0dcda713f47b674d37f93949c8c3895f4226b/swagger.yml#L5437-L5443
const valid_id = (id: unknown): id is string => typeof id === 'string' && /^[A-Za-z0-9_-]+$/.test(id)
// Keep HTTP caches from reusing an error on retry. The webhook may have arrived after a timeout.
const error_response = (status: number, message: string) => new Response(message, { status, headers: { 'Cache-Control': 'no-store' } })
const from_Base64URL = (text: string) => Uint8Array.fromBase64(text, { alphabet: 'base64url' })

// Netlify encodes the UTF-8 JSON of the JWS header and payload as Base64URL strings.
// request.bytes() returns the webhook body's UTF-8 JSON bytes directly.
function parse_JSON_object(input: string | Uint8Array): Record<string, unknown> | null {
  let value
  try {
    const bytes = typeof input === 'string' ? from_Base64URL(input) : input // either base64-encoded or not
    value = JSON.parse(decoder.decode(bytes))
  } catch {
    return null
  }
  return value && typeof value === 'object' && !Array.isArray(value) ? value : null
}

// Verify Netlify's JSON Web Signature (JWS) before accepting the deploy notification.
// https://docs.netlify.com/deploy/deploy-notifications/#payload-signature
async function verified_deploy(request: Request, secret: string): Promise<Deploy | Response> {
  // All 3 JWS segments use unpadded Base64URL. The payload contains the issuer and a SHA-256 hash of the deploy JSON in the HTTP body.
  // The signature decodes to raw HMAC bytes for crypto.subtle.verify().
  // https://www.rfc-editor.org/rfc/rfc7515.html#section-3.1
  const jws = request.headers.get('X-Webhook-Signature')
  if (!jws) return error_response(403, 'Missing X-Webhook-Signature header. Set a JWS secret on the Netlify notification.')
  const parts = jws.split('.')
  if (parts.length !== 3 || parts.some(part => !/^[\w-]+$/.test(part) || part.length % 4 === 1)) {
    return error_response(403, 'Malformed X-Webhook-Signature header. Expected 3 Base64URL segments separated by dots.')
  }
  const [header, payload, signature] = parts

  // Netlify and the Worker share the secret used for HS256. Verify the original encoded header and payload, including the dot between them.
  const metadata = parse_JSON_object(header)
  if (!metadata) return error_response(403, 'The JWS header must decode to a JSON object.')
  if (metadata.alg !== 'HS256') return error_response(403, 'The JWS header must specify HS256 as the signing algorithm.')
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify'])
  if (!await crypto.subtle.verify('HMAC', key, from_Base64URL(signature), encoder.encode(header + '.' + payload))) {
    return error_response(403, "Invalid JWS signature. Check that the Netlify notification's JWS secret matches NETLIFY_WEBHOOK_SECRET on the Cloudflare Worker.")
  }

  // Check the signed claims only after verifying the signature.
  const claims = parse_JSON_object(payload)
  if (!claims) return error_response(403, 'The JWS payload must decode to a JSON object.')
  if (claims.iss !== 'netlify') return error_response(403, 'The JWS issuer (iss) must be "netlify".')
  if (typeof claims.sha256 !== 'string') return error_response(403, 'The JWS payload must include the sha256 hash of the request body.')

  // Hash the original HTTP body bytes before decoding the UTF-8 JSON.
  const body = await request.bytes()
  const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', body))
  if (hash.toHex() !== claims.sha256) return error_response(403, 'The request body does not match the SHA-256 hash in the JWS payload.')
  return parse_JSON_object(body) ?? error_response(403, 'The webhook body must be a JSON object.')
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    const missing = required_env_vars.filter(name => !env[name])
    if (missing.length) { return error_response(503, `Netlify relay unavailable. Set ${missing.join(', ')} in the Worker configuration.`) }

    // Netlify sends a signed POST with the deploy ID and final state when a deploy succeeds or fails.
    // publish() stores the state in the Durable Object for that ID and resolves pending wait() calls.
    if (request.method === 'POST' && url.pathname === '/webhook') {
      const deploy = await verified_deploy(request, env.NETLIFY_WEBHOOK_SECRET)
      if (deploy instanceof Response) return deploy
      if (deploy.site_id !== env.NETLIFY_SITE_ID) return error_response(403, 'Webhook site ID does not match NETLIFY_SITE_ID.')
      if (!valid_id(deploy.id)) return error_response(400, 'Missing or invalid deploy ID in the webhook.')
      const state = final_states.find(value => value === deploy.state)
      if (!state) {
        return error_response(400, `Received deploy state ${JSON.stringify(deploy.state)}. Expected one of ${final_states.join(', ')}.`)
      }
      await env.DEPLOYS.getByName(deploy.id).publish(state)
      return new Response(null, { status: 204 })
    }

    // If the ZIP upload returns a deploy ID but no final state, GitHub Actions sends a GET request for that ID.
    // If the deployment result arrived first, wait() reads the saved state from the same Durable Object.
    // Otherwise the GET stays open until the deployment result arrives or the wait times out. No polling is needed.
    if (request.method === 'GET' && url.pathname === '/wait') {
      const received = encoder.encode(request.headers.get('Authorization') ?? '')
      const expected = encoder.encode('Bearer ' + env.NETLIFY_WAIT_TOKEN)
      if (received.length !== expected.length || !crypto.subtle.timingSafeEqual(received, expected)) {
        return error_response(401, 'Missing or invalid bearer token. Check NETLIFY_WAIT_TOKEN.')
      }
      const id = url.searchParams.get('id')
      if (!valid_id(id)) return error_response(400, 'The id query parameter must contain a valid deploy ID.')
      const state = await env.DEPLOYS.getByName(id).wait()
      if (!state) return error_response(504, 'Timed out waiting for a verified Netlify webhook.')
      // Serving a cached result would skip the Worker's bearer token check on later requests for the same deploy ID.
      return Response.json({ id, state }, { headers: { 'Cache-Control': 'no-store' } })
    }

    return error_response(404, 'Unknown relay request. Use GET /wait or POST /webhook.')
  },
} satisfies ExportedHandler<Env & { NETLIFY_SITE_ID: string }>

export class Deployment extends DurableObject { // Worker instances share 1 object per deploy ID.
  #result = Promise.withResolvers<State>()

  async publish(state: State) {
    const storage = this.ctx.storage
    if (await storage.get('state')) return // Keep the 1st result (and its original expiry).
    await Promise.all([storage.put('state', state), storage.setAlarm(Date.now() + 10 * 60_000)])
    this.#result.resolve(state)
  }

  async wait() {
    const state = await this.ctx.storage.get<State>('state') // Stored results survive the release (hibernation/eviction) of the durable object.
    if (state) return state

    const timeout = Promise.withResolvers<null>() // Each wait times out independently.
    const timer = setTimeout(() => timeout.resolve(null), 270_000) // Leave 30s before Deploy Netlify.ps1 times out.
    return Promise.race([this.#result.promise, timeout.promise]).finally(() => clearTimeout(timer))
  }

  async alarm() {
    await this.ctx.storage.deleteAll() // Expire the result 10 minutes after the 1st webhook.
    this.#result = Promise.withResolvers<State>() // Avoid reusing a resolved promise.
  }
}
