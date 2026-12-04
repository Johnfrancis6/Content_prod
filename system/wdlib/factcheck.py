"""Stage 02 fact-check helpers (wd-factcheck): key facts, source re-read, counter_check.md parser.

Standard library only. The fact-checker reads facts.json and the hashed source copies, never dossier.md (K3).
counter_check.md format: formats.md > counter_check.md. K2 and K3 are computed in checks.py from parse().
"""
import re

from . import research as r

VERDICTS = ("confirmed", "corrected", "contested")
RE_ENTRY = re.compile(r"^## (F[0-9]{3})\s*·\s*(\S+)\s*$")
RE_FILES = re.compile(r"^## Files read\s*$")
RE_ITEM = re.compile(r"^- (reread|search|verdict|note):\s*(.*)$")
FORBIDDEN = "dossier.md"


def key_facts(facts):
    """Key facts (stage card 02): every sensitive fact + every fact of the central question, in file order."""
    cq = set(facts["central_question"]["facts"])
    return [f for f in facts["facts"] if f["risk"] == "sensitive" or f["id"] in cq]


def reread(video, fact, context=1):
    """Paragraph(s) of the source copy holding the fact's quote, with neighbours: [(paragraph number, text)]."""
    facts = r.load_facts(video)
    src = next(s for s in facts["sources"] if s["id"] == fact["source"])
    paras = r.paragraphs(r.text_of(r.source_copy(video, src)))
    q = r.norm((fact.get("quote") or "").strip("…. "))[:80]
    out = []
    for i, p in enumerate(paras):
        if q and q in r.norm(p):
            out += [(j + 1, paras[j]) for j in range(max(0, i - context), min(len(paras), i + context + 1))]
    return out


def parse(text):
    """counter_check.md -> {"entries": {Fnnn: {...}}, "files_read": [..] or None, "errors": [(line, msg)]}."""
    entries, files, errors, cur, in_files = {}, None, [], None, False
    for n, line in enumerate(text.splitlines(), start=1):
        s = line.rstrip()
        if s.startswith("## "):
            cur, in_files = None, False
            m = RE_ENTRY.match(s)
            if RE_FILES.match(s):
                files, in_files = [], True
            elif m:
                fid, verdict = m.groups()
                if verdict not in VERDICTS:
                    errors.append((n, f"{fid}: verdict '{verdict}' is not one of {', '.join(VERDICTS)}"))
                if fid in entries:
                    errors.append((n, f"{fid}: second entry"))
                cur = entries[fid] = {"verdict": verdict, "line": n, "reread": [], "search": [], "note": []}
            continue
        if in_files and s.startswith("- "):
            files.append(s[2:].strip())
        elif cur is not None:
            m = RE_ITEM.match(s)
            if m and m.group(1) in ("reread", "search", "note"):
                cur[m.group(1)].append(m.group(2).strip())
    return {"entries": entries, "files_read": files, "errors": errors}


def search_ok(item):
    """A logged contradiction search names what was searched and what was found: 'query → found …'."""
    left, sep, right = item.partition("→")
    return bool(sep and left.strip() and right.strip())


def k2(facts, parsed):
    """(value, failures): share of key facts with a valid verdict, a re-read and a logged contradiction search."""
    keys = key_facts(facts)
    bad = []
    for f in keys:
        e = parsed["entries"].get(f["id"])
        if e is None:
            bad.append(f"{f['id']}: no entry")
        elif e["verdict"] not in VERDICTS:
            bad.append(f"{f['id']}: no valid verdict")
        elif not e["reread"]:
            bad.append(f"{f['id']}: no '- reread:' line")
        elif not any(search_ok(x) for x in e["search"]):
            bad.append(f"{f['id']}: no '- search: query → found' line")
        elif f.get("counter_check") and f["counter_check"] != e["verdict"]:
            bad.append(f"{f['id']}: facts.json says {f['counter_check']}, counter_check.md says {e['verdict']}")
    value = round(1 - len(bad) / len(keys), 3) if keys else 1.0
    return value, bad


def k3(parsed):
    """(reads of dossier.md, note): None when the file-read log is missing."""
    files = parsed["files_read"]
    if files is None:
        return None, "counter_check.md has no '## Files read' section"
    hits = [x for x in files if FORBIDDEN in x]
    return len(hits), (f"dossier read: {'; '.join(hits)}" if hits else None)
