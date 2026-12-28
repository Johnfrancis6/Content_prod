"""Clean effects and audible music for every final mix: whole attack, natural tail, a little room, never twice the same.

Why (Franco, 2026-12-28, on 010-012): some effects sound harsh, and stop too fast; some music is hardly heard. Measured:
no file is clipped, but the mixers start inside the attack with no fade in, shift the pitch by linear interpolation, and cut
at a fixed length; 16 of the 49 common files live under 0.45 s (POP 0.06 s, CLICK 0.02 s); TYPE has nothing above 8 kHz;
PING is the same file as cta/pop; music sat 16 LU under the voice.

    from effects import effect, music, INSTEAD
    y = effect(file, want, peak_db, k)   file: Path; want: length asked by the cue (s); k: how many times this sound was already used
"""
import subprocess
from functools import lru_cache
import numpy as np
from scipy.signal import fftconvolve, lfilter, resample_poly

SR = 48000
INSTEAD = {'sfx/TYPE': 'kb/KEYBOARD', 'sfx/POP': 'cta/pop', 'sfx/PING': 'cta/ding', 'sfx/CLICK': 'cta/click'}  # weak file: better file
CROWD = {'WALKCROWD', 'CHEER', 'STAMPEDE', 'STADIUM', 'MURMUR', 'HALL', 'COURT', 'FAIR'}  # voices of many people: never lifted, never longer (D-149)
CROWD_PEAK = -30.  # dBFS at most
LIVE = 1.8          # an effect may ring up to this many times the length asked, if the recording does
RATIO = ((1, 1), (28, 29), (33, 32), (18, 19), (20, 19))  # pitch variants, about +-5 %


def read(f, chain):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(f), '-af', chain, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)


@lru_cache(None)
def source(f):
    y = read(f, 'anull')
    return y - y.mean(0)


@lru_cache(None)
def room():
    n = int(.32*SR); r = np.random.default_rng(7).standard_normal((n, 2))*np.exp(-np.arange(n)/(.07*SR))[:, None]; r[:int(.008*SR)] = 0
    r = np.stack([np.convolve(r[:, c], np.ones(6)/6, 'same') for c in (0, 1)], 1)
    return r/np.sqrt((r**2).sum(0))


def effect(f, want, peak, k=0, start=None, wet=.16, gap=None):
    """start: seconds into the file (else its first sound); gap: seconds to the next hit of the same cue, so that tails do not pile up."""
    y = source(str(f)); e = np.abs(y).max(1)
    s = int(start*SR) if start is not None else int(np.argmax(e > e.max()*.05))
    y = y[max(0, s-int(.006*SR)):]                                       # the attack is kept whole
    m = max(1, len(y)//960); r = 20*np.log10(np.sqrt((y[:m*960].mean(1).reshape(-1, 960)**2).mean(1))+1e-7) if len(y) >= 960 else np.zeros(1)
    alive = (np.nonzero(r > r.max()-38)[0][-1]+1)*.02                    # where the recording really dies
    ln = min(alive, max(want*LIVE*(1, .9, 1.12, .95, 1.05)[k % 5], .35), gap*1.6 if gap else 99)
    y = y[:max(int(ln*SR), 480)].copy(); i = min(144, len(y)//4); o = max(int(len(y)*.4), min(480, len(y)//2))
    y[:i] *= np.linspace(0, 1, i)[:, None]; y[-o:] *= (np.cos(np.linspace(0, np.pi, o))*.5+.5)[:, None]
    up, dn = RATIO[k % 5]
    if up != dn: y = resample_poly(y, up, dn, axis=0)
    y = np.pad(y, ((0, len(room())), (0, 0))); y += wet*np.stack([fftconvolve(y[:, c], room()[:, c])[:len(y)] for c in (0, 1)], 1)
    return y*10**(peak/20)/np.abs(y).max()


def bell(y, f0, gain, q):
    a = 10**(gain/40); w = 2*np.pi*f0/SR; al = np.sin(w)/(2*q); c = np.cos(w)
    return lfilter(np.array([1+al*a, -2*c, 1-al*a])/(1+al/a), np.array([1, -2*c/(1+al/a), (1-al/a)/(1+al/a)]), y, axis=0)


def music(y, target):
    """One passage of a track at `target` LUFS (gated, measured on the passage itself: a quiet stretch of a track is no longer lost), with a 4 dB dip where the voice speaks (2.2 kHz)."""
    y = bell(y, 2200., -4., .8)
    k = lfilter([1.53512485958697, -2.69169618940638, 1.19839281085285], [1, -1.69065929318241, .73248077421585], y, axis=0)
    k = lfilter([1., -2., 1.], [1, -1.99004745483398, .99007225036621], k, axis=0); h = int(.1*SR); n = max(1, (len(k)-4*h)//h+1)
    c = np.concatenate([[0.], np.cumsum((k**2).sum(1))]); i = np.arange(n)*h; p = (c[np.minimum(i+4*h, len(k))]-c[i])/(4*h)+1e-12
    g = p[10*np.log10(p)-.691 > -70]; g = g if len(g) else p; g2 = g[10*np.log10(g) > 10*np.log10(g.mean())-10]
    return y*10**((target-(10*np.log10(g2.mean())-.691))/20)
