"""Mixing engine of 013 (copy of 012, D-149): the approved example of 010 (`final_mix_d149_example.py`) with system/sound_v3/effects.py, plus:
BY (same event, another object), SOFT (places coming in, never lifted), SILENT (events kept silent on purpose), USE (length of a track before its dying tail), a check of quiet stretches in the music.
final_mix.py sets the tables, then calls main()."""
import json, re, subprocess, sys
from pathlib import Path
import numpy as np, soundfile as sf
sys.path.insert(0, str(Path(__file__).resolve().parents[3]/'system/sound_v3'))
from effects import effect, music, INSTEAD, CROWD, CROWD_PEAK
SR = 48000
BED, LIFT, AMBL = -24., 3., -42.  # LUFS: music under the voice (-16), its rise in a silence of 0.8 s or more, ambience
ABOVE, CAP = 8., -10.             # an effect stands 8 dB (A-weighted) above music + ambience; a lift never goes over this peak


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
        f = d/NEW.get(name, 'amb')/f'{name}.mp3'; q, ln = PART[name]; y = load(f)[int(q*SR):int((q+ln)*SR)]; sf.write(str(d/'tmp.wav'), y, SR, subtype='FLOAT'); m = int((b-a)*SR); x = SR; seg = y[:m]
        while len(seg) < m: r = np.linspace(0, 1, x)[:, None]; seg = np.concatenate([seg[:-x], seg[-x:]*np.sqrt(1-r)+y[:x]*np.sqrt(r), y[x:]])
        seg = seg[:m]*10**((AMBL-(8 if name in CROWD else 0)-lufs(d/'tmp.wav'))/20); r = int(.3*SR); seg[:r] *= np.linspace(0, 1, r)[:, None]; seg[-r:] *= np.linspace(1, 0, r)[:, None]; i = int(a*SR); seg = seg[:n-i]; mix[i:i+len(seg)] += seg
        plan.append({'id': '', 'layer': 'amb', 'sound': name, 'at': a, 'end': b, 'rel': AMBL+16, 'action': 'place', 'want': name.lower()})
    cache = {}
    for a, b, name, fo, *off in BEDS:
        f = d/'music'/f'{name}.mp3'
        if name not in cache: cache[name] = (load(f)[:int(USE.get(name, 999)*SR)], 0)  # without the dying tail of the track
        y, l = cache[name]; m = int((b-a)*SR); x = 2*SR; y = y[max(0, min(int((off or [0])[0]*SR), len(y)-m-SR)):]; seg = y[:m]
        while len(seg) < m:                                        # loop with a 2 s cross-fade
            r = np.linspace(0, 1, x)[:, None]; seg = np.concatenate([seg[:-x], seg[-x:]*np.sqrt(1-r)+y[:x]*np.sqrt(r), y[x:]])
        seg = music(seg[:m], BED); fi = int(.05*SR if a == 0 else .4*SR); o = int(fo*SR)
        seg[:fi] *= np.linspace(0, 1, fi)[:, None]; seg[-o:] *= np.linspace(1, 0, o)[:, None]; i = int(a*SR); seg = seg[:n-i]
        mix[i:i+len(seg)] += seg*env[i:i+len(seg), None]
        h = SR//2; s = seg[int(.4*SR):max(len(seg)-o, h+int(.4*SR))]; v = [10*np.log10((s[j:j+h]**2).mean()+1e-12) for j in range(0, len(s)-h+1, h)]; ref = np.median(v)
        gaps = [round(a+.4+j*.5, 1) for j, x_ in enumerate(v) if x_ < ref-12]; print('music', name, round(a, 1), round(b, 1), 'quiet at' if gaps else 'ok', gaps or '')
        plan.append({'id': '', 'layer': 'music', 'sound': name, 'at': a, 'end': b, 'rel': BED+16, 'action': 'story turn', 'want': name[2:]})
    none, done, seen, over, bed = [], 0, {}, [], mix-voice  # bed = music + ambience, to measure each effect against it (D-145)
    def ear(x):  # A-weighted, as the ear hears it: a small click against a bass line
        f = np.maximum(np.fft.rfftfreq(len(x), 1/SR), 1.)**2; g = 1.2589*12194.**2*f**2/((f+20.6**2)*np.sqrt((f+107.7**2)*(f+737.9**2))*(f+12194.**2)); return np.fft.irfft(np.fft.rfft(x.mean(1))*g, len(x))**2
    top = lambda x: 10*np.log10(max(np.convolve(ear(x), np.ones(960)/960, 'valid').max(), 1e-12))  # loudest 20 ms
    nth = {}
    for row in (HERE.parent/'05_production/sound_events.tsv').read_text().splitlines()[1:]:
        t, _, what = row.split('\t'); nth[what] = nth.get(what, 0)+1; hit = CUES.get(BY.get((what, nth[what]), what))  # BY: the same event, another object in the picture
        if what in SILENT: continue
        if not hit: none.append(what); continue
        name, peak, length = hit[:3]; name = INSTEAD.get(name, name); hits = hit[3] if len(hit) > 3 else (0,); gap = min((y-x for x, y in zip(hits, hits[1:])), default=None)
        crowd = name.split('/')[-1] in CROWD; peak = min(peak, CROWD_PEAK) if crowd else peak; length = length/1.8 if crowd else length
        plan.append({'id': '', 'layer': 'sfx', 'sound': name.split('/')[-1], 'at': float(t), 'end': round(float(t)+length, 2), 'rel': peak, 'action': what, 'want': what})
        for q in (hit[3] if len(hit) > 3 else (0,)):
            k = seen[name] = seen.get(name, -1)+1; y = effect(d/(name+'.mp3'), length, peak, k, start=1.2+(k*1.37)%12 if 'KEYB' in name else OFF.get(name.split('/')[-1]), gap=gap)
            i = int((float(t)+q)*SR); z = y[:max(0, n-i)]; up = top(z)-10*np.log10(max(ear(bed[i:i+max(len(z), 9600)]).mean(), 1e-12))
            if crowd or what in SOFT: up = 99.  # a crowd, a place coming in: stays under the music
            if up < ABOVE: g = min(ABOVE-up, max(0., CAP-peak)); z = z*10**(g/20); up += g  # too close to the music: lifted, never above CAP
            if up < ABOVE-.01:  # still close: music and ambience step back for the length of the effect, 7 dB at most
                dip = min(7., ABOVE-up); up += dip; r = int(.15*SR); a0 = max(0, i-r); e = np.convolve(np.pad(np.ones(len(z)), r), np.hanning(r)/np.hanning(r).sum(), 'same')[r-(i-a0):]; q2 = mix[a0:a0+len(e)]; q2 -= bed[a0:a0+len(q2)]*(e[:len(q2)]*(1-10**(-dip/20)))[:, None]; bed[a0:a0+len(q2)] *= 1-(e[:len(q2)]*(1-10**(-dip/20)))[:, None]
            over.append((up, float(t)+q, what)) if up < 99 else None; mix[i:i+len(z)] += z; done += 1
    sf.write(str(d/'mix_raw.wav'), mix, SR, subtype='FLOAT')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(d/'mix_raw.wav'), '-af', 'volume=2dB,alimiter=limit=0.80:level=false', '-ar', str(SR), '-c:a', 'pcm_s16le', str(out)], check=True)
    if 'fr' not in voice_file:
        c = {}
        for e in sorted(plan, key=lambda e: e['at']): k = c[e['sound']] = c.get(e['sound'], 0)+1; e['id'] = re.sub(r'^[0-9]_', '', e['sound']).upper()+f'.{k}'; e['file'] = e['sound']; e['at'] = round(e['at'], 2); e['length'] = f"{e['end']-e['at']:.1f} s"; e['place'] = next(r['scene'] for r in reversed(json.loads((HERE.parent/'05_production/animatic.json').read_text())['shots']) if r['from'] <= e['at']+.01)
        (HERE/'sound.plan.json').write_text(json.dumps({'version': 1, 'scene': '013-blackstone, final picture', 'duration': round(n/SR, 2), 'voice': 'voice.wav', 'franco_folder': 'channel/music/', 'mix': {'attack_s': 0.15, 'release_s': 0.3, 'gap_min_s': 0.8, 'gap_lift_lu': LIFT, 'amb_duck_db': 0}, 'target': {'lufs': -14.0, 'tp': -1.0},
            'note_fr': 'Rien à fournir : tous les sons sont trouvés et placés. Le mixage est fait par final_mix.py.', 'sounds': {k: {'file': k, 'licence': LIC.get(k)} for k in sorted(c)}, 'events': sorted(plan, key=lambda e: e['at'])}, ensure_ascii=False, indent=1)+'\n')
    o = sorted(over); print('effects above music + ambience, dB: least', round(o[0][0], 1), 'median', round(o[len(o)//2][0], 1), '; under 6 dB:', [(round(float(a), 1), round(b, 1), c) for a, b, c in o if a < 6])
    print(done, 'effects; no sound for:', sorted(set(none))); print('mix', lufs(out), 'LUFS')
