#!/usr/bin/env python3
"""Final sound of 007 (N0047): the approved voice + the 82 fine effects, no music, brought to -14 LUFS, true peak <= -1 dBTP.

    python3 final_mix.py VOICE.wav EFFECTS_STEM.flac OUT.wav

EFFECTS_STEM = the exact effects track of animatic v3 (Drive 05_production/animatic/007_effects_v3_stem.flac): the final picture has the
same cuts and effects, so it fits as it is. One gain for the whole mix (the balance Franco judges does not change), then a 4x-oversampled limiter.
Writes final_mix.tsv next to this file."""
import re
import subprocess
import sys
from pathlib import Path

voice, stem, out = sys.argv[1:4]
CEIL = -2.2  # limiter ceiling, dB: room for the AAC encoding (at -1.6 the AAC file measured -1.0)


def measure(args):
    s = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", *args, "-f", "null", "-"], capture_output=True, text=True).stderr
    s = s[s.rfind("Summary:"):]
    return [float(re.search(p, s).group(1)) for p in (r"I:\s+(-?[\d.]+) LUFS", r"Peak:\s+(-?[\d.]+) dBFS", r"LRA:\s+(-?[\d.]+) LU")]


MIX = "[0:a]aformat=channel_layouts=stereo,pan=stereo|c0=c0|c1=c0,apad[v];[1:a][v]amix=inputs=2:duration=first:normalize=0"
raw = measure(["-i", voice, "-i", stem, "-filter_complex", MIX + ",ebur128=peak=true"])
gain, got = -14 - raw[0], None
for _ in range(3):  # the limiter takes a little loudness: correct the gain
    f = f"{MIX},volume={gain:.3f}dB,aresample=192000,alimiter=limit={10 ** (CEIL / 20):.5f}:attack=4:release=60:level=0,aresample=48000"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", voice, "-i", stem, "-filter_complex", f, "-c:a", "pcm_s24le", out], check=True)
    got = measure(["-i", out, "-af", "ebur128=peak=true"])
    if abs(got[0] + 14) <= .1:
        break
    gain += -14 - got[0]
rows = [("what", "lufs", "true_peak_dbtp", "lra", "note"), ("voice + effects, before", *raw, "no music (N0047), 82 effects"),
        ("final mix", *got, f"gain +{gain:.2f} dB, limiter; target -14 LUFS, true peak <= -1 dBTP")]
(Path(__file__).parent / "final_mix.tsv").write_text("\n".join("\t".join(map(str, r)) for r in rows) + "\n")
print(rows)
