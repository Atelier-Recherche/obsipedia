#Requires -Version 5.1
<#
.SYNOPSIS
  Release plugin Obsidian Obsipedia : bump semver, build, commit, tag, push → GitHub Actions publie la release « latest ».
#>
param(
    [ValidateSet('Patch', 'Minor', 'Major')]
    [string] $BumpKind = 'Patch',

    [switch] $SkipBuild,

    [switch] $NoPush,

    [string] $Remote = 'origin'
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$PluginSubdir = '.'
$CoreWorkspace = $null
$PluginWorkspace = $null
$ReleaseNotesFile = 'obsipedia-release-notes.md'
$ReleaseNotesTitle = 'WikiPanel'
$GhActionsUrl = 'https://github.com/Morglaf/obsipedia/actions'
$IncludeMainJsInCommit = $false

function Test-CommandExists {
    param([Parameter(Mandatory)][string] $Name)
    return [bool](Get-Command $Name -ErrorAction SilentlyContinue)
}

function Set-Utf8NoBomFile {
    param(
        [Parameter(Mandatory)][string] $Path,
        [Parameter(Mandatory)][string] $Content
    )
    $utf8 = New-Object System.Text.UTF8Encoding $false
    [System.IO.File]::WriteAllText($Path, $Content, $utf8)
}

function Get-NextSemVer {
    param(
        [Parameter(Mandatory)][string] $Version,
        [Parameter(Mandatory)][ValidateSet('Patch', 'Minor', 'Major')][string] $Kind
    )
    if ($Version -notmatch '^(\d+)\.(\d+)\.(\d+)$') {
        throw "Version non semver à trois segments: $Version"
    }
    $major = [int]$Matches[1]
    $minor = [int]$Matches[2]
    $patch = [int]$Matches[3]
    switch ($Kind) {
        'Major' { return "$($major + 1).0.0" }
        'Minor' { return "$major.$($minor + 1).0" }
        'Patch' { return "$major.$minor.$($patch + 1)" }
    }
}

function Get-PluginRepoRelativePath {
    param([Parameter(Mandatory)][string] $FileName)
    if ($PluginSubdir -eq '.' -or [string]::IsNullOrWhiteSpace($PluginSubdir)) {
        return $FileName
    }
    return "$($PluginSubdir.TrimEnd('/\'))/$FileName"
}

$repoRoot = $PSScriptRoot
$pluginDir = if ($PluginSubdir -eq '.' -or [string]::IsNullOrWhiteSpace($PluginSubdir)) {
    $repoRoot
} else {
    Join-Path $repoRoot $PluginSubdir
}
Set-Location -LiteralPath $repoRoot

foreach ($cmd in @('git', 'node', 'npm')) {
    if (-not (Test-CommandExists $cmd)) {
        throw "Commande introuvable dans le PATH: $cmd"
    }
}

$required = @(
    (Join-Path $pluginDir 'package.json'),
    (Join-Path $pluginDir 'manifest.json'),
    (Join-Path $pluginDir 'versions.json'),
    (Join-Path $pluginDir 'version-bump.mjs'),
    (Join-Path $pluginDir 'styles.css')
)
foreach ($p in $required) {
    if (-not (Test-Path -LiteralPath $p)) {
        throw "Fichier requis absent: $p"
    }
}

$workflowPath = Join-Path $repoRoot '.github/workflows/obsidian-plugin-release.yml'
if (-not (Test-Path -LiteralPath $workflowPath)) {
    throw "Workflow GitHub absent: $workflowPath"
}

$dirty = (& git status --porcelain 2>&1 | Out-String).Trim()
if ($dirty) {
    throw "Arbre Git non propre. Committez ou stash vos changements avant une release.`n$dirty"
}

$packagePath = Join-Path $pluginDir 'package.json'
$packageRaw = Get-Content -LiteralPath $packagePath -Raw -Encoding UTF8
$packageJson = $packageRaw | ConvertFrom-Json
$currentVersion = [string] $packageJson.version
if ([string]::IsNullOrWhiteSpace($currentVersion)) {
    throw "$(Get-PluginRepoRelativePath 'package.json') : champ version vide ou absent."
}

$newVersion = Get-NextSemVer -Version $currentVersion -Kind $BumpKind
Write-Host "Version plugin : $currentVersion → $newVersion ($BumpKind)" -ForegroundColor Cyan

$escapedCurrent = [regex]::Escape($currentVersion)
$updatedPackage = [regex]::Replace(
    $packageRaw,
    '("version"\s*:\s*")' + $escapedCurrent + '(")',
    '${1}' + $newVersion + '$2',
    1
)
if ($updatedPackage -eq $packageRaw) {
    throw "Impossible de mettre à jour la version dans $(Get-PluginRepoRelativePath 'package.json')."
}
Set-Utf8NoBomFile -Path $packagePath -Content $updatedPackage

$env:npm_package_version = $newVersion
try {
    Push-Location -LiteralPath $pluginDir
    & node (Join-Path $pluginDir 'version-bump.mjs')
    if ($LASTEXITCODE -ne 0) { throw "version-bump.mjs a échoué (code $LASTEXITCODE)." }
}
finally {
    Pop-Location
    Remove-Item Env:\npm_package_version -ErrorAction SilentlyContinue
}

$notesPath = Join-Path $repoRoot $ReleaseNotesFile
$lastTag = $null
$describeResult = & git describe --tags --abbrev=0 --match '[0-9]*.[0-9]*.[0-9]*' 2>&1
if ($LASTEXITCODE -eq 0) {
    $lastTag = ($describeResult | Out-String).Trim()
}
$logLines = if ($lastTag) {
    & git log "$lastTag..HEAD" --oneline 2>&1
} else {
    & git log --oneline -n 30 2>&1
}
if ($LASTEXITCODE -ne 0) {
    throw "git log a échoué (code $LASTEXITCODE)."
}
$header = "# $ReleaseNotesTitle $newVersion`n`n"
$notesBody = $header + ($logLines | Out-String).Trim() + "`n"
Set-Utf8NoBomFile -Path $notesPath -Content $notesBody

if (-not $SkipBuild) {
    Push-Location -LiteralPath $pluginDir
    try {
        & npm run build
        if ($LASTEXITCODE -ne 0) { throw "npm run build a échoué (code $LASTEXITCODE)." }
    }
    finally {
        Pop-Location
    }
}

$mainJs = Join-Path $pluginDir 'main.js'
if (-not (Test-Path -LiteralPath $mainJs)) {
    throw "$(Get-PluginRepoRelativePath 'main.js') absent après build."
}

& git rev-parse --verify --quiet "refs/tags/$newVersion" 2>$null | Out-Null
if ($LASTEXITCODE -eq 0) {
    throw "Le tag Git '$newVersion' existe déjà."
}

$pathsToAdd = @(
    (Get-PluginRepoRelativePath 'package.json'),
    (Get-PluginRepoRelativePath 'manifest.json'),
    (Get-PluginRepoRelativePath 'versions.json'),
    (Get-PluginRepoRelativePath 'styles.css'),
    $ReleaseNotesFile
)
& git add -- $pathsToAdd
if ($LASTEXITCODE -ne 0) { throw "git add a échoué (code $LASTEXITCODE)." }

if ($IncludeMainJsInCommit) {
    & git add -f -- (Get-PluginRepoRelativePath 'main.js')
    if ($LASTEXITCODE -ne 0) { throw "git add -f main.js a échoué (code $LASTEXITCODE)." }
}

& git commit -m "release(plugin): $newVersion"
if ($LASTEXITCODE -ne 0) { throw "git commit a échoué (code $LASTEXITCODE)." }

& git tag -a $newVersion -m $newVersion
if ($LASTEXITCODE -ne 0) { throw "git tag a échoué (code $LASTEXITCODE)." }

if ($NoPush) {
    Write-Host "OK — Release $newVersion préparée en local (-NoPush)." -ForegroundColor Green
    exit 0
}

& git push $Remote HEAD
if ($LASTEXITCODE -ne 0) { throw "git push a échoué (code $LASTEXITCODE)." }

& git push $Remote "refs/tags/$newVersion"
if ($LASTEXITCODE -ne 0) { throw "git push tag a échoué (code $LASTEXITCODE)." }

Write-Host "Release plugin $newVersion poussée sur $Remote." -ForegroundColor Green
if ($GhActionsUrl) {
    Write-Host "Suivi : $GhActionsUrl" -ForegroundColor Gray
}
