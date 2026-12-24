"""Fine effects (N0047): keep only the effects of fine.txt, and set each level from the file itself (loudest 0.2 s):
TALK dBFS while the voice speaks, REST in a pause; the voice's loudest moments are near -12 dBFS, so an effect stays about 18 dB under it.
Called by build.py after make_shots. Needs the effect files in system/remotion/public/v3/007-asml/sfx/ (git-ignored). Without them the levels come from ../checks/effects.tsv
(last build that had them). The .mp3 on Drive (006) are NOT these files: the .wav used here were trimmed and levelled from them.
Exact effects track of the video: Drive 05_production/animatic/007_effects_v3_stem.flac."""
import json
import subprocess
from pathlib import Path

HERE = Path(__file__).resolve().parent
TALK, REST = -28.0, -24.0
LEN = {"FIRE": 1.6, "WIND": 1.2, "SCRATCH": 1.2, "SCRIBBLE": 1.2, "CHEW": 1.0, "TYPE": 1.0, "ROLL": 1.4, "FIREW": 1.0, "BELL": .9, "BILLS": .7, "STEPS": 1.4, "PLATES": 1.2, "SLIDE": .8, "PAGE": .6, "BREAKER": 1.0}


def peak_rms(f):
    import numpy as np
    sr = 48000
    y = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", str(f), "-f", "f32le", "-ac", "1", "-ar", str(sr), "-"], capture_output=True, check=True).stdout, np.float32).astype(float)
    n = int(.2 * sr)
    c = np.concatenate([[0], np.cumsum(y ** 2)])
    return lambda s: 10 * np.log10(max((c[n:] - c[:-n])[: max(1, int(s * sr) - n)].max() / n, 1e-9)) if len(y) > n else 10 * np.log10(float((y ** 2).mean()) + 1e-9)


def fine(anim):
    a = json.loads(anim.read_text())
    pub = HERE.parents[3] / "system/remotion/public"
    lines = [l for b in json.loads((HERE.parents[1] / "04_audio/blocks.json").read_text())["blocks"] for l in b["lines"]]
    want = {tuple(q.split()[:3]): " ".join(q.split()[3:]) for q in (HERE / "fine.txt").read_text().splitlines() if q and q[0] != "#"}
    tsv = HERE.parent / "checks/effects.tsv"
    last = {tuple(q.split("\t")[:3]): float(q.split("\t")[3]) for q in tsv.read_text().splitlines()[1:]} if tsv.exists() else {}
    count, out, had, rows = {}, [], len(a["sfx"]), []
    for x in a["sfx"]:
        s = next((s for s in a["shots"] if s["from"] <= x["at"] + .04 < s["to"]), None)
        name = Path(x["file"]).stem
        if not s:
            continue
        k = (s["block"], name)
        count[k] = count.get(k, 0) + 1
        why = want.pop((*k, str(count[k])), None)
        if why is None:
            continue
        talk = any(q["start"] - .1 < x["at"] + .15 and x["at"] < q["end"] for q in lines)
        x["len"] = min(x.get("len") or 9, LEN.get(name, 1.0))
        if (pub / x["file"]).exists():
            x["vol"] = round(min(1.0, 10 ** (((TALK if talk else REST) - peak_rms(pub / x["file"])(x["len"])) / 20)), 3)
        else:
            x["vol"] = last[f"{x['at']:.2f}", k[0], name]  # KeyError = a new effect: fetch the files first
        out.append(x)
        rows.append(f"{x['at']:.2f}\t{k[0]}\t{name}\t{x['vol']}\t{x['len']}\t{'under the voice' if talk else 'in a pause'}\t{why}")
    if want:
        raise SystemExit(f"fine.txt: not found {sorted(want)}")
    a["sfx"] = out
    anim.write_text(json.dumps(a, indent=1) + "\n")
    (HERE.parent / "checks/effects.tsv").write_text("at_s\tblock\teffect\tvolume\tlen_s\twhere\taction\n" + "\n".join(rows) + "\n")
    print(f"effects: {had} -> {len(out)} ({len(out) / a['duration'] * 60:.1f} per minute)")
