"""Channel-made detail sounds (stage 09, session 09): small foley and insert sounds synthesised in code.

Franco (2026-12-06): he brings the 5 main sounds; the light details are made by a tool, "just what is needed".
Made by the channel from numpy noise and damped sines (modal synthesis): no third-party licence (like digital_noise.py, D-53),
reproducible (seeded), each call can vary slightly (seed per event) so repeats do not sound copied.

Usage:
  python3 sfx_synth.py CODE OUT.wav [seed=1] [length_s]     one sound (CODE = SFX_01 ... SFX_16, AMB_05)
  python3 sfx_synth.py --catalogue OUT_DIR                  every sound, one WAV each, plus catalogue.wav (in list order)
Output: 48 kHz mono 16-bit WAV, peak -3 dBFS (the mix sets the gains).
"""
import sys
import wave
from pathlib import Path

import numpy as np

SR = 48000


# ---------- primitives ----------
def band(x, lo, hi, soft=0.25):
    """Band-pass by FFT mask with soft (log-frequency) edges."""
    n = len(x)
    f = np.fft.rfftfreq(n, 1 / SR)
    lf = np.log2(np.maximum(f, 1.0))
    m = np.clip((lf - np.log2(lo)) / soft + 0.5, 0, 1) * np.clip((np.log2(hi) - lf) / soft + 0.5, 0, 1)
    return np.fft.irfft(np.fft.rfft(x) * m, n)


def env(n, attack, decay):
    t = np.arange(n) / SR
    a = np.clip(t / max(attack, 1e-4), 0, 1)
    return a * np.exp(-np.maximum(t - attack, 0) / decay)


def modal(seconds, modes, rng, jitter=0.02):
    """Sum of damped sines: (freq Hz, decay s, amp)."""
    n = int(SR * seconds)
    t = np.arange(n) / SR
    y = np.zeros(n)
    for f, d, a in modes:
        f *= 1 + rng.uniform(-jitter, jitter)
        y += a * np.sin(2 * np.pi * f * t + rng.uniform(0, 6.28)) * np.exp(-t / d)
    return y * np.clip(t / 0.0015, 0, 1)      # 1.5 ms attack: no step at t = 0


def click(rng, seconds=0.006, lo=2000, hi=9000):
    n = int(SR * seconds)
    return band(rng.standard_normal(n * 4), lo, hi)[:n] * env(n, 0.0003, seconds / 4)


def friction(rng, seconds, lo, hi, grain_hz=60, depth=0.7):
    """Rubbing noise: band noise with a random slow amplitude (the 'grain' of the surface)."""
    n = int(SR * seconds)
    x = band(rng.standard_normal(n), lo, hi)
    g = np.repeat(rng.random(int(seconds * grain_hz) + 2), SR // grain_hz + 1)[:n]
    g = np.convolve(g, np.ones(200) / 200, mode="same")
    return x * (1 - depth + depth * g)


def shape(n, rise, fall):
    """Rise then fall envelope over n samples (fractions of n)."""
    t = np.linspace(0, 1, n)
    return np.clip(t / rise, 0, 1) * np.clip((1 - t) / fall, 0, 1)


def place(dst, src, at):
    i = int(at * SR)
    j = min(len(dst), i + len(src))
    if j > i:
        dst[i:j] += src[: j - i]
    return dst


def silence(seconds):
    return np.zeros(int(SR * seconds))


# ---------- recipes (code -> function(rng, length)) ----------
def wood_knock(rng, low=1.0):
    return modal(0.25, [(180 * low, 0.05, 1.0), (420 * low, 0.03, 0.5), (760 * low, 0.02, 0.3)], rng) + 0.4 * np.pad(click(rng, 0.004, 1500, 7000), (0, int(0.246 * SR)))


def sfx_01(rng, length=None):           # footsteps on wood, 4 steps
    y = silence(2.4)
    for k in range(4):
        at = 0.05 + k * 0.55 + rng.uniform(-0.03, 0.03)
        heel = band(rng.standard_normal(int(0.09 * SR)), 60, 900) * env(int(0.09 * SR), 0.002, 0.025)
        heel += modal(0.09, [(95, 0.03, 0.6), (210, 0.02, 0.3)], rng)
        toe = band(rng.standard_normal(int(0.06 * SR)), 300, 3000) * env(int(0.06 * SR), 0.001, 0.012) * 0.35
        place(y, heel * rng.uniform(0.8, 1.0), at)
        place(y, toe, at + 0.11)
    return y


def sfx_02(rng, length=None):           # object set down on a wooden table
    return wood_knock(rng, rng.uniform(0.9, 1.15)) * 0.9


def sfx_03(rng, length=None):           # pick up: cloth rustle + small knock
    n = int(0.6 * SR)
    y = friction(rng, 0.6, 600, 6000, grain_hz=25, depth=0.8) * shape(n, 0.3, 0.5) * 0.5
    return place(y, wood_knock(rng, 1.3) * 0.25, 0.02)


def paper_slide(rng, seconds, lo, hi):
    n = int(seconds * SR)
    return friction(rng, seconds, lo, hi, grain_hz=80, depth=0.5) * shape(n, 0.25, 0.45)


def sfx_04(rng, length=None):           # envelope slides on a table, small tap at the end
    y = np.concatenate([paper_slide(rng, 0.55, 500, 5000) * 0.7, silence(0.2)])
    return place(y, click(rng, 0.005, 800, 4000) * 0.3, 0.53)


def sfx_05(rng, length=None):           # cardboard folder set down
    y = modal(0.3, [(140, 0.05, 0.8), (310, 0.03, 0.4)], rng)
    slap = band(rng.standard_normal(int(0.05 * SR)), 400, 3500) * env(int(0.05 * SR), 0.001, 0.015)
    return place(y, slap * 0.8, 0.0)


def sfx_06(rng, length=None):           # cup set down (ceramic), then a short sip
    y = silence(1.0)
    place(y, modal(0.4, [(1900, 0.09, 0.4), (3150, 0.06, 0.25), (4400, 0.04, 0.15)], rng), 0.0)
    place(y, 0.5 * wood_knock(rng, 1.4), 0.0)
    sip = friction(rng, 0.25, 2500, 7000, grain_hz=40, depth=0.9) * shape(int(0.25 * SR), 0.2, 0.3) * 0.15
    return place(y, sip, 0.6)


def sfx_07(rng, length=None):           # rubber stamp: heavy dry hit on paper
    y = modal(0.35, [(85, 0.06, 1.0), (170, 0.04, 0.5), (330, 0.025, 0.3)], rng)
    slap = band(rng.standard_normal(int(0.04 * SR)), 500, 4000) * env(int(0.04 * SR), 0.0005, 0.01)
    return place(y, slap * 0.9, 0.0)


def tick(rng, f=2300):
    return np.pad(click(rng, 0.004, 1500, 6000), (0, int(0.026 * SR))) * 0.6 + modal(0.03, [(f, 0.006, 0.4)], rng, 0.05)


def sfx_08(rng, length=None):           # mechanical counter rolling (length = until it lands)
    length = length or 0.6
    y = silence(length + 0.05)
    t, rate = 0.0, 22.0
    while t < length:
        place(y, tick(rng) * rng.uniform(0.6, 1.0), t)
        t += 1 / (rate * rng.uniform(0.85, 1.15))
    return y * np.linspace(0.6, 1.0, len(y))


def sfx_09(rng, length=None):           # a figure lands: dry low key (typewriter / cash key)
    y = modal(0.3, [(95, 0.08, 0.9), (190, 0.05, 0.4), (1200, 0.01, 0.2)], rng)
    return place(y, click(rng, 0.005, 1200, 8000) * 0.8, 0.0)


def sfx_10(rng, length=None):           # a point / bar / node appears: soft pencil tick
    return place(silence(0.15), click(rng, 0.006, 1800, 6000) * 0.6 + modal(0.006, [(1300, 0.01, 0.2)], rng), 0.0)


def sfx_11(rng, length=None):           # eraser rubbing, 3 strokes
    y = silence(0.9)
    for k in range(3):
        s = friction(rng, 0.22, 300, 2500, grain_hz=120, depth=0.6) * shape(int(0.22 * SR), 0.3, 0.3)
        place(y, s * 0.8, k * 0.27)
    return y


def sfx_12(rng, length=None):           # a sheet of paper slides in
    return paper_slide(rng, 0.4, 1200, 9000) * 0.8


def sfx_13(rng, length=None):           # heavy book opens: cover lifts (whoosh), lands (thud), pages settle
    y = silence(0.9)
    place(y, paper_slide(rng, 0.25, 300, 4000) * 0.6, 0.0)
    place(y, modal(0.3, [(120, 0.06, 0.8), (240, 0.04, 0.4)], rng), 0.22)
    for k in range(3):
        place(y, click(rng, 0.01, 1500, 7000) * 0.15, 0.3 + k * 0.06 + rng.uniform(0, 0.02))
    return y


def sfx_14(rng, length=None):           # pencil writes a short line: strokes with gaps
    y = silence(1.3)
    t = 0.0
    while t < 1.1:
        d = rng.uniform(0.07, 0.18)
        place(y, friction(rng, d, 2500, 9000, grain_hz=200, depth=0.7) * shape(int(d * SR), 0.15, 0.3) * 0.5, t)
        t += d + rng.uniform(0.02, 0.08)
    return y


def sfx_15(rng, length=None):           # highlighter: one stroke, soft felt squeak
    n = int(0.55 * SR)
    t = np.arange(n) / SR
    squeak = np.sin(2 * np.pi * (1900 + 150 * np.sin(2 * np.pi * 7 * t)) * t) * 0.05
    return (friction(rng, 0.55, 1200, 4500, grain_hz=90, depth=0.5) * 0.5 + squeak) * shape(n, 0.15, 0.25)


def sfx_16(rng, length=None):           # a few coins dropped on a table
    y = silence(1.2)
    for k in range(5):
        c = modal(0.5, [(2100, 0.25, 0.5), (3400, 0.18, 0.35), (5300, 0.12, 0.25), (6800, 0.08, 0.15)], rng, 0.08)
        place(y, c * rng.uniform(0.3, 0.7), k * rng.uniform(0.06, 0.14) + 0.02 * k)
    return y


def amb_05(rng, length=None):           # computer fans: soft airflow + 120 Hz motor hum, loopable
    length = length or 30.0
    n = int(length * SR)
    air = band(rng.standard_normal(n), 120, 3000, soft=0.8) * 0.5
    t = np.arange(n) / SR
    wob = 1 + 0.003 * np.sin(2 * np.pi * 0.2 * t)
    hum = sum(a * np.sin(2 * np.pi * f * wob * t) for f, a in [(120, 0.06), (240, 0.03), (480, 0.012)])
    return air + hum


RECIPES = {"SFX_01": sfx_01, "SFX_02": sfx_02, "SFX_03": sfx_03, "SFX_04": sfx_04, "SFX_05": sfx_05, "SFX_06": sfx_06,
           "SFX_07": sfx_07, "SFX_08": sfx_08, "SFX_09": sfx_09, "SFX_10": sfx_10, "SFX_11": sfx_11, "SFX_12": sfx_12,
           "SFX_13": sfx_13, "SFX_14": sfx_14, "SFX_15": sfx_15, "SFX_16": sfx_16, "AMB_05": amb_05}


def make(code, seed=1, length=None):
    rng = np.random.default_rng(seed)
    y = RECIPES[code](rng, length)
    fade = min(len(y) // 4, int(0.005 * SR))
    y[-fade:] *= np.linspace(1, 0, fade)
    peak = np.abs(y).max() or 1.0
    return y / peak * 10 ** (-3 / 20)


def write(path, y):
    with wave.open(str(path), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((np.clip(y, -1, 1) * 32767).astype("<i2").tobytes())


def main():
    if sys.argv[1] == "--catalogue":
        out = Path(sys.argv[2])
        out.mkdir(parents=True, exist_ok=True)
        parts = []
        for code in RECIPES:
            y = make(code, 1, 6.0 if code.startswith("AMB") else None)
            write(out / f"{code}.wav", y)
            parts += [y, silence(0.8)] if code.startswith("AMB") else [y, silence(0.5), make(code, 2), silence(0.9)]
        write(out / "catalogue.wav", np.concatenate(parts))
        return
    code, path = sys.argv[1], sys.argv[2]
    seed = int(sys.argv[3]) if len(sys.argv) > 3 else 1
    length = float(sys.argv[4]) if len(sys.argv) > 4 else None
    write(path, make(code, seed, length))


if __name__ == "__main__":
    main()
