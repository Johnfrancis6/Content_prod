#!/usr/bin/env python3
"""The board of the 3D passage "block" goes from green to slate: it is a weak processor (F040), never an Nvidia chip (2026-12-28).

    python3 recolour_block.py DIR   DIR = system/remotion/public/v3/011-china-nvidia/block (run once on the frames of passages.py)"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image
for f in sorted(Path(sys.argv[1]).glob('f*.jpg')):
    a = np.asarray(Image.open(f).convert('RGB')).astype(float); r, g, b = a[..., 0], a[..., 1], a[..., 2]
    k = np.clip((g-np.maximum(r, b)-8)/22, 0, 1)[..., None]; y = (a @ [.299, .587, .114])[..., None]
    Image.fromarray(np.clip(a*(1-k)+k*y*np.array([.80, .86, 1.12]), 0, 255).astype(np.uint8)).save(f, quality=95)
