"""Shared test material: the examples of formats.md and evaluation.md, and a complete valid video built from them."""
import copy
import json
import re
import shutil
import sys
from pathlib import Path

SYSTEM = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(SYSTEM))
from wdlib.paths import EVALUATION_MD, FORMATS_MD, REPO  # noqa: E402

FIXTURES = Path(__file__).resolve().parent / "fixtures"
# JSON examples of formats.md, in the order they appear (a new example must be added here: test fails otherwise).
FORMATS_ORDER = ["facts", "script", "colour_script", "cast", "ear_proposals", "notes", "lines", "blocks",
                 "table_read", "storyreel", "shots", "assets", "events", "mix", "clearance", "state"]


def formats_examples():
    md = FORMATS_MD.read_text(encoding="utf-8")
    blocks = re.findall(r"```json\n(.*?)```", md, re.S)
    assert len(blocks) == len(FORMATS_ORDER), f"formats.md has {len(blocks)} JSON examples, expected {len(FORMATS_ORDER)}"
    ex = {k: json.loads(b) for k, b in zip(FORMATS_ORDER, blocks)}
    ev = re.findall(r"```json\n(.*?)```", EVALUATION_MD.read_text(encoding="utf-8"), re.S)
    ex["evals"] = json.loads(ev[0])
    for k in ("publish", "fingerprint", "validations", "media"):  # formats.md lists their fields only
        ex[k] = json.loads((FIXTURES / f"{k}.json").read_text(encoding="utf-8"))
    return ex


def formats_script_md():
    return re.findall(r"```markdown\n(.*?)```", FORMATS_MD.read_text(encoding="utf-8"), re.S)[0]


FILES = {"facts": "01_research/facts.json", "script": "02_story/script.json", "colour_script": "02_story/colour_script.json",
         "cast": "03_cast/cast.json", "ear_proposals": "02_story/ear_proposals.json", "notes": "notes.json",
         "lines": "04_audio/lines.json", "blocks": "04_audio/blocks.json",
         "table_read": "04_audio/table_read.json", "storyreel": "05_production/storyreel.json", "shots": "05_production/shots.json",
         "assets": "05_production/assets.json", "events": "06_sound/events.json", "mix": "06_sound/mix.json",
         "clearance": "07_publish/clearance.json", "publish": "07_publish/publish.json",
         "fingerprint": "07_publish/fingerprint.json", "state": "state.json", "validations": "validations.json",
         "media": "media.json", "evals": "evals.json"}

PLAN_MD = """# Plan
## Promise
Title idea: the cheap ride. Thumbnail idea: a coin on a dashboard.
## Shape
In medias res; hook: the council meeting; point of view: the driver; ending: open question.
## Sections
- S01 · The meeting — relaunch: who pays for the discount?
- S02 · The cheap ride — relaunch: the number nobody expected
## Art direction
Base style D-30; image backgrounds, coded money flow; cold night palette; two characters.
"""


def template_copy(tmp, name="001-example"):
    dest = Path(tmp) / "videos" / name
    shutil.copytree(REPO / "videos" / "_template", dest)
    return dest


def write(folder, rel, doc):
    path = Path(folder) / rel
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(doc if isinstance(doc, str) else json.dumps(doc, indent=1, ensure_ascii=False), encoding="utf-8")
    return path


def valid_video(tmp):
    """Every formats.md example in one folder, plus the minimal additions their cross-references need
    (listed here so nobody mistakes them for formats.md content)."""
    ex = copy.deepcopy(formats_examples())
    folder = template_copy(tmp)
    ex["facts"]["sources"] += [  # F020 and C003 cite SRC04 and SRC07
        {"id": "SRC04", "kind": "primary", "title": "Complaint", "publisher": "SEC", "url": "https://www.sec.gov/x", "accessed": "2026-12-05",
         "file": "sources/SRC04.pdf", "sha256": "0" * 64, "read_in_full": True},
        {"id": "SRC07", "kind": "press", "title": "Article", "publisher": "WSJ", "url": "https://www.wsj.com/x", "accessed": "2026-12-05", "read_in_full": True}]
    ex["facts"]["facts"] += [  # F031's calc inputs
        {"id": "F029", "type": "fact", "claim": "Operating loss 2017", "value": 2.25, "unit": "USD bn", "source": "SRC01", "locator": "p. 87", "status": "verified", "risk": "normal"},
        {"id": "F030", "type": "fact", "claim": "Trips 2017", "value": 3.88, "unit": "bn", "source": "SRC01", "locator": "p. 87", "status": "verified", "risk": "normal"}]
    ex["cast"]["characters"].append({"id": "CH02", "label": "council member"})  # the script example's second speaker
    ex["events"]["events"].append({"id": "E0113", "t": 136.0, "kind": "impact", "what": "pen drops"})  # skipped in mix.json
    for kind, rel in FILES.items():
        if kind != "script":
            write(folder, rel, ex[kind])
    write(folder, "01_research/calc/F031.py", "print(round(2.25 / 3.88, 2))\n")
    write(folder, "02_story/plan.md", PLAN_MD)
    write(folder, "02_story/script.md", formats_script_md())
    import io
    from contextlib import redirect_stdout
    from wdlib import cli
    with redirect_stdout(io.StringIO()):
        assert cli.main(["convert", str(folder), "--version", "7"]) == 0
    return folder
