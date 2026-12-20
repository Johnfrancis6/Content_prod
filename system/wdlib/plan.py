"""Stage 03 helpers (wd-script plan part, wd-production art-direction part): plan.md parser and the P criteria.

Standard library only. Contract: formats.md > plan.md. The criteria (stage card 03, Evaluation):
- P1 structure: the 4 headings; every section line names its relaunch and its estimated time; times run from 0:00
  without gaps; no section longer than MAX_GAP_S (a relaunch at least every 90 s, bible §4); total 10–17 min (D-88).
- P2 variety: fingerprint fields of the plan that differ from each of the last 4 videos (information only, D-13).
- P4 Braintrust round 1: notes of stage braintrust_1 written as problem → effect → suspected cause.
- P5 colour script: every section of the plan has a colour entry (mood, key, accent, light: the schema checks fields).
- P6 facts: every plan line with a digit cites a fact id; every cited fact exists and is dated on or before the cut-off.
  Lines of the `### Dialogue budget` subsection are counts about the plan itself, not figures: P6 skips them.
- P7 dialogue budget (D-19, D-49): planned dialogue words ÷ spoken words, from the `### Dialogue budget` subsection
  (`- Spoken words: N` and a table `| Snn | who | lines | words |`, words may be a sum `47 + 6 + 14`); 10–25 %.
"""
import re

HEADINGS = ["## Promise", "## Shape", "## Sections", "## Art direction"]
FINGERPRINT_FIELDS = ["hook", "device", "pov", "ending", "palette", "music_main", "thumbnail_pattern", "title_form"]
MAX_GAP_S = 90          # bible §4: one relaunch every 60–90 s; a shorter gap (hook, ending) is allowed
RUNTIME_S = (600, 1020)  # bible §1: 10–17 min (D-88)
RE_SECTION = re.compile(r"^- (S[0-9]{2})\s*·\s*(.+?)\s*(?:\[(\d+):(\d{2})\s*[–-]\s*(\d+):(\d{2})\])?\s*—\s*relaunch:\s*(.*)$")
RE_FACT = re.compile(r"\bF[0-9]{3}\b")
RE_CUTOFF = re.compile(r"^- [Cc]ut-off:\s*([0-9]{4}(?:-[0-9]{2}(?:-[0-9]{2})?)?)")
RE_FP = re.compile(r"^- (" + "|".join(FINGERPRINT_FIELDS) + r"):\s*(.+)$")
# Tokens with digits that are ids or layout, not figures (removed before looking for figures).
RE_NOT_FIGURE = re.compile(
    r"\[\d+:\d{2}\s*[–-]\s*\d+:\d{2}\]"          # section times
    r"|\b(?:S|B|L|SH|CH|SRC|C|F|N|E|A|M)[0-9]{2,4}(?:\.[0-9]{2})*\b"  # ids
    r"|\bV[1-3][ab]?\b|\bG[1-4]\b|\bU[1-7]b?\b|\bA[1-5]\b|\bQ[0-9]{1,2}\b|\b00[0-9]\b|\bD-[0-9]{2,3}\b|\b(?:P|R|K|S|T|PI|PU|SO|VO|CA)[0-9]r?\b|\bJ-[A-Z]\b"  # decisions, criteria, rubrics
    r"|#[0-9a-fA-F]{6}\b"                          # colours
    r"|§\s*[0-9]+"                                 # bible sections
    r"|\b(?:1080p|16:9)\b|\b[0-9]+\s?px\b|\bv[0-9]+\b"          # layout, versions
    r"|\b(?:[Ss]tage|[Gg]ate)s?\s+[0-9]{2}\b|\b[0-9]{2}_[a-z]+")    # pipeline stages, folders


DIALOGUE_RANGE = (0.10, 0.25)  # D-19
RE_BUDGET = re.compile(r"^###\s+Dialogue budget\s*$(.*?)(?=^#{1,3} |\Z)", re.M | re.S)
RE_SPOKEN = re.compile(r"^- Spoken words:\s*([0-9]+)", re.M)
RE_BUDGET_ROW = re.compile(r"^\|\s*(S[0-9]{2})\s*\|[^|]*\|\s*([0-9]+)\s*\|\s*([0-9+\s]+?)\s*\|\s*$", re.M)


def _section_text(text, heading):
    m = re.search(rf"^{re.escape(heading)}\s*$(.*?)(?=^## |\Z)", text, re.M | re.S)
    return m.group(1) if m else None


def parse(text):
    """plan.md -> {"headings": [...present], "sections": [...], "bad_lines": [...], "cutoff": str|None,
    "fingerprint": {field: value}}."""
    out = {"headings": [h for h in HEADINGS if re.search(rf"^{re.escape(h)}\s*$", text, re.M)],
           "sections": [], "bad_lines": [], "cutoff": None, "fingerprint": {}}
    body = _section_text(text, "## Sections") or ""
    for line in body.splitlines():
        if not line.startswith("- "):      # indented sub-items (beats, facts, picture) belong to the section above
            continue
        s = line.strip()
        m = RE_SECTION.match(s)
        if not m:
            out["bad_lines"].append(s)
            continue
        sid, title, m1, s1, m2, s2, relaunch = m.groups()
        start = int(m1) * 60 + int(s1) if m1 else None
        end = int(m2) * 60 + int(s2) if m2 else None
        out["sections"].append({"id": sid, "title": title, "start": start, "end": end, "relaunch": relaunch.strip()})
    for line in text.splitlines():
        s = line.strip()
        m = RE_CUTOFF.match(s)
        if m and out["cutoff"] is None:
            out["cutoff"] = m.group(1)
        m = RE_FP.match(s)
        if m:
            out["fingerprint"][m.group(1)] = m.group(2).strip()
    return out


def p1(parsed):
    """(value, failures). One item per heading, per section line, plus contiguity and total runtime."""
    bad, items = [], 0
    for h in HEADINGS:
        items += 1
        if h not in parsed["headings"]:
            bad.append(f"missing heading '{h}'")
    for l in parsed["bad_lines"]:
        items += 1
        bad.append(f"not a section line ('- Snn · title [m:ss–m:ss] — relaunch: …'): {l[:60]}")
    prev_end = 0
    for s in parsed["sections"]:
        items += 1
        if not s["relaunch"]:
            bad.append(f"{s['id']}: no relaunch")
        elif s["start"] is None:
            bad.append(f"{s['id']}: no estimated time [m:ss–m:ss]")
        elif s["end"] <= s["start"]:
            bad.append(f"{s['id']}: end before start")
        elif s["start"] != prev_end:
            bad.append(f"{s['id']}: starts at {s['start']} s, previous section ends at {prev_end} s")
        elif s["end"] - s["start"] > MAX_GAP_S:
            bad.append(f"{s['id']}: {s['end'] - s['start']} s without a relaunch (> {MAX_GAP_S} s)")
        if s["end"] is not None:
            prev_end = s["end"]
    items += 1
    if not parsed["sections"]:
        bad.append("no section")
    elif not (RUNTIME_S[0] <= prev_end <= RUNTIME_S[1]):
        bad.append(f"planned runtime {prev_end} s, outside {RUNTIME_S[0]}–{RUNTIME_S[1]} s")
    return round(1 - len(bad) / items, 3), bad


def p2(parsed, history):
    """(value, note): smallest number of fingerprint fields that differ from each of the last 4 videos; None if no history."""
    fp = parsed["fingerprint"]
    missing = [f for f in FINGERPRINT_FIELDS if f not in fp]
    last = [h for h in history if isinstance(h, dict)][-4:]
    if not last:
        return None, "no earlier video in channel/fingerprints.jsonl" + (f"; plan lacks {', '.join(missing)}" if missing else "")
    norm = lambda v: re.sub(r"\s+", " ", str(v).strip().lower())
    diffs = [sum(1 for f in FINGERPRINT_FIELDS if f in fp and norm(fp[f]) != norm(h.get(f, ""))) for h in last]
    return min(diffs), f"differences vs last {len(last)}: {diffs}" + (f"; plan lacks {', '.join(missing)}" if missing else "")


def p4(notes):
    """(value, passed, note) for the Braintrust round-1 notes."""
    bt = [n for n in notes if n.get("stage") == "braintrust_1"]
    if not bt:
        return 0.0, False, "no note with stage braintrust_1"
    formed = [n for n in bt if all((n.get(k) or "").strip() for k in ("problem", "effect", "suspected_cause"))]
    open_ = [n["id"] for n in bt if n["status"] == "open"]
    value = round(len(formed) / len(bt), 3)
    note = f"{len(bt)} notes, {len(formed)} as problem → effect → cause"
    if open_:
        note += f"; open: {', '.join(open_)}"
    return value, len(bt) >= 3 and value == 1.0, note


def p5(parsed, colour, script_sections=()):
    """(value, missing): share of the plan's (or script's) sections that have a colour-script entry."""
    wanted = [s["id"] for s in parsed["sections"]] or list(script_sections)
    have = {c["id"] for c in colour["sections"]}
    missing = [s for s in wanted if s not in have]
    return (round(1 - len(missing) / len(wanted), 3) if wanted else 0.0), missing


def _as_of_ok(as_of, cutoff):
    """Partial ISO dates compare on their common prefix: '2026' is not after '2026-07-26'."""
    n = min(len(as_of), len(cutoff))
    return as_of[:n] <= cutoff[:n]


def dialogue_budget(text):
    """{"spoken": int|None, "rows": [(section, lines, words)], "words": int} from `### Dialogue budget`; None if absent."""
    m = RE_BUDGET.search(text)
    if not m:
        return None
    body = m.group(1)
    sp = RE_SPOKEN.search(body)
    rows = [(s, int(n), sum(int(w) for w in ws.split("+") if w.strip())) for s, n, ws in RE_BUDGET_ROW.findall(body)]
    return {"spoken": int(sp.group(1)) if sp else None, "rows": rows, "words": sum(r[2] for r in rows)}


def p7(text):
    """(value, passed, note): planned dialogue share; value None when the plan has no budget (recorded, not failed)."""
    b = dialogue_budget(text)
    if b is None:
        return None, None, "no '### Dialogue budget' subsection"
    if not b["spoken"] or not b["rows"]:
        return None, False, "dialogue budget needs '- Spoken words: N' and at least one '| Snn | who | lines | words |' row"
    share = round(b["words"] / b["spoken"], 3)
    lines = sum(r[1] for r in b["rows"])
    note = f"{b['words']} dialogue words of {b['spoken']} spoken, {lines} lines in {len(b['rows'])} sections (estimate; S-stage measures)"
    return share, DIALOGUE_RANGE[0] <= share <= DIALOGUE_RANGE[1], note


def p6(text, parsed, facts):
    """(value, failures): figure lines citing facts; unknown facts; facts dated after the cut-off."""
    fact_map = {f["id"]: f for f in facts["facts"]} if facts else {}
    fact_map.update({c["id"]: c for c in (facts or {}).get("colour", [])})
    bad, lines = [], 0
    cutoff = parsed["cutoff"]
    if cutoff is None:
        bad.append("no '- Cut-off: YYYY-MM-DD' line (D-46: the video states where the story stops)")
    m = RE_BUDGET.search(text)
    skip = range(text[:m.start(1)].count("\n") + 1, text[:m.end(1)].count("\n") + 2) if m else range(0)
    for n, line in enumerate(text.splitlines(), start=1):
        s = line.strip()
        if not s or s.startswith("#") or RE_CUTOFF.match(s) or n in skip:
            continue
        refs = RE_FACT.findall(s)
        for f in refs:
            if f not in fact_map:
                bad.append(f"line {n}: {f} is not in facts.json")
            elif cutoff and fact_map[f].get("as_of") and not _as_of_ok(fact_map[f]["as_of"], cutoff):
                bad.append(f"line {n}: {f} is dated {fact_map[f]['as_of']}, after the cut-off {cutoff}")
        if re.search(r"\d", RE_NOT_FIGURE.sub("", s)):
            lines += 1
            if not refs:
                bad.append(f"line {n}: figure without a fact id: {s[:70]}")
    total = lines + 1
    return round(max(0.0, 1 - len(bad) / total), 3), bad


PROMISE_LINES = ["Title idea", "Thumbnail idea", "First 5 s"]
PROMISE_MAX_WORDS = 30


def p8(text):
    """P8 promise first (card 03, D-84 Q1): the Promise section opens with one promise sentence (≤ 30 words, alone on
    its line, not a list item), then `- Title idea:`, `- Thumbnail idea:` and `- First 5 s:` lines. (value, failures)."""
    body = _section_text(text, "## Promise")
    if body is None:
        return 0.0, ["no '## Promise' heading"]
    lines = [l.strip() for l in body.splitlines() if l.strip()]
    bad, items = [], 1 + len(PROMISE_LINES)
    first = lines[0] if lines else ""
    if not first or first.startswith(("- ", "* ", "#")):
        bad.append("the Promise section does not open with the promise sentence (a plain line before the list)")
    elif len(first.split()) > PROMISE_MAX_WORDS:
        bad.append(f"promise sentence has {len(first.split())} words (> {PROMISE_MAX_WORDS})")
    labels = [re.sub(r"[*_]", "", l[2:]).split(":")[0].strip().lower() for l in lines[1:] if l.startswith("- ")]
    for name in PROMISE_LINES:
        if name.lower() not in labels:
            bad.append(f"no '- {name}:' line after the promise sentence")
    return round(1 - len(bad) / items, 3), bad
