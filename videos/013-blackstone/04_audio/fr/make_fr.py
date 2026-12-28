#!/usr/bin/env python3
"""French takes of 013: the tool of 009 (same method and voices) read on this video's text, with its own words to say and explain lines.

    python3 make_fr.py REF_DIR OUT_ROOT --seed 1235 [--lines L01.01.01,...]"""
import importlib.util
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location("make_fr009", HERE.parents[2] / "009-jet-engines/04_audio/fr/make_fr.py")
v = importlib.util.module_from_spec(spec)
exec(compile((HERE.parents[2] / "009-jet-engines/04_audio/fr/make_fr.py").read_text().replace("Rolls-Royce, Lockheed, Pratt et Whitney, CFM, GE, Safran, Airbus A320, C919, Trent, Viper, Power by the Hour.", "Blackstone, BlackRock, Schwarzman, Larry Fink, Penny, Rosa, Hilton."), spec.origin, "exec"), v.__dict__)
EXPLAIN = set("L03.01.03 L04.01.01 L04.02.02 L04.02.04 L05.01.01".split())
SAY = [(r"\b1985\b", "mille neuf cent quatre-vingt-cinq"), (r"\b1987\b", "mille neuf cent quatre-vingt-sept"), (r"\b1988\b", "mille neuf cent quatre-vingt-huit"), (r"\b1994\b", "mille neuf cent quatre-vingt-quatorze"), (r"\b2007\b", "deux mille sept"),
       (r"\b2012\b", "deux mille douze"), (r"\b2018\b", "deux mille dix-huit"), (r"\b2019\b", "deux mille dix-neuf"), (r"\b2023\b", "deux mille vingt-trois"), (r"\b2024\b", "deux mille vingt-quatre"),
       (r"\bBlackRock\b", "Blackroc"), (r"\bBlackstone\b", "Blackstône"), (r"\bBlackPebble\b", "Blackpèbeul"), (r"\bSchwarzman\b", "Chwartsmane"), (r"\bSchwarz\b", "Chwarts"), (r"\bFink\b", "Finnk"), (r"\bPete Peterson\b", "Pite Pitersonne"), (r"\bPeter\b", "Piteur"),
       (r"\bPNC\b", "P.N.C."), (r"\bPrudential\b", "Prudennchol"), (r"\bPark Avenue\b", "Parc Avenue"), (r"\bbarbecue\b", "barbecue"), (r"[«»]", ""), (r"\s+([.,])", r"\1")]


def script():
    rows = re.findall(r"^- `(L[\d.]+)` \(([^)]*)\) (.+)$", (HERE.parents[1] / "02_story/script_fr_voice.md").read_text(encoding="utf-8"), re.M)
    out = []
    for lid, tag, text in rows:
        tone = v.TONE[tag.split(" · ")[0].strip()]
        said = text
        for a, b in SAY:
            said = re.sub(a, b, said)
        out.append({"id": lid, "tone": tone, "ref": "FEMALE_FR_" + tone if "féminine" in tag else "NARRATOR_FR_" + ("explain" if lid in EXPLAIN else tone), "up": "aiguë" in tag or "étudiant" in tag, "text": text, "said": re.sub(r"\.\.(?!\.)", ".", re.sub(r"\s+", " ", said)).strip()})
    return out


def wer(text, heard):
    """Names as Whisper writes them, before the letters are compared."""
    for a, b in [(r"\bblack ?(roc|rock|roque)s?\b", "BlackRock"), (r"\bblack ?(stone|stône|stones|ston|stonne|stown)\b", "Blackstone"), (r"\b(schwartz?man+e?|chwart[sz]man+e?|schwarzmann?|swartzman)\b", "Schwarzman"), (r"\b(fin+k?|finc|finck|phinque|fing)\b(?= (est|a|vend|s'occupe|embauche|parle))", "Fink"), (r"\b(péni|penni|peny|pennie|pénie|pénie)\b", "Penny")]:
        heard = re.sub(a, b, heard, flags=re.I)
    return wer009(text, heard)


wer009, v.wer, v.script = v.wer, wer, script
if __name__ == "__main__":
    v.main()
