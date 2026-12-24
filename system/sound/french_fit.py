#!/usr/bin/env python3
"""French lines placed on the picture of the English final: same start times, same total length.

    python3 system/sound/french_fit.py VIDEO_DIR --cand DIR [--cand DIR2 …] --out DIR [--rate-max 1.12]

Needs `french_voice.py check` in every candidate folder. Per line: the take with the fewest wrong words, then the one that fits best.
A line starts with the English line. When both languages have the same number of sentences, each French sentence waits for its English
one (the picture is cued on the words); it starts earlier when the line would run over. Too long: faster, --rate-max at most (pitch
kept); still too long: LATE is printed and the wording must be shortened. A sentence is cut off only inside a real silence.
Writes OUT/voice_fr.wav + .mp3, `04_audio/fr/lines_fr.json` (times, rates, takes), `04_audio/fr/words_fr.json`."""
import argparse
import json
import re
import subprocess
from pathlib import Path

import numpy as np

SR, LUFS, GAP, SENT = 48000, -16.7, .16, .22  # level of the English voice; least silence between lines, between sentences
RMS = 10  # ms
MALE = -1.5  # semitones: the lines of men, as in English (D-115); the male_line clip alone is not heard as lower (measured 2026-12-24)


def ff(*args, data=None):
    p = subprocess.run(["ffmpeg", "-hide_banner", "-v", "error", *map(str, args)], input=data, capture_output=True)
    if p.returncode:
        raise SystemExit(p.stderr.decode()[-600:])
    return p.stdout


def load(f, *af):
    return np.frombuffer(ff("-i", f, *(("-af", ",".join(af)) if af else ()), "-ar", SR, "-ac", 1, "-f", "f32le", "-"), np.float32).copy()


def env(x):
    n = SR * RMS // 1000
    x = x[:len(x) // n * n].reshape(-1, n)
    return 20 * np.log10(np.sqrt((x ** 2).mean(1)) + 1e-7)


def loud(x):
    """Integrated loudness; a short line is repeated so that the gate has enough to measure."""
    y = np.tile(x, max(1, int(np.ceil(3 * SR / len(x)))))
    p = subprocess.run(["ffmpeg", "-hide_banner", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "ebur128", "-f", "null", "-"], input=y.tobytes(), capture_output=True)
    return float(re.findall(r"I: *(-?[0-9.]+) LUFS", p.stderr.decode())[-1])


def sentences(text):
    return [q for q in re.split(r"(?<=[.?!…:])[»\"”]?\s+(?=[«\"“]?\s?[A-ZÀ-Ý0-9])", text.replace("…,", ",")) if re.search(r"\w", q)]


def trim(x):
    e = env(x)
    on = np.flatnonzero(e > e.max() - 42)
    n = SR * RMS // 1000
    a, b = max(0, on[0] - 3) * n, min(len(x), (on[-1] + 9) * n)
    y = x[a:b].copy()
    k = int(.012 * SR)
    y[:k] *= np.linspace(0, 1, k)
    y[-3 * k:] *= np.linspace(1, 0, 3 * k)
    return y, a / SR


def split(x, off, words, sents):
    """Cut points (samples) between sentences: the longest silence near the word where each sentence ends."""
    counts = [len(re.findall(r"[\w’'-]*\w[\w’'-]*", s)) for s in sents]
    total, done, e, cuts, step = sum(counts), 0, env(x), [], RMS / 1000
    floor = e.max() - 30
    quiet, i = [], 0
    while i < len(e):
        j = i
        while j < len(e) and e[j] < floor:
            j += 1
        if j - i >= 10:
            quiet.append((i * step, j * step))
        i = max(j, i + 1)
    dur = len(x) / SR
    for c in counts[:-1]:
        done += c
        guess = words[min(len(words) - 1, round(done / total * len(words)) - 1)][2] - off if words else done / total * dur
        near = [q for q in quiet if abs((q[0] + q[1]) / 2 - guess) < max(.9, .12 * dur) and (not cuts or q[0] > cuts[-1][1])]
        if not near:
            return None
        best = max(near, key=lambda q: (q[1] - q[0]) - .25 * abs((q[0] + q[1]) / 2 - guess))
        cuts.append(best)
    return cuts


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("video")
    ap.add_argument("--cand", action="append", required=True)
    ap.add_argument("--out", required=True)
    ap.add_argument("--rate-max", type=float, default=1.12)
    ap.add_argument("--total", type=float, help="length of the English final, s (default: animatic.json)")
    ap.add_argument("--least", action="append", default=[], help="LINE=SECONDS: slowed so that it lasts at least that long (a figure that depends on the length of the sentence)")
    a = ap.parse_args()
    least = {k: float(q) for k, q in (x.split("=") for x in a.least)}
    from french_voice import lines
    v, out = Path(a.video), Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    (v / "04_audio/fr").mkdir(exist_ok=True)
    total = a.total or json.loads((v / "05_production/animatic.json").read_text())["duration"]
    en = [l for b in json.loads((v / "04_audio/blocks.json").read_text())["blocks"] for l in b["lines"]]
    enw = json.loads((v / "04_audio/words.json").read_text())
    ent = {l["id"]: l["text"] for l in json.loads((v / "04_audio/lines.json").read_text())["lines"]}
    texts = {i: (k, t) for i, k, t in lines(v)}
    cks = {c: json.loads((Path(c) / "checks.json").read_text()) for c in a.cand}
    mix, prev, rows, allw = np.zeros(int(total * SR), np.float32), -GAP, [], {}
    for n, l in enumerate(en):
        lid = l["id"]
        voice, text = texts[lid]
        nxt = en[n + 1]["start"] if n + 1 < len(en) else total - 2.0
        room = nxt - GAP - max(l["start"], prev + GAP)
        opts = []
        for c in a.cand:
            ck = cks[c].get(lid)
            f = Path(c) / f"{lid}.wav"
            if ck and f.exists():
                x, off = trim(load(f))
                opts.append((round(ck["wer"], 2), max(0, len(x) / SR / a.rate_max - room), abs(len(x) / SR - room) if len(x) / SR > room else 0, c, x, off, ck))
        opts.sort(key=lambda o: (o[1] > .12, o[0], o[1], o[2]))
        wer, _, _, c, x, off, ck = opts[0]
        fr_s, en_s = sentences(text), sentences(ent[lid])
        cuts = split(x, off, ck["words"], fr_s) if len(fr_s) > 1 else []
        aligned = bool(cuts) and len(fr_s) == len(en_s)
        parts, p0 = [], 0.0  # (start, end) in the take
        for q in (cuts or []) if aligned else []:
            parts.append((p0, min(q[0] + .06, q[1])))
            p0 = max(q[1] - .04, q[0])
        parts.append((p0, len(x) / SR))
        want = [l["start"]]
        if aligned:
            k = 0
            for s in en_s[:-1]:
                k += len(s.split())
                want.append(enw[lid][min(k, len(enw[lid]) - 1)][1])
        inner = [max(SENT, q[1] - q[0] if q[1] - q[0] < .45 else .45) for q in cuts] if aligned else []
        first, limit = max(l["start"], prev + GAP), nxt - GAP
        rate = 1.0
        while True:
            d = [(e - s) / rate for s, e in parts]
            g = [min(q, SENT) for q in inner] if rate > 1 else inner
            need = sum(d) + sum(g)
            if first + need <= limit + .005 or rate >= a.rate_max:
                break
            rate = round(rate + .01, 2)
        if lid in least:
            rate = min(1.0, round((sum(d) * rate) / (least[lid] - sum(g)), 3))
            d = [(e - s) / rate for s, e in parts]
        starts, t = [], first
        for k, w in enumerate(want):
            if k:
                own = starts[-1] + d[k - 1]
                latest = limit - sum(d[k:]) - sum(g[k:])
                t = max(own + g[k - 1], min(w, latest, own + 1.1))
            starts.append(t)
        end = starts[-1] + d[-1]
        y = x
        gain = 10 ** ((LUFS - loud(y)) / 20)
        for (s, e), at in zip(parts, starts):
            seg = x[int(s * SR):int(e * SR)] * gain
            shift = MALE if voice == "N:male_line" else 0
            if rate != 1.0 or shift:
                seg = np.frombuffer(ff("-f", "f32le", "-ar", SR, "-ac", 1, "-i", "-", "-af", f"rubberband=tempo={rate}:pitch={2 ** (shift / 12):.5f}:formant=preserved:pitchq=quality", "-f", "f32le", "-", data=seg.astype(np.float32).tobytes()), np.float32).copy()
            f = min(len(seg) // 4, int(.008 * SR))
            seg[:f] *= np.linspace(0, 1, f)
            seg[-f:] *= np.linspace(1, 0, f)
            i = int(at * SR)
            seg = seg[:len(mix) - i]
            mix[i:i + len(seg)] += seg
        wl = []
        for w, s, e in ck["words"]:
            k = max((q for q, p in enumerate(parts) if p[0] - .1 <= s - off), default=0)
            wl.append([w, round(starts[k] + max(0, s - off - parts[k][0]) / rate, 3), round(starts[k] + max(0, e - off - parts[k][0]) / rate, 3)])
        allw[lid] = wl
        late = round(end - limit, 2)
        rows.append({"id": lid, "voice": voice, "text": text, "start": round(starts[0], 3), "end": round(end, 3), "en_start": l["start"], "rate": rate, "wer": wer, "take": Path(c).name,
                     "sentences": [round(q, 3) for q in starts], "aligned": aligned, "gain_db": round(20 * np.log10(gain), 1), **({"pitch_semitones": MALE} if voice == "N:male_line" else {}), **({"over_s": late} if late > .02 else {})})
        flag = f"LATE {late} s" if late > .02 else ""
        if flag or rate > 1.06 or wer > .12 or (len(fr_s) > 1 and not aligned):
            print(lid, f"x{rate}", f"wer {wer}", flag, "" if aligned or len(fr_s) < 2 else f"one piece ({len(fr_s)} FR / {len(en_s)} EN sentences)", "|", text if flag else "", flush=True)
        prev = end
    pk = np.abs(mix).max()
    ff("-y", "-f", "f32le", "-ar", SR, "-ac", 1, "-i", "-", "-af", "alimiter=limit=0.84:level=false:attack=2:release=60", "-c:a", "pcm_s16le", out / "voice_fr.wav", data=mix.tobytes())
    ff("-y", "-i", out / "voice_fr.wav", "-b:a", "160k", out / "voice_fr.mp3")
    (v / "04_audio/fr/lines_fr.json").write_text(json.dumps({"total_s": total, "lines": rows}, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
    (v / "04_audio/fr/words_fr.json").write_text("{\n" + ",\n".join(f" {json.dumps(k)}: {json.dumps(w, ensure_ascii=False)}" for k, w in allw.items()) + "\n}\n", encoding="utf-8")
    r = [q["rate"] for q in rows]
    print(f"{len(rows)} lines, {sum(q > 1 for q in r)} faster (max x{max(r)}), {sum('over_s' in q for q in rows)} late, {sum(q['aligned'] for q in rows)} cut by sentence, peak before limiter {20 * np.log10(pk):.1f} dB")


if __name__ == "__main__":
    main()
