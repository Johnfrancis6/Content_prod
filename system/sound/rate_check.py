#!/usr/bin/env python3
"""A4 rate check: measure the speaking rate of a set of takes, check every word with Whisper,
and build the same passage at target rates (time-stretch) for Franco's listening test.

    python3 system/sound/rate_check.py --takes DIR [--gap 0.5] [--targets 170,160,150] --out DIR2

Rate = script words (the counts of script.json, as A2's budget uses them) ÷ passage seconds × 60.
The passage = the takes trimmed of edge silence (−45 dB), laid end to end with `gap` seconds
between lines. Writes rate.json with the native rate, each target's stretch factor, the measured
rate of each built file and Whisper's word match (faster-whisper small.en, CPU).
Needs ffmpeg, faster-whisper (MIT, LIC-WSP-0001).
"""
import argparse, difflib, json, re, subprocess
from pathlib import Path


def dur(f):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                                          "-of", "csv=p=0", str(f)]).decode())


def ff(*args):
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", *map(str, args)], check=True)


def norm(t):
    t = t.lower().replace("-", " ")
    return re.findall(r"[a-z0-9$.%']+", t)


def match(ref, hyp):
    r = [w.strip(".'") for w in norm(ref)]
    h = [w.strip(".'") for w in norm(hyp)]
    return round(difflib.SequenceMatcher(None, r, h).ratio(), 3)


def build(trimmed, gap, factor, out):
    """Stretch each take by `factor` (atempo; <1 = slower) and join with gap/factor of silence."""
    parts = []
    work = out.parent / (out.stem + "_parts"); work.mkdir(exist_ok=True)
    g = work / "gap.wav"
    ff("-f", "lavfi", "-i", "anullsrc=r=24000:cl=mono", "-t", f"{gap / factor:.3f}", g)
    for i, t in enumerate(trimmed):
        p = work / f"{i:02d}.wav"
        if abs(factor - 1) < 1e-3:
            ff("-i", t, "-ar", "24000", "-ac", "1", p)
        else:
            ff("-i", t, "-filter:a", f"atempo={factor:.4f}", "-ar", "24000", "-ac", "1", p)
        parts += [p, g]
    lst = work / "list.txt"
    lst.write_text("".join(f"file '{p.resolve()}'\n" for p in parts[:-1]))
    ff("-f", "concat", "-safe", "0", "-i", lst, "-c:a", "pcm_s16le", out)
    return dur(out)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--takes", required=True)
    ap.add_argument("--script", default="videos/001-nvidia/02_story/script.json")
    ap.add_argument("--gap", type=float, default=0.5)
    ap.add_argument("--targets", default="170,160,150")
    ap.add_argument("--out", required=True)
    a = ap.parse_args()
    from faster_whisper import WhisperModel
    wm = WhisperModel("small.en", device="cpu", compute_type="int8")

    def hear(f):
        # decode with ffmpeg to 16 kHz mono float (avoids faster-whisper's PyAV path, which breaks with av ≥ 19)
        import numpy as np
        pcm = subprocess.check_output(["ffmpeg", "-loglevel", "error", "-i", str(f), "-f", "f32le",
                                       "-ac", "1", "-ar", "16000", "-"])
        segs, _ = wm.transcribe(np.frombuffer(pcm, np.float32), beam_size=5, language="en")
        return " ".join(s.text.strip() for s in segs)

    takes_dir, out = Path(a.takes), Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    meta = json.loads((takes_dir / "takes.json").read_text())
    words = {}
    s = json.loads(Path(a.script).read_text())
    for sec in s["sections"]:
        for b in sec["blocks"]:
            for l in b.get("lines", []):
                words[l["id"]] = l["words"]
    trimmed, per_take = [], []
    tdir = out / "trimmed"; tdir.mkdir(exist_ok=True)
    edge = "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05"
    for t in meta["takes"]:
        src, dst = takes_dir / t["file"], tdir / t["file"]
        ff("-i", src, "-af", f"{edge},areverse,{edge},areverse", dst)
        heard = hear(dst)
        per_take.append({"line": t["line"], "words": words[t["line"]], "raw_s": round(dur(src), 3),
                         "trimmed_s": round(dur(dst), 3), "heard": heard, "match": match(t["text"], heard)})
        trimmed.append(dst)
    n = sum(p["words"] for p in per_take)
    speech = sum(p["trimmed_s"] for p in per_take)
    native_s = speech + a.gap * (len(per_take) - 1)
    native = n / native_s * 60
    text = " ".join(t["text"] for t in meta["takes"])
    res = {"takes": str(takes_dir), "ref": meta["ref"], "words": n, "gap_s": a.gap,
           "speech_only_wpm": round(n / speech * 60, 1), "native_wpm": round(native, 1),
           "native_s": round(native_s, 2), "per_take": per_take, "builds": []}
    for target in [None] + [float(x) for x in a.targets.split(",") if x]:
        factor = 1.0 if target is None else target / native
        name = "native" if target is None else f"{int(target)}wpm"
        f = out / f"passage_{name}.wav"
        d = build(trimmed, a.gap, factor, f)
        heard = hear(f)
        res["builds"].append({"file": f.name, "target_wpm": target, "atempo": round(factor, 4),
                              "seconds": round(d, 2), "measured_wpm": round(n / d * 60, 1),
                              "match": match(text, heard)})
        print(res["builds"][-1], flush=True)
    (out / "rate.json").write_text(json.dumps(res, indent=1, ensure_ascii=False))
    print(json.dumps({k: v for k, v in res.items() if k not in ("per_take", "builds")}))


if __name__ == "__main__":
    main()
