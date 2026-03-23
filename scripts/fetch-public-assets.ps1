# Populates public/assets for the 3D customizer (GLBs + textures + stickers).
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$base = Join-Path $root 'public\assets'
New-Item -ItemType Directory -Force -Path (Join-Path $base 'textures'), (Join-Path $base 'stickers') | Out-Null

Invoke-WebRequest -Uri 'https://raw.githubusercontent.com/Lakshay-Jain-1/solo-3d-cricket-game-r3f/main/public/bat.glb' -OutFile (Join-Path $base 'cricket_bat.glb') -UseBasicParsing
Invoke-WebRequest -Uri 'https://raw.githubusercontent.com/Lakshay-Jain-1/solo-3d-cricket-game-r3f/main/public/ball.glb' -OutFile (Join-Path $base 'cricket_ball.glb') -UseBasicParsing

$cdn = 'https://cdn.jsdelivr.net/gh/mrdoob/three.js@r152/examples/textures'
Invoke-WebRequest -Uri "$cdn/hardwood2_diffuse.jpg" -OutFile (Join-Path $base 'textures\wood.jpg') -UseBasicParsing
Invoke-WebRequest -Uri "$cdn/hardwood2_bump.jpg" -OutFile (Join-Path $base 'textures\wood-normal.jpg') -UseBasicParsing
Invoke-WebRequest -Uri "$cdn/brick_diffuse.jpg" -OutFile (Join-Path $base 'textures\leather.jpg') -UseBasicParsing
Invoke-WebRequest -Uri "$cdn/water/Water_1_M_Normal.jpg" -OutFile (Join-Path $base 'textures\leather-normal.jpg') -UseBasicParsing
Invoke-WebRequest -Uri "$cdn/floors/FloorsCheckerboard_S_Diffuse.jpg" -OutFile (Join-Path $base 'textures\grip.jpg') -UseBasicParsing
Invoke-WebRequest -Uri "$cdn/sprites/disc.png" -OutFile (Join-Path $base 'stickers\sticker1.png') -UseBasicParsing
Invoke-WebRequest -Uri "$cdn/sprites/snowflake2.png" -OutFile (Join-Path $base 'stickers\sticker2.png') -UseBasicParsing
Write-Host 'public/assets ready.'
