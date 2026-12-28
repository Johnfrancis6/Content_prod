# Cuts the main head out of a generated picture, so the name can go behind it, and makes a soft bloom of the bright green and red lights.
# python head_mask.py raw.png OUTDIR seedx,seedy [seedx,seedy ...]   (seeds: hair, skin, ear; the outline stops the fill)
import sys
import numpy as np
from PIL import Image
from scipy import ndimage as N
a = np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(int); out = sys.argv[2]
free = a.max(-1) > 60
lab, _ = N.label(free); m = np.zeros(free.shape, bool)
for s in sys.argv[3:]:
    x, y = map(int, s.split(',')); m |= lab == lab[y, x]
m = N.binary_fill_holes(N.binary_closing(m, iterations=6)); m = N.binary_dilation(m, iterations=5)
al = N.gaussian_filter(m.astype(float), .8)
Image.fromarray(np.dstack([a, al * 255]).astype('uint8')).save(f'{out}/head.png'); print('head', m.sum(), np.argwhere(m).min(0), np.argwhere(m).max(0))
r, g, b = a[..., 0], a[..., 1], a[..., 2]
lit = ((g > 150) & (g > r + 45) & (g > b + 45)) | ((r > 215) & (r > g + 120) & (np.arange(a.shape[0])[:, None] > a.shape[0] * .74) & (abs(np.arange(a.shape[1]) - a.shape[1] / 2) < 90))
Image.fromarray((np.stack([N.gaussian_filter(a[..., c] * lit * 1., 9) for c in range(3)], -1) * 2.2).clip(0, 255).astype('uint8')).save(f'{out}/bloom.png')
