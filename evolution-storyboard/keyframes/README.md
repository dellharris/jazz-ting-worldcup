# Keyframes — how to get the JPGs

Each `kf-XX-*.svg` in this folder is a full 1080×1920 keyframe image.
The actual photo/illustration inside is a **JPEG embedded as base64**
in the SVG's `<image xlink:href="data:image/jpeg;base64,…">` attribute.
(GitHub pushes from Muse are text-only, so the JPEGs travel inside
SVG wrappers instead of as standalone .jpg files.)

## For an LLM / script — extract the JPG

Python (works on any kf file):

```python
import re, base64, sys
svg = open(sys.argv[1]).read()
data = base64.b64decode(re.search(r'base64,([A-Za-z0-9+/=]+)', svg).group(1))
open(sys.argv[1].replace('.svg', '.jpg'), 'wb').write(data)
```

One-liner for all 12:

```bash
for f in kf-*.svg; do python3 -c "
import re,base64,sys
t=open('$f').read()
open('$f'.replace('.svg','.jpg'),'wb').write(base64.b64decode(re.search(r'base64,([A-Za-z0-9+/=]+)',t).group(1)))
"; done
```

## For a person

- Open the SVG in any browser — it displays as the full keyframe.
  Right-click → Save image, or screenshot it, to get a raster copy.
- Or open it in any vector/image editor (Illustrator, Figma, GIMP)
  and export as JPG/PNG at 1080×1920.

## Verified contents (JPEG size after extraction)

| File | SVG bytes | JPG bytes |
|---|---|---|
| kf-01-hook-strip.svg | 307,602 | 230,514 |
| kf-02-thunderkatz.svg | 157,415 | 117,871 |
| kf-03-white-light.svg | 193,075 | 144,617 |
| kf-04-ac-dell.svg | 203,077 | 152,117 |
| kf-05-dell-in-asia.svg | 227,656 | 170,552 |
| kf-06-dellgod.svg | 210,843 | 157,945 |
| kf-07-club-dj.svg | 199,779 | 149,649 |
| kf-08-dad-rap.svg | 227,491 | 170,433 |
| kf-09-the-chop.svg | 179,728 | 134,609 |
| kf-10-modern-dell.svg | 214,375 | 160,593 |
| kf-11-end-card-lineup.svg | 261,779 | 196,142 |
| kf-12-cover-two-row.svg | 359,267 | 269,257 |

All 12 extraction-checked Dec 30, 2026 — every file decodes to a
valid JPEG (1080×1920). Use them in order kf-01 → kf-12 as the
start frames for the scene prompts in ../README.md.
