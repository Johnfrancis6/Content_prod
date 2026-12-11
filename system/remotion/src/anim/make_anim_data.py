#!/usr/bin/env python3
"""Animation test data (session 06d, D-60): the voice side of the 3 animated minutes.

Reads the table read's excerpt (public/anim/excerpt.wav, cut from table_read.wav at --start/--end) and
videos/<video>/04_audio/table_read.json, and writes src/anim/voice_<video>.json:
  - amp: mouth openness per frame (RMS of the voice per 1/30 s, normalised per line, 0..1), only inside lines
  - words: per line, each script word with its start/end (faster-whisper small.en word times, aligned to the
    script words in order; a word Whisper missed gets the time between its neighbours)
Times are seconds from the excerpt start (frame = round(t * 30)). Scratch voices, never published.
Needs ffmpeg-free Python: numpy, faster-whisper (MIT, LIC-WSP-0001).
"""
import argparse, json, re, wave
from pathlib import Path

import numpy as np

FPS = 30


def read_wav(p):
    with wave.open(str(p)) as w:
        sr, n, ch = w.getframerate(), w.getnframes(), w.getnchannels()
        x = np.frombuffer(w.readframes(n), dtype=np.int16).astype(np.float32) / 32768
    if ch > 1:
        x = x.reshape(-1, ch).mean(1)
    return x, sr


def final_timing(audio_dir):
    """The final voice's lines and blocks in the table read's shape (block end = next block's start)."""
    bl = json.loads((audio_dir / "blocks.json").read_text())["blocks"]
    spk = {l["id"]: l["speaker"] for l in json.loads((audio_dir / "lines.json").read_text())["lines"]}
    lines = [{**l, "speaker": spk[l["id"]]} for b in bl for l in b["lines"]]
    blocks = [{"id": b["id"], "start": b["start"], "end": round(b["end"] + b["gap_after_s"], 3), "silence_s": 0} for b in bl]
    return {"lines": lines, "blocks": blocks}


def norm(w):
    return re.sub(r"[^a-z0-9$.%]", "", w.lower().replace("’", "'")).strip(".")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--video", default="001-nvidia")
    ap.add_argument("--start", type=float, required=True)
    ap.add_argument("--end", type=float, required=True)
    ap.add_argument("--wav", default="public/anim/excerpt.wav")
    ap.add_argument("--repo", default="../..")
    ap.add_argument("--out", default="src/anim/voice_001-nvidia.json")
    ap.add_argument("--final", action="store_true", help="stage 07: line times from 04_audio/blocks.json and lines.json "
                    "(final voice, --wav = the final voice.wav) instead of the table read")
    a = ap.parse_args()

    if a.final:  # 002 has no table read (optional in pipeline v2)
        tr = final_timing(Path(a.repo, "videos", a.video, "04_audio"))
    else:
        tr = json.loads(Path(a.repo, "videos", a.video, "04_audio", "table_read.json").read_text())
    script = json.loads(Path(a.repo, "videos", a.video, "02_story", "script.json").read_text())
    text = {}
    for s in script["sections"]:
        for b in s["blocks"]:
            for l in b.get("lines", []):
                text[l["id"]] = l["text"]
    lines = [l for l in tr["lines"] if l["start"] >= a.start - 0.01 and l["end"] <= a.end + 0.01]

    x, sr = read_wav(a.wav)
    nf = int(round((a.end - a.start) * FPS))
    hop = sr / FPS
    rms = np.array([np.sqrt(np.mean(x[int(i * hop): int((i + 1) * hop)] ** 2) + 1e-12) for i in range(nf)])
    amp = np.zeros(nf)

    from faster_whisper import WhisperModel
    wm = WhisperModel("small.en", device="cpu", compute_type="int8")
    out_lines = []
    for l in lines:
        t0, t1 = l["start"] - a.start, l["end"] - a.start
        f0, f1 = int(t0 * FPS), min(nf, int(np.ceil(t1 * FPS)))
        seg = rms[f0:f1]
        if len(seg):
            ref = np.percentile(seg, 95) or 1
            amp[f0:f1] = np.clip((seg / ref - 0.08) / 0.92, 0, 1)
        # word times on the line's own audio (decoded audio, not a path)
        clip = x[int(t0 * sr): int(t1 * sr)]
        clip16 = np.interp(np.arange(0, len(clip), sr / 16000), np.arange(len(clip)), clip).astype(np.float32)
        segs, _ = wm.transcribe(clip16, language="en", word_timestamps=True, beam_size=1, vad_filter=False)
        heard = [(norm(w.word), t0 + w.start, t0 + w.end) for sg in segs for w in sg.words]
        words = text[l["id"]].split()
        times = [None] * len(words)
        j = 0
        for i, w in enumerate(words):
            nw = norm(w)
            for k in range(j, min(j + 4, len(heard))):
                if heard[k][0] == nw or (nw and heard[k][0].startswith(nw[:4])):
                    times[i] = [round(heard[k][1], 3), round(heard[k][2], 3)]
                    j = k + 1
                    break
        # fill words Whisper missed or split differently: between known neighbours
        known = [i for i, t in enumerate(times) if t]
        for i, t in enumerate(times):
            if t:
                continue
            prev = max([k for k in known if k < i], default=None)
            nxt = min([k for k in known if k > i], default=None)
            lo = times[prev][1] if prev is not None else t0
            hi = times[nxt][0] if nxt is not None else t1
            gap_words = (nxt if nxt is not None else len(words)) - (prev if prev is not None else -1) - 1
            pos = i - (prev if prev is not None else -1) - 1
            step = (hi - lo) / max(gap_words, 1)
            times[i] = [round(lo + pos * step, 3), round(lo + (pos + 1) * step, 3)]
        matched = len(known) / max(len(words), 1)
        out_lines.append({"id": l["id"], "speaker": l["speaker"], "start": round(t0, 3), "end": round(t1, 3),
                          "matched": round(matched, 3), "words": [{"w": w, "s": t[0], "e": t[1]} for w, t in zip(words, times)]})
        print(l["id"], l["speaker"], f"{matched:.2f}", flush=True)

    Path(a.out).write_text(json.dumps({"video": a.video, "fps": FPS, "excerpt": [a.start, a.end], "frames": nf,
                                       "audio": "final voice (stage 07, 04_audio/blocks.json)" if a.final else "anim/excerpt.wav (table read, scratch voices, never published)",
                                       "word_times": "faster-whisper small.en, int8 CPU",
                                       "amp": [round(float(v), 2) for v in amp], "lines": out_lines}, separators=(",", ":")))
    print("wrote", a.out, nf, "frames")


if __name__ == "__main__":
    main()
