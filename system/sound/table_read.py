#!/usr/bin/env python3
"""A4 table read (stage 06): check every take with Whisper, lay the takes out on the script's
timeline and mix the whole read into one file. Scratch voices, never published.

    python3 system/sound/table_read.py --takes DIR --script .../script.json --out DIR2

Layout (the convention `est_duration_s` assumes, D-56): the takes in script order, trimmed of
edge silence (−45 dB), 0.5 s between lines, and each block's D-40 silence (`silence_s`, breaths
included) as silence after its last line; a silent block is silence only. Each take is levelled
to the same loudness (ffmpeg loudnorm, −18 LUFS) so a character is not louder than the narrator.

Writes to DIR2: `table_read.wav` and `.mp3`, `timeline.json` (every line and block with start and
end in seconds, Whisper's transcript and word match, the measured running time) and, with
`--only-check`, the Whisper part alone. A take with word match < 0.95 is listed in `flags`.

`--record VIDEO_DIR` also writes the Git record `VIDEO_DIR/04_audio/table_read.json` (formats.md; T2r
reads it), with the Drive paths given by `--drive` (default `audio/table_read`). Each flag carries a
verdict: `open` when new; a verdict A4 already wrote there (spelling, misread, remade) is kept while the
take is the same (same match).
Needs ffmpeg, faster-whisper (MIT, LIC-WSP-0001). Reuses rate_check.py's helpers.
"""
import argparse, json, subprocess, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from rate_check import dur, ff, match  # noqa: E402

EDGE = "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05"
SR = 24000


def blocks_in_order(script):
    for sec in script["sections"]:
        for b in sec["blocks"]:
            yield sec, b


def silence(path, seconds):
    ff("-f", "lavfi", "-i", f"anullsrc=r={SR}:cl=mono", "-t", f"{seconds:.3f}", "-c:a", "pcm_s16le", path)


def record(res, script, video, drive):
    """The Git record of the table read (formats.md > table_read.json); keeps A4's verdicts on unchanged flags."""
    import datetime as dt
    path = video / "04_audio" / "table_read.json"
    old = {f["id"]: f for f in json.loads(path.read_text())["flags"]} if path.exists() else {}
    flags = []
    for f in res["flags"]:
        o = old.get(f["id"])
        keep = o and o["match"] == f["match"]
        flags.append({"id": f["id"], "speaker": f["speaker"], "match": f["match"], "heard": f["heard"],
                      "verdict": o["verdict"] if keep else "open", **({"why": o["why"]} if keep and o.get("why") else {})})
    doc = {"video": script["video"], "script_version": script["version"], "date": dt.date.today().isoformat(),
           "takes": f"{drive}/takes", "mix": f"{drive}/table_read.mp3", "model": res["model"], "voices": res["voices"],
           "gap_s": res["gap_s"], "loudness": res["loudness"], "running_time_s": res["running_time_s"], "words": res["words"],
           "wpm_with_gaps_and_silences": res["wpm_with_gaps_and_silences"], "speech_only_wpm": res["speech_only_wpm"],
           "min_match": res["min_match"], "lines_checked": res["lines_checked"], "lines_at_or_above_min": res["lines_at_or_above_min"],
           "flags": flags,
           "blocks": [{"id": b["id"], "start": b["start"], "end": b["end"], "silence_s": b["silence_s"]} for b in res["blocks"]],
           "lines": [{"id": l["id"], "speaker": l["speaker"], "start": l["start"], "end": l["end"], "match": l["match"], "heard": l["heard"]}
                     for l in res["lines"]],
           "scratch": "never published"}
    path.write_text(json.dumps(doc, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"WROTE {path}")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--takes", required=True)
    ap.add_argument("--script", required=True)
    ap.add_argument("--gap", type=float, default=0.5)
    ap.add_argument("--min-match", type=float, default=0.95)
    ap.add_argument("--only-check", action="store_true", help="Whisper check only, no mixdown")
    ap.add_argument("--out", required=True)
    ap.add_argument("--record", help="video folder: write 04_audio/table_read.json")
    ap.add_argument("--drive", default="audio/table_read", help="Drive folder of the table read, relative to the video")
    a = ap.parse_args()

    import numpy as np
    from faster_whisper import WhisperModel
    wm = WhisperModel("small.en", device="cpu", compute_type="int8")

    def hear(f):
        pcm = subprocess.check_output(["ffmpeg", "-loglevel", "error", "-i", str(f), "-f", "f32le",
                                       "-ac", "1", "-ar", "16000", "-"])
        segs, _ = wm.transcribe(np.frombuffer(pcm, np.float32), beam_size=5, language="en")
        return " ".join(s.text.strip() for s in segs)

    takes_dir, out = Path(a.takes), Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    work = out / "work"; work.mkdir(exist_ok=True)
    script = json.loads(Path(a.script).read_text(encoding="utf-8"))
    meta = json.loads((takes_dir / "takes.json").read_text(encoding="utf-8"))
    takes = {t["line"]: t for t in meta["takes"]}
    old = {}
    prev = out / "timeline.json"
    if prev.exists():  # reuse Whisper results of takes already checked (same file size)
        for l in json.loads(prev.read_text())["lines"]:
            old[l["id"]] = l

    gap = work / "gap.wav"; silence(gap, a.gap)
    parts, lines, blocks, flags, missing = [], [], [], [], []
    t = 0.0
    for sec, b in blocks_in_order(script):
        b_start = t
        for l in b.get("lines", []):
            tk = takes.get(l["id"])
            if not tk or not (takes_dir / tk["file"]).exists():
                missing.append(l["id"]); continue
            src = takes_dir / tk["file"]
            trimmed, level = work / f"{l['id']}_t.wav", work / f"{l['id']}.wav"
            ff("-i", src, "-af", f"{EDGE},areverse,{EDGE},areverse", "-ar", str(SR), "-ac", "1", trimmed)
            ff("-i", trimmed, "-af", "loudnorm=I=-18:TP=-2:LRA=7", "-ar", str(SR), "-ac", "1", "-c:a", "pcm_s16le", level)
            d = dur(level)
            o = old.get(l["id"])
            if o and o.get("raw_bytes") == src.stat().st_size:
                heard = o["heard"]
            else:
                heard = hear(trimmed)
            m = match(l["text"], heard)
            rec = {"id": l["id"], "block": b["id"], "section": sec["id"], "speaker": l["speaker"],
                   "words": l["words"], "text": l["text"], "start": round(t, 3), "end": round(t + d, 3),
                   "heard": heard, "match": m, "raw_bytes": src.stat().st_size}
            lines.append(rec)
            if m < a.min_match:
                flags.append({"id": l["id"], "speaker": l["speaker"], "match": m, "text": l["text"], "heard": heard})
            print(f"{l['id']} {l['speaker']:8} {m:.3f} {d:5.2f}s", flush=True)
            parts += [level, gap]
            t += d + a.gap
        if b.get("silence_s"):
            s = work / f"sil_{b['id']}.wav"; silence(s, b["silence_s"])
            parts.append(s); t += b["silence_s"]
        blocks.append({"id": b["id"], "section": sec["id"], "context": b.get("context", ""),
                       "start": round(b_start, 3), "end": round(t, 3), "silence_s": b.get("silence_s", 0)})

    words = sum(l["words"] for l in lines)
    speech = sum(l["end"] - l["start"] for l in lines)
    res = {"script": a.script, "script_version": script.get("version"), "takes": str(takes_dir),
           "model": meta.get("model"), "voices": {k: v["ref"] for k, v in meta.get("voices", {}).items()},
           "gap_s": a.gap, "loudness": "each take loudnorm I=-18 LUFS, TP -2 dB",
           "running_time_s": round(t, 2), "words": words,
           "wpm_with_gaps_and_silences": round(words / t * 60, 1) if t else None,
           "speech_only_wpm": round(words / speech * 60, 1) if speech else None,
           "est_duration_s_script": script["stats"]["est_duration_s"],
           "lines_checked": len(lines), "min_match": a.min_match,
           "lines_at_or_above_min": sum(l["match"] >= a.min_match for l in lines),
           "flags": flags, "missing": missing, "blocks": blocks, "lines": lines,
           "scratch": "never published"}
    if not a.only_check and not missing:
        lst = work / "list.txt"
        lst.write_text("".join(f"file '{p.resolve()}'\n" for p in parts))
        wav = out / "table_read.wav"
        ff("-f", "concat", "-safe", "0", "-i", lst, "-c:a", "pcm_s16le", wav)
        ff("-i", wav, "-c:a", "libmp3lame", "-b:a", "128k", out / "table_read.mp3")
        res["mix_s"] = round(dur(wav), 2)
    prev.write_text(json.dumps(res, indent=1, ensure_ascii=False), encoding="utf-8")
    if a.record and not missing:
        record(res, script, Path(a.record), a.drive)
    print(json.dumps({k: v for k, v in res.items() if k not in ("blocks", "lines")}, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
