#!/usr/bin/env python3
"""Block C (v3): direction/Snn.json + the real voice timing → animatic.json (for src/v3/Animatic.tsx) + shot_list.md.

    python3 system/v3/make_shots.py videos/003-nvidia [--blocks B01.01,B01.02]

05_production/direction/Snn.json (one file per section, written by the director): one entry per voice block:
  {"block": "B01.01", "tempo": "fast|normal|calm",
   "st":   [{"id": "feed", "kind": "phone|chalk|board|paper|chart|black|white|split|room", "deco": [...], ...}],
   "cast": [{"id": "j", "char": "jensen-huang", "var": "1993", "st": "feed", "x": 960, "y": 900, "s": 1,
             "says": ["@4"], "expr": [["@4", "happy"]], "beats": [["@4+0.2", "wide", 1.2]], "fx": [["@5", "question", 1.2]],
             "walk": ["B", 6], "views": [["@2", "back"]], "at": "@3", "until": "@5>"}],
   "ov":   [{"t": "hourglass", "at": "@2", "until": "B>", "x": 1780, "y": 140, "dur": 120}],   (screen px, above the camera)
   "el":   [{"st": "feed", "t": "post", "at": "@1", "until": "@2>", "x": 960, "y": 300, "text": "...", "mv": [["@1", 0, 0], ["@2", 0, -400]]}],
   "shots": [{"at": "B", "st": "feed", "on": [960, 540] | "j", "size": "wide|medium|close|insert|badge", "zoom": 1.2,
              "push": 0.05, "pan": {"on": [x, y], "zoom": 1.4}, "shake": "@2", "trans": "whip", "note": "why, 3 words"}]}
Cold open: 05_production/direction/meta.json {"voice_offset_s": 3.0} starts the voice that late (all line times shift);
"clips": [{"file": "anchors/A1.wav", "at": 0.2, "who": "a1"}] = extra voice clips at absolute times, spoken by the
actor with that id (mouth from 05_production/lips/<stem>.lips.json when present; files in public/v3/<video>/).
Times: "@n" = start of the block's line n, "@n>" = its end; "B" / "B>" = block start / end; "L01.02.03" = any line;
a "+x" / "-x" suffix shifts; a number is absolute seconds.  Station i sits at world x = i × 2600 (local px 0…1920).
"""
import json
import re
import sys
from pathlib import Path

SIZE = {"wide": 1.0, "medium": 1.6, "close": 2.6, "insert": 3.4}
GAP = 2600
TAIL = 2.0


def main():
    vdir = Path(sys.argv[1])
    only = None
    if "--blocks" in sys.argv:
        only = set(sys.argv[sys.argv.index("--blocks") + 1].split(","))
    timing = json.loads((vdir / "04_audio/blocks.json").read_text())
    meta_f = vdir / "05_production/direction/meta.json"
    direction_meta = json.loads(meta_f.read_text()) if meta_f.exists() else {}
    direction = {"blocks": [b for f in sorted((vdir / "05_production/direction").glob("S*.json")) for b in json.loads(f.read_text())]}
    script = json.loads((vdir / "02_story/script.json").read_text())
    speaker = {l["id"]: l["speaker"] for s in script["sections"] for b in s["blocks"] for l in b["lines"]}
    blocks = {b["id"]: b for b in timing["blocks"]}
    lines = {l["id"]: l for b in timing["blocks"] for l in b["lines"]}
    PRE = float(direction_meta.get("voice_offset_s", 0.0))
    for b in timing["blocks"]:  # shift the voice timeline by the cold open
        b["start"] += PRE; b["end"] += PRE
        for l in b["lines"]:
            l["start"] += PRE; l["end"] += PRE
    duration = round(timing["running_time_s"] + PRE + float(direction_meta.get("tail_s", TAIL)), 3)

    # words of the voice (final_voice.py --words): '@2~billion' = that word's start in line 2, '@2~billion#2' its second
    # occurrence, '@2~billion>' its end. `meta.json` warp: a direction written on an older voice is carried word by word onto
    # the new one: every time that names no word is read on the old timeline, then mapped (blocks with "now": true are not).
    wf = vdir / "04_audio/words.json"
    words = json.loads(wf.read_text()) if wf.exists() else {}
    if words:
        for ws in words.values():
            for w in ws:
                w[1] += PRE; w[2] += PRE
    plain = lambda w: re.sub(r"[^a-z0-9]", "", w.lower())  # noqa: E731
    warp, old, now = {}, {}, {d["block"] for d in direction["blocks"] if d.get("now")}
    if direction_meta.get("warp"):
        import difflib
        old = json.loads((vdir / "05_production/direction" / direction_meta["warp"]).read_text())
        for bid, ob in old.items():
            pts = []
            for lid, ol in ob["lines"].items():
                nl, a, b = lines[lid], [plain(w[0]) for w in ol["words"]], [plain(w[0]) for w in words[lid]]
                pts += [(ol["start"], nl["start"]), (ol["end"], nl["end"])]
                for i, j, n in difflib.SequenceMatcher(None, a, b, autojunk=False).get_matching_blocks():
                    for k in range(n):
                        o, w = ol["words"][i + k], words[lid][j + k]
                        pts += [(o[1], w[1]), (o[2], w[2])]
            keep = []
            for p in sorted(pts):  # both sides must grow
                if not keep or (p[0] > keep[-1][0] + .01 and p[1] >= keep[-1][1]):
                    keep.append(p)
            warp[bid] = keep

    def mapped(v, bid):
        if bid not in warp or bid in now:
            return v
        p = warp[bid]
        if v <= p[0][0]:
            return round(p[0][1] + v - p[0][0], 3)
        for (a, x), (b, y) in zip(p, p[1:]):
            if v <= b:
                return round(x + (y - x) * (v - a) / (b - a), 3)
        return round(p[-1][1] + v - p[-1][0], 3)

    def tm(spec, bid):
        if isinstance(spec, (int, float)):
            return float(spec)
        m = re.fullmatch(r"@(\d+)~([^#>+-]+)(?:#(\d+))?(>?)([+-][\d.]+)?", spec.strip())
        if m:
            n, w, k, end, off = m.groups()
            hit = [q for q in words.get(f"L{bid[1:]}.{int(n):02d}", []) if plain(q[0]) == plain(w)]
            if len(hit) < int(k or 1):
                raise SystemExit(f"{bid}: word {w!r} not in line {n}")
            return round(hit[int(k or 1) - 1][2 if end else 1] + (float(off) if off else 0.0), 3)
        m = re.fullmatch(r"(@\d+|B|L\d\d\.\d\d\.\d\d|B\d\d\.\d\d)(>?)([+-][\d.]+)?", spec.strip())
        if not m:
            raise SystemExit(f"{bid}: bad time {spec!r}")
        ref, end, off = m.groups()
        if bid in warp and bid not in now and not ref.startswith("B0") and not ref.startswith("B1"):
            o = old[bid] if ref == "B" else old[bid]["lines"][f"L{bid[1:]}.{int(ref[1:]):02d}" if ref.startswith("@") else ref]
            return mapped(o["end" if end else "start"] + (float(off) if off else 0.0), bid)
        if ref == "B" or ref.startswith("B"):
            b = blocks[bid if ref == "B" else ref]
            v = b["end"] if end else b["start"]
        else:
            lid = f"L{bid[1:]}.{int(ref[1:]):02d}" if ref.startswith("@") else ref
            if lid not in lines:
                raise SystemExit(f"{bid}: no line {lid}")
            v = lines[lid]["end"] if end else lines[lid]["start"]
        return round(v + (float(off) if off else 0.0), 3)

    out_blocks, shots, problems, overlays, sfx = [], [], [], [], []
    for d in direction["blocks"]:
        bid = d["block"]
        if only and bid not in only:
            continue
        for q in d.get("sfx", []):  # [time, NAME, volume, seconds?]: temporary recorded effects heard in the animatic (public/v3/<video>/sfx/NAME.wav)
            sfx.append({"file": f"v3/{vdir.name}/sfx/{q[1]}.wav", "at": max(0.0, tm(q[0], bid)), "vol": q[2], **({"len": q[3]} if len(q) > 3 and q[3] else {}), **({"_v": (bid, q[4])} if len(q) > 4 else {})})
        sts = []
        for i, s in enumerate(d.get("st", [])):
            s = dict(s)
            s["x"] = s.get("x", i * GAP)
            sts.append(s)
        sx = {s["id"]: s for s in sts}
        ox = lambda st: sx[st]["x"] if st else 0  # noqa: E731
        oy = lambda st: sx[st].get("y", 0) if st else 0  # noqa: E731
        cast, cpos = [], {}
        spoken = set()
        for a in d.get("cast", []):
            st = a.get("st", sts[0]["id"] if sts else None)
            r = {"char": a["char"], "x": a["x"] + ox(st), "y": a.get("y", 900) + oy(st)}
            for k in ("var", "seed", "s", "view", "flip", "sil", "turn", "look", "prop", "depth", "rest", "badge", "dim", "hair", "top", "rate"):
                if k in a:
                    r[k] = a[k]
            if "mimes" in a:  # D-99: the character mimes its line (no mouth); listed so the framing check knows
                r["mimes"] = [tm(q, bid) for q in a["mimes"]]
            if "says" in a:
                segs = []
                for sp in a["says"]:
                    lid = f"L{bid[1:]}.{int(sp[1:]):02d}" if sp.startswith("@") else sp
                    segs.append([lines[lid]["start"], lines[lid]["end"]])
                    spoken.add(lid)
                r["talk"] = segs
                r["says"] = segs  # real voice lines: block D drives the mouth from the voice (lips.json)
            if "talk" in a:  # mouth moving without a voice line (e.g. TV anchors): [[t0, t1], …]
                r["talk"] = r.get("talk", []) + [[tm(x, bid), tm(y, bid)] for x, y in a["talk"]]
            if "expr" in a:
                r["expr"] = [[tm(t, bid), e] for t, e in a["expr"]]
            if "views" in a:
                r["views"] = [[tm(t, bid), v] for t, v in a["views"]]
            if "beats" in a:
                r["beats"] = [{"t": tm(b[0], bid), "pose": b[1], "hold": b[2] if len(b) > 2 else 1.0} for b in a["beats"]]
                bt = sorted(r["beats"], key=lambda b: b["t"])
                for b1, b2 in zip(bt, bt[1:]):
                    if b2["t"] - b1["t"] < 0.15 + 0.45 + 0.25 + b1["hold"]:
                        problems.append(f"{bid} {a.get('id', a['char'])}: beat at {b2['t']} overlaps the previous hold")
            if "fx" in a:
                r["fx"] = [{"t": tm(f[0], bid), "kind": f[1], "until": f[2] if len(f) > 2 else 1.2} for f in a["fx"]]
            if "walk" in a:
                r["walk"] = {"t0": tm(a["walk"][0], bid), "steps": a["walk"][1]}
            for k in ("at", "until", "gleam"):
                if k in a:
                    r[k] = tm(a[k], bid)
            for k in ("mv", "props", "turns", "looks"):  # keyframes: first item = time
                if k in a:
                    r[k] = [[tm(q[0], bid)] + list(q[1:]) for q in a[k]]
            if "still" in a:
                r["still"] = [[tm(q[0], bid), tm(q[1], bid)] for q in a["still"]]
            if "reach" in a:  # [t0, t1, x, y, {to, hand, side}] in station px: the hand is on that point from t0 to t1
                r["reach"] = []
                for q in a["reach"]:
                    o = dict(q[4]) if len(q) > 4 else {}
                    if "to" in o:
                        o["to"] = [o["to"][0] + ox(st), o["to"][1] + oy(st)]
                    r["reach"].append({"a": tm(q[0], bid), "b": tm(q[1], bid), "x": q[2] + ox(st), "y": q[3] + oy(st), **o})
            for c in direction_meta.get("clips", []):  # an extra voice clip spoken by this actor (cold open anchors)
                if c.get("who") == a.get("id"):
                    lf = vdir / "05_production/lips" / (Path(c["file"]).stem + ".lips.json")
                    r["clip"] = {"at": float(c["at"]), **({"lips": {k: v for k, v in json.loads(lf.read_text()).items() if k in ("fps", "open", "shape", "duration_s")}} if lf.exists() else {})}
            cast.append(r)
            cpos[a.get("id", a["char"])] = r
        els = []
        for e in d.get("ov", []):  # screen-space overlays (hourglass, gauge): x, y in frame px
            r = dict(e)
            r["at"] = tm(e.get("at", "B"), bid)
            if "until" in e:
                r["until"] = tm(e["until"], bid)
            for q in ("val", "val2"):
                if q in e:
                    r[q] = [[tm(k[0], bid), k[1]] for k in e[q]]
            if "mv" in e:
                r["mv"] = [[tm(k[0], bid)] + list(k[1:]) for k in e["mv"]]
            overlays.append(r)
        for e in d.get("el", []):
            r = dict(e)
            r["at"] = tm(e.get("at", "B"), bid)
            if "until" in e:
                r["until"] = tm(e["until"], bid)
            if "mv" in e:
                r["mv"] = [[tm(k[0], bid)] + list(k[1:]) for k in e["mv"]]
            for q in ("val", "val2"):
                if q in e:
                    r[q] = [[tm(k[0], bid), k[1]] for k in e[q]]
            if "on" in e:  # follows an actor (id): x, y relative to its feet
                r["on"] = cast.index(cpos[e["on"]])
            els.append(r)
        # characters who speak in this block must have an actor with `says` (or be the narrator)
        for l in blocks[bid]["lines"]:
            if speaker.get(l["id"], "NARRATOR") != "NARRATOR" and l["id"] not in spoken:
                problems.append(f"{bid}: line {l['id']} ({speaker[l['id']]}) has no speaking actor")
        for s in d.get("shots", []):
            st = s.get("st", sts[0]["id"] if sts else None)

            def cam_of(spec, size, zoom):
                on = spec.get("on", [960, 540])
                if isinstance(on, str):
                    a = cpos[on]
                    sz = size or "medium"
                    sc = a.get("s", 1)
                    cy = a["y"] - (250 if sz == "wide" else 330 if sz == "medium" else 372) * sc
                    ax = a["x"]
                    if "walk" in a:  # aim where the walker is when the shot starts (anim.ts walkPath: 1.9 steps/s, stride 80)
                        w = a["walk"]
                        done = min(w["steps"], max(0.0, tm(s["at"], bid) - w["t0"]) * 1.9)
                        ax += (-1 if a.get("flip") else 1) * done * 80 * sc
                    if sz == "badge":  # D-119: name badge on the jacket (badge.tsx, figure ≈ 1.14 in look sticker3)
                        k = sc * 1.14
                        return {"x": ax + (-1 if a.get("flip") else 1) * 29 * k, "y": a["y"] - 178 * k, "zoom": zoom or 960 / (58 * k)}
                    return {"x": ax + spec.get("dx", 0), "y": cy + spec.get("dy", 0), "zoom": zoom or SIZE[sz]}
                return {"x": on[0] + ox(st), "y": on[1] + oy(st), "zoom": zoom or SIZE.get(size or "wide", 1.0)}

            r = {"block": bid, "from": tm(s["at"], bid), "cam": cam_of(s, s.get("size"), s.get("zoom")),
                 "size": s.get("size", ""), "note": s.get("note", ""), "tempo": s.get("tempo", d.get("tempo", "normal"))}
            if "pan" in s:
                p = s["pan"]
                r["pan"] = cam_of(p, p.get("size", s.get("size")), p.get("zoom"))
            for k in ("push", "trans", "pan_t"):
                if k in s:
                    r[k] = s[k]
            if "shake" in s:
                r["shake"] = tm(s["shake"], bid)
            shots.append(r)
        out_blocks.append({"id": bid, "from": blocks[bid]["start"], "to": blocks[bid]["end"], "stations": sts, "cast": cast, "els": els})

    if only:
        duration = round(max(blocks[b["id"]]["end"] for b in out_blocks) + 1.0, 3)
    shots.sort(key=lambda s: s["from"])
    if shots and shots[0]["from"] > 0 and not only:
        shots[0]["from"] = 0.0
    for i, s in enumerate(shots):
        s["id"] = f"{i + 1:03d}"
        s["to"] = shots[i + 1]["from"] if i + 1 < len(shots) else duration
        dur = s["to"] - s["from"]
        lo = 1.0 if s["tempo"] == "fast" else 2.0
        if dur < lo or dur > 7.5:
            problems.append(f"shot {s['id']} ({s['block']}) lasts {dur:.2f} s (tempo {s['tempo']})")
        if s.get("pan") and dur < 1.2:
            problems.append(f"shot {s['id']}: pan in a shot under 1.2 s")
    covered = {s["block"] for s in shots}
    for b in out_blocks:
        if b["id"] not in covered:
            problems.append(f"{b['id']}: no shot")

    if direction_meta.get("warp"):  # what is already there at the start of a block is there from its first shot, not from its first word
        for b in out_blocks:
            t0 = min((s["from"] for s in shots if s["block"] == b["id"]), default=b["from"])
            for e in b["els"]:
                if e.get("anim") == "none" and t0 < e["at"] <= b["from"] + 1e-3:
                    e["at"] = t0
    if direction_meta.get("autoact"):  # reactions to what arrives, small life in the holes (autoact.py)
        sys.path.insert(0, str(Path(__file__).parent))
        from autoact import act
        print("autoact:", act(out_blocks, shots))

    # a text never trails over the next shot: its 0.25 s fade ends on the cut
    cuts = [q["from"] for q in shots]
    for els in [overlays, *(b["els"] for b in out_blocks)]:
        for e in els:
            if "until" in e and e["t"] in ("qb", "sign", "fig", "text", "tag", "thumb", "clap", "label"):
                c = next((c for c in cuts if e["until"] - .02 < c < e["until"] + .25), None)
                if c is not None and c - .25 > e.get("at", 0) + .4:
                    e["until"] = round(c - .25, 3)

    # automatic effects (5th item {st, x, y}: they follow an element): heard only when the element is on screen, never two within 0.25 s
    sfx.sort(key=lambda q: (q["at"], "_v" in q))
    stx = {(b["id"], q["id"]): q for b in out_blocks for q in b["stations"]}
    kept = []
    for q in sfx:
        v = q.pop("_v", None)
        if v:
            sh = next((s for s in shots if s["from"] <= q["at"] + .04 < s["to"]), None)
            if not sh or sh["block"] != v[0]:
                continue
            q0, o = stx[(v[0], v[1]["st"])], v[1]
            c = sh.get("pan") or sh["cam"]
            if abs(q0["x"] + o["x"] - c["x"]) > 1000 / c["zoom"] or abs(q0.get("y", 0) + o["y"] - c["y"]) > 620 / c["zoom"]:
                continue
            if any(abs(k["at"] - q["at"]) < .25 for k in kept) or any("_v" not in k and abs(k["at"] - q["at"]) < .25 for k in sfx if k is not q and k not in kept):
                continue
        kept.append(q)
    sfx = kept

    data = {"video": vdir.name, "fps": 30, "duration": duration,
            "audio": f"v3/{vdir.name}/voice.mp3", "audio_offset": PRE,
            "clips": [{"file": f"v3/{vdir.name}/{c['file']}", "at": float(c["at"])} for c in direction_meta.get("clips", [])], "blocks": out_blocks, "shots": shots, "overlays": overlays}
    if sfx:
        data["sfx"] = sfx
    if "look" in direction_meta:  # character look from 006 (sticker3, D-116)
        data["look"] = direction_meta["look"]
    (vdir / "05_production/animatic.json").write_text(json.dumps(data, indent=1) + "\n")

    # shot list (English, for the review pack and block D)
    rows = ["# Shot list (generated by system/v3/make_shots.py from direction.json; do not edit)", "",
            f"{len(shots)} shots over {data['duration']:.1f} s ({len(shots) / data['duration'] * 60:.1f} per minute).", "",
            "| # | start | dur | block | size | move | trans | why |", "|---|---|---|---|---|---|---|---|"]
    for s in shots:
        mvs = []
        if s.get("push"):
            mvs.append(f"push {s['push']:.2f}")
        if s.get("pan"):
            mvs.append("pan")
        if s.get("shake") is not None:
            mvs.append("shake")
        mm, ss = divmod(s["from"], 60)
        rows.append(f"| {s['id']} | {int(mm)}:{ss:04.1f} | {s['to'] - s['from']:.1f} | {s['block']} | {s['size'] or '-'} | {', '.join(mvs) or 'hold'} | {s.get('trans', 'cut')} | {s['note']} |")
    rows += ["", "## Warnings", ""] + ([f"- {p}" for p in problems] or ["none"])
    (vdir / "05_production/shot_list.md").write_text("\n".join(rows) + "\n")
    print(f"{len(shots)} shots, {len(out_blocks)} blocks, {len(problems)} warning(s)")
    for p in problems:
        print("  -", p)


if __name__ == "__main__":
    main()
