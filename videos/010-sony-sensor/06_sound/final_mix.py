#!/usr/bin/env python3
"""010 final mix: voice + catalogue tracks (D-137, never 4_tension: D-141; no 5_drama: LIC-PIX-0004 still "to_check", same origin) + ambiences + light recorded effects (D-130), and sound.plan.json. Engine of 008 and 009.

    python3 final_mix.py DIR OUT.wav [VOICE]   VOICE: file in DIR, default voice.wav (voice_fr.wav for the French track: same picture, music dips on ITS words)
DIR: voice.wav, voice_fr.wav, music/ (Drive channel/music/catalogue), sfx/ (Drive videos/006-openai/05_production/animatic/sfx), cta/ (Drive channel/cta/v1/snd),
     amb/ (Drive videos/008-tesla-spacex/06_sound/amb), new/ (Drive videos/009-jet-engines/06_sound/new), n10/ (Drive videos/010-sony-sensor/06_sound/new), kb/ (Drive channel/sound_kit/v3/kb)
Cues come from ../05_production/sound_events.tsv (a010.mjs data); a cue without a sound here is listed, not invented. Times of music and places follow the words."""
import json, re, subprocess, sys
from pathlib import Path
import numpy as np, soundfile as sf
HERE = Path(__file__).resolve().parent; SR = 48000
sys.path.insert(0, str(HERE.parents[2]/'system/sound_v3')); from effects import effect, music, INSTEAD, CROWD, CROWD_PEAK, LIVE  # clean effects, audible music (D-148, D-149)
WD = json.loads((HERE.parent/'04_audio/words.json').read_text()); L = lambda k: 'L'+'.'.join(x.zfill(2) for x in k.split('.')); A = lambda k: WD[L(k)][0][1]; Z = lambda k: WD[L(k)][-1][2]
def W(k, word, n=1): return [x for x in WD[L(k)] if re.sub(r'\W', '', x[0].lower()) == re.sub(r'\W', '', word.lower())][n-1][1]
END = json.loads((HERE.parent/'05_production/animatic.json').read_text())['duration']
# one music per story turn, cut on the reveal: start, end, track, fade out, [seconds into the track]
BEDS = [(0., W('1.2.1', 'three'), '2_poised', .1), (A('1.2.2')-.3, Z('1.2.2')+.5, '3_playful', .4), (A('2.1.1')-.3, Z('2.1.2'), '1_calm', .8), (A('2.2.1')-.2, Z('2.3.3')+.3, '3_playful', .8), (A('2.3.4')-.2, W('2.3.5', 'he')-.4, '2_poised', .5, 40.),
        (A('2.3.6')-.2, W('2.3.6', 'chip')-.2, '1_calm', .5, 30.), (A('2.3.7')-.2, Z('2.3.7')+.3, '3_playful_alt', .8), (A('3.1.1')-.3, W('3.1.1', 'rains')-.1, '3_playful', .1, 20.), (A('3.1.4')-.2, Z('3.2.1'), '2_poised', 1.0), (A('3.2.3')-.2, Z('3.2.5')+.4, '3_playful', .8, 40.),
        (A('4.1.1')-.3, W('4.1.3', 'no')-.1, '3_playful', .08, 12.), (A('4.1.4')-.2, Z('4.1.4')+.4, '1_calm', .8, 60.), (A('5.1.1')-.2, Z('5.1.3')+.1, '2_poised', .2, 60.), (W('5.1.6', 'Same')-.3, Z('5.1.7')+.6, '3_playful', .6, 60.), (A('5.2.1')-.2, Z('5.2.3')+.2, '1_calm', .6), (A('5.2.4')-.1, W('5.2.4', "don't")-.2, '3_playful', .1, 30.),
        (A('5.3.1')-.2, Z('5.3.3')+.3, '2_poised', .5, 20.), (W('5.3.5', 'low')-.2, Z('5.3.5')+.6, '6_energy', .8), (A('5.3.6')-.1, W('5.3.6', "Can't")-.1, '3_playful', .1, 10.), (A('6.1.1')-.3, Z('6.1.3')+.3, '3_playful_alt', .3), (A('6.1.5')+.5, Z('6.1.5')+.5, '3_playful', .6, 70.), (A('6.2.1')-.1, W('6.2.2', 'miss')-.1, '2_poised', .1, 90.),
        (W('6.3.2', 'wonderful')-.1, Z('6.3.4')+.6, '3_playful', .6), (A('6.3.5')-.2, W('6.3.5', 'And', 2)-.2, '2_poised', .3), (A('7.1.1')-.4, W('7.1.3', 'Thirty-nine')-.1, '6_energy', .1, 12.), (A('7.1.4')-.1, Z('7.1.4')+.3, '3_playful', .5, 4.), (A('7.2.1')-.2, W('7.2.2', 'Three')-.1, '2_poised', .1, 110.), (A('7.2.5')-.1, Z('7.2.5')+.3, '3_playful', .5, 30.),
        (A('8.1.1')-.2, W('8.1.1', 'name')-.1, '2_poised', .15, 30.), (A('8.1.2')-.1, Z('8.1.4')+.4, '3_playful', .6), (A('8.1.5')-.1, Z('8.1.6')+.2, '3_playful', .5, 50.), (A('8.2.1')+1.0, Z('8.2.1')+.7, '1_calm', .5, 20.), (A('8.2.2')-.1, Z('8.2.3')+.5, '2_poised', .6, 100.),
        (A('9.1.1')-.3, Z('9.1.3')+.3, '1_calm', .6, 80.), (A('9.1.4')+.4, Z('9.1.4')+.2, '2_poised', .2, 20.), (A('9.2.1')-.2, Z('9.2.3')+.3, '3_playful_alt', .8, 20.), (A('10.1.1')-.2, Z('10.1.2')+.5, '2_poised', .8), (A('10.1.3')-.1, Z('10.1.3')+.2, '3_playful', .3), (A('10.1.5')-.1, Z('10.1.5')+.5, '2_poised', .8, 70.),
        (A('10.2.1')-.3, W('10.2.3', 'looking')-.2, '1_calm', .4), (A('10.2.4')-.2, END, '3_playful', 2.5)]
BED, LIFT = -24., 3.   # LUFS under the voice (-16), and how much it rises in a silence of 0.8 s or more
# one ambience per place, steady part [from, length] of the file (s); -26 LU under the voice
AMBL = -42.
P = [(0., 'ROOM'), (A('1.2.1')-.35, 'CITYN'), (A('1.2.2')-.3, 'ROOM'), (A('2.1.1')-.7, 'BIRDS'), (A('2.2.1')-.3, 'WORKSHOP'), (A('2.3.1')-.3, 'HALL'), (A('2.3.3')-.25, 'CITYN'), (A('2.3.5')-.25, 'CABIN'), (W('2.3.5', 'In', 2)-.25, 'WINDA'), (A('2.3.7')-.25, 'ROOM'), (A('3.1.1')-.5, 'CITYN'), (W('3.1.1', 'second'), 'RAIN'),
     (A('3.2.1')-.3, 'CITYN'), (A('3.2.2')-.2, 'HALL'), (A('3.2.3')-.25, 'CITYN'), (A('4.1.1')-.45, 'BIRDS'), (W('4.1.3', 'It')-.25, 'WORKSHOP'), (A('4.1.4')-.25, 'WINDA'), (A('4.1.5')-.25, 'HALL'), (A('5.1.1')-.4, 'CITYN'), (A('5.1.3')-.3, 'RAIN'), (A('5.2.1')-.3, 'NIGHT'), (W('5.2.2', 'But')-.25, 'ROOM'), (A('5.2.4')-.25, 'WORKSHOP'), (A('5.3.1')-.3, 'ROOM'),
     (A('5.3.5')-.3, 'NIGHT'), (A('5.3.6')-.25, 'HALL'), (A('6.1.1')-.4, 'OFFICE'), (A('6.1.3')-.3, 'BIRDS'), (A('6.2.1')-.3, 'STADIUM'), (A('6.2.2')-.25, 'OFFICE'), (A('6.2.3')-.3, 'KITCHEN'), (A('6.3.1')-.3, 'WORKSHOP'), (A('6.3.3')-.25, 'MURMUR'), (A('6.3.5')-.3, 'BIRDS'), (A('7.1.1')-.4, 'STADIUM'), (A('7.1.4')-.2, 'COURT'), (A('7.2.1')-.35, 'ROOM'),
     (A('7.2.4')-.2, 'WINDA'), (A('7.2.5')-.25, 'CITYN'), (A('8.1.1')-.4, 'WORKSHOP'), (A('8.1.2')-.25, 'ROOM'), (A('8.1.3')-.25, 'HANGAR'), (A('8.1.5')-.25, 'HALL'), (A('8.1.6')-.25, 'CITYN'), (A('8.2.1')-.35, 'SEA'), (A('8.2.2')-.25, 'ROOM'), (A('8.2.3')-.25, 'BIRDS'), (A('8.2.4')-.3, 'CITYN'), (A('9.1.1')-.4, 'HALL'), (A('9.1.3')-.2, 'OFFICE'), (A('9.1.4')-.25, 'WINDA'),
     (A('9.1.5')-.25, 'ROOM'), (A('9.2.1')-.3, 'SITE'), (A('9.2.3')-.2, 'HALL'), (A('9.2.4')-.25, 'WINDA'), (A('10.1.1')-.4, 'BIRDS'), (A('10.1.2')-.25, 'CITYN'), (A('10.1.3')-.25, 'COURT'), (A('10.1.4')-.25, 'HALL'), (A('10.1.5')-.25, 'CITYN'), (A('10.2.1')-.4, 'CRICKET'), (A('10.2.3')-.2, 'ROOM'), (A('10.2.4')-.2, 'BIRDS'), (A('10.2.5')-.15, 'NIGHT')]
AMB = [(a, b, n) for (a, n), (b, _) in zip(P, P[1:]+[(END, '')])]
PART = {'ROOM': (2, 60), 'HALL': (2, 98), 'COURT': (10, 90), 'MURMUR': (6, 30), 'BIRDS': (2, 58), 'RAIN': (2, 40), 'HANGAR': (5, 90), 'KITCHEN': (5, 95), 'WORKSHOP': (10, 90), 'CABIN': (10, 120), 'CITYN': (10, 120), 'WINDA': (2, 34), 'NIGHT': (2, 28), 'CRICKET': (3, 55), 'STADIUM': (5, 100), 'OFFICE': (5, 100), 'SEA': (10, 90), 'SITE': (5, 80)}
NEW = {**dict.fromkeys(('HANGAR', 'KITCHEN', 'WORKSHOP', 'CABIN'), 'new'), **dict.fromkeys(('CITYN', 'WINDA', 'NIGHT', 'CRICKET', 'STADIUM', 'OFFICE', 'SEA', 'SITE'), 'n10')}  # the others in amb/
LIC = {'KEYBOARD': 'LIC-FS-0120', '1_calm': 'LIC-MUS-0001', '2_poised': 'LIC-MUS-0002', '3_playful': 'LIC-MUS-0003', '3_playful_alt': 'LIC-MUS-0004', '6_energy': 'LIC-MUS-0005', 'BELL': 'LIC-FS-0052', 'BILLS': 'LIC-FS-0024', 'BIRDS': 'LIC-OV-0011', 'BOOM': 'LIC-FS-0034', 'BREAKER': 'LIC-FS-0028', 'BUZZ': 'LIC-FS-0097', 'CABIN': 'LIC-FS-0083', 'CHAIR': 'LIC-FS-0063', 'CHEER': 'LIC-FS-0022', 'CHEW': 'LIC-FS-0045', 'CITYN': 'LIC-FS-0105', 'CLICK': 'LIC-FS-0043', 'CLUCK': 'LIC-FS-0085', 'CLUCK2': 'LIC-FS-0086', 'COIN': 'LIC-FS-0027', 'CORK': 'LIC-FS-0056', 'COURT': 'LIC-FS-0020', 'CRICKET': 'LIC-FS-0094', 'DOOR': 'LIC-FS-0029', 'DRIP': 'LIC-FS-0005', 'FIREW': 'LIC-FS-0035', 'HAIL': 'LIC-FS-0079', 'HAILA': 'LIC-FS-0080', 'HALL': 'LIC-FS-0074', 'HAMMER': 'LIC-FS-0064', 'HANGAR': 'LIC-FS-0089', 'JET': 'LIC-FS-0077', 'KETTLE': 'LIC-FS-0057', 'KEYS': 'LIC-FS-0048', 'KITCHEN': 'LIC-FS-0084', 'LID': 'LIC-FS-0065', 'METALDROP': 'LIC-FS-0108', 'MURMUR': 'LIC-OV-0060', 'NIGHT': 'LIC-FS-0109', 'OFFICE': 'LIC-FS-0107', 'PAGE': 'LIC-FS-0037', 'PASS': 'LIC-FS-0078', 'PING': 'LIC-FS-0033', 'PLANE': 'LIC-FS-0099', 'PLATES': 'LIC-FS-0032', 'POP': 'LIC-FS-0003', 'PROJ': 'LIC-FS-0095', 'RAIN': 'LIC-FS-0018', 'RATCHET': 'LIC-FS-0088', 'ROLL': 'LIC-FS-0059', 'ROOM': 'LIC-FS-0073', 'SCRATCH': 'LIC-FS-0040', 'SCRIBBLE': 'LIC-FS-0050', 'SEA': 'LIC-FS-0101', 'SHOVEL': 'LIC-FS-0036', 'SITE': 'LIC-FS-0103', 'SLAM': 'LIC-FS-0054', 'SLIDE': 'LIC-FS-0062', 'STADIUM': 'LIC-FS-0096', 'STAMP': 'LIC-OV-0004', 'STAMPEDE': 'LIC-FS-0030', 'STATIC': 'LIC-FS-0100', 'STEPS': 'LIC-FS-0051', 'STRETCH': 'LIC-FS-0038', 'STRETCHS': 'LIC-FS-0039', 'SUITCASE': 'LIC-FS-0060', 'SWITCH': 'LIC-FS-0055', 'THUMP': 'LIC-FS-0087', 'THUNDER': 'LIC-FS-0081', 'TILL': 'LIC-FS-0026', 'TREAD': 'LIC-FS-0104', 'TYPE': 'LIC-FS-0049', 'WALKCROWD': 'LIC-FS-0061', 'WATER': 'LIC-FS-0098', 'WHISPER': 'LIC-FS-0106', 'WHOOSH': 'LIC-FS-0001', 'WIND': 'LIC-FS-0047', 'WINDA': 'LIC-FS-0102', 'WORKSHOP': 'LIC-FS-0082', 'ZIP': 'LIC-FS-0066', 'blips': 'LIC-CTA-0004', 'c1': 'LIC-CTA-0006', 'click': 'LIC-CTA-0001', 'ding': 'LIC-CTA-0002', 'pop': 'LIC-CTA-0005', 'swoosh': 'LIC-CTA-0003'}
OFF = {}
G, C, H = -19., -17., -13.  # peak dBFS: gestures (up 2 dB, D-145: never under -20 for a contact), comic and calls, hits
ABOVE, CAP = 8., -10.  # D-145: an effect stands 8 dB (A-weighted) above music + ambience at its place; a lift never goes over this peak
CUES = {  # cue: file, peak, length (s), repeats (s)
 'hinge': ('sfx/LID', G, .6), 'blink': ('cta/pop', C, .4), 'blinks': ('cta/pop', C, .4, (0, .18, .36)), 'soft ping': ('sfx/PING', C, .9), 'tumble': ('sfx/SUITCASE', G, .5, (0, .45, .9, 1.35)), 'last bounce': ('new/THUMP', C, .8), 'birds': ('amb/BIRDS', G-4, 3.), 'stone tap': ('new/THUMP', G, .5), 'tape hum': ('sfx/KETTLE', G-3, 1.5), 'rattle': ('sfx/PLATES', G-2, 1.4),
 'sixty-four ticks': ('sfx/SWITCH', G, .15, tuple(round(i*.22, 2) for i in range(6))), 'shimmer': ('sfx/PING', G, 1.2, (0, .35)), 'doors': ('sfx/DOOR', G, .7), 'paper stack': ('sfx/BILLS', G, 1.4), 'jet engines': ('new/PASS', G-1, 5.), 'wind': ('sfx/WIND', G-3, 2.5), 'coins': ('sfx/COIN', G, .7, (0, .4)), 'far thunder': ('new/THUNDER', G+2, 3.5), 'rain burst': ('new/HAIL', G+1, 1.6), 'drips': ('sfx/DRIP', G, .8, (0, .7)), 'brick scrape': ('sfx/SHOVEL', C, 1.),
 'drip': ('sfx/DRIP', C, .8), 'dull tap': ('new/THUMP', G, .5), 'water pass': ('n10/WATER', G, .9), 'film camera': ('n10/PROJ', G, 3.), 'rulers': ('sfx/LID', G, .3, (0, .13, .27, .4)), 'fast ticks': ('sfx/SWITCH', G, .3, (0, .14, .28, .42, .56, .7)), 'static': ('n10/STATIC', G-3, 1.6), 'paper': ('sfx/PAGE', G, .5), 'paper cut': ('sfx/ZIP', G, .8), 'paper slam': ('sfx/SLAM', C, .8),
 'few steps': ('sfx/STEPS', G-2, 1.2), 'two steps': ('sfx/STEPS', G, .5), 'sign turns': ('sfx/SLIDE', C, .7), 'lights on': ('sfx/BREAKER', G, .7), 'torch click': ('sfx/SWITCH', C, .4), 'wire twang': ('sfx/STRETCHS', G, .5), 'drops on metal': ('n10/METALDROP', G, 3.), 'chalk': ('sfx/SCRATCH', G, .8), 'great creak': ('sfx/STRETCH', C, 1.2),
 'clear rain': ('amb/RAIN', G-2, 3.), 'night crickets': ('n10/NIGHT', G-4, 4.), 'evening crickets': ('n10/CRICKET', G-5, 4.), 'earth thud': ('sfx/BOOM', H-2, 1.), 'wood plane': ('n10/PLANE', G, 1.1), 'scratch': ('sfx/SCRATCH', C, .5), 'stamp': ('sfx/STAMP', G+2, .5), 'ticks': ('sfx/PAGE', G, .4, (0, .35, .7, 1.05, 1.4, 1.75)), 'bright note': ('sfx/BELL', G, .9), 'pen drop': ('sfx/CLICK', C, .3), 'lift ding': ('sfx/BELL', C, .9),
 'adding machine': ('sfx/TILL', G, 1.), 'deep thud': ('sfx/BOOM', H-1, 1.2), 'soft thud': ('new/THUMP', C, .8), 'pen crosses': ('sfx/SCRIBBLE', G, 1.6), 'cup rattle': ('sfx/PLATES', G-1, 1.6), 'screen on': ('sfx/SWITCH', G+2, .4), 'telephone blips': ('cta/blips', G, .8), 'whoosh': ('sfx/WHOOSH', G, .6), 'sparkles': ('sfx/PING', G, .8, (0, .3, .6)),
 'hammer': ('sfx/HAMMER', G, .5, (0, .52, 1.04)), 'digging': ('sfx/SHOVEL', G, 1., (0, 1.05)), 'war drum': ('sfx/BOOM', H, 1.4, (0, .55)), 'flap board': ('sfx/PAGE', G, .3, (0, .16, .32, .5)), 'running steps': ('n10/TREAD', G-1, 4.), 'whooshes': ('sfx/WHOOSH', G, .6, (0, .7, 1.4)), 'cable': ('sfx/STRETCH', G, .7), 'lift drop': ('sfx/ROLL', G, .9), 'crash': ('sfx/SLAM', H, 1.2), 'twelve switches': ('sfx/SWITCH', G, .3, tuple(round(.09*i, 2) for i in range(12))),
 'door bell': ('sfx/BELL', C, .7), 'phone pried open': ('sfx/CLICK', G, .3), 'glass tap': ('sfx/PLATES', G, .4), 'low hit': ('sfx/BOOM', H, 1.5), 'drawer locked': ('sfx/KEYS', G, .7), 'phone buzz': ('n10/BUZZ', G, .9), 'neon': ('sfx/BREAKER', G, .6), 'sand': ('sfx/SHOVEL', G, 1.2), 'balance creak': ('sfx/STRETCHS', C, .7), 'whispers': ('n10/WHISPER', G-1, 4.), 'rope': ('sfx/ZIP', G, .9), 'glass door': ('sfx/DOOR', G, .8), 'dry wind': ('sfx/WIND', G-2, 2.5), 'tarpaulin': ('sfx/PAGE', C, .7),
 'building site': ('n10/SITE', G-4, 4.), 'heavy steps': ('new/THUMP', C, .6, (0, .4, .8)), 'window light': ('sfx/SWITCH', G+2, .4), 'five clicks': ('sfx/CLICK', G, .3, (0, .1, .2, .3, .4)), 'ladder': ('sfx/STEPS', G, 1.4), 'soft turn': ('sfx/WHOOSH', G, .6), 'wood tap': ('sfx/HAMMER', G, .4),
 # D-145, soft families: cards pop (POP), small labels tick (CLICK), writing (SCRIBBLE, TYPE on a screen), things set down (THUMP, LID)
 'card pop': ('sfx/POP', C, .3), 'two pops': ('sfx/POP', C, .3, (0, .2)), 'label tick': ('sfx/CLICK', G, .25), 'pen line': ('sfx/SCRIBBLE', G, .45), 'quote typed': ('kb/KEYBOARD', -13., 4.4), 'line typed': ('kb/KEYBOARD', -15., 2.3), 'palm': ('new/THUMP', G-1, .35), 'jump back': ('sfx/SLIDE', G, .4), 'set down': ('new/THUMP', G, .4), 'box down': ('new/THUMP', C, .6), 'four taps': ('new/THUMP', G, .3, (0, .5, 1., 1.5)), 'bucket clanks': ('sfx/LID', G, .4, (0, .3, .6)),
 'spot on': ('sfx/SWITCH', C, .4), 'cabin chime': ('sfx/BELL', G, .9), 'coin': ('sfx/COIN', C, .7), 'papers up': ('sfx/PAGE', C, .6), 'earth slide': ('sfx/SHOVEL', G, 1.1), 'chair creak': ('sfx/CHAIR', G, .7), 'flag flap': ('sfx/PAGE', G, .7),
 'cta pop': ('cta/pop', C, .5), 'cta click': ('cta/click', C, .4), 'cta swoosh': ('cta/swoosh', C, .7), 'cta blips': ('cta/blips', C, .8), 'cta bell': ('cta/ding', C, .9)}


def load(f):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(f), '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)


def lufs(f):
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', str(f), '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr)[-1])


def start_at(y, m, want, step=.5):
    """Where a passage of m samples starts in a track: as near as possible to `want` (s), with no quiet stretch inside (D-149). Quiet = a second 7 dB under the track."""
    r = 20*np.log10(np.sqrt((y[:len(y)//SR*SR].mean(1).reshape(-1, SR)**2).mean(1))+1e-7); ok = r > np.median(r)-7; last = np.nonzero(ok)[0][-1]+1; k = int(np.ceil(m/SR))
    if k > last: return y[:last*SR], 0., int((~ok[:last]).sum())
    q = min(np.arange(0, last-k+1), key=lambda o: (int((~ok[o:o+k]).sum()), abs(o-want))); return y[:last*SR], float(q), int((~ok[q:q+k]).sum())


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
        f = d/NEW.get(name, 'amb')/f'{name}.mp3'; q, ln = PART[name]; y = load(f)[int(q*SR):int((q+ln)*SR)]; sf.write(str(d/'tmp.wav'), y, SR, subtype='FLOAT'); m = int((b-a)*SR); x = SR; seg = y[:m]
        while len(seg) < m: r = np.linspace(0, 1, x)[:, None]; seg = np.concatenate([seg[:-x], seg[-x:]*np.sqrt(1-r)+y[:x]*np.sqrt(r), y[x:]])
        seg = seg[:m]*10**((AMBL-lufs(d/'tmp.wav'))/20); r = int(.3*SR); seg[:r] *= np.linspace(0, 1, r)[:, None]; seg[-r:] *= np.linspace(1, 0, r)[:, None]; i = int(a*SR); seg = seg[:n-i]; mix[i:i+len(seg)] += seg
        plan.append({'id': '', 'layer': 'amb', 'sound': name, 'at': a, 'end': b, 'rel': AMBL+16, 'action': 'place', 'want': name.lower()})
    cache = {}
    for a, b, name, fo, *off in BEDS:
        f = d/'music'/f'{name}.mp3'
        if name not in cache: cache[name] = (load(f), lufs(f))
        y, l = cache[name]; m = int((b-a)*SR); x = 2*SR; y, o0, quiet = start_at(y, m, (off or [0])[0]); y = y[int(o0*SR):]; seg = y[:m]
        if quiet: print('quiet seconds left in', name, 'at', round(a, 1), ':', quiet)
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
    cards = 0
    for row in (HERE.parent/'05_production/sound_events.tsv').read_text().splitlines()[1:]:
        t, _, what = row.split('\t'); hit = CUES.get(what)
        if not hit: none.append(what); continue
        if what == 'card pop' and (cards := cards+1) % 3 == 0: hit = ('sfx/PAGE', G, .4)  # not one sound for every card
        name, peak, length = hit[:3]; name = INSTEAD.get(name, name); hits = hit[3] if len(hit) > 3 else (0,); gap = min((y-x for x, y in zip(hits, hits[1:])), default=None); key = name == 'kb/KEYBOARD'
        crowd = name.split('/')[-1] in CROWD; peak = min(peak, CROWD_PEAK) if crowd else peak; length = length/LIVE if crowd or key else length  # a crowd is never longer than asked; the keyboard lasts as long as the writing
        plan.append({'id': '', 'layer': 'sfx', 'sound': name.split('/')[-1], 'at': float(t), 'end': round(float(t)+length, 2), 'rel': peak, 'action': what, 'want': what})
        for q in hits:
            k = seen[name] = seen.get(name, -1)+1; y = effect(d/(name+'.mp3'), length, peak, 0 if key else k, start=1.2+(k*5.7)%11 if key else OFF.get(name.split('/')[-1]), gap=gap)
            i = int((float(t)+q)*SR); z = y[:max(0, n-i)]; up = top(z)-10*np.log10(max(ear(bed[i:i+max(len(z), 9600)]).mean(), 1e-12))
            if crowd: up = 99.  # stays under the music
            if up < ABOVE: g = min(ABOVE-up, max(0., CAP-peak)); z = z*10**(g/20); up += g  # too close to the music: lifted, never above CAP
            if up < ABOVE-.01:  # still close: music and ambience step back for the length of the effect, 7 dB at most
                dip = min(7., ABOVE-up); up += dip; r = int(.15*SR); a0 = max(0, i-r); e = np.convolve(np.pad(np.ones(len(z)), r), np.hanning(r)/np.hanning(r).sum(), 'same')[r-(i-a0):]; q2 = mix[a0:a0+len(e)]; q2 -= bed[a0:a0+len(q2)]*(e[:len(q2)]*(1-10**(-dip/20)))[:, None]; bed[a0:a0+len(q2)] *= 1-(e[:len(q2)]*(1-10**(-dip/20)))[:, None]
            over.append((up, float(t)+q, what)); mix[i:i+len(z)] += z; done += 1
    sf.write(str(d/'mix_raw.wav'), mix, SR, subtype='FLOAT')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(d/'mix_raw.wav'), '-af', 'volume=2dB,alimiter=limit=0.80:level=false', '-ar', str(SR), '-c:a', 'pcm_s16le', str(out)], check=True)
    if 'fr' not in voice_file:
        c = {}
        for e in sorted(plan, key=lambda e: e['at']): k = c[e['sound']] = c.get(e['sound'], 0)+1; e['id'] = re.sub(r'^[0-9]_', '', e['sound']).upper()+f'.{k}'; e['file'] = e['sound']; e['at'] = round(e['at'], 2); e['length'] = f"{e['end']-e['at']:.1f} s"; e['place'] = next(r['scene'] for r in reversed(json.loads((HERE.parent/'05_production/animatic.json').read_text())['shots']) if r['from'] <= e['at']+.01)
        (HERE/'sound.plan.json').write_text(json.dumps({'version': 1, 'scene': '010-sony-sensor, final picture', 'duration': round(n/SR, 2), 'voice': 'voice.wav', 'franco_folder': 'channel/music/', 'mix': {'attack_s': 0.15, 'release_s': 0.3, 'gap_min_s': 0.8, 'gap_lift_lu': LIFT, 'amb_duck_db': 0}, 'target': {'lufs': -14.0, 'tp': -1.0},
            'note_fr': 'Rien à fournir : tous les sons sont trouvés et placés. Le mixage est fait par final_mix.py.', 'sounds': {k: {'file': k, 'licence': LIC.get(k)} for k in sorted(c)}, 'events': sorted(plan, key=lambda e: e['at'])}, ensure_ascii=False, indent=1)+'\n')
    o = sorted(over); print('effects above music + ambience, dB: least', round(o[0][0], 1), 'median', round(o[len(o)//2][0], 1), '; under 6 dB:', [(round(float(a), 1), round(b, 1), c) for a, b, c in o if a < 6])
    print('most used:', [(k, v+1, f'{(v+1)/done:.0%}') for k, v in sorted(seen.items(), key=lambda x: -x[1])[:7]]); print(done, 'effects; no sound for:', sorted(set(none))); print('mix', lufs(out), 'LUFS')


if __name__ == '__main__': main(*sys.argv[1:4])
