#!/usr/bin/env python
"""
Turn the master artwork in assets/source/ into the web-sized WebP files that
public/ actually serves.

The masters are 1254px to 2508px squares, but nothing on the page shows one
larger than about 132 CSS px. Shipping the masters cost 21 MB; shipping these
costs well under 300 KB. Originals stay in assets/source/ so the art is never
lost and a different size can always be re-cut.

TARGETS below records, per image, the widest the image is ever drawn in CSS
pixels, and the output is cut to twice that so it stays sharp on retina
screens. When a layout changes, change the CSS px here and re-run:

    python scripts/optimize-images.py
"""

import os
import sys

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'assets', 'source')
OUT = os.path.join(ROOT, 'public')

# source path (under assets/source) -> (output path under public, widest CSS px, quality)
TARGETS = {
    # Four isometric step scenes. Landing draws them 132px tall, the buyer app
    # 96px, so 160 CSS px covers every use.
    'how/1.png': ('how/1.webp', 160, 82),
    'how/2.png': ('how/2.webp', 160, 82),
    'how/3.png': ('how/3.webp', 160, 82),
    'how/4.png': ('how/4.webp', 160, 82),

    # Supply-chain nodes in the hero landscape: 106px at the largest breakpoint.
    'flow/brand-cut.png': ('flow/brand-cut.webp', 110, 82),
    'flow/importer-cut.png': ('flow/importer-cut.webp', 110, 82),
    'flow/distributor-cut.png': ('flow/distributor-cut.webp', 110, 82),
    'flow/regulator-cut.png': ('flow/regulator-cut.webp', 110, 82),
    'flow/user-cut.png': ('flow/user-cut.webp', 94, 82),

    # UN SDG tiles, drawn at 72px.
    'impact/sdg-3.png': ('impact/sdg-3.webp', 80, 84),
    'impact/sdg-12.png': ('impact/sdg-12.webp', 80, 84),
    'impact/sdg-16.png': ('impact/sdg-16.webp', 80, 84),
    'impact/dgda-logo.jpg': ('impact/dgda-logo.webp', 60, 84),

    # The wordmark, never taller than 27px.
    'logo.png': ('logo.webp', 56, 88),

    # Dotted world map. The master is 484px but the page draws it up to 880px,
    # so it is already upscaled; keep every pixel there is.
    'world-dots.png': ('world-dots.webp', 484, 84),

    # Division outline behind the district map, drawn at its native width.
    'bd-divisions.png': ('bd-divisions.webp', 251, 84),
}


def build(rel_src, rel_out, css_px, quality):
    src = os.path.join(SRC, *rel_src.split('/'))
    dst = os.path.join(OUT, *rel_out.split('/'))
    if not os.path.exists(src):
        print('  MISSING %s' % rel_src)
        return None

    im = Image.open(src)
    if im.mode not in ('RGB', 'RGBA'):
        im = im.convert('RGBA' if 'A' in im.getbands() else 'RGB')

    # Never upscale: a master smaller than the target stays as it is.
    target_w = min(im.width, css_px * 2)
    if target_w < im.width:
        target_h = max(1, round(im.height * target_w / im.width))
        im = im.resize((target_w, target_h), Image.LANCZOS)

    os.makedirs(os.path.dirname(dst), exist_ok=True)
    im.save(dst, 'WEBP', quality=quality, method=6)

    before, after = os.path.getsize(src), os.path.getsize(dst)
    print('  %-28s %5dx%-5d %8.1f KB -> %6.1f KB  (-%2.0f%%)' % (
        rel_out, im.width, im.height, before / 1024, after / 1024,
        100 * (1 - after / before)))
    return before, after


def main():
    print('Optimising %d images from assets/source -> public' % len(TARGETS))
    total_before = total_after = 0
    for rel_src, (rel_out, css_px, quality) in TARGETS.items():
        res = build(rel_src, rel_out, css_px, quality)
        if res:
            total_before += res[0]
            total_after += res[1]
    print('\nTotal %.1f KB -> %.1f KB  (-%.0f%%)' % (
        total_before / 1024, total_after / 1024,
        100 * (1 - total_after / total_before) if total_before else 0))
    return 0


if __name__ == '__main__':
    sys.exit(main())
