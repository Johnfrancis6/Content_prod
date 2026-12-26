#!/usr/bin/env python3
"""Sound of the 008 Shorts (D-139): the film's own voice, cut like the picture, one unbroken music, the film's effects of those passages, the call's three sounds.
    python3 shorts_mix.py DIR OUTDIR      DIR as for final_mix.py; reads system/remotion/src/v008/shorts.json; writes S1.wav, S2.wav, S3.wav"""
import json, subprocess, sys
from pathlib import Path
import numpy as np, soundfile as sf
from final_mix import BED, CUES, HERE, REPEAT, SR, load, lufs
MUSIC = {'S1': '3_playful', 'S2': '3_playful', 'S3': '4_tension'}


def main(d, out):
    d, out = Path(d), Path(out); out.mkdir(exist_ok=True); voice = load(d/'voice.wav'); ev = [r.split('\t') for r in (HERE.parent/'05_production/sound_events.tsv').read_text().splitlines()[1:]]
    for s in json.loads((HERE.parents[2]/'system/remotion/src/v008/shorts.json').read_text()):
        n = round(sum(b-a for a, b in s['pieces'])*SR); mix = np.zeros((n+SR, 2)); at = 0.; f = int(.012*SR)
        def put(name, t, length, peak):
            y = load(d/((name if '/' in name else 'sfx/'+name)+'.mp3')); e = np.abs(y).max(1); k = int(np.argmax(e > e.max()*.05)); y = y[k:k+int(length*SR)]*10**(peak/20)/e.max(); q = min(int(.08*SR), len(y)//2); y[-q:] *= np.linspace(1, 0, q)[:, None]
            i = int(t*SR); y = y[:max(0, len(mix)-i)]; mix[i:i+len(y)] += y
        for a, b in s['pieces']:
            v = voice[int(a*SR):int(b*SR)].copy(); v[:f] *= np.linspace(0, 1, f)[:, None]; v[-f:] *= np.linspace(1, 0, f)[:, None]; i = int(at*SR); mix[i:i+len(v)] += v
            for t, _, what in ev:
                hit = next((c for c in CUES if c[0] in what), None)
                if hit and a <= float(t) < b:
                    for q in next((v for r, v in REPEAT.items() if r in what), (0,)): put(hit[1], at+float(t)-a+q, min(hit[3], max(.1, b-float(t))), hit[2])
            at += b-a
        for name, q, ln in (('cta/pop', 0, .5), ('cta/click', 1.3, .4), ('cta/ding', 1.5, .9)): put(name, s['call']+q, ln, -19.)
        m = d/'music'/f"{MUSIC[s['id']]}.mp3"; y = load(m); assert len(y) >= n, 'music shorter than the Short'
        y = y[:n]*10**((BED+4-lufs(m))/20); o = int(.35*SR); y[-o:] *= np.linspace(1, 0, o)[:, None]; mix[:n] += y
        raw = out/f"{s['id']}_raw.wav"; sf.write(str(raw), mix[:n], SR, subtype='FLOAT')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(raw), '-af', f'volume={-14.2-lufs(raw):.2f}dB,alimiter=limit=0.84:level=false', '-ar', str(SR), '-c:a', 'pcm_s16le', str(out/f"{s['id']}.wav")], check=True); raw.unlink()
        print(s['id'], round(n/SR, 2), 's', lufs(out/f"{s['id']}.wav"), 'LUFS')


main(*sys.argv[1:3])
