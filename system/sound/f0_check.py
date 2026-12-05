#!/usr/bin/env python3
"""A4 pitch check of the scratch clones (stage 06): median F0 of each speaker's sample against all its takes.

    python3 system/sound/f0_check.py --takes DIR_WITH_takes.json --samples DIR_WITH_THE_SAMPLES --out f0_check.json

librosa pyin (65–400 Hz) on 16 kHz mono; voiced frames only. Per speaker: sample median, median of all its
takes' voiced frames, the ratio, and the per-take ratios (min, max) so one odd take shows. A clone whose ratio
is outside ≈ 0.8–1.25 is checked by ear (wd-sound, stage 06). Takes under 1.5 s are left out of the per-take
range (pyin is unreliable on them). Needs librosa (ISC), ffmpeg.
"""
import argparse, json, subprocess
from pathlib import Path


def pcm(path):
    import numpy as np
    raw = subprocess.check_output(["ffmpeg", "-loglevel", "error", "-i", str(path), "-f", "f32le", "-ac", "1", "-ar", "16000", "-"])
    return np.frombuffer(raw, np.float32)


def voiced_f0(y):
    import librosa
    import numpy as np
    f0, flag, _ = librosa.pyin(y, fmin=65, fmax=400, sr=16000, frame_length=1024)
    return f0[flag & ~np.isnan(f0)]


def main():
    import numpy as np
    ap = argparse.ArgumentParser()
    ap.add_argument("--takes", required=True)
    ap.add_argument("--samples", required=True)
    ap.add_argument("--out", required=True)
    a = ap.parse_args()
    meta = json.loads((Path(a.takes) / "takes.json").read_text(encoding="utf-8"))
    by = {}
    for t in meta["takes"]:
        by.setdefault(t["speaker"], []).append(t)
    res = {}
    for spk, takes in sorted(by.items()):
        ref = meta["voices"][spk]["ref"]
        s = float(np.median(voiced_f0(pcm(Path(a.samples) / ref))))
        allf, per = [], []
        for t in takes:
            f = voiced_f0(pcm(Path(a.takes) / t["file"]))
            if len(f):
                allf.append(f)
                if t["audio_s"] >= 1.5:
                    per.append((round(float(np.median(f)) / s, 2), t["line"]))
        m = float(np.median(np.concatenate(allf))) if allf else None
        res[spk] = {"sample": ref, "sample_f0_hz": round(s, 1), "takes": len(takes), "takes_f0_hz": round(m, 1) if m else None,
                    "ratio": round(m / s, 2) if m else None,
                    "take_ratio_min": min(per) if per else None, "take_ratio_max": max(per) if per else None}
        print(spk, res[spk], flush=True)
    Path(a.out).write_text(json.dumps({"method": "librosa pyin 65-400 Hz, 16 kHz mono, median of voiced frames", "speakers": res},
                                      indent=1, ensure_ascii=False), encoding="utf-8")


if __name__ == "__main__":
    main()
