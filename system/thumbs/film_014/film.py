"""Frames + locked voice -> animatic, and the contact sheets.
film.py film FRAMES VOICE OUT.mp4 [START END]   960x540, 30/s, voice from START
film.py cuts OUT.jpg WORK          last picture | first picture of every passage (new place or page), with its link
film.py watch FRAMES OUT_PREFIX STEP   pictures at regular times, to watch without sound"""
import json, subprocess, sys, glob, os, shutil
from pathlib import Path
H = Path(__file__).parent; D = H.parents[2] / 'videos/014-uber-price/05_production'; run = lambda *a: subprocess.run([str(x) for x in a], check=True)
FONT = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
def film(F, voice, out, a=0, b=597.834):
    a, b = float(a), float(b); n0, n1 = round(a * 30), round(b * 30)
    miss = [n for n in range(n0, n1) if not os.path.exists(f'{F}/f{n:05d}.jpg')]
    if miss: raise SystemExit(f'{len(miss)} frames missing, first {miss[0]}')
    run('ffmpeg', '-v', 'error', '-y', '-framerate', 30, '-start_number', n0, '-i', f'{F}/f%05d.jpg', '-ss', a, '-t', b - a, '-i', voice, '-frames:v', n1 - n0, '-vf', 'scale=in_range=pc:out_range=tv', '-c:v', 'libx264', '-preset', 'medium', '-crf', 21, '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out)
def cuts(out, work, upto=1e9):
    from PIL import Image, ImageDraw, ImageFont
    os.makedirs(work, exist_ok=True); P = json.load(open(D / 'transitions.json')); L = [p for p in P[1:] if p['type'] != 'cut' and p['at'] < float(upto)]; run('node', H / 'engine.mjs', work, ','.join(f'{(round(p["at"] * 30) + k) / 30:.4f}' for p in L for k in (-1, {'page': 26, 'fade': 12}.get(p['type'], 0)))); f = ImageFont.truetype(FONT, 17); cols = 3; cw, ch = 660, 236
    S = Image.new('RGB', (cols * cw, -(-len(L) // cols) * ch), 'white'); d = ImageDraw.Draw(S)
    for i, p in enumerate(L):
        n = round(p['at'] * 30); x, y = i % cols * cw, i // cols * ch; m = n + {'page': 26, 'fade': 12}.get(p['type'], 0)
        for k, q in enumerate((n - 1, m)): S.paste(Image.open(f'{work}/f{q:05d}.jpg').resize((320, 180)), (x + 6 + k * 326, y + 50))
        d.text((x + 6, y + 4), f"{int(p['at'] // 60)}:{p['at'] % 60:05.2f}  {p['type'].upper()}  {p['from']} > {p['to']}", 'black', font=f); d.text((x + 6, y + 26), p['link'][:70], '#a03020', font=ImageFont.truetype(FONT, 14))
    S.save(out, quality=88)
def watch(F, pre, step):
    from PIL import Image, ImageDraw, ImageFont
    N = sorted(glob.glob(f'{F}/*.jpg')); step = round(float(step) * 30); L = [p for p in N if int(Path(p).stem[1:]) % step == 0]; f = ImageFont.truetype(FONT, 20)
    for s in range(0, len(L), 30):
        S = Image.new('RGB', (5 * 400, 6 * 225), 'white'); d = ImageDraw.Draw(S)
        for i, p in enumerate(L[s:s + 30]): x, y = i % 5 * 400, i // 5 * 225; S.paste(Image.open(p).resize((396, 223)), (x, y)); t = int(Path(p).stem[1:]) / 30; d.rectangle((x, y, x + 74, y + 24), 'black'); d.text((x + 4, y), f'{int(t // 60)}:{t % 60:04.1f}', 'white', font=f)
        S.save(f'{pre}_{s // 30 + 1:02d}.jpg', quality=85)
globals()[sys.argv[1]](*sys.argv[2:])
