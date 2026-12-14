#!/usr/bin/env python3
"""Visual regression of the character base (session 14, D-92).

Renders the line-up and every character sheet, shrinks them to 480×270 and compares them with the
references in system/characters/ref/. A change to the parts that alters an existing character fails here.
  check_sheets.py            compare (exit 1 if any sheet differs: PSNR < 50 dB; an unchanged render gives 99)
  check_sheets.py --update   write new references (only after Franco's OK on a deliberate change; bump the version)
Takes ≈ 4 s per sheet on 4 CPU.
"""
import json, math, subprocess, sys, tempfile
from pathlib import Path
from PIL import Image, ImageChops, ImageStat

ROOT = Path(__file__).resolve().parents[2]
REM = ROOT / "system/remotion"
REF = Path(__file__).resolve().parent / "ref"
SIZE = (480, 270)

def ids():
    data = json.loads((REM / "src/characters/characters.json").read_text())
    return ["CastLineup"] + [f"CastSheet-{c['id']}" for c in data["characters"]]

def psnr(a, b):
    diff = ImageChops.difference(a, b)
    mse = sum(v ** 2 for v in ImageStat.Stat(diff).rms) / 3
    return 99.0 if mse == 0 else 20 * math.log10(255 / math.sqrt(mse))

def main():
    update = "--update" in sys.argv
    REF.mkdir(exist_ok=True)
    bad = 0
    with tempfile.TemporaryDirectory() as tmp:
        for cid in ids():
            out = Path(tmp) / f"{cid}.png"
            subprocess.run(["npx", "remotion", "still", "src/characters/index.ts", cid, str(out), "--log=error"], cwd=REM, check=True)
            img = Image.open(out).convert("RGB").resize(SIZE, Image.LANCZOS)
            ref = REF / f"{cid}.png"
            if update or not ref.exists():
                img.save(ref, optimize=True)
                print(f"ref   {cid}")
                continue
            p = psnr(img, Image.open(ref).convert("RGB"))
            ok = p >= 50
            bad += not ok
            print(f"{'ok  ' if ok else 'DIFF'}  {cid}  PSNR {p:.1f} dB")
    if bad:
        print(f"{bad} sheet(s) changed: an existing character looks different. Fix the part, or get Franco's OK, bump the version and run --update.")
    return 1 if bad else 0

if __name__ == "__main__":
    sys.exit(main())
