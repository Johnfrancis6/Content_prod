"""Sound of the whole film 014 on its locked picture: hook final_v3 as it is, then voice + music + ambience + effects.

python film_mix.py SOUNDS_DIR MUSIC_DIR VOICE.flac HOOK_FINAL_DIR OUT_DIR   (about 1 min on 4 CPU)
Masters: film_cues.txt (effects), film_palette.txt (files), film_beds.json (ambience, music). Times = seconds of the film = seconds of the voice.
Recorded sounds only (D-98). Levels of docs/v3/channel/sound.md and system/sound_v3/effects.py.
"""
import json, re, sys, zlib
from multiprocessing import get_context
from pathlib import Path
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
HERE = Path(__file__).resolve().parent
sys.path[:0] = [str(HERE), str(HERE.parents[1]/'sound_v3')]
from effects import bell, effect, music, read
from hook_mix import SR, K, db, ear, edges, measure, sos
FRAMES, HOOK = 18056, 1176
N, H = FRAMES*SR//30, HOOK*SR//30
KEY = set('''never random confirmed double doubles two three four five six eight ten twelve twenty thirty forty fifty sixty eighty hundred eleven fourteen ninety quarter tenth third half percent dollars cents
uber kalanick sam leo nina lyft sandy napkin surge yes umbrella umbrellas die coupon discount discounts insurance driver base price prices personal privacy age income study nobody nothing always raise raises stop cause same neighbor switch comparison subscribe'''.split())
CLASS = {'n': (-18., 8., -12.), 'l': (-21., 4., -16.), 's': (-14., 8., -10.)}   # asked peak, dB over the bed (A-weighted), highest peak


def cues():
    pal = {}
    for l in (HERE/'film_palette.txt').read_text().splitlines():
        if l and l[0] != '#':
            n, f, c, hp = [x.strip() for x in l.split('|')]; v = []
            for x in f.split():
                x, _, pre = x.partition('<'); i, a = x.split('@'); v.append((i, float(a), float(pre or 0)))
            pal[n] = (v, c, float(hp))
    out, turn = [], {}
    for l in (HERE/'film_cues.txt').read_text().splitlines():
        if not l or l[0] == '#': continue
        ts, n, ln, opt, what = [x.strip() for x in l.split('|')]
        if n == 'rest': continue
        vs, c, hp = pal[n]; o = dict(x.split('=') if '=' in x else (x, '1') for x in opt.split())
        c = next((k for k in 'lsn' if k in o), c)
        for t in ts.split(','):
            k = turn.get(n, 0); turn[n] = k+1; f, a, pre = vs[int(o['v']) if 'v' in o else k % len(vs)]
            t = float(t); land = float(o.get('at', t)); land = land if pre == 0 or 'at' in o else t
            out.append(dict(t=round(land-pre, 3), seen=t, sound=n, file=f, start=max(0., a-pre), pre=pre, len=float(ln), cls=c, hold='hold' in o, pan=float(o.get('pan', 0)), pk=float(o['pk']) if 'pk' in o else None, k=k, same='v' in o and n in ('glasstap', 'dicewood'), hp=hp, what=what))
    return sorted(out, key=lambda c: c['t'])


def steady(y, n):
    """Start of the steadiest passage of n samples: no single loud noise inside (sound_lessons, 2026-12-14)."""
    h = SR//2; r = 10*np.log10((y[:len(y)//h*h].mean(1).reshape(-1, h)**2).mean(1)+1e-12); m = min(len(r)-1, n//h+1); med = np.median(r)
    pk = 20*np.log10(np.abs(y[:len(y)//h*h]).max(1).reshape(-1, h).max(1)+1e-9)
    return int(np.argmin([pk[i:i+m].max()-med+abs(r[i:i+m].mean()-med) for i in range(max(1, len(r)-m))]))*h


def bed(a):
    t0, t1, f, lv, fi, fo, _ = a; n = int(round((t1-t0)*SR)); y = read(SND/f'{f}.mp3', 'anull'); y = y[:len(y)-SR//5]; y = sos(y, 110, 'high')
    if f == '577503': y = sos(y, 700, 'low')
    if 174 < t0 < 175: y = sos(y, 2500, 'low')
    if t0 == 580.5: y = y[5*SR:]
    elif len(y) > n: y = y[steady(y, n):]
    x = int(1.5*SR)
    while len(y) < n:                                                # longer than the file: the same passage again, crossed over 1.5 s
        w = np.sqrt(np.linspace(0, 1, x))[:, None]; z = y[-x:]*w[::-1]+y[:x]*w; y = np.concatenate([y[:-x], z, y[x:]])
    y = y[:n]; y = y*db(lv-K(y))
    from scipy.ndimage import minimum_filter1d, uniform_filter1d      # no single loud noise in an ambience; crowd: peaks at -30 at most (D-149)
    e = minimum_filter1d(np.minimum(1, db(-31. if f == '544338' else lv+13)/np.maximum(np.abs(y).max(1), 1e-9)), 961); y = y*uniform_filter1d(e, 481)[:, None]
    return 'ambience', t0, edges(y, fi, fo)


def tune(m):
    t0, t1, f, s, fi, fo, lp, _ = m; n = int(round((t1-t0)*SR)); y = read(MUS/f'{f}.mp3', 'anull')[int(s*SR):][:n]; assert len(y) == n, m
    if lp: y = sos(y, lp, 'low')
    return 'music', t0, edges(music(y, -24), fi, fo)


def item(a): return tune(a) if len(a) == 8 else bed(a)


def level(x):
    h = 480
    if len(x) < h: return -120.
    return 10*np.log10(max(ear(x)[:len(x)//h*h].reshape(-1, h).mean(1).max(), 1e-12))


def one(c):
    """One effect: whole attack and its own end, heard above the bed, never over a word."""
    want = CLASS[c['cls']]; ask = c['pk'] if c['pk'] is not None else want[0]; cap = max(want[2], ask); i = int(round(c['t']*SR))
    y = effect(SND/f"{c['file']}.mp3", c['len']+c['pre'], ask, 0 if c['same'] else c['k'], c['start']+.006, wet=.16)
    y = sos(y, c['hp'], 'high') if c['hp'] else y
    if c['hold']: y = edges(y[:int((c['len']+.12)*SR)], .012, min(.12, c['len']/3))
    y = y*db(ask)/np.abs(y).max(); y = y[:N-i]
    w = min(len(y), int((c['pre']+max(.35, c['len'] if c['hold'] else 0))*SR)); b = BED[i:i+w]; a = level(y[:w]); g = 0. if c['pk'] is not None else float(np.clip(want[1]-(a-level(b)), -6 if c['cls'] == 'l' else 0, cap-ask))
    low, word = 0., ''
    for s, e, x in WORDS:
        if e > c['t'] and s < c['t']+len(y)/SR:
            p, q = int(max(s, c['t'])*SR), int(min(e, c['t']+len(y)/SR)*SR)
            if q-p < 960: continue
            over = level(y[max(0, p-i):q-i])+g-level(V[int(s*SR):int(e*SR)])+(14. if x in KEY else 9.)
            if over > low: low, word = over, x
    y = y*db(g-low)
    if c['pan']: y = y*np.array([min(1, 1-c['pan']), min(1, 1+c['pan'])])
    r = {**{k: c[k] for k in ('t', 'seen', 'sound', 'file', 'start', 'len', 'cls', 'what')}, 'peak': round(20*np.log10(np.abs(y).max()), 1), 'over_bed_db': round(level(y[:w])-level(b), 1), 'lowered_for': [word, round(low, 1)] if low else None}
    return c['t'], y.astype(np.float32), r


def limit(x, top):
    """Look-ahead limiter on the 4x signal."""
    n = len(x); up = np.abs(resample_poly(x, 4, 1, axis=0)).max(1)[:4*n].reshape(-1, 4).max(1); need = np.minimum(1, db(top)/np.maximum(up, 1e-9)); w = 240
    from scipy.ndimage import minimum_filter1d
    lo = minimum_filter1d(need, 2*w+1, mode='nearest'); k = np.hanning(2*w+1); lo = np.convolve(np.pad(lo, w, 'edge'), k/k.sum(), 'valid'); return x*lo[:, None], lo


def main(snd, mus, voice, hook, out):
    global SND, MUS, BED, V, WORDS
    SND, MUS, hook, out = Path(snd), Path(mus), Path(hook), Path(out); out.mkdir(parents=True, exist_ok=True)
    v, sr = sf.read(voice, always_2d=True); assert sr == SR; v = np.pad(np.repeat(v[:N, :1], 2, 1), ((0, max(0, N-len(v))), (0, 0))); V = v
    WORDS = [(a, b, re.sub(r'[^a-z]', '', x.lower()) if not re.search(r'\d', x) else 'hundred') for l in json.loads((HERE.parents[2]/'videos/014-uber-price/04_audio/words.json').read_text()).values() for x, a, b in l]
    P = json.loads((HERE/'film_beds.json').read_text()); C = cues(); ctx = get_context('fork')
    bus = {k: np.zeros((N, 2)) for k in ('music', 'ambience', 'effects')}
    with ctx.Pool(4) as p:
        for k, t, y in p.imap_unordered(item, P['ambience']+P['music']): i = int(round(t*SR)); y = y[:N-i]; bus[k][i:i+len(y)] += y
    lift = np.zeros(N//480+2)                                       # +3 LU where nobody speaks for 0.45 s or more
    for a, b in zip([0.]+[w[1] for w in WORDS], [w[0] for w in WORDS]+[N/SR]):
        if b-a >= .45: lift[int((a+.1)*100):int((b-.1)*100)] = 3
    lift = np.convolve(lift, np.ones(20)/20, 'same'); bus['music'] *= db(np.interp(np.arange(N), np.arange(len(lift))*480, lift)+np.interp(np.arange(N)/SR, *zip(*P['music_gain'])))[:, None]
    full = bus['music']
    for turn in (0, 1):                                             # second turn: the music steps back 6 dB at most for an instant where an effect is hidden (as in the hook)
        BED = bus['music']+bus['ambience']; rows = []; bus['effects'] = np.zeros((N, 2)); dip = np.zeros(N//480+2)
        with ctx.Pool(4) as p:
            for c, (t, y, r) in zip(C, p.imap(one, C, 8)):
                i = int(round(t*SR)); bus['effects'][i:i+len(y)] += y; rows.append(r); d = {'n': 6., 'l': 3., 's': 8.}[c['cls']]-r['over_bed_db']
                if d > 0:
                    k = int((t+c['pre'])*100); w = np.concatenate([np.linspace(0, 1, 9), np.ones(int(min(c['len'], .4)*100)+3), np.linspace(1, 0, 28)])*min(6., d); k = max(0, k-9); w = w[:len(dip)-k]; dip[k:k+len(w)] = np.maximum(dip[k:k+len(w)], w)
        if not turn: bus['music'] = full*db(-np.interp(np.arange(N), np.arange(len(dip))*480, dip))[:, None]
    stop = lambda a, b: [bus[k].__setitem__(slice(int(a*SR), int(b*SR)), 0) for k in ('music', 'ambience')]
    stop(470.076, 478.03)
    hs = {k: sf.read(hook/f'stem_{f}.flac', always_2d=True)[0] for k, f in (('voice', 'voice'), ('music', 'music'), ('ambience', 'rain'), ('effects', 'fx'))}; hm = sf.read(hook/'mix.wav', always_2d=True)[0]
    assert len(hm) == H; s = sum(hs.values()); q = np.abs(s).max(1) < .3; g = float((s[q]*hm[q]).sum()/(s[q]**2).sum())     # the gain of the approved hook
    for k in bus: bus[k][:H] = hs[k]
    print('hook gain dB', round(20*np.log10(g), 2), 'voice same', float(np.abs(hs['voice']-v[:H]).max()), 'hook fx at its end dBFS', round(20*np.log10(np.abs(hs['effects'][-480:]).max()+1e-9), 1))
    mix = (v+sum(bus.values()))*g; y, lo = limit(mix, -1.6); y[:H] = hm; sf.write(out/'014_film_mix.wav', y, SR, subtype='PCM_24')
    for k, b in {'voice': v, **bus}.items(): sf.write(out/f'stem_{k}.flac', b*g, SR, subtype='PCM_24')
    I, tp = measure(out/'014_film_mix.wav')
    json.dump({'samples': len(y), 'frames': len(y)*30/SR, 'lufs': I, 'true_peak': tp, 'gain_db': round(20*np.log10(g), 2), 'limiter_max_db': round(20*np.log10(lo[H:].min()), 1), 'effects': rows}, open(out/'mix.json', 'w'), indent=1)
    print('mix', I, tp, 'limiter', round(20*np.log10(lo[H:].min()), 1), len(rows), 'effects after the hook', len(y)*30/SR, 'frames')


if __name__ == '__main__': main(*sys.argv[1:6])
