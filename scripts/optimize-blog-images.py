"""Generate optimized Blog images from the 12t source folder.

Usage:  python -I scripts/optimize-blog-images.py

Outputs to public/images/blog/:
  <name>-<w>.webp   responsive widths (capped at the source width)
  <name>-og.jpg     1200x630 social sharing crop (covers only)
Prints the intrinsic size of each output so src/data/blog/images.ts can
declare width/height (prevents layout shift).
"""
import os
from PIL import Image, ImageOps

SRC = '12t'
OUT = os.path.join('public', 'images', 'blog')

# name: (source file, kind, focal-y 0..1)
IMAGES = {
    '2bhk-tv-storage-wall-cover': ('WhatsApp Image 2026-11-21 at 11.55.47 PM (2).jpeg', 'cover', 0.5),
    '2bhk-modular-kitchen': ('WhatsApp Image 2026-11-21 at 11.55.47 PM (3).jpeg', 'inline', 0.5),
    'villa-dining-jaali-cover': ('33b692e6-3bc1-4025-b0b6-85637ea0b6e7.webp', 'cover', 0.5),
    'villa-dining-area': ('WhatsApp Image 2026-11-21 at 11.55.47 PM (1).jpeg', 'inline', 0.5),
    'apartment-marble-living-cover': ('ChatGPT Image Jan 12, 2026, 04_46_32 PM (1).png', 'cover', 0.5),
    'apartment-bedroom-retreat': ('8e968fae-4266-43bf-9e71-6fe5716b9ff0 (1).png', 'inline', 0.5),
    'turnkey-entrance-joinery-cover': ('WhatsApp Image 2024-08-10 at 10.32.14 PM (2).jpeg', 'cover', 0.5),
    'turnkey-living-room': ('WhatsApp Image 2026-11-21 at 11.55.46 PM (4).jpeg', 'inline', 0.5),
    'choose-designer-dining-cover': ('WhatsApp Image 2024-08-10 at 10.31.44 PM (1) (1).jpeg', 'cover', 0.55),
    'choose-designer-marble-wall': ('WhatsApp Image 2026-11-21 at 11.55.47 PM.jpeg', 'inline', 0.5),
    'investment-living-room-cover': ('WhatsApp Image 2024-08-10 at 10.32.05 PM (1).jpeg', 'cover', 0.64),
    'trends-warm-minimal-living-cover': ('WhatsApp Image 2026-11-21 at 11.55.46 PM (3).jpeg', 'cover', 0.6),
}

# Privacy: regions (source pixels) holding a resident's nameplate are painted
# over with the plaque's own tone before export.
REDACT = {
    'turnkey-entrance-joinery-cover': [((1474, 1622, 1716, 1808), (1560, 1450, 1640, 1530))],
}

COVER_RATIO = 3 / 2


def redact(im, regions):
    from PIL import ImageFilter, ImageStat
    for box, sample in regions:
        tone = tuple(int(v) for v in ImageStat.Stat(im.crop(sample)).median)
        im.paste(tone, box)
        x0, y0, x1, y1 = box
        pad = 8
        soft = (x0 - pad, y0 - pad, x1 + pad, y1 + pad)
        im.paste(im.crop(soft).filter(ImageFilter.GaussianBlur(5)), soft[:2])
    return im


def crop_ratio(im, ratio, fy):
    w, h = im.size
    if w / h > ratio:
        nw = round(h * ratio)
        x = (w - nw) // 2
        return im.crop((x, 0, x + nw, h))
    nh = round(w / ratio)
    y = max(0, min(h - nh, round(h * fy - nh / 2)))
    return im.crop((0, y, w, y + nh))


def main():
    os.makedirs(OUT, exist_ok=True)
    for name, (src, kind, fy) in IMAGES.items():
        im = ImageOps.exif_transpose(Image.open(os.path.join(SRC, src))).convert('RGB')
        if name in REDACT:
            im = redact(im, REDACT[name])
        base = crop_ratio(im, COVER_RATIO, fy) if kind == 'cover' else im
        widths = [800, 1200, 1600] if kind == 'cover' else [800, 1200]
        made = []
        for w in widths:
            if w > base.width and made:
                continue
            tw = min(w, base.width)
            th = round(base.height * tw / base.width)
            base.resize((tw, th), Image.LANCZOS).save(
                os.path.join(OUT, f'{name}-{w}.webp'), 'WEBP', quality=78, method=6)
            made.append((w, tw, th))
        if kind == 'cover':
            og = crop_ratio(im, 1200 / 630, fy).resize((1200, 630), Image.LANCZOS)
            og.save(os.path.join(OUT, f'{name}-og.jpg'), 'JPEG', quality=82, optimize=True, progressive=True)
        print(name, kind, made)


if __name__ == '__main__':
    main()
