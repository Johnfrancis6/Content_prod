#!/usr/bin/env python3
"""Shot list of story reel v2 (session 06e, D-62): the whole of 001-nvidia as shots.json (formats.md contract,
stage 06/08). The direction is A3's work written as data, one file per group of sections in `direction/`
(executed in order, in this module's namespace): per block a staged scene (set, actors and their actions, props,
figures) and 2-5 shots. Times can be written as references to the table read, resolved here to seconds:
  "L04.01.03"            start of the line           "L04.01.03:end"      end of the line
  "L04.01.03:Nobody"     start of that word (1st)    "L04.01.03:Monday#2" 2nd occurrence
  "B04.01" / "B04.01:end" block start / end           any ref + "+0.4" / "-0.3" offset in seconds
Scene coordinates are the 1920 x 1080 frame of a wide shot.

Framing (D-62): a shot with characters names only its size and who is on screen (`frame`); the camera is computed
in reel2.ts from the real poses (wide = whole bodies with floor, medium = waist up, close-up = head and shoulders
with the eyes near the upper third, look room on the side the character faces) and checked by check_reel.ts.
Shots without characters (inserts, empty places) keep an explicit camera, whose zoom speed is capped here.

  python3 src/anim/make_shots.py   → videos/001-nvidia/05_production/shots.json
"""
import json, math, re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
import os
VIDEO = os.environ.get("WD_VIDEO", "001-nvidia")  # block C 002: the video (video_alias.mjs)
HERE = Path(__file__).parent
# direction files: direction/ for 001 (kept as made), direction/<video>/ for later videos
DIRECTION = HERE / "direction" if VIDEO == "001-nvidia" else HERE / "direction" / VIDEO
voice = json.loads((HERE / f"voice_{VIDEO}.json").read_text())
_trp = ROOT / "videos" / VIDEO / "04_audio" / "table_read.json"  # 002 has no table read (optional in pipeline v2)
tr = json.loads(_trp.read_text()) if _trp.exists() else None
if voice.get("audio", "").startswith("final voice"):  # stage 07: blocks of the final voice (block end = next start)
    import importlib.util
    _spec = importlib.util.spec_from_file_location("mad", HERE / "make_anim_data.py")
    _mad = importlib.util.module_from_spec(_spec); _spec.loader.exec_module(_mad)
    tr = _mad.final_timing(ROOT / "videos" / VIDEO / "04_audio")
X0 = voice["excerpt"][0]
LINES = {l["id"]: l for l in voice["lines"]}
BLOCKS = {b["id"]: b for b in tr["blocks"]}
SIZES = {"wide", "two-shot", "medium", "over-the-shoulder", "close-up"}
ZOOM_MAX = 0.12  # × per second at the peak of the sine ease (check_reel MO zoom)


def norm(w):
    return re.sub(r"[^a-z0-9$]", "", w.lower())


def T(ref):
    """reference → seconds from the start of the video"""
    if isinstance(ref, (int, float)):
        return float(ref)
    m = re.match(r"^(.*?)([+-]\d+(?:\.\d+)?)?$", ref)
    base, off = m.group(1), float(m.group(2) or 0)
    if base.startswith("B"):
        bid, _, part = base.partition(":")
        b = BLOCKS[bid]
        return round((b["end"] if part == "end" else b["start"]) + off, 3)
    lid, _, part = base.partition(":")
    l = LINES[lid]
    if not part:
        t = l["start"]
    elif part == "end":
        t = l["end"]
    else:
        word, _, nth = part.partition("#")
        hits = [w for w in l["words"] if norm(w["w"]) == norm(word)]
        if not hits:
            raise SystemExit(f"word {word!r} not in {lid}: {[w['w'] for w in l['words']]}")
        t = hits[int(nth or 1) - 1]["s"]
    return round(X0 + t + off, 3)


S = 0.62  # adult scale in a wide shot
G = 880  # ground line of the actors


def actor(id, look, x, tw, actions=(), cast=None, ground=G, scale=S, **kw):
    acts = []
    for a in actions:
        a = dict(a)
        a["t"] = T(a.pop("at_t"))
        acts.append(a)
    return {"id": id, "cast": cast or id, "look": look, "x": x, "ground": ground, "scale": scale, "tw": tw, "actions": acts, **kw}


def A(do, t, **kw):
    return {"do": do, "at_t": t, **kw}


def cam(a, b, move, why):
    return {"move": move, "why": why, "from": a, "to": b}


scenes, shots = [], []


def scene(sid, set_, block=None, cast=(), props=(), items=(), **kw):
    block = block or sid
    scenes.append({"id": sid, "block": block, "start": T(block), "end": T(block + ":end"), "set": set_,
                   "cast": list(cast), "props": list(props), "items": list(items), **kw})


def _move(text):
    t = text.lower()
    return "pull-back" if "pull" in t else "hold" if "hold" in t else "push-in"


def shot(sid, block, start, end, size, camera, layers=None, auto=True, on=None, **kw):
    """A shot. With characters in `layers` (or `on`) and a size in SIZES, the camera becomes a `frame` (auto framing);
    `camera` then only gives the move and the reason. An explicit camera has its zoom speed capped (ZOOM_MAX)."""
    layers = layers or []
    s0, s1 = T(start), T(end)
    who = on or [l["id"] for l in layers if l.get("kind") == "character"]
    fg = kw.get("fg", {}).get("actor")
    who = [w for w in who if w != fg]
    sh = {"id": sid, "block": block, "start": s0, "end": s1, "size": size, "layers": layers, **kw}
    if auto and who and size in SIZES:
        sh["frame"] = {"size": size, "on": who, "move": camera.get("frame_move") or _move(camera["move"]), "why": camera.get("why", "")}
        for k in ("pan", "side", "at"):
            if k in camera:
                sh["frame"][k] = camera[k]
    else:
        z0, z1 = camera["from"][2], camera["to"][2]
        dur = max(s1 - s0, 0.1)
        rate = abs(math.log(z1 / z0)) / dur * math.pi / 2
        if rate > ZOOM_MAX:  # too fast a zoom for the shot's length: keep the direction, shorten the travel
            k = ZOOM_MAX / rate
            z1n = z0 * math.exp(math.log(z1 / z0) * k)
            camera = {**camera, "to": [camera["to"][0], camera["to"][1], round(z1n, 3)], "capped": f"zoom {z1} → {round(z1n, 3)} (≤ {ZOOM_MAX} ×/s)"}
        sh["camera"] = camera
    shots.append(sh)


def fshot(sid, block, start, end, size, on, move="push-in", why="", **kw):
    """a framed shot: size + who is on screen (+ move: push-in, pull-back, hold; pan=[cx0, cx1]; side=±1 look room)"""
    c = {"move": move, "why": why, "frame_move": move}
    for k in ("pan", "side", "at"):
        if k in kw:
            c[k] = kw.pop(k)
    shot(sid, block, start, end, size, c, chars(*on), **kw)


def chars(*ids, mouth="audio-driven"):
    return [{"kind": "character", "id": i, "pose": "acted (see scene actions)", "mouth": mouth} for i in ids]


for f in sorted(DIRECTION.glob("s*.py")):
    exec(compile(f.read_text(), str(f), "exec"), globals())

for sh in shots:
    sh.setdefault("scene", sh["block"])
    if not sh["layers"]:  # nobody on screen: the coded set is the picture (schema: at least one layer)
        st = next((s["set"] for s in scenes if s["id"] == sh["scene"]), None)
        sh["layers"] = [{"kind": "component", "name": "Set", "props": {"set": st}}]
# checks: shots tile the covered time without gaps or overlaps; every scene used exists
shots.sort(key=lambda s: s["start"])
for a, b in zip(shots, shots[1:]):
    assert abs(a["end"] - b["start"]) < 0.002, (a["id"], a["end"], b["id"], b["start"])
ids = {s["id"] for s in scenes}
for sh in shots:
    assert sh["scene"] in ids, (sh["id"], sh["scene"])
cover = [shots[0]["start"], shots[-1]["end"]]
out = {"video": VIDEO, "fps": 30, "version": "reel_v2", "scope": f"story reel v2 (session 06e), {cover[0]:.1f}-{cover[1]:.1f} s",
       "excerpt": voice["excerpt"], "covered": cover, "scenes": scenes, "shots": shots}
p = ROOT / "videos" / VIDEO / "05_production" / "shots.json"
p.write_text(json.dumps(out, indent=1, ensure_ascii=False))
per = {}
for s in shots:
    per[s["block"]] = per.get(s["block"], 0) + 1
short = [s["id"] for s in shots if s["end"] - s["start"] < 1.5]
print(f"{len(shots)} shots, {len(scenes)} scenes, covered {cover[0]:.1f}-{cover[1]:.1f} s → {p.relative_to(ROOT)}")
print("per block", per)
if short:
    print("shorter than 1.5 s:", short)
