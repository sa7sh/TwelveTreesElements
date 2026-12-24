"""Generate optimized Work / portfolio images from the category folders.

Usage:  python -I scripts/optimize-work-images.py

Reads every image (videos are skipped) in:
  RESIDENTIAL/<project folder>/*
  COMMERCIAL/<project folder>/*
  BESPOKE FURNITURE/*

Outputs to public/images/work/<category>/:
  <slug>-<w>.webp   responsive widths (200 thumb / 480 / 960 / 1600, capped at source width)
  og.jpg            1200x630 social image cropped from the category hero

and writes src/data/work/manifest.generated.json, which the site reads to know
how many images each category has and their intrinsic sizes. Source files are
never moved or renamed. Slugs are `<project>-<nn>` in filename order, so adding
an image to a folder and re-running is all that is needed to publish it (give
it alt text in src/data/work/categories.ts).
"""
import json
import os
import re
from PIL import Image, ImageFilter, ImageOps, ImageStat

CATEGORIES = {
    'residential': 'RESIDENTIAL',
    'commercial': 'COMMERCIAL',
    'bespoke-furniture': 'BESPOKE FURNITURE',
}

# Source file (relative to its category folder) used for each category's og.jpg.
OG_SOURCE = {
    'residential': 'THE  ELEMENTAL RESIDENCE/ChatGPT Image Jan 12, 2026, 04_46_32 PM (1).png',
    'commercial': 'THE  GOLDEN HOUR RESTAURANT AND BAR/Copy of 7777c6a8-ffac-48e1-a187-3ec82403b25f.png',
    'bespoke-furniture': 'WhatsApp Image 2025-05-20 at 12.10.06 AM.jpeg',
}

# Privacy: regions (source pixels) holding a resident's nameplate are painted
# over with the plaque's own tone before export.
REDACT = {
    'THE REFINED ABODE/WhatsApp Image 2024-08-10 at 10.32.14 PM (2).jpeg': [
        ((1474, 1622, 1716, 1808), (1560, 1450, 1640, 1530)),
    ],
}

# Privacy: flat numbers on patterned walls are covered with a clean patch of the
# same wall, shifted vertically by `dy` px so vertical panel grooves stay aligned.
CLONE = {
    'THE  ELEMENTAL RESIDENCE/WhatsApp Image 2024-07-21 at 2.06.14 AM (1) (1).jpeg': [
        ((1555, 1305, 1990, 1478), -300),  # numerals
        ((1505, 1486, 1990, 1615), 300),   # their shadow below the rail
    ],
}

# Optional curated subset per category (image slugs) shown in the page's main
# gallery and its JSON-LD. Every image is still exported (project showcases use
# them all); the manifest marks the curated ones with `gallery: true`. Slugs
# keep their folder numbering, so alt text in categories.ts stays aligned.
SELECTION = {
    'residential': [
        'elemental-residence-01',  # bedroom, blue headboard + study desk
        'elemental-residence-03',  # bedroom, channel-tufted wall + arched wardrobes
        'elemental-residence-04',  # bedroom, walnut panelling + cove light
        'elemental-residence-05',  # dining, backlit pooja niche
        'elemental-residence-06',  # living, stone TV wall (hero)
        'elemental-residence-09',  # living, blue velvet chairs by the windows
        'amber-living-01',         # living, blush fluted TV wall
        'amber-living-04',         # crockery wall, arched glazed cabinets
        'amber-living-07',         # living, panelled wall + sconces
        'amber-living-08',         # bedroom, forest mural
        'refined-abode-01',        # kitchen, grey lacquer
        'refined-abode-06',        # child's bedroom
        'refined-abode-07',        # dining, patterned chairs
        'refined-abode-09',        # living, ring chandelier
        'refined-abode-10',        # TV wall, fluted sideboard
        'timeless-residence-01',   # foyer, brass lamp
        'timeless-residence-04',   # bedroom, geometric padded wall
    ],
}

WIDTHS = [200, 480, 960, 1600]
IMAGE_EXT = ('.jpg', '.jpeg', '.png', '.webp')
OUT_ROOT = os.path.join('public', 'images', 'work')
MANIFEST = os.path.join('src', 'data', 'work', 'manifest.generated.json')


# Folders without a project name get a descriptive file name instead.
FOLDER_SLUGS = {'SITE 2': 'salon-interior'}


def slugify(name):
    if name.strip() in FOLDER_SLUGS:
        return FOLDER_SLUGS[name.strip()]
    name = re.sub(r'^\s*THE\s+', '', name, flags=re.I)
    return re.sub(r'[^a-z0-9]+', '-', name.lower()).strip('-')


def redact(im, regions):
    for box, sample in regions:
        tone = tuple(int(v) for v in ImageStat.Stat(im.crop(sample)).median)
        im.paste(tone, box)
        x0, y0, x1, y1 = box
        pad = 8
        soft = (x0 - pad, y0 - pad, x1 + pad, y1 + pad)
        im.paste(im.crop(soft).filter(ImageFilter.GaussianBlur(5)), soft[:2])
    return im


def clone(im, patches, feather=6):
    for (x0, y0, x1, y1), dy in patches:
        patch = im.crop((x0, y0 + dy, x1, y1 + dy))
        mask = Image.new('L', patch.size, 0)
        mask.paste(255, (feather, feather, patch.width - feather, patch.height - feather))
        im.paste(patch, (x0, y0), mask.filter(ImageFilter.GaussianBlur(feather / 2)))
    return im


def crop_ratio(im, ratio):
    w, h = im.size
    if w / h > ratio:
        nw = round(h * ratio)
        x = (w - nw) // 2
        return im.crop((x, 0, x + nw, h))
    nh = round(w / ratio)
    y = (h - nh) // 2
    return im.crop((0, y, w, y + nh))


def sources(folder):
    """[(project folder or None, relative path)] sorted for stable slugs."""
    found = []
    for entry in sorted(os.listdir(folder)):
        full = os.path.join(folder, entry)
        if os.path.isdir(full):
            for f in sorted(os.listdir(full)):
                if f.lower().endswith(IMAGE_EXT):
                    found.append((entry, f'{entry}/{f}'))
        elif entry.lower().endswith(IMAGE_EXT):
            found.append((None, entry))
    return found


def load(folder, rel):
    im = ImageOps.exif_transpose(Image.open(os.path.join(folder, rel))).convert('RGB')
    if rel in REDACT:
        im = redact(im, REDACT[rel])
    if rel in CLONE:
        im = clone(im, CLONE[rel])
    return im


def main():
    manifest = {}
    for cat, folder in CATEGORIES.items():
        out = os.path.join(OUT_ROOT, cat)
        os.makedirs(out, exist_ok=True)
        if not os.path.isdir(folder):
            print(f'!! missing folder: {folder}')
            manifest[cat] = []
            continue
        counters = {}
        entries = []
        for project, rel in sources(folder):
            pslug = slugify(project) if project else cat
            counters[pslug] = counters.get(pslug, 0) + 1
            slug = f'{pslug}-{counters[pslug]:02d}'
            in_gallery = cat not in SELECTION or slug in SELECTION[cat]
            im = load(folder, rel)
            made = []
            for w in WIDTHS:
                tw = min(w, im.width)
                # Past the source width, keep one full-size variant unless the
                # previous one is already within 10% of it.
                if made and (tw <= made[-1][0] or tw < made[-1][0] * 1.1):
                    continue
                th = round(im.height * tw / im.width)
                im.resize((tw, th), Image.LANCZOS).save(
                    os.path.join(out, f'{slug}-{tw}.webp'), 'WEBP', quality=76, method=6)
                made.append((tw, th))
            entries.append({
                'slug': slug,
                'project': project.strip() if project else None,
                'source': f'{folder}/{rel}',
                'widths': [w for w, _ in made],
                'width': made[-1][0],
                'height': made[-1][1],
                'gallery': in_gallery,
            })
            print(cat, slug, made)
            if rel == OG_SOURCE.get(cat):
                crop_ratio(im, 1200 / 630).resize((1200, 630), Image.LANCZOS).save(
                    os.path.join(out, 'og.jpg'), 'JPEG', quality=82, optimize=True, progressive=True)
        manifest[cat] = entries

    os.makedirs(os.path.dirname(MANIFEST), exist_ok=True)
    with open(MANIFEST, 'w', encoding='utf-8') as fh:
        json.dump(manifest, fh, indent=2)
        fh.write('\n')
    print('wrote', MANIFEST, {k: len(v) for k, v in manifest.items()})


if __name__ == '__main__':
    main()
