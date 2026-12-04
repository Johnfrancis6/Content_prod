"""The evals.json writer (evaluation.md > Storage). Only the latest result per criterion, version and method counts."""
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
        same = lambda x: (x["id"], x.get("version"), x["method"]) == (r["id"], r.get("version"), r["method"])
        doc["results"] = [x for x in doc["results"] if not same(x)]
        doc["results"].append(r)
    if system:
        doc.setdefault("system", {}).update(system)
    errs = schemas.validate("evals", doc)
    if errs:
        raise ValueError("evals.json would fail its schema: " + "; ".join(errs))
    (Path(video_dir) / "evals.json").write_text(json.dumps(doc, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
    return doc


def latest(doc):
    """Latest result per criterion (last written wins). A result made with the card's own method wins over a
    calibration result (e.g. Franco's blind score of a judge criterion, evaluation.md > Judge calibration)."""
    reg, out = registry(), {}
    for r in doc.get("results", []):
        own = reg.get(r["id"], {}).get("method", r["method"])
        prev = out.get(r["id"])
        if prev is None or r["method"] == own or prev["method"] != own:
            out[r["id"]] = r
    return out
