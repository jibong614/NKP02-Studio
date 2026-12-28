$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
Add-Type -AssemblyName System.IO.Compression.FileSystem
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

function Restore-Archive($url, $sha256, $files) {
    $missing = @($files.Keys | Where-Object { !(Test-Path -LiteralPath $files[$_] -PathType Leaf) })
    if (!$missing.Count) { return }

    $temp = [IO.Path]::GetTempFileName()
    try {
        Write-Output "Downloading $url"
        $client = New-Object Net.WebClient
        try {
            $client.Headers['User-Agent'] = 'NKP02-Studio'
            $client.DownloadFile($url, $temp)
        } finally { $client.Dispose() }

        if ((Get-FileHash -LiteralPath $temp -Algorithm SHA256).Hash -ne $sha256) {
            throw "Unexpected SHA256 for $url"
        }
        $zip = [IO.Compression.ZipFile]::OpenRead($temp)
        try {
            foreach ($name in $missing) {
                $entry = $zip.GetEntry($name)
                if (!$entry) { throw "Missing archive entry: $name" }
                $destination = Join-Path $PSScriptRoot $files[$name]
                [IO.Directory]::CreateDirectory([IO.Path]::GetDirectoryName($destination)) | Out-Null
                [IO.Compression.ZipFileExtensions]::ExtractToFile($entry, $destination, $false)
            }
        } finally { $zip.Dispose() }
    } finally { [IO.File]::Delete($temp) }
}

Restore-Archive 'https://api.nuget.org/v3-flatcontainer/microsoft.web.webview2/1.0.4402.50/microsoft.web.webview2.1.0.4402.50.nupkg' 'CE932A5FC2E49A050839434EEC3D31F8FF0B7CB8E2FFCC79CB541B256F4B1F2B' @{
    'lib/net462/Microsoft.Web.WebView2.Core.dll' = 'Microsoft.Web.WebView2.Core.dll'
    'lib/net462/Microsoft.Web.WebView2.WinForms.dll' = 'Microsoft.Web.WebView2.WinForms.dll'
    'lib/net462/Microsoft.Web.WebView2.Wpf.dll' = 'Microsoft.Web.WebView2.Wpf.dll'
    'build/native/x64/WebView2Loader.dll' = 'WebView2Loader.dll'
}
Restore-Archive 'https://api.nuget.org/v3-flatcontainer/microsoft.diagnostics.tracing.traceevent/3.1.13/microsoft.diagnostics.tracing.traceevent.3.1.13.nupkg' '22E45582759566CA70A850A3B13A5B79DABCFF629511D6D31ACFFF53D0534CAC' @{
    'lib/netstandard2.0/Microsoft.Diagnostics.Tracing.TraceEvent.dll' = 'Microsoft.Diagnostics.Tracing.TraceEvent.dll'
    'lib/netstandard2.0/Microsoft.Diagnostics.FastSerialization.dll' = 'Microsoft.Diagnostics.FastSerialization.dll'
}
Restore-Archive 'https://github.com/LibreHardwareMonitor/LibreHardwareMonitor/releases/download/v0.9.6/LibreHardwareMonitor.zip' '086D9F1B5A99E643EDC2CFAAAC16051685B551E4C5AC0B32A57C58C0E529C001' @{
    'LibreHardwareMonitorLib.dll' = 'lib/LibreHardwareMonitorLib.dll'
}
