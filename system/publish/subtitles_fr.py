#!/usr/bin/env python3
"""07_publish/subtitles_fr.srt from the French voice (04_audio/fr/lines_fr.json, written by system/sound/french_fit.py).

Exact spoken text, numbers from 17 up in figures (easier to read). A cue starts with its sentence; inside a sentence the split is
estimated from the characters.    python3 system/publish/subtitles_fr.py videos/006-openai"""
import json
import re
import sys
from pathlib import Path

sys.path[:0] = [str(Path(__file__).parent), str(Path(__file__).parents[1] / "sound")]
from french_fit import sentences  # noqa: E402
from french_voice import TENS, UNITS  # noqa: E402
from subtitles import split_text, ts, wrap  # noqa: E402

VAL = {w: i for i, w in enumerate(UNITS)} | {w: t for t, w in TENS.items() if t != 80} | {"une": 1, "vingts": 20}
NUM = "|".join(sorted([*VAL, "cents", "cent", "mille"], key=len, reverse=True))


def value(ws):
    total = cur = 0
    for w in ws:
        if w == "et":
            continue
        if w == "mille":
            total, cur = total + max(cur, 1) * 1000, 0
        elif w in ("cent", "cents"):
            cur = max(cur, 1) * 100
        elif w in ("vingt", "vingts") and cur % 100 == 4 and w != ws[0]:
            cur += 76  # quatre-vingt
        else:
            cur += VAL[w]
    return total + cur


def figures(t):
    t = re.sub(r"\bdeux soixante\b", "2,60", t).replace("le dollar soixante", "le dollar\u200bsoixante")  # sums said without the unit
    t = re.sub(r"\b((?:vingt|trente|quarante|cinquante|soixante)[a-z-]*) cents\b", "\\1 \u200bcents", t, flags=re.I)  # 57 cents, not 5 700
    t = re.sub(r"(?<!vingt-)(?<!soixante-)dix-(sept|huit|neuf)", lambda m: {"sept": "17", "huit": "18", "neuf": "19"}[m[1]], re.sub(r"\bpour cent\b", "%", t))  # not in quatre-vingt-dix-neuf
    t = t.replace("deux mille 1", "201")  # 2017 … 2019

    def rep(m):
        n = value(re.split(r"[ -]", m[0].lower()))
        if m.string[max(0, m.start() - 1):m.start()] == "\u200b":
            return m[0]
        return m[0] if n < 17 else str(n) if 1900 < n < 2100 or n < 1000 else f"{n:,}".replace(",", "\u202f")
    t = re.sub(rf"\b(?:{NUM})(?:(?:-| et | )(?:{NUM}))*\b", rep, t, flags=re.I)
    t = re.sub(r"\b[Uu]n milliard (\d)00 millions", r"1,\1 milliard", t)
    t = re.sub(r"\b([Uu]n|deux) dollars? (\d\d)\b", lambda m: f"{'1' if m[1].lower() == 'un' else '2'},{m[2]} dollar{'s' if m[1] == 'deux' else ''}", t)
    return t.replace("dollar\u200bsoixante", "dollar soixante").replace("\u200b", "")


def main():
    v = Path(sys.argv[1])
    out = []
    for l in json.loads((v / "04_audio/fr/lines_fr.json").read_text(encoding="utf-8"))["lines"]:
        ss = sentences(l["text"])
        pieces = list(zip(ss, l["sentences"], [*l["sentences"][1:], l["end"]])) if len(l["sentences"]) == len(ss) else [(l["text"], l["start"], l["end"])]
        cues = []
        for text, a, b in pieces:
            parts = split_text(figures(text))
            total, t = sum(map(len, parts)), a
            for p in parts:
                e = t + (b - a) * len(p) / total
                cues.append([t, e, p])
                t = e
        k = 0
        while k < len(cues) - 1:  # very short sentences share a cue
            if (cues[k][1] - cues[k][0] < 1.3 or cues[k + 1][1] - cues[k + 1][0] < 1.0) and len(cues[k][2]) + len(cues[k + 1][2]) < 80:
                cues[k] = [cues[k][0], cues[k + 1][1], cues[k][2] + " " + cues[k + 1][2]]
                del cues[k + 1]
            else:
                k += 1
        out += cues
    srt = "\n".join(f"{n}\n{ts(a)} --> {ts(b)}\n{wrap(t)}\n" for n, (a, b, t) in enumerate(out, 1))
    (v / "07_publish/subtitles_fr.srt").write_text(srt, encoding="utf-8")
    print(len(out), "cues; longest row", max(len(r) for _, _, t in out for r in wrap(t).split("\n")), "; overlaps", sum(a[1] > b[0] + .001 for a, b in zip(out, out[1:])))


if __name__ == "__main__":
    main()
