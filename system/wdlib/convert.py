"""script.md (A2, master) -> script.json (generated). Syntax: docs/system/formats.md.

The converter refuses a file that has: an unknown tone; an unknown fact id; a figure without [F…];
a speaker missing from cast.json; a forbidden tag; a real person's line that is not their own documented words
(D-48: speech quotes_only, the line cites a fact of quote_facts whose quote holds the words, in a block with recon: yes);
a line by a real person or an extra who never speaks; a forbidden phrase.
Every refusal is reported with its line number; all errors are collected, not only the first.
"""
import re

from .rules import script_rules

RE_SECTION = re.compile(r"^## (S(\d{2})) · (.+)$")
RE_BLOCK = re.compile(r"^### (B(\d{2})\.(\d{2})) · (.+)$")
RE_META = re.compile(r"^> ([a-z]+)(?: (L\d{2}\.\d{2}\.\d{2}))?: (.*)$")
RE_LINE = re.compile(r"^([A-Z][A-Z0-9_]*) \(([^)]*)\): (.+)$")
RE_REF = re.compile(r"\[([FC]\d{3})\]")
RE_BRACKET = re.compile(r"\[([^\]]*)\]")
RE_KEYWORD = re.compile(r"\{\{(.+?)\}\}")
RE_SENTENCE_END = re.compile(r"(?<=[.!?…])\s+")
RE_COMMENT = re.compile(r"^<!--.*-->$")
META_KEYS = {"where", "who", "intent", "recon", "hook", "show", "sound", "beat", "silence", "timing"}
REQUIRED_META = ("where", "who", "intent", "recon", "hook")


class ScriptError:
    def __init__(self, line, code, message):
        self.line, self.code, self.message = line, code, message

    def __str__(self):
        return f"script.md:{self.line}: [{self.code}] {self.message}"


def _clean(text):
    text = RE_REF.sub("", text)
    text = RE_KEYWORD.sub(r"\1", text)
    text = re.sub(r"\s+([,.;:!?…])", r"\1", text)
    return re.sub(r"\s{2,}", " ", text).strip()


RE_IDEA = re.compile(r"\(L\d{2,3}\)")  # v3 playful-idea tag in show/sound lines, e.g. (L07): not a figure


def _figure_sentences_without_ref(text, number_words):
    """S1 rule (starting point): every sentence holding a figure (a digit or a number word) cites [F…] or [C…]."""
    rx_words = re.compile(r"\b(" + "|".join(re.escape(w) for w in number_words) + r")\b", re.I)
    bad = []
    for sentence in RE_SENTENCE_END.split(text):
        bare = RE_IDEA.sub("", RE_REF.sub("", sentence))
        if (re.search(r"\d", bare) or rx_words.search(bare) or "%" in bare) and not RE_REF.search(sentence):
            bad.append(sentence.strip())
    return bad


def _norm_words(text):
    text = text.replace("\u2019", "'").replace("\u2018", "'").replace("\u201c", '"').replace("\u201d", '"')
    return [w.strip("'") for w in re.findall(r"[a-z0-9']+", text.lower()) if w.strip("'")]


def _is_own_words(line, quote):
    """D-48: the line is the quote, or pieces of it in order (cut at '…' or '...'), with nothing added."""
    q = " " + " ".join(_norm_words(quote)) + " "
    pos = 0
    pieces = [p for p in re.split(r"…|\.\.\.", line) if _norm_words(p)]
    if not pieces:
        return False
    for piece in pieces:
        w = " " + " ".join(_norm_words(piece)) + " "
        i = q.find(w, pos)
        if i < 0:
            return False
        pos = i + len(w) - 1
    return True


def convert(md_text, *, video, facts=None, cast=None, version=1, locked=False):
    """Return (script_json_dict_or_None, [ScriptError]). The dict is None when there are errors."""
    rules = script_rules()
    tones, flags = set(rules["tones"]), set(rules["line_flags"])
    phrases = [p.lower() for p in rules["forbidden_phrases"]]
    errors = []

    def err(n, code, msg):
        errors.append(ScriptError(n, code, msg))

    known_refs = None
    if facts is not None:
        known_refs = {f["id"] for f in facts.get("facts", [])} | {c["id"] for c in facts.get("colour", [])}
    else:
        err(0, "S1", "facts.json is missing: fact ids cannot be checked")
    speakers = {"NARRATOR": False}
    speech_rule = {}
    for ch in (cast or {}).get("characters", []):
        st = ch.get("story", {})
        speakers[ch["id"]] = bool(st.get("real_person", False))
        if st.get("real_person"):
            if st.get("speech") == "free" and (cast or {}).get("system") == "v3":
                continue  # v3 (D-90, D-91, overview rule 3): real people may speak invented lines freely
            speech_rule[ch["id"]] = (st.get("speech", "none"), set(st.get("quote_facts", [])))
        elif st.get("tier") == "extra" or st.get("speech") == "none":
            speech_rule[ch["id"]] = ("none", set())
    fact_quotes = {f["id"]: f.get("quote") or "" for f in (facts or {}).get("facts", [])}
    if cast is None:
        err(0, "CAST", "cast.json is missing: only NARRATOR can speak")

    def check_refs(n, text):
        for tag in RE_BRACKET.findall(text):
            if not re.fullmatch(r"[FC]\d{3}", tag):
                err(n, "TAG", f"forbidden tag [{tag}] (only [Fnnn] and [Cnnn] are allowed)")
            elif known_refs is not None and tag not in known_refs:
                err(n, "S1", f"unknown fact id [{tag}] (not in facts.json)")
        for sentence in _figure_sentences_without_ref(text, rules["number_words"]):
            err(n, "S1", f"figure without [F…]: \"{sentence}\"")
        return sorted(set(RE_REF.findall(text)), key=lambda r: text.index(r))

    sections, section, block, seen_ids = [], None, None, set()
    block_start = {}

    def close_block():
        if block is None:
            return
        n = block_start[block["id"]]
        for key in REQUIRED_META:
            if key not in block:
                err(n, "SYNTAX", f"block {block['id']} has no '> {key}:' line")
        if not block["lines"] and "silence_s" not in block:
            err(n, "SYNTAX", f"block {block['id']} has no spoken line (a silent block needs '> silence: N', D-40)")
        line_ids = {l["id"] for l in block["lines"]}
        for beat in block.get("beats", []):
            if beat["line"] not in line_ids:
                err(n, "SYNTAX", f"beat {beat['line']} points to no line of block {block['id']}")
        for lid, t in block.pop("_timing", {}).items():
            if lid not in line_ids:
                err(n, "SYNTAX", f"timing {lid} points to no line of block {block['id']}")
            for l in block["lines"]:
                if l["id"] == lid:
                    l.update(t)
        who = set(block.get("who", []))
        for l in block["lines"]:
            if who and l["speaker"] not in who:
                err(n, "WHO", f"{l['id']}: speaker {l['speaker']} is not listed in '> who:' of {block['id']}")

    for n, raw in enumerate(md_text.splitlines(), start=1):
        line = raw.rstrip()
        if not line.strip() or RE_COMMENT.match(line.strip()):
            continue
        m = RE_SECTION.match(line)
        if m:
            close_block()
            block = None
            sid = m.group(1)
            if sid in seen_ids:
                err(n, "SYNTAX", f"duplicate section id {sid}")
            seen_ids.add(sid)
            section = {"id": sid, "title": m.group(3).strip(), "blocks": [], "_num": m.group(2)}
            sections.append(section)
            continue
        m = RE_BLOCK.match(line)
        if m:
            close_block()
            bid = m.group(1)
            if section is None:
                err(n, "SYNTAX", f"block {bid} comes before any '## Snn · title' section")
                block = None
                continue
            if m.group(2) != section["_num"]:
                err(n, "SYNTAX", f"block {bid} is inside section {section['id']} (its number must start with B{section['_num']})")
            if bid in seen_ids:
                err(n, "SYNTAX", f"duplicate block id {bid}")
            seen_ids.add(bid)
            block = {"id": bid, "context": m.group(4).strip(), "lines": []}
            block_start[bid] = n
            section["blocks"].append(block)
            continue
        if block is None:
            if line.startswith("# ") and not sections:
                continue  # an optional document title before the first section
            err(n, "SYNTAX", "text outside a block (expected '## Snn · title' or '### Bnn.nn · context')")
            continue
        m = RE_META.match(line)
        if m:
            key, lid, value = m.group(1), m.group(2), m.group(3).strip()
            if key not in META_KEYS:
                err(n, "SYNTAX", f"unknown block field '> {key}:' (allowed: {', '.join(sorted(META_KEYS))})")
            elif key == "beat":
                if not lid:
                    err(n, "SYNTAX", "'> beat' needs a line id: '> beat Lnn.nn.nn: action'")
                else:
                    block.setdefault("beats", []).append({"line": lid, "action": value})
            elif key == "timing":  # '> timing Lnn.nn.nn: breaks 0.5 0.4; pause 0.6; rate 0.95' (final_voice.py: silences and tempo of the line)
                try:
                    t = {}
                    for part in value.split(";"):
                        name, *nums = part.split()
                        if name == "breaks":
                            t["breaks"] = [None if x == "-" else float(x) for x in nums]
                        else:
                            t[{"pause": "pause_s", "rate": "rate"}[name]] = float(nums[0])
                    assert lid
                    block.setdefault("_timing", {})[lid] = t
                except (KeyError, ValueError, IndexError, AssertionError):
                    err(n, "SYNTAX", "'> timing Lnn.nn.nn: breaks 0.5 0.4; pause 0.6; rate 0.95' expected")
            elif lid:
                err(n, "SYNTAX", f"'> {key}' takes no line id")
            elif key in ("recon", "hook"):
                if value not in ("yes", "no"):
                    err(n, "SYNTAX", f"'> {key}:' must be yes or no, not '{value}'")
                block[key] = value == "yes"
            elif key == "who":
                who = [w.strip() for w in value.split(",") if w.strip()]
                for w in who:
                    if w not in speakers:
                        err(n, "SPEAKER", f"'{w}' in '> who:' is not in cast.json")
                block["who"] = who
            elif key == "show":
                refs = check_refs(n, value)
                block.setdefault("show", []).append({"text": _clean(value), "facts": refs})
            elif key == "silence":
                try:
                    block["silence_s"] = float(value)
                    assert block["silence_s"] > 0
                except (ValueError, AssertionError):
                    err(n, "SYNTAX", f"'> silence:' takes a positive number of seconds, not '{value}'")
            elif key == "sound":
                block.setdefault("sound", []).append(value)
            else:
                block[key] = value
            continue
        m = RE_LINE.match(line)
        if m:
            speaker, tags, text = m.group(1), [t.strip() for t in m.group(2).split(",")], m.group(3).strip()
            tone, extra = tags[0], tags[1:]
            if tone not in tones:
                err(n, "TONE", f"unknown tone '{tone}' (allowed by the bible: {', '.join(rules['tones'])})")
            for x in extra:
                if x not in flags:
                    err(n, "TONE", f"unknown line flag '{x}' (allowed: {', '.join(rules['line_flags'])})")
            if speaker not in speakers:
                err(n, "SPEAKER", f"speaker {speaker} is not in cast.json")
            elif speaker in speech_rule:
                mode, allowed = speech_rule[speaker]
                kind = "a real person" if speakers[speaker] else "an extra or silent character"
                if mode != "quotes_only":
                    err(n, "REAL_PERSON", f"{speaker} is {kind} who never speaks (speech: none); a real person speaks only their own documented words (D-48)")
                else:
                    cited = [r for r in RE_REF.findall(text) if r in allowed]
                    if not block.get("recon"):
                        err(n, "REAL_PERSON", f"{speaker} is a real person: the block must be flagged '> recon: yes' (Reconstruction — from <source>, D-48)")
                    if not cited:
                        err(n, "REAL_PERSON", f"{speaker} is a real person: the line must cite a fact of quote_facts ({', '.join(sorted(allowed)) or 'none'})")
                    elif not any(_is_own_words(_clean(text), fact_quotes.get(r, "")) for r in cited):
                        err(n, "REAL_PERSON", f"{speaker} is a real person: the line is not their own documented words (not found in the quote of {', '.join(cited)})")
            low = text.lower()
            for p in phrases:
                if p in low:
                    err(n, "PHRASE", f"forbidden phrase \"{p}\" (bible §3)")
            refs = check_refs(n, text)
            clean = _clean(text)
            num = len(block["lines"]) + 1
            lid = f"L{block['id'][1:]}.{num:02d}"
            block["lines"].append({
                "id": lid, "speaker": speaker, "tone": tone, "thought": "thought" in extra, "relaunch": "relaunch" in extra,
                "text": clean, "facts": refs, "keywords": RE_KEYWORD.findall(text), "words": len(clean.split())})
            continue
        err(n, "SYNTAX", "unrecognised line (expected '> field: value' or 'SPEAKER (tone): text')")
    close_block()

    if not sections:
        err(0, "SYNTAX", "no section found")
    if errors:
        return None, errors
    order = ["id", "context", "where", "who", "intent", "recon", "hook", "silence_s", "show", "sound", "beats", "lines"]
    for s in sections:
        s.pop("_num", None)
        s["blocks"] = [{k: b[k] for k in order if k in b} for b in s["blocks"]]
    words = sum(l["words"] for s in sections for b in s["blocks"] for l in b["lines"])
    dialogue = sum(l["words"] for s in sections for b in s["blocks"] for l in b["lines"] if l["speaker"] != "NARRATOR")
    wpm = rules["wpm"]
    silence = sum(b.get("silence_s", 0) for s in sections for b in s["blocks"])
    doc = {"video": video, "version": version, "locked": locked, "sections": sections,
           "stats": {"words": words, "dialogue_share": round(dialogue / words, 3) if words else 0.0,
                     "est_duration_s": round(words / wpm * 60 + silence, 3), "wpm_used": wpm}}
    return doc, []
