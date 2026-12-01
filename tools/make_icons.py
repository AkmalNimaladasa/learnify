#!/usr/bin/env python3
"""Learnify icon: indigo->violet gradient, gold lightning bolt over a white crescent."""
from PIL import Image, ImageDraw
import pathlib
out = pathlib.Path(__file__).resolve().parent.parent / 'icons'; out.mkdir(exist_ok=True)
def make(size, pad=0.0):
    S = 512; img = Image.new('RGB', (S, S)); d = ImageDraw.Draw(img)
    for y in range(S):
        t = y / S; d.line([(0, y), (S, y)], fill=(int(43 + 80 * t), int(60 - 20 * t), int(200 + 10 * t)))
    k = 1 - pad * 2; c = S / 2; r = S * 0.34 * k
    m = Image.new('L', (S, S), 0); md = ImageDraw.Draw(m)
    md.ellipse([c - r, c - r, c + r, c + r], fill=255); o = r * 0.38
    md.ellipse([c - r + o, c - r - o * .5, c + r + o, c + r - o * .5], fill=0)
    img.paste((255, 255, 255), (0, 0), m)
    bx, by, s = c + r * .25, c, r * .9
    bolt = [(bx + .10 * s, by - .62 * s), (bx - .32 * s, by + .08 * s), (bx - .02 * s, by + .08 * s), (bx - .14 * s, by + .62 * s), (bx + .34 * s, by - .12 * s), (bx + .04 * s, by - .12 * s)]
    d.polygon(bolt, fill=(255, 200, 0), outline=(13, 10, 43), width=max(2, int(10 * k)))
    return img.resize((size, size), Image.LANCZOS)
make(512).save(out / 'icon-512.png'); make(192).save(out / 'icon-192.png'); make(180).save(out / 'apple-touch-icon.png'); make(512, .1).save(out / 'maskable-512.png')
print('icons ok')
