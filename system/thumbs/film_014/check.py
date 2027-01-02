"""Measures the takes: words heard, WER, pace, ending, room, pitch, long holes. check.py LINES.json TAKES_DIR [SHARD/SHARDS] → TAKES_DIR/check/<take>.json (kept: only new takes are read), then a table of refusals.
Refused: WER over 3 %, over 4.5 words per second, a word of the line missing at the end, a hole over 1.3 s, background above -45 dB in the silences, pitch far from the narrator."""
import glob, json, os, re, sys, numpy as np, soundfile as sf
from pathlib import Path
from scipy.signal import resample_poly
R = Path(__file__).resolve().parents[3]; sys.path.insert(0, str(R / 'system/sound'))
from final_voice import canon, wer  # noqa: E402
m = None
def spelled(y16, prompt=None, words=False):
    """Second reading with digits and $ forbidden: 'sixty-six' and 'sixty-six dollars' are both written $66 by the first reading."""
    ids = [i for i in range(m.hf_tokenizer.get_vocab_size()) if re.search(r'[0-9$£€%]', m.hf_tokenizer.decode([i]))]
    seg, _ = m.transcribe(y16, language='en', beam_size=5, condition_on_previous_text=False, suppress_tokens=[-1] + ids, word_timestamps=words); seg = list(seg)
    return [w for s in seg for w in s.words] if words else ''.join(s.text for s in seg).strip()
def measure(k, f):
    global m
    from faster_whisper import WhisperModel
    m = m or WhisperModel('small.en', device='cpu', compute_type='int8', cpu_threads=int(os.environ.get('THREADS', 2)))
    l = T[k[:8]]; y, sr = sf.read(f); y16 = resample_poly(y, 2, 3).astype(np.float32); seg, _ = m.transcribe(y16, language='en', word_timestamps=True, beam_size=5, condition_on_previous_text=False); W = [w for s in seg for w in s.words]
    r = 20 * np.log10(np.sqrt((y[:len(y) // 480 * 480].reshape(-1, 480) ** 2).mean(1)) + 1e-7); top = np.percentile(r, 90)
    F = np.abs(np.fft.rfft(y)); q = np.fft.rfftfreq(len(y), 1 / sr); hi = 20 * np.log10(np.sqrt((F[q > 3000] ** 2).sum() / (F[(q < 3000) & (q > 100)] ** 2).sum())); P = []; v = y[:len(y) // 960 * 960].reshape(-1, 960)
    for x in v[np.sqrt((v ** 2).mean(1)) > .03]:
        c = np.correlate(x, x, 'full')[959:]; lo, h = sr // 350, sr // 75; j = lo + c[lo:h].argmax()
        if c[j] > .5 * c[0]: P.append(sr / j)
    txt = first = ''.join(w.word for w in W).strip()
    if wer(l['spoken'], txt) > 0 and re.search(r'[0-9$]', txt):
        two = spelled(y16)
        if wer(l['spoken'], two) < wer(l['spoken'], txt): txt = two
    V = W                                                                                 # times of the words: a figure written $2.36 has one time for five words, so they come from the reading in letters
    if re.search(r'[0-9$]', first):
        two = spelled(y16, words=True)
        if wer(l['spoken'], ''.join(w.word for w in two)) <= .03: V = two
    rf, h = canon(l['spoken']), canon(txt); on = np.nonzero(r > top - 42)[0]
    return dict(wer=wer(l['spoken'], txt), heard=txt, first_reading=first, dur=round(len(y) / sr, 2), wps=round(len(l['spoken'].replace('-', ' ').split()) / max(.1, (on[-1] - on[0] + 1) * .02), 2), script_wps=round(len(l['text'].split()) / max(.1, (on[-1] - on[0] + 1) * .02), 2), last=rf[-1:] == h[-1:],
                hi=round(float(hi), 1), floor=round(float(np.percentile(r, 3) - top)), pitch=round(float(np.median(P))) if P else 0, spread=round(float(np.std(12 * np.log2(np.array(P) / np.median(P)))), 2) if P else 0, end=round(float(r[-4:].mean() - top), 1), lead=round(float(on[0] * .02), 2),
                hole=round(max([b.start - a.end for a, b in zip(W, W[1:])] or [0]), 2), diff=' '.join(rf) + ' | ' + ' '.join(h) if rf != h else '', words=[[w.word.strip(), round(w.start, 3), round(w.end, 3)] for w in V])
def why(c): return [n for n, t in (('wer', c['wer'] > .03), ('fast', c['script_wps'] > 4.5), ('last', not c['last']), ('hole', c['hole'] > 1.3), ('room', c['floor'] > -45), ('pitch', not 95 <= c['pitch'] <= 175)) if t]
if __name__ == '__main__':
    T = {l['id']: l for l in json.load(open(sys.argv[1]))}; D = Path(sys.argv[2]); O = D / 'check'; O.mkdir(exist_ok=True); a, b = map(int, (sys.argv[3] if len(sys.argv) > 3 else '0/1').split('/'))
    F = [f for f in sorted(D.glob('*.wav')) if not (O / (f.stem + '.json')).exists()]
    for f in F[a::b]: c = measure(f.stem, f); json.dump(c, open(O / (f.stem + '.json'), 'w')); print(f.stem, {x: c[x] for x in ('wer', 'dur', 'script_wps', 'floor', 'pitch', 'spread', 'end', 'hole')}, why(c), c['diff'], flush=True)
