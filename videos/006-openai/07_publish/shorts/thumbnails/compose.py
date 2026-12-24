#!/usr/bin/env python3
"""Shorts thumbnails of 006: title, logos and figures laid on Franco's Gemini images (D-102: retouch only), 2160 x 3840.

    python3 compose.py SRC_DIR OUT_DIR      SRC_DIR holds S1_gemini.png … S6_gemini.png (756 x 1344, Drive thumbnails/src/)
Coordinates are in source pixels. Rendered by Chromium (playwright for node, pre-installed).
"""
import base64
import io
import json
import re
import subprocess
import sys
from pathlib import Path

from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parents[5]
SRC, OUT = Path(sys.argv[1]).resolve(), Path(sys.argv[2]).resolve()
FONT = "/usr/share/fonts/opentype/inter/InterDisplay-Black.otf"
BRANDS = (ROOT / "system/remotion/src/characters/company.tsx").read_text(encoding="utf-8")  # marks: LIC-LOGO-0001
MARK = {b: re.search(rf"  {b}: .*?mark: (<path .*?/>)", BRANDS).group(1) for b in ("openai", "anthropic")}
W, H, Y = 756, 1344, "#ffd91a"


def text(t, x, y, size, fill="#fff", rot=0, stroke=0.17, skew=0, ink="#120d0d", shadow=True):
    sh = 'filter="url(#s)"' if shadow else ""
    return (f'<text transform="translate({x} {y}) rotate({rot}) skewX({skew})" text-anchor="middle" font-size="{size}" fill="{fill}" stroke="{ink}" '
            f'stroke-width="{size * stroke:.1f}" stroke-linejoin="round" paint-order="stroke" letter-spacing="{-size * 0.02:.1f}" word-spacing="{size * 0.09:.1f}" {sh}>{t}</text>')


def logo(b, x, y, size, rot=0, skew=0):
    return f'<g transform="translate({x} {y}) rotate({rot}) skewY({skew}) scale({size / 24}) translate(-12 -12)">{MARK[b]}</g>'


def tile(b, x, y, size, rot=0):
    r = size / 2
    return (f'<g transform="translate({x} {y}) rotate({rot})"><rect x="{-r}" y="{-r}" width="{size}" height="{size}" rx="{size * .2}" fill="#fff" stroke="#120d0d" stroke-width="5"/>'
            f'{logo(b, 0, 0, size * .66)}</g>')


ART = {
 1: text("OVERTAKEN?", 372, 232, 108) + logo("anthropic", 542, 349, 50, 1),
 2: text("−11%", 366, 200, 196, "#ff4b3e") + text("IN 2 DAYS", 366, 312, 112) + logo("anthropic", 478, 712, 90, 12) + text("$2T", 448, 848, 98, "#120d0d", 12, 0, shadow=False),
 3: text("$1 IN", 366, 172, 142) + text("$2.60 OUT", 366, 306, 132, Y) + text("$1", 572, 772, 100, "#7a4a00", -4, 0, shadow=False),
 4: text("“CLEARLY", 372, 236, 118) + text("DISHONEST”", 372, 368, 104, Y),
 5: text("WHO’S", 366, 212, 158) + text("RIGHT?", 366, 368, 168, Y) + tile("anthropic", 168, 470, 92, 5) + tile("anthropic", 590, 470, 92, -5),
 6: text("NON-", 372, 190, 150) + text("PROFIT?", 372, 330, 150, "#ff3b2e") + logo("openai", 498, 1186, 64, 4) + text("DONATIONS", 496, 1264, 36, "#120d0d", 4.5, 0, shadow=False),
}
OUT.mkdir(parents=True, exist_ok=True)
jobs = []
for n, art in ART.items():
    big = Image.open(SRC / f"S{n}_gemini.png").convert("RGB").resize((2160, 3840), Image.LANCZOS)  # the chat sends 756 px copies
    buf = io.BytesIO()
    big.filter(ImageFilter.UnsharpMask(radius=4, percent=70, threshold=2)).save(buf, "PNG")
    img = base64.b64encode(buf.getvalue()).decode()
    font = base64.b64encode(Path(FONT).read_bytes()).decode()
    page = OUT / f".S{n}.html"
    page.write_text(f"""<!doctype html><meta charset=utf-8><style>@font-face{{font-family:T;src:url(data:font/otf;base64,{font})}}body{{margin:0}}text{{font-family:T}}</style>
<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 {W} {H}" style="display:block"><defs><filter id="s" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="7" stdDeviation="5" flood-opacity=".45"/></filter></defs>
<image href="data:image/png;base64,{img}" width="{W}" height="{H}"/>{art}</svg>""", encoding="utf-8")
    jobs.append([str(page), str(OUT / f"S{n}_thumb.png")])
subprocess.run(["node", "-e", """const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:2});
for(const [h,o] of JSON.parse(process.argv[1])){await p.goto('file://'+h);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(200);await p.screenshot({path:o});}await b.close()})()""", json.dumps(jobs)], check=True)
for h, _ in jobs:
    Path(h).unlink()
