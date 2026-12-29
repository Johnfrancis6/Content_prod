# Moves or shrinks the picture inside the frame to free the title, and extends its edges.  python place.py RAW OUT zoom dx dy
import sys, numpy as np
from PIL import Image, ImageFilter
raw, out, z, dx, dy = sys.argv[1], sys.argv[2], *map(float, sys.argv[3:6]); im = Image.open(raw).convert('RGB'); W, H = im.size; w, h = round(W * z), round(H * z); dx, dy = round(dx), round(dy)
s = np.asarray(im.resize((w, h), Image.LANCZOS)); b = np.asarray(im.resize((w, h)).filter(ImageFilter.GaussianBlur(3)))
yy = np.arange(H) - dy; xx = np.arange(W) - dx; Y = np.clip(yy, 3, h - 4); X = np.where(xx < 3, 6 - xx, np.where(xx > w - 4, 2 * (w - 4) - xx, xx)); X = np.clip(X, 0, w - 1)   # sides mirrored, top and bottom stretched
o = np.where(((yy >= 3) & (yy < h - 3))[:, None, None], s[Y][:, X], b[Y][:, X]); inside = ((yy >= 3) & (yy < h - 3))[:, None] & ((xx >= 3) & (xx < w - 3))[None]
o[inside] = s[np.clip(yy, 0, h - 1)][:, np.clip(xx, 0, w - 1)][inside]; Image.fromarray(o).save(out)
