#!/usr/bin/env python3
"""Subtitles of the 006 Shorts from the measured timings: python3 make_srt.py OUT_DIR -> S1_en.srt, S1_fr.srt … (fr = French audio track)."""
import json
import sys
from pathlib import Path

CODE = Path(__file__).resolve().parents[5] / "system/remotion/src/shorts"


def stamp(t):
    ms = round(t * 1000)
    return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"


out = Path(sys.argv[1])
out.mkdir(parents=True, exist_ok=True)
for n in range(1, 7):
    for lang, f in (("en", CODE / f"Short006S{n}.timing.json"), ("fr", CODE / f"sound/S{n}.frtrack.json")):
        subs = []
        for l in json.loads(f.read_text(encoding="utf-8"))["lines"]:
            groups, edges, cur = [x.strip() for x in l["text"].split("|")], [*l["g"], l["end"]], None
            for g, a, b in zip(groups, edges, edges[1:]):
                if cur and len(cur[2]) + len(g) < 62 and (cur[1] - cur[0] < 1.6 or b - a < 0.9):
                    cur[1], cur[2] = b, f"{cur[2]} {g}"
                else:
                    cur = [a, b, g]
                    subs.append(cur)
        for x, y in zip(subs, subs[1:]):
            x[1] = min(max(x[1], x[0] + 1.0), y[0] - 0.01)
        t = []
        for i, (a, b, s) in enumerate(subs, 1):
            if len(s) > 34:  # two balanced lines
                k = min((j for j, c in enumerate(s) if c == " " and s[j + 1] not in "?!:;"), key=lambda j: abs(j - len(s) / 2))
                s = s[:k] + "\n" + s[k + 1:]
            t.append(f"{i}\n{stamp(a)} --> {stamp(b)}\n{s}\n")
        (out / f"S{n}_{lang}.srt").write_text("\n".join(t), encoding="utf-8")
