param([switch]$ReuseWeb)
$ErrorActionPreference = 'Stop'
$repo = Split-Path -Parent $PSScriptRoot
$stage = Join-Path $repo 'build/35mm-win-x64'
$assets = Join-Path $PSScriptRoot 'web'
Push-Location $repo
try {
    if (!$ReuseWeb) {
        pnpm.cmd run build
        if ($LASTEXITCODE -ne 0) { throw 'Falha ao compilar a interface.' }
    }

    $web = Join-Path $stage 'stremio-cinema-web'
    New-Item -ItemType Directory -Path $web -Force | Out-Null
    $index = Get-Content 'build/index.html' -Raw
    $version = [regex]::Match($index, '([a-f0-9]{40})/scripts/main\.js').Groups[1].Value
    if (!$version) { throw 'Não foi possível identificar os arquivos da interface.' }
    node 35mm/player/verify.cjs "build/$version/scripts"
    if ($LASTEXITCODE -ne 0) { throw 'Falha na verificação das dependências do player.' }
    Copy-Item -Path ('build/' + $version),'build/index.html','build/images','build/fonts','build/favicons','build/manifest.json','build/service-worker.js','build/workbox-*.js' -Destination $web -Recurse -Force
    Copy-Item -Path "$assets/*" -Destination $web -Force
    dotnet publish '35mm/launcher/Film35.csproj' -c Release -o 'build/35mm-launcher'
    if ($LASTEXITCODE -ne 0) { throw 'Falha ao compilar o launcher.' }

    Copy-Item -LiteralPath 'build/35mm-launcher/35mm.exe','LICENSE.md','NOTICES.md','35mm/notices' -Destination $stage -Recurse -Force
    Compress-Archive -Path "$stage/*" -DestinationPath 'build/35mm-win-x64.zip' -Force
    # Legacy bootstraps validate the original file names. Keep these out of new installations.
    $bridge = Join-Path $repo 'build/35mm-bridge'
    New-Item -ItemType Directory -Force -Path $bridge | Out-Null
    Copy-Item -Path "$stage/*" -Destination $bridge -Recurse -Force
    Copy-Item "$web/35mm.mp4" "$bridge/stremio-cinema-web/horizonte.mp4" -Force
    & "$env:WINDIR/Microsoft.NET/Framework64/v4.0.30319/csc.exe" /nologo /target:winexe "/win32icon:$assets/cinema.ico" "/out:$bridge/Horizonte.exe" "$PSScriptRoot\Legacy.cs"
    if ($LASTEXITCODE -ne 0) { throw 'Falha no encaminhador legado.' }
    Copy-Item "$bridge/Horizonte.exe" "$bridge/Stremio Horizonte.exe" -Force
    Compress-Archive -Path "$bridge/*" -DestinationPath 'build/Stremio-Horizonte-win-x64.zip' -Force
    dotnet publish '35mm/installer/Setup.csproj' -c Release -o 'build/35mm-setup'
    if ($LASTEXITCODE -ne 0) { throw 'Falha ao compilar o instalador.' }
}
finally { Pop-Location }
# Modified by Horizonte contributors, 2026-12-17. See NOTICES.md.
