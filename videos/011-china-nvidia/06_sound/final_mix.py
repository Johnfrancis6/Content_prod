#!/usr/bin/env python3
"""011 final mix: voice + catalogue tracks (D-137; never 4_tension, D-141) + ambiences without voices + recorded effects, on system/sound_v3/effects.py (D-148, D-149), and sound.plan.json.
Every time is read from 04_audio/words.json and 05_production/sound_events.tsv (a011.mjs data): a new voice moves everything with it.

    python3 final_mix.py DIR OUT.wav [VOICE]   VOICE: file in DIR, default voice.wav (voice_fr.wav for the French track: same picture and effects, music dips on ITS words)
DIR: voice.wav, voice_fr.wav, music/ (Drive channel/music/catalogue), sfx/ (Drive videos/006-openai/05_production/animatic/sfx), cta/ (Drive channel/cta/v1/snd), amb/ (Drive videos/008-tesla-spacex/06_sound/amb),
     new/ (Drive videos/009-jet-engines/06_sound/new, and IGNITE, SIZZLE, TRASH, FRIDGE of videos/011-china-nvidia/06_sound/new), n10/ (Drive videos/010-sony-sensor/06_sound/new), kb/ (Drive channel/sound_kit/v3/kb)"""
import json, re, subprocess, sys
from pathlib import Path
import numpy as np, soundfile as sf
HERE = Path(__file__).resolve().parent; sys.path.insert(0, str(HERE.parents[2]/'system/sound_v3')); from effects import effect, music, INSTEAD, CROWD, CROWD_PEAK; SR = 48000
W = json.loads((HERE.parent/'04_audio/words.json').read_text()); N = json.loads((HERE.parent/'05_production/animatic.json').read_text())['duration']
a = lambda l: W['L'+l][0][1]            # first word of a line
z = lambda l: W['L'+l][-1][2]           # its last word


def w(l, word, n=1): return [x for x in W['L'+l] if x[0].lower().strip(".,?!:;\"'") == word][n-1][1]


BEDS = [  # one music per story turn; silence on the questions, the falls and the sum
    (0.0, z("01.02.01") + .1, "2_poised", .15), (a("01.03.01") - .2, z("01.03.01") + .2, "3_playful", .3, 36.), (a("01.04.01") - .1, z("01.04.02") + .5, "2_poised", .4, 62.), (a("02.01.01") - .4, z("02.02.03") + .2, "3_playful", .3), (a("02.02.05") - .1, z("02.03.02") + .3, "3_playful", .6, 30.),
    (a("03.01.01") - .4, w("03.01.03", "flame") - .5, "3_playful", .1, 12.), (a("03.01.04") - .2, z("03.02.01") + .1, "2_poised", .5), (a("03.02.03") - .1, z("03.02.04") + .4, "3_playful_alt", .8),
    (a("03.03.01") - .3, w("03.03.02", "lets") - .2, "2_poised", .08, 78.), (a("03.03.03") - .2, z("03.03.04") + .3, "1_calm", 1.0), (a("03.03.05"), z("03.03.05") + .6, "2_poised", .8, 62.),
    (a("04.01.01") - .4, z("04.01.05") + .4, "3_playful", .6, 4.), (a("04.02.02") - .3, w("04.02.03", "then") - .05, "6_energy", .1), (a("04.02.04") - .1, z("04.02.04") + .1, "1_calm", .6),
    (a("04.03.01") - .2, z("04.03.03") + .1, "3_playful", .2, 36.), (a("04.03.05") - .1, z("04.04.01") + .2, "2_poised", .4, 78.), (a("04.04.03") - .2, z("04.04.04") + .4, "3_playful_alt", .5),
    (a("05.01.01") - .3, w("05.01.01", "throw") - .1, "3_playful", .1, 20.), (a("05.01.02") - .1, z("05.01.04") + .4, "3_playful_alt", .6), (a("05.02.02") - .1, z("05.02.04") + .4, "2_poised", .6),
    (a("05.03.01") - .2, z("05.03.02") + .3, "1_calm", .8), (w("05.03.03", "you'd") - .2, z("06.01.03") + .3, "6_energy", .6), (w("06.01.04", "that"), z("06.02.02") + .2, "2_poised", .3),
    (w("06.02.04", "with") - .1, z("06.02.05") + .4, "1_calm", .6), (w("06.02.06", "because") - .2, z("06.02.06") + .2, "2_poised", .5, 30.), (a("07.01.01") - .2, z("07.01.04") + .4, "3_playful", .6), (a("07.02.03") - .1, z("07.02.04") + .4, "3_playful", .6, 28.),
    (a("07.03.01") - .2, z("07.03.02") + .4, "3_playful_alt", .8), (a("07.03.05") - .1, z("07.03.05") + .5, "1_calm", .8), (a("08.01.01") - .2, z("08.01.02") + .5, "2_poised", .8, 62.),
    (a("09.01.01") - .4, z("09.01.03") + .5, "1_calm", 1.0), (a("09.02.01") - .2, N, "3_playful", 2.5)]
LAST = {'1_calm': 81., '2_poised': 167.5, '3_playful': 68., '3_playful_alt': 51., '6_energy': 82.}  # s: the track dies after this, never played (D-149: no silent stretch inside a passage)
BED, LIFT = -24., 3.   # LUFS of each passage (voice -16), and how much it rises in a silence of 0.8 s or more
AMBL = -42.            # LUFS of the ambience, one per place; no crowd among them (D-149)
P = [("01.01.01", "HANGAR"), ("01.02.01", "WORKSHOP"), ("01.03.01", "CITYN"), ("01.04.01", "ROOM"), ("01.04.02", "KITCHEN"), ("02.01.01", "KITCHEN"), ("02.03.01", "CITYN"), ("03.01.01", "ROOM"), ("03.03.01", "KITCHEN"), ("03.03.05", "ROOM"), ("04.01.01", "ROOM"), ("04.02.01", "CITYN"), ("04.02.04", "HANGAR"),
     ("04.03.01", "NIGHT"), ("04.03.02", "ROOM"), ("04.03.03", "NIGHT"), ("04.03.04", "ROOM"), ("04.04.01", "KITCHEN"), ("05.01.01", "KITCHEN"), ("05.02.02", "ROOM"), ("05.02.04", "HANGAR"), ("06.01.01", "HANGAR"), ("07.01.01", "BIRDS"), ("07.02.01", "ROOM"),
     ("07.03.02", "CITYN"), ("07.03.03", "ROOM"), ("08.01.01", "HANGAR"), ("09.01.01", "KITCHEN"), ("09.02.01", "WINDA"), ("09.02.02", "BIRDS")]
T = [0.0]+[round(a(l)-.3, 2) for l, _ in P[1:]]+[N]; AMB = [(T[i], T[i+1], P[i][1]) for i in range(len(P))]
PART = {'ROOM': (2, 60), 'BIRDS': (2, 58), 'HANGAR': (5, 90), 'KITCHEN': (5, 95), 'WORKSHOP': (10, 90), 'CITYN': (10, 120), 'WINDA': (2, 34), 'NIGHT': (2, 28)}  # steady part of the file: from, length (s)
FOLDER = {**dict.fromkeys(('HANGAR', 'KITCHEN', 'WORKSHOP'), 'new'), **dict.fromkeys(('CITYN', 'WINDA', 'NIGHT'), 'n10')}  # the others in amb/
LIC = {'1_calm': 'LIC-MUS-0001', '2_poised': 'LIC-MUS-0002', '3_playful': 'LIC-MUS-0003', '3_playful_alt': 'LIC-MUS-0004', '6_energy': 'LIC-MUS-0005', 'BELL': 'LIC-FS-0052', 'BIRDS': 'LIC-OV-0011', 'BREAKER': 'LIC-FS-0028', 'CHAIR': 'LIC-FS-0063', 'CITYN': 'LIC-FS-0105', 'CLICK': 'LIC-FS-0043', 'DOOR': 'LIC-FS-0029', 'DRIP': 'LIC-FS-0005', 'FIREW': 'LIC-FS-0035', 'FRIDGE': 'LIC-FS-0093', 'HAMMER': 'LIC-FS-0064', 'HANGAR': 'LIC-FS-0089', 'IGNITE': 'LIC-FS-0090', 'KEYBOARD': 'LIC-FS-0120', 'KEYS': 'LIC-FS-0048', 'KITCHEN': 'LIC-FS-0084', 'LID': 'LIC-FS-0065', 'NIGHT': 'LIC-FS-0109', 'PAGE': 'LIC-FS-0037', 'PING': 'LIC-FS-0033', 'PLATES': 'LIC-FS-0032', 'POP': 'LIC-FS-0003', 'RATCHET': 'LIC-FS-0088', 'ROLL': 'LIC-FS-0059', 'ROOM': 'LIC-FS-0073', 'SCRATCH': 'LIC-FS-0040', 'SCRIBBLE': 'LIC-FS-0050', 'SIZZLE': 'LIC-FS-0091', 'SLAM': 'LIC-FS-0054', 'SLIDE': 'LIC-FS-0062', 'STAMP': 'LIC-FS-0014', 'STEPS': 'LIC-FS-0051', 'STRETCH': 'LIC-FS-0038', 'STRETCHS': 'LIC-FS-0039', 'SUITCASE': 'LIC-FS-0060', 'SWITCH': 'LIC-FS-0055', 'THUMP': 'LIC-FS-0087', 'TILL': 'LIC-FS-0026', 'TRASH': 'LIC-FS-0092', 'WALKCROWD': 'LIC-FS-0061', 'WHOOSH': 'LIC-FS-0001', 'WIND': 'LIC-FS-0047', 'WINDA': 'LIC-FS-0102', 'WORKSHOP': 'LIC-FS-0082', 'ZIP': 'LIC-FS-0066', 'blips': 'LIC-CTA-0004', 'click': 'LIC-CTA-0001', 'ding': 'LIC-CTA-0002', 'pop': 'LIC-CTA-0005', 'swoosh': 'LIC-CTA-0003'}
ABOVE, CAP = 8., -10.  # an effect stands 8 dB (A-weighted) above music + ambience at its place; a lift never goes over this peak
CUES = {  # cue: file, peak dBFS, length (s), repeats (s). 'typed' = text that is the subject of the shot, 'typed small' = a source line
 'alarm': ('cta/pop', -17.0, 0.4, (0, 0.13)), 'ask': ('sfx/STRETCHS', -17.0, 0.4), 'barrier': ('sfx/SLAM', -19.0, 0.6), 'big burner': ('new/IGNITE', -17.0, 2.4), 'bin clang': ('new/TRASH', -17.0, 1.1),
 'bin lid': ('sfx/LID', -19.0, 0.5), 'bin pop': ('sfx/POP', -19.0, 0.3), 'board': ('new/THUMP', -17.0, 0.5), 'book lands': ('sfx/SUITCASE', -19.0, 0.6), 'box down': ('sfx/SUITCASE', -19.0, 0.5),
 'bubble pop': ('cta/pop', -17.0, 0.3), 'burner lights': ('new/IGNITE', -19.0, 1.6), 'butter': ('sfx/DRIP', -19.0, 0.6), 'buzzer': ('sfx/BREAKER', -19.0, 0.5), 'cake cut': ('sfx/PING', -17.0, 0.8),
 'calendar page': ('sfx/PAGE', -19.0, 0.5), 'calendar pages': ('sfx/PAGE', -19.0, 0.4, (0, 0.5, 1.0, 1.5)), 'car leaves': ('sfx/ROLL', -19.0, 1.8), 'cart creak': ('sfx/STRETCHS', -19.0, 0.6),
 'carts': ('sfx/ROLL', -19.0, 2.4, (0, 1.7)), 'chain': ('sfx/KEYS', -19.0, 1.0), 'chalk': ('sfx/SCRATCH', -19.0, 0.8), 'click': ('sfx/CLICK', -17.0, 0.3), 'clock ticks': ('sfx/SWITCH', -21.0, 0.3, (0, 0.6, 1.2, 1.8)),
 'cloth': ('sfx/WHOOSH', -19.0, 0.6), 'crates': ('sfx/SUITCASE', -19.0, 0.5, (0, 0.2, 0.4)), 'crowd arrives': ('sfx/WALKCROWD', -30.0, 2.5), 'crumbs': ('sfx/SWITCH', -21.0, 0.25, (0, 0.15, 0.3, 0.45, 0.6)),
 'cta bell': ('cta/ding', -17.0, 0.9), 'cta blips': ('cta/blips', -17.0, 0.8), 'cta click': ('cta/click', -17.0, 0.4), 'cta pop': ('cta/pop', -17.0, 0.5), 'cta swoosh': ('cta/swoosh', -17.0, 0.7),
 'cutter': ('sfx/SUITCASE', -19.0, 0.5), 'ding': ('sfx/BELL', -17.0, 0.9), 'door opens': ('sfx/DOOR', -19.0, 1.0), 'door scrapes': ('sfx/CHAIR', -19.0, 1.2), 'drawers': ('sfx/SLIDE', -19.0, 0.5, (0, 0.18, 0.36)),
 'drop': ('sfx/DRIP', -17.0, 0.6), 'egg pop': ('sfx/POP', -19.0, 0.3, (0,)), 'eggs': ('sfx/DRIP', -19.0, 0.3, (0, 0.87, 1.74)), 'empty plate': ('sfx/PLATES', -19.0, 0.5), 'empty pops': ('sfx/SLIDE', -19.0, 0.35, (0, 0.2, 0.4)),
 'eyelid': ('sfx/STRETCHS', -20.0, 0.35), 'far hammer': ('sfx/HAMMER', -20.0, 0.5, (0, 0.55)), 'flame near': ('new/IGNITE', -20.0, 1.1), 'flame whoosh': ('new/IGNITE', -17.0, 1.4), 'footsteps': ('sfx/STEPS', -16.0, 1.4),
 'fridge door': ('sfx/DOOR', -19.0, 0.7), 'fridge drag': ('sfx/ROLL', -19.0, 1.1), 'fridge hum': ('new/FRIDGE', -19.0, 3.0), 'grumble': ('sfx/BREAKER', -19.0, 0.5), 'hammer': ('sfx/HAMMER', -19.0, 0.5),
 'home door': ('sfx/DOOR', -20.0, 0.9), 'hot air gun': ('new/IGNITE', -19.0, 2.0), 'idea': ('sfx/BELL', -19.0, 0.9), 'knob': ('sfx/SWITCH', -19.0, 0.3, (0, 0.25)), 'light hum': ('cta/ding', -22.0, 1.0),
 'light switch': ('sfx/SWITCH', -19.0, 0.4), 'metal shutter': ('sfx/ZIP', -17.0, 1.2), 'morning birds': ('amb/BIRDS', -23.0, 2.5), 'newspaper': ('sfx/PAGE', -19.0, 0.6), 'numbers pour': ('sfx/KEYS', -19.0, 0.9),
 'padlock click': ('sfx/CLICK', -17.0, 0.4), 'page': ('sfx/PAGE', -19.0, 0.5), 'pages': ('sfx/PAGE', -19.0, 0.5, (0, 0.35)), 'pan flips': ('new/SIZZLE', -22.0, 2.5), 'pan in bin': ('new/TRASH', -19.0, 0.9),
 'panel slides': ('sfx/SLIDE', -19.0, 0.9), 'paper': ('sfx/PAGE', -19.0, 0.5), 'peel': ('sfx/STRETCHS', -19.0, 0.7), 'pen note': ('sfx/SCRIBBLE', -19.0, 0.7), 'pen on paper': ('sfx/SCRIBBLE', -19.0, 1.8),
 'pencil': ('sfx/SCRIBBLE', -19.0, 1.6), 'plate down': ('sfx/PLATES', -19.0, 0.5), 'plate pop': ('sfx/PLATES', -19.0, 0.5), 'plates': ('sfx/PLATES', -19.0, 0.8), 'plates fall': ('sfx/PLATES', -19.0, 0.9),
 'pop': ('sfx/POP', -19.0, 0.3, (0,)), 'pots': ('sfx/LID', -19.0, 0.5), 'power hum': ('sfx/BREAKER', -19.0, 0.8), 'price tag': ('sfx/TILL', -19.0, 0.9), 'puff of air': ('sfx/WHOOSH', -17.0, 0.8),
 'pylon buzz': ('sfx/FIREW', -18.0, 1.0), 'restaurant': ('sfx/PLATES', -21.0, 0.8), 'rewind': ('sfx/SLIDE', -19.0, 0.6), 'running steps': ('sfx/STEPS', -19.0, 1.6), 'salt shaker': ('sfx/KEYS', -23.0, 0.8),
 'screwdriver': ('new/RATCHET', -19.0, 1.0), 'screws': ('sfx/KEYS', -21.0, 0.8), 'shrink': ('sfx/STRETCH', -19.0, 0.7), 'sizzle': ('new/SIZZLE', -19.0, 1.6), 'slap': ('sfx/SUITCASE', -17.0, 0.5),
 'sleeping bag': ('sfx/ZIP', -19.0, 0.8), 'slow rise': ('sfx/STRETCH', -19.0, 1.0), 'small puff': ('sfx/WHOOSH', -19.0, 0.5), 'soft flops': ('new/THUMP', -22.0, 0.25, (0, 0.3, 0.6, 0.9)), 'soft steps': ('sfx/STEPS', -17.0, 1.3),
 'solder': ('new/SIZZLE', -19.0, 1.0), 'solder crack': ('sfx/CLICK', -17.0, 0.3), 'stack pop': ('new/THUMP', -19.0, 0.3, (0, 0.18, 0.36)), 'stamp': ('sfx/STAMP', -17.0, 0.5), 'stars': ('cta/ding', -21.0, 1.0, (0, 0.35)),
 'stove hop': ('sfx/LID', -19.0, 0.4, (0, 0.4)), 'stove nod': ('sfx/LID', -20.0, 0.4), 'stove pops': ('sfx/LID', -22.0, 0.3, (0, 0.18, 0.36)), 'switch off': ('sfx/BREAKER', -17.0, 0.7),
 'switches row after row': ('sfx/SWITCH', -19.0, 0.4, (0, 0.42, 0.84, 1.26)), 'table groans': ('sfx/STRETCHS', -17.0, 0.7), 'tag': ('sfx/SLIDE', -19.0, 0.4), 'tool down': ('sfx/CLICK', -19.0, 0.3),
 'torch': ('sfx/SWITCH', -19.0, 0.3), 'trolleys': ('sfx/ROLL', -19.0, 1.6), 'tweezers': ('sfx/CLICK', -19.0, 0.3), 'typed': ('kb/KEYBOARD', -12.0, 1.1), 'typed small': ('kb/KEYBOARD', -17.0, 0.7), 'spot on': ('sfx/BREAKER', -15.0, 0.6), 'gold shine': ('cta/ding', -20.0, 1.0), 'forklift': ('sfx/ROLL', -17.0, 1.6), 'crates land': ('sfx/SUITCASE', -17.0, 0.5, (0, 0.16, 0.32, 0.48)), 'till keys': ('sfx/SWITCH', -19.0, 0.25, (0, 0.14, 0.28, 0.42)),
 'pin': ('new/THUMP', -17.0, 0.3), 'thread': ('sfx/STRETCHS', -19.0, 0.4, (0, 0.42, 0.84)), 'thread end': ('sfx/BELL', -20.0, 0.9), 'bag lands': ('new/THUMP', -15.0, 0.5), 'wind': ('sfx/WIND', -14.0, 2.5),}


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
        f = d/FOLDER.get(name, 'amb')/f'{name}.mp3'; q, ln = PART[name]; y = load(f)[int(q*SR):int((q+ln)*SR)]; sf.write(str(d/'tmp.wav'), y, SR, subtype='FLOAT'); m = int((b-a)*SR); x = SR; seg = y[:m]
        while len(seg) < m: r = np.linspace(0, 1, x)[:, None]; seg = np.concatenate([seg[:-x], seg[-x:]*np.sqrt(1-r)+y[:x]*np.sqrt(r), y[x:]])
        seg = seg[:m]*10**((AMBL-lufs(d/'tmp.wav'))/20); r = int(.3*SR); seg[:r] *= np.linspace(0, 1, r)[:, None]; seg[-r:] *= np.linspace(1, 0, r)[:, None]; i = int(a*SR); seg = seg[:n-i]; mix[i:i+len(seg)] += seg
        plan.append({'id': '', 'layer': 'amb', 'sound': name, 'at': a, 'end': b, 'rel': AMBL+16, 'action': 'place', 'want': name.lower()})
    cache = {}
    for a, b, name, fo, *off in BEDS:
        f = d/'music'/f'{name}.mp3'
        if name not in cache: cache[name] = (load(f), lufs(f))
        y, l = cache[name]; y = y[:int(LAST[name]*SR)]; m = int((b-a)*SR); x = 2*SR; y = y[max(0, min(int((off or [0])[0]*SR), len(y)-m-SR)):]; seg = y[:m]
        while len(seg) < m:                                        # loop with a 2 s cross-fade
            r = np.linspace(0, 1, x)[:, None]; seg = np.concatenate([seg[:-x], seg[-x:]*np.sqrt(1-r)+y[:x]*np.sqrt(r), y[x:]])
        seg = music(seg[:m], BED); fi = int(.05*SR if a == 0 else .4*SR); o = int(fo*SR)
        seg[:fi] *= np.linspace(0, 1, fi)[:, None]; seg[-o:] *= np.linspace(1, 0, o)[:, None]; i = int(a*SR); seg = seg[:n-i]
        mix[i:i+len(seg)] += seg*env[i:i+len(seg), None]
        plan.append({'id': '', 'layer': 'music', 'sound': name, 'at': a, 'end': b, 'rel': BED+16, 'action': 'story turn', 'want': name[2:]})
    none, done, seen, over, bed = [], 0, {}, [], mix-voice  # bed = music + ambience, to measure each effect against it (D-145)
    def ear(x):  # A-weighted, as the ear hears it: a small click against a bass line
        f = np.maximum(np.fft.rfftfreq(len(x), 1/SR), 1.)**2; g = 1.2589*12194.**2*f**2/((f+20.6**2)*np.sqrt((f+107.7**2)*(f+737.9**2))*(f+12194.**2)); return np.fft.irfft(np.fft.rfft(x.mean(1))*g, len(x))**2
    top = lambda x: 10*np.log10(max(np.convolve(ear(x), np.ones(960)/960, 'valid').max(), 1e-12))  # loudest 20 ms
    for row in (HERE.parent/'05_production/sound_events.tsv').read_text().splitlines()[1:]:
        t, _, what = row.split('\t'); hit = CUES.get(what)
        if not hit: none.append(what); continue
        name, peak, length = hit[:3]; name = INSTEAD.get(name, name); hits = hit[3] if len(hit) > 3 else (0,); gap = min((y-x for x, y in zip(hits, hits[1:])), default=None)
        crowd = name.split('/')[-1] in CROWD; peak = min(peak, CROWD_PEAK) if crowd else peak; length = length/1.8 if crowd else length
        plan.append({'id': '', 'layer': 'sfx', 'sound': name.split('/')[-1], 'at': float(t), 'end': round(float(t)+length, 2), 'rel': peak, 'action': what, 'want': what})
        for q in (hit[3] if len(hit) > 3 else (0,)):
            k = seen[name] = seen.get(name, -1)+1; y = effect(d/(name+'.mp3'), length, peak, k, start=1.2+(k*1.37)%12 if 'KEYB' in name else None, gap=gap)
            i = int((float(t)+q)*SR); z = y[:max(0, n-i)]; up = top(z)-10*np.log10(max(ear(bed[i:i+max(len(z), 9600)]).mean(), 1e-12))
            if crowd: up = 99.  # stays under the music, never lifted
            if up < ABOVE: g = min(ABOVE-up, max(0., CAP-peak)); z = z*10**(g/20); up += g  # too close to the music: lifted, never above CAP
            if up < ABOVE-.01:  # still close: music and ambience step back for the length of the effect, 7 dB at most
                dip = min(7., ABOVE-up); up += dip; r = int(.15*SR); a0 = max(0, i-r); e = np.convolve(np.pad(np.ones(len(z)), r), np.hanning(r)/np.hanning(r).sum(), 'same')[r-(i-a0):]; q2 = mix[a0:a0+len(e)]; q2 -= bed[a0:a0+len(q2)]*(e[:len(q2)]*(1-10**(-dip/20)))[:, None]; bed[a0:a0+len(q2)] *= 1-(e[:len(q2)]*(1-10**(-dip/20)))[:, None]
            over.append((up, float(t)+q, what)); mix[i:i+len(z)] += z; done += 1
    sf.write(str(d/'mix_raw.wav'), mix, SR, subtype='FLOAT')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(d/'mix_raw.wav'), '-af', 'volume=2dB,alimiter=limit=0.80:level=false', '-ar', str(SR), '-c:a', 'pcm_s16le', str(out)], check=True)
    if 'fr' not in voice_file:
        c = {}
        for e in sorted(plan, key=lambda e: e['at']): k = c[e['sound']] = c.get(e['sound'], 0)+1; e['id'] = re.sub(r'^[0-9]_', '', e['sound']).upper()+f'.{k}'; e['file'] = e['sound']; e['at'] = round(e['at'], 2); e['length'] = f"{e['end']-e['at']:.1f} s"; e['place'] = next(r['scene'] for r in reversed(json.loads((HERE.parent/'05_production/animatic.json').read_text())['shots']) if r['from'] <= e['at']+.01)
        (HERE/'sound.plan.json').write_text(json.dumps({'version': 1, 'scene': '011-china-nvidia, final picture', 'duration': round(n/SR, 2), 'voice': 'voice.wav', 'franco_folder': 'channel/music/', 'mix': {'attack_s': 0.15, 'release_s': 0.3, 'gap_min_s': 0.8, 'gap_lift_lu': LIFT, 'amb_duck_db': 0}, 'target': {'lufs': -14.0, 'tp': -1.0},
            'note_fr': 'Rien à fournir : tous les sons sont trouvés et placés. Le mixage est fait par final_mix.py.', 'sounds': {k: {'file': k, 'licence': LIC.get(k)} for k in sorted(c)}, 'events': sorted(plan, key=lambda e: e['at'])}, ensure_ascii=False, indent=1)+'\n')
    o = sorted(over); print('effects above music + ambience, dB: least', round(o[0][0], 1), 'median', round(o[len(o)//2][0], 1), '; under 6 dB:', [(round(float(a), 1), round(b, 1), c) for a, b, c in o if a < 6])
    n1 = {}
    for e in plan:
        if e['layer'] == 'sfx': n1[e['sound']] = n1.get(e['sound'], 0)+1
    print('most used, % of cues:', [(k, round(100*v/sum(n1.values()), 1)) for k, v in sorted(n1.items(), key=lambda x: -x[1])[:8]])
    print(done, 'effects; no sound for:', sorted(set(none))); print('mix', lufs(out), 'LUFS')


if __name__ == '__main__': main(*sys.argv[1:4])
