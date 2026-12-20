"""Set thumbnail text in code on a generated image (D-102, D-106: text set at retouch, letter by letter right).

Spec (JSON): {"items": [{"text": "WHO SAVED", "box": [x, y, w, h], "color": "#fff", "align": "left|center|right",
               "accent": {"word": "SAVED", "color": "#ffd400"}, "pill": "#000000"(optional)}]}
Box in 1280x720 output pixels; the text is fitted to the box (largest size that fits), Inter Display Black,
dark stroke + soft shadow. Usage: python3 system/publish/thumb_text.py IN.jpg SPEC.json OUT.png
"""
import json, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter

FONT = '/usr/share/fonts/opentype/inter/InterDisplay-Black.otf'
W, H = 1280, 720


def rgb(h):
    h = h.lstrip('#')
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def fit(draw, text, w, h, stroke):
    size = 300
    while size > 10:
        f = ImageFont.truetype(FONT, size)
        l, t, r, b = draw.textbbox((0, 0), text, font=f, stroke_width=stroke(size))
        if r - l <= w and b - t <= h:
            return f, (l, t, r, b)
        size -= 2
    raise SystemExit(f'text does not fit: {text}')


def main():
    src, spec, out = sys.argv[1:4]
    im = Image.open(src).convert('RGB').resize((W, H), Image.LANCZOS)
    items = json.load(open(spec))['items']
    stroke = lambda s: max(4, s // 14)
    for it in items:
        d = ImageDraw.Draw(im)
        x, y, w, h = it['box']
        f, (l, t, r, b) = fit(d, it['text'], w, h, stroke)
        sw = stroke(f.size)
        tw = r - l
        tx = {'left': x, 'center': x + (w - tw) // 2, 'right': x + w - tw}[it.get('align', 'left')] - l
        ty = y + (h - (b - t)) // 2 - t
        if it.get('pill'):
            pad = sw * 2
            d.rounded_rectangle([tx + l - pad, ty + t - pad, tx + r + pad, ty + b + pad], radius=pad * 2, fill=rgb(it['pill']))
        sh = Image.new('L', (W, H), 0)
        ImageDraw.Draw(sh).text((tx + 5, ty + 8), it['text'], font=f, fill=180, stroke_width=sw, stroke_fill=180)
        im = Image.composite(Image.new('RGB', (W, H), (0, 0, 0)), im, sh.filter(ImageFilter.GaussianBlur(8)))
        d = ImageDraw.Draw(im)
        d.text((tx, ty), it['text'], font=f, fill=rgb(it.get('color', '#ffffff')), stroke_width=sw, stroke_fill=(15, 12, 12))
        acc = it.get('accent')
        if acc:
            i = it['text'].find(acc['word'])
            ax = tx + d.textlength(it['text'][:i], font=f)
            d.text((ax, ty), acc['word'], font=f, fill=rgb(acc['color']), stroke_width=sw, stroke_fill=(15, 12, 12))
    im.save(out)
    print(json.dumps({'out': out, 'size': im.size}))


if __name__ == '__main__':
    main()
