#!/usr/bin/env python3
"""009 final mix: voice + catalogue tracks (D-137) + ambiences + light recorded effects (D-130), and sound.plan.json. Engine of 008.

    python3 final_mix.py DIR OUT.wav [VOICE]   VOICE: file in DIR, default voice.wav (voice_fr.wav for the French track: same picture, music dips on ITS words)
DIR: voice.wav, voice_fr.wav, music/ (Drive channel/music/catalogue), sfx/ (Drive videos/006-openai/05_production/animatic/sfx), cta/ (Drive channel/cta/v1/snd, and c1.mp3 of videos/008-tesla-spacex/06_tests/3d/snd),
     amb/ (Drive videos/008-tesla-spacex/06_sound/amb), new/ (Drive videos/009-jet-engines/06_sound/new)
Cues come from ../05_production/sound_events.tsv (a009.mjs data); a cue without a sound here is listed, not invented."""
import json, re, subprocess, sys
from pathlib import Path
import numpy as np, soundfile as sf
HERE = Path(__file__).resolve().parent; SR = 48000
# one music per story turn, cut on the reveal (time in the film, s): start, end, track, fade out, [seconds into the track]. 4_tension is out: claimed on YouTube (Franco, N0039)
BEDS = [(0.0, 7.8, '2_poised', .15), (10.3, 17.6, '3_playful', .3), (24.8, 104.6, '3_playful', .8), (106.0, 167.0, '2_poised', 1.0), (168.0, 183.0, '2_poised', .5, 62.), (183.8, 240.5, '2_poised', .8, 78.), (242.0, 275.5, '3_playful_alt', .3),
        (277.0, 294.65, '2_poised', .08), (302.0, 334.6, '3_playful_alt', .2), (337.0, 352.6, '1_calm', .4), (375.5, 416.4, '2_poised', .4), (425.0, 455.6, '3_playful', .6), (456.6, 498.9, '2_poised', .12), (505.0, 550.9, '3_playful', .1),
        (552.4, 560.8, '6_energy', .8), (561.6, 606.0, '3_playful_alt', .8), (607.0, 635.0, '2_poised', .6), (638.6, 663.9, '3_playful', .12), (667.6, 712.8, '1_calm', .8), (714.4, 743.6, '2_poised', .12), (751.8, 761.2, '1_calm', .5),
        (762.6, 805.6, '3_playful_alt', .4), (808.0, 836.6, '3_playful', .6), (841.0, 878.8, '1_calm', 1.0), (880.6, 902.8, '1_calm', .5), (906.6, 914.7, '1_calm', 2.5)]
BED, LIFT = -32., 5.   # LUFS under the voice (-16), and how much it rises in a silence of 0.8 s or more
# one ambience per place, steady part [from, length] of the file (s); -26 LU under the voice
AMBL = -42.
AMB = [(0, 24.2, 'HANGAR'), (24.2, 46.0, 'BIRDS'), (46.0, 66.0, 'ROOM'), (66.0, 105.0, 'BIRDS'), (105.0, 112.0, 'KITCHEN'), (112.0, 241.0, 'ROOM'), (241.0, 257.0, 'KITCHEN'), (257.0, 276.0, 'ROOM'), (276.0, 309.0, 'HANGAR'), (309.0, 375.0, 'KITCHEN'), (375.0, 393.5, 'ROOM'),
       (393.5, 402.0, 'COURT'), (402.0, 425.0, 'ROOM'), (425.0, 441.0, 'HANGAR'), (441.0, 456.0, 'ROOM'), (456.0, 504.0, 'WORKSHOP'), (504.0, 533.0, 'BIRDS'), (533.0, 561.0, 'KITCHEN'), (561.0, 613.0, 'BIRDS'), (613.0, 638.0, 'HALL'), (638.0, 644.0, 'BIRDS'), (644.0, 651.4, 'HAILA'),
       (651.4, 667.0, 'ROOM'), (667.0, 672.0, 'HAILA'), (672.0, 714.0, 'WORKSHOP'), (714.0, 762.0, 'HANGAR'), (762.0, 807.5, 'MURMUR'), (807.5, 836.0, 'BIRDS'), (836.0, 886.0, 'ROOM'), (886.0, 914.7, 'CABIN')]
PART = {'ROOM': (2, 60), 'HALL': (2, 98), 'COURT': (10, 90), 'MURMUR': (6, 30), 'BIRDS': (2, 58), 'HANGAR': (5, 90), 'KITCHEN': (5, 95), 'WORKSHOP': (10, 90), 'HAILA': (3, 26), 'CABIN': (10, 120)}
NEW = {'HANGAR', 'KITCHEN', 'WORKSHOP', 'HAILA', 'CABIN'}  # in new/, the others in amb/
LIC = {'1_calm': 'LIC-MUS-0001', '2_poised': 'LIC-MUS-0002', '3_playful': 'LIC-MUS-0003', '3_playful_alt': 'LIC-MUS-0004', '6_energy': 'LIC-MUS-0005', 'BELL': 'LIC-FS-0052', 'BIRDS': 'LIC-OV-0011', 'BOOM': 'LIC-FS-0034', 'CABIN': 'LIC-FS-0083', 'CHAIR': 'LIC-FS-0063', 'CHEW': 'LIC-FS-0045', 'CLICK': 'LIC-FS-0043', 'CLUCK': 'LIC-FS-0085', 'CLUCK2': 'LIC-FS-0086', 'COIN': 'LIC-FS-0027', 'CORK': 'LIC-FS-0056', 'COURT': 'LIC-FS-0020', 'DOOR': 'LIC-FS-0029', 'DRIP': 'LIC-FS-0005', 'FIREW': 'LIC-FS-0035', 'HAIL': 'LIC-FS-0079', 'HAILA': 'LIC-FS-0080', 'HALL': 'LIC-FS-0074', 'HAMMER': 'LIC-FS-0064', 'HANGAR': 'LIC-FS-0089', 'JET': 'LIC-FS-0077', 'KETTLE': 'LIC-FS-0057', 'KEYS': 'LIC-FS-0048', 'KITCHEN': 'LIC-FS-0084', 'LID': 'LIC-FS-0065', 'MURMUR': 'LIC-OV-0060', 'PAGE': 'LIC-FS-0037', 'PASS': 'LIC-FS-0078', 'PING': 'LIC-FS-0033', 'POP': 'LIC-FS-0003', 'RATCHET': 'LIC-FS-0088', 'ROLL': 'LIC-FS-0059', 'ROOM': 'LIC-FS-0073', 'SCRATCH': 'LIC-FS-0040', 'SCRIBBLE': 'LIC-FS-0050', 'SHOVEL': 'LIC-FS-0036', 'SLAM': 'LIC-FS-0054', 'SLIDE': 'LIC-FS-0062', 'STEPS': 'LIC-FS-0051', 'STRETCH': 'LIC-FS-0038', 'STRETCHS': 'LIC-FS-0039', 'SUITCASE': 'LIC-FS-0060', 'SWITCH': 'LIC-FS-0055', 'THUMP': 'LIC-FS-0087', 'THUNDER': 'LIC-FS-0081', 'WALKCROWD': 'LIC-FS-0061', 'WHOOSH': 'LIC-FS-0001', 'WIND': 'LIC-FS-0047', 'WORKSHOP': 'LIC-FS-0082', 'ZIP': 'LIC-FS-0066', 'blips': 'LIC-CTA-0004', 'c1': 'LIC-CTA-0006', 'click': 'LIC-CTA-0001', 'ding': 'LIC-CTA-0002', 'pop': 'LIC-CTA-0005', 'swoosh': 'LIC-CTA-0003'}
OFF = {'JET': 18.6}  # s into the file: where the engine starts
G, C, H = -21., -17., -13.  # peak dBFS: gestures, comic and calls, hits
CUES = {  # cue: file, peak, length (s), repeats (s)
 'metal strain': ('cta/c1', G, 1.2), 'bolt drops': ('new/THUMP', G, .8), 'cloth': ('sfx/WHOOSH', G, .6), 'counter falls': ('sfx/SLIDE', C, .8), 'safe door': ('sfx/DOOR', G, 1.), 'counter trembles': ('sfx/STRETCHS', G, .5), 'ticks': ('sfx/PAGE', G, .4, (0, .3, .6, .9)),
 'jet passes': ('new/PASS', G+2, 5.), 'engine coughs': ('sfx/STRETCH', C, .7), 'coins': ('sfx/COIN', G, .7), 'coin': ('sfx/COIN', G, .7), 'three coins': ('sfx/COIN', G, .6, (0, .3, .6)), 'screwing': ('new/RATCHET', G, 1.6), 'spanner': ('new/RATCHET', G, 1.2), 'meter ticks': ('sfx/SWITCH', G, .3, (0, .4, .8)),
 'oven door': ('sfx/LID', G, .6), 'timer ding': ('sfx/BELL', C, .9), 'fire': ('sfx/FIREW', G, 1.2), 'dial turns': ('sfx/CLICK', G, .3, (0, .25, .5)), 'air': ('sfx/WIND', G-2, 1.8), 'sugar crunch': ('sfx/CHEW', G, .7), 'clear ring': ('sfx/PING', C, 1.), 'clear bell': ('sfx/BELL', C, .9), 'pour': ('sfx/DRIP', G, 1.),
 'silver': ('sfx/KEYS', G, .7), 'pen': ('sfx/SCRIBBLE', G, .8), 'door bell': ('sfx/BELL', G, .8), 'stamp': ('sfx/SUITCASE', G+2, .5), 'hen steps': ('new/CLUCK2', G, .9), 'cluck': ('new/CLUCK', C, 1.4), 'rising whine': ('new/JET', C, 2.5), 'short whine': ('new/JET', G, 1.6), 'whine': ('new/JET', G, 1.8), 'thud and splinters': ('sfx/HAMMER', H+2, 1.6),
 'heavy bag': ('sfx/SUITCASE', G+2, .8), 'bag': ('sfx/SUITCASE', G, .6), 'chalk': ('sfx/SCRATCH', G, .8), 'steps': ('sfx/STEPS', G, 1.4), 'steps leaving': ('sfx/STEPS', G-2, 1.6), 'door': ('sfx/DOOR', G, 1.), 'light switch': ('sfx/SWITCH', G+2, .4), 'switch': ('sfx/SWITCH', G+2, .4), 'scale creak': ('sfx/STRETCHS', G, .6), 'one bolt': ('new/THUMP', C, .7),
 'murmur': ('sfx/WALKCROWD', G-4, 3.), 'crowd': ('sfx/WALKCROWD', G-4, 3.), 'paper': ('sfx/PAGE', G, .5), 'pages': ('sfx/PAGE', G, .5, (0, .45)), 'blank page': ('sfx/PAGE', G, .5), 'power down': ('sfx/SLIDE', C, .9), 'green spark': ('cta/pop', C, .4), 'idea': ('sfx/PING', C, .8), 'cork': ('sfx/CORK', G, .4), 'printer': ('sfx/KETTLE', G, 1.6), 'long receipt': ('sfx/KETTLE', G, 1.8),
 'bin': ('sfx/LID', G, .5), 'metal in the bin': ('new/THUMP', G, .8), 'wheels': ('sfx/ROLL', G, 1.2), 'clicks': ('sfx/CLICK', G, .3, (0, .35, .7)), 'fridge door': ('sfx/DOOR', G, .8), 'shutter': ('sfx/ZIP', C, 1.), 'carpet': ('sfx/WHOOSH', G, .6), 'rising ticks': ('sfx/POP', G, .3, (0, .2, .4, .6)), 'building': ('sfx/STRETCH', G, .7), 'clock ticks': ('sfx/CLICK', G, .3, (0, .5, 1.)),
 'wall thud': ('sfx/SUITCASE', G+2, .8), 'landing': ('new/PASS', G, 3.5), 'years tick': ('sfx/PAGE', G, .4, (0, .3, .6, .9, 1.2)), 'distant thunder': ('new/THUNDER', G+3, 4.), 'one drop': ('sfx/DRIP', G, .8), 'hail': ('new/HAIL', G+2, 3.), 'crack': ('sfx/CLICK', C, .3), 'cracks': ('sfx/CLICK', C, .3, (0, .15, .32, .5, .7)), 'small crack': ('sfx/CLICK', C, .3), 'thud': ('sfx/BOOM', H, 1.5),
 'powder': ('sfx/SHOVEL', G, 1.), 'press': ('sfx/SLAM', G+2, .8), 'ticket machine': ('sfx/KETTLE', G, .8), 'auction hammer': ('sfx/HAMMER', H-2, .5), 'marker': ('sfx/SCRIBBLE', G, 1.2), 'marker rising': ('sfx/SCRIBBLE', G, 1.6), 'dry hit': ('sfx/BOOM', H-2, .8), 'books': ('sfx/SUITCASE', G, .6, (0, .4)), 'fork': ('new/THUMP', G, .4), 'chair': ('sfx/CHAIR', G, 1.),
 'photo': ('sfx/CLICK', G, .3), 'cabin hum': ('sfx/BELL', G, .9), 'tick': ('sfx/SWITCH', G, .3),
 'cta pop': ('cta/pop', C, .5), 'cta click': ('cta/click', C, .4), 'cta swoosh': ('cta/swoosh', C, .7), 'cta blips': ('cta/blips', C, .8), 'cta bell': ('cta/ding', C, .9)}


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
        f = d/('new' if name in NEW else 'amb')/f'{name}.mp3'; q, ln = PART[name]; y = load(f)[int(q*SR):int((q+ln)*SR)]; sf.write(str(d/'tmp.wav'), y, SR, subtype='FLOAT'); m = int((b-a)*SR); x = SR; seg = y[:m]
        while len(seg) < m: r = np.linspace(0, 1, x)[:, None]; seg = np.concatenate([seg[:-x], seg[-x:]*np.sqrt(1-r)+y[:x]*np.sqrt(r), y[x:]])
        seg = seg[:m]*10**((AMBL-lufs(d/'tmp.wav'))/20); r = int(.3*SR); seg[:r] *= np.linspace(0, 1, r)[:, None]; seg[-r:] *= np.linspace(1, 0, r)[:, None]; i = int(a*SR); seg = seg[:n-i]; mix[i:i+len(seg)] += seg
        plan.append({'id': '', 'layer': 'amb', 'sound': name, 'at': a, 'end': b, 'rel': AMBL+16, 'action': 'place', 'want': name.lower()})
    cache = {}
    for a, b, name, fo, *off in BEDS:
        f = d/'music'/f'{name}.mp3'
        if name not in cache: cache[name] = (load(f), lufs(f))
        y, l = cache[name]; y = y[int((off or [0])[0]*SR):]; m = int((b-a)*SR); x = 2*SR; seg = y[:m]
        while len(seg) < m:                                        # loop with a 2 s cross-fade
            r = np.linspace(0, 1, x)[:, None]; seg = np.concatenate([seg[:-x], seg[-x:]*np.sqrt(1-r)+y[:x]*np.sqrt(r), y[x:]])
        seg = seg[:m]*10**((BED-l)/20); fi = int(.05*SR if a == 0 else .4*SR); o = int(fo*SR)
        seg[:fi] *= np.linspace(0, 1, fi)[:, None]; seg[-o:] *= np.linspace(1, 0, o)[:, None]; i = int(a*SR); seg = seg[:n-i]
        mix[i:i+len(seg)] += seg*env[i:i+len(seg), None]
        plan.append({'id': '', 'layer': 'music', 'sound': name, 'at': a, 'end': b, 'rel': BED+16, 'action': 'story turn', 'want': name[2:]})
    none, done, seen = [], 0, {}
    for row in (HERE.parent/'05_production/sound_events.tsv').read_text().splitlines()[1:]:
        t, _, what = row.split('\t'); hit = CUES.get(what)
        if not hit: none.append(what); continue
        name, peak, length = hit[:3]; y = load(d/(name+'.mp3'))
        e = np.abs(y).max(1); s = OFF.get(name.split('/')[-1], None); s = int(np.argmax(e > e.max()*.05)) if s is None else int(s*SR); y = y[s:s+int(length*SR)]; y = y*10**(peak/20)/np.abs(y).max(); f = min(int(.08*SR), len(y)//2); y[-f:] *= np.linspace(1, 0, f)[:, None]
        plan.append({'id': '', 'layer': 'sfx', 'sound': name.split('/')[-1], 'at': float(t), 'end': round(float(t)+length, 2), 'rel': peak, 'action': what, 'want': what}); y0 = y
        for q in (hit[3] if len(hit) > 3 else (0,)):
            k = seen[name] = seen.get(name, -1)+1; sp = 1+(0, .035, -.03, .055, -.05)[k % 5]*(not name.startswith('cta')); y = np.stack([np.interp(np.arange(0, len(y0)-1, sp), np.arange(len(y0)), y0[:, c]) for c in (0, 1)], 1)  # never identical twice in a row
            i = int((float(t)+q)*SR); z = y[:max(0, n-i)]; mix[i:i+len(z)] += z; done += 1
    sf.write(str(d/'mix_raw.wav'), mix, SR, subtype='FLOAT')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(d/'mix_raw.wav'), '-af', 'volume=2dB,alimiter=limit=0.80:level=false', '-ar', str(SR), '-c:a', 'pcm_s16le', str(out)], check=True)
    if 'fr' not in voice_file:
        c = {}
        for e in sorted(plan, key=lambda e: e['at']): k = c[e['sound']] = c.get(e['sound'], 0)+1; e['id'] = re.sub(r'^[0-9]_', '', e['sound']).upper()+f'.{k}'; e['file'] = e['sound']; e['at'] = round(e['at'], 2); e['length'] = f"{e['end']-e['at']:.1f} s"; e['place'] = next(r['scene'] for r in reversed(json.loads((HERE.parent/'05_production/animatic.json').read_text())['shots']) if r['from'] <= e['at']+.01)
        (HERE/'sound.plan.json').write_text(json.dumps({'version': 1, 'scene': '009-jet-engines, final picture', 'duration': round(n/SR, 2), 'voice': 'voice.wav', 'franco_folder': 'channel/music/', 'mix': {'attack_s': 0.15, 'release_s': 0.3, 'gap_min_s': 0.8, 'gap_lift_lu': LIFT, 'amb_duck_db': 0}, 'target': {'lufs': -14.0, 'tp': -1.0},
            'note_fr': 'Rien à fournir : tous les sons sont trouvés et placés. Le mixage est fait par final_mix.py.', 'sounds': {k: {'file': k, 'licence': LIC.get(k)} for k in sorted(c)}, 'events': sorted(plan, key=lambda e: e['at'])}, ensure_ascii=False, indent=1)+'\n')
    print(done, 'effects; no sound for:', sorted(set(none))); print('mix', lufs(out), 'LUFS')


if __name__ == '__main__': main(*sys.argv[1:4])
