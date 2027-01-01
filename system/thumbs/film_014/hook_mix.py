"""Sound of the hook of 014 on its picture: voice + music + rain + effects (hook_cues.json) -> mix, film, measures.

python hook_mix.py SOUNDS_DIR VOICE.wav SILENT.mp4 OUT_DIR [OPTION_IDS]
Times are seconds of the film = seconds of the voice. Recorded sounds only (D-98); levels of docs/v3/channel/sound.md.
"""
import json, re, subprocess, sys
from pathlib import Path
import numpy as np, soundfile as sf
from scipy.signal import butter, resample_poly, sosfiltfilt
HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[1]/'sound_v3'))
from effects import effect, music, read
SR = 48000
P = json.loads((HERE/'hook_cues.json').read_text())
N = round(P['frames']*SR/30)
db = lambda x: 10**(x/20)
K = lambda y: 10*np.log10(max((y**2).sum(1).mean(), 1e-12))-.691
sos = lambda y, f, kind: sosfiltfilt(butter(2, f, kind, fs=SR, output='sos'), y, axis=0)


def line(points):
    """Gain curve in dB through (time, dB) points."""
    t, v = zip(*points); return db(np.interp(np.arange(N)/SR, t, v))[:, None]


def put(bus, y, t):
    i = int(round(t*SR)); y = y[:N-i]; bus[i:i+len(y)] += y


def ear(x):
    """A-weighted power of a passage, sample by sample."""
    f = np.maximum(np.fft.rfftfreq(len(x), 1/SR), 1.)**2
    g = 1.2589*12194.**2*f**2/((f+20.6**2)*np.sqrt((f+107.7**2)*(f+737.9**2))*(f+12194.**2))
    return np.fft.irfft(np.fft.rfft(x.mean(1))*g, len(x))**2


def edges(y, a, b):
    i, o = max(1, int(a*SR)), max(1, int(b*SR)); y = y.copy(); y[:i] *= np.linspace(0, 1, i)[:, None]; y[-o:] *= np.linspace(1, 0, o)[:, None]; return y


def measure(f):
    e = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', str(f), '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', e)[-1]), float(re.findall(r'Peak:\s+(-?[\d.]+) dBFS', e)[-1])


def main(d, voice, film, out, options=''):
    P['cues'] = [c for c in P['cues'] if not c.get('option') or c['id'] in options.split(',')]  # a cue still to be decided plays only if named
    d, out = Path(d), Path(out); out.mkdir(parents=True, exist_ok=True)
    v, sr = sf.read(voice, always_2d=True); assert sr == SR
    v = np.repeat(v[:N, :1], 2, 1) if v.shape[1] == 1 else v[:N]; v = np.pad(v, ((0, N-len(v)), (0, 0)))
    bus = {k: np.zeros((N, 2)) for k in ('music', 'rain', 'fx')}
    words = [w for l in json.loads((HERE.parents[2]/'videos/014-uber-price/04_audio/words.json').read_text()).values() for w in l if w[1] < N/SR]
    lift = np.zeros(N//480+2)                                       # +3 LU where nobody speaks for 0.45 s or more
    for a, b in zip([0.]+[w[2] for w in words], [w[1] for w in words]+[N/SR]):
        if b-a >= .45: lift[int((a+.1)*100):int((b-.1)*100)] = 3
    lift = np.convolve(lift, np.ones(20)/20, 'same'); lift = db(np.interp(np.arange(N), np.arange(len(lift))*480, lift))[:, None]
    dull = P['dull']; track = read(d/P['music_track'], 'anull')
    for m in P['music']:
        y = track[int(m['start']*SR):int(m['end']*SR)]
        if m.get('lowpass'): y = sos(y, m['lowpass'], 'low')
        y = music(y, m['lufs']); i0 = int(m['t']*SR)
        if m.get('dull'): x = np.clip((np.arange(len(y))/SR+m['t']-dull[0])/.08, 0, 1)[:, None]; y = y*(1-x)+sos(y, 600, 'low')*db(-6)*x
        put(bus['music'], edges(y, .01, .006), m['t'])              # 6 ms: cut dead, no click of its own
    dip = np.zeros(N//480+2)                                        # the music steps back for an instant under the small real gestures
    for c in P['cues']:
        if c.get('dip'):
            i = int(c['t']*100); w = np.concatenate([np.linspace(0, 1, 8), np.ones(int(min(c['len'], .5)*100)+4), np.linspace(1, 0, 25)])*c['dip']; i = max(0, i-10); dip[i:i+len(w)] = np.maximum(dip[i:i+len(w)], w)
    bus['music'] *= lift*line(P['music_gain'])*db(-np.interp(np.arange(N), np.arange(len(dip))*480, dip))[:, None]
    for a in P['ambience']:
        n = int((a['until']-a['t'])*SR); y = read(d/f"{a['file']}.mp3", 'anull')[int(a['start']*SR):][:n]; y = y*db(a['lufs']-K(y))
        x = np.clip((np.arange(len(y))/SR+a['t']-dull[0])/.08, 0, 1)[:, None]; y = y*(1-x)+sos(y, 600, 'low')*db(-6)*x
        put(bus['rain'], edges(y, a['fade'][0], a['fade'][1]), a['t'])
    rows, used = [], {}
    bed = bus['music']+bus['rain']
    for c in P['cues']:
        k = used.get(c['file'], 0); used[c['file']] = k+1
        y = effect(d/f"{c['file']}.mp3", c['len'], c['peak'], k if c.get('vary') else 0, c['start'], wet=c.get('wet', .16))
        if c.get('highpass'): y = sos(y, c['highpass'], 'high'); y *= db(c['peak'])/np.abs(y).max()
        if c.get('hold'):                                          # follows a gesture: no longer than it
            y = y[:int((c['len']+.15)*SR)]; y = edges(y, c.get('in', .01), .15); y *= db(c['peak'])/np.abs(y).max()
        i = int(c['t']*SR); j = min(N, i+int(.35*SR)) if not c.get('hold') else min(N, i+int(c['len']*SR)); h = 960
        top = lambda x: 10*np.log10(max((ear(x)[:len(x)//h*h].reshape(-1, h)).mean(1).max(), 1e-12)); f = lambda x: top(np.pad(x, ((0, max(0, j-i-len(x))), (0, 0)))[:j-i])
        want, cap = (0., c.get('cap', -14.)) if c.get('low') else (8., c.get('cap', -10.))            # D-145: heard above music and rain, in A-weighted level; low = under words
        y *= db(np.clip(want-(f(y)-f(bed[i:j])), 0, max(0, cap-c['peak'])))
        if c.get('pan'): y = y*np.array([min(1, 1-c['pan']), min(1, 1+c['pan'])])
        put(bus['fx'], y, c['t'])
        rows.append({'id': c['id'], 't': c['t'], 'peak': round(20*np.log10(np.abs(y).max()), 1), 'asked': c['peak'], 'over_bed_db': round(f(y)-f(bed[i:j]), 1), 'over_voice_db': round(f(y)-f(v[i:j]), 1)})
    for a, b in P.get('silence_fx', []): bus['fx'][int(a*SR):int(b*SR)] *= 0
    mix = v+sum(bus.values()); raw = out/'raw.wav'; sf.write(raw, mix, SR, subtype='FLOAT'); I, _ = measure(raw); g = -14.-I
    for _ in range(3):                                              # gain, then a look-ahead limiter on the 4x signal
        x = mix*db(g); up = np.abs(resample_poly(x, 4, 1, axis=0)).max(1)[:4*N].reshape(-1, 4).max(1); need = np.minimum(1, db(-1.6)/np.maximum(up, 1e-9))
        w = 240; pad = np.pad(need, (w, w), constant_values=1.); from_ = np.lib.stride_tricks.sliding_window_view(pad, 2*w+1)
        lo = np.concatenate([from_[i:i+48000].min(1) for i in range(0, N, 48000)]); lo = np.convolve(np.pad(lo, w, 'edge'), np.hanning(2*w+1)/np.hanning(2*w+1).sum(), 'valid')
        y = x*lo[:, None]; sf.write(out/'mix.wav', y, SR, subtype='PCM_24'); I, tp = measure(out/'mix.wav'); g += -14.-I
    for k, b in {'voice': v, **bus}.items(): sf.write(out/f'stem_{k}.wav', b, SR, subtype='PCM_24')
    film_out = out/f"{Path(film).stem.replace('_silent', '')}_sound{'_'+options if options else ''}.mp4"
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(film), '-i', str(out/'mix.wav'), '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '320k', '-movflags', '+faststart', str(film_out)], check=True)
    I2, tp2 = measure(film_out)
    lv = {k: [round(K(b[int(a*SR):int(e*SR)]), 1) for a, e in P['windows']] for k, b in {'voice': v, **bus}.items()}
    json.dump({'mix': {'lufs': I, 'true_peak': tp, 'limiter_max_db': round(20*np.log10(lo.min()), 1)}, 'film': {'lufs': I2, 'true_peak': tp2}, 'windows': P['windows'], 'levels': lv, 'cues': rows}, open(out/'measured.json', 'w'), indent=1)
    print('mix', I, tp, 'film', I2, tp2, 'limiter', round(20*np.log10(lo.min()), 1)); print(P['windows']); [print(k, x) for k, x in lv.items()]
    for r in rows: print(f"{r['id']:15s}{r['t']:6.2f} {r['peak']:4} bed {r['over_bed_db']:6.1f} voice {r['over_voice_db']:6.1f}")


if __name__ == '__main__':
    main(*sys.argv[1:6])
