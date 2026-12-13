"""Stage 09 spotting pass: events.json -> 06_sound/mix.json (owner A4, wd-sound).

1. Skips (D-69, approved by Franco 2026-12-06), each with its reason:
   - foley 'hand on the table / prop' while the voice speaks (voice activity = ffmpeg silencedetect -45 dB / 0.35 s on voice.wav);
   - a highlight 'marker on the quote' whose `what` was already marked earlier;
   - the `mood` events (carried by the music cues).
2. Every other event gets a sound code: ambience by state of the moment (STATES) or by place (PLACES), SFX from RULES. A code is resolved to a licence entry in
   channel/licences.json whose `item` starts with the code (e.g. "SFX_07 rubber stamp ...") and whose status is ok.
   Code-made sounds (sfx_synth.py, LIC-WD-0001) resolve only while that entry is ok; Franco refused them for 001-nvidia (D-70).
   `silence` events (D-40) take the ambience code that runs under them: no sound is added, the mixer keeps ambience only.
3. Music cues M1-M4 (session 09, docs/previews/stage09_music.png) resolve the same way ("M1 ..." items).
   Gains are starting guesses, tuned by ear with Franco (D-63).

Per video (block D s2 of 002, 2026-12-13): when VIDEO_DIR/06_sound/mix_rules.json exists, plan_rules() is used instead of the
001 rules above: ambience codes by regex on the place, spot effects chosen per scene (1-3, by priority = dramatic weight,
min gap), music cues with their own licence id and fades. KIT_ codes resolve through channel/sound_kit.json (candidate A
unless `kit_picks` says B, D-86); other codes through channel/licences.json as before. Without the file: 001 behaviour.

mix.json gets only the events and cues whose code is registered; the rest is printed as pending (never written as used).
Usage: python3 mix_plan.py VIDEO_DIR VOICE_WAV [--write] [--list]
"""
import json
import re
import subprocess
import sys
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]

# Ambience follows the STATE of the moment (Franco, session 09: audible sounds that give the wanted state, not style names),
# except a few places with their own audible sound. State spans follow the music cues M1-M4.
STATES = [(0.0, 246.0, "AMB_01"), (246.0, 363.0, "AMB_02"), (363.0, 506.0, "AMB_01"), (506.0, 547.0, "AMB_03"), (547.0, 1e9, "AMB_04")]
PLACES = [(r"^(bedroom|rigs) ", "AMB_05"), (r"^diner", "AMB_06"), (r"^(school|road) ", "AMB_07"),
          (r"^(meeting|lowtable|hearing|letters|corridor) ", "AMB_08"), (r"^(keynote|stage) ", "AMB_09"), (r"^arcade", "AMB_10")]
# Sounds taken out of the whole video by Franco, with the reason written into `skipped`.
DROPPED = {"AMB_01": "night rain removed from the whole video: audible hiss (33 % of its energy above 4 kHz, measured), Franco D-77"}

# (kind, regex on `what`) -> code; first match wins.
RULES = [
    ("foley", r"footsteps", "SFX_01"),
    ("foley", r"hand on the table", "SFX_02"),
    ("foley", r"picks up and carries", "SFX_03"),
    ("foley", r"letter moves", "SFX_04"),
    ("foley", r"folder moves", "SFX_05"),
    ("foley", r"cup lifted", "SFX_06"),
    ("impact", r"^stamp ", "SFX_07"),
    ("count", r"", "SFX_08"),
    ("impact", r"^(counter lands|tag )", "SFX_09"),
    ("impact", r"^(curve point|share bar|bar filled|node drawn)", "SFX_10"),
    ("impact", r"^link erased", "SFX_11"),
    ("paper", r"^document page in", "SFX_12"),
    ("paper", r"^ledger opens", "SFX_12"),   # D-73: one paper sound for pages and the ledger
    ("paper", r"^(row|note) written", "SFX_14"),
    ("highlight", r"^marker", "SFX_15"),
    ("flow", r"", "SFX_16"),
]


def ambience_code(e):
    for rx, code in PLACES:
        if re.search(rx, e["what"]):
            return code
    return next(code for a, b, code in STATES if a <= e["t"] < b)


# Starting gains (dB on the source file, normalised to -20 LUFS before the mix); tuned by ear with Franco.
GAIN = {"AMB": -12.0, "SFX": -6.0}
MUSIC = [("M1", 0.0, 246.0), ("M2", 246.0, 363.0), ("M1", 363.0, 506.0), ("M3", 506.0, 547.0), ("M4", 556.0, None)]
MUSIC_GAIN, MUSIC_DUCK = -3.0, -4.0   # SO2 asks music >= 12 LU below the voice during speech. -18/-8 (first guess) measured 34 LU below (inaudible, 2026-12-06); -3/-4 aims at ~15 LU, near the ambience level


def silences(voice_wav):
    out = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(voice_wav), "-af",
                          "silencedetect=n=-45dB:d=0.35", "-f", "null", "-"], capture_output=True, text=True).stderr
    spans, start = [], None
    for kind, val in re.findall(r"silence_(start|end): ([0-9.]+)", out):
        if kind == "start":
            start = float(val)
        else:
            spans.append((start, float(val)))
            start = None
    if start is not None:
        spans.append((start, float("inf")))
    return spans


# Light sounds (session 09, D-74): layered on existing events.
# LGT_01 lamp buzz on ambience runs whose light flickers; LGT_02 riser on the curve run that opens M3 (8:26);
# LGT_03 tape stop on the mood event where the story steps back in time (9:07).
LIGHT_MOOD = r"steps back in time"
GAIN["LGT"] = -10.0


def light_code(e):
    if e["kind"] == "ambience" and "flicker" in e["what"]:
        return "LGT_01"
    if e["kind"] == "ambience" and e["what"].startswith("curve ") and 505.0 <= e["t"] <= 507.0:
        return "LGT_02"
    if e["kind"] == "mood" and re.search(LIGHT_MOOD, e["what"]):
        return "LGT_03"
    return None


# D-73 (Franco, 2026-12-06): "too many sounds": 3 punctual sounds at most for the whole video.
ESSENTIAL_SFX = {"SFX_09": "a figure lands (the verdict)", "SFX_07": "the stamp (the judgment)", "SFX_12": "paper (a document or the ledger opens)"}


def skips(events, spans):
    def speaking(t):
        return not any(a <= t <= b for a, b in spans)
    seen, out = set(), {}
    for e in sorted(events, key=lambda e: (e["t"], e["id"])):
        if e["kind"] == "foley" and "hand on the table" in e["what"] and speaking(e["t"]):
            out[e["id"]] = "hand on the table under the voice: masks the line (D-69)"
        elif e["kind"] == "highlight" and e["what"].startswith("marker"):
            if e["what"] in seen:
                out[e["id"]] = "same quote already marked: one marker sound per quote (D-69)"
            seen.add(e["what"])
        elif e["kind"] == "mood" and not re.search(LIGHT_MOOD, e["what"]):
            out[e["id"]] = "mood change carried by the music cue (D-69)"
    return out


def code_of(e, events):
    if e["kind"] == "silence":
        under = [a for a in events if a["kind"] == "ambience" and a["t"] <= e["t"] < a.get("t_end", a["t"])]
        return code_of(under[0], events) if under else None
    if e["kind"] == "ambience":
        return ambience_code(e)
    for kind, rx, code in RULES:
        if e["kind"] == kind and re.search(rx, re.sub(r"^CH\w+ ", "", e["what"])):
            return code
    return None


def registered():
    lic = json.loads((ROOT / "channel" / "licences.json").read_text(encoding="utf-8"))["entries"]
    sys.path.insert(0, str(Path(__file__).parent))
    import sfx_synth
    wd = next((x["id"] for x in lic if x["id"] == "LIC-WD-0001" and x["status"] == "ok"), None)
    out = {code: wd for code in sfx_synth.RECIPES} if wd else {}
    for x in lic:
        m = re.match(r"^((?:AMB|SFX|LGT)_\d\d|M\d)\b", x["item"])
        if m and x["status"] in ("ok", "grey_zone_accepted") and x["kind"] in ("sfx", "music"):
            out[m.group(1)] = x["id"]   # a file from Franco wins over the code-made sound
    return out


def kit_resolver(picks):
    """KIT code -> licence id: candidate A unless picks[code] == 'B'; single-candidate sounds as they are (D-86)."""
    kit = json.loads((ROOT / "channel" / "sound_kit.json").read_text(encoding="utf-8"))["sounds"]
    out = {}
    for s in kit:
        if s.get("status") != "approved":
            continue
        want = picks.get(s["code"], "A")
        if s.get("candidate") in (None, want):
            out[s["code"]] = s["licence"]
    return out


def scene_of(e):
    m = re.match(r"SH(\d+)\.", e.get("shot", ""))
    return m.group(1) if m else None


def plan_rules(video_dir, voice_wav, rules):
    ev_doc = json.loads((video_dir / "06_sound" / "events.json").read_text(encoding="utf-8"))
    events = ev_doc["events"]
    reg = {**registered(), **kit_resolver(rules.get("kit_picks", {}))}
    lic_ok = {x["id"] for x in json.loads((ROOT / "channel" / "licences.json").read_text(encoding="utf-8"))["entries"]
              if x["status"] in ("ok", "grey_zone_accepted")}
    gains = rules["gains"]
    skipped, sfx, pending, codes = {}, [], defaultdict(list), Counter()

    def amb_code(e):
        for r in rules["ambience"]:
            if re.search(r["match"], e["what"]):
                return r["code"]
        raise SystemExit(f"no ambience rule for {e['id']} '{e['what']}'")

    max_s = rules.get("spot_max_s", {})

    def dur(r):
        return max_s.get(r["code"], max_s.get("default", rules["min_gap_s"]))

    def put(e, code, gain, stem):
        codes[code] += 1
        if code in reg:
            item = {"event": e["id"], "sound": reg[code], "code": code, "stem": stem, "gain_db": gain}
            if stem == "sfx" and code in max_s or (stem == "sfx" and "default" in max_s):
                item["max_s"] = max_s.get(code, max_s.get("default"))
            sfx.append(item)
        else:
            pending[code].append(e["id"])

    # 1. spot candidates
    cands = []
    for e in events:
        if e["kind"] in ("ambience", "silence"):
            continue
        what = re.sub(r"^CH\w+ ", "", e["what"])
        un = rules.get("unspotted", {})
        key = next((k for k in un if k == e["kind"] or (":" in k and k.split(":", 1)[0] == e["kind"]
                                                       and what.startswith(k.split(":", 1)[1]))), None)
        if key:
            skipped[e["id"]] = un[key]
            continue
        r = next((r for r in rules["spots"] if r["kind"] == e["kind"] and re.search(r["match"], what)), None)
        if r is None:
            raise SystemExit(f"no spot rule for {e['id']} {e['kind']} '{e['what']}'")
        cands.append((e, r))
    # 2. 1-3 spots per scene: highest priority first, then earliest; min gap between chosen spots
    by_scene = defaultdict(list)
    for e, r in cands:
        by_scene[scene_of(e)].append((e, r))
    chosen = []
    for sc, lst in sorted(by_scene.items(), key=lambda x: x[0] or ""):
        keep = []
        for e, r in sorted(lst, key=lambda x: (-x[1]["priority"], x[0]["t"])):
            if len(keep) >= rules["spots_per_scene"]:
                skipped[e["id"]] = f"not among the {rules['spots_per_scene']} spots of scene {sc} (dramatic moments first, card 09)"
            elif any(k["t"] - max(rules["min_gap_s"], dur(r)) < e["t"] < k["t"] + max(rules["min_gap_s"], dur(kr))
                     or k["t"] == e["t"] for k, kr in keep):
                skipped[e["id"]] = f"while a stronger spot still sounds (min gap {rules['min_gap_s']} s; one spot at a time, D-86)"
            else:
                keep.append((e, r))
        chosen += keep
    # one spot at a time across scene edges too: a later spot inside the previous one's length gives way to the stronger one
    chosen.sort(key=lambda x: x[0]["t"])
    out = []
    for e, r in chosen:
        if out and e["t"] < out[-1][0]["t"] + dur(out[-1][1]):
            loser = (e, r) if r["priority"] <= out[-1][1]["priority"] else out[-1]
            skipped[loser[0]["id"]] = f"inside the length of a stronger spot ({loser[0]['t']:.1f} s; one spot at a time, D-86)"
            if loser is out[-1]:
                out[-1] = (e, r)
            continue
        out.append((e, r))
    chosen = out
    for e, r in chosen:
        put(e, r["code"], gains.get(r["code"], gains["spot"]), "sfx")
    # 3. ambience in every scene; silences keep the ambience under them (nothing added)
    for e in events:
        if e["kind"] == "ambience":
            put(e, amb_code(e), gains["ambience"], "ambience")
    for e in events:
        if e["kind"] == "silence":
            skipped[e["id"]] = "silent block (D-40): the ambience under it carries it, no sound added"
    # 4. music
    music = []
    for m in rules["music"]:
        if m["licence"] in lic_ok:
            music.append({"cue": m["cue"], "track": m["licence"], "from": m["from"], "to": m["to"],
                          "gain_db": m.get("gain_db", rules["music_gain_db"]), "duck_under_voice_db": rules["music_duck_db"],
                          "fade_in_s": m.get("fade_in_s", 1.0), "fade_out_s": m.get("fade_out_s", 1.0), "why": m.get("why", "")})
        else:
            pending[m["cue"]].append(f"{m['from']}-{m['to']} s ({m['licence']} not registered)")
    sfx.sort(key=lambda i: next(e["t"] for e in events if e["id"] == i["event"]))
    mix = {"video": ev_doc["video"], "rules": "06_sound/mix_rules.json", "music": music, "sfx": sfx,
           "skipped": [{"event": k, "why": v} for k, v in sorted(skipped.items())],
           "target": {"lufs_integrated": -14.0, "true_peak_max_dbtp": -1.0}}
    return mix, codes, pending


def plan(video_dir, voice_wav):
    rules_path = video_dir / "06_sound" / "mix_rules.json"
    if rules_path.exists():
        return plan_rules(video_dir, voice_wav, json.loads(rules_path.read_text(encoding="utf-8")))
    ev_doc = json.loads((video_dir / "06_sound" / "events.json").read_text(encoding="utf-8"))
    events = ev_doc["events"]
    skipped = skips(events, silences(voice_wav))
    reg = registered()
    sfx, pending, codes = [], defaultdict(list), Counter()
    for e in events:
        if e["id"] in skipped:
            continue
        light = light_code(e)
        if light:
            codes[light] += 1
            if light in reg:
                sfx.append({"event": e["id"], "sound": reg[light], "gain_db": GAIN["LGT"]})
            else:
                pending[light].append(e["id"])
            if e["kind"] == "mood":
                continue
        code = code_of(e, events)
        if code is None:
            raise SystemExit(f"no sound rule for {e['id']} {e['kind']} '{e['what']}'")
        if code in DROPPED:
            skipped[e["id"]] = DROPPED[code]
            continue
        if code.startswith("SFX") and code not in ESSENTIAL_SFX:
            skipped[e["id"]] = "not one of the 3 essential sounds (D-73)"
            continue
        codes[code] += 1
        if code in reg:
            item = {"event": e["id"], "sound": reg[code], "gain_db": GAIN[code[:3]]}
            if e["kind"] == "silence":
                item["gain_db"] = 0.0
            sfx.append(item)
        else:
            pending[code].append(e["id"])
    total = json.loads((video_dir / "04_audio" / "blocks.json").read_text(encoding="utf-8"))["running_time_s"]
    music = []
    for cue, a, b in MUSIC:
        if cue in reg:
            music.append({"track": reg[cue], "from": a, "to": b if b is not None else total, "gain_db": MUSIC_GAIN,
                          "duck_under_voice_db": MUSIC_DUCK})
        else:
            pending[cue].append(f"{a}-{b if b is not None else 'end'} s")
    mix = {"video": ev_doc["video"], "music": music, "sfx": sfx,
           "skipped": [{"event": k, "why": v} for k, v in sorted(skipped.items())],
           "target": {"lufs_integrated": -14.0, "true_peak_max_dbtp": -1.0}}
    return mix, codes, pending


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    video_dir, voice_wav = Path(args[0]), Path(args[1])
    mix, codes, pending = plan(video_dir, voice_wav)
    n = len(mix["sfx"]) + sum(len(v) for k, v in pending.items() if not k.startswith("M"))
    print(f"events used {n}, skipped {len(mix['skipped'])}; sfx written {len(mix['sfx'])}, music cues written {len(mix['music'])}")
    if "--list" in sys.argv:
        for code, c in sorted(codes.items()):
            print(f"  {code}: {c} events{'  (pending)' if code in pending else ''}")
    for code, ids in sorted(pending.items()):
        print(f"pending {code}: {len(ids)}")
    if "--write" in sys.argv:
        out = video_dir / "06_sound" / "mix.json"
        old = json.loads(out.read_text(encoding="utf-8")) if out.exists() else {}
        for k in ("measured", "exceptions"):
            if k in old:
                mix[k] = old[k]
        out.write_text(json.dumps(mix, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"wrote {out}")


if __name__ == "__main__":
    main()
