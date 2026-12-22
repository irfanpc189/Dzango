param(
  [int]$Port = 3189,
  [switch]$DefaultDist,
  [switch]$Probe,
  [switch]$Record
)

$ErrorActionPreference = 'Stop'
Push-Location (Join-Path $PSScriptRoot ../..)
$preview = $null
try {
  $env:DZONGA_LOCAL_DIST = if ($DefaultDist) { '0' } else { '1' }
  $buildId = if ($DefaultDist) { '.next/BUILD_ID' } else { '.cache/phase7-local/BUILD_ID' }
  $env:DZONGA_BASE_URL = "http://127.0.0.1:$Port"
  $socket = [System.Net.Sockets.TcpClient]::new()
  try {
    try { $socket.Connect('127.0.0.1', $Port) }
    catch [System.Net.Sockets.SocketException] {
      if ($_.Exception.SocketErrorCode -ne 'ConnectionRefused') { throw }
    }
    if ($socket.Connected) { throw "Choose an unused port. Port $Port already has a listener." }
  } finally { $socket.Dispose() }
  if (!(Test-Path $buildId)) { throw "Build first with DZONGA_LOCAL_DIST=$env:DZONGA_LOCAL_DIST." }

  $preview = Start-Process node -ArgumentList 'node_modules/next/dist/bin/next','start','-H','127.0.0.1','-p',"$Port" -PassThru -WindowStyle Hidden
  curl.exe --noproxy '*' --silent --show-error --fail --retry 5 --retry-connrefused --max-time 5 --output NUL "$env:DZONGA_BASE_URL/"
  if ($LASTEXITCODE -or $preview.HasExited) { throw 'The fresh production preview failed its HTTP check.' }

  if ($Probe) {
    if (!(Test-Path 'scripts/tests/stabilization-probe.mjs')) { throw 'The optional local stabilization probe is unavailable. Omit -Probe to run the tracked suite.' }
    if ($Record) {
      $env:DZONGA_RECORD = '1'
    } else {
      $env:DZONGA_RECORD = '0'
    }
    node scripts/tests/stabilization-probe.mjs
  } else {
    npm run test:e2e
  }
  exit $LASTEXITCODE
} finally {
  if ($preview -and !$preview.HasExited) { Stop-Process -Id $preview.Id }
  Pop-Location
}
