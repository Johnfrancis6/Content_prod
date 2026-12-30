"""Every sound of film v3 → its licence id. Writes licences_film_v3.md; fails if one is missing or not ok. Run with the Python of the sound mix."""
import ast, glob, json, re, sys
from pathlib import Path
R = Path(__file__).resolve().parents[3]; sys.path.insert(0, str(R / 'system/thumbs/film_013')); import sounds as s
d = json.load(open(R / 'channel/licences.json')); L = {x['id']: x for x in (d if isinstance(d, list) else next(v for v in d.values() if isinstance(v, list)))}; M = {'CHACHING': 'LIC-FS-0021'}
for f in [str(R / 'videos/008-tesla-spacex/06_sound/final_mix.py')] + sorted(glob.glob(str(R / 'videos/0*/06_sound/*.py'))):
    for m in re.findall(r"LIC\w*\s*=\s*(\{.*?\})", open(f).read(), re.S):
        try: M = {**{k: v for k, v in ast.literal_eval(m).items() if str(v).startswith('LIC-')}, **M}
        except Exception: pass
F = {}; K = {'KIT_PAP': 'LIC-OV-0007'}
for i, x in L.items():
    m = re.search(r', 0\d\d-[\w-]+(?: animatic| Shorts| animatic hook)? ([A-Z0-9]{2,}):|animatic(?: hook)?: ([A-Z]+)$|Shorts ([A-Z]+):', x['item'])
    if m: M.setdefault(next(g for g in m.groups() if g), i)
    m = re.match(r'(KIT_\w+) ([AB]):', x['item'])
    if m: K[m[1] + '_' + m[2]] = i
    m = re.search(r'Freesound (\d+)', x['item'])
    if m: F[m[1]] = i
U = {'1_calm': 'LIC-MUS-0001', '2_poised': 'LIC-MUS-0002', '3_playful': 'LIC-MUS-0003', '3_playful_alt': 'LIC-MUS-0004', '6_energy': 'LIC-MUS-0005'}; O = {}
for u in sorted({r[0] for v in s.FX.values() for r in v} | {a[0] for a in s.AMB}): b = u.split('/')[-1]; O[u] = F.get(b) if u[0] == 'n' else K.get(b.replace('_ov', '')) if u.startswith('kit') else M.get(b)
for m in s.MUS: O['music/' + m[0]] = U.get(m[0])
bad = [k for k, v in O.items() if not v or L[v]['status'] != 'ok']; Path(__file__).with_suffix('.md').write_text('# Sounds of film v3 and their licence (`channel/licences.json`)\n\n' + ''.join(f'- {k}: {v}\n' for k, v in O.items())); print(len(O), 'sounds; missing or not ok:', bad)
if '-v' in sys.argv: [print(k, v, L[v]['item'][:70]) for k, v in O.items() if v]
sys.exit(bool(bad))
