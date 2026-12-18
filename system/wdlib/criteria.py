"""Criteria registry, read from the Evaluation tables of the stage cards and evaluation.md (single source of truth)."""
import re
from functools import lru_cache

from .paths import EVALUATION_MD, STAGE_CARDS

STAGE_NAMES = {"01": "01 Research", "02": "02 Fact-check", "03": "03 Plan & art", "04": "04 Casting",
               "05": "05 Script", "06": "06 Animatic/G2", "07": "07 Voice", "08": "08 Picture",
               "09": "09 Sound & mix", "10": "10 Publish", "SY": "System"}
# Gates map onto the stage that ends with them (overview.md > Pipeline v2 and gates).
# G1–G4: pipeline v2 (D-84 Q1, from 002). V1–V3b: pipeline v1, kept for 001-nvidia.
GATE_STAGE = {"G1": "05", "G2": "07", "G3": "09", "G4": "10",
              "V1": "06", "V2": "07", "V3a": "08", "V3b": "09", "V3": "07", "V4": "10"}  # V3, V4: v3 system (003+)
RE_ROW = re.compile(r"^\| *([A-Z]{1,2}[0-9]+[a-z]?) *\| *(.+?) *\| *(.+?) *\| *(.+?) *\|$")


def _method_kind(text):
    t = text.lower()
    if t.startswith("judge"):
        return "judge"
    if t.startswith("franco"):
        return "franco"
    return "auto"


def _parse(text, stage):
    out = {}
    for line in text.splitlines():
        m = RE_ROW.match(line.strip())
        if m and m.group(1) != "ID":
            cid, crit, thr, method = m.groups()
            out[cid] = {"id": cid, "stage": stage, "criterion": crit, "threshold": thr, "method_text": method,
                        "method": _method_kind(method), "blocking": bool(re.search(r"(?<!non-)blocking", method.lower()))}
    return out


@lru_cache(maxsize=None)
def registry():
    reg = {}
    for card in sorted(STAGE_CARDS.glob("[0-9][0-9]-*.md")):
        reg.update(_parse(card.read_text(encoding="utf-8"), card.name[:2]))
    reg.update(_parse(EVALUATION_MD.read_text(encoding="utf-8"), "SY"))
    return reg


def blocking_ids():
    return sorted(cid for cid, c in registry().items() if c["blocking"])


def stage_of(gate_or_stage):
    """'G1' -> '05', 'V1' -> '06', '05' -> '05', '5' -> '05'."""
    if gate_or_stage in GATE_STAGE:
        return GATE_STAGE[gate_or_stage]
    if gate_or_stage.isdigit():
        return f"{int(gate_or_stage):02d}"
    raise ValueError(f"unknown gate or stage '{gate_or_stage}' (use 01…10, G1…G4, or V1, V2, V3a, V3b for 001)")


def parse_threshold(text):
    """Return (op, number) for the first '≥ x' / '≤ x' / '< x' in a threshold, else None."""
    m = re.search(r"(≥|>=|≤|<=|<|>)\s*(-?[0-9]+(?:\.[0-9]+)?)", text)
    if not m:
        return None
    op = {"≥": ">=", "≤": "<="}.get(m.group(1), m.group(1))
    return op, float(m.group(2))


def passes(value, threshold_text):
    parsed = parse_threshold(threshold_text)
    if parsed is None or not isinstance(value, (int, float)) or isinstance(value, bool):
        return None
    op, x = parsed
    return {">=": value >= x, "<=": value <= x, "<": value < x, ">": value > x}[op]
