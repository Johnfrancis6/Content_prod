"""Script rules (tones, forbidden phrases) and their sync with the bible."""
import json
import re
from functools import lru_cache

from .paths import BIBLE_EN, BIBLE_COPY, CONFIG


@lru_cache(maxsize=None)
def script_rules():
    return json.loads((CONFIG / "script_rules.json").read_text(encoding="utf-8"))


def bible_sync_errors():
    """The rules file mirrors the bible; the system copy of the bible equals docs/system/bible.en.md."""
    errors = []
    bible = BIBLE_EN.read_text(encoding="utf-8")
    rules = script_rules()
    m = re.search(r"Tones: `([^`]+)`", bible)
    tones = [t.strip() for t in m.group(1).split(",")] if m else None
    if tones != rules["tones"]:
        errors.append(f"config/script_rules.json tones {rules['tones']} differ from bible §7 {tones}")
    m = re.search(r"Forbidden phrases\*\* \(the converter rejects them\): (.+)", bible)
    phrases = re.findall(r'"([^"]+)"', m.group(1)) if m else None
    if phrases != rules["forbidden_phrases"]:
        errors.append(f"config/script_rules.json forbidden_phrases differ from bible §3 {phrases}")
    if not BIBLE_COPY.exists() or BIBLE_COPY.read_text(encoding="utf-8") != bible:
        errors.append("system/bible.en.md is not an exact copy of docs/system/bible.en.md (copy it again)")
    return errors
