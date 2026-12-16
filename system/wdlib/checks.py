"""Validation of a video folder, of channel/, and the automatic blocking criteria of the stage cards.

Three layers, all reported with the file and the JSON path or line number:
1. schemas (every JSON file has one, and sits where formats.md > Tree puts it);
2. links between files (ids that must exist elsewhere, script.json generated from script.md, plan.md headings);
3. gate criteria, blocking (R1 K1 CA1 CA5 S1 PI1 SO1 SO4 PU1; evaluation v2, D-84 Q2), computed when their input files exist,
   plus the lint, never blocking: P1 P2 P5 P8 (stage 03, plan.py), S2 S3 S4 S5 S7 (stage 05, script_eval.py), T2r (stage 06),
   PI2 PI3 (stage 08); and the logs (ex VO1 VO2 VO3 VO5, ex T1r), printed but not criteria.
No stage logic lives here: only the contracts written in docs/system/.
"""
import csv
import datetime as _dt
import json
import re
import subprocess
import sys
from pathlib import Path

from . import convert as _convert
from . import factcheck as _factcheck
from . import plan as _plan
from . import script_eval as _script
from . import schemas
from .criteria import registry, stage_of
from .paths import CHANNEL, REPO
from .rules import bible_sync_errors, script_rules

IGNORED_NAMES = {"README.md", ".gitkeep"}
PLAN_HEADINGS = ["## Promise", "## Shape", "## Sections", "## Art direction"]
LEXICON_HEADER = ["written", "spoken", "note"]


class Report:
    def __init__(self, root):
        self.root = Path(root)
        self.errors, self.warnings, self.results, self.docs, self.checked = [], [], [], {}, []
        self.script_errors = []
        self.logs = []  # tool loops and logs (evaluation.md > Logs): printed, never criteria, never written to evals.json

    def error(self, where, msg):
        self.errors.append(f"{where}: {msg}")

    def warn(self, where, msg):
        self.warnings.append(f"{where}: {msg}")

    def rel(self, path):
        try:
            return str(Path(path).resolve().relative_to(REPO))
        except ValueError:
            return str(path)

    @property
    def blocking_failures(self):
        return [r for r in self.results if r.get("blocking") and r["pass"] is False]


def load_json(path, report):
    try:
        return json.loads(Path(path).read_text(encoding="utf-8"))
    except json.JSONDecodeError as e:
        report.error(report.rel(path), f"invalid JSON at line {e.lineno} column {e.colno}: {e.msg}")
    except OSError as e:
        report.error(report.rel(path), f"cannot read: {e}")
    return None


def check_file(path, report, kind=None):
    """Schema check of one JSON or JSONL file. Returns the parsed document (None if broken)."""
    path = Path(path)
    kind = kind or schemas.kind_for(path)
    where = report.rel(path)
    report.checked.append(where)
    if kind is None:
        report.error(where, "no schema for this file name (formats.md lists every exchanged file)")
        return None
    if path.suffix == ".jsonl":
        docs = []
        for n, line in enumerate(path.read_text(encoding="utf-8").splitlines(), start=1):
            if not line.strip():
                continue
            try:
                doc = json.loads(line)
            except json.JSONDecodeError as e:
                report.error(f"{where}:{n}", f"invalid JSON: {e.msg}")
                continue
            for msg in schemas.validate(kind, doc):
                report.error(f"{where}:{n}", msg)
            docs.append(doc)
        return docs
    doc = load_json(path, report)
    if doc is None:
        return None
    errs = schemas.validate(kind, doc)
    for msg in errs:
        report.error(where, msg)
    return None if errs else doc


# ---------------------------------------------------------------- video folder

def _result(cid, value, passed, version=None, note=None, evidence=None):
    c = registry()[cid]
    r = {"id": cid, "stage": c["stage"], "value": value, "threshold": c["threshold"], "pass": passed,
         "method": "auto", "date": _dt.date.today().isoformat(), "blocking": c["blocking"]}
    if version:
        r["version"] = version
    if note:
        r["note"] = note
    if evidence:
        r["evidence"] = evidence[:10]
    return r


def _log(cid, value, passed, version=None, note=None, evidence=None):
    """A tool-loop or log line (ex VO1, VO2, VO3, VO5, T1r; evaluation.md > Logs): same shape as a result, not a criterion."""
    r = {"id": cid, "value": value, "pass": passed, "method": "log"}
    if version:
        r["version"] = version
    if note:
        r["note"] = note
    if evidence:
        r["evidence"] = evidence[:10]
    return r


def _ids(items, key="id"):
    return {i[key] for i in items if isinstance(i, dict) and key in i}


def _dupes(items, where, report, key="id"):
    seen = set()
    for i in items:
        k = i.get(key) if isinstance(i, dict) else None
        if k in seen:
            report.error(where, f"duplicate id {k}")
        seen.add(k)


def validate_video(folder, gate=None):
    """Validate one videos/NNN-slug folder. gate (01…10, G1…G4; V1…V3b for 001) makes blocking criteria up to that stage fatal."""
    folder = Path(folder)
    report = Report(folder)
    name = folder.name
    if name != "_template" and not re.fullmatch(r"[0-9]{3}-[a-z0-9]+(-[a-z0-9]+)*", name):
        report.error(report.rel(folder), "folder name must be NNN-slug (formats.md > Naming)")

    # 1. schemas and placement
    for path in sorted(p for p in folder.rglob("*") if p.is_file()):
        rel = path.relative_to(folder)
        if path.name in IGNORED_NAMES or rel.parts[0] == "views" or "calc" in rel.parts[:-1]:
            continue
        if path.suffix in (".json", ".jsonl"):
            dir_kind = schemas.DIR_KINDS.get(rel.parent.as_posix())
            if dir_kind and path.suffix == ".json":
                check_file(path, report, kind=dir_kind)  # e.g. check_reel output (formats.md > shots.json)
                continue
            expected = schemas.VIDEO_LAYOUT.get(path.name)
            if expected is None:
                report.error(report.rel(path), "no schema for this file in a video folder (formats.md > Tree)")
                continue
            if str(rel.parent) != (expected or "."):
                report.error(report.rel(path), f"wrong folder: {path.name} belongs in {expected or 'the video root'}/")
                continue
            doc = check_file(path, report)
            if doc is not None:
                report.docs[path.name] = doc
                vid = doc.get("video") if isinstance(doc, dict) else None
                if vid and name != "_template" and vid != name:
                    report.error(report.rel(path), f"$.video is '{vid}' but the folder is '{name}'")
    # 2. links between files
    _links(folder, report)
    # 3. blocking criteria
    _blocking(folder, report, gate)
    # 4. stage 03 and 05 criteria (non-blocking)
    _plan_criteria(folder, report)
    _script_criteria(report)
    _reel_criteria(report)
    _voice_criteria(report)
    if gate:
        limit = stage_of(gate)
        if not (folder / "01_research" / "facts.json").exists() and name != "_template":
            report.error(report.rel(folder), f"gate {gate}: 01_research/facts.json is missing (R1, K1 cannot pass)")
        if "notes.json" in report.docs:
            held = [n["id"] for n in report.docs["notes.json"] if n["severity"] == "blocking" and n["status"] == "open"]
            if held:
                report.error("notes.json", f"gate {gate}: open blocking notes hold it: {', '.join(held)}")
        for r in report.results:
            if r["blocking"] and r["pass"] is False and r["stage"] <= limit:
                report.error(report.rel(folder), f"blocking criterion {r['id']} fails at gate {gate}: {r.get('note', r['value'])}")
    return report


def _links(folder, report):
    d = report.docs
    rules = script_rules()
    facts = d.get("facts.json")
    fact_ids = (_ids(facts["facts"]) | _ids(facts.get("colour", []))) if facts else None
    if facts:
        w = "01_research/facts.json"
        _dupes(facts["sources"], w, report)
        _dupes(facts["facts"] + facts.get("colour", []), w, report)
        src = _ids(facts["sources"])
        for i, f in enumerate(facts["facts"]):
            if f["source"] not in src:
                report.error(w, f"$.facts[{i}].source: {f['source']} is not in $.sources")
            for inp in (f.get("calc") or {}).get("inputs", []):
                if inp not in fact_ids:
                    report.error(w, f"$.facts[{i}].calc.inputs: {inp} is not a fact")
        for i, c in enumerate(facts.get("colour", [])):
            for s in c["sources"]:
                if s not in src:
                    report.error(w, f"$.colour[{i}].sources: {s} is not in $.sources")
        refs = [("central_question.facts", x) for x in facts["central_question"]["facts"]]
        refs += [(f"timeline[{i}].facts", x) for i, t in enumerate(facts.get("timeline", [])) for x in t["facts"]]
        refs += [(f"money_flows[{i}].amount_fact", m["amount_fact"]) for i, m in enumerate(facts.get("money_flows", []))]
        for where, x in refs:
            if x not in fact_ids:
                report.error(w, f"$.{where}: {x} is not in $.facts or $.colour")

    cast = d.get("cast.json")
    if cast:
        _dupes(cast["characters"], "03_cast/cast.json", report)
    for fname in ("notes.json", "assets.json", "ear_proposals.json"):
        if fname in d:
            _dupes(d[fname], fname, report)

    # plan.md: four mandatory headings; every section line names its relaunch (formats.md)
    plan = folder / "02_story" / "plan.md"
    if plan.exists():
        text = plan.read_text(encoding="utf-8")
        report.checked.append(report.rel(plan))
        for h in PLAN_HEADINGS:
            if not re.search(rf"^{re.escape(h)}\s*$", text, re.M):
                report.error(report.rel(plan), f"missing heading '{h}'")
        m = re.search(r"^## Sections\s*$(.*?)(?=^## |\Z)", text, re.M | re.S)
        if m:
            items = [l for l in m.group(1).splitlines() if l.startswith("- ")]  # indented sub-items are details
            if not items:
                report.error(report.rel(plan), "'## Sections' lists no section ('- Snn · … — relaunch: …')")
            for l in items:
                if "relaunch:" not in l:
                    report.error(report.rel(plan), f"section line without 'relaunch:': {l.strip()}")

    # script.md -> script.json (generated, never edited by hand)
    md, js = folder / "02_story" / "script.md", folder / "02_story" / "script.json"
    script = d.get("script.json")
    if md.exists():
        report.checked.append(report.rel(md))
        version = script["version"] if script else 1
        locked = script["locked"] if script else False
        doc, errs = _convert.convert(md.read_text(encoding="utf-8"), video=folder.name, facts=facts, cast=cast,
                                     version=version, locked=locked)
        report.script_errors = errs
        for e in errs:
            report.error(f"{report.rel(md)}:{e.line}", f"[{e.code}] {e.message}")
        if not errs:
            if not js.exists():
                report.error(report.rel(js), "missing: run 'wd-validate convert' on script.md")
            elif script is not None and doc != script:
                report.error(report.rel(js), "differs from script.md: regenerate it with 'wd-validate convert' (never edit it by hand)")
    elif js.exists():
        report.error(report.rel(js), "script.json without script.md (script.md is the master)")

    line_ids, block_ids, speakers = set(), set(), {"NARRATOR"} | (_ids(cast["characters"]) if cast else set())
    if script:
        for s in script["sections"]:
            for b in s["blocks"]:
                block_ids.add(b["id"])
                line_ids |= _ids(b["lines"])
                for l in b["lines"]:
                    if fact_ids is not None:
                        for f in l["facts"]:
                            if f not in fact_ids:
                                report.error("02_story/script.json", f"{l['id']}: unknown fact {f}")
    if "ear_proposals.json" in d and script:
        for i, p in enumerate(d["ear_proposals.json"]):
            if p["line"] not in line_ids:
                report.error("02_story/ear_proposals.json", f"$[{i}].line: {p['line']} is not a line of script.json")
    if "colour_script.json" in d and script:
        covered = _ids(d["colour_script.json"]["sections"])
        for s in script["sections"]:
            if s["id"] not in covered:
                report.warn("02_story/colour_script.json", f"section {s['id']} has no colour (P5)")

    if "lines.json" in d:
        for i, l in enumerate(d["lines.json"]["lines"]):
            if l["tone"] not in rules["tones"]:
                report.error("04_audio/lines.json", f"$.lines[{i}].tone: unknown tone '{l['tone']}'")
            if script and l["id"] not in line_ids:
                report.error("04_audio/lines.json", f"$.lines[{i}].id: {l['id']} is not in script.json")
    if "blocks.json" in d:
        for i, b in enumerate(d["blocks.json"]["blocks"]):
            if b["end"] <= b["start"]:
                report.error("04_audio/blocks.json", f"$.blocks[{i}]: end must be after start")
            if script and b["id"] not in block_ids:
                report.error("04_audio/blocks.json", f"$.blocks[{i}].id: {b['id']} is not in script.json")
            for j, l in enumerate(b["lines"]):
                if l["end"] <= l["start"] or l["start"] < b["start"] - 1e-6 or l["end"] > b["end"] + 1e-6:
                    report.error("04_audio/blocks.json", f"$.blocks[{i}].lines[{j}]: times must sit inside the block, end after start")
    # stage 06 records: every line and block they name is in script.json
    for fname, folder_, key, known in (("table_read.json", "04_audio", "lines", line_ids), ("table_read.json", "04_audio", "blocks", block_ids),
                                       ("storyreel.json", "05_production", "blocks", block_ids)):
        if fname in d and script:
            for i, x in enumerate(d[fname][key]):
                if x["id"] not in known:
                    report.error(f"{folder_}/{fname}", f"$.{key}[{i}].id: {x['id']} is not in script.json")
    shots = d.get("shots.json")
    if shots:
        assets = _ids(d.get("assets.json", []))
        for i, s in enumerate(shots["shots"]):
            w = f"05_production/shots.json"
            if s["end"] <= s["start"]:
                report.error(w, f"$.shots[{i}]: end must be after start")
            if script and s["block"] not in block_ids:
                report.error(w, f"$.shots[{i}].block: {s['block']} is not in script.json")
            for j, layer in enumerate(s["layers"]):
                if layer["kind"] == "image" and "assets.json" in d and layer["asset"] not in assets:
                    report.error(w, f"$.shots[{i}].layers[{j}].asset: {layer['asset']} is not in assets.json")
                if layer["kind"] == "character" and cast and re.sub(r"[a-z]$", "", layer["id"]) not in speakers:
                    report.error(w, f"$.shots[{i}].layers[{j}].id: {layer['id']} is not in cast.json")
    if "events.json" in d and shots:
        shot_ids = _ids(shots["shots"])
        for i, e in enumerate(d["events.json"]["events"]):
            if "shot" in e and e["shot"] not in shot_ids:
                report.error("06_sound/events.json", f"$.events[{i}].shot: {e['shot']} is not in shots.json")
    if "mix.json" in d and "events.json" in d:
        ev = _ids(d["events.json"]["events"])
        for key in ("sfx", "skipped"):
            for i, x in enumerate(d["mix.json"][key]):
                if x["event"] not in ev:
                    report.error("06_sound/mix.json", f"$.{key}[{i}].event: {x['event']} is not in events.json")
    if "notes.json" in d:
        open_blocking = [n["id"] for n in d["notes.json"] if n["severity"] == "blocking" and n["status"] == "open"]
        if open_blocking:
            report.warn("notes.json", f"open blocking notes hold the next gate: {', '.join(open_blocking)}")


def _blocking(folder, report, gate):
    d, res = report.docs, report.results
    facts = d.get("facts.json")
    fv = f"facts v{facts['version']}" if facts else None
    if (folder / "01_research" / "facts.json").exists():
        # R1: schema (source + locator on every fact, quote on sensitive) and a hashed source copy for sensitive facts
        if facts is None:
            res.append(_result("R1", 0.0, False, note="facts.json fails its schema"))
        else:
            src = {s["id"]: s for s in facts["sources"]}
            bad = [f["id"] for f in facts["facts"] if f["risk"] == "sensitive"
                   and not (src.get(f["source"], {}).get("file") and src.get(f["source"], {}).get("sha256"))]
            n = len(facts["facts"]) or 1
            # R1 includes ex R2 (evaluation v2): each calc script, re-run, prints the stored value (last line of stdout)
            calc = [f for f in facts["facts"] if f.get("calc")]
            failed = []
            for f in calc:
                ok, why = _rerun_calc(folder / "01_research", f)
                if not ok:
                    failed.append(f"{f['id']}: {why}")
            note = ([f"sensitive facts without a hashed source copy: {', '.join(bad)}"] if bad else []) + \
                   ([f"calc does not reproduce: {'; '.join(failed)}"] if failed else []) + \
                   [f"{len(calc)} calc script(s) re-run"]
            res.append(_result("R1", round(1 - len(set(bad) | {x.split(':')[0] for x in failed}) / n, 3), not bad and not failed, fv,
                               note="; ".join(note)))
            # K1: key facts (sensitive + central question) carry a stage-02 verdict
            key = {f["id"] for f in facts["facts"] if f["risk"] == "sensitive"} | set(facts["central_question"]["facts"])
            fact_map = {f["id"]: f for f in facts["facts"]}
            missing = sorted(k for k in key if k in fact_map and fact_map[k].get("counter_check") not in ("confirmed", "corrected", "contested"))
            # K1 includes ex K2 (contradiction search) and ex K3 (independence) from counter_check.md (evaluation v2)
            k_notes, k_ok = ([f"key facts without a verdict: {', '.join(missing)}"] if missing else []), not missing
            cc = folder / "01_research" / "counter_check.md"
            if cc.exists():
                report.checked.append(report.rel(cc))
                parsed = _factcheck.parse(cc.read_text(encoding="utf-8"))
                for n, msg in parsed["errors"]:
                    report.error(f"{report.rel(cc)}:{n}", msg)
                for fid, e in parsed["entries"].items():
                    if fid not in fact_map:
                        report.error(f"{report.rel(cc)}:{e['line']}", f"{fid} is not a fact of facts.json")
                value, bad = _factcheck.k2(facts, parsed)
                if bad:
                    k_ok = False
                    k_notes.append(f"contradiction search (ex K2) {value}: {'; '.join(bad)}")
                reads, note = _factcheck.k3(parsed)
                if reads != 0:
                    k_ok = False
                    k_notes.append(f"independence (ex K3): {note}")
            elif gate is not None and stage_of(gate) >= "02" and key:
                k_ok = False
                k_notes.append("01_research/counter_check.md is missing")
            if key:
                res.append(_result("K1", round(1 - len(missing) / len(key), 3), k_ok, fv, note="; ".join(k_notes) or None))
    cast = d.get("cast.json")
    if cast:
        incomplete = [c["id"] for c in cast["characters"] if not all(k in c for k in ("story", "voice", "look"))]
        # A character that never speaks needs no voice to lock (voice status not_needed, speech none).
        done = lambda c, k: c.get(k, {}).get("status") == "locked" or (
            k == "voice" and c.get(k, {}).get("status") == "not_needed" and c.get("story", {}).get("speech", "free") == "none")
        unlocked = [c["id"] for c in cast["characters"] if not all(done(c, k) for k in ("voice", "look"))]
        at_v1 = gate is not None and stage_of(gate) >= "05"  # G1 (story lock) ends stage 05; V1 (001) mapped to 06
        n = len(cast["characters"]) or 1
        bad = incomplete + (unlocked if at_v1 else [])
        note = []
        if incomplete:
            note.append(f"incomplete: {', '.join(incomplete)}")
        if unlocked:
            note.append(f"not locked yet: {', '.join(unlocked)}")
        # Before casting (stage 03 writes the story drafts only), an incomplete cast is not yet due: recorded, pass null.
        due = (stage_of(gate) >= "04") if gate is not None else (folder / "02_story" / "script.md").exists()
        if not due and incomplete:
            note.append("casting not due yet (stage 04)")
        passed = (not bad) if (due or not bad) else None
        if passed and unlocked and not at_v1:  # L2 F1.4: never a green row before the work is done
            passed = None
            note.append("provisional until G1")
        res.append(_result("CA1", round(1 - len(incomplete) / n, 3), passed,
                           note="; ".join(note) or None))
        # CA5 (card 04, D-48): real people are silent or speak only their own documented, fact-checked words; extras never speak.
        fmap = {f["id"]: f for f in facts["facts"]} if facts else {}
        ca5_bad, ca5_n = [], 0
        for c in cast["characters"]:
            st = c.get("story", {})
            if st.get("real_person") and cast.get("system") == "v3":
                continue  # v3 (D-90): real people may speak invented lines; CA5 applies to v2 casts only
            if st.get("real_person"):
                ca5_n += 1
                why = []
                if st.get("speech") not in ("none", "quotes_only"):
                    why.append("speech must be none or quotes_only")
                if not st.get("identified_by"):
                    why.append("no identified_by")
                for fid in st.get("quote_facts", []):
                    f = fmap.get(fid)
                    if not f or not f.get("quote") or f.get("status") != "verified" \
                            or f.get("counter_check") not in ("confirmed", "corrected"):
                        why.append(f"{fid} is not a verified, fact-checked quote")
                if why:
                    ca5_bad.append(f"{c['id']}: {'; '.join(why)}")
            elif st.get("tier") == "extra":
                ca5_n += 1
                if st.get("speech", "none") != "none" or st.get("lines", 0):
                    ca5_bad.append(f"{c['id']}: an extra never speaks")
        # CA4 (card 04): each key or tertiary character's model sheet has >= 4 poses and >= 3 mouth shapes (auto count from
        # cast.json > look; the sheet file is checked when it exists). Franco's 1-5 score on the base style comes at V1.
        sheeted = [c for c in cast["characters"] if c.get("story", {}).get("tier") in ("key", "tertiary")]
        if sheeted:
            ca4_bad = []
            for c in sheeted:
                lk = c.get("look") or {}
                why = []
                if len(lk.get("poses", [])) < 4:
                    why.append(f"{len(lk.get('poses', []))} poses")
                if len(lk.get("mouths", [])) < 3:
                    why.append(f"{len(lk.get('mouths', []))} mouths")
                if not lk.get("sheet"):
                    why.append("no sheet")
                elif not (folder / lk["sheet"]).exists() and not lk["sheet"].startswith("cast/"):
                    why.append(f"{lk['sheet']} missing")
                if why:
                    ca4_bad.append(f"{c['id']}: {', '.join(why)}")
            for b in ca4_bad:  # ex CA4: a lint warning; Franco judges the sheets at G1 (T5r)
                report.warn("cast.json", f"model sheet: {b}")
        if ca5_n:
            res.append(_result("CA5", round(1 - len(ca5_bad) / ca5_n, 3), not ca5_bad, evidence=ca5_bad or None))
    if (folder / "02_story" / "script.md").exists():
        s1 = [e for e in report.script_errors if e.code == "S1"]
        version = f"script v{d['script.json']['version']}" if "script.json" in d else None
        res.append(_result("S1", len(s1), not s1, version, evidence=[str(e) for e in s1] or None))
    legal = [n["id"] for n in d.get("notes.json", []) if n["author"] == "legal" and n["severity"] == "blocking" and n["status"] == "open"]
    shots = d.get("shots.json")
    if shots:
        fact_ids = _ids(facts["facts"]) if facts else set()
        bad, total = [], 0
        for s in shots["shots"]:
            for layer in s["layers"]:
                if layer["kind"] != "component":
                    continue
                for k, v in (layer.get("props") or {}).items():
                    total += 1
                    if k in ("fact", "facts") or k.endswith("_fact") or k.endswith("_facts"):
                        for f in (v if isinstance(v, list) else [v]):
                            if f not in fact_ids:
                                bad.append(f"{s['id']} {layer['name']}.{k}: {f} is not a fact")
                    elif isinstance(v, (int, float)) and not isinstance(v, bool) and k not in ("fps",):
                        bad.append(f"{s['id']} {layer['name']}.{k}: number {v} hard-coded (use a *_fact prop)")
                    elif isinstance(v, str) and re.search(r"\d", v):
                        bad.append(f"{s['id']} {layer['name']}.{k}: digits in free text '{v}'")
        # 06e/08: the staged scenes draw the figures (counters, bars, curves, documents): a figure key holds a fact id,
        # never a typed number
        FIGURE_KEYS = ("pct", "value", "amount", "number")

        def _items(node, where):
            nonlocal total
            if isinstance(node, dict):
                for k, v in node.items():
                    if k in FIGURE_KEYS:
                        total += 1
                        bad.append(f"{where} {k}: typed figure {v!r} (use a fact id)")
                    elif k in ("fact", "facts") or k.endswith("_fact"):
                        for f in (v if isinstance(v, list) else [v]):
                            total += 1
                            if f not in fact_ids:
                                bad.append(f"{where} {k}: {f} is not a fact")
                    else:
                        _items(v, where)
            elif isinstance(node, list):
                for v in node:
                    _items(v, where)
        for sc in shots.get("scenes", []):
            _items(sc.get("items", []), f"scene {sc['id']}")
        res.append(_result("PI1", round(1 - len(bad) / total, 3) if total else 1.0, not bad, evidence=bad or None))
        # PI2: every move has a why; hold after each impact (counter landing, stamp, bar filled) measured to the cut
        moves = [x for x in shots["shots"]]
        nowhy = [x["id"] for x in moves if not ((x.get("camera") or {}).get("why") or (x.get("frame") or {}).get("why"))]
        scenes = {x["id"]: x for x in shots.get("scenes", [])}
        holds = []
        for x in moves:
            for it in scenes.get(x.get("scene"), {}).get("items", []):
                imps = [it["t1"]] if it.get("kind") == "counter" and "t1" in it else []
                imps += [st["t"] for st in it.get("stamps") or []]
                imps += [b["t"] + 1.0 for b in it.get("bars") or []]
                holds += [(x["id"], round(x["end"] - ti, 2)) for ti in imps if x["start"] <= ti < x["end"]]
        short = [f"{sid} hold {h} s" for sid, h in holds if h < 0.8]
        ok2 = not nowhy and not short
        res.append(_result("PI2", round(1 - len(nowhy) / len(moves), 3) if moves else 1.0, ok2,
                           note=f"{len(moves) - len(nowhy)}/{len(moves)} moves with a why; {len(holds)} impacts, shortest hold "
                                f"{min((h for _, h in holds), default=0)} s (≥ 0.8)", evidence=(nowhy + short) or None))
        # PI3: primary documents shown, highlighted, with their source named
        docs = [x["id"] for x in moves if x.get("source_on_screen")
                and any(l.get("kind") == "document" or l.get("name") == "DocHighlight" for l in x["layers"])]

        # look v2 (002 on): a quoted document drawn as a paper in the shot's scene, with its source named on it
        def _doc_paper(sc):
            for it in sc.get("items", []):
                for p in (it.get("papers") or []) if it.get("kind") == "papers" else []:
                    if p.get("k") == "doc" and p.get("source") and p.get("quote"):
                        return True
            return False
        docs += [x["id"] for x in moves if x["id"] not in docs and _doc_paper(scenes.get(x.get("scene"), {}))]
        res.append(_result("PI3", len(docs), len(docs) >= 3, note=f"{len(docs)} shots: {', '.join(docs)}"))
    mix = d.get("mix.json")
    if mix:
        m, t = mix.get("measured"), mix["target"]
        if m is None:
            res.append(_result("SO1", None, False, note="mix.json has no 'measured' levels yet"))
        else:
            ok = abs(m["lufs_integrated"] - t["lufs_integrated"]) <= 0.5 and m["true_peak_dbtp"] < t["true_peak_max_dbtp"]
            res.append(_result("SO1", m["lufs_integrated"], ok,
                               note=f"{m['lufs_integrated']} LUFS, true peak {m['true_peak_dbtp']} dBTP"))
        lic_path = CHANNEL / "licences.json"
        lic = json.loads(lic_path.read_text(encoding="utf-8")) if lic_path.exists() else {"entries": []}
        known = {e["id"] for e in lic["entries"] if e["status"] in ("ok", "grey_zone_accepted")}
        used = [x["track"] for x in mix["music"]] + [x["sound"] for x in mix["sfx"]]
        missing = sorted({u for u in used if u not in known})
        res.append(_result("SO4", round(1 - len(missing) / len(used), 3) if used else 1.0, not missing,
                           note=f"not in channel/licences.json (or not cleared): {', '.join(missing)}" if missing else None))
    if "clearance.json" in d:  # PU1 includes ex T4r (open blocking legal notes), evaluation v2
        fails = [i["check"] for i in d["clearance.json"]["items"] if i["status"] == "fail"] + [f"legal note {x} open" for x in legal]
        res.append(_result("PU1", len(fails), not fails, note=f"fail: {'; '.join(fails)}" if fails else None))
    elif legal:
        report.warn("notes.json", f"blocking legal notes open (PU1 at G4): {', '.join(legal)}")


def _plan_criteria(folder, report):
    """P1 (with ex P6) P2 P5 P8 (stage card 03). Computed once plan.md exists; never blocking (D-34)."""
    d, res = report.docs, report.results
    path = folder / "02_story" / "plan.md"
    if not path.exists():
        return
    text = path.read_text(encoding="utf-8")
    parsed = _plan.parse(text)
    value, bad = _plan.p1(parsed)
    v6, bad6 = _plan.p6(text, parsed, d.get("facts.json"))  # P1 includes ex P6 (facts in the plan, cut-off D-46)
    res.append(_result("P1", round(min(value, v6), 3), not bad and not bad6, evidence=(bad + bad6) or None,
                       note=f"structure {value}, facts {v6}" + (f", cut-off {parsed['cutoff']}" if parsed["cutoff"] else "")))
    value, bad = _plan.p8(text)
    number = int(folder.name[:3]) if folder.name[:3].isdigit() else 0
    res.append(_result("P8", value, (not bad) if number >= 2 else None, evidence=bad or None,
                       note=None if number >= 2 else "information only; the promise-first rule applies from 002 (D-84 Q1)"))
    hist_path = CHANNEL / "fingerprints.jsonl"
    history = [json.loads(l) for l in hist_path.read_text(encoding="utf-8").splitlines() if l.strip()] if hist_path.exists() else []
    history = [h for h in history if h.get("video") != folder.name]
    value, note = _plan.p2(parsed, history)
    res.append(_result("P2", value, None, note=note))
    if "colour_script.json" in d:
        script_sections = [s["id"] for s in d["script.json"]["sections"]] if "script.json" in d else []
        value, missing = _plan.p5(parsed, d["colour_script.json"], script_sections)
        res.append(_result("P5", value, not missing, note=f"sections without colour: {', '.join(missing)}" if missing else None))


def _script_criteria(report):
    """S2 S3 S4 S5 (stage card 05), from script.json once it exists; never blocking (D-34)."""
    script = report.docs.get("script.json")
    if not script:
        return
    version = f"script v{script['version']}"
    for cid, fn in (("S2", lambda sc: _script.s2(sc, report.docs.get("blocks.json"), report.docs.get("lines.json"))),
                    ("S3", _script.s3), ("S4", _script.s4)):
        value, passed, note = fn(script)
        report.results.append(_result(cid, value, passed, version, note=note if "measured" in note else f"{note}; at {script['stats']['wpm_used']} wpm"))
    value, passed, note, bad = _script.s5(script)
    report.results.append(_result("S5", value, passed, version, note=note, evidence=bad or None))
    if any(b.get("hook") for s in script["sections"] for b in s["blocks"]):
        number = int(report.root.name[:3]) if report.root.name[:3].isdigit() else 0
        value, passed, note = _script.s7(script, report.docs.get("notes.json", []), number)
        report.results.append(_result("S7", value, passed, version, note=note))


def _voice_criteria(report):
    """Voice tool loops and logs (ex VO1 VO2 VO3 VO5, card 07), from lines.json and blocks.json; not criteria (evaluation v2)."""
    d = report.docs
    lines, blocks = d.get("lines.json"), d.get("blocks.json")
    if lines and lines["lines"] and "wer" in lines["lines"][0]:
        ls = lines["lines"]
        mx = lines.get("vo1_max_wer", 0.03)
        over = [l["id"] for l in ls if l.get("wer", 1) > mx]
        version = f"final voice, script v{lines.get('script_version', '?')}"
        report.logs.append(_log("VO1", round(1 - len(over) / len(ls), 3), not over, version,
                                      note=f"{len(ls) - len(over)} of {len(ls)} lines at or under {mx:.0%} WER (Whisper small.en, canonical words)",
                                      evidence=[f"{i}: {next(l.get('heard', 'no voice yet (status pending)') for l in ls if l['id'] == i)!r}" for i in over] or None))
        vs = [l for l in ls if l.get("status") != "pending"]  # a pending line (voice waiting for its sample) has no take yet
        if vs and all("retake" in l for l in vs):
            re_ = [l["id"] for l in vs if l["retake"]]
            share = round(len(re_) / len(vs), 3)
            report.logs.append(_log("VO3", share, share <= 0.10, version,
                                          note=f"{len(re_)} of {len(vs)} lines: the first take (seed {lines.get('first_seed')}) did not pass VO1",
                                          evidence=re_ or None))
        tp = lines.get("throughput")
        if tp:
            h = round(tp["compute_s"] / 3600, 2)
            report.logs.append(_log("VO5", h, h <= 4, version,
                                          note=f"{tp['takes']} takes, {tp['audio_s']} s of audio in {tp['compute_s']} s of compute "
                                               f"({tp['x_real_time']}x real time), {tp['where']}"))
    if blocks:
        lv = [b for b in blocks["blocks"] if b.get("lufs") is not None]
        off = [f"{b['id']}: {b['lufs']}" for b in lv if abs(b["lufs"] + 16) > 1]
        if lv:
            report.logs.append(_log("VO2", round(1 - len(off) / len(lv), 3), not off, f"final voice, script v{blocks.get('script_version', '?')}",
                                          note=f"{len(lv) - len(off)} of {len(lv)} voiced blocks at -16 LUFS ± 1 (ffmpeg ebur128); "
                                               f"{min(b['lufs'] for b in lv)} to {max(b['lufs'] for b in lv)}", evidence=off or None))


def _reel_criteria(report):
    """T2r (stage card 06) and the reel coverage log (ex T1r), from storyreel.json and table_read.json once they exist; never blocking (D-34)."""
    d, script = report.docs, report.docs.get("script.json")
    reel, tr = d.get("storyreel.json"), d.get("table_read.json")
    if reel and script:
        have = {b["id"] for b in reel["blocks"] if b["to_s"] > b["from_s"] and b.get("still")}
        ids = [b["id"] for s in script["sections"] for b in s["blocks"]]
        missing = [i for i in ids if i not in have]
        value = round(1 - len(missing) / len(ids), 3) if ids else 0.0
        report.logs.append(_log("T1r", value, not missing, f"story reel v{reel['version']}",
                                      note=f"{len(ids) - len(missing)} of {len(ids)} blocks of script v{script['version']}"
                                      + ("" if reel["script_version"] == script["version"] else f"; the reel is built on script v{reel['script_version']}"),
                                      evidence=missing or None))
    lo, hi = (float(x) for x in re.findall(r"[0-9]+", registry()["T2r"]["threshold"])[:2])
    if tr:
        t = tr["running_time_s"]
        stale = script and tr["script_version"] != script["version"]
        report.results.append(_result("T2r", t, lo <= t <= hi, f"table read, script v{tr['script_version']}",
                                      note=f"measured on the table read ({tr['date']}, scratch voices, {tr['gap_s']} s between lines, D-40 silences)"
                                      + (f"; script is now v{script['version']}" if stale else "")))
    elif script:
        t = script["stats"]["est_duration_s"]
        report.results.append(_result("T2r", t, lo <= t <= hi, f"script v{script['version']}",
                                      note=f"estimated from script.json at {script['stats']['wpm_used']} wpm (no table read yet)"))


def _rerun_calc(research_dir, fact):
    """Contract (formats.md, facts.json): calc/Fnnn.py prints the value as the last line of stdout."""
    research_dir = Path(research_dir).resolve()
    script = research_dir / fact["calc"]["code"]
    if not script.exists():
        return False, f"{fact['calc']['code']} is missing"
    try:
        out = subprocess.run([sys.executable, "-I", str(script)], cwd=research_dir, capture_output=True, text=True, timeout=60)
    except subprocess.TimeoutExpired:
        return False, "timed out after 60 s"
    if out.returncode != 0:
        return False, f"exit {out.returncode}: {out.stderr.strip().splitlines()[-1:] }"
    try:
        got = float(out.stdout.strip().splitlines()[-1])
    except (ValueError, IndexError):
        return False, "the last line of stdout is not a number"
    stored = fact.get("value")
    if stored is None:
        return False, "the fact has a calc but no value"
    decimals = len(repr(float(stored)).split(".")[1].rstrip("0")) if "." in repr(float(stored)) else 0
    if abs(got - stored) > 0.5 * 10 ** (-decimals) + 1e-12:
        return False, f"computed {got}, stored {stored}"
    return True, ""


# ---------------------------------------------------------------- channel

def validate_channel(root=CHANNEL):
    root = Path(root)
    report = Report(root)
    known = {"narrator.json": "narrator", "licences.json": "licences", "sound_kit.json": "sound_kit", "fingerprints.jsonl": "fingerprint", "errors.jsonl": "errors"}
    for path in sorted(p for p in root.rglob("*") if p.is_file()):
        if path.name in IGNORED_NAMES:
            continue
        if path.suffix in (".json", ".jsonl"):
            if path.name not in known:
                report.error(report.rel(path), "no schema for this file in channel/")
                continue
            doc = check_file(path, report, known[path.name])
            if doc is not None:
                report.docs[path.name] = doc
        elif path.name == "lexicon.tsv":
            _check_lexicon(path, report)
    nar = report.docs.get("narrator.json")
    if nar:
        for tone in nar["tone_clips"]:
            if tone not in script_rules()["tones"]:
                report.error("channel/narrator/narrator.json", f"$.tone_clips.{tone}: not a tone of bible §7")
    lic = report.docs.get("licences.json")
    if lic:
        _dupes(lic["entries"], "channel/licences.json", report)
    return report


def _check_lexicon(path, report):
    where = report.rel(path)
    report.checked.append(where)
    rows = list(csv.reader(path.read_text(encoding="utf-8").splitlines(), delimiter="\t", quoting=csv.QUOTE_NONE))
    if not rows or rows[0] != LEXICON_HEADER:
        report.error(where, f"first line must be the header {'<TAB>'.join(LEXICON_HEADER)}")
        return
    seen = set()
    for n, row in enumerate(rows[1:], start=2):
        if not any(row):
            continue
        if len(row) != 3 or not row[0] or not row[1]:
            report.error(f"{where}:{n}", "expected 3 tab-separated columns: written, spoken, note")
        elif row[0] in seen:
            report.error(f"{where}:{n}", f"duplicate entry '{row[0]}'")
        else:
            seen.add(row[0])


def validate_repo(repo=REPO):
    """CI: every video folder (contracts only, no gate), channel/, and the bible/rules sync."""
    reports = [validate_channel(Path(repo) / "channel")]
    videos = Path(repo) / "videos"
    for folder in sorted(p for p in videos.iterdir() if p.is_dir()) if videos.exists() else []:
        reports.append(validate_video(folder))
    sync = Report(repo)
    for msg in bible_sync_errors():
        sync.error("system", msg)
    reports.append(sync)
    return reports
