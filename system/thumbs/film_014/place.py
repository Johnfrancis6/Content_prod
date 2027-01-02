"""Chosen takes of the whole film → one voice file and its real times.
place.py VIDEO LINES.json TAKES_DIR OUT_DIR   → OUT/voice.wav (48 kHz mono), OUT/S01.wav…, videos/VIDEO/04_audio/lines.json, words.json, blocks.json, OUT/marks.json
videos/VIDEO/04_audio/choices.json: take {id: seed} (else the best take by check.py), gap {id: silence after the line, s}, pause {id: {"word": extra silence after it, s}}.
Silence after a line: GAP below by the tone and what follows, never less than the script's '> silence:'. Characters: the same voice 4 % higher and faster by resampling (D-138). Endings: the whole take is kept, soft tail of 90 ms (D-154)."""
import glob, json, re, subprocess, sys, datetime, numpy as np, pyloudnorm, soundfile as sf
from difflib import SequenceMatcher
from fractions import Fraction
from pathlib import Path
from scipy.signal import resample_poly
H = Path(__file__).resolve().parent; R = H.parents[2]; sys.path.insert(0, str(H))
from check import why  # noqa: E402
from choices import choices  # noqa: E402
V, LN, D, O = sys.argv[1], sys.argv[2], Path(sys.argv[3]), Path(sys.argv[4]); SR = 48000; O.mkdir(parents=True, exist_ok=True); A = R / f'videos/{V}/04_audio'
S = json.load(open(R / f'videos/{V}/02_story/script.json')); L = {l['id']: l for l in json.load(open(LN))}; C = choices(V); RAISE = Fraction(104, 100)
GAP = dict(line=.7, reply=.5, punch=.95, place=1.1, chapter=1.4)                     # s: next line, a character answers, after a reveal/question/irony, other scene, other chapter (a page turns)
K = {i: {int(f.stem[9:]): json.load(open(f)) for f in sorted((D / 'check').glob(i + '_*.json'))} for i in L}
def cost(c): return 10 * len(why(c)) + 100 * c['wer'] + max(0, c['end'] + 30) / 5 + max(0, c['script_wps'] - 3.9) * 4 + max(0, c['hole'] - .9) * 3 - min(c['spread'], 5) * .3      # lower is better: right words, whole ending, calm pace, lively tone
TAKE = {i: C['take'].get(i) or min(k, key=lambda s: cost(k[s])) for i, k in K.items()}
nm = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())
def align(text, b):
    a = text.split(); A_, B_ = [nm(x) for x in a], [nm(x[0]) for x in b]; o = [None] * len(a)
    for t, x1, x2, y1, y2 in SequenceMatcher(None, A_, B_, autojunk=False).get_opcodes():
        if x1 == x2: continue
        if t == 'equal':
            for i in range(x2 - x1): o[x1 + i] = [a[x1 + i], b[y1 + i][1], b[y1 + i][2]]
        else:                                                                         # heard with another spelling ($89 for eighty-nine dollars): the stretch is shared between its words
            s, e = (b[y1][1], b[y2 - 1][2]) if y2 > y1 else ((b[y1 - 1][2] if y1 else 0.), (b[y1][1] if y1 < len(b) else b[-1][2])); w = np.cumsum([0] + [len(x) + 1 for x in A_[x1:x2]]); w = w / w[-1]
            for i in range(x2 - x1): o[x1 + i] = [a[x1 + i], s + (e - s) * w[i], s + (e - s) * w[i + 1]]
    return o
def snap(y, w):
    """After a full stop or a comma, Whisper often starts the next word up to 0.25 s late: it starts where the sound starts again after the longest silence between the two."""
    e = np.sqrt(np.convolve(y ** 2, np.ones(480) / 480, 'same')); q = e < e.max() * 10 ** (-36 / 20)
    for a, b in zip(w, w[1:]):
        if a[0][-1] not in '.,?!:"': continue
        lo, hi = int((a[1] + .05) * SR), int((b[2] - .03) * SR); r = np.flatnonzero(np.diff(np.concatenate([[0], q[lo:hi].astype(int), [0]]))).reshape(-1, 2)
        if not len(r): continue
        u = r[np.argmax(r[:, 1] - r[:, 0])]
        if u[1] - u[0] > .1 * SR and lo + u[1] < hi: a[2] = min(a[2], (lo + u[0]) / SR + .03); b[1] = (lo + u[1]) / SR - .01
def line(i):
    l, s = L[i], TAKE[i]; c = K[i][s]; y, sr = sf.read(D / f'{i}_{s}.wav'); up = l['speaker'] != 'NARRATOR'; f = Fraction(SR, sr) / (RAISE if up else 1); y = resample_poly(y, f.numerator, f.denominator); k = float(1 / RAISE) if up else 1.
    w = [[x, p * k, q * k] for x, p, q in align(l['spoken' if len(l['spoken'].split()) == len(l['text'].split()) else 'text'], c['words'])]; w = [[x, p, q] for x, (_, p, q) in zip(l['text'].split(), w)]; e = np.sqrt(np.convolve(y ** 2, np.ones(480) / 480, 'same')); on = np.nonzero(e > e.max() * 10 ** (-46 / 20))[0]; a, b = max(0, on[0] - int(.03 * SR)), min(len(y), on[-1] + int(.16 * SR))
    y, e = y[a:b], e[a:b]; w = [[x, max(0., p - a / SR), min((b - a) / SR, q - a / SR)] for x, p, q in w]; w[0][1] = min(w[0][1], .05); loud = e > e.max() * 10 ** (-34 / 20); cuts = []
    for n_, x in enumerate(w):                                                        # Whisper often starts a word inside the silence before it: a word begins and ends where there is sound
        p, q = int(x[1] * SR), int(x[2] * SR); z = np.nonzero(loud[p:q])[0]
        if len(z): x[1], x[2] = (p + max(0, z[0] - int(.02 * SR))) / SR, (p + min(q - p, z[-1] + int(.04 * SR))) / SR
        r = np.flatnonzero(np.diff(np.concatenate([[0], (e[int(x[1] * SR):int(x[2] * SR)] < e.max() * 10 ** (-38 / 20)).astype(int), [0]]))).reshape(-1, 2); r = [u for u in r if u[1] - u[0] > .14 * SR]      # a silence inside a word: what comes before it is the tail of the last word
        if r and x is not w[0] and r[-1][0] < (.35 if w[n_ - 1][0][-1] in '.?!' else .17) * SR and x[2] - x[1] - r[-1][1] / SR > .05: x[1] += r[-1][1] / SR - .01
    for word, sec in C['pause'].get(i, {}).items():
        j = next(j for j, x in enumerate(w[:-1]) if x[0].strip('"') == word); lo, hi = int(max(0, w[j][2] - .2) * SR), int((w[j + 1][1] + .2) * SR); m = np.convolve(e[lo:hi], np.ones(960) / 960, 'same'); z = lo + 480 + int(np.argmin(m[480:-480])); q = 20 * np.log10(e[z] / e.max() + 1e-9)
        if q > -32: print('  ', i, 'after', word, f'{q:.0f} dB: not silent, skipped'); continue
        cuts.append((z, sec, j))
    cuts.sort(); pts = [0] + [c_[0] for c_ in cuts] + [len(y)]; seg = []
    for j in range(len(pts) - 1):
        z = y[pts[j]:pts[j + 1]].copy(); m = int((.09 if j == len(pts) - 2 else .03) * SR); z[-m:] *= np.cos(np.linspace(0, np.pi / 2, m)) ** 2; h = int(.01 * SR); z[:h] *= np.linspace(0, 1, h); seg.append(z)
        if j < len(cuts): seg.append(np.zeros(int(cuts[j][1] * SR)))
    w = [[x, p + sum(s_ for _, s_, jj in cuts if n > jj), q + sum(s_ for _, s_, jj in cuts if n > jj)] for n, (x, p, q) in enumerate(w)]; y = np.concatenate(seg); snap(y, w); pad = np.concatenate([y, np.zeros(max(0, int(.5 * SR) - len(y)))])
    y = y * 10 ** ((-16 - pyloudnorm.Meter(SR).integrated_loudness(pad)) / 20); pk = np.abs(y).max(); lim = 10 ** (-1.5 / 20)
    if pk > lim: th = .6; y = np.where(np.abs(y) > th, np.sign(y) * (th + (lim - th) * np.tanh((np.abs(y) - th) / (lim - th))), y)      # rare peaks rounded, never cut
    return y, w
B = [b | {'sec': s['id']} for s in S['sections'] for b in s['blocks']]; seq = [(l, b) for b in B for l in b['lines']]; t = C.get('lead', .4); parts = []; words = {}; span = {}; blocks = []; lj = []
for n, (l, b) in enumerate(seq):
    i = l['id'][1:]; y, w = line(i); s = TAKE[i]; c = K[i][s]; nx = seq[n + 1] if n + 1 < len(seq) else None; e = t + len(y) / SR; span[i] = (t, e); parts.append((t, y)); words[l['id']] = [[x, round(t + p, 3), round(t + max(p + .02, q), 3)] for x, p, q in w]
    last = nx is None or nx[1]['id'] != b['id']; g = GAP['punch'] if l['tone'] in ('reveal', 'question', 'irony') else GAP['line']
    if not last and nx[0]['speaker'] != l['speaker'] and nx[0]['speaker'] != 'NARRATOR': g = GAP['reply']
    if last: g = max(0 if nx is None else GAP['chapter'] if nx[1]['sec'] != b['sec'] else GAP['place'], b.get('silence_s', 0))
    g = C['gap'].get(i, g); seeds = sorted(K[i]); sc = {k: v for k, v in K[i].items()}
    lj.append(dict(id=l['id'], speaker=l['speaker'], tone=l['tone'], text=l['text'], spoken=L[i]['spoken'], ref_clip=f"NARRATOR_{C.get('clip', {}).get(i, l['tone'])}.mp3", file=f"takes/{i}_{s}.wav", take=seeds.index(s) + 1, seed=s, candidates=[dict(seed=k, wer=v['wer']) for k, v in sorted(sc.items())], duration_s=round(len(y) / SR, 3), words_per_s=round(len(l['text'].split()) / (len(y) / SR), 2), heard=c['heard'], wer=c['wer'], end_db=c['end'], retake=bool(why(K[i][min(K[i])])), status='ok' if not why(c) else 'flagged') | (dict(pitch_semitones=.68) if l['speaker'] != 'NARRATOR' else {}) | (dict(verdict=C['verdict'][i]) if i in C.get('verdict', {}) else {}))
    if not blocks or blocks[-1]['id'] != b['id']: blocks.append(dict(id=b['id'], file=f"{b['sec']}.flac", start=round(t, 3), end=0, lines=[], gap_after_s=0))
    blocks[-1]['lines'].append(dict(id=l['id'], start=round(t, 3), end=round(e, 3))); blocks[-1]['end'] = round(e, 3); blocks[-1]['gap_after_s'] = round(g, 2); t = e + g
v = np.zeros(int(round(t * SR)) + 1)
for a, y in parts: v[int(round(a * SR)):int(round(a * SR)) + len(y)] += y
sf.write(O / 'voice.wav', v, SR, subtype='PCM_16'); first = {}; W = sum(len(l['text'].split()) for l, _ in seq); day = datetime.date.today().isoformat()
for s in S['sections']:                                                               # a chapter starts in the middle of the silence before it
    k = [b for b in blocks if b['id'][1:3] == s['id'][1:]]; first[s['id']] = k[0]['start']
cut = [0.] + [round(first[s] - .45, 3) for s in list(first)[1:]] + [len(v) / SR]
for s, a, b in zip(first, cut, cut[1:]): sf.write(O / f'{s}.wav', v[int(a * SR):int(b * SR)], SR, subtype='PCM_16')
cj = [json.loads(x) for x in open(D / 'compute.jsonl')] if (D / 'compute.jsonl').exists() else []; dump = lambda p, o: open(p, 'w').write(json.dumps(o, indent=1, ensure_ascii=False) + '\n')
tp = dict(takes=sum(len(x['lines']) for x in cj), compute_s=round(sum(x['compute_s'] for x in cj), 1), audio_s=round(sum(x['audio_s'] for x in cj), 1), x_real_time=round(sum(x['compute_s'] for x in cj) / max(1, sum(x['audio_s'] for x in cj)), 2), where='cloud container, 4 CPU with amx_bf16')
dump(A / 'lines.json', dict(video=V, script_version=S['version'], date=day, model='Qwen/Qwen3-TTS-12Hz-1.7B-Base', mode='ICL voice clone with ref_text (ref_clip per line)', vo1_max_wer=.03, first_seed=22, throughput=tp, lines=lj))
(A / 'words.json').write_text('{\n' + ',\n'.join(f' "{k}": {json.dumps(x, ensure_ascii=False)}' for k, x in words.items()) + '\n}\n')
dump(A / 'blocks.json', dict(video=V, script_version=S['version'], date=day, sample_rate=SR, loudness='each line -16 LUFS (BS.1770), peaks under -1.5 dBFS', gap_s=GAP['line'], running_time_s=round(len(v) / SR, 3), words=W, wpm_with_gaps_and_silences=round(W / (len(v) / SR) * 60, 1), blocks=blocks))
dump(O / 'marks.json', dict(length=round(len(v) / SR, 3), chapters=[dict(id=s, start=a, end=b, seconds=round(b - a, 1)) for s, a, b in zip(first, cut, cut[1:])], pages=[dict(after=f'S{n:02d}', start=max(x['end'] for x in blocks if x['end'] < first[s]), end=first[s]) for n, s in enumerate(first) if n], takes={i: TAKE[i] for i in L}))
mm = lambda x: f'{int(x // 60)}:{x % 60:04.1f}'; print('film', mm(len(v) / SR), f'{W / (len(v) / SR) * 60:.0f} words/min'); [print(s, mm(a), mm(b), f'{b - a:.1f} s') for s, a, b in zip(first, cut, cut[1:])]; print('flagged', [(l['id'], why(K[l['id'][1:]][l['seed']]), l['wer']) for l in lj if l['status'] != 'ok'])
