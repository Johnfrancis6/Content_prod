"""wd-validate: contracts, converter, blocking criteria, evals.json writer, scorecard, CI.

  wd-validate schema FILE…                 check files against their schema (kind from the file name, or --kind)
  wd-validate convert VIDEO_DIR            script.md -> script.json (refuses on any error; S1 fact check included)
  wd-validate video VIDEO_DIR [--gate G]   schemas + links + blocking criteria; --gate 01…10|G1…G4 (V1…V3b for 001) makes them fatal
                         [--write-evals]   …and record the automatic results in evals.json
  wd-validate record VIDEO_DIR --id ID --value V [--method judge|franco|auto] [--version …] [--evidence …] [--note …]
  wd-validate scorecard VIDEO_DIR          write views/scorecard.md
  wd-validate ci                           every video folder, channel/, bible sync (exit 1 on any error)
  wd-validate criteria                     list the criteria read from the stage cards
"""
import argparse
import json
import sys
from pathlib import Path

from . import checks, convert as _convert, evals, schemas, scorecard
from .criteria import registry


def _print_report(report, quiet=False):
    for e in report.errors:
        print(f"ERROR   {e}")
    for w in report.warnings:
        print(f"WARN    {w}")
    for r in report.results:
        mark = {True: "pass", False: "FAIL", None: "rec "}[r["pass"]]
        tag = " (blocking)" if r.get("blocking") else ""
        detail = r.get("note") or (r.get("evidence") or [""])[0]
        print(f"{mark}    {r['id']}{tag} = {r['value']}  [{r['threshold']}] {detail}".rstrip())
    for r in getattr(report, "logs", []):
        mark = {True: "ok", False: "over", None: "-"}[r["pass"]]
        print(f"LOG     {r['id']} {mark} = {r['value']}  {r.get('note') or ''}".rstrip())
    if not quiet:
        status = "OK" if not report.errors else f"{len(report.errors)} error(s)"
        print(f"--      {report.rel(report.root)}: {len(report.checked)} file(s) checked, {status}")


def cmd_schema(a):
    rc = 0
    for f in a.files:
        report = checks.Report(Path(f).parent)
        checks.check_file(f, report, a.kind)
        _print_report(report, quiet=True)
        print(f"{'OK' if not report.errors else 'FAIL'}      {f}")
        rc |= bool(report.errors)
    return rc


def cmd_convert(a):
    folder = Path(a.video_dir)
    story = folder / "02_story"
    load = lambda p: json.loads(p.read_text(encoding="utf-8")) if p.exists() else None
    facts, cast = load(folder / "01_research" / "facts.json"), load(folder / "03_cast" / "cast.json")
    old = load(story / "script.json")
    version = a.version or ((old["version"] + 1) if old else 1)
    doc, errs = _convert.convert((story / "script.md").read_text(encoding="utf-8"), video=folder.name,
                                 facts=facts, cast=cast, version=version, locked=a.locked)
    for e in errs:
        print(f"ERROR   {story / 'script.md'}:{e.line}: [{e.code}] {e.message}")
    if errs:
        print(f"REFUSED script.md: {len(errs)} error(s); script.json not written")
        return 1
    if old and {**old, "version": version} == doc:
        print(f"UNCHANGED script.json v{old['version']}")
        return 0
    (story / "script.json").write_text(json.dumps(doc, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
    s = doc["stats"]
    print(f"OK      script.json v{version}: {s['words']} words, dialogue {s['dialogue_share']:.0%}, ≈{s['est_duration_s']:.0f} s at {s['wpm_used']} wpm (rate basis set by A4, config/script_rules.json)")
    return 0


def cmd_video(a):
    report = checks.validate_video(a.video_dir, gate=a.gate)
    _print_report(report)
    if a.write_evals and report.results:
        evals.record(a.video_dir, report.results)
        print(f"WROTE   {Path(a.video_dir) / 'evals.json'} ({len(report.results)} automatic result(s))")
    return 1 if report.errors else 0


def cmd_record(a):
    value = a.value
    try:
        value = float(value) if "." in value else int(value)
    except ValueError:
        value = {"true": True, "false": False, "null": None}.get(value, value)
    passed = "auto" if a.passed is None else {"true": True, "false": False, "null": None}[a.passed]
    r = evals.make_result(a.id, value, method=a.method, version=a.version, evidence=a.evidence or None,
                          note=a.note, passed=passed, record_only=a.record_only)
    evals.record(a.video_dir, [r])
    print(f"WROTE   {a.id} = {value} pass={r['pass']} ({r['method']}) in {Path(a.video_dir) / 'evals.json'}")
    return 0


def cmd_scorecard(a):
    out = scorecard.write(a.video_dir, a.date)
    print(out.read_text(encoding="utf-8"))
    return 0


def cmd_ci(a):
    reports = checks.validate_repo()
    for r in reports:
        _print_report(r)
    n = sum(len(r.errors) for r in reports)
    print(f"CI      {'OK' if not n else f'FAIL: {n} error(s)'}")
    return 1 if n else 0


def cmd_criteria(a):
    for c in registry().values():
        print(f"{c['stage']:>3} {c['id']:<5} {c['method']:<7}{' BLOCKING' if c['blocking'] else '         '}  {c['threshold']}")
    return 0


def main(argv=None):
    p = argparse.ArgumentParser(prog="wd-validate", description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = p.add_subparsers(dest="cmd", required=True)
    s = sub.add_parser("schema"); s.add_argument("files", nargs="+"); s.add_argument("--kind", choices=schemas.kinds()); s.set_defaults(f=cmd_schema)
    s = sub.add_parser("convert"); s.add_argument("video_dir"); s.add_argument("--version", type=int); s.add_argument("--locked", action="store_true"); s.set_defaults(f=cmd_convert)
    s = sub.add_parser("video"); s.add_argument("video_dir"); s.add_argument("--gate"); s.add_argument("--write-evals", action="store_true"); s.set_defaults(f=cmd_video)
    s = sub.add_parser("record"); s.add_argument("video_dir"); s.add_argument("--id", required=True); s.add_argument("--value", required=True)
    s.add_argument("--method", choices=["auto", "judge", "franco"]); s.add_argument("--version"); s.add_argument("--evidence", action="append")
    s.add_argument("--note"); s.add_argument("--pass", dest="passed", choices=["true", "false", "null"])
    s.add_argument("--record-only", action="store_true", help="pilot: record the value, do not apply the threshold"); s.set_defaults(f=cmd_record)
    s = sub.add_parser("scorecard"); s.add_argument("video_dir"); s.add_argument("--date"); s.set_defaults(f=cmd_scorecard)
    s = sub.add_parser("ci"); s.set_defaults(f=cmd_ci)
    s = sub.add_parser("criteria"); s.set_defaults(f=cmd_criteria)
    a = p.parse_args(argv)
    try:
        return a.f(a)
    except (KeyError, ValueError, FileNotFoundError) as e:
        print(f"ERROR   {e}")
        return 2
