#!/usr/bin/env python3
"""Prepare the recorded effects heard in the animatic: python3 prep_sfx.py <folder with NAME.wav> <public/v3/006-openai/sfx>
Trims the time before the attack and brings every sound to the same peak loudness (20 ms RMS -16 dBFS, peak <= -1 dBFS)."""
import sys
import wave
from pathlib import Path

import numpy as np

src, out = map(Path, sys.argv[1:3])
out.mkdir(parents=True, exist_ok=True)
for f in sorted(src.glob("*.wav")):
    with wave.open(str(f)) as w:
        n, sr = w.getnchannels(), w.getframerate()
        a = np.frombuffer(w.readframes(w.getnframes()), np.int16).reshape(-1, n).astype(np.float64) / 32768
    env = np.sqrt(np.convolve((a ** 2).mean(1), np.ones(960) / 960, "same"))
    i = 0 if f.stem in ("CHACHING", "FIRE", "CHEER") else max(0, int(np.argmax(env > env.max() * .5)) - int(.03 * sr))
    a = a[i:] * min(10 ** (-16 / 20) / env.max(), 10 ** (14 / 20))
    a = np.tanh(a / .89) * .89 if np.abs(a).max() > .89 else a
    fade = np.minimum(1, np.arange(len(a)) / (.003 * sr))[:, None]
    with wave.open(str(out / f.name), "wb") as w:
        w.setnchannels(n); w.setsampwidth(2); w.setframerate(sr)
        w.writeframes((a * fade * 32767).astype(np.int16).tobytes())
