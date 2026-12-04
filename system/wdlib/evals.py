"""The evals.json writer (evaluation.md > Storage). Only the latest result per criterion and version counts."""
import datetime as _dt
import json
from pathlib import Path

from . import schemas
from .criteria import passes, registry

FIELDS = ["id", "stage", "version", "value", "threshold", "pass", "method", "evidence", "note", "date"]


def load(video_dir):
    path = Path(video_dir) / "evals.json"
    if path.exists():
        return json.loads(path.read_text(encoding="utf-8"))
    return {"video": Path(video_dir).name, "results": []}


def make_result(cid, value, method=None, version=None, evidence=None, note=None, passed="auto", record_only=False, date=None):
    """Build one result; stage and threshold come from the stage card, pass from the threshold when it can be read."""
    reg = registry()
    if cid not in reg:
        raise KeyError(f"unknown criterion {cid} (not in any stage card or evaluation.md)")
    c = reg[cid]
    if passed == "auto":
        passed = passes(value, c["threshold"])
    r = {"id": cid, "stage": c["stage"], "version": version, "value": value, "threshold": c["threshold"],
         "pass": None if record_only else passed, "method": method or c["method"], "evidence": evidence, "note": note,
         "date": date or _dt.date.today().isoformat()}
    return {k: r[k] for k in FIELDS if r.get(k) is not None or k in ("value", "pass")}


def record(video_dir, results, system=None):
    """Merge results into evals.json (replacing the same id + version), validate, write. Returns the document."""
    doc = load(video_dir)
    for r in results:
        r = {k: v for k, v in r.items() if k in FIELDS}
        doc["results"] = [x for x in doc["results"] if not (x["id"] == r["id"] and x.get("version") == r.get("version"))]
        doc["results"].append(r)
    if system:
        doc.setdefault("system", {}).update(system)
    errs = schemas.validate("evals", doc)
    if errs:
        raise ValueError("evals.json would fail its schema: " + "; ".join(errs))
    (Path(video_dir) / "evals.json").write_text(json.dumps(doc, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
    return doc


def latest(doc):
    """Latest result per criterion (last written wins)."""
    out = {}
    for r in doc.get("results", []):
        out[r["id"]] = r
    return out
