#!/usr/bin/env python3
"""Timing check of a v3 animatic (research_notes/concurrence/youtubers_method_timing_2026-12-24.md, section 4):

    python3 system/v3/check_timing.py videos/006-openai [--late 0.15] [--still 3.0]

  1. pauses between the lines: how many of each length (all the same = the voice sounds read);
  2. objects that carry a word or figure the narrator says: when they appear against that word. Late by more than --late = FAIL;
     long before (> 1.2 s) = listed;
  3. stretches longer than --still without any scripted event (cut, arrival, exit, gesture, move): each one is fixed or explained.
  4. texts cut by the frame: a sign, figure, tag or calendar whose box crosses the edge at the end of the shot's move (box estimated
     from the text size: look at the frame before changing anything).
Needs 04_audio/words.json (final_voice.py --words) and 05_production/animatic.json. Writes 05_production/checks/timing.json.
"""
import json
import re
import sys
from collections import Counter
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "sound"))
import spoken  # noqa: E402

STOP = set("the a an of to and or in on at is it its his her he she they we you for by with no not so but that this what who when one".split())


def toks(text):
    text = spoken.numbers_in_words(re.sub(r"\s+", " ", text)).lower()
    return [w for w in re.sub(r"[^a-z' ]", " ", text.replace("-", " ")).replace("'", "").split() if w]


def main():
    vdir = Path(sys.argv[1])
    opt = lambda k, d: float(sys.argv[sys.argv.index(k) + 1]) if k in sys.argv else d  # noqa: E731
    late, still = opt("--late", .15), opt("--still", 3.0)
    data = json.loads((vdir / "05_production/animatic.json").read_text())
    pre = data.get("audio_offset", 0) or 0
    timing = json.loads((vdir / "04_audio/blocks.json").read_text())
    words = json.loads((vdir / "04_audio/words.json").read_text())
    lines = [l for b in timing["blocks"] for l in b["lines"]]
    gaps = Counter(round(b["start"] - a["end"], 1) for a, b in zip(lines, lines[1:]))
    print("1. pauses between lines (s: count):", ", ".join(f"{k:g}: {v}" for k, v in sorted(gaps.items())))

    fails, early, n = [], [], 0
    shots = data["shots"]
    for b in data["blocks"]:
        said = [(t, w[1] + pre, w[0]) for lid, ws in words.items() if lid[1:6] == b["id"][1:] for w in ws for t in toks(w[0])]
        for e in b["els"] + [o for o in data.get("overlays", []) if o["t"] != "label" and b["from"] <= o["at"] < b["to"]]:
            if not e.get("text") or e["t"] == "qb" or not any(s["block"] == b["id"] and s["from"] - .3 <= e["at"] < s["to"] for s in shots):
                continue
            tx = [t for t in toks(e["text"]) if t not in STOP]
            hits = [t for tk in tx for k, t, _ in said if k == tk]
            if not hits:
                continue
            n += 1
            d = min((e["at"] - t for t in hits), key=abs)
            cut = max((s["from"] for s in shots if s["from"] <= e["at"] + .05), default=0)
            r = {"block": b["id"], "text": e["text"].replace("\n", " ")[:40], "at": round(e["at"], 2), "offset_s": round(d, 2)}
            if d > late:
                fails.append(r)
            elif d < -1.2 and e["at"] - cut > .1:
                early.append(r)
    mf = vdir / "05_production/direction/meta.json"
    okd = json.loads(mf.read_text()).get("timing_ok", {}) if mf.exists() else {}
    fails = [r for r in fails if r["text"] not in okd]
    print(f"2. {n} words or figures shown and said: {len(fails)} late by more than {late} s, {len(early)} much too early")
    for r in fails:
        print("   LATE ", r)
    for r in early:
        print("   EARLY", r)

    ev = [s["from"] for s in shots] + [data["duration"]]
    for s in shots:
        if s.get("pan"):
            a, d = s.get("pan_t") or [.15, s["to"] - s["from"] - .5]
            ev += [s["from"] + a, s["from"] + a + d]
        ev += [s["shake"]] if s.get("shake") is not None else []
    for b in data["blocks"]:
        lo, hi = min((s["from"] for s in shots if s["block"] == b["id"]), default=0), max((s["to"] for s in shots if s["block"] == b["id"]), default=0)
        for x in b["els"] + b["cast"]:
            t = [x.get("at"), x.get("until")] + [q["t"] for q in x.get("beats", [])] + [k[0] for q in ("mv", "val", "expr", "views") for k in x.get(q, [])]
            t += [r["a"] for r in x.get("reach", [])] + [q for r in x.get("talk", []) for q in r]
            ev += [v for v in t if v is not None and lo <= v <= hi]
    ev = sorted(ev)
    holes = [{"from": round(a, 2), "s": round(c - a, 1), "shot": next(s["id"] for s in shots if s["from"] <= a + .01 < s["to"]), "block": next(s["block"] for s in shots if s["from"] <= a + .01 < s["to"])}
             for a, c in zip(ev, ev[1:]) if c - a > still and a < data["duration"] - .1]
    print(f"3. {len(holes)} stretch(es) over {still} s without an event")
    for h in sorted(holes, key=lambda h: -h["s"]):
        print(f"   {int(h['from'] // 60)}:{h['from'] % 60:04.1f}  {h['s']} s  shot {h['shot']} ({h['block']})")
    cut = []
    for s in shots:
        b = next(b for b in data["blocks"] if b["id"] == s["block"])
        c = s.get("pan") or s["cam"]
        z = c["zoom"] * (1 + (s.get("push") or 0))
        stx = {q["id"]: (q["x"], q.get("y", 0)) for q in b["stations"]}
        for e in b["els"]:
            if e["t"] not in ("fig", "sign", "tag", "day", "text", "qb", "clap") or not (e.get("text") or e.get("sub")) or "on" in e:
                continue
            t = s["to"] - .3
            if e["at"] > t or e.get("until", 1e9) < t - .3:
                continue
            m = next((k for k in reversed(e.get("mv", [])) if k[0] <= t), [0, 0, 0, 0, 1])
            k = m[4] if len(m) > 4 else 1
            size = e.get("size", 60)
            w = (e.get("w") or max(len(x) for x in e.get("text", e.get("sub", "")).split("\n")) * size * .56 + (size * .6 if e["t"] != "fig" else 0)) * k
            ox, oy = stx.get(e.get("st"), (0, 0))
            x, y = (ox + e.get("x", 960) + m[1] - c["x"]) * z, (oy + e.get("y", 540) + m[2] - c["y"]) * z
            hw, hh = w * z / 2, size * k * z * .6
            if abs(x) - hw > 960 or abs(y) - hh > 540:
                continue  # out of the frame
            over = max(abs(x) + hw - 960, abs(y) + hh - 540)
            if over > 12:
                cut.append({"shot": s["id"], "block": b["id"], "t": round(t, 1), "text": (e.get("text") or e.get("sub")).replace("\n", " ")[:30], "over_px": round(over)})
    print(f"4. {len(cut)} text(s) probably cut by the frame")
    for q in cut:
        print("   ", q)
    out = vdir / "05_production/checks/timing.json"
    out.parent.mkdir(exist_ok=True)
    out.write_text(json.dumps({"criterion": "timing", "video": vdir.name, "shots": len(shots), "duration_s": data["duration"], "fails": [f"{r['block']} {r['text']}: {r['offset_s']} s late" for r in fails],
                               "warnings": [f"{h['block']} {h['from']} s: {h['s']} s without an event" for h in holes] + [f"{q['block']} {q['t']} s: '{q['text']}' may be cut by the frame" for q in cut], "verdict": "fail" if fails else "pass", "pauses": {f"{k:g}": v for k, v in sorted(gaps.items())}, "texts_checked": n, "late": fails, "early": early, "still": holes, "cut_text": cut}, indent=1, ensure_ascii=False) + "\n")
    sys.exit(1 if fails else 0)


if __name__ == "__main__":
    main()
