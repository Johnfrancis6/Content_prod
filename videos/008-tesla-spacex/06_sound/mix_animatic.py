#!/usr/bin/env python3
"""008 animatic v2: voice + music of the catalogue (D-137) + light recorded effects (D-130). A draft mix; the final one is block D's.

    python3 mix_animatic.py DIR OUT.wav      DIR: voice.wav, music/ (Drive channel/music/catalogue), sfx/ (Drive videos/006-openai/05_production/animatic/sfx),
                                             cta/ (Drive channel/cta/v1/snd: pop, click, ding, swoosh, blips, c1, c2)
Cues come from ../05_production/sound_events.tsv (a008.mjs data); a cue without a sound here is listed, not invented. Licences: LIC-MUS-*, LIC-FS-*, LIC-CTA-*."""
import json, re, subprocess, sys
from pathlib import Path
import numpy as np, soundfile as sf
HERE = Path(__file__).resolve().parent; SR = 48000
# one music per story turn, cut on the reveal (time in the film, s): start, end, track, fade out
BEDS = [(0.0, 25.2, '4_tension', .25), (33.2, 75.7, '3_playful', .5), (77.0, 99.7, '4_tension', .15), (109.0, 183.0, '3_playful', .8), (184.0, 228.0, '2_poised', 1.0),
        (237.3, 253.2, '4_tension', .15), (279.6, 309.8, '2_poised', .08), (327.0, 345.5, '2_poised', .8), (347.6, 388.4, '4_tension', .6), (389.6, 429.6, '2_poised', .12),
        (478.2, 484.1, '4_tension', .1), (512.8, 555.5, '1_calm', 1.5), (578.4, 588.2, '1_calm', .8)]
BED, LIFT = -32., 5.   # LUFS under the voice (-16), and how much it rises in a silence of 0.8 s or more
G, C, H = -21., -17., -13.  # peak dBFS: gestures, comic and calls, hits
CUES = [('two folders shut', 'SLAM', H, .8), ('chains snap', 'cta/c2', H, 2.9), ('metal strain', 'cta/c1', G, 1.2), ('building rises', 'STRETCH', G, .7), ('two lights', 'SWITCH', G, .5), ('soft descending', 'SLIDE', G, .8),
        ('soft hit', 'BOOM', H, 1.5), ('one low hit', 'BOOM', H, 1.5), ('one heavy copper hit', 'PING', H, 1.2), ('copper chain', 'KEYS', G, .8), ('calendar tick', 'PAGE', G, .4), ('ticks', 'PAGE', G, .4), ('pen on', 'CLICK', G, .3), ('pen put', 'CLICK', G, .3),
        ('chair folds', 'SUITCASE', G, .8), ('chair', 'CHAIR', G, 1.), ('handshake', 'POP', G, .4), ('gavel', 'HAMMER', H, .5), ('page turning', 'PAGE', G+3, .5), ('steps', 'STEPS', G, 1.4), ('he sits', 'STRETCHS', G, .5),
        ('sign drops', 'LID', G, .6), ('sign flips', 'WHOOSH', G, .6), ('case clicks', 'SUITCASE', G, .8), ('case shuts', 'SUITCASE', G, .8), ('party murmur', 'WALKCROWD', G-4, 3.), ('one bell', 'BELL', C, .9), ('doors open', 'DOOR', G, 1.),
        ('phone keys', 'TYPE', G, 2.), ('keys', 'KEYS', G, 1.), ('three small mines', 'cta/blips', C, .8), ('three little pops', 'cta/pop', C, .4), ('two puppets', 'cta/pop', C, .4), ('door', 'DOOR', G, 1.), ('chalk', 'SCRATCH', G, 1.2), ('rain', 'DRIP', G, 1.), ('dry leaves', 'WIND', G-2, 1.5),
        ('one small click', 'CLICK', C, .3), ('seat lamps', 'SWITCH', G, .4), ('price tag', 'ZIP', C, .8), ('drawer', 'SLIDE', G, .6), ('phones buzz', 'cta/blips', C, .8), ('notification', 'cta/ding', C, .9),
        ('cta pop', 'cta/pop', C, .5), ('cta click', 'cta/click', C, .4), ('cta swoosh', 'cta/swoosh', C, .7), ('cta blips', 'cta/blips', C, .8), ('cta bell', 'cta/ding', C, .9), ('pop', 'cta/pop', C, .4)]
REPEAT = {'three little pops': (0, .28, .56), 'three small mines': (0, .2), 'two puppets': (0, .12), 'phones buzz': (0, .84, 1.68), 'seat lamps': (0, .9, 1.9, 2.8), 'calendar ticks back': (0, .5, 1., 1.5, 2., 2.5), 'soft ticks forward': (0, .3, .6, .9), 'one gavel': (0, .6)}


def load(f):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(f), '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)


def lufs(f):
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', str(f), '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr)[-1])


def main(d, out):
    d = Path(d); voice = load(d/'voice.wav'); n = len(voice); mix = voice.copy()
    words = [w for l in json.loads((HERE.parent/'04_audio/words.json').read_text()).values() for w in l]
    talk = np.ones(n // 480 + 1)                                   # 1 = voice, 0 = a silence of 0.8 s or more
    ends = [0.] + [w[2] for w in words]; starts = [w[1] for w in words] + [n/SR]
    for a, b in zip(ends, starts):
        if b-a >= .8: talk[int((a+.15)*100):int((b-.15)*100)] = 0
    k = np.ones(30)/30; talk = np.convolve(talk, k, 'same'); env = np.interp(np.arange(n), np.arange(len(talk))*480, 10**((LIFT*(1-talk))/20))
    cache = {}
    for a, b, name, fo in BEDS:
        f = d/'music'/f'{name}.mp3'
        if name not in cache: cache[name] = (load(f), lufs(f))
        y, l = cache[name]; m = int((b-a)*SR); x = 2*SR; seg = y[:m]
        while len(seg) < m:                                        # loop with a 2 s cross-fade
            r = np.linspace(0, 1, x)[:, None]; seg = np.concatenate([seg[:-x], seg[-x:]*np.sqrt(1-r)+y[:x]*np.sqrt(r), y[x:]])
        seg = seg[:m]*10**((BED-l)/20); fi = int(.05*SR if a == 0 else .4*SR); o = int(fo*SR)
        seg[:fi] *= np.linspace(0, 1, fi)[:, None]; seg[-o:] *= np.linspace(1, 0, o)[:, None]; i = int(a*SR); seg = seg[:n-i]
        mix[i:i+len(seg)] += seg*env[i:i+len(seg), None]
    none, done = [], 0
    for row in (HERE.parent/'05_production/sound_events.tsv').read_text().splitlines()[1:]:
        t, _, what = row.split('\t'); hit = next((c for c in CUES if c[0] in what), None)
        if not hit: none.append(what); continue
        _, name, peak, length = hit; y = load(d/((name if '/' in name else 'sfx/'+name)+'.mp3'))
        e = np.abs(y).max(1); s = int(np.argmax(e > e.max()*.05)); y = y[s:s+int(length*SR)]; y = y*10**(peak/20)/np.abs(y).max(); f = min(int(.08*SR), len(y)//2); y[-f:] *= np.linspace(1, 0, f)[:, None]
        for q in next((v for r, v in REPEAT.items() if r in what), (0,)):
            i = int((float(t)+q)*SR); z = y[:max(0, n-i)]; mix[i:i+len(z)] += z; done += 1
    sf.write(str(d/'mix_raw.wav'), mix, SR, subtype='FLOAT')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(d/'mix_raw.wav'), '-af', 'volume=2dB,alimiter=limit=0.84:level=false', '-ar', str(SR), '-c:a', 'pcm_s16le', str(out)], check=True)
    print(done, 'effects; no sound for:', sorted(set(none))); print('mix', lufs(out), 'LUFS')


main(*sys.argv[1:3])
