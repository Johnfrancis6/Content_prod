#!/usr/bin/env python3
"""Shot list of the animation test (session 06d, D-60): S04-S06 of 001-nvidia as shots.json (formats.md contract,
stage 08). The direction below is A3's work written as data: per block a staged scene (set, actors and their
actions, props, figures) and 2-5 shots with a size and a camera move. Times can be written as references to the
table read and are resolved here to seconds from the start of the video:
  "L04.01.03"            start of the line           "L04.01.03:end"      end of the line
  "L04.01.03:Nobody"     start of that word (1st)    "L04.01.03:Monday#2" 2nd occurrence
  "B04.01" / "B04.01:end" block start / end           any ref + "+0.4" / "-0.3" offset in seconds
Scene coordinates are the 1920 x 1080 frame of a wide shot; a camera is [centre x, centre y, zoom].

  python3 src/anim/make_shots.py   → videos/001-nvidia/05_production/shots.json
"""
import json, re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
VIDEO = "001-nvidia"
voice = json.loads((Path(__file__).parent / f"voice_{VIDEO}.json").read_text())
tr = json.loads((ROOT / "videos" / VIDEO / "04_audio" / "table_read.json").read_text())
X0 = voice["excerpt"][0]
LINES = {l["id"]: l for l in voice["lines"]}
BLOCKS = {b["id"]: b for b in tr["blocks"]}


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


def shot(sid, block, start, end, size, camera, layers=None, **kw):
    shots.append({"id": sid, "block": block, "start": T(start), "end": T(end), "size": size, "camera": camera,
                  "layers": layers or [], **kw})


def chars(*ids, mouth="audio-driven"):
    return [{"kind": "character", "id": i, "pose": "acted (see scene actions)", "mouth": mouth} for i in ids]


# ---------------- B04.01 the meeting room (acted, recon) ----------------
TABLE_TOP = 704
scene("B04.01", "meeting", recon=True, lamp="flicker",
      furniture=[{"kind": "table", "x0": 830, "x1": 1230, "top": TABLE_TOP}, {"kind": "chair", "x": 1330, "seat": G - 112 * S, "facing": -1}],
      cast=[
          actor("CH01", "1995–1999", 760, 0.7, [
              A("reach", "B04.01", at=[870, TABLE_TOP - 4], d=16, hand="R", amount=6),
              A("look-down", "B04.01", d=40),
              A("shake", "L04.01.03:Nobody", n=2, d=24),
              A("open", "L04.01.03:other", d=26, hand="R"),
              A("cross", "L04.01.04+0.3", d=70),
              A("shrug", "L04.01.05", d=28),
              A("look-down", "L04.01.05:know", d=30),
              A("look-down", "L04.01.06:Monday-0.2", d=40),
              A("nod", "L04.01.06:end-0.1", amount=8, d=20),
          ]),
          actor("CH11", "1996", 1330, -0.75, [
              A("look-down", "B04.01+0.2", d=26),
              A("reach", "L04.01.01:this-0.1", at=[880, TABLE_TOP - 6], d=40, hand="L", hold=True),
              A("carry", "L04.01.02", d=62, hand="L"),
              A("look-down", "L04.01.02+0.2", d=40),
              A("reach", "L04.01.03:went", at=[1110, TABLE_TOP - 4], d=12, hand="L"),
              A("lean", "L04.01.04", amount=10, d=70),
              A("open", "L04.01.04:Monday", d=24, hand="L"),
              A("reach", "L04.01.06", at=[1110, TABLE_TOP - 4], d=10, hand="L", amount=6),
              A("reach", "L04.01.06:find", at=[905, TABLE_TOP - 4], d=26, hand="L", amount=4),
              A("lean", "L04.01.06:find", amount=14, d=30),
          ], seated=True, seat=112),
      ],
      props=[{"id": "sheet", "kind": "sheet", "keys": [
          {"t": T("B04.01-1"), "by": "CH01:R"},
          {"t": T("B04.01+0.5"), "x": 870, "y": TABLE_TOP - 2},
          {"t": T("L04.01.01:this+0.25"), "by": "CH11:L"},
          {"t": T("L04.01.03:went+0.4"), "x": 1110, "y": TABLE_TOP - 2},
          {"t": T("L04.01.06:find"), "by": "CH11:L"},
          {"t": T("L04.01.06:find+0.85"), "x": 905, "y": TABLE_TOP - 2},
      ]}])
shot("SH04.01.01", "B04.01", "B04.01", "L04.01.03", "wide", cam([1040, 560, 1.0], [1040, 560, 1.1], "slow push-in", "the sheet lands; we enter the room"), chars("CH01", "CH11"))
shot("SH04.01.02", "B04.01", "L04.01.03", "L04.01.04", "medium", cam([800, 500, 1.75], [800, 500, 1.85], "slow push-in", "the answer nobody wants"), chars("CH01"))
shot("SH04.01.03", "B04.01", "L04.01.04", "L04.01.05", "over-the-shoulder", cam([1270, 520, 1.75], [1265, 520, 1.82], "hold", "the question lands on CH11's face"), chars("CH11"),
     fg={"actor": "CH01", "x": 330, "ground": 1500, "scale": 1.45})
shot("SH04.01.04", "B04.01", "L04.01.05", "L04.01.06:better", "close-up", cam([772, 440, 2.6], [772, 445, 2.75], "slow push-in", "'I don't know' on her face"), chars("CH01"))
shot("SH04.01.05", "B04.01", "L04.01.06:better", "B04.01:end", "medium", cam([1040, 590, 1.32], [1040, 600, 1.42], "slow push-in", "the sheet pushed back: the deadline"), chars("CH01", "CH11"))

# ---------------- B04.02 the filing ----------------
scene("B04.02", "meeting", lamp="dim",
      furniture=[{"kind": "table", "x0": 830, "x1": 1230, "top": TABLE_TOP}, {"kind": "chair", "x": 1330, "seat": G - 112 * S, "facing": -1}],
      props=[{"id": "sheet", "kind": "sheet", "keys": [{"t": T("B04.02"), "x": 905, "y": TABLE_TOP - 2}]}])
scene("B04.02b", "standard", block="B04.02", mode="lost")
scene("B04.02c", "document", block="B04.02",
      items=[{"kind": "doc", "fact": "F009", "lines": 11, "highlights": [{"rows": [3, 4], "t": T("L04.02.03:collapsed")}, {"rows": [6, 7], "t": T("L04.02.04:dropped")}]},
             {"kind": "counter", "fact": "F010", "t0": T("L04.02.05"), "t1": T("L04.02.05:$17.1"), "pos": [1340, 640], "label": "accumulated deficit, 25 October 1998"}])
shot("SH04.02.01", "B04.02", "B04.02", "L04.02.01:filing", "wide", cam([1010, 560, 1.35], [960, 540, 1.0], "slow pull-back", "the room empties: that scene was ours"), [], scene="B04.02")
shot("SH04.02.02", "B04.02", "L04.02.01:filing", "L04.02.03", "insert", cam([960, 540, 1.0], [960, 540, 1.06], "slow push-in", "what a standard is, in one picture"), [{"kind": "component", "name": "Standard", "props": {"mode": "lost"}}], scene="B04.02b")
shot("SH04.02.03", "B04.02", "L04.02.03", "L04.02.05", "insert", cam([960, 540, 1.0], [930, 500, 1.18], "slow push-in", "the filing: the highlighter draws"),
     [{"kind": "component", "name": "DocHighlight", "props": {"fact": "F009"}}], scene="B04.02c", source_on_screen="F009 · SEC EDGAR, prospectus 424B4")
shot("SH04.02.04", "B04.02", "L04.02.05", "B04.02:end", "insert", cam([1120, 560, 1.12], [1160, 580, 1.3], "slow push-in", "the deficit counts up to the figure"),
     [{"kind": "component", "name": "Counter", "props": {"amount_fact": "F010"}}], scene="B04.02c", hold_after_impact_s=1.0, source_on_screen="F010 · SEC EDGAR, prospectus 424B4")

# ---------------- B04.03 silence: the empty bench ----------------
scene("B04.03", "workshop", lamp="flicker-hard", props=[{"id": "ledger", "kind": "ledger-closed", "keys": [{"t": T("B04.03"), "x": 1060, "y": 698}]}])
shot("SH04.03.01", "B04.03", "B04.03", "B04.03:end", "wide", cam([880, 540, 1.18], [1040, 540, 1.18], "slow pan right", "the company goes quiet"), [])

# ---------------- B04.04 the ledger ----------------
scene("B04.04", "ledger", block="B04.04", items=[{"kind": "ledger", "rows": [{"label": "Bet 1"}], "stamps": []}])
shot("SH04.04.01", "B04.04", "B04.04", "B04.04:end", "insert", cam([960, 560, 1.0], [960, 520, 1.25], "slow push-in", "who could possibly help"), [{"kind": "component", "name": "Ledger"}])

# ---------------- B05.01 the staff, Huang's phrase ----------------
staff = [("CH13a", 540, 0.35, [A("cross", "B05.01", d=400, hold=True)]),
         ("CH13b", 735, 0.2, [A("chin", "B05.01+0.5", d=120), A("look-down", "L05.01.02:business", d=40)]),
         ("CH13c", 925, -0.1, [A("lean", "B05.01", amount=-3, d=300), A("nod", "L05.01.02:business+0.2", amount=9, d=24)])]
scene("B05.01", "workshop", lamp="low", recon=True, bench_front=True,
      cast=[actor(i, "CH13 staff", x, tw, acts, cast="CH13", silent=True, extraLook={"CH13a": 0, "CH13b": 1, "CH13c": 2}[i]) for i, x, tw, acts in staff]
      + [actor("CH05", "1993–99", 1760, -0.6, [
          A("walk", "B05.01+0.3", to=1250, tw=-0.55),
          A("beat", "L05.01.02:30", hand="L", d=16),
          A("open", "L05.01.02:business", hand="L", d=26),
      ])])
shot("SH05.01.01", "B05.01", "B05.01", "L05.01.02", "wide", cam([1060, 560, 1.12], [960, 560, 1.12], "slow pan left with Huang", "he walks into a tired room"), chars("CH05", "CH13"))
shot("SH05.01.02", "B05.01", "L05.01.02", "B05.01:end", "medium", cam([1150, 500, 1.6], [1170, 495, 1.78], "slow push-in", "his own words"), chars("CH05"))

# ---------------- B05.02 silence: the corridor ----------------
scene("B05.02", "corridor")
shot("SH05.02.01", "B05.02", "B05.02", "B05.02:end", "wide", cam([900, 540, 1.0], [960, 520, 1.12], "slow push-in", "the wait"), [])

# ---------------- B05.03 the low table (real people, D-48) ----------------
LT = 770
scene("B05.03", "lowtable", recon=True,
      furniture=[{"kind": "lowtable", "x0": 790, "x1": 1150, "top": LT}, {"kind": "armchair", "x": 690, "seat": G - 112 * S, "facing": 1},
                 {"kind": "armchair", "x": 1250, "seat": G - 112 * S, "facing": -1}],
      cast=[
          actor("CH05", "1993–99", 690, 0.8, [
              A("look-down", "L05.03.03:I", d=96),
              A("reach", "L05.03.03:I", at=[850, LT - 4], d=150, hand="R", shape="relax"),
              A("look-down", "L05.03.04:thought", d=50),
              A("face", "L05.03.04:We'll+0.3", set="soft", amount=0.5, d=80),
              A("lean", "L05.03.04:We'll+0.2", amount=-4, d=60),
          ], seated=True, seat=112, voiceover=["L05.03.03", "L05.03.04"]),
          actor("CH08", "Sega meeting", 1250, -0.8, [
              A("reach", "B05.03+0.6", at=[1090, LT - 26], d=110, hand="L", hold=False),
              A("drink", "L05.03.02", d=70, hand="L"),
              A("nod", "L05.03.04:We'll", amount=11, d=30),
          ], seated=True, seat=112, silent=True),
      ],
      props=[{"id": "cupL", "kind": "cup", "keys": [{"t": T("B05.03"), "x": 852, "y": LT}]},
             {"id": "cupR", "kind": "cup", "keys": [{"t": T("B05.03"), "x": 1090, "y": LT},
                                                    {"t": T("L05.03.02+0.2"), "by": "CH08:L"},
                                                    {"t": T("L05.03.02+2.0"), "x": 1090, "y": LT}]}],
      items=[{"kind": "counter", "fact": "F069", "t0": T("L05.03.05"), "t1": T("L05.03.05:$5"), "pos": [960, 250], "label": "Sega's investment, as Huang and Sega tell it"}])
shot("SH05.03.01", "B05.03", "B05.03", "L05.03.02", "wide", cam([970, 560, 1.04], [970, 575, 1.12], "slow push-in", "two men, one decision"), chars("CH05", "CH08", mouth="closed"))
shot("SH05.03.02", "B05.03", "L05.03.02", "L05.03.03", "medium", cam([1150, 520, 1.6], [1140, 525, 1.68], "slow push-in", "Irimajiri, a hand on the cup"), chars("CH08", mouth="closed"))
shot("SH05.03.03", "B05.03", "L05.03.03", "L05.03.03:But", "over-the-shoulder", cam([760, 520, 1.6], [760, 515, 1.7], "slow push-in", "Huang's memory over the silent scene"), chars("CH05", mouth="closed"),
     fg={"actor": "CH08", "x": 1600, "ground": 1520, "scale": 1.5})
shot("SH05.03.04", "B05.03", "L05.03.03:But", "L05.03.04", "close-up", cam([700, 445, 2.5], [700, 450, 2.7], "slow push-in", "what was at stake, on his face"), chars("CH05", mouth="closed"))
shot("SH05.03.05", "B05.03", "L05.03.04", "L05.03.05", "close-up", cam([1250, 450, 2.4], [1250, 455, 2.5], "hold", "the yes: a single nod"), chars("CH08", mouth="closed"))
shot("SH05.03.06", "B05.03", "L05.03.05", "B05.03:end", "wide", cam([970, 520, 1.0], [970, 520, 1.05], "hold", "the figure lands"), chars("CH05", "CH08", mouth="closed") + [{"kind": "component", "name": "Counter", "props": {"amount_fact": "F069"}}], hold_after_impact_s=1.0)

# ---------------- B05.04 the workshop that night ----------------
scene("B05.04", "workshop", lamp="low", recon=True,
      furniture=[{"kind": "stool", "x": 1240, "seat": G - 120 * S}],
      cast=[
          actor("CH01", "1995–1999", 790, 0.6, [
              A("chin", "B05.04", d=80),
              A("beat", "L05.04.02:buy", hand="R", d=16),
              A("point", "L05.04.02:people", at=[300, 260], d=36, hand="L"),
              A("face", "L05.04.03:lovely", set="soft", amount=0.3, d=40),
          ]),
          actor("CH11", "1996", 1240, -0.7, [
              A("lean", "B05.04", amount=-6, d=90),
              A("shake", "L05.04.01:like", n=1, d=22),
              A("reach", "L05.04.03", at=[1060, 690], d=26, hand="L", hold=True),
              A("carry", "L05.04.03+0.9", d=50, hand="L"),
              A("look-down", "L05.04.03+0.9", d=40),
              A("reach", "L05.04.03:lovely", at=[1150, 692], d=30, hand="L"),
          ], seated=True, seat=120),
      ],
      props=[{"id": "nv1", "kind": "board", "keys": [{"t": T("B05.04"), "x": 1060, "y": 696}, {"t": T("L05.04.03+0.8"), "by": "CH11:L"},
                                                     {"t": T("L05.04.03:lovely+0.95"), "x": 1150, "y": 696}]}])
shot("SH05.04.01", "B05.04", "B05.04", "L05.04.02", "wide", cam([1000, 560, 1.15], [1000, 560, 1.22], "slow push-in", "time cut: alone at the bench"), chars("CH01", "CH11"))
shot("SH05.04.02", "B05.04", "L05.04.02", "L05.04.03", "medium", cam([830, 500, 1.75], [830, 500, 1.82], "slow push-in", "the turn: build what people buy"), chars("CH01"))
shot("SH05.04.03", "B05.04", "L05.04.03", "B05.04:end", "medium", cam([1150, 520, 1.65], [1130, 520, 1.75], "slow push-in", "the old chip put down"), chars("CH11"))

# ---------------- B05.05 bet one: lost ----------------
scene("B05.05", "ledger", items=[{"kind": "ledger", "rows": [{"label": "Bet 1"}], "stamps": [{"row": 0, "text": "lost", "t": T("L05.05.01:lost"), "tone": "down"}]}])
shot("SH05.05.01", "B05.05", "B05.05", "B05.05:end", "insert", cam([960, 540, 1.1], [960, 520, 1.32], "slow push-in", "the first score"), [{"kind": "component", "name": "Ledger"}])

# ---------------- B06.01 daylight: the RIVA128 ----------------
scene("B06.01", "workshop", lamp="off", day=True, dawn=T("B06.01"),
      props=[{"id": "riva", "kind": "card", "keys": [{"t": T("B06.01"), "x": 960, "y": 698}]}],
      items=[{"kind": "timeline", "events": [{"fact": "F008", "t": T("L06.01.01:August"), "label": "RIVA128"}, {"fact": "F012", "t": T("L06.01.02:everyone"), "label": "IPO price"}]}])
scene("B06.01b", "standard", block="B06.01", mode="joined", t_join=T("L06.01.02:learned"))
shot("SH06.01.01", "B06.01", "B06.01", "L06.01.02", "wide", cam([960, 560, 1.0], [960, 620, 1.55], "slow push-in", "first daylight; the new chip on the bench"), [{"kind": "component", "name": "Timeline"}], source_on_screen="F008 · SEC EDGAR, prospectus 424B4")
shot("SH06.01.02", "B06.01", "L06.01.02", "B06.01:end", "insert", cam([960, 540, 1.0], [960, 540, 1.06], "slow push-in", "it learns everyone else's language"), [{"kind": "component", "name": "Standard", "props": {"mode": "joined"}}], scene="B06.01b")

# ---------------- B06.02 the empty stage ----------------
scene("B06.02", "stage", items=[{"kind": "spot", "t": T("B06.02")}, {"kind": "screen-draw", "t": T("L06.02.02:drawing")}],
      cast=[actor(f"CH14{k}", "CH14 audience", x, 0, [A("lean", "L06.02.01:GeForce", amount=7 * (1 if x < 960 else -1), d=200, hold=True)], cast="CH14", back=True, silent=True, ground=1530, scale=0.78)
            for k, x in zip("abcde", [180, 560, 960, 1360, 1740])])
shot("SH06.02.01", "B06.02", "B06.02", "L06.02.02", "wide", cam([960, 520, 1.0], [960, 480, 1.14], "slow push-in", "a card turns in the light: a new kind of chip"), [{"kind": "component", "name": "StageCard"}])
shot("SH06.02.02", "B06.02", "L06.02.02", "B06.02:end", "medium", cam([960, 360, 1.7], [960, 350, 1.8], "slow push-in", "a chip whose job is drawing pictures, fast"), [{"kind": "component", "name": "ScreenDraw"}])

# ---------------- B06.03 below the stage ----------------
scene("B06.03", "below", recon=True,
      cast=[
          actor("CH01", "1995–1999", 760, 0.6, [
              A("cross", "B06.03", d=150),
              A("open", "L06.03.02:Everything", hand="R", d=30),
              A("face", "L06.03.02:Last", set="skeptic", amount=0.5, d=60),
              A("nod", "L06.03.03:more#2", amount=8, d=22),
          ]),
          actor("CH03", "1995–1999", 1700, -0.6, [
              A("walk", "B06.03", to=1130, tw=-0.6, d=60),
              A("point", "L06.03.01:games", at=[700, 120], d=40, hand="R"),
              A("beat", "L06.03.03:more", hand="L", d=16),
              A("beat", "L06.03.03:more#2", hand="L", d=18, shape="fist"),
              A("face", "L06.03.03:A", set="raised", amount=0.8, d=40),
          ]),
      ])
shot("SH06.03.01", "B06.03", "B06.03", "L06.03.02", "wide", cam([1000, 560, 1.12], [960, 560, 1.18], "slow push-in", "the customer comes back"), chars("CH01", "CH03"))
shot("SH06.03.02", "B06.03", "L06.03.02", "L06.03.03", "over-the-shoulder", cam([790, 510, 1.7], [790, 510, 1.78], "hold", "her answer, a small smile"), chars("CH01"),
     fg={"actor": "CH03", "x": 1650, "ground": 1520, "scale": 1.45})
shot("SH06.03.03", "B06.03", "L06.03.03", "B06.03:end", "medium", cam([1120, 500, 1.65], [1110, 500, 1.75], "slow push-in", "'a lot more'"), chars("CH03"))

# ---------------- B06.04 the shop counter ----------------
CT = 690
scene("B06.04", "counter", recon=True, bell=T("B06.04"),
      furniture=[{"kind": "counter", "x0": 960, "x1": 1560, "top": CT}],
      cast=[
          actor("CH02", "1999 gamer", 880, 0.65, [
              A("reach", "B06.04-0.2", at=[1000, CT - 6], d=14, hand="R"),
              A("shrug", "L06.04.02:Not", d=28),
              A("face", "L06.04.02:tonight", set="raised", amount=0.6, d=40),
              A("reach", "L06.04.03:Enjoy", at=[1000, CT - 30], d=40, hand="R", hold=True),
              A("carry", "L06.04.04", d=200, hand="R", hold=True),
              A("walk", "L06.04.04:back", to=120, tw=-0.7, d=96),
          ]),
          actor("CH17", "1999–2008", 1120, -0.7, [
              A("reach", "L06.04.01", at=[1002, CT - 6], d=10, hand="L", hold=True),
              A("carry", "L06.04.01+0.45", d=60, hand="L"),
              A("look-down", "L06.04.01+0.5", d=30),
              A("face", "L06.04.01:Do", set="skeptic", amount=0.4, d=50),
              A("reach", "L06.04.03", at=[1000, CT - 30], d=40, hand="L"),
              A("face", "L06.04.03:last", set="raised", amount=0.7, d=50),
          ], behind="counter"),
      ],
      props=[{"id": "box", "kind": "box", "keys": [
          {"t": T("B06.04-1"), "by": "CH02:R"},
          {"t": T("B06.04+0.25"), "x": 1000, "y": CT},
          {"t": T("L06.04.01+0.3"), "by": "CH17:L"},
          {"t": T("L06.04.03:Enjoy+0.2"), "by": "CH02:R"},
      ]}])
shot("SH06.04.01", "B06.04", "B06.04", "L06.04.01:Do", "wide", cam([1080, 560, 1.12], [1080, 560, 1.18], "slow push-in", "a first card on the counter"), chars("CH02", "CH17"))
shot("SH06.04.02", "B06.04", "L06.04.01:Do", "L06.04.02", "medium", cam([1120, 490, 1.75], [1120, 490, 1.82], "hold", "the clerk's eyebrow"), chars("CH17"))
shot("SH06.04.03", "B06.04", "L06.04.02", "L06.04.03", "over-the-shoulder", cam([850, 500, 1.7], [850, 500, 1.76], "hold", "the buyer's shrug"), chars("CH02"),
     fg={"actor": "CH17", "x": 1640, "ground": 1560, "scale": 1.5})
shot("SH06.04.04", "B06.04", "L06.04.03", "B06.04:end", "wide", cam([1000, 560, 1.12], [700, 560, 1.12], "slow pan left with the buyer", "he takes it and leaves: he'll be back"), chars("CH02", "CH17"))

# ---------------- B06.05 money flow, then the ledger ----------------
scene("B06.05", "flow", items=[{"kind": "flow", "from": "Microsoft", "to": "Nvidia", "fact": "F017", "t0": T("L06.05.01:Microsoft"), "t1": T("L06.05.02:$200"), "label": "advance on future Xbox chip purchases"}])
scene("B06.05b", "ledger", block="B06.05", dim=T("L06.05.04:dying"),
      items=[{"kind": "ledger", "rows": [{"label": "Bet 1"}, {"label": "Bet 2"}],
              "stamps": [{"row": 0, "text": "lost", "t": T("B06.05") - 30, "tone": "down"}, {"row": 1, "text": "won", "t": T("L06.05.03:won"), "tone": "up"}]}])
shot("SH06.05.01", "B06.05", "B06.05", "L06.05.02", "insert", cam([960, 540, 1.08], [960, 540, 1.0], "slow pull-back", "the enemy of bet one"), [{"kind": "component", "name": "MoneyFlow", "props": {"from": "Microsoft", "to": "Nvidia", "amount_fact": "F017", "direction": "ltr"}}])
shot("SH06.05.02", "B06.05", "L06.05.02", "L06.05.03", "insert", cam([960, 520, 1.0], [960, 500, 1.12], "slow push-in", "the money moves left to right"), [{"kind": "component", "name": "MoneyFlow", "props": {"amount_fact": "F017"}}], hold_after_impact_s=1.0, source_on_screen="F017 · SEC EDGAR, 10-K405 fiscal 2001")
shot("SH06.05.03", "B06.05", "L06.05.03", "L06.05.04", "insert", cam([960, 560, 1.15], [960, 540, 1.3], "slow push-in", "bet two scored"), [{"kind": "component", "name": "Ledger"}], scene="B06.05b")
shot("SH06.05.04", "B06.05", "L06.05.04", "B06.05:end", "insert", cam([960, 540, 1.3], [960, 540, 1.42], "slow push-in", "a shadow over the win"), [{"kind": "component", "name": "Ledger"}], scene="B06.05b")

for sh in shots:
    sh.setdefault("scene", sh["block"])
# checks: shots tile the excerpt without gaps
shots.sort(key=lambda s: s["start"])
for a, b in zip(shots, shots[1:]):
    assert abs(a["end"] - b["start"]) < 0.002, (a["id"], a["end"], b["id"], b["start"])
assert abs(shots[0]["start"] - X0) < 0.002 and abs(shots[-1]["end"] - voice["excerpt"][1]) < 0.002

out = {"video": VIDEO, "fps": 30, "version": "anim_test_v1", "scope": "animation test S04-S06 (session 06d), not the full video",
       "excerpt": voice["excerpt"], "scenes": scenes, "shots": shots}
p = ROOT / "videos" / VIDEO / "05_production" / "shots.json"
p.write_text(json.dumps(out, indent=1, ensure_ascii=False))
per = {}
for s in shots:
    per[s["block"]] = per.get(s["block"], 0) + 1
print(f"{len(shots)} shots, {len(scenes)} scenes → {p.relative_to(ROOT)}; per block {per}")
