#!/usr/bin/env python3
"""French takes of 011: the tool of 009 (same method and voices) read on this video's text, with its own words to say and explain lines.

    python3 make_fr.py REF_DIR OUT_ROOT --seed 1235 [--lines L01.01.01,...]"""
import importlib.util
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location("make_fr009", HERE.parents[2] / "009-jet-engines/04_audio/fr/make_fr.py")
v = importlib.util.module_from_spec(spec)
spec.loader.exec_module(v)
EXPLAIN = set("L02.01.02 L02.02.02 L02.02.03 L03.01.04 L03.02.01 L03.03.02 L04.01.03 L04.01.04 L05.01.01 L05.02.02 L05.02.03 L05.02.04 L05.03.02 L06.01.04 L06.02.02".split())
SAY = [(r"\b2006\b", "deux mille six"), (r"\b2022\b", "deux mille vingt-deux"), (r"\b2024\b", "deux mille vingt-quatre"), (r"\b2025\b", "deux mille vingt-cinq"), (r"\b2026\b", "deux mille vingt-six"), (r"\b2030\b", "deux mille trente"),
       (r"\bLe 14 décembre", "Le quatorze décembre"), (r"\bCUDA\b", "Couda"), (r"\bIA\b", "I.A."), (r"\bCXMT\b", "C.X.M.T."), (r"\bIDC\b", "I.D.C."), (r"\bASML\b", "A.S.M.L."), (r"\bSK Hynix\b", "S.K. Hynix"), (r"\bNvidia\b", "Envidia"), (r"\bHuawei\b", "Oua-oué"),
       (r"\bEpoch\b", "Époque"), (r"\bchatbot\b", "tchatbotte"), (r"[«»]", ""), (r"\s+([.,])", r"\1")]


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
    for a, b in [(r"\b(cuda|kouda|couda|coudas)\b", "CUDA"), (r"\b(envidia|en vidia|invidia|nvidias)\b", "Nvidia"), (r"\b(oua ?-?oué|wawei|ouaoué|ouawei|hua wei|ouahoué|waouais)\b", "Huawei")]:
        heard = re.sub(a, b, heard, flags=re.I)
    return wer009(text, heard)


wer009, v.wer, v.script = v.wer, wer, script
if __name__ == "__main__":
    v.main()
