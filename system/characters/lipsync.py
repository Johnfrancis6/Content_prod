#!/usr/bin/env python3
"""Lip-sync data for the v3 characters (session 14, D-92).

Reads a voice file (wav/mp3, any rate) and writes <file>.lips.json: per video frame, how open the
mouth is (0..1, from loudness) and its shape, from the spectrum of that frame:
  c = closed (silence, m/b/p), o = open (a), w = wide (e/i: energy high in the spectrum), r = round (o/u: energy low).
Smoothing: fast attack, slower release; a shape is held at least 2 frames (animation on twos, no flicker).
Usage: lipsync.py voice.wav [--fps 30] [--out file]
"""
import argparse, hashlib, json, subprocess, sys
import numpy as np

SR = 16000

def load(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-ac", "1", "-ar", str(SR), "-f", "s16le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0

def analyse(x, fps):
    hop = SR / fps
    win = int(SR * 0.04)
    n = int(len(x) / hop) + 1
    freqs = np.fft.rfftfreq(win, 1 / SR)
    lo = (freqs >= 250) & (freqs < 900)
    hi = (freqs >= 1800) & (freqs < 4500)
    rms, ratio, cent = np.zeros(n), np.zeros(n), np.zeros(n)
    w = np.hanning(win)
    for i in range(n):
        a = int(i * hop + hop / 2 - win / 2)
        seg = x[max(0, a):max(0, a) + win]
        if len(seg) < win:
            seg = np.pad(seg, (0, win - len(seg)))
        rms[i] = np.sqrt(np.mean(seg ** 2)) + 1e-9
        sp = np.abs(np.fft.rfft(seg * w)) ** 2
        ratio[i] = (sp[hi].sum() + 1e-12) / (sp[lo].sum() + 1e-12)
        band = (freqs > 100) & (freqs < 5000)
        cent[i] = (freqs[band] * sp[band]).sum() / (sp[band].sum() + 1e-12)
    db = 20 * np.log10(rms)
    top = np.percentile(db, 95)
    gate = top - 30
    openv = np.clip((db - gate) / 26, 0, 1) ** 1.2
    # attack in one frame, release over ~3 frames
    sm = np.zeros(n)
    for i in range(n):
        p = sm[i - 1] if i else 0
        sm[i] = openv[i] if openv[i] > p else p + (openv[i] - p) * 0.45
    # shape thresholds relative to this voice (a deep voice has a low centroid everywhere)
    voiced = sm >= 0.12
    if voiced.sum() >= 4:
        w_cut = np.percentile(ratio[voiced], 72)
        r_cut = np.percentile(cent[voiced], 22)
    else:
        w_cut, r_cut = np.inf, -np.inf
    shape = []
    for i in range(n):
        if not voiced[i]:
            s = "c"
        elif ratio[i] >= w_cut:
            s = "w"
        elif cent[i] <= r_cut:
            s = "r"
        else:
            s = "o"
        shape.append(s)
    for i in range(1, n - 1):  # hold each shape ≥ 2 frames
        if shape[i] != shape[i - 1] and shape[i] != shape[i + 1]:
            shape[i] = shape[i - 1]
    return [round(float(v), 2) for v in sm], "".join(shape)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("audio")
    ap.add_argument("--fps", type=int, default=30)
    ap.add_argument("--out")
    a = ap.parse_args()
    x = load(a.audio)
    openv, shape = analyse(x, a.fps)
    out = a.out or a.audio.rsplit(".", 1)[0] + ".lips.json"
    doc = {"fps": a.fps, "src": a.audio.split("/")[-1], "sha256": hashlib.sha256(open(a.audio, "rb").read()).hexdigest(),
           "duration_s": round(len(x) / SR, 3), "open": openv, "shape": shape}
    json.dump(doc, open(out, "w"), separators=(",", ":"))
    talk = sum(1 for s in shape if s != "c")
    print(f"{out}: {len(openv)} frames, mouth moving {talk} ({100 * talk // max(1, len(openv))} %), shapes o={shape.count('o')} w={shape.count('w')} r={shape.count('r')}")

if __name__ == "__main__":
    sys.exit(main())
