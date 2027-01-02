"""All the checks of the film mix. python film_check.py OUT_DIR PICTURE.mp4 MUSIC_DIR [words] -> OUT_DIR/check.json. words: speech recognition of the full mix, 4 processes."""
import json, re, subprocess, sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
import numpy as np, soundfile as sf
HERE = Path(__file__).resolve().parent; sys.path.insert(0, str(HERE))
from hook_mix import SR, measure
from film_mix import N
O = Path(sys.argv[1]); R = HERE.parents[2]; JOIN = {'hook|b02': 39.2, 'b02|b03': 91.5, 'b03|b04': 199.267, 'b04|b06': 343.833, 'b06|b07': 454.7, 'b07|b08': 521.467}
rd = lambda f: sf.read(O/f, always_2d=True)[0]
def L(y):
    from scipy.signal import lfilter
    k = lfilter([1., -2., 1.], [1, -1.99004745483398, .99007225036621], lfilter([1.53512485958697, -2.69169618940638, 1.19839281085285], [1, -1.69065929318241, .73248077421585], y, axis=0), axis=0); return round(float(10*np.log10(max((k**2).sum(1).mean(), 1e-12))-.691), 1)
W = [(a, b, w, l) for l, ws in json.loads((R/'videos/014-uber-price/04_audio/words.json').read_text()).items() for w, a, b in ws]


VC = O/'voice_wer.json'; CACHE = json.loads(VC.read_text()) if VC.exists() else {}          # the voice alone is read once: its file does not change


def words(k):
    from faster_whisper import WhisperModel
    from scipy.signal import resample_poly
    sys.path.insert(0, str(R/'system/sound')); from final_voice import canon, wer
    m = WhisperModel('small.en', device='cpu', compute_type='int8', cpu_threads=1); out = []
    S = json.loads((R/'videos/014-uber-price/04_audio/lines.json').read_text()); S = S if isinstance(S, list) else S.get('lines', S); said = {l['id']: l.get('spoken') or l.get('voice') or l['text'] for l in (S if isinstance(S, list) else S.values())}
    ids = list(dict.fromkeys(w[3] for w in W))
    for l in ids[k::4]:
        a, b = min(w[0] for w in W if w[3] == l), max(w[1] for w in W if w[3] == l); res = []
        for name in ('014_film_mix.wav',)+(() if CACHE else ('stem_voice.flac',)):
            y, _ = sf.read(O/name, start=max(0, int((a-.25)*SR)), stop=min(N, int((b+.35)*SR)), always_2d=True); y = resample_poly(y.mean(1), 1, 3).astype(np.float32)
            t = ''.join(s.text for s in m.transcribe(y, language='en', beam_size=5, condition_on_previous_text=False)[0]).strip(); res.append((t, round(wer(said[l], t), 3)))
        if max(x[1] for x in res) > 0: out.append((l, res[0][1], (CACHE.get(l, 0.) if CACHE else res[1][1]), ' '.join(canon(said[l])), ' '.join(canon(res[0][0]))))
    return out


def main():
    r = {}; mix = rd('014_film_mix.wav'); st = {k: rd(f'stem_{k}.flac') for k in ('voice', 'music', 'ambience', 'effects')}; J = json.loads((O/'mix.json').read_text()); fx = [e['seen'] for e in J['effects']]
    fr = int(subprocess.run(['ffprobe', '-v', 'error', '-count_packets', '-select_streams', 'v', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', sys.argv[2]], capture_output=True, text=True).stdout.strip().strip(','))
    r['length'] = {'picture_frames': fr, 'mix_samples': len(mix), 'exact': len(mix) == fr*SR//30}; I, tp = measure(O/'014_film_mix.wav'); r['lufs'], r['true_peak'] = I, tp
    r['clipped_samples'] = int((np.abs(mix) >= .999).sum()); r['sum_of_stems_max_difference_db'] = round(20*np.log10(np.abs(mix[int(39.2*SR):]-sum(st.values())[int(39.2*SR):]).max()+1e-9), 1)
    r['joins'] = {k: {'mix_2s_before': L(mix[int((t-2)*SR):int(t*SR)]), 'mix_2s_after': L(mix[int(t*SR):int((t+2)*SR)]), 'bed_0.3s_before': L((st['ambience']+st['music'])[int((t-.3)*SR):int(t*SR)]), 'bed_0.3s_after': L((st['ambience']+st['music'])[int(t*SR):int((t+.3)*SR)]), 'step_at_cut': round(float(np.abs(mix[int(t*SR)]-mix[int(t*SR)-1]).max()), 4)} for k, t in JOIN.items()}
    P = json.loads((HERE/'film_beds.json').read_text()); r['music'] = []
    for t0, t1, f, s, fi, fo, _, why in P['music']:
        y = st['music'][int(t0*SR):int(t1*SR)]; h = SR//4; e = 10*np.log10((y[:len(y)//h*h]**2).sum(1).reshape(-1, h).mean(1)+1e-12)[2:-2]; quiet = [round(t0+(i+2)*.25, 2) for i, x in enumerate(e) if x < np.median(e)-20]
        r['music'].append({'from': t0, 'to': t1, 'track': f, 'level': L(y), 'voice_over_music': round(L(st['voice'][int(t0*SR):int(t1*SR)])-L(y), 1), 'holes': quiet})
    g = [(a, b) for a, b in zip([39.2]+fx, fx+[N/SR]) if b-a > 6]; r['over_6s_without_effect'] = [(a, b, round(b-a, 1)) for a, b in g]
    r['three_in_half_second'] = [a for a, b in zip(fx, fx[2:]) if b-a < .5]
    n = {}; [n.__setitem__(e['file'], n.get(e['file'], 0)+1) for e in J['effects']]; r['most_used'] = {k: f'{v/len(fx):.1%}' for k, v in sorted(n.items(), key=lambda x: -x[1])[:5]}
    r['weak_effects'] = [(e['seen'], e['sound'], e['over_bed_db'], e['lowered_for']) for e in J['effects'] if e['over_bed_db'] < 0]
    r['over_-10'] = [e['seen'] for e in J['effects'] if e['peak'] > -9.9]
    stop = sum(st[k] for k in ('music', 'ambience'))[int(470.08*SR):int(478.02*SR)]; r['time_stop_bed_peak'] = float(np.abs(stop).max())
    q = {k: [L(st['effects'][int(a*SR):int(b*SR)]), L(mix[int(a*SR):int(b*SR)])] for k, (a, b) in {'glint 84.55-85.5': (84.55, 85.5), 'die 276.3-276.66': (276.3, 276.66), 'nobody 229.7-230.5': (229.7, 230.5), 'written 400.1-400.78': (400.1, 400.78), 'result 239.0-239.8': (239., 239.8), 'question 598.2-600.7': (598.2, 600.7)}.items()}; r['silences_effects_then_mix'] = q
    b8 = lambda a: round(20*np.log10(np.abs(st['effects'][int((a-.02)*SR):int((a+.25)*SR)]).max()+1e-9), 1); r['same_weight'] = {'umbrella, die, coupon': [b8(529.2), b8(534.49), b8(536.36)], 'trays': [b8(479.48), b8(479.64)], 'calculators put down': [b8(495.58), b8(495.93)], 'keys 1, keys 2': [b8(504.75), b8(514.55)]}
    amb = st['ambience'][:, 0]; h = SR//10; e = 20*np.log10(np.abs(amb[:len(amb)//h*h]).reshape(-1, h).max(1)+1e-9); r['ambience_loudest'] = [(round(i*.1, 1), round(float(e[i]), 1)) for i in np.argsort(-e)[:1]]; r['market_peak'] = round(float(max(e[393:900].max(), e[2735:3020].max())), 1)
    json.dump(r, open(O/'check.json', 'w'), indent=1); [print(k, v) for k, v in r.items() if k not in ('music', 'weak_effects')]; print('music', [(m['from'], m['level'], m['voice_over_music'], m['holes']) for m in r['music']]); print(len(r['weak_effects']), 'weak', [x[:3]+([x[3][0]] if x[3] else []) for x in map(list, r['weak_effects'])])


if __name__ == '__main__':
    if 'words' in sys.argv:
        with ProcessPoolExecutor(4) as p: b = [x for l in p.map(words, range(4)) for x in l]
        json.dump(b, open(O/'words_check.json', 'w'), indent=1); VC.write_text(json.dumps({'-': 0., **{x[0]: x[2] for x in b}})); print(len(b), 'lines differ'); [print(x) for x in b]
    else: main()
