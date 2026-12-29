<#
.NOTES
  AI usage:
    - model: GPT-6.3 Astra persistent
      client: Codex CLI
      role: Software
#>

$ErrorActionPreference = 'Stop'
Set-StrictMode -Version Latest

& (Join-Path $PSScriptRoot 'Require environment variables.ps1') -Name @(
  'NETLIFY_AUTH_TOKEN'
  'NETLIFY_SITE_ID'
  'RUNNER_TEMP'
)

$public = [IO.Path]::GetFullPath('../../apps/main/dist', $PSScriptRoot)
if (-not [IO.File]::Exists((Join-Path $public 'index.html'))) { throw "Missing built home page in $public." }

$api = 'https://api.netlify.com/api/v1'
$site_id = [uri]::EscapeDataString($env:NETLIFY_SITE_ID)
$request = @{
  Headers = @{ Authorization = "Bearer $env:NETLIFY_AUTH_TOKEN" }
  ConnectionTimeoutSeconds = 30
  OperationTimeoutSeconds = 120
}

# Upload the tested files with index.html at the ZIP root.
# Netlify can return a deploy ID while it is still processing the ZIP.
# https://docs.netlify.com/api-and-cli-guides/api-guides/get-started-with-api/#zip-file-method
$archive = Join-Path $env:RUNNER_TEMP 'netlify.zip'
[IO.File]::Delete($archive)
try {
  [IO.Compression.ZipFile]::CreateFromDirectory($public, $archive, [IO.Compression.CompressionLevel]::Optimal, $false)
  $deploy = Invoke-RestMethod @request -Method Post -Uri "$api/sites/$site_id/deploys" -ContentType 'application/zip' -InFile $archive
}
finally {
  [IO.File]::Delete($archive)
}

if ([string]::IsNullOrWhiteSpace($deploy.id)) { throw 'Netlify did not return a deployment ID.' }
$deploy_id = [uri]::EscapeDataString($deploy.id)

# The workflow's final deployment check uses this step's outcome.
# Netlify sends webhooks as separate POST requests. This runner has no public callback URL.
# A Netlify Function would still need to relay the result to this step by deploy ID.
# GitHub's repository_dispatch starts a separate workflow run.
# https://docs.netlify.com/deploy/deploy-notifications/#http-post-request
# https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#repository_dispatch
#
# The status endpoint has no documented long-poll option.
# Poll until Netlify reports 'ready', which means the deploy is live.
# https://docs.netlify.com/api-and-cli-guides/api-guides/get-started-with-api/#poll-for-deploy-state
$deadline = [DateTime]::UtcNow.AddMinutes(5)
while ($deploy.state -ne 'ready') {
  if ($deploy.state -in 'error', 'rejected', 'canceled', 'failed') {
    throw "Netlify deployment $deploy_id failed with state '$($deploy.state)'."
  }
  if ([DateTime]::UtcNow -ge $deadline) { throw "Timed out waiting for Netlify deployment $deploy_id." }
  Start-Sleep -Seconds 3
  $deploy = Invoke-RestMethod @request -Method Get -Uri "$api/deploys/$deploy_id"
}
Write-Host "Netlify deployment $deploy_id is ready."
