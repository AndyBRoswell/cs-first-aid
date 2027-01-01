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

# Upload the tested files with index.html at the ZIP root. Netlify can return a deploy ID while it is still processing the ZIP.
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

if ($deploy.id -cnotmatch '\A[A-Za-z0-9_-]{1,128}\z') { throw 'Netlify did not return a valid deployment ID.' }
$deploy_id = $deploy.id
$final_states = 'ready', 'error', 'rejected', 'canceled', 'failed'

# The runner has no public callback URL. The Worker receives Netlify's signed POST and answers this one outbound request, even if the notification arrived first.
# https://docs.netlify.com/deploy/deploy-notifications/#http-post-request
if ($deploy.state -notin $final_states) {
  try {
    & (Join-Path $PSScriptRoot 'Require environment variables.ps1') -Name 'NETLIFY_RELAY_URL', 'NETLIFY_WAIT_TOKEN'
    $relay = [uri]$env:NETLIFY_RELAY_URL
    if ($relay.Scheme -ne 'https' -or $relay.PathAndQuery -ne '/' -or $relay.UserInfo -or $relay.Fragment) {
      throw 'Expected an HTTPS origin for NETLIFY_RELAY_URL.'
    }

    # Keep the Netlify API token on api.netlify.com. The relay times out after 270 seconds.
    $result = Invoke-RestMethod -Method Get -Uri "$($relay.AbsoluteUri)wait?id=$deploy_id" `
      -Headers @{ Authorization = "Bearer $env:NETLIFY_WAIT_TOKEN" } -MaximumRedirection 0 `
      -ConnectionTimeoutSeconds 300 -OperationTimeoutSeconds 300
    if ($result.id -cne $deploy_id -or $result.state -notin $final_states) {
      throw 'Unexpected Netlify relay response.'
    }
    $deploy = $result
  }
  catch {
    if ([string]::IsNullOrWhiteSpace($env:GITHUB_OUTPUT)) { throw }
    $warning = "No verified webhook for Netlify deploy $deploy_id."
    if ($_.Exception -is [Microsoft.PowerShell.Commands.HttpResponseException]) {
      $status = [int]$_.Exception.Response.StatusCode
      $warning += " The relay returned HTTP $status."
      # Only include the Worker's missing-settings message in the public Actions log.
      $detail = $_.ErrorDetails?.Message
      if ($status -eq 503 -and $detail -cmatch '\ANetlify relay unavailable\. Set [A-Z0-9_, ]+ in the Worker configuration\.\z') {
        $warning += " $detail"
      }
    }
    Write-Host "::warning::$warning Will check Netlify once after the other deployments."
    "deploy_id_to_verify=$deploy_id" | Add-Content -LiteralPath $env:GITHUB_OUTPUT
    return
  }
}
if ($deploy.state -ne 'ready') {
  throw "Netlify deployment $deploy_id failed with state '$($deploy.state)'."
}
Write-Host "Netlify deployment $deploy_id is ready."
