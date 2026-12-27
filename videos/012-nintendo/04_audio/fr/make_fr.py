#!/usr/bin/env python3
"""French takes of 012: the tool of 009 (same method and voices) read on this video's text, with its own words to say and explain lines.

    python3 make_fr.py REF_DIR OUT_ROOT --seed 1235 [--lines L01.01.01,...]"""
import importlib.util
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location("make_fr009", HERE.parents[2] / "009-jet-engines/04_audio/fr/make_fr.py")
v = importlib.util.module_from_spec(spec)
spec.loader.exec_module(v)
EXPLAIN = set("L03.02.02 L03.02.03 L05.01.02 L05.02.04 L09.01.01".split())
SAY = [(r"\b2\.(?=\s|$)", "deux."), (r"\bPlayStation 2\b", "PlayStation deux"), (r"\bPlayStation 3\b", "PlayStation trois"), (r"\bPlayStation 5\b", "PlayStation cinq"), (r"\bSwitch 2\b", "Switch deux"), (r"\bWii U\b", "Oui you"), (r"\bWii\b", "Oui"),
       (r"\b1993\b", "mille neuf cent quatre-vingt-treize"), (r"\b2002\b", "deux mille deux"), (r"\b2005\b", "deux mille cinq"), (r"\b2011\b", "deux mille onze"), (r"\b2012\b", "deux mille douze"), (r"\b2013\b", "deux mille treize"), (r"\b2014\b", "deux mille quatorze"), (r"\b2015\b", "deux mille quinze"),
       (r"\bLe 11 juillet", "Le onze juillet"), (r"\bIwata\b", "Iouata"), (r"\bGameCube\b", "Guème Kioube"), (r"[«»]", ""), (r"\s+([.,])", r"\1")]


def script():
    rows = re.findall(r"^- `(L[\d.]+)` \(([^)]*)\) (.+)$", (HERE.parents[1] / "02_story/script_fr_voice.md").read_text(encoding="utf-8"), re.M)
    out = []
    for lid, tag, text in rows:
        tone = v.TONE[tag.split(" · ")[0].strip()]
        said = text
        for a, b in SAY:
            said = re.sub(a, b, said)
        out.append({"id": lid, "tone": tone, "ref": "NARRATOR_FR_" + ("explain" if lid in EXPLAIN else tone), "up": "aiguë" in tag, "text": text, "said": re.sub(r"\.\.(?!\.)", ".", re.sub(r"\s+", " ", said)).strip()})
    return out


def wer(text, heard):
    """Names as Whisper writes them, before the letters are compared."""
    for a, b in [(r"\b(iouata|ivata|i wata|yuata|hiwata)\b", "Iwata"), (r"\b(oui you|wii you|we you|wiiu|oui u)\b", "Wii U"), (r"\b(guème kioube|game cube|gamecube)\b", "GameCube")]:
        heard = re.sub(a, b, heard, flags=re.I)
    return wer009(text, heard)


wer009, v.wer, v.script = v.wer, wer, script
if __name__ == "__main__":
    v.main()
