#!/usr/bin/env python3
"""A3 story reel data (stage 06): one frame per block, built from script.json alone.

    python3 system/remotion/src/reel/make_reel_data.py --video videos/001-nvidia \
        [--timeline DIR/timeline.json] [--look A|AB|C] --out system/remotion/src/reel/reel_001-nvidia.json

Reads script.json (blocks, lines, show, who, recon, silence_s), colour_script.json (palette per
section), cast.json (who is fictional or real, looks) and facts.json (values behind the figures:
the reel never holds a number of its own, PI1; `risk: sensitive` facts are flagged). Timing:
from the table read's timeline.json when given (measured), else estimated at script_rules wpm
with 0.5 s between lines (the est_duration_s convention). Nothing here is authored: every text
on a frame comes from script.json; the set is chosen from the block's `where` by keyword.
"""
import argparse, json, re
from pathlib import Path

FPS = 30
GAP = 0.5

# set type from the block's `where` (first match wins); generic stand-ins until stage 08's images
SETS = [
    ("curve", r"curve"), ("bars", r"share bar|customer-share"), ("flow", r"money flow"),
    ("figure", r"(falling|amber|deficit) counter"), ("bedroom", r"bedroom"),
    ("stage", r"stage|hearing room"), ("counter", r"counter|computer shop"),
    ("document", r"prospectus|8-K|filing|SEC release|ledger|letters slide"),
    ("map", r"network map|blueprint|map without"),
    ("lowtable", r"low table"), ("longtable", r"long table"),
    ("room", r"meeting room|corridor|office|school"), ("diner", r"diner"),
    ("street", r"road|street|diner sign|rigs"), ("workshop", r"workshop|bench"),
]
DAY_AB = {"S06", "S07", "S10", "S11"}  # option AB (D-58): daylight sections (relief, overcast repair, strategy, growth)


def set_type(where, default="workshop"):
    for name, rx in SETS:
        if re.search(rx, where, re.I):
            return name
    return default


DATA_SETS = {"document", "curve", "figure", "bars", "flow", "map"}
THEN = re.compile(r"[;,]\s*then\s+", re.I)


def scenes_of(block, set_of_block, homes, chars):
    """A block whose `where` names two places ('…; then …') gets one scene per place.

    People go to the place whose set is the only one they appear in elsewhere in the script
    (CH02 and CH17 always at the counter); the others stay in the first people place; data sets
    hold nobody. The second place starts after the last line said by someone of the first place,
    and not before the middle of the block's lines. Rough stand-in for stage 08's shot list.
    """
    parts = THEN.split(block["where"])
    who = [c for c in block["who"] if c != "NARRATOR" and c in chars]
    if len(parts) < 2 or block["hook"]:
        return [{"line": 0, "where": block["where"], "set": set_of_block, "who": who}]
    sets = [set_type(p, set_of_block) for p in parts]
    people_places = [i for i, k in enumerate(sets) if k not in DATA_SETS] or [0]
    scenes = [{"line": 0, "where": p.strip(), "set": k, "who": []} for p, k in zip(parts, sets)]
    for c in who:
        home = homes.get(c, set())
        place = next((i for i in people_places if home and home <= {sets[i]}), people_places[0])
        scenes[place]["who"].append(c)
    lines = block.get("lines", [])
    n = len(lines)
    for k in range(1, len(scenes)):
        before = {c for sc in scenes[:k] for c in sc["who"]}
        last = max((i for i, l in enumerate(lines) if l["speaker"] in before), default=-1)
        scenes[k]["line"] = min(max(last + 1, n * k // len(scenes), scenes[k - 1]["line"] + 1), max(n - 1, 0))
    return scenes


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--video", required=True)
    ap.add_argument("--timeline")
    ap.add_argument("--look", choices=["A", "AB", "C"], help="default: the first word of colour_script.json > direction")
    ap.add_argument("--rules", default="system/config/script_rules.json")
    ap.add_argument("--out", required=True)
    a = ap.parse_args()
    v = Path(a.video)
    script = json.loads((v / "02_story/script.json").read_text(encoding="utf-8"))
    colour = json.loads((v / "02_story/colour_script.json").read_text(encoding="utf-8"))
    cast = json.loads((v / "03_cast/cast.json").read_text(encoding="utf-8"))
    fj = json.loads((v / "01_research/facts.json").read_text(encoding="utf-8"))
    facts = {f["id"]: f for f in fj["facts"]}
    sources = {x["id"]: x for x in fj["sources"]}
    wpm = json.loads(Path(a.rules).read_text())["wpm"]
    look = a.look or (colour["direction"].split()[0] if colour["direction"].split()[0] in ("A", "AB", "C") else "A")
    tl = json.loads(Path(a.timeline).read_text()) if a.timeline else None
    t_lines = {l["id"]: l for l in tl["lines"]} if tl else {}
    t_blocks = {b["id"]: b for b in tl["blocks"]} if tl else {}
    pal = {s["id"]: s for s in colour["sections"]}
    chars = {c["id"]: c for c in cast["characters"]}

    def text_year(texts):
        """The scene's era: the latest year written in the block (fiscal N = mostly year N-1)."""
        ys = []
        for t in texts:
            ys += [int(y) - 1 for y in re.findall(r"fiscal (\d{4})", t)]
            ys += [int(y) for y in re.findall(r"(?<!fiscal )\b(19[89]\d|20[0-2]\d)\b", t)]
        return max(ys) if ys else None

    def fact_view(i):
        f = facts.get(i)
        if not f:
            return {"id": i, "missing": True}
        return {"id": i, "value": f.get("value"), "unit": f.get("unit"), "as_of": f.get("as_of"),
                "claim": f.get("claim"), "risk": f.get("risk"), "type": f.get("type"), "status": f.get("status"),
                "source": sources.get(f.get("source"), {}).get("title"), "publisher": sources.get(f.get("source"), {}).get("publisher")}

    # each character's sets elsewhere in the script (to place people in two-place blocks)
    homes = {}
    for sec in script["sections"]:
        for b in sec["blocks"]:
            if THEN.search(b["where"]) or b["hook"]:
                continue
            for c in b["who"]:
                homes.setdefault(c, set()).add(set_type(b["where"]))

    t = 0.0
    blocks, lines_out = [], []
    for sec in script["sections"]:
        for b in sec["blocks"]:
            ids = [f for l in b.get("lines", []) for f in l["facts"]] + [f for s in b.get("show", []) for f in s["facts"]]
            # the scene's era, not the date a memory was told: skip real people's quoted lines and 'later' lines
            told = lambda l: chars.get(l["speaker"], {}).get("story", {}).get("real_person") or re.search(r"\blater\b|put it in", l["text"])
            scene = [l for l in b.get("lines", []) if not told(l)]
            texts = [l["text"] for l in scene] + [b["where"]]
            # a fact's as_of is the date of its record, not of the scene: only years written in the block count
            year = text_year(texts)
            start = t_blocks[b["id"]]["start"] if b["id"] in t_blocks else t
            lines = []
            for l in b.get("lines", []):
                if l["id"] in t_lines:
                    ls, le = t_lines[l["id"]]["start"], t_lines[l["id"]]["end"]
                else:
                    ls, le = t, t + l["words"] / wpm * 60 - GAP if l["words"] else t
                    le = max(le, ls + 0.8)
                t = le + GAP
                lines.append({"id": l["id"], "speaker": l["speaker"], "text": l["text"], "tone": l["tone"],
                              "thought": l["thought"], "keywords": l["keywords"], "facts": l["facts"],
                              "from": round(ls * FPS), "to": round(le * FPS)})
            t += b.get("silence_s", 0)
            end = t_blocks[b["id"]]["end"] if b["id"] in t_blocks else t
            t = end
            who = []
            for c in b["who"]:
                if c == "NARRATOR" or c not in chars:
                    continue
                ch = chars[c]
                who.append({"id": c, "label": ch.get("label", c), "real": bool(ch.get("story", {}).get("real_person")),
                            "speaks": any(l["speaker"] == c for l in lines)})
            bset = "hook" if b["hook"] else set_type(b["where"])
            scenes = scenes_of(b, bset, homes, chars)
            show = [{"text": s["text"], "facts": [fact_view(f) for f in s["facts"]]} for s in b.get("show", [])]
            sens = sorted({f for f in ids if facts.get(f, {}).get("risk") == "sensitive"})
            recon_card = next((re.search(r'card "([^"]+)"', s["text"]).group(1) for s in b.get("show", [])
                               if re.search(r'card "(?:Reconstruction|Illustration)[^"]*"', s["text"])), None)
            captions = [m for s in b.get("show", []) for m in re.findall(r'caption cards? ((?:"[^"]+",? ?)+)', s["text"])]
            caption_names = [n for c in captions for n in re.findall(r'"([^"]+)"', c)]
            p = pal[sec["id"]]
            blocks.append({
                "id": b["id"], "section": sec["id"], "sectionTitle": sec["title"], "context": b.get("context", ""),
                "where": b["where"], "set": bset, "scenes": scenes, "year": year, "recon": b["recon"], "hook": b["hook"],
                "reconCard": recon_card or ("Reconstruction" if b["recon"] else None), "captions": caption_names,
                "intent": b["intent"], "who": who, "show": show, "sound": b.get("sound", []),
                "silence_s": b.get("silence_s", 0), "sensitive": sens,
                "palette": {"key": p["key"], "accent": p["accent"], "light": p["light"], "mood": p["mood"],
                            "day": sec["id"] in DAY_AB},
                "from": round(start * FPS), "to": round(end * FPS), "lines": lines,
            })
    # blocks without a written year take the next one in their section, else the previous one (chronological story)
    for i, b in enumerate(blocks):
        if b["year"] is None:
            nxt = next((c["year"] for c in blocks[i + 1:] if c["section"] == b["section"] and c["year"]), None)
            b["year"] = nxt or (blocks[i - 1]["year"] if i else None)
    # looks are resolved in TSX against cast/nvidia001.ts from the block's year and section
    out = {"video": script["video"], "scriptVersion": script["version"], "fps": FPS, "look": look,
           "timing": tl.get("source", "measured (table read)") if tl else f"estimated at {wpm} wpm + {GAP} s between lines",
           "total": blocks[-1]["to"], "moneyColour": colour["money_colour"], "blocks": blocks}
    Path(a.out).write_text(json.dumps(out, indent=1, ensure_ascii=False), encoding="utf-8")
    print(f"{len(blocks)} blocks, {sum(len(b['lines']) for b in blocks)} lines, {out['total'] / FPS:.1f} s ({out['timing']})")


if __name__ == "__main__":
    main()
