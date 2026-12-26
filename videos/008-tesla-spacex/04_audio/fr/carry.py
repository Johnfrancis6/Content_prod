#!/usr/bin/env python3
"""French voice after lines were added to the script (v3): a line whose words did not change keeps its sound and moves with its English line;
a new or changed line is laid from a take of make_fr.py, no speed-up, no pitch shifter. (place.py makes the whole track from takes.)

    python3 carry.py TAKES_ROOT OLD_voice_fr.wav OLD_lines_fr.json OUT_DIR"""
import json
import sys
from pathlib import Path

import numpy as np
import soundfile as sf
from make_fr import script
from place import HERE, SR, lufs, tempo, trim

SEED = {'L02.01.01': 4242, 'L14.03.02': 1235}  # the only one that fits; the best words. Else 77
OWN = {'L01.04.03', 'L02.01.02', 'L02.01.03', 'L04.01.03', 'L04.01.05', 'L07.01.04', 'L10.02.03', 'L11.02.01', 'L14.03.02', 'L14.05.01'}  # new lines, and the men's replies (D-138)


def main(takes, old_wav, old_json, out):
    out = Path(out); out.mkdir(parents=True, exist_ok=True)
    y, sr = sf.read(old_wav); assert sr == SR; y = y if y.ndim == 1 else y[:, 0]
    B = json.loads((HERE.parent/'blocks.json').read_text()); E = [l for b in B['blocks'] for l in b['lines']]; total = B['running_time_s']
    was = {q['text']: q for q in json.loads(Path(old_json).read_text())['lines']}; fr = {q['id']: q for q in script()}
    rms = lambda v: np.sqrt(np.mean(v[np.abs(v) > .01]**2))
    level = np.median([rms(y[int(q['start']*SR):int(q['end']*SR)]) for q in was.values()])
    voice, rows, prev = np.zeros(int(total*SR)), [], -1
    for i, l in enumerate(E):
        x = fr[l['id']]; q = was.get(x['text']); nxt = E[i+1]['start'] if i+1 < len(E) else total
        if q and l['id'] not in OWN:
            a, b = q['start'], q['end']; z = y[max(int((a-.03)*SR), 0):int((b+.06)*SR)].copy(); f = SR//100
            z[:f] *= np.linspace(0, 1, f); z[-f:] *= np.linspace(1, 0, f); s = l['start']+a-q['en_start']-(.03 if a >= .03 else 0); row = {**q, 'take': 'v1'}
            row['sentences'] = [round(t-q['en_start']+l['start'], 3) for t in q['sentences']]
        else:
            seed = SEED.get(l['id'], 77); z = tempo(trim(sf.read(str(Path(takes)/f"s{seed}/{l['id']}.wav"))[0]), 1, x['up']); g = level/rms(z); z = z*g; z *= min(1, 1.35/np.abs(z).max())  # peaks: the limiter of the final mix, as in place.py
            s = max(l['start'], prev+.1); row = {'voice': x['ref'].replace('NARRATOR_FR_', 'N:'), 'text': x['text'], 'rate': 1.0, 'wer': json.loads((Path(takes)/f's{seed}/checks.json').read_text())[l['id']]['wer'], 'take': f's{seed}', 'sentences': [round(s, 3)], 'aligned': False, 'gain_db': round(20*float(np.log10(g)), 1)}
        j = int(s*SR); e = s+len(z)/SR; voice[j:j+len(z)] += z[:len(voice)-j]
        if s < prev-.05 or e > nxt+.05: print('tight:', l['id'], round(s-prev, 2), round(nxt-e, 2))
        rows.append({'id': l['id'], **{k: v for k, v in row.items() if k != 'id'}, 'start': round(s, 3), 'end': round(e, 3), 'en_start': round(l['start'], 3)}); prev = e
    sf.write(out/'voice_fr.wav', voice, SR, subtype='FLOAT')
    (HERE/'lines_fr.json').write_text(json.dumps({'total_s': round(len(voice)/SR, 3), 'lines': rows}, indent=1, ensure_ascii=False)+'\n')
    print(len(rows), 'lines,', sum(r['take'] != 'v1' for r in rows), 'new;', lufs(out/'voice_fr.wav'), 'LUFS')


main(*sys.argv[1:5])
