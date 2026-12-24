#!/usr/bin/env python3
"""007: pauses with a reason inside the lines (rhythm.txt), on the chosen takes; the words do not change.

    python3 rhythm.py apply TAKES_ROOT OUT    TAKES_ROOT holds the take folders named in lines.json (take_file)
    python3 rhythm.py assemble …              final_voice.py assemble (same arguments) with the pause of rhythm.txt after each line

Each inner pause is found from Whisper's word times (the sentence's last words), then the quietest point between that
word and the next one is stretched with silence up to the wanted length; a longer natural pause is kept. OUT is a take
folder for system/sound/final_voice.py (check, assemble).
"""
import json
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[2] / "system" / "sound"))


def table():
    rows = {}
    for r in (HERE / "rhythm.txt").read_text(encoding="utf-8").splitlines():
        if r.strip() and not r.startswith("#"):
            c = [x.strip() for x in r.split("|")] + [""] * 5
            inner = [(k.strip(), float(v)) for k, v in (x.split("=") for x in c[3].split(";") if x.strip())]
            rows[c[0]] = {"after": None if c[1] == "-" else float(c[1]), "why": c[2], "inner": inner, "tempo": float(c[4] or 1)}
    return rows


def words_of(wm, wav, canon, pcm16k):
    segs, _ = wm.transcribe(pcm16k(wav), beam_size=5, language="en", word_timestamps=True)
    return [(t, w.start, w.end) for s in segs for w in s.words for t in canon(w.word)]


def silence_around(y, sr, a, b):
    """Longest quiet run (10 ms frames) between a and b, s: (start, end)."""
    import numpy as np
    n = int(0.01 * sr)
    i0, i1 = max(int(a * sr) // n, 0), min(int(b * sr) // n, len(y) // n)
    e = np.array([np.sqrt(np.mean(y[i * n:(i + 1) * n] ** 2)) for i in range(i0, i1)])
    quiet = e < max(10 ** (-45 / 20), e.min() * 1.5)
    best, s = (0, 0), None
    for i, q in enumerate(list(quiet) + [False]):
        if q and s is None:
            s = i
        if not q and s is not None:
            if i - s > best[1] - best[0]:
                best = (s, i)
            s = None
    return (i0 + best[0]) * 0.01, (i0 + best[1]) * 0.01


def apply(root, out, only=""):
    import numpy as np
    import soundfile as sf
    from faster_whisper import WhisperModel
    from final_voice import canon, pcm16k
    root, out = Path(root), Path(out)
    out.mkdir(parents=True, exist_ok=True)
    wm = WhisperModel("small.en", device="cpu", compute_type="int8")
    lines = json.loads((HERE / "lines.json").read_text(encoding="utf-8"))["lines"]
    takes, notes = [], []
    if only:  # these lines again, the others kept
        takes = [t for t in json.loads((out / "takes.json").read_text(encoding="utf-8"))["takes"] if t["line"] not in only.split(",")]
        lines = [l for l in lines if l["id"] in only.split(",")]
    for l in lines:
        r = table()[l["id"]]
        src = root / l["take_file"]
        y, sr = sf.read(str(src))
        cuts = []
        if r["inner"]:
            w, pos = words_of(wm, src, canon, pcm16k), 0
            for key, want in r["inner"]:
                k = canon(key)
                hit = next((i for i in range(pos, len(w) - len(k)) if [x[0] for x in w[i:i + len(k)]] == k), None)
                if hit is None:
                    notes.append(f"{l['id']}: '{key}' not found in {' '.join(x[0] for x in w)}")
                    continue
                pos = j = hit + len(k)
                a, b = silence_around(y, sr, w[j - 1][1] + 0.6 * (w[j - 1][2] - w[j - 1][1]), w[j][1] + 0.5 * (w[j][2] - w[j][1]))
                if b - a < 0.04:  # two words said in one breath: a cut here would clip them
                    notes.append(f"{l['id']}: '{key}' left as said, no silence to stretch ({b - a:.2f} s)")
                    continue
                cuts.append(((a + b) / 2, max(want - (b - a), 0), round(b - a, 2), key))
        parts, p = [], 0
        for t, add, had, key in cuts:
            i, f = int(t * sr), int(0.008 * sr)
            seg = y[p:i].copy()
            if add > 0:
                seg[-f:] *= np.linspace(1, 0, f)
                y[i:i + f] *= np.linspace(0, 1, f)
                seg = np.concatenate([seg, np.zeros(int(add * sr))])
            parts.append(seg)
            p = i
        name = f"{l['id']}.wav"
        sf.write(out / name, np.concatenate(parts + [y[p:]]), sr)
        if r["tempo"] != 1:
            tmp = out / "tmp.wav"
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(out / name), "-af",
                            f"rubberband=tempo={r['tempo']}:formant=preserved:pitchq=quality", str(tmp)], check=True)
            tmp.replace(out / name)
        takes.append({"line": l["id"], "speaker": l["speaker"], "ref": l["ref_clip"], "text": l["text"], "said": l["spoken"], "file": name,
                      "audio_s": round(sf.info(str(out / name)).duration, 3), "compute_s": 0, "seed": l["seed"], "from": l["take_file"],
                      "pauses": [{"after": k, "had_s": h, "added_s": round(a, 2)} for _, a, h, k in cuts],
                      **({"tempo": r["tempo"]} if r["tempo"] != 1 else {}),
                      **({"pitch_semitones": l["pitch_semitones"]} if "pitch_semitones" in l else {})})
    takes.sort(key=lambda t: t["line"])
    (out / "takes.json").write_text(json.dumps({"model": "Qwen/Qwen3-TTS-12Hz-1.7B-Base", "note": "rhythm.txt applied to the chosen takes",
                                                "takes": takes}, indent=1, ensure_ascii=False), encoding="utf-8")
    added = sum(p["added_s"] for t in takes for p in t["pauses"])
    print(len(takes), "lines,", sum(len(t["pauses"]) for t in takes), "inner pauses, added", round(added, 1), "s")
    print("\n".join(notes))


def assemble(argv):
    """final_voice.py has one gap for every line: its source is run with the gap of rhythm.txt instead. The replaced
    lines are checked, so a change in final_voice.py stops here instead of giving a wrong timing."""
    src = HERE.parents[2] / "system" / "sound" / "final_voice.py"
    code = src.read_text(encoding="utf-8")
    for old, new in (("                    parts.append(gap); rel += GAP\n",
                      "                    g = AFTER[ls[j - 1]['id']]; gf = work / f'gap_{int(g * 1000)}.wav'\n"
                      "                    gf.exists() or ff('-f', 'lavfi', '-i', f'anullsrc=r={SR}:cl=mono', '-t', str(g), '-c:a', 'pcm_s16le', gf)\n"
                      "                    parts.append(gf); rel += g\n"),
                     ('"gap_s": GAP,', '"gap_s": "per line: 04_audio/rhythm.txt; between blocks 0.5 + the silence of the block",')):
        assert code.count(old) == 1, old
        code = code.replace(old, new)
    sys.argv = [str(src), "assemble", *argv]
    exec(compile(code, str(src), "exec"), {"__name__": "__main__", "__file__": str(src),
                                           "AFTER": {k: v["after"] for k, v in table().items()}})


if __name__ == "__main__":
    apply(*sys.argv[2:]) if sys.argv[1] == "apply" else assemble(sys.argv[2:])
