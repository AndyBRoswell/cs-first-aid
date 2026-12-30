#requires -Version 7.4
<#
.NOTES
  AI usage:
    - model: GPT-6
      client: Codex CLI
      role: Software
#>

# Run locally for initial setup or key rotation. Normal site deployments never run this script.
$ErrorActionPreference = 'Stop'
Set-StrictMode -Version Latest
$PSNativeCommandUseErrorActionPreference = $true

$repo = 'AndyBRoswell/cs-first-aid'
$site = gh variable get NETLIFY_SITE_ID --repo $repo --json value --jq .value
$account = gh variable get CLOUDFLARE_ACCOUNT_ID --repo $repo --json value --jq .value
if (-not $site -or -not $account) { throw 'Set NETLIFY_SITE_ID and CLOUDFLARE_ACCOUNT_ID in GitHub first.' }

$secret = Read-Host -MaskInput 'Paste the random JWS secret for both Netlify deploy notifications'
if ($secret.Trim().Length -lt 32) { throw 'Use a random JWS secret of at least 32 characters.' }
$token = [Convert]::ToHexString([Security.Cryptography.RandomNumberGenerator]::GetBytes(32))

$temp = [IO.Directory]::CreateTempSubdirectory('netlify-relay-')
$keys = Join-Path $temp.FullName 'secrets.json'
$output = Join-Path $temp.FullName 'wrangler.jsonl'
$previous_account = $env:CLOUDFLARE_ACCOUNT_ID
$previous_output = $env:WRANGLER_OUTPUT_FILE_PATH
Push-Location -LiteralPath (Join-Path $PSScriptRoot '../../..')
try {
  $env:CLOUDFLARE_ACCOUNT_ID = $account
  $env:WRANGLER_OUTPUT_FILE_PATH = $output
  @{ NETLIFY_WEBHOOK_SECRET = $secret; NETLIFY_WAIT_TOKEN = $token } |
    ConvertTo-Json | Set-Content -LiteralPath $keys -Encoding utf8NoBOM
  pnpm exec wrangler deploy --config (Join-Path $PSScriptRoot 'wrangler.jsonc') `
    --var "NETLIFY_SITE_ID:$site" --secrets-file $keys

  $deployment = Get-Content -LiteralPath $output | ConvertFrom-Json |
    Where-Object { $_.type -eq 'deploy' } | Select-Object -Last 1
  $url = $deployment.targets | Where-Object { $_ -match '^https://cs-first-aid-netlify-relay\.[a-z0-9-]+\.workers\.dev$' } | Select-Object -First 1
  if (-not $url) { throw 'Wrangler did not return the expected workers.dev URL.' }

  $token | gh secret set NETLIFY_WAIT_TOKEN --repo $repo
  gh variable set NETLIFY_RELAY_URL --repo $repo --body $url
  Write-Host "Set both Deploy succeeded and Deploy failed notifications to $url/webhook in Netlify."
}
finally {
  Pop-Location
  $env:CLOUDFLARE_ACCOUNT_ID = $previous_account
  $env:WRANGLER_OUTPUT_FILE_PATH = $previous_output
  [IO.File]::Delete($keys)
  [IO.File]::Delete($output)
  $temp.Delete()
}
