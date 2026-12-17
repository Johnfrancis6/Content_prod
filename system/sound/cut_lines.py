#!/usr/bin/env python3
"""v3 block C step 2: cut a character file recorded by Franco (all of a speaker's lines in script order, one file)
into one WAV per line, at Whisper's word times.

    python3 system/sound/cut_lines.py --script .../script.json --map CH01="Jensen.mp3" --map CH02=... \
        --src DIR_WITH_THE_FILES --out DIR [--model small.en]

Each file is decoded by ffmpeg (float32 16 kHz mono; faster-whisper with av 15 fails on a path, 2026-12-17),
transcribed with word timestamps, and the words are aligned to the speaker's script lines (difflib on canonical
words). A line runs from its first word − 0.08 s to its last word + 0.20 s, each edge first moved to the nearest silence
(10 ms RMS under −50 dBFS: Whisper's word times can be late), never into the next
line's first word (cut at the middle of the gap when the gap is shorter). The cut is taken from the original file
(48 kHz mono 16-bit), with 10 ms fades. Writes OUT/<line>.wav, OUT/cuts.json and OUT/takes.json (qwen_takes.py layout, for final_voice.py) (times, words heard, matched share).
Needs ffmpeg, faster-whisper (LIC-WSP-0001).
"""
import argparse, difflib, json, re, subprocess, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from qwen_takes import script_lines  # noqa: E402

PRE, POST, SR = 0.08, 0.20, 48000


def words(text):
    text = text.replace("’", "'").lower()
    text = re.sub(r"\bfavor\b", "favour", text)
    return [w for w in re.sub(r"[^a-z0-9' ]", " ", text.replace("-", " ")).replace("'", "").split() if w]


def decode16k(path):
    import numpy as np
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-ac", "1", "-ar", "16000", "-f", "f32le", "-"],
                         check=True, capture_output=True).stdout
    return np.frombuffer(raw, dtype=np.float32)


SIL_DB, HOP = -50.0, 0.01


def envelope(pcm):
    """10 ms RMS in dBFS."""
    import numpy as np
    n = int(16000 * HOP)
    k = len(pcm) // n
    fr = pcm[:k * n].reshape(k, n)
    return 20 * np.log10(np.sqrt((fr ** 2).mean(axis=1)) + 1e-9)


def silent_before(env, t, floor):
    """Start of the sound that holds time t: walk back while louder than SIL_DB, never before floor."""
    i = int(t / HOP)
    while i > 0 and (i - 1) * HOP > floor and env[i - 1] > SIL_DB:
        i -= 1
    return i * HOP


def silent_after(env, t, ceil):
    i = int(t / HOP)
    while i < len(env) and (i + 1) * HOP < ceil and env[i] > SIL_DB:
        i += 1
    return i * HOP


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--script", required=True)
    ap.add_argument("--map", action="append", required=True, help="SPEAKER=FILE (file name in --src)")
    ap.add_argument("--src", required=True)
    ap.add_argument("--out", required=True)
    ap.add_argument("--model", default="small.en")
    ap.add_argument("--lexicon", default="channel/lexicon.tsv")
    a = ap.parse_args()
    from faster_whisper import WhisperModel
    model = WhisperModel(a.model, device="cpu", compute_type="int8")
    out = Path(a.out); out.mkdir(parents=True, exist_ok=True)
    lines = script_lines(a.script)
    report = {"model": a.model, "pre_s": PRE, "post_s": POST, "files": {}, "lines": []}
    for m in a.map:
        spk, fname = m.split("=", 1)
        src = Path(a.src) / fname
        mine = [l for l in lines if l["speaker"] == spk]
        pcm = decode16k(src)
        total = len(pcm) / 16000
        env = envelope(pcm)
        segs, _ = model.transcribe(pcm, language="en", beam_size=5, word_timestamps=True)
        heard = [w for s in segs for w in s.words]
        hw = [(words(w.word) or [""])[0] for w in heard]
        exp, owner = [], []
        for i, l in enumerate(mine):
            ws = words(l["text"]); exp += ws; owner += [i] * len(ws)
        sm = difflib.SequenceMatcher(a=exp, b=hw, autojunk=False)
        hit = {}  # line index -> heard word indexes that match the script
        span = {}  # line index -> every heard word index it owns (a misheard word belongs to its line too)
        for op, a0, a1, b0, b1 in sm.get_opcodes():
            for k in range(b1 - b0):
                if op == "insert":  # a word heard but not written: it goes with the previous script word
                    o = owner[max(a0 - 1, 0)]
                else:
                    o = owner[min(a0 + (k * (a1 - a0)) // (b1 - b0), a1 - 1)]
                span.setdefault(o, []).append(b0 + k)
                if op == "equal":
                    hit.setdefault(o, []).append(b0 + k)
        report["files"][spk] = {"file": fname, "heard": " ".join(w.word.strip() for w in heard),
                                "lines": len(mine), "matched_words": sum(len(v) for v in hit.values()), "script_words": len(exp)}
        spans = []
        for i, l in enumerate(mine):
            idx = span.get(i)
            if not idx:
                spans.append(None); continue
            spans.append((min(idx), max(idx)))
        for i, l in enumerate(mine):
            if spans[i] is None:
                report["lines"].append({"id": l["id"], "speaker": spk, "status": "not_found"}); continue
            w0, w1 = spans[i]
            prev_end = heard[w0 - 1].end if w0 > 0 else 0.0
            nxt = heard[w1 + 1].start if w1 + 1 < len(heard) else total
            # Whisper's word times can be 0.4 s late (003 'Revenue', 2026-12-17): snap to the real silence
            s0 = silent_before(env, heard[w0].start, prev_end)
            e0 = silent_after(env, heard[w1].end, nxt)
            start = max(s0 - PRE, (prev_end + s0) / 2 if w0 > 0 else 0.0, 0.0)
            end = min(e0 + POST, (e0 + nxt) / 2 if w1 + 1 < len(heard) else total)
            f = out / f"{l['id']}.wav"
            dur = end - start
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{start:.3f}", "-t", f"{dur:.3f}", "-i", str(src),
                            "-ac", "1", "-ar", str(SR), "-c:a", "pcm_s16le",
                            "-af", f"afade=t=in:d=0.01,afade=t=out:st={max(dur - 0.01, 0):.3f}:d=0.01", str(f)], check=True)
            n = len(words(l["text"]))
            report["lines"].append({"id": l["id"], "speaker": spk, "text": l["text"], "file": f.name,
                                    "src": fname, "start_s": round(start, 3), "end_s": round(end, 3),
                                    "duration_s": round(dur, 3),
                                    "heard": " ".join(w.word.strip() for w in heard[w0:w1 + 1]),
                                    "matched": round(len(hit.get(i, [])) / n, 3), "status": "cut"})
            print(report["lines"][-1], flush=True)
    order = {l["id"]: k for k, l in enumerate(lines)}
    report["lines"].sort(key=lambda r: order[r["id"]])
    # takes.json in the qwen_takes.py layout, so final_voice.py check/assemble take these lines as candidates
    from qwen_takes import lexicon
    from spoken import spoken
    lex = lexicon(a.lexicon)
    takes = [{"line": r["id"], "speaker": r["speaker"], "ref": r["src"], "text": r["text"], "said": spoken(r["text"], lex),
              "file": r["file"], "audio_s": r["duration_s"], "compute_s": 0, "seed": 0}
             for r in report["lines"] if r["status"] == "cut"]
    (out / "takes.json").write_text(json.dumps({"model": "recorded by Franco (ElevenLabs Eleven v4), cut by cut_lines.py",
                                                "mode": "recorded", "voices": {}, "seed": 0, "load_s": 0, "takes": takes},
                                               indent=1, ensure_ascii=False), encoding="utf-8")
    (out / "cuts.json").write_text(json.dumps(report, indent=1, ensure_ascii=False), encoding="utf-8")


if __name__ == "__main__":
    main()
