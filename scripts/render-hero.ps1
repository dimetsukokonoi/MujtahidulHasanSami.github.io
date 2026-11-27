param([string]$FFmpeg = 'ffmpeg')
$ErrorActionPreference = 'Stop'
$taskProject = Split-Path -Parent $PSScriptRoot
$taskSource = Join-Path $taskProject 'VID 01.mp4'
$taskVideoDir = Join-Path $taskProject 'assets\video'
$taskImageDir = Join-Path $taskProject 'assets\images'
New-Item -ItemType Directory -Path $taskVideoDir -Force | Out-Null
New-Item -ItemType Directory -Path $taskImageDir -Force | Out-Null

# A restrained afternoon grade: amber midtones, warmer highlights, clean blacks.
# Preserve the full 8.5-second approach. At its endpoint, blend into a reverse
# pass over 15 frames. This makes a continuous 17-second approach/pullback loop;
# its final wide frame matches its first frame, with no cut or frozen ending.
$taskGrade = 'colorbalance=rs=0.015:gs=0.005:bs=-0.015:rm=0.065:gm=0.020:bm=-0.045:rh=0.040:gh=0.015:bh=-0.025,eq=saturation=1.12:contrast=1.025'
$taskLoop = "[0:v]${taskGrade},settb=AVTB,setpts=PTS-STARTPTS,split=2[forward][return];[forward]tpad=stop_mode=clone:stop_duration=0.625[approach];[return]reverse,setpts=PTS-STARTPTS[pullback];[approach][pullback]xfade=transition=fade:duration=0.625:offset=8.5,fps=24,format=yuv420p[loop]"
$taskDesktop = Join-Path $taskVideoDir 'afternoon-desktop.mp4'
& $FFmpeg -hide_banner -loglevel warning -y -i $taskSource -filter_complex $taskLoop -map '[loop]' -an -c:v libx264 -preset slow -crf 20 -profile:v high -level:v 4.0 -g 48 -movflags +faststart $taskDesktop
if ($LASTEXITCODE -ne 0) { throw 'Warm desktop loop rendering failed.' }
Write-Output 'Rendered the warm approach and blended camera return.'

$taskMobile = Join-Path $taskVideoDir 'afternoon-mobile.mp4'
& $FFmpeg -hide_banner -loglevel warning -y -i $taskDesktop -vf 'scale=1280:720:flags=lanczos' -an -c:v libx264 -preset slow -crf 21 -pix_fmt yuv420p -profile:v high -level:v 3.1 -g 48 -movflags +faststart $taskMobile
if ($LASTEXITCODE -ne 0) { throw 'Mobile loop rendering failed.' }

& $FFmpeg -hide_banner -loglevel warning -y -i $taskDesktop -an -c:v libvpx-vp9 -b:v 0 -crf 28 -row-mt 1 -threads 4 (Join-Path $taskVideoDir 'afternoon-desktop.webm')
if ($LASTEXITCODE -ne 0) { throw 'Desktop WebM rendering failed.' }
& $FFmpeg -hide_banner -loglevel warning -y -i $taskMobile -an -c:v libvpx-vp9 -b:v 0 -crf 28 -row-mt 1 -threads 4 (Join-Path $taskVideoDir 'afternoon-mobile.webm')
if ($LASTEXITCODE -ne 0) { throw 'Mobile WebM rendering failed.' }

& $FFmpeg -hide_banner -loglevel warning -y -i $taskDesktop -frames:v 1 -c:v libwebp -quality 90 -update 1 (Join-Path $taskImageDir 'afternoon-poster.webp')
if ($LASTEXITCODE -ne 0) { throw 'Desktop poster rendering failed.' }
& $FFmpeg -hide_banner -loglevel warning -y -i $taskMobile -frames:v 1 -c:v libwebp -quality 88 -update 1 (Join-Path $taskImageDir 'afternoon-poster-mobile.webp')
if ($LASTEXITCODE -ne 0) { throw 'Mobile poster rendering failed.' }
& $FFmpeg -hide_banner -loglevel warning -y -ss 4 -i $taskDesktop -frames:v 1 -q:v 2 -update 1 (Join-Path $taskImageDir 'afternoon-share.jpg')
if ($LASTEXITCODE -ne 0) { throw 'Sharing poster rendering failed.' }
Write-Output 'Rendered optimized afternoon loops and matching posters.'
