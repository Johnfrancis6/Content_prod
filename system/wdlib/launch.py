"""Launch point of a production session (lot U7b): which block of a video starts next.

Used by the project skill `.claude/skills/wd-video/SKILL.md` through `system/bin/wd-next`.
It only reads files; it never creates a folder or writes anything. The rules it applies are
the ones of `docs/system/block_prompt.md` §1 (readiness, previous gate); this module does not
add rules of its own.
"""
import json
import re
from pathlib import Path

from wdlib.paths import REPO

BLOCKS = "ABCDE"
# Gate that must be approved before each block may start (block_prompt.md §1.5).
NEEDS_GATE = {"C": "G1", "D": "G2", "E": "G3"}
APPROVED = {"approved", "approved_with_notes"}
# A whole line of STATE.md, at line start, written only by the coordinator on Franco's "go" at gate U7.
# Prose that merely quotes it (inside backticks or quotes, mid-line) does not match.
READY_MARK = re.compile(r"^Readiness: production may start \(gate U7 signed off by Franco, \d{4}-\d{2}-\d{2}\)\s*$", re.MULTILINE)


def _load(path):
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return None


def upgrade_signed_off(repo=REPO):
    """block_prompt.md §1.1: STATE holds the readiness line (Franco's "go" at gate U7)."""
    state = repo / "docs" / "STATE.md"
    text = state.read_text(encoding="utf-8") if state.exists() else ""
    return bool(READY_MARK.search(text))


def find_folder(video, repo=REPO):
    """'002' or '002-slug' -> existing folder, or None."""
    num = video.split("-", 1)[0]
    if not re.fullmatch(r"\d{3}", num):
        raise ValueError(f"video id must start with 3 digits, got {video!r}")
    vids = repo / "videos"
    exact = vids / video
    if "-" in video and exact.is_dir():
        return exact
    hits = sorted(p for p in vids.glob(f"{num}-*") if p.is_dir())
    return hits[0] if hits else None


def approved_gates(folder):
    vals = _load(folder / "validations.json") or []
    latest = {}
    for v in vals if isinstance(vals, list) else []:
        latest[v.get("gate")] = v.get("verdict")  # the last verdict of a gate wins
    return {g for g, verdict in latest.items() if verdict in APPROVED}


def next_block(video, block=None, repo=REPO):
    """Return a dict: block (A-E or None), folder, reason, ready, warnings."""
    folder = find_folder(video, repo)
    out = {"video": video, "folder": str(folder.relative_to(repo)) if folder else None,
           "ready": upgrade_signed_off(repo), "block": None, "reason": "", "warnings": []}
    if block:
        block = block.upper()
        if block not in BLOCKS:
            raise ValueError(f"block must be one of A-E, got {block!r}")

    if folder is None:
        out["block"], out["reason"] = "A", "no video folder yet: block A creates it"
    else:
        state = _load(folder / "state.json")
        gates = approved_gates(folder)
        if state is None and (folder / "07_publish" / "publish.json").exists():
            out["reason"] = "published under pipeline v1 (no state.json, 07_publish/publish.json present): nothing to start"
        elif state and state.get("stage") == "published":
            out["reason"] = "state.json says published: nothing to start"
        elif not (folder / "00_brief" / "brief.md").exists():
            out["block"], out["reason"] = "A", "00_brief/brief.md missing: block A asks Franco the one question"
        elif not (state and state.get("locks", {}).get("facts")):
            out["block"], out["reason"] = "A", "state.json > locks.facts not set: facts gate not passed"
        elif "G1" not in gates:
            out["block"], out["reason"] = "B", "facts locked, G1 not approved"
        elif "G2" not in gates:
            out["block"], out["reason"] = "C", "G1 approved, G2 not approved"
        elif "G3" not in gates:
            out["block"], out["reason"] = "D", "G2 approved, G3 not approved"
        else:
            out["block"] = "E"
            out["reason"] = "G3 approved" + (", G4 approved: upload and set published" if "G4" in gates else ", G4 not approved")
        if folder and (folder / "HANDOVER.md").exists():
            out["warnings"].append("HANDOVER.md present: resume where it says (block_prompt.md §1.4)")

    if block:
        computed = out["block"]
        out["block"], out["reason"] = block, f"block {block} asked explicitly (computed: {computed or 'none'}; {out['reason']})"
        if block == "B" and folder is not None and not ((_load(folder / "state.json") or {}).get("locks", {}).get("facts")):
            out["warnings"].append("locks.facts not set: block_prompt.md §1.5 will stop")
        need = NEEDS_GATE.get(block)
        if need and (folder is None or need not in approved_gates(folder)):
            out["warnings"].append(f"{need} not approved: block_prompt.md §1.5 will stop")
    if not out["ready"]:
        out["warnings"].append("STATE.md has no readiness line (gate U7 not signed off): block_prompt.md §1.1 refuses to start")
    return out


def main(argv):
    if not argv or len(argv) > 2 or argv[0] in ("-h", "--help"):
        print("usage: wd-next <video: 002 | 002-slug> [block A-E]   (read only; prints JSON)")
        return 2
    try:
        res = next_block(argv[0], argv[1] if len(argv) > 1 else None)
    except ValueError as e:
        print(f"error: {e}")
        return 2
    print(json.dumps(res, indent=2, ensure_ascii=False))
    return 0
