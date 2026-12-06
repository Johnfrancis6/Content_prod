#!/usr/bin/env python3
"""A3 story reel board (stage 06): the HTML board for Franco and the Git record 05_production/storyreel.json.

    python3 system/remotion/src/reel/make_board.py --video videos/001-nvidia \
        --reel system/remotion/src/reel/reel_001-nvidia.json --stills DIR_OF_PNG --version 1 \
        --render FILE.mp4 --render-s 900 --out DIR

Stills: one PNG per block, in block order (`remotion render src/index.ts ReelStills DIR --sequence`), named
element-NN.png by Remotion; they are copied to OUT/stills/<block>.png. The board (board.html, French labels
for Franco, script text in English) shows per block: time on the reel, the still, where and set, every line
with its speaker and facts, the figures on screen with their values and sources, sensitive facts, the
reconstruction card. Everything comes from the reel data (script.json, facts.json): nothing is authored here.
Writes OUT/board.html, OUT/stills/ and VIDEO/05_production/storyreel.json (formats.md; T1r reads it).
"""
import argparse, datetime as dt, html, json, re, shutil, subprocess
from pathlib import Path

SET_FR = {"hook": "crochet (provisoire)", "workshop": "atelier", "room": "pièce", "lowtable": "table basse", "longtable": "longue table",
          "diner": "diner", "bedroom": "chambre", "counter": "comptoir", "stage": "scène", "street": "rue", "document": "document",
          "curve": "courbe", "figure": "compteur", "bars": "barres", "flow": "flux d'argent", "map": "carte"}


def mmss(s):
    s = int(round(s))
    return f"{s // 60}:{s % 60:02d}"


def probe(path):
    out = subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "stream=width,height:format=duration",
                                   "-of", "json", str(path)])
    j = json.loads(out)
    st = next(x for x in j["streams"] if "width" in x)
    return st["width"], st["height"], float(j["format"]["duration"])


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--video", required=True)
    ap.add_argument("--reel", required=True)
    ap.add_argument("--stills", required=True)
    ap.add_argument("--version", type=int, required=True)
    ap.add_argument("--render", help="the rendered MP4 (for its size and duration)")
    ap.add_argument("--render-s", type=float, help="measured wall time of the render")
    ap.add_argument("--drive", help="Drive folder of this reel version, relative to the video (default storyreel/vN)")
    ap.add_argument("--out", required=True)
    a = ap.parse_args()
    video, out = Path(a.video), Path(a.out)
    reel = json.loads(Path(a.reel).read_text(encoding="utf-8"))
    script = json.loads((video / "02_story/script.json").read_text(encoding="utf-8"))
    fps, drive = reel["fps"], a.drive or f"storyreel/v{a.version}"
    (out / "stills").mkdir(parents=True, exist_ok=True)

    pngs = sorted(Path(a.stills).glob("*.png"), key=lambda p: int(re.findall(r"\d+", p.stem)[-1]))
    if len(pngs) != len(reel["blocks"]):
        raise SystemExit(f"{len(pngs)} stills for {len(reel['blocks'])} blocks")
    rows, rec = [], []
    for b, png in zip(reel["blocks"], pngs):
        shutil.copyfile(png, out / "stills" / f"{b['id']}.png")
        f0, f1 = b["from"] / fps, b["to"] / fps
        lines = "".join(
            f"<li><b>{html.escape(l['speaker'])}</b> <span class=t>{mmss(l['from'] / fps)}</span> {html.escape(l['text'])}"
            + (f" <span class=f>[{', '.join(l['facts'])}]</span>" if l["facts"] else "") + "</li>" for l in b["lines"])
        shows = "".join(
            "<li>" + html.escape(x["text"]) + "".join(
                f"<br><span class=f>{f['id']}: {html.escape(str(f.get('value')))} {html.escape(f.get('unit') or '')} · "
                f"{html.escape((f.get('claim') or '')[:90])} · {html.escape(f.get('publisher') or '')}"
                + (" · <b class=s>sensible</b>" if f.get("risk") == "sensitive" else "") + "</span>"
                for f in x["facts"]) + "</li>" for x in b["show"])
        scenes = " → ".join(f"{SET_FR.get(sc['set'], sc['set'])} ({', '.join(sc['who']) or 'personne'})" for sc in b.get("scenes", []))
        flags = []
        if b["sensitive"]:
            flags.append(f"<span class=s>⚠ faits sensibles : {', '.join(b['sensitive'])}</span>")
        if b["reconCard"]:
            flags.append(f"<span class=r>carte : {html.escape(b['reconCard'])}</span>")
        if b["silence_s"]:
            flags.append(f"<span class=q>silence {b['silence_s']} s · {html.escape(' · '.join(b['sound']))}</span>")
        rows.append(f"""<tr id="{b['id']}"><td class=id><b>{b['id']}</b><br>{b['section']}<br><span class=t>{mmss(f0)}–{mmss(f1)}</span>
<br><small>{f1 - f0:.1f} s</small></td>
<td class=img><a href="stills/{b['id']}.png"><img src="stills/{b['id']}.png" loading=lazy></a></td>
<td><div class=w>{html.escape(b['sectionTitle'])} — {html.escape(b['context'])}</div>
<div><i>où :</i> {html.escape(b['where'])}<br><i>décor provisoire :</i> {scenes} · <i>année des looks :</i> {b['year']}</div>
<div>{' · '.join(flags)}</div><ul>{lines}</ul>{f'<ul class=show>{shows}</ul>' if shows else ''}</td></tr>""")
        rec.append({"id": b["id"], "from_s": round(f0, 3), "to_s": round(f1, 3), "still": f"{drive}/stills/{b['id']}.png",
                    "set": b["set"], **({"sensitive": b["sensitive"]} if b["sensitive"] else {})})

    total = reel["total"] / fps
    page = f"""<!DOCTYPE html><html lang=fr><head><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Story reel v{a.version} — {reel['video']}</title>
<style>body{{font:15px/1.4 Inter,system-ui,sans-serif;margin:24px;background:#f4f1ea;color:#1d1d1d}}h1{{margin:0 0 4px}}
table{{border-collapse:collapse;width:100%}}td{{border-top:1px solid #ccc;padding:10px;vertical-align:top}}td.id{{width:90px}}td.img{{width:480px}}
img{{width:480px;border:1px solid #999}}.t{{color:#666;font-variant-numeric:tabular-nums}}.f{{color:#555;font-size:13px}}.s{{color:#b3261e}}
.r{{color:#5b3b1a}}.q{{color:#1f6f7a}}.w{{font-weight:600}}ul{{margin:6px 0;padding-left:18px}}ul.show{{color:#333;font-size:14px}}
@media(max-width:900px){{body{{margin:12px}}tr{{display:block;border-top:1px solid #ccc}}td{{display:block;border:0;padding:6px 0;width:auto!important}}img{{width:100%}}}}</style></head><body>
<h1>Story reel v{a.version} — {reel['video']} (script v{reel['scriptVersion']})</h1>
<p>Look {reel['look']} (D-58) · minutage : {html.escape(reel['timing'])} · durée {mmss(total)} · {len(reel['blocks'])} blocs ·
voix de travail (jamais publiées) · décors provisoires dessinés en code, remplacés à l'étape 08 · le crochet est une image provisoire (D-55).</p>
<table>{''.join(rows)}</table></body></html>"""
    (out / "board.html").write_text(page, encoding="utf-8")

    render = {"file": f"{drive}/story_reel_v{a.version}.mp4", "width": 960, "height": 540, "fps": fps, "seconds": round(total, 3),
              "date": dt.date.today().isoformat()}
    if a.render:
        w, h, d = probe(a.render)
        render.update(width=w, height=h, seconds=round(d, 3), size_bytes=Path(a.render).stat().st_size)
    if a.render_s:
        render["render_s"] = a.render_s
    look = reel["look"]
    doc = {"video": reel["video"], "version": a.version, "script_version": script["version"], "look": look, "timing": reel["timing"],
           "render": render, "board": f"{drive}/board.html", "blocks": rec}
    (video / "05_production" / "storyreel.json").write_text(json.dumps(doc, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"board {out / 'board.html'}: {len(rows)} blocks; record {video / '05_production/storyreel.json'}")


if __name__ == "__main__":
    main()
