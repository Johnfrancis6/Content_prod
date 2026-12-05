"""Light digital noise for the hook reveal (D-53): made by the channel, so no third-party licence.

Band-limited noise, sample-and-hold decimation and 6-bit crushing (the 'digital' grain), a stutter gate at ~35 Hz,
soft fades; peak about -24 dBFS so it sits under the voice. Standard library + numpy.
Usage: python3 digital_noise.py OUT.wav [seconds=0.55] [seed=7] [peak_db=-24]
(05b: the hook also uses short grains, one per written word: 0.10 s at -32 dBFS.)
"""
import sys
import wave

import numpy as np

SR = 48000


def make(seconds=0.55, seed=7, peak_db=-24.0):
    rng = np.random.default_rng(seed)
    n = int(SR * seconds)
    x = rng.standard_normal(n)
    spec = np.fft.rfft(x)
    f = np.fft.rfftfreq(n, 1 / SR)
    spec *= ((f > 1800) & (f < 7000)).astype(float)
    x = np.fft.irfft(spec, n)
    hold = 5                                        # sample-and-hold: aliasing grain
    x = np.repeat(x[::hold], hold)[:n]
    x = np.round(x / np.abs(x).max() * 31) / 31     # 6-bit crush
    t = np.arange(n) / SR
    gate = (rng.random(int(seconds * 35) + 2) > 0.3).astype(float)
    gate = np.repeat(gate, int(SR / 35) + 1)[:n]
    gate = np.convolve(gate, np.ones(96) / 96, mode="same")   # no clicks at the gate edges
    env = np.minimum(1, t / 0.02) * np.minimum(1, (seconds - t) / min(0.18, seconds / 2)) * (0.55 + 0.45 * gate)
    y = x * env
    y = y / np.abs(y).max() * 10 ** (peak_db / 20)
    return (y * 32767).astype(np.int16)


if __name__ == "__main__":
    out = sys.argv[1]
    sec = float(sys.argv[2]) if len(sys.argv) > 2 else 0.55
    seed = int(sys.argv[3]) if len(sys.argv) > 3 else 7
    peak = float(sys.argv[4]) if len(sys.argv) > 4 else -24.0
    with wave.open(out, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes(make(sec, seed, peak).tobytes())
    print(out)
