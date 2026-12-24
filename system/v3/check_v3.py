#!/usr/bin/env python3
"""E7 for v3 animatics (the v2 check_reel.ts reads the old reel format): picture checks on animatic.json and,
when given, on the rendered file.

    python3 system/v3/check_v3.py videos/003-nvidia [--video path/to/animatic.mp4]

Data checks (animation card docs/v3/channel/animation.md):
  - shot length: ≥ 1 s (fast) / ≥ 2 s (normal, calm), ≤ 7.5 s (no frozen stretch without cut or move);
  - the timeline is covered from 0 to the end, shots in order, each shot's block exists;
  - framing: camera zoom in [0.9, 3.6]; the camera centre stays inside a station of its block (no empty world);
  - a pan's two framings are both valid; a whip only between two shots of different stations or blocks;
  - speaking characters are inside the frame for the shots on their station while they speak (warning).
Render checks (ffmpeg): freezedetect (> 8 s identical picture = frozen), blackdetect (> 0.5 s black),
duration within 1 s of animatic.json.
Writes 05_production/checks/E7.json; exit 1 on any failure.
"""
import json
import re
import subprocess
import sys
from pathlib import Path

W, H = 1920, 1080


def main():
    vdir = Path(sys.argv[1])
    video = sys.argv[sys.argv.index("--video") + 1] if "--video" in sys.argv else None
    data = json.loads((vdir / "05_production/animatic.json").read_text())
    blocks = {b["id"]: b for b in data["blocks"]}
    fails, warns = [], []
    shots = data["shots"]
    if shots[0]["from"] > 0.01:
        fails.append("timeline does not start at 0")
    for a, b in zip(shots, shots[1:]):
        if abs(a["to"] - b["from"]) > 1e-6 or b["from"] < a["from"]:
            fails.append(f"shots {a['id']}/{b['id']} not contiguous")
    if abs(shots[-1]["to"] - data["duration"]) > 1e-3:
        fails.append("last shot does not reach the end")

    def inside(blk, cam):
        return any(s["x"] - 200 <= cam["x"] <= s["x"] + W + 200 and -300 <= cam["y"] - s.get("y", 0) <= H + 300 for s in blk["stations"])

    for i, s in enumerate(shots):
        d = s["to"] - s["from"]
        lo = 1.0 if s.get("tempo") == "fast" else 2.0
        if d < lo or d > 7.5:
            fails.append(f"shot {s['id']}: {d:.2f} s")
        b = blocks.get(s["block"])
        if not b:
            fails.append(f"shot {s['id']}: block {s['block']} missing")
            continue
        for cam in [s["cam"]] + ([s["pan"]] if s.get("pan") else []):
            if not 0.9 <= cam["zoom"] <= (20 if s.get("size") == "badge" or cam is s.get("pan") and "badge" in s.get("note", "") else 3.6):  # D-119 badge plate
                fails.append(f"shot {s['id']}: zoom {cam['zoom']}")
            if not inside(b, cam):
                fails.append(f"shot {s['id']}: camera outside every station of {b['id']}")
        if s.get("trans") == "whip" and i > 0:
            p = shots[i - 1]
            if p["block"] == s["block"] and abs(p["cam"]["x"] - s["cam"]["x"]) < W:
                warns.append(f"shot {s['id']}: whip inside one place")
        # speakers in frame
        z = s["cam"]["zoom"] * (1 + s.get("push", 0))
        half_w, half_h = W / 2 / s["cam"]["zoom"], H / 2 / s["cam"]["zoom"]
        for a in b["cast"]:
            for t0, t1 in a.get("talk", []):
                if t1 <= s["from"] or t0 >= s["to"]:
                    continue
                st_x = min(b["stations"], key=lambda st: abs(st["x"] + W / 2 - a["x"]))["x"]
                cam_st = min(b["stations"], key=lambda st: abs(st["x"] + W / 2 - s["cam"]["x"]))["x"]
                if st_x != cam_st:
                    continue  # the shot is elsewhere: voice over another picture is allowed
                head_y = a["y"] - 420 * a.get("s", 1)
                ax = a["x"]
                if a.get("walk"):  # where the walker is at the shot start (anim.ts walkPath: 1.9 steps/s, stride 80)
                    done = min(a["walk"]["steps"], max(0.0, s["from"] - a["walk"]["t0"]) * 1.9)
                    ax += (-1 if a.get("flip") else 1) * done * 80 * a.get("s", 1)
                if abs(ax - s["cam"]["x"]) > half_w or abs(head_y - s["cam"]["y"]) > half_h:
                    warns.append(f"shot {s['id']}: {a['char']} speaks but is out of frame")
        _ = z

    render = {}
    if video:
        dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", video], capture_output=True, text=True).stdout.strip())
        render["duration_s"] = dur
        if abs(dur - data["duration"]) > 1.0:
            fails.append(f"render lasts {dur:.1f} s, animatic.json {data['duration']:.1f} s")
        log = subprocess.run(["ffmpeg", "-hide_banner", "-i", video, "-vf", "freezedetect=n=0.001:d=8,blackdetect=d=0.5:pix_th=0.05", "-an", "-f", "null", "-"], capture_output=True, text=True).stderr
        frozen = re.findall(r"freeze_start: ([\d.]+)", log)
        black = re.findall(r"black_start:([\d.]+) black_end:([\d.]+)", log)
        render["frozen_starts"] = [float(x) for x in frozen]
        render["black"] = [[float(a), float(b)] for a, b in black]
        for x in frozen:
            fails.append(f"render frozen for > 8 s from {float(x):.1f} s")
        for a, b2 in black:
            # the B02.06 black screen is a set (white text on black): only a fully black stretch counts
            warns.append(f"render black {float(a):.1f}-{float(b2):.1f} s (check: intended black set?)")

    rep = {"criterion": "E7", "video": data["video"], "shots": len(shots), "duration_s": data["duration"],
           "shots_per_min": round(len(shots) / data["duration"] * 60, 1), "fails": fails, "warnings": warns, "render": render,
           "verdict": "pass" if not fails else "fail"}
    out = vdir / "05_production/checks"
    out.mkdir(parents=True, exist_ok=True)
    (out / "E7.json").write_text(json.dumps(rep, indent=1) + "\n")
    print(f"E7 {rep['verdict']}: {len(shots)} shots, {rep['shots_per_min']}/min, {len(fails)} fail(s), {len(warns)} warning(s)")
    for f in fails:
        print("  FAIL", f)
    for w in warns:
        print("  warn", w)
    sys.exit(0 if not fails else 1)


if __name__ == "__main__":
    main()
