"""Vertical Shorts thumbnails (1080x1920) composed from an already generated 16:9 image (D-102: retouch only).

Layout: blurred, darkened fill of the crop; the crop itself scaled to 1080 px wide in the middle;
title lines on top and an optional line under the picture (Inter Display Black, dark stroke, shadow).
Spec: system/publish/short_thumbs_<video>.json
  {"thumbs": [{"id", "src", "crop": [x, y, w, h] (source px), "top": ["LINE 1", "LINE 2"],
               "accent": {"word", "color"}, "bottom": "LINE"}]}
Usage: python3 system/publish/short_thumb.py videos/003-nvidia SRC_DIR OUT_DIR
SRC_DIR holds the source images named as in "src"; writes OUT_DIR/<video>_<id>_thumb.png.
"""
import json, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter

FONT = '/usr/share/fonts/opentype/inter/InterDisplay-Black.otf'
W, H = 1080, 1920
INK = (15, 12, 12)


def rgb(h):
    h = h.lstrip('#'); return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def draw_line(im, text, y, max_w, max_h, accent=None, size=260, measure=False):
    d = ImageDraw.Draw(im)
    while True:
        f = ImageFont.truetype(FONT, size); sw = max(5, size // 13)
        l, t, r, b = d.textbbox((0, 0), text, font=f, stroke_width=sw)
        if (r - l <= max_w and b - t <= max_h) or size < 20:
            break
        size -= 2
    if measure:
        return size
    x = (W - (r - l)) // 2 - l; yy = y + (max_h - (b - t)) // 2 - t
    sh = Image.new('L', (W, H), 0)
    ImageDraw.Draw(sh).text((x + 6, yy + 10), text, font=f, fill=190, stroke_width=sw, stroke_fill=190)
    im.paste(Image.new('RGB', (W, H), (0, 0, 0)), (0, 0), sh.filter(ImageFilter.GaussianBlur(10)))
    d = ImageDraw.Draw(im)
    d.text((x, yy), text, font=f, fill=(255, 255, 255), stroke_width=sw, stroke_fill=INK)
    if accent and accent['word'] in text:
        ax = x + d.textlength(text[:text.index(accent['word'])], font=f)
        d.text((ax, yy), accent['word'], font=f, fill=rgb(accent['color']), stroke_width=sw, stroke_fill=INK)
    return f.size


def main():
    v, src_dir, out = Path(sys.argv[1]), Path(sys.argv[2]), Path(sys.argv[3])
    out.mkdir(parents=True, exist_ok=True)
    spec = json.loads((Path(__file__).parent / f'short_thumbs_{v.name}.json').read_text())
    for t in spec['thumbs']:
        x, y, w, h = t['crop']
        crop = Image.open(src_dir / t['src']).convert('RGB').crop((x, y, x + w, y + h))
        ph = round(W * h / w)
        pic = crop.resize((W, ph), Image.LANCZOS)
        bg = crop.resize((round(H * w / h), H), Image.LANCZOS)
        bg = bg.crop(((bg.width - W) // 2, 0, (bg.width - W) // 2 + W, H)).filter(ImageFilter.GaussianBlur(40))
        im = Image.blend(bg, Image.new('RGB', (W, H), (0, 0, 0)), 0.45)
        top_h = 470
        py = top_h + (H - top_h - 300 - ph) // 2
        im.paste(pic, (0, py))
        lines = t['top']; lh = (top_h - 90) // len(lines)
        size = min(draw_line(im, line, 0, W - 90, lh - 10, measure=True) for line in lines)  # one size per title
        for i, line in enumerate(lines):
            draw_line(im, line, 70 + i * lh, W - 90, lh - 10, t.get('accent'), size=size)
        if t.get('bottom'):
            draw_line(im, t['bottom'], py + ph + 50, W - 160, 150, t.get('accent'))
        dst = out / f"{v.name}_{t['id']}_thumb.png"
        im.save(dst)
        print(json.dumps({'id': t['id'], 'out': str(dst), 'picture_scale': round(W / w, 2)}))


if __name__ == '__main__':
    main()
