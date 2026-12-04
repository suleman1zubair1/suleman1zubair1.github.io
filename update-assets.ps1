<#
  Refreshes portfolio media from each game's store page and rebuilds assets/manifest.js.

  Each folder in assets/ holds one game:
    links.json      store / video / website links (edit this when a link changes)
    store.json      download count fetched from Google Play (written by this script)
    store-*.jpg     screenshots downloaded from the store (replaced on every run)
    anything else   your own images; kept as-is. Name one "cover.*" to use it as the card image.

  Usage (from the Portfolio folder):
    .\update-assets.ps1                 # refresh every game
    .\update-assets.ps1 prime-defender  # refresh one game
    .\update-assets.ps1 -SkipDownload   # only rebuild manifest.js after adding/removing files
#>
param(
    [string[]]$Game,
    [switch]$SkipDownload,
    [int]$MaxScreenshots = 8
)

$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Drawing
$assetsRoot = Join-Path $PSScriptRoot "assets"
$imageExtensions = @(".png", ".jpg", ".jpeg", ".webp", ".gif")

function Get-PlayStoreInfo([string]$url) {
    $separator = if ($url.Contains("?")) { "&" } else { "?" }
    $html = (Invoke-WebRequest -UseBasicParsing -Uri "$url${separator}hl=en").Content
    $shotPattern = '<img[^>]*?src="(https://play-lh\.googleusercontent\.com/[^"=]+)=[^"]*"[^>]*?alt="Screenshot image"'
    $downloads = [regex]::Match($html, '<div class="ClM7O">([^<]+)</div><div class="g1rdde">Downloads')
    [pscustomobject]@{
        # "-rj" asks Google's image server for JPEG (~70 KB) instead of PNG (~450 KB).
        Screenshots = @([regex]::Matches($html, $shotPattern) | ForEach-Object { $_.Groups[1].Value } |
            Select-Object -Unique | ForEach-Object { "$_=w1280-h720-rj" })
        Downloads   = if ($downloads.Success) { $downloads.Groups[1].Value } else { "" }
    }
}

# Uses Apple's public lookup API, which is far more stable than parsing the App Store page.
function Get-AppStoreInfo([string]$url) {
    $idMatch = [regex]::Match($url, 'id(\d+)')
    if (-not $idMatch.Success) { throw "No app id found in App Store link '$url'." }
    $countryMatch = [regex]::Match($url, 'apps\.apple\.com/([a-z]{2})/')
    $country = if ($countryMatch.Success) { $countryMatch.Groups[1].Value } else { "us" }
    $lookupUrl = "https://itunes.apple.com/lookup?id=$($idMatch.Groups[1].Value)&country=$country"
    $result = (Invoke-WebRequest -UseBasicParsing -Uri $lookupUrl).Content | ConvertFrom-Json
    $shots = if ($result.resultCount -gt 0) {
        # Swap the thumbnail size suffix (e.g. "/320x480bb.jpg") for a large JPEG keeping aspect ratio.
        @($result.results[0].screenshotUrls | ForEach-Object { $_ -replace '/[^/]+$', '/1600x0w.jpg' })
    } else { @() }
    # Apple does not publish download counts.
    [pscustomobject]@{ Screenshots = $shots; Downloads = "" }
}

# Google Play is used when both stores are linked; the App Store is the fallback.
function Update-StoreAssets([IO.DirectoryInfo]$folder, $links) {
    if ($links.googlePlay) {
        Write-Host "  Fetching from Google Play..."
        $source = $links.googlePlay
        $info = Get-PlayStoreInfo $links.googlePlay
    } elseif ($links.appStore) {
        Write-Host "  Fetching from the App Store..."
        $source = $links.appStore
        $info = Get-AppStoreInfo $links.appStore
    } else {
        return
    }

    $storeJson = [ordered]@{ downloads = $info.Downloads; updated = (Get-Date -Format "yyyy-MM-dd") } | ConvertTo-Json
    [IO.File]::WriteAllText((Join-Path $folder.FullName "store.json"), $storeJson + "`n")

    $urls = @($info.Screenshots | Select-Object -First $MaxScreenshots)
    if ($urls.Count -eq 0) {
        Write-Warning "  No screenshots found on $source; keeping existing files."
        return
    }
    Get-ChildItem $folder.FullName -Filter "store-*" | Remove-Item
    for ($i = 0; $i -lt $urls.Count; $i++) {
        $target = Join-Path $folder.FullName ("store-{0}.jpg" -f ($i + 1))
        Invoke-WebRequest -UseBasicParsing -Uri $urls[$i] -OutFile $target
    }
    $downloadsNote = if ($info.Downloads) { ", $($info.Downloads) downloads" } else { "" }
    Write-Host "  Saved $($urls.Count) screenshots$downloadsNote."
}

function Get-YouTubeId([string]$url) {
    if (-not $url) { return "" }
    $match = [regex]::Match($url, '(?:youtu\.be/|v=|embed/|shorts/)([A-Za-z0-9_-]{11})')
    if ($match.Success) { return $match.Groups[1].Value }
    Write-Warning "  Could not read a YouTube video ID from '$url'."
    return ""
}

# The site shows one wide screenshot or a strip of phone screens, depending on the first image.
function Test-Landscape([IO.DirectoryInfo]$folder, [string[]]$images) {
    if ($images.Count -eq 0) { return $false }
    $path = Join-Path $folder.FullName (Split-Path $images[0] -Leaf)
    $image = [Drawing.Image]::FromFile($path)
    try { return $image.Width -gt $image.Height }
    finally { $image.Dispose() }
}

function Get-ImageOrder([IO.FileInfo]$file) {
    $group = if ($file.BaseName -eq "cover") { 0 } elseif ($file.Name -like "store-*") { 2 } else { 1 }
    $number = [regex]::Match($file.BaseName, '\d+')
    $index = if ($number.Success) { [int]$number.Value } else { 0 }
    return $group * 10000 + $index
}

$folders = Get-ChildItem $assetsRoot -Directory
if ($Game) { $folders = $folders | Where-Object { $Game -contains $_.Name } }

foreach ($folder in $folders) {
    $linksPath = Join-Path $folder.FullName "links.json"
    if (-not (Test-Path $linksPath)) { continue }
    Write-Host $folder.Name
    $links = Get-Content $linksPath -Raw | ConvertFrom-Json
    if (-not $SkipDownload) {
        try { Update-StoreAssets $folder $links }
        catch { Write-Warning "  Download failed: $($_.Exception.Message)" }
    }
}

# Rebuild the manifest from every folder so it always matches what is on disk.
$manifest = [ordered]@{}
foreach ($folder in Get-ChildItem $assetsRoot -Directory | Sort-Object Name) {
    $linksPath = Join-Path $folder.FullName "links.json"
    if (-not (Test-Path $linksPath)) { continue }
    $links = Get-Content $linksPath -Raw | ConvertFrom-Json
    $storePath = Join-Path $folder.FullName "store.json"
    $store = if (Test-Path $storePath) { Get-Content $storePath -Raw | ConvertFrom-Json } else { $null }

    $images = @(Get-ChildItem $folder.FullName -File |
        Where-Object { $imageExtensions -contains $_.Extension.ToLower() } |
        Sort-Object @{ Expression = { Get-ImageOrder $_ } }, Name |
        ForEach-Object { "assets/$($folder.Name)/$($_.Name)" })

    $manifest[$folder.Name] = [ordered]@{
        links     = $links
        video     = Get-YouTubeId $links.youtube
        downloads = if ($store) { $store.downloads } else { "" }
        landscape = Test-Landscape $folder $images
        images    = $images
    }
}

$json = $manifest | ConvertTo-Json -Depth 5
$content = "// Generated by update-assets.ps1 - do not edit by hand. Edit assets/<game>/links.json instead.`nconst ASSETS = $json;`n"
[IO.File]::WriteAllText((Join-Path $assetsRoot "manifest.js"), $content)
Write-Host "Updated assets/manifest.js"
