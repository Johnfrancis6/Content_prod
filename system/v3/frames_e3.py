#!/usr/bin/env python3
"""E3 frame check (block D, v3): one frame per on-screen text, once it is fully shown, tiled into contact sheets.

    python3 system/v3/frames_e3.py videos/003-nvidia --video final.mp4 --out <dir> [--cols 5 --rows 4 --w 384]

Reads 05_production/animatic.json (texts of cards, notes, posts, lower thirds, station labels, overlays) and writes
<out>/sheet_NN.png plus <out>/index.tsv (sheet, cell, time, block, type, text). The reviewer looks at every cell:
text readable, inside the frame, not cut by a card edge or covered; the wording itself is checked against
facts.json by the E3 subagent on the same list.
"""
import json
import subprocess
import sys
import tempfile
from pathlib import Path


def main():
    vdir = Path(sys.argv[1])
    arg = lambda k, d=None: sys.argv[sys.argv.index(k) + 1] if k in sys.argv else d  # noqa: E731
    video, out = arg("--video"), Path(arg("--out"))
    cols, rows, w = int(arg("--cols", 5)), int(arg("--rows", 4)), int(arg("--w", 384))
    data = json.loads((vdir / "05_production/animatic.json").read_text())
    items = []
    for b in data["blocks"]:
        for e in b["els"]:
            if e.get("text") or e.get("sub"):
                shown = 1.2 if e.get("anim") == "write" else 1.0 if e.get("anim") == "draw" else 0.35
                t = e["at"] + max(shown, e.get("dur", 0) if e.get("anim") in ("write", "draw") else 0) + 0.3
                if "until" in e:
                    t = min(t, (e["at"] + e["until"]) / 2 if e["until"] - e["at"] < 1.0 else e["until"] - 0.1)
                items.append((round(min(t, data["duration"] - 0.1), 2), b["id"], e["t"], ((e.get("text") or "") + " | " + (e.get("sub") or "")).strip(" |")))
    for e in data.get("overlays", []):
        if e.get("text"):
            items.append((round(e["at"] + 0.6, 2), "ov", e["t"], e["text"]))
    items.sort()
    times = []  # one frame serves every text shown within 0.4 s of it
    for it in items:
        if not times or it[0] - times[-1] > 0.4:
            times.append(it[0])
    out.mkdir(parents=True, exist_ok=True)
    per = cols * rows
    index = []
    with tempfile.TemporaryDirectory() as tmp:
        for i, t in enumerate(times):
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{t:.2f}", "-i", video, "-frames:v", "1", "-vf",
                            f"scale={w}:-1,drawtext=text='{t:.1f}':x=6:y=6:fontsize=18:fontcolor=white:box=1:boxcolor=black@0.6",
                            f"{tmp}/{i:04d}.png"], check=True)
        for s in range(0, len(times), per):
            n = s // per + 1
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-start_number", str(s), "-i", f"{tmp}/%04d.png", "-frames:v", "1",
                            "-vf", f"tile={cols}x{rows}:padding=4:color=white", str(out / f"sheet_{n:02d}.png")], check=True)
    for it in items:
        k = max(i for i, t in enumerate(times) if t <= it[0] + 1e-6)
        index.append(f"{k // per + 1}\t{k % per + 1}\t{it[0]}\t{it[1]}\t{it[2]}\t{it[3]}")
    (out / "index.tsv").write_text("sheet\tcell\tt\tblock\ttype\ttext\n" + "\n".join(index) + "\n")
    print(f"{len(items)} texts, {len(times)} frames, {-(-len(times) // per)} sheets in {out}")


if __name__ == "__main__":
    main()
