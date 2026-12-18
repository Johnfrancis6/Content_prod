#!/usr/bin/env python3
"""Voice stem on the final picture's clock: voice.wav at animatic audio_offset + the anchor clips (direction/meta.json).

Usage: python3 make_voice.py SOUND_DIR   (SOUND_DIR holds voice.wav and anchors/A1-A3.wav; writes voice_full.wav, 48 kHz stereo)
"""
import json
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
prod = HERE.parent / "05_production"
anim = json.loads((prod / "animatic.json").read_text(encoding="utf-8"))
meta = json.loads((prod / "direction" / "meta.json").read_text(encoding="utf-8"))
d = Path(sys.argv[1])
inputs = [("voice.wav", anim["audio_offset"])] + [(c["file"], c["at"]) for c in meta["clips"]]
cmd = ["ffmpeg", "-v", "error", "-y"]
for f, _ in inputs:
    cmd += ["-i", str(d / f)]
fl = ";".join(f"[{i}]aformat=sample_rates=48000:channel_layouts=stereo,adelay={int(t * 1000)}:all=1[a{i}]" for i, (_, t) in enumerate(inputs))
fl += ";" + "".join(f"[a{i}]" for i in range(len(inputs))) + f"amix=inputs={len(inputs)}:normalize=0:duration=longest,atrim=0:{anim['duration']}[o]"
subprocess.run(cmd + ["-filter_complex", fl, "-map", "[o]", "-c:a", "pcm_s24le", str(d / "voice_full.wav")], check=True)
print("voice_full.wav", inputs)
