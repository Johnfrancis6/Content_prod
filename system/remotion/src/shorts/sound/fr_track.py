#!/usr/bin/env python3
"""French audio track for the finished ENGLISH Shorts (« piste audio française », Franco 2026-12-24): same length, same sounds.

    python3 fr_track.py S1 WORK TAKES_DIR [TAKES_DIR ...]
Writes WORK/S1.frtrack/voice.wav, S1.frtrack.plan.json (the English plan with this voice) and S1.frtrack.json (lines, words, drift).
Each French line starts with its English line; spare time becomes pauses before the cue words, only where the voice dips by
itself (rule of make_short.py). A line too long is sped up by 6 % at most, then may start the next one a little late (printed).
Then: python3 system/sound_v3/mix_v3.py .../S1.frtrack.plan.json WORK OUT
"""
import json
import re
import sys
from pathlib import Path

if "--fr" not in sys.argv:
    sys.argv.append("--fr")
import make_short as ms  # noqa: E402
from fr_track_lines import NEW, TRACK  # noqa: E402

BREATH, MAX_TEMPO, MAX_HOLD = 0.24, 1.06, 0.8


def en_words(s):
    return re.findall(r"[a-z0-9']+", s.lower().replace("-", " "))


def main():
    import numpy as np
    import soundfile as sf
    from faster_whisper import WhisperModel
    sys.path.insert(0, str(ms.ROOT / "system" / "sound"))
    from final_voice import pcm16k
    short, work, dirs = sys.argv[1], Path(sys.argv[2]), [Path(d) for d in sys.argv[3:]]
    en = json.loads((ms.CODE / f"Short006{short}.timing.json").read_text())
    old = json.loads((ms.HERE / f"{short}.fr.takes.json").read_text())["lines"]
    keep = ms.HERE / f"{short}.frtrack.json"
    forced = json.loads(keep.read_text()).get("forced", {}) if keep.exists() else {}
    wm = WhisperModel("small", device="cpu", compute_type="int8", cpu_threads=2)
    out = work / f"{short}.frtrack"
    out.mkdir(parents=True, exist_ok=True)
    sr, res = 48000, []
    mix = np.zeros(int(en["duration"] * sr))
    busy = 0.0
    for i, (l, (tone, text, _, cue)) in enumerate(zip(en["lines"], TRACK[short]), 1):
        lid = f"L{short[1]}.01.{i:02d}"
        if i in NEW.get(short, {}):
            cand = []
            for d in dirs:
                ck = json.loads((d / "checks.json").read_text()).get(lid) if (d / "checks.json").exists() else None
                if ck and d.name.startswith("tr"):
                    cand.append((ck["wer"], d))
            src = next((d for _, d in cand if d.name == forced.get(lid)), min(cand)[1])
        else:
            src = next(d for d in dirs if d.name == old[lid]["take"])
        start = max(l["start"], busy + BREATH) if i > 1 else l["start"]
        nxt = en["lines"][i]["start"] if i < len(en["lines"]) else en["duration"] - 0.2
        room = nxt - BREATH - start
        edge = "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03"
        f, lv = out / f"{lid}.wav", out / f"{lid}_lv.wav"
        ms.ff("-i", src / f"{lid}.wav", "-af", f"{edge},areverse,{edge},areverse,afade=t=in:d=0.005", "-ar", sr, "-ac", 1, f)
        tempo = min(MAX_TEMPO, max(1.0, ms.dur(f) / room))
        speed = f"rubberband=tempo={tempo:.4f}:formant=preserved:pitchq=quality," if tempo > 1.001 else ""
        ms.ff("-i", f, "-af", f"{speed}volume={-16.0 - ms.lufs(f):.2f}dB,alimiter=limit=0.89:level=false", "-ar", sr, lv)
        segs, _ = wm.transcribe(pcm16k(lv), beam_size=5, language="fr", word_timestamps=True)
        heard = []
        for w in (w for s in segs for w in s.words):
            t = w.word.strip()
            if heard and t[:1] in "'’-":
                heard[-1] = (heard[-1][0] + t, heard[-1][1])
            else:
                heard.append((t, w.start))
        x, _ = sf.read(lv)
        said, sil = ms.words(text), ms.silences(x, sr)
        ws = [ms.onset(s, sil)[0] for s in ms.align(said, heard, len(x) / sr)]
        for k in range(1, len(ws)):
            ws[k] = max(ws[k], ws[k - 1] + 0.02)
        ew = l["w"]
        want = sorted((ew[ms.pick([w for w, _ in ew], e)][1], ms.pick(said, fr), e) for e, fr in cue.items())
        spare, last = room - len(x) / sr, -1
        for target, k, _ in want:
            late = target - (start + ws[k])
            if k == 0 or k <= last or late < 0.06 or spare < 0.06:
                continue
            at, depth = ms.dip(x, sr, ws[k], ws[k - 1])
            if depth > ms.DIP_DB:
                continue
            add = min(late, spare, MAX_HOLD)
            q, fo, fi = int(at * sr), int(0.02 * sr), int(0.008 * sr)
            a, b = x[:q].copy(), x[q:].copy()
            a[-fo:] *= np.linspace(1, 0, fo)
            b[:fi] *= np.linspace(0, 1, fi)
            x = np.concatenate([a, np.zeros(int(add * sr)), b])
            ws = [w + add if n >= k else w for n, w in enumerate(ws)]
            spare, last = spare - add, k
        p = int(start * sr)
        end = min(len(mix), p + len(x))
        if end < p + len(x):
            print(f"{lid} CUT AT THE END by {(p + len(x) - end) / sr:.2f}s")
        mix[p:end] += x[:end - p]
        busy = start + len(x) / sr
        g, n = [], 0
        for grp in text.split("|"):
            g.append(round(start + ws[n], 3))
            n += len(ms.words(grp))
        g[0] = round(start, 3)
        drift = {e: round(start + ws[k] - t, 2) for t, k, e in want}
        res.append({"id": f"L{i}", "text": text, "take": src.name, "start": round(start, 3), "end": round(busy, 3), "tempo": round(tempo, 3), "g": g, "drift": drift})
        print(f"{lid} {src.name} late {start - l['start']:.2f} tempo {tempo:.3f} left {spare:+.2f} drift {drift} | {' '.join(w for w, _ in heard)}")
    sf.write(out / "voice.wav", mix, sr)
    keep.write_text(json.dumps({"forced": forced, "duration": en["duration"], "lines": res}, indent=1, ensure_ascii=False), encoding="utf-8")
    plan = json.loads((ms.HERE / f"{short}.plan.json").read_text())
    plan.update(scene=plan["scene"] + " · French track", voice=f"{short}.frtrack/voice.wav")
    (ms.HERE / f"{short}.frtrack.plan.json").write_text(json.dumps(plan, indent=1), encoding="utf-8")


main()
