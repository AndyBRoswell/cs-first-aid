<#
.NOTES
  AI usage:
    - model: GPT-6.3 Astra persistent
      client: Codex CLI
      role: Software
#>

$ErrorActionPreference = 'Stop'
Set-StrictMode -Version Latest

& (Join-Path $PSScriptRoot 'Require environment variables.ps1') -Name 'NETLIFY_AUTH_TOKEN', 'NETLIFY_DEPLOY_ID'

# GitHub Actions uploads the built site from apps/main/dist to Netlify as netlify.zip.
# Netlify can still fail to publish the site. If the webhook is unavailable, check the deployment status once via the API.
# https://docs.netlify.com/api-and-cli-guides/api-guides/get-started-with-api/#poll-for-deploy-state
$id = $env:NETLIFY_DEPLOY_ID
$deploy = Invoke-RestMethod -Method Get -Uri "https://api.netlify.com/api/v1/deploys/$([uri]::EscapeDataString($id))" `
  -Headers @{ Authorization = "Bearer $env:NETLIFY_AUTH_TOKEN" } `
  -ConnectionTimeoutSeconds 30 -OperationTimeoutSeconds 30
if ($deploy.id -cne $id -or $deploy.state -ne 'ready') {
  throw "Netlify did not confirm deploy $id as ready (state '$($deploy.state)')."
}
Write-Host "Netlify deployment $id is ready."
