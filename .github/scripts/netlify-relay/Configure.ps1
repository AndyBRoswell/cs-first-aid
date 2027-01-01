#requires -Version 7.4
<#
.NOTES
  AI usage:
    - model: GPT-6.3 Astra persistent
      client: Codex CLI
      role: Software
#>

# Run locally for initial setup or key rotation. Normal site deployments never run this script.
# Supply the Worker entry point at the path specified by "main" in wrangler.jsonc.
$ErrorActionPreference = 'Stop'
Set-StrictMode -Version Latest
$PSNativeCommandUseErrorActionPreference = $true

# Use the same Netlify site and Cloudflare account as the website deployment workflow.
$repo = 'AndyBRoswell/cs-first-aid'
$site = gh variable get NETLIFY_SITE_ID --repo $repo --json value --jq .value
$account = gh variable get CLOUDFLARE_ACCOUNT_ID --repo $repo --json value --jq .value
if (-not $site -or -not $account) { throw 'Set NETLIFY_SITE_ID and CLOUDFLARE_ACCOUNT_ID in GitHub first.' }

# Netlify needs two HTTP POST notifications for this relay, one for "Deploy succeeded" and one for "Deploy failed".
# Netlify signs both notifications with the same symmetric key using HS256 (HMAC-SHA256).
# The Cloudflare Worker uses it to verify the JSON Web Signature (JWS) on each POST to /webhook.
# This lets the Worker check that the notification came from Netlify. Keep the key private because anyone with it can sign notifications.
# https://docs.netlify.com/deploy/deploy-notifications/#payload-signature
$secret = Read-Host -MaskInput 'Paste one JWS secret (32+ random characters) for the Netlify webhooks "Deploy succeeded" and "Deploy failed"'
if ($secret.Trim().Length -lt 32) { throw 'Use a random JWS secret of at least 32 characters.' }

# Each run rotates the separate bearer token that GitHub Actions uses for GET /wait.
$token = [Convert]::ToHexString([Security.Cryptography.RandomNumberGenerator]::GetBytes(32))

Push-Location -LiteralPath (Join-Path $PSScriptRoot '../../..')
try {
  $env:CLOUDFLARE_ACCOUNT_ID = $account

  # Wrangler 4.177.0 requires a path for deploy --secrets-file. It treats "-" as a filename and has no stdin mode for this flag.
  # To deploy code and secrets together, we let process environment variables override the blank values in secrets.env.
  # https://developers.cloudflare.com/workers/configuration/secrets/#upload-secrets-alongside-code
  $env:NETLIFY_WEBHOOK_SECRET = $secret
  $env:NETLIFY_WAIT_TOKEN = $token
  pnpm exec wrangler deploy --config (Join-Path $PSScriptRoot 'wrangler.jsonc') `
    --var "NETLIFY_SITE_ID:$site" --secrets-file (Join-Path $PSScriptRoot 'secrets.env')
}
finally {
  # Clear Wrangler's environment variables before launching gh.
  $env:NETLIFY_WEBHOOK_SECRET = $null
  $env:NETLIFY_WAIT_TOKEN = $null
  $env:CLOUDFLARE_ACCOUNT_ID = $null
  Pop-Location
}

# If the Worker name in wrangler.jsonc or the account's workers.dev subdomain changes,
# update this URL and both Netlify notifications. Redeploying the Worker keeps the same URL.
# https://developers.cloudflare.com/workers/configuration/routing/workers-dev/#configure-workersdev
$url = 'https://cs-first-aid-netlify-relay.andyroswellrr.workers.dev'

# Pass the token to gh over stdin. Actions appends /wait to the base URL, while Netlify needs /webhook.
$token | gh secret set NETLIFY_WAIT_TOKEN --repo $repo
gh variable set NETLIFY_RELAY_URL --repo $repo --body $url
Write-Host 'In Netlify, open Project configuration > Notifications > Deploy notifications.'
Write-Host 'Configure one HTTP POST request for "Deploy succeeded" and another for "Deploy failed".'
Write-Host "Use $url/webhook and the JWS secret you entered here for both requests."
