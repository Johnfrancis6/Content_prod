#!/usr/bin/env python3
"""Spotting sheet for stage 09 (session 08): shots.json + blocks.json -> videos/<id>/06_sound/events.json.

An event is only written when the shot on screen at that time films the scene that holds it (what is seen is what
is heard). Kinds: ambience (one per scene on screen, its set and light), impact (counter landing, ledger stamp, bar
filled, curve point landing, a deal erased), highlight (the marker starts on a document line), paper (a document,
ledger or letter comes in), count (a counter starts rising), flow (money moves), foley (walk, sit, stand, drink,
carry, reach), silence (the D-40 silent blocks of blocks.json), mood (the light turns cold, the story steps back).

    python3 src/anim/make_events.py [--video 001-nvidia] [--lock renders/picture_lock.mp4 --sha <sha256>]
"""
import argparse
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
ap = argparse.ArgumentParser()
ap.add_argument("--video", default="001-nvidia")
ap.add_argument("--lock", default="renders/picture_lock.mp4")
ap.add_argument("--sha", default="0" * 64, help="sha256 of the picture lock (zeros until it exists)")
a = ap.parse_args()
V = ROOT / "videos" / a.video
shots_doc = json.loads((V / "05_production" / "shots.json").read_text())
blocks = json.loads((V / "04_audio" / "blocks.json").read_text())
scenes = {s["id"]: s for s in shots_doc["scenes"]}
shots = shots_doc["shots"]

ev = []


def on_screen(scene_id, t):
    for sh in shots:
        if sh["scene"] == scene_id and sh["start"] <= t < sh["end"]:
            return sh["id"]
    return None


def add(scene_id, t, kind, what, t_end=None):
    sid = on_screen(scene_id, t)
    if sid is None:
        return
    e = {"t": round(t, 3), "kind": kind, "what": what, "shot": sid}
    if t_end is not None:
        e["t_end"] = round(t_end, 3)
    ev.append(e)


FOLEY = {"walk": "footsteps", "sit": "sits down (chair creak)", "stand": "stands up (chair)", "drink": "cup lifted, sip",
         "carry": "picks up and carries", "reach": "hand on the table / prop", "turn": "turns (cloth)"}

for sc in shots_doc["scenes"]:
    # ambience: one per run of consecutive shots on this scene (an insert cut in between ends the run)
    first = None
    runs, cur = [], None
    for sh in shots:
        if sh["scene"] == sc["id"]:
            if cur and abs(cur[1] - sh["start"]) < 0.002:
                cur[1] = sh["end"]
            else:
                cur = [sh["start"], sh["end"], sh["id"]]
                runs.append(cur)
    light = "daylight" if sc.get("day") else f"lamp {sc['lamp']}" if sc.get("lamp") else "neutral"
    for s0, s1, sid in runs:
        ev.append({"t": round(s0, 3), "t_end": round(s1, 3), "kind": "ambience",
                   "what": f"{sc['set']} room tone ({light}{', reconstruction' if sc.get('recon') else ''})", "shot": sid})
    first = runs[0][0] if runs else sc["start"]
    for c in sc.get("cast", []):
        for act in c.get("actions", []):
            if act["do"] in FOLEY:
                add(sc["id"], act["t"], "foley", f"{c['id']} {FOLEY[act['do']]}")
    for p in sc.get("props", []):
        if p["kind"] in ("letter", "folder", "coin"):
            for k in p["keys"][1:]:
                add(sc["id"], k["t"], "foley", f"{p['kind']} moves" + (" (spins on the bench)" if p["kind"] == "coin" else ""))
    for it in sc.get("items", []):
        k = it["kind"]
        if k == "counter":
            add(sc["id"], it["t0"], "count", f"counter starts ({it['fact']})")
            add(sc["id"], it["t1"], "impact", f"counter lands on {it['fact']}: {it.get('label', '')}".strip(": "))
        elif k == "doc":
            add(sc["id"], first, "paper", f"document page in ({it['fact']})")
            for h in it.get("highlights", []):
                add(sc["id"], h["t"], "highlight", f"marker on the quote ({it['fact']})")
        elif k == "ledger":
            add(sc["id"], first, "paper", "ledger opens")
            for st in it.get("stamps", []) or []:
                add(sc["id"], st["t"], "impact", f"stamp '{st['text']}'")
            for r in it.get("rows", []) or []:
                if r.get("t") is not None:
                    add(sc["id"], r["t"], "paper", f"row written: {r['label']}")
                if r.get("flag"):
                    add(sc["id"], r["flag"]["t"], "paper", f"note written: {r['flag']['text']}")
        elif k == "flow":
            add(sc["id"], it["t0"], "flow", f"money moves {it.get('from', '')} to {it.get('to', '')} ({it['fact']})", it.get("t1"))
        elif k == "bars":
            for b in it["bars"]:
                add(sc["id"], b["t"] + 1.0, "impact", f"bar filled: {b['who']} ({b['fact']})")
        elif k == "sharebar":
            add(sc["id"], it["t1"], "impact", f"share bar filled: {it['who']} ({it['fact']})")
        elif k == "curve":
            for p in it["points"]:
                add(sc["id"], p["t"], "impact", f"curve point lands: {p['label']} ({p['fact']})")
            if it.get("tag"):
                add(sc["id"], it["tag"]["t"], "impact", f"tag {it['tag']['fact']}")
            if it.get("cold") is not None:
                add(sc["id"], it["cold"], "mood", "the light turns cold")
            if it.get("back"):
                add(sc["id"], it["back"]["t"], "mood", "the story steps back in time (curve fades after January 2025)")
        elif k == "netmap":
            for n in it.get("nodes", []):
                add(sc["id"], n["t"], "impact", f"node drawn: {n['label']}")
                if n.get("erase") is not None:
                    add(sc["id"], n["erase"], "impact", f"link erased: {n['label']}")
        elif k == "worldmap":
            add(sc["id"], it["t0"], "mood", "the chip pulled two ways (Washington, Beijing)")

# 002 item kinds (block D s1, 2026-12-13): cards, file cards and the papers of PlacePapers (Sets002b.tsx)
for sc in shots_doc["scenes"]:
    for it in sc.get("items", []):
        k = it["kind"]
        if k == "card":
            add(sc["id"], it["t0"], "paper", f"card in: {it['text']}")
        elif k == "filecards":
            for c in it.get("cards", []):
                add(sc["id"], c["t0"], "paper", f"file card in: {c['text']}")
        elif k == "papers":
            for pp in it.get("papers", []):
                pk, t0 = pp["k"], pp["t0"]
                if pk == "doc":
                    add(sc["id"], t0, "paper", f"document page in: {pp.get('title', '')}")
                    hl = pp.get("hl")
                    if hl and hl.get("t") is not None:
                        add(sc["id"], hl["t"], "highlight", f"marker on the quote: {pp.get('title', '')}")
                elif pk == "note":
                    add(sc["id"], t0, "paper", "note in")
                    for ln in pp.get("lines", []):
                        if ln.get("fig"):
                            add(sc["id"], ln.get("t", t0), "impact", f"figure lands: {ln['fig']}")
                elif pk == "list":
                    add(sc["id"], t0, "paper", "list in")
                    if pp.get("tCircle") is not None:
                        add(sc["id"], pp["tCircle"], "highlight", "pen circles a name")
                elif pk == "loop":
                    for t in pp.get("ts", [])[1:]:
                        add(sc["id"], t, "paper", "loop step drawn")
                elif pk == "screen":
                    add(sc["id"], t0, "foley", "screen on (" + pp.get("mode", "app") + ")")
                elif pk == "chart":
                    add(sc["id"], pp.get("tDraw0", t0), "count", f"line draws: {pp.get('title', '')}", pp.get("tDraw1"))
                elif pk == "tickers":
                    add(sc["id"], t0, "mood", "tickers turn red")
                elif pk == "stamp":
                    add(sc["id"], t0, "impact", f"stamp '{pp['text']}'")
                elif pk == "tower":
                    add(sc["id"], t0, "impact", f"loss tower rises: {pp.get('label', '')}")
                    if pp.get("tMirror") is not None:
                        add(sc["id"], pp["tMirror"], "impact", f"mirror: {pp.get('mirrorLabel', '')}")
                elif pk == "dime":
                    t = min((sh["start"] for sh in shots if sh["scene"] == sc["id"] and sh["end"] > t0), default=t0)
                    add(sc["id"], max(t0, t), "dime", "the dime spins (resolution)")
                elif pk == "cutouts":
                    add(sc["id"], t0, "paper", "paper cut-outs in")

# silences of the voice (D-40): blocks with no voiced line
for b in blocks["blocks"]:
    if not b.get("lines"):
        ev.append({"t": b["start"], "t_end": b["end"], "kind": "silence", "what": f"{b['id']} silent block (D-40)"})

# dedupe (same time, kind, what) and number in time order
seen, out = set(), []
for e in sorted(ev, key=lambda e: (e["t"], e["kind"])):
    key = (e["t"], e["kind"], e["what"])
    if key in seen:
        continue
    seen.add(key)
    out.append(e)
for i, e in enumerate(out, start=1):
    e["id"] = f"E{i:04d}"
doc = {"video": a.video, "picture_lock": a.lock, "lock_sha256": a.sha,
       "events": [{k: e[k] for k in ("id", "t", "t_end", "kind", "what", "shot") if k in e} for e in out]}
p = V / "06_sound" / "events.json"
p.write_text(json.dumps(doc, indent=1, ensure_ascii=False) + "\n")
by = {}
for e in out:
    by[e["kind"]] = by.get(e["kind"], 0) + 1
print(f"{len(out)} events {by} -> {p.relative_to(ROOT)}")
