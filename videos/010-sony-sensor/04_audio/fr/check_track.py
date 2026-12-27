#!/usr/bin/env python3
"""Checks the assembled French track, not the takes: python3 check_track.py VOICE_FR.wav   (words of each block by Whisper, level of each line, overlaps)"""
import json
import sys
from pathlib import Path

import numpy as np
import soundfile as sf

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from make_fr import wer  # noqa: E402
import librosa  # noqa: E402
from faster_whisper import WhisperModel  # noqa: E402

y, sr = sf.read(sys.argv[1])
L = json.loads((HERE / "lines_fr.json").read_text())["lines"]
wm = WhisperModel("small", device="cpu", compute_type="int8")
B = {}
for l in L:
    B.setdefault(l["id"][:6], []).append(l)
for b, ls in B.items():
    a, e = ls[0]["start"] - .2, ls[-1]["end"] + .2
    z = librosa.resample(y[max(int(a * sr), 0):int(e * sr)].astype(np.float32), orig_sr=sr, target_sr=16000)
    heard = " ".join(s.text.strip() for s in wm.transcribe(z, beam_size=5, language="fr", initial_prompt="Sony, iPhone 18 Pro Max, Samsung Galaxy S26 Ultra, Kazuo Iwama, Taku Umebayashi, Xperia Z, TSMC, Tim Cook, Texas")[0])
    w = wer(" ".join(l["text"] for l in ls), heard)
    print(b, w, heard if w > .05 else "", flush=True)
rms = []
for l in L:
    z = y[int(l["start"] * sr):int(l["end"] * sr)]
    rms.append((20 * np.log10(np.sqrt(np.mean(z[np.abs(z) > .01] ** 2))), l["id"]))
m = np.median([r[0] for r in rms])
print("level: median", round(m, 1), "off by over 2 dB:", [(i, round(r - m, 1)) for r, i in rms if abs(r - m) > 2])
print("overlaps:", [(a["id"], b["id"]) for a, b in zip(L, L[1:]) if b["start"] < a["end"]], "peak", round(20 * np.log10(np.abs(y).max()), 1))
print("silences over 3 s:", [(a["id"], round(b["start"] - a["end"], 1)) for a, b in zip(L, L[1:]) if b["start"] - a["end"] > 3])
