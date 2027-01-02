$ErrorActionPreference='Stop'
Set-Location $PSScriptRoot
& "$PSScriptRoot\restore.ps1"
[Console]::OutputEncoding = [Text.UTF8Encoding]::new($false)
New-Item -ItemType Directory -Force bin | Out-Null
Write-Output "Studio 및 보조 도구 빌드"
function Build-Binary($name,[string[]]$refs,[string[]]$sources){
& C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe /nologo /platform:x64 /target:winexe /codepage:65001 /r:System.Management.dll /r:System.Drawing.dll /r:System.Windows.Forms.dll "/out:$name.exe" @refs StudioVersion.cs @sources
if($LASTEXITCODE){throw $name}}
Build-Binary bin\Studio @('/win32icon:Resources\Studio.ico','/resource:Resources\Tray.ico,NKP02.Tray.ico','/r:System.Web.Extensions.dll','/r:System.Runtime.dll','/r:System.Runtime.WindowsRuntime.dll','/r:C:\Windows\System32\WinMetadata\Windows.Graphics.winmd','/r:C:\Windows\System32\WinMetadata\Windows.Foundation.winmd','/r:C:\Windows\System32\WinMetadata\Windows.Media.winmd','/r:C:\Windows\System32\WinMetadata\Windows.Storage.winmd','/r:C:\Windows\System32\WinMetadata\Windows.ApplicationModel.winmd','/r:C:\Windows\System32\WinMetadata\Windows.System.winmd','/r:Microsoft.Web.WebView2.Core.dll','/r:Microsoft.Web.WebView2.WinForms.dll') @('Studio.cs','ThemeClips.cs','WindowCapture.cs','Mixer.cs','Audio.cs','Music.cs','App.cs','StudioLog.cs','StudioUpdate.cs','AppUpdate.cs','Sources.cs','Link.cs','Direction.cs','Hud.cs','Sensors.cs')
Build-Binary bin\Hardware '/r:lib\LibreHardwareMonitorLib.dll' 'Hardware.cs'
Build-Binary bin\FpsBridge @('/r:C:\Windows\Microsoft.NET\Framework64\v4.0.30319\netstandard.dll','/r:Microsoft.Diagnostics.Tracing.TraceEvent.dll','/r:Microsoft.Diagnostics.FastSerialization.dll') 'FpsBridge.cs'
Build-Binary bin\InstallDisplay @() 'Install.cs'
Write-Output "설치 파일에 포함할 자료 압축"
New-Item -ItemType Directory -Force package/app,package/tools/hw,dist|Out-Null
$uiPath=Join-Path $PSScriptRoot 'package/app/ui'
if(Test-Path -LiteralPath $uiPath){
    if((Resolve-Path -LiteralPath $uiPath).Path -ne $uiPath.Replace('/','\')){throw $uiPath}
    Remove-Item -LiteralPath $uiPath -Recurse -Force
}
Copy-Item ui,player -Destination package/app -Recurse -Force
Copy-Item bin/Studio.exe,Microsoft.Web.WebView2.*.dll,WebView2Loader.dll,LICENSE.txt,Resources/Lucide-LICENSE.txt,사용법.txt -Destination package/app
Copy-Item bin/FpsBridge.exe,bin/InstallDisplay.exe,vdd_settings.xml,Microsoft.Diagnostics.*.dll -Destination package/tools
Copy-Item bin/Hardware.exe package/tools/hw
$appRoot=(Resolve-Path package/app).Path
$manifest=@(Get-ChildItem $appRoot -File -Recurse | Where-Object {$_.Name -ne 'Uninstall.exe'} | ForEach-Object {$_.FullName.Substring($appRoot.Length+1)})
($manifest + @('Hardware.id','FPS.id','ffmpeg.exe')) | Set-Content bin/installed.txt -Encoding UTF8
Build-Binary bin\Uninstall @('/win32icon:Resources\Studio.ico','/r:Microsoft.CSharp.dll','/resource:bin\installed.txt,files') @('Integration.cs','RemoveStudio.cs','RemovalOptions.cs','SharedDrivers.cs')
Copy-Item bin/Uninstall.exe package/app -Force
Compress-Archive -Path package/* -DestinationPath payload.zip -Force
Write-Output "설치 프로그램 빌드"
$target = Join-Path $PSScriptRoot "dist\NKP02-Studio-Setup.exe"
$temporary = Join-Path $PSScriptRoot ("dist\setup-" + [guid]::NewGuid().ToString("N"))
try {
    Build-Binary $temporary @('/win32icon:Resources\Studio.ico','/r:System.IO.Compression.dll','/r:System.IO.Compression.FileSystem.dll','/r:Microsoft.CSharp.dll','/resource:payload.zip,payload') @('Setup.cs','Integration.cs','SetupWindow.cs')
    if ([IO.File]::Exists($target)) {
        [IO.File]::Replace("$temporary.exe", $target, "$temporary.bak")
        [IO.File]::Delete("$temporary.bak")
    } else {
        [IO.File]::Move("$temporary.exe", $target)
    }
} finally {
    if ([IO.File]::Exists("$temporary.exe")) { [IO.File]::Delete("$temporary.exe") }
}

(Get-FileHash -LiteralPath $target -Algorithm SHA256).Hash.ToLowerInvariant() + "  NKP02-Studio-Setup.exe" | Set-Content dist/SHA256SUMS.txt -Encoding ASCII
