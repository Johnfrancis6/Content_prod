"""Thumbnail title in code: erase a generated title (bright letters in the top band) and re-set it.
Usage: python3 system/publish/thumb_title.py <image> <out.png>  (Franco, 002 G4, 2026-12-14)"""
import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
src, out = sys.argv[1], sys.argv[2]
W, H = 1280, 720
im = Image.open(src).convert('RGB').resize((W, H), Image.LANCZOS)
# erase the generated title: its white letters + dark outline (top band), filled from a heavily blurred, darkened copy
import numpy as np
a=np.asarray(im).astype(int); lum=a.mean(axis=2)
m=np.zeros((H,W),np.uint8); m[:200][lum[:200]>200]=255
mask=Image.fromarray(m).filter(ImageFilter.MaxFilter(25)).filter(ImageFilter.GaussianBlur(6))
bg=im.filter(ImageFilter.GaussianBlur(28)); bg=Image.blend(bg, Image.new('RGB',(W,H),(20,16,40)),0.45)
im=Image.composite(bg, im, mask)
# soft darkening at the top so the title sits on a calm background and the old letters fade
grad = Image.new('L', (W, H), 0); g = ImageDraw.Draw(grad)
for y in range(230):
    g.line([(0, y), (W, y)], fill=int(170 * (1 - y / 230) ** 1.6))
im = Image.composite(Image.new('RGB', (W, H), (14, 12, 30)), im, grad)
text = "Claude’s history"
font_path = '/usr/share/fonts/opentype/inter/InterDisplay-Black.otf'
target_w = 1180
size = 200
while True:
    f = ImageFont.truetype(font_path, size)
    l, t, r, b = ImageDraw.Draw(im).textbbox((0, 0), text, font=f, stroke_width=12)
    if r - l <= target_w: break
    size -= 2
x = (W - (r - l)) // 2 - l
y = 30 - t
# shadow
sh = Image.new('L', (W, H), 0)
ImageDraw.Draw(sh).text((x + 6, y + 10), text, font=f, fill=200, stroke_width=12, stroke_fill=200)
sh = sh.filter(ImageFilter.GaussianBlur(9))
im = Image.composite(Image.new('RGB', (W, H), (0, 0, 0)), im, sh)
d = ImageDraw.Draw(im)
d.text((x, y), text, font=f, fill=(255, 255, 255), stroke_width=12, stroke_fill=(20, 18, 40))
# warm accent: 'Claude' in the logo's orange
cw = d.textlength("Claude", font=f)
d.text((x, y), "Claude", font=f, fill=(242, 140, 100), stroke_width=12, stroke_fill=(20, 18, 40))
im.save(out, quality=95)
print(size, r - l, b - t)
