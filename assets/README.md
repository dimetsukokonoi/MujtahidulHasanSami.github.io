# Portfolio — afternoon edition

`index.html` is the rebuilt portfolio. Its independent stylesheet and interactions are `css/portfolio.css` and `js/portfolio.js`. The earlier version remains available at `index.v1.html`, with its existing CSS, JavaScript, and `vid01-*` assets. The user-supplied `VID 01.mp4` and `prisma.mp4` are unchanged.

## Visual direction

The afternoon light in `prisma.mp4` informed the warmer grade of `VID 01.mp4`. The page uses charcoal, warm ivory, and restrained bronze. Self-hosted DM Sans is paired with DM Serif Display. Font files and their SIL Open Font Licenses are in `assets/fonts`.

The rest of the portfolio was rebuilt around two illustrated featured projects, a concise project index, a portrait-led about section, capabilities, recognition, experience, and contact. Existing projects, source links, qualifications, awards, and contact details were retained. No new achievements or performance statistics were invented. The two project studies are code-native SVG illustrations, not screenshots of the applications or photographs of hardware.

## Complete camera loop

The entire original 8.5-second forward approach plays at its native speed and camera angle. After the closest frame, a 0.625-second blend introduces a reverse pass, returning the camera to its opening position. The complete loop lasts 17 seconds at 24 fps. Its final scene matches its first scene, so native video looping introduces no scene change. There is no frozen ending, CSS camera scaling, scroll pinning, or per-frame JavaScript seeking.

The blend uses the close-up as a stationary input while the returning video starts moving. Only the first frame of the transition is stationary; the blended output continues moving as the reverse pass gains opacity. The original forward approach is preserved before this transition.

The warmth is encoded in the media: slightly raised amber midtones, warmer highlights, controlled saturation, and clean blacks. A separate vignette provides text contrast. No large CSS color filter is applied to the playing video.

| Active file | Format / purpose |
| --- | --- |
| `video/afternoon-desktop.mp4` | H.264, 1920 x 1080, 24 fps, 17 s, about 9.04 MB |
| `video/afternoon-mobile.mp4` | H.264, 1280 x 720, 24 fps, 17 s, about 3.68 MB |
| `video/afternoon-desktop.webm` | VP9 fallback, 1920 x 1080, about 3.66 MB |
| `video/afternoon-mobile.webm` | VP9 fallback, 1280 x 720, about 2.07 MB |
| `images/afternoon-poster.webp` | Matching warm opening frame, 1920 x 1080 |
| `images/afternoon-poster-mobile.webp` | Matching mobile opening frame, 1280 x 720 |
| `images/afternoon-share.jpg` | Warm four-second scene for social sharing |
| `images/cubesat-study.svg` | Original telemetry system illustration |
| `images/algorithm-study.svg` | Original algorithm visualization illustration |

Both MP4s use `faststart` metadata placement, contain no audio, and support progressive playback. Mobile and 3G connections get the smaller version. The mobile scene occupies a shorter area to keep the cabin and person visible above the introduction.

Video decoding pauses outside the viewport and when the tab is hidden. The visible pause/play control lets visitors stop motion at any point. Reduced-motion and data-saving preferences initially show the poster without downloading video; visitors may explicitly enable playback. Failed media and disabled JavaScript retain the poster, navigation, and usable portfolio links.

GSAP handles restrained text entrances and section reveals. Reduced motion disables those effects. Project filters, mobile navigation, copy-email feedback, and résumé links use native controls and accessible labels.

## Re-rendering

This is a static website with no build step. An FFmpeg installation with H.264, VP9, and WebP support can recreate the loop:

```powershell
.\scripts\render-hero.ps1
# Or specify an executable:
.\scripts\render-hero.ps1 -FFmpeg 'C:\path\to\ffmpeg.exe'
```

The original source must remain at `VID 01.mp4` in the project root. Media rendering does not overwrite it or the previous version's exports.

## Verification

The native 17-second loop played all 408 frames in Edge with zero dropped frames, continued past the original clip's endpoint, and repeated automatically. Its first and last frames differed by only 0.814 channel levels on a 0–255 scale after compression. The preserved forward approach scored 0.991 SSIM against the identically graded source. Both MP4s have `moov` metadata before `mdat` video data.

Desktop, mobile, and complete static-page axe audits reported no violations. Tests passed for all five projects and their filters, pause/resume, offscreen pause/resume, mobile navigation, email copying, reduced motion, data saving, failed-video fallback, and no-JavaScript navigation. There were no JavaScript errors, missing local assets, or horizontal overflow at tested widths from 320 to 1920 pixels.
