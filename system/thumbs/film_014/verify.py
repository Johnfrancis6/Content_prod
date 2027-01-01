"""Second, independent reading of the FINISHED voice: each line is cut out of voice.wav at the times of blocks.json, heard again, compared with the script and with words.json.
verify.py VIDEO VOICE.wav OUT.json [SHARD/SHARDS]   prints: WER, largest gap between a word's time in words.json and the time heard, sound in the silences, level of each line."""
import json, os, sys, numpy as np, soundfile as sf
from difflib import SequenceMatcher
from pathlib import Path
from scipy.signal import resample_poly
from faster_whisper import WhisperModel
R = Path(__file__).resolve().parents[3]; sys.path.insert(0, str(Path(__file__).parent)); sys.path.insert(0, str(R / 'system/sound'))
from final_voice import canon, wer  # noqa: E402
import re
import check  # noqa: E402
V = R / f'videos/{sys.argv[1]}'; B = json.load(open(V / '04_audio/blocks.json')); W = json.load(open(V / '04_audio/words.json')); T = {l['id']: l['spoken'] for l in json.load(open(V / '04_audio/lines.json'))['lines']}; y, sr = sf.read(sys.argv[2]); L = [l for b in B['blocks'] for l in b['lines']]; a, n = map(int, (sys.argv[4] if len(sys.argv) > 4 else '0/1').split('/'))
m = WhisperModel('small.en', device='cpu', compute_type='int8', cpu_threads=int(os.environ.get('THREADS', 2))); check.m = m; nm = lambda s: re.sub(r'[^a-z0-9]', '', s.lower()); out = {}
for i, l in enumerate(L):
    if i % n != a: continue
    s, e = l['start'], l['end']; p = L[i + 1]['start'] if i + 1 < len(L) else len(y) / sr; x = y[int(max(0, s - .2) * sr):int((e + .2) * sr)]; seg, _ = m.transcribe(resample_poly(x, 1, 3).astype(np.float32), language='en', word_timestamps=True, beam_size=5, condition_on_previous_text=False); H = [w for g in seg for w in g.words]
    txt = ''.join(w.word for w in H).strip(); A, C = [nm(w[0]) for w in W[l['id']]], [nm(w.word) for w in H]
    if wer(T[l['id']], txt) > 0:                                                      # the same sound read again: figures in letters, then with more silence before it (small.en sometimes skips the first words)
        z = resample_poly(x, 1, 3).astype(np.float32); txt = min([txt, check.spelled(z), check.spelled(np.concatenate([np.zeros(12800, np.float32), z]))], key=lambda h: wer(T[l['id']], h))
    env = np.sqrt(np.convolve(x ** 2, np.ones(480) / 480, 'same')); loud = env > env.max() * 10 ** (-34 / 20); o0 = max(0, s - .2)
    def st(w): z = np.nonzero(loud[int(w.start * sr):int(w.end * sr)])[0]; return o0 + w.start + (max(0, z[0] / sr - .02) if len(z) else 0)
    d = [abs(W[l['id']][x1 + k][1] - st(H[y1 + k])) for x1, y1, c in SequenceMatcher(None, A, C, autojunk=False).get_matching_blocks() for k in range(c)]
    gap = y[int((e + .01) * sr):int((p - .01) * sr)]; out[l['id']] = dict(wer=wer(T[l['id']], txt), heard=txt, drift_max=round(float(max(d or [0])), 2), drift_median=round(float(np.median(d or [0])), 3), silence_peak=round(float(20 * np.log10(np.abs(gap).max() + 1e-9)) if len(gap) else -180), peak=round(float(20 * np.log10(np.abs(x).max() + 1e-9)), 1))
    o = out[l['id']]; print(l['id'], {k: v for k, v in o.items() if k != 'heard'}, (' '.join(canon(T[l['id']])) + ' | ' + ' '.join(canon(txt))) if o['wer'] else '', flush=True)
json.dump(out, open(sys.argv[3], 'w'), indent=1)
