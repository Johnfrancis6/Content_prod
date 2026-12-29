# Takes the airbrushed look off a generated picture: flat tones with clean edges, firmer lines; optionally removes the main head (filled from around).
# python ink.py raw.png out.png x0,y0,x1,y1 (box of the head to remove, or none)
import sys
import numpy as np
from PIL import Image
from scipy import ndimage as N
a = np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(float); H, W, _ = a.shape
if sys.argv[3] != 'none':
    x0, y0, x1, y1 = map(int, sys.argv[3].split(',')); yy, xx = np.mgrid[:H, :W]
    m = (((xx - (x0 + x1) / 2) / ((x1 - x0) / 2)) ** 4 + ((yy - (y0 + y1) / 2) / ((y1 - y0) / 2)) ** 4) < 1
    idx = N.distance_transform_edt(m, return_distances=False, return_indices=True); f = a[idx[0], idx[1]]
    for _ in range(60): f = np.where(m[..., None], np.stack([N.gaussian_filter(f[..., c], 12) for c in range(3)], -1), a)
    a = f
L = a.max(-1); s = N.gaussian_filter(N.median_filter(L, 7), 2.6)
lv = np.array([0, 9, 20, 36, 58, 86, 120, 160, 205, 256.]); mid = np.array([4, 14, 27, 47, 72, 104, 142, 186, 236.])
q = mid[np.clip(np.digitize(s, lv) - 1, 0, 8)]; q = N.gaussian_filter(N.median_filter(q, 9), .7)
line = np.clip((s - L) / 22, 0, 1)                                    # keep the drawn lines dark
keep = np.clip((L - s) / 30, 0, 1)                                    # keep sparks and thin lights
out = a / np.maximum(L, 1)[..., None] * (q * (1 - line) + L * line)[..., None]
out = out * (1 - keep)[..., None] + a * keep[..., None]
out = .82 * out + .18 * a
Image.fromarray(np.clip(out, 0, 255).astype('uint8')).save(sys.argv[2])
