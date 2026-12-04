$ErrorActionPreference = 'Stop'
$PSNativeCommandUseErrorActionPreference = $true
$sourceRoot = $PSScriptRoot
$workspace = (Resolve-Path "$sourceRoot/../..").Path
$version = (Get-Content "$sourceRoot/VERSION" -Raw).Trim()
if ($version -notmatch '^\d+\.\d+\.\d+$') { throw 'Invalid editor version' }
$qtBin = Split-Path (Get-Command qmake).Source
$qtTools = (Resolve-Path "$qtBin/../../../Tools").Path
$compiler = Get-ChildItem $qtTools -Filter mingw1310_64 -Directory | Select-Object -First 1
if (!$compiler) { throw 'Qt MinGW 13.1 x64 tools are missing' }
$env:PATH = (Join-Path $compiler.FullName 'bin') + ';' + $env:PATH
$upstream = '139eda92b3b06a5fd675a9825a07ac62e98c1566'
$working = Join-Path ([System.IO.Path]::GetTempPath()) ('porymap-' + [Guid]::NewGuid())
$output = Join-Path $workspace 'porymap-out'
$package = 'Porymap-Emerald-Legends-Windows-x64'
New-Item -ItemType Directory $working, $output -Force | Out-Null
try {
    $source = Join-Path $working 'porymap'
    git clone --depth 1 --branch 6.3.1 https://github.com/huderlem/porymap.git $source
    if ((git -C $source rev-parse HEAD).Trim() -ne $upstream) { throw 'Unexpected Porymap upstream revision' }
    git -C $source apply --check -- "$sourceRoot/emerald-legends.patch"
    git -C $source apply -- "$sourceRoot/emerald-legends.patch"
    Push-Location $source
    try {
        qmake -config release porymap.pro "PORYMAP_LEGENDS_VERSION=$version"
        mingw32-make -j4
    } finally { Pop-Location }
    $staging = Join-Path $working $package
    $sourceOutput = Join-Path $staging 'Source'
    $licenses = Join-Path $staging 'Licenses'
    New-Item -ItemType Directory $sourceOutput, $licenses -Force | Out-Null
    $exe = Join-Path $staging 'Porymap-Legends.exe'
    Copy-Item "$source/release/porymap.exe" $exe
    windeployqt --release --no-translations $exe
    Copy-Item "$sourceRoot/*-notice.txt", "$sourceRoot/*-3.0.txt" $licenses
    Copy-Item "$source/LICENSE.md" "$licenses/Porymap-LGPL-3.0.txt"
    Copy-Item "$sourceRoot/Readme.md" "$staging/Readme.md"
    Copy-Item "$sourceRoot/Runtime-Sources.md" "$sourceOutput/Runtime-Sources.md"
    foreach ($module in @('qtbase', 'qtcharts', 'qtdeclarative')) {
        $notice = Join-Path (Split-Path $qtBin) "sbom/$module-6.8.3.spdx"
        if (Test-Path $notice) { Copy-Item $notice $licenses }
    }
    git -C $source add -A -- src include forms porymap.pro
    $tree = (git -C $source write-tree).Trim()
    git -C $source archive --format=zip --prefix=porymap-legends/ --output="$sourceOutput/porymap-legends-source.zip" $tree -- . ':(exclude)docs' ':(exclude)docsrc'
    $hashes = foreach ($file in Get-ChildItem $staging -Recurse -File) {
        $name = [IO.Path]::GetRelativePath($staging, $file.FullName).Replace('\', '/')
        (Get-FileHash $file.FullName -Algorithm SHA256).Hash.ToLowerInvariant() + '  ' + $name
    }
    $hashes | Set-Content "$staging/SHA256SUMS.txt"
    $zip = Join-Path $output "$package.zip"
    Compress-Archive -Path $staging -DestinationPath $zip -Force
    $manifest = [ordered]@{
        platform = 'windows-x64'
        version = $version
        url = "https://github.com/BabyCRTTV/pokeemerald-emerald-legends/releases/download/porymap-legends-v$version/$package.zip"
        sha256 = (Get-FileHash $zip -Algorithm SHA256).Hash.ToLowerInvariant()
        bytes = (Get-Item $zip).Length
    }
    $manifest | ConvertTo-Json | Set-Content "$output/windows-version.json"
} finally {
    Remove-Item $working -Recurse -Force
}
