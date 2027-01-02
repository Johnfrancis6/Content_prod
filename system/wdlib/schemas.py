"""Load the JSON Schemas of system/schemas/ and validate documents against them."""
import json
from functools import lru_cache
from pathlib import Path

from jsonschema import Draft202012Validator
from referencing import Registry, Resource

from .paths import SCHEMAS

BASE = "https://whosedime.invalid/schemas/"

# File name -> schema kind. Every JSON file exchanged between agents must be listed here (principle 4).
FILE_KINDS = {
    "facts.json": "facts", "script.json": "script", "colour_script.json": "colour_script",
    "cast.json": "cast", "ear_proposals.json": "ear_proposals", "notes.json": "notes",
    "lines.json": "lines", "blocks.json": "blocks", "words.json": "words", "choices.json": "voice_choices", "transitions.json": "transitions", "old_timeline.json": "old_timeline", "table_read.json": "table_read", "storyreel.json": "storyreel",
    "shots.json": "shots", "assets.json": "assets", "animatic.json": "animatic",
    "events.json": "events", "mix.json": "mix", "mix_rules.json": "mix_rules", "clearance.json": "clearance", "publish.json": "publish",
    "fingerprint.json": "fingerprint", "state.json": "state", "validations.json": "validations",
    "media.json": "media", "evals.json": "evals", "narrator.json": "narrator", "licences.json": "licences", "sound_kit.json": "sound_kit",
    "sound.plan.json": "sound_plan", "measured.json": "sound_measured",
    "lines_fr.json": "lines_fr", "words_fr.json": "words", "measured_fr.json": "sound_measured",  # 04_audio/fr: the French audio track
}
# JSON Lines files: one schema per line.
JSONL_KINDS = {"fingerprints.jsonl": "fingerprint", "errors.jsonl": "errors"}
# Folders whose JSON files all share one schema (any file name), relative to a video folder.
DIR_KINDS = {"05_production/reports": "check_report", "05_production/direction": "direction", "05_production/checks": "check_v3", "05_production/lips": "lips"}
# Where each file must sit inside a video folder (formats.md > Tree).
VIDEO_LAYOUT = {
    "state.json": "", "notes.json": "", "validations.json": "", "media.json": "", "evals.json": "",
    "facts.json": "01_research", "script.json": "02_story", "ear_proposals.json": "02_story",
    "colour_script.json": "02_story", "cast.json": "03_cast", "lines.json": "04_audio", "blocks.json": "04_audio", "words.json": "04_audio", "choices.json": "04_audio", "old_timeline.json": "04_audio",
    "lines_fr.json": "04_audio/fr", "words_fr.json": "04_audio/fr", "measured_fr.json": "04_audio/fr",
    "table_read.json": "04_audio", "transitions.json": "05_production", "storyreel.json": "05_production", "shots.json": "05_production", "assets.json": "05_production", "animatic.json": "05_production", "events.json": "06_sound", "mix.json": "06_sound", "mix_rules.json": "06_sound", "sound.plan.json": "06_sound", "measured.json": "06_sound",
    "clearance.json": "07_publish", "publish.json": "07_publish", "fingerprint.json": "07_publish",
}


def kinds():
    return sorted(p.name[: -len(".schema.json")] for p in SCHEMAS.glob("*.schema.json") if p.name != "common.schema.json")


@lru_cache(maxsize=None)
def _registry():
    resources = []
    for path in SCHEMAS.glob("*.schema.json"):
        contents = json.loads(path.read_text(encoding="utf-8"))
        resources.append((BASE + path.name, Resource.from_contents(contents)))
    return Registry().with_resources(resources)


@lru_cache(maxsize=None)
def validator(kind):
    path = SCHEMAS / f"{kind}.schema.json"
    if not path.exists():
        raise KeyError(f"no schema for kind '{kind}'")
    schema = json.loads(path.read_text(encoding="utf-8"))
    Draft202012Validator.check_schema(schema)
    return Draft202012Validator(schema, registry=_registry())


def json_path(parts):
    out = "$"
    for p in parts:
        out += f"[{p}]" if isinstance(p, int) else f".{p}"
    return out


def _explain(err):
    """One readable line per error; for oneOf/anyOf, show the closest branch."""
    best = err
    if err.context:
        # pick the deepest sub-error, usually the one that names the real problem
        best = max(err.context, key=lambda e: len(e.absolute_path))
    return f"{json_path(best.absolute_path)}: {best.message}"


def validate(kind, data):
    """Return a sorted list of 'path: message' strings (empty when valid)."""
    v = validator(kind)
    errors = sorted(v.iter_errors(data), key=lambda e: list(map(str, e.absolute_path)))
    return [_explain(e) for e in errors]


def kind_for(path):
    name = Path(path).name
    return FILE_KINDS.get(name) or JSONL_KINDS.get(name)
