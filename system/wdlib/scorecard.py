"""views/scorecard.md: one screen, read in 2 minutes (evaluation.md > Scorecard). Generated, never edited by hand."""
import datetime as _dt
import json
from pathlib import Path

from .criteria import STAGE_NAMES, registry
from .evals import latest, load

GATES = ["V1", "V2", "V3a", "V3b", "V3", "V4", "G1", "G2", "G3", "G4"]  # v1 (001) then v2 (D-84 Q1)



def _fmt(v):
    if isinstance(v, float):
        return f"{v:g}"
    return str(v)


def _worst(results):
    failing = [r for r in results if r["pass"] is False]
    if not failing:
        return None
    reg = registry()
    failing.sort(key=lambda r: (not reg[r["id"]]["blocking"], r["id"]))
    r = failing[0]
    return f"{r['id']} {r.get('note') or _fmt(r['value'])} ({r['threshold']})"


def _hours(minutes):
    h, m = divmod(int(round(minutes)), 60)
    return f"{h}h{m:02d}"


def _trend(video_dir, current):
    videos = sorted(p for p in Path(video_dir).parent.iterdir() if p.is_dir() and (p / "evals.json").exists()
                    and p.name != "_template" and p.name <= Path(video_dir).name)[-5:]
    if len(videos) < 2:
        return "Trend (last 5 videos): needs 2 videos or more"
    series = {}
    for v in videos:
        for cid, r in latest(json.loads((v / "evals.json").read_text(encoding="utf-8"))).items():
            if isinstance(r["value"], (int, float)) and not isinstance(r["value"], bool) and r["method"] in ("judge", "franco"):
                series.setdefault(cid, []).append(r["value"])
    parts = []
    for cid in sorted(series):
        s = series[cid]
        if len(s) >= 2 and cid in current and cid in registry():
            arrow = "↑" if s[-1] > s[0] else "↓" if s[-1] < s[0] else "→"
            parts.append(f"{cid} {_fmt(s[0])}→{_fmt(s[-1])} {arrow}")
    return "Trend (last 5 videos): " + ("   ".join(parts) if parts else "no criterion measured twice yet")


def render(video_dir, today=None):
    video_dir = Path(video_dir)
    doc = load(video_dir)
    reg = registry()
    cur = {k: v for k, v in latest(doc).items() if k in reg}  # retired v1 ids (evaluation.md > Retired rows) are skipped
    today = today or _dt.date.today().isoformat()
    number = video_dir.name.split("-")[0]

    blocking = [r for r in cur.values() if reg.get(r["id"], {}).get("blocking")]
    failed = sorted(r["id"] for r in blocking if r["pass"] is False)
    if not blocking:
        head = "BLOCKING: none measured yet"
    elif failed:
        head = f"BLOCKING: {len(failed)} fail ✘ {', '.join(failed)}"
    else:
        head = "BLOCKING: all pass ✔"
    lines = [f"{'Whose Dime ' + number + ' — scorecard (' + today + ')':<49}{head}",
             f"{'Stage':<16}{'criteria':>8}{'pass':>6}{'below':>7}   worst item"]
    for stage, name in STAGE_NAMES.items():
        results = [r for r in cur.values() if r["stage"] == stage]
        if not results:
            continue
        total = sum(1 for c in reg.values() if c["stage"] == stage)
        npass = sum(1 for r in results if r["pass"] is True)
        nbelow = sum(1 for r in results if r["pass"] is False)
        worst = _worst(results) or "—"
        missing = total - len(results)
        recorded = sum(1 for r in results if r["pass"] is None)
        extra = [f"{missing} not measured" for _ in [0] if missing] + [f"{recorded} recorded only" for _ in [0] if recorded]
        if extra:
            worst += f" ({', '.join(extra)})"
        lines.append(f"{name:<16}{total:>8}{npass:>6}{nbelow:>7}   {worst}")

    vpath = video_dir / "validations.json"  # the gate records (formats.md), one entry per gate
    gates = json.loads(vpath.read_text(encoding="utf-8")) if vpath.exists() else []
    scores = []
    for g in GATES:
        vals = [s["value"] for v in gates if v["gate"] == g for s in v["scores"]]
        if vals:
            scores.append(f"{g} {'·'.join(_fmt(x) for x in vals)}")
    pairs = {}
    for r in doc.get("results", []):
        if r["method"] in ("judge", "franco") and isinstance(r["value"], (int, float)):
            pairs.setdefault((r["id"], r.get("version")), {})[r["method"]] = r["value"]
    gaps = [abs(p["judge"] - p["franco"]) for p in pairs.values() if len(p) == 2]
    gap = f"{sum(gaps) / len(gaps):.1f}" if gaps else "—"
    lines.append(f"{'Franco scores: ' + ('  '.join(scores) if scores else '—'):<49}Judge vs Franco gap: {gap}")

    sysd = doc.get("system", {})
    parts = []
    minutes = sysd.get("franco_minutes", sum(v.get("minutes", 0) for v in gates))  # SY1 (evaluation.md)
    if minutes:
        parts.append(f"Franco {_hours(minutes)} (SY1 target ≤ 16h for 002)")
    if "gates_first_pass" in sysd and "gates_total" in sysd:
        parts.append(f"{sysd['gates_first_pass']}/{sysd['gates_total']} gates first pass")
    if "days_brief_to_upload" in sysd:
        parts.append(f"{_fmt(sysd['days_brief_to_upload'])} days brief→upload")
    lines.append("System: " + (" · ".join(parts) if parts else "—"))
    lines.append(_trend(video_dir, cur))
    return "```\n" + "\n".join(lines) + "\n```\n"


def write(video_dir, today=None):
    out = Path(video_dir) / "views" / "scorecard.md"
    out.parent.mkdir(exist_ok=True)
    out.write_text(f"# Scorecard — {Path(video_dir).name}\nGenerated by `wd-validate scorecard`; do not edit.\n\n" + render(video_dir, today), encoding="utf-8")
    return out
