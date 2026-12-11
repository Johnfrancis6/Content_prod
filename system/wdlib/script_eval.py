"""Stage 05 helpers (wd-script, script part): the automatic criteria S2–S5 computed from script.json.

Standard library only. Contract: formats.md > script.md, stage card 05 > Evaluation. All four are information
only (D-34: only fact and technical checks block; S1 is the blocking one, computed by the converter).
Timing: every line lasts words ÷ wpm × 60 s, at the rate in script.json (`stats.wpm_used`, set by A4, D-52);
a block's `silence_s` comes after its lines; gaps between blocks are not counted (estimate, measured at stage 07).
- S2 dialogue share: words of every speaker but the narrator ÷ all spoken words (equals running time at one rate),
  inside 10–25 % (D-19).
- S3 hook timing: the tipping point is the end of the first line with tone `hook` (≤ 15 s); the hook is every block
  marked `hook: yes`, and it must end by 40 s.
- S4 relaunch rhythm: the longest stretch without the end of a line flagged `relaunch`, counted from 0 s and up to
  the end of the video (≤ 90 s).
- S5 ear: sentences holding more than one figure (target 0) and the mean sentence length in words (≤ 20, starting
  guess). A figure is a number written in digits that is not glued to letters (A100, 3D, NV1 are names) and is not a
  year (1900–2099); `$5.5 million` or `22%` is one figure. Number words without digits are not counted.
"""
import re

DIALOGUE_RANGE = (0.10, 0.25)   # D-19
TIP_MAX_S, HOOK_MAX_S = 15.0, 40.0
RELAUNCH_MAX_S = 90.0
SENTENCE_MAX_WORDS = 20.0
RE_SENT = re.compile(r"(?<=[.!?…])\s+")
RE_NUMBER = re.compile(r"(?<![A-Za-z0-9.,])\$?\d+(?:[.,]\d+)*(?![A-Za-z0-9])")
RE_YEAR = re.compile(r"^(19|20)\d{2}$")


def timeline(script):
    """[(line, start_s, end_s)] for every spoken line, and the total duration (s)."""
    wpm = script["stats"]["wpm_used"]
    t, out, blocks = 0.0, [], []
    for s in script["sections"]:
        for b in s["blocks"]:
            start = t
            for line in b["lines"]:
                d = line["words"] / wpm * 60
                out.append((line, t, t + d))
                t += d
            t += b.get("silence_s", 0.0)
            blocks.append((b, start, t))
    return out, blocks, t


def figures(sentence):
    return [m.group(0) for m in RE_NUMBER.finditer(sentence) if not RE_YEAR.match(m.group(0))]  # "$2000" is an amount, not a year


def s2(script, blocks=None, lines=None):
    """Dialogue share. D-19 counts running time: once the final voice of this script version exists (blocks.json and
    lines.json), the measured seconds of the characters' lines over the voice's running time; before that, words."""
    lo, hi = DIALOGUE_RANGE
    if blocks and lines and blocks.get("script_version") == script.get("version") == lines.get("script_version"):
        spk = {l["id"]: l["speaker"] for l in lines["lines"]}
        d = sum(l["end"] - l["start"] for b in blocks["blocks"] for l in b["lines"] if spk.get(l["id"], "NARRATOR") != "NARRATOR")
        run = blocks["running_time_s"]
        share = d / run
        return round(share, 3), lo <= share <= hi, f"{share:.1%} of the running time measured on the final voice ({d:.1f} of {run:.1f} s)"
    share = script["stats"]["dialogue_share"]
    return round(share, 3), lo <= share <= hi, f"{share:.1%} of {script['stats']['words']} words"


def s3(script):
    lines, blocks, _ = timeline(script)
    tip = next((end for line, _, end in lines if line["tone"] == "hook"), None)
    hook_end = max((end for b, _, end in blocks if b.get("hook")), default=None)
    if tip is None or hook_end is None:
        return None, False, "no line with tone 'hook'" if tip is None else "no block with 'hook: yes'"
    ok = tip <= TIP_MAX_S and hook_end <= HOOK_MAX_S
    return round(tip, 1), ok, f"tipping point {tip:.1f} s (≤ {TIP_MAX_S:.0f}); hook ends {hook_end:.1f} s (≤ {HOOK_MAX_S:.0f})"


def s4(script):
    lines, _, total = timeline(script)
    marks = [end for line, _, end in lines if line["relaunch"]]
    points = [0.0] + marks + [total]
    gaps = [(b - a, a, b) for a, b in zip(points, points[1:])]
    worst = max(gaps)
    return round(worst[0], 1), worst[0] <= RELAUNCH_MAX_S, f"longest {worst[0]:.1f} s ({worst[1]:.0f}–{worst[2]:.0f} s), {len(marks)} relaunches"


def s5(script):
    multi, lengths = [], []
    for s in script["sections"]:
        for b in s["blocks"]:
            for line in b["lines"]:
                for sent in RE_SENT.split(line["text"]):
                    if not sent.strip():
                        continue
                    lengths.append(len(sent.split()))
                    if len(figures(sent)) > 1:
                        multi.append(f"{line['id']}: {sent}")
    mean = sum(lengths) / len(lengths) if lengths else 0.0
    ok = not multi and mean <= SENTENCE_MAX_WORDS
    return len(multi), ok, f"{len(multi)} sentence(s) with more than one figure; mean sentence {mean:.1f} words over {len(lengths)}", multi


def hook_text(script):
    """The words of every line in a block marked `hook: yes`, one line per row (the text Franco approves, D-84 Q4)."""
    return "\n".join(line["text"] for s in script["sections"] for b in s["blocks"] if b.get("hook") for line in b["lines"])


def s7(script, notes, video_number):
    """S7 hook workshop (card 05, D-84 Q4). Franco's OK is a closed `franco_pick` note with target `hook` whose
    evidence holds `hook_sha256=<hex>` of hook_text() at the time of the OK. (value 'yes'/'no', pass, note)."""
    import hashlib
    current = hashlib.sha256(hook_text(script).encode("utf-8")).hexdigest()
    picks = [n for n in notes if n.get("stage") == "franco_pick" and n.get("target") == "hook" and n.get("status") == "closed"]
    if not picks:
        if video_number < 2:
            return None, None, "no hook franco_pick note; the hook workshop applies from 002 (D-84 Q4)"
        return "no", False, "no closed franco_pick note with target 'hook' (Franco's OK of the hook)"
    m = re.search(r"hook_sha256=([0-9a-f]{64})", picks[-1].get("evidence") or "")
    if not m:
        return "no", False, f"{picks[-1]['id']}: evidence has no hook_sha256=<hex> (record it when Franco says OK)"
    if m.group(1) != current:
        return "no", False, f"hook lines changed after Franco's OK ({picks[-1]['id']}); show him the new hook"
    return "yes", True, f"hook = Franco's OK ({picks[-1]['id']})"
