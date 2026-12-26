#!/usr/bin/env python3
"""French voice of 008 laid on the English timing (same script as 007), to be a second audio track on the same picture.

    python3 place.py TAKES_ROOT OUT_DIR        TAKES_ROOT holds s<seed>/ folders of make_fr.py
Best take per line (words first, then length). A take is cut at its sentences; each sentence starts at the English one when the counts match,
later if the previous one is still speaking. Speed-up at most MAXT (pitch kept). Writes OUT/voice_fr.wav (same length as the English voice),
lines_fr.json (times, take, speed) and prints the lines that do not fit."""
import json
import re
import subprocess
import sys
from difflib import SequenceMatcher
from pathlib import Path

import numpy as np
import soundfile as sf

HERE = Path(__file__).resolve().parent
sys.path[:0] = [str(HERE), str(HERE.parent)]
from make_fr import script, wer  # noqa: E402
MAXT, GAP, INNER, SR = 1.12, .16, .14, 24000
UP = 1.04  # quoted men and the student: 4 % faster and higher by resampling, never a pitch shifter (D-138)


def letters(s):
    import unicodedata
    return [c for c in unicodedata.normalize("NFD", s.lower()) if c.isalnum()]


def sentences(t):
    return [q for q in re.split(r"(?<=[.?!:…])[»\s]+", t.strip()) if letters(q)]


def trim(y):
    n = SR // 100
    e = np.sqrt(np.convolve(y ** 2, np.ones(n) / n, "same"))
    k = np.flatnonzero(e > max(e.max() * .02, 10 ** (-48 / 20)))
    a, b = max(k[0] - n * 2, 0), min(k[-1] + n * 5, len(y))
    y = y[a:b].copy(); f = n // 2
    y[:f] *= np.linspace(0, 1, f); y[-n:] *= np.linspace(1, 0, n)
    return y


def quiet_cut(y, a, b):
    """Longest quiet run between a and b (s), (start, end)."""
    n = SR // 100
    i0, i1 = max(int(a * 100), 0), min(int(b * 100), len(y) // n)
    e = np.array([np.sqrt(np.mean(y[i * n:(i + 1) * n] ** 2)) for i in range(i0, i1)])
    if not len(e):
        return 0, 0
    q, best, s = list(e < 10 ** (-42 / 20)) + [False], (0, 0), None
    for i, v in enumerate(q):
        if v and s is None:
            s = i
        if not v and s is not None:
            best, s = max(best, (s, i), key=lambda r: r[1] - r[0]), None
    return (i0 + best[0]) / 100, (i0 + best[1]) / 100


def cut(y, said, wm, key, cache):
    """The take cut into its sentences: [(sentence numbers, audio)]."""
    sn = sentences(said)
    if len(sn) < 2:
        return [([0], trim(y))]
    if key not in cache:
        import librosa
        segs, _ = wm.transcribe(librosa.resample(y.astype(np.float32), orig_sr=SR, target_sr=16000), beam_size=5, language="fr", word_timestamps=True)
        cache[key] = [(w.word, w.start, w.end) for s in segs for w in s.words]
    h, ht = [], []
    for w, wa, wb in cache[key]:
        ls = letters(w)
        for i, c in enumerate(ls):
            h.append(c); ht.append(wa + (wb - wa) * (i + .5) / len(ls))
    t = [c for q in sn for c in letters(q)]
    xs, ys = [0], [0]
    for a, b, n in SequenceMatcher(None, t, h, autojunk=False).get_matching_blocks():
        for i in range(n):
            xs.append(a + i + 1); ys.append(ht[b + i])
    xs.append(len(t) + 1); ys.append(len(y) / SR)
    out, p, k, names = [], 0, 0, [0]
    for j, q in enumerate(sn[:-1]):
        k += len(letters(q))
        m = np.interp(k + .5, xs, ys)
        a, b = quiet_cut(y, m - .45, m + .55)
        if b - a >= .07 and (a + b) / 2 * SR - p > .2 * SR and len(y) - (a + b) / 2 * SR > .2 * SR:
            out.append((names, trim(y[p:int((a + b) / 2 * SR)]))); p = int((a + b) / 2 * SR); names = []
        names = names + [j + 1]
    out.append((names, trim(y[p:])))
    return out


def tempo(y, r, up=False):
    if up:
        import librosa
        y = librosa.resample(y.astype(np.float32), orig_sr=int(SR * UP), target_sr=SR).astype(float)
    if abs(r - 1) < .005:
        return y
    q = subprocess.run(["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", f"rubberband=tempo={r:.4f}:formant=preserved:pitchq=quality", "-f", "f32le", "-"],
                       input=y.astype(np.float32).tobytes(), capture_output=True, check=True).stdout
    return trim(np.frombuffer(q, np.float32).astype(float))


def lufs(f):
    s = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(f), "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
    return float(re.findall(r"I:\s+(-?[\d.]+) LUFS", s)[-1])


def main(root, out):
    from faster_whisper import WhisperModel
    wm = WhisperModel("small", device="cpu", compute_type="int8")
    root, out = Path(root), Path(out); out.mkdir(parents=True, exist_ok=True)
    cf = out / "word_cache.json"; cache = json.loads(cf.read_text()) if cf.exists() else {}
    blocks = json.loads((HERE.parent / "blocks.json").read_text())["blocks"]
    words = json.loads((HERE.parent / "words.json").read_text())
    en = {}
    def walk(o):
        if isinstance(o, dict):
            if str(o.get("id", "")).startswith("L") and "text" in o:
                en[o["id"]] = o["text"]
            [walk(v) for v in o.values()]
        elif isinstance(o, list):
            [walk(v) for v in o]
    walk(json.loads((HERE.parents[1] / "02_story/script.json").read_text()))
    E = [l for b in blocks for l in b["lines"]]
    last = {b["lines"][-1]["id"] for b in blocks}
    total = blocks[-1]["end"] + blocks[-1].get("gap_after_s", 0)
    fr = {x["id"]: x for x in script()}
    ck = {int(d.name[1:]): json.loads((d / "checks.json").read_text()) for d in sorted(root.glob("s[0-9]*")) if (d / "checks.json").exists()}
    pick = {q.split()[0]: int(q.split()[1]) for q in (HERE / "pick.txt").read_text().splitlines() if q[:1] == "L"} if (HERE / "pick.txt").exists() else {}
    voice, rows, prev, over = np.zeros(int((total + 3) * SR)), [], -1, []
    for i, l in enumerate(E):
        lid, x = l["id"], fr[l["id"]]
        slot = (E[i + 1]["start"] if i + 1 < len(E) else l["end"] + 2) - l["start"] - (.3 if lid in last else GAP)
        cand = [(wer(x["text"], c[lid]["heard"]), max(c[lid]["s"] / MAXT - slot, 0), s) for s, c in ck.items() if lid in c]
        cand = [q for q in cand if q[2] == pick.get(lid, q[2])]
        w, _, seed = min(cand, key=lambda q: (round(max(q[0], .04) * 25), q[1], q[0]))
        parts = cut(sf.read(str(root / f"s{seed}/{lid}.wav"))[0], x["text"], wm, f"s{seed}/{lid}", cache)
        cf.write_text(json.dumps(cache))
        es, toks = sentences(en[lid]), words[lid]
        tgt = None
        if len(es) == len(sentences(x["text"])) and len(es) > 1:
            starts, n = [], 0
            for q in es:
                starts.append(toks[min(n, len(toks) - 1)][1]); n += len(q.split())
            tgt = [starts[nm[0]] for nm, _ in parts]
        t0, end = max(l["start"], prev + GAP), l["start"] + slot
        need = sum(len(y) for _, y in parts) / SR + INNER * (len(parts) - 1)
        r = min(max(need / max(end - t0, .3), 1), MAXT)
        parts = [tempo(y, r, x["up"]) for _, y in parts]
        d = [len(y) / SR for y in parts]
        if tgt is None:  # no pair of sentences: the pauses of the take, shared out
            room = max(min(l["end"], end) - t0 - sum(d) , INNER * (len(d) - 1))
            g = min(room / max(len(d) - 1, 1), .45)
            tgt = [t0 + sum(d[:k]) + g * k for k in range(len(d))]
        late = [0] * len(d); lim = max(end, t0 + sum(d) + INNER * (len(d) - 1))
        for k in range(len(d) - 1, -1, -1):  # the latest start that still lets the rest fit
            late[k] = lim - d[k]; lim = late[k] - INNER
        p, at = t0, []
        for k in range(len(d)):
            s = max(p, min(tgt[k], late[k])); at.append(round(s, 3)); p = s + d[k] + INNER
        prev = at[-1] + d[-1]
        y = np.concatenate(parts); act = np.sqrt(np.mean(y[np.abs(y) > .01] ** 2))
        gain = min(10 ** (-17.5 / 20) / act, 10 ** (-1.5 / 20) / np.abs(y).max() * 1.4)
        for s, q in zip(at, parts):
            j = int(s * SR); voice[j:j + len(q)] += np.tanh(q * gain * 1.0) if np.abs(q * gain).max() > .95 else q * gain
        spill = prev - (end + GAP - .05)
        if spill > 0:
            over.append((lid, round(spill, 2)))
        rows.append({"id": lid, "voice": x["ref"].replace("NARRATOR_FR_", "N:").replace("FEMALE_FR_", "F:"), "text": x["text"], "start": at[0], "end": round(prev, 3), "en_start": round(l["start"], 3),
                     "rate": round(r, 3), "wer": w, "take": f"s{seed}", "sentences": at, "aligned": len(at) == len(sentences(x["text"])), "gain_db": round(20 * float(np.log10(gain)), 1),
                     **({"over_s": round(spill, 2)} if spill > 0 else {})})
    voice = voice[:int(round(sf.info(str(HERE.parents[3] / "system/remotion/public/v3/008-tesla-spacex/voice.wav")).duration * SR))]
    sf.write(out / "voice_fr.wav", voice, SR, subtype="FLOAT")
    up = lufs(HERE.parents[3] / "system/remotion/public/v3/008-tesla-spacex/voice.wav") - lufs(out / "voice_fr.wav")  # as loud as the English voice: the effects keep their place
    sf.write(out / "voice_fr.wav", voice * 10 ** (up / 20), SR, subtype="FLOAT")  # peaks are held by the limiter of final_mix.py
    for q in rows:
        q["gain_db"] = round(q["gain_db"] + up, 1)
    (HERE / "lines_fr.json").write_text(json.dumps({"total_s": round(len(voice) / SR, 3), "lines": rows}, indent=1, ensure_ascii=False) + "\n")
    t = [q["rate"] for q in rows]
    print(f"{len(rows)} lines; sped up: {sum(q > 1.005 for q in t)}, over 1.08: {sum(q > 1.08 for q in t)}; late over 0.2 s: {[(q['id'], round(q['start'] - q['en_start'], 2)) for q in rows if q['start'] - q['en_start'] > .2]}")
    print("do not fit:", over)
    print("words to check:", [(q["id"], q["wer"], ck[int(q["take"][1:])][q["id"]]["heard"]) for q in rows if q["wer"] > .06])


if __name__ == "__main__":
    main(*sys.argv[1:3])
