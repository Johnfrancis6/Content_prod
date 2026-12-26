#!/usr/bin/env python3
"""008 final mix: voice + 4 catalogue tracks (D-137) + ambiences + light recorded effects (D-130), and sound.plan.json.

    python3 final_mix.py DIR OUT.wav [VOICE]   VOICE: file in DIR, default voice.wav (voice_fr.wav for the French track: same picture, music dips on ITS words)
DIR: voice.wav, voice_fr.wav, music/ (Drive channel/music/catalogue), sfx/ (Drive videos/006-openai/05_production/animatic/sfx), cta/ (Drive channel/cta/v1/snd),
     amb/ (Drive videos/008-tesla-spacex/06_sound/amb)
Cues come from ../05_production/sound_events.tsv (a008.mjs data); a cue without a sound here is listed, not invented."""
import json, re, subprocess, sys
from pathlib import Path
import numpy as np, soundfile as sf
HERE = Path(__file__).resolve().parent; SR = 48000
# one music per story turn, cut on the reveal (time in the film, s): start, end, track, fade out
BEDS = [(0.0, 25.2, '4_tension', .25), (33.2, 75.7, '3_playful', .5), (77.0, 99.7, '4_tension', .15), (109.0, 183.0, '3_playful', .8), (184.0, 228.0, '2_poised', 1.0),
        (237.3, 253.2, '4_tension', .15), (279.6, 309.8, '2_poised', .08), (327.0, 345.5, '2_poised', .8), (347.6, 388.4, '4_tension', .6), (389.6, 429.6, '2_poised', .12),
        (478.2, 484.1, '4_tension', .1), (512.8, 555.5, '1_calm', 1.5), (578.4, 588.2, '1_calm', .8), (591.8, 601.4, '1_calm', 2.5)]
BED, LIFT = -32., 5.   # LUFS under the voice (-16), and how much it rises in a silence of 0.8 s or more
# one ambience per place, steady part [from, length] of the file (s); -26 LU under the voice
AMBL = -42.
AMB = [(0, 25.2, 'ROOM'), (25.2, 31.0, 'HALL'), (31.0, 76.4, 'ROOM'), (76.4, 108.2, 'COURT'), (108.2, 163.3, 'ROOM'), (163.3, 183.3, 'MURMUR'), (183.3, 211.7, 'BIRDS'), (218.0, 253.4, 'ROOM'),
       (253.4, 270.4, 'HALL'), (270.4, 354.0, 'ROOM'), (354.0, 381.5, 'RAIN'), (381.5, 388.8, 'HALL'), (388.8, 455.6, 'ROOM'), (455.6, 478.2, 'MURMUR'), (478.2, 512.5, 'ROOM'), (512.5, 573.5, 'HALL'), (573.5, 601.4, 'ROOM')]
PART = {'ROOM': (2, 60), 'HALL': (2, 98), 'COURT': (10, 90), 'MURMUR': (6, 30), 'BIRDS': (2, 58), 'RAIN': (2, 33)}
LIC = {'1_calm': 'LIC-MUS-0001', '2_poised': 'LIC-MUS-0002', '3_playful': 'LIC-MUS-0003', '4_tension': 'LIC-PIX-0002', 'BELL': 'LIC-FS-0052', 'BIRDS': 'LIC-OV-0011', 'BOOM': 'LIC-FS-0034', 'CHAIR': 'LIC-FS-0063', 'CLICK': 'LIC-FS-0043', 'COUGH': 'LIC-FS-0076', 'COURT': 'LIC-FS-0020', 'DOOR': 'LIC-FS-0029', 'DRIP': 'LIC-FS-0005', 'HALL': 'LIC-FS-0074', 'HAMMER': 'LIC-FS-0064', 'KEYS': 'LIC-FS-0048', 'LID': 'LIC-FS-0065', 'MIC': 'LIC-FS-0075', 'MURMUR': 'LIC-OV-0060', 'PAGE': 'LIC-FS-0037', 'PING': 'LIC-FS-0033', 'POP': 'LIC-FS-0003', 'RAIN': 'LIC-FS-0018', 'ROOM': 'LIC-FS-0073', 'SCRATCH': 'LIC-FS-0040', 'SLAM': 'LIC-FS-0054', 'SLIDE': 'LIC-FS-0062', 'STEPS': 'LIC-FS-0051', 'STRETCH': 'LIC-FS-0038', 'STRETCHS': 'LIC-FS-0039', 'SUITCASE': 'LIC-FS-0060', 'SWITCH': 'LIC-FS-0055', 'TYPE': 'LIC-FS-0049', 'WALKCROWD': 'LIC-FS-0061', 'WHOOSH': 'LIC-FS-0001', 'WIND': 'LIC-FS-0047', 'ZIP': 'LIC-FS-0066', 'blips': 'LIC-CTA-0004', 'c1': 'LIC-CTA-0006', 'c2': 'LIC-CTA-0007', 'click': 'LIC-CTA-0001', 'ding': 'LIC-CTA-0002', 'pop': 'LIC-CTA-0005', 'swoosh': 'LIC-CTA-0003'}
G, C, H = -21., -17., -13.  # peak dBFS: gestures, comic and calls, hits
CUES = [('microphone', 'amb/MIC', G, .6), ('one cough', 'amb/COUGH', G-3, .9), ('two folders shut', 'SLAM', H, .8), ('chains snap', 'cta/c2', H, 2.9), ('metal strain', 'cta/c1', G, 1.2), ('building rises', 'STRETCH', G, .7), ('two lights', 'SWITCH', G, .5), ('soft descending', 'SLIDE', G, .8),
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


def main(d, out, voice_file='voice.wav'):
    d = Path(d); voice = load(d/voice_file); n = int(json.loads((HERE.parent/'05_production/animatic.json').read_text())['duration']*SR); voice = np.pad(voice, ((0, max(0, n-len(voice))), (0, 0)))[:n]; mix = voice.copy()
    if 'fr' in voice_file: voice = voice*10**((-16-lufs(d/voice_file))/20); mix = voice.copy(); words = [('', l['start'], l['end']) for l in json.loads((HERE.parent/'04_audio/fr/lines_fr.json').read_text())['lines']]
    else: words = [w for l in json.loads((HERE.parent/'04_audio/words.json').read_text()).values() for w in l]
    plan = []
    talk = np.ones(n // 480 + 1)                                   # 1 = voice, 0 = a silence of 0.8 s or more
    ends = [0.] + [w[2] for w in words]; starts = [w[1] for w in words] + [n/SR]
    for a, b in zip(ends, starts):
        if b-a >= .8: talk[int((a+.15)*100):int((b-.15)*100)] = 0
    k = np.ones(30)/30; talk = np.convolve(talk, k, 'same'); env = np.interp(np.arange(n), np.arange(len(talk))*480, 10**((LIFT*(1-talk))/20))
    for a, b, name in AMB:
        f = d/'amb'/f'{name}.mp3'; q, ln = PART[name]; y = load(f)[int(q*SR):int((q+ln)*SR)]; sf.write(str(d/'tmp.wav'), y, SR, subtype='FLOAT'); m = int((b-a)*SR); x = SR; seg = y[:m]
        while len(seg) < m: r = np.linspace(0, 1, x)[:, None]; seg = np.concatenate([seg[:-x], seg[-x:]*np.sqrt(1-r)+y[:x]*np.sqrt(r), y[x:]])
        seg = seg[:m]*10**((AMBL-lufs(d/'tmp.wav'))/20); r = int(.3*SR); seg[:r] *= np.linspace(0, 1, r)[:, None]; seg[-r:] *= np.linspace(1, 0, r)[:, None]; i = int(a*SR); seg = seg[:n-i]; mix[i:i+len(seg)] += seg
        plan.append({'id': '', 'layer': 'amb', 'sound': name, 'at': a, 'end': b, 'rel': AMBL+16, 'action': 'place', 'want': name.lower()})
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
        plan.append({'id': '', 'layer': 'music', 'sound': name, 'at': a, 'end': b, 'rel': BED+16, 'action': 'story turn', 'want': name[2:]})
    none, done, seen = [], 0, {}
    for row in (HERE.parent/'05_production/sound_events.tsv').read_text().splitlines()[1:]:
        t, _, what = row.split('\t'); hit = next((c for c in CUES if c[0] in what), None)
        if not hit: none.append(what); continue
        _, name, peak, length = hit; y = load(d/((name if '/' in name else 'sfx/'+name)+'.mp3'))
        e = np.abs(y).max(1); s = int(np.argmax(e > e.max()*.05)); y = y[s:s+int(length*SR)]; y = y*10**(peak/20)/np.abs(y).max(); f = min(int(.08*SR), len(y)//2); y[-f:] *= np.linspace(1, 0, f)[:, None]
        plan.append({'id': '', 'layer': 'sfx', 'sound': name.split('/')[-1], 'at': float(t), 'end': round(float(t)+length, 2), 'rel': peak, 'action': what, 'want': what}); y0 = y
        for q in next((v for r, v in REPEAT.items() if r in what), (0,)):
            k = seen[name] = seen.get(name, -1)+1; sp = 1+(0, .035, -.03, .055, -.05)[k % 5]*(not name.startswith('cta')); y = np.stack([np.interp(np.arange(0, len(y0)-1, sp), np.arange(len(y0)), y0[:, c]) for c in (0, 1)], 1)  # never identical twice in a row
            i = int((float(t)+q)*SR); z = y[:max(0, n-i)]; mix[i:i+len(z)] += z; done += 1
    sf.write(str(d/'mix_raw.wav'), mix, SR, subtype='FLOAT')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(d/'mix_raw.wav'), '-af', 'volume=2dB,alimiter=limit=0.84:level=false', '-ar', str(SR), '-c:a', 'pcm_s16le', str(out)], check=True)
    if 'fr' not in voice_file:
        c = {}
        for e in sorted(plan, key=lambda e: e['at']): k = c[e['sound']] = c.get(e['sound'], 0)+1; e['id'] = re.sub(r'^[0-9]_', '', e['sound']).upper()+f'.{k}'; e['file'] = e['sound']; e['at'] = round(e['at'], 2); e['length'] = f"{e['end']-e['at']:.1f} s"; e['place'] = next(r['scene'] for r in reversed(json.loads((HERE.parent/'05_production/animatic.json').read_text())['shots']) if r['from'] <= e['at']+.01)
        (HERE/'sound.plan.json').write_text(json.dumps({'version': 1, 'scene': '008-tesla-spacex, final picture', 'duration': round(n/SR, 2), 'voice': 'voice.wav', 'franco_folder': 'channel/music/', 'mix': {'attack_s': 0.15, 'release_s': 0.3, 'gap_min_s': 0.8, 'gap_lift_lu': LIFT, 'amb_duck_db': 0}, 'target': {'lufs': -14.0, 'tp': -1.0},
            'note_fr': 'Rien à fournir : tous les sons sont trouvés et placés. Le mixage est fait par final_mix.py.', 'sounds': {k: {'file': k, 'licence': LIC.get(k)} for k in sorted(c)}, 'events': sorted(plan, key=lambda e: e['at'])}, ensure_ascii=False, indent=1)+'\n')
    print(done, 'effects; no sound for:', sorted(set(none))); print('mix', lufs(out), 'LUFS')


if __name__ == '__main__': main(*sys.argv[1:4])
