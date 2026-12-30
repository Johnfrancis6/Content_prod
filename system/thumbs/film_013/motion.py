"""Frozen passages and sudden jumps of a rendered section. motion.py FRAMES_DIR TIMES_CUTS(comma list of cut seconds) → prints still runs over 0.7 s, and jumps that are not cuts."""
import subprocess, sys, numpy as np
D, cuts = sys.argv[1], [float(x) for x in sys.argv[2].split(',')]
r = subprocess.run(['ffmpeg', '-v', 'error', '-threads', '2', '-framerate', '30', '-start_number', '0', '-i', f'{D}/f%05d.jpg', '-vf', 'scale=320:180,format=gray', '-f', 'rawvideo', '-'], capture_output=True).stdout
f = np.frombuffer(r, np.uint8).reshape(-1, 180, 320).astype(np.int16); d = np.abs(np.diff(f, axis=0)); m = d.mean((1, 2)); n = (d > 10).sum((1, 2)); print(len(f), 'frames')
s = None
for i in range(len(m) + 1):
    if i < len(m) and n[i] < 3: s = i if s is None else s
    elif s is not None:
        if i - s > 21: print(f'still {s / 30:.2f}-{i / 30:.2f}')
        s = None
for i in np.where(m > 14)[0]:
    if min(abs((i + 1) / 30 - c) for c in cuts) > .12: print(f'jump at {(i + 1) / 30:.2f}: {m[i]:.0f}')
