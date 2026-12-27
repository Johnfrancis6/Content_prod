#!/usr/bin/env python3
"""Effect coverage of a film (D-145): stretches with no sound effect, and the lines of code where something appears.

    python3 system/sound_v3/coverage.py videos/<id> [MAX_GAP=6]
Reads 05_production/sound_events.tsv and system/remotion/src/v<NNN>/. It lists; the session looks at each stretch (stills every 0.5 s)
and gives every appearance, writing, contact or fall a cue, or a reason to stay silent."""
import json, re, sys
from pathlib import Path
v = Path(sys.argv[1]); top = float(sys.argv[2]) if len(sys.argv) > 2 else 6.; root = Path(__file__).resolve().parents[2]
t = sorted(float(l.split('\t')[0]) for l in (v/'05_production/sound_events.tsv').read_text().splitlines()[1:] if l.strip())
end = float(json.loads((v/'05_production/animatic.json').read_text())['duration']); mm = lambda s: f'{int(s//60)}:{s%60:04.1f}'
gaps = [(a, b) for a, b in zip([0.]+t, t+[end]) if b-a > top]
print(f'{len(t)} effects, {len(t)/end*60:.1f} per minute; {len(gaps)} stretches over {top:g} s without an effect ({sum(b-a for a, b in gaps):.0f} s of {end:.0f})')
for a, b in gaps: print(f'  {mm(a)} to {mm(b)}  {b-a:.1f} s')
crowd = [a for a, b in zip(t, t[2:]) if b-a < 1]; print('too dense (3 effects within 1 s):', ', '.join(map(mm, crowd)) or 'none')
src = root/'system/remotion/src'/f'v{v.resolve().name[:3]}'
for f in sorted(src.glob('*.tsx')):
    n = sum(len(re.findall(r'\bpop\(|<Label|<Paper|sign=|pathLength', l)) for l in f.read_text().splitlines())
    if n: print(f'  {f.name}: {n} places where something may pop, write or draw')
