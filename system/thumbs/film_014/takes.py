"""Voice takes of the film, one model load, batches of lines of near length; a take already on disk is kept.
takes.py LINES.json CLIPS_DIR OUT SEED[,SEED] [ID,ID… or @FILE]   → OUT/<id>_<seed>.wav, OUT/compute.jsonl (Qwen3-TTS Base, LIC-QWEN-0001, CPU)
An ID may be a prefix (01, 01.02). WD_DTYPE=bf16 (CPU with amx_bf16) or f32; BATCH=7. Every speaker is the narrator, from the clip of the line's tone (D-138); place.py raises the characters."""
import glob, json, os, sys, time, numpy as np, torch, soundfile as sf
from pathlib import Path
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(int(os.environ.get('THREADS', 4)))
smp, out, seeds = Path(sys.argv[2]), Path(sys.argv[3]), [int(x) for x in sys.argv[4].split(',')]; out.mkdir(parents=True, exist_ok=True)
nar = json.loads((Path(__file__).resolve().parents[3] / 'channel/narrator/narrator.json').read_text())['tone_clips']
want = None
if len(sys.argv) > 5: want = tuple((Path(sys.argv[5][1:]).read_text().replace('\n', ',') if sys.argv[5][0] == '@' else sys.argv[5]).strip(',').split(','))
L = [l for l in json.loads(Path(sys.argv[1]).read_text()) if want is None or l['id'].startswith(want)]
local = glob.glob(os.path.expanduser('~/.cache/huggingface/hub/models--Qwen--Qwen3-TTS-12Hz-1.7B-Base/snapshots/*/'))           # already on disk: no call to the hub
dt = torch.bfloat16 if os.environ.get('WD_DTYPE', 'f32') == 'bf16' else torch.float32
t0 = time.time(); tts = Qwen3TTSModel.from_pretrained(local[0].rstrip('/') if local else 'Qwen/Qwen3-TTS-12Hz-1.7B-Base', device_map='cpu', dtype=dt); pr = {}; print('model', dt, round(time.time() - t0), 's', flush=True)
# the model decodes the whole reference clip again before every line; 3 s of it are enough as a run-up, the rest is replaced by silence of the same length
st = tts.model.speech_tokenizer; st.model.float(); full = st.decode; REF = []
def decode(items):
    o = []                                                                          # one line at a time: the whole batch at once fills the memory (killed at 14 GB, 2026-12-30)
    for c, n in zip(items, REF): k = max(0, n - 38); w, sr = full([{'audio_codes': c['audio_codes'][k:]}]); o.append(np.concatenate([np.zeros(k * 1920, w[0].dtype), w[0]]))
    return o, sr
st.decode = decode
def prompt(tone):
    if tone not in pr: pr[tone] = tts.create_voice_clone_prompt(ref_audio=str(smp / f"NARRATOR_{tone}.mp3"), ref_text=nar[tone]['ref_text'], x_vector_only_mode=False)
    return pr[tone]
BATCH = int(os.environ.get('BATCH', 7)); n = lambda l: len(l['spoken'].split())
for s in seeds:
    todo = [l for l in sorted(L, key=lambda l: -len(l['spoken'])) if not (out / f"{l['id']}_{s}.wav").exists()]      # near length together: a batch costs as much as its longest line
    for i in range(0, len(todo), BATCH):
        b = todo[i:i + BATCH]; torch.manual_seed(s); t0 = time.time(); P = [p for l in b for p in prompt(l['tone'])]; REF[:] = [int(p.ref_code.shape[0]) for p in P]
        w, sr = tts.generate_voice_clone(text=[l.get('say', l['spoken']) for l in b], language=['English'] * len(b), voice_clone_prompt=P, max_new_tokens=int(max(n(l) for l in b) * 7 + 60))   # a take that never stops is cut, then refused by check.py
        for l, y in zip(b, w): sf.write(out / f".{l['id']}_{s}.tmp", y, sr, format='WAV', subtype='PCM_16'); os.replace(out / f".{l['id']}_{s}.tmp", out / f"{l['id']}_{s}.wav")
        r = dict(seed=s, lines=[l['id'] for l in b], compute_s=round(time.time() - t0, 1), audio_s=round(sum(len(y) for y in w) / sr, 1), dtype=str(dt)[6:])
        open(out / 'compute.jsonl', 'a').write(json.dumps(r) + '\n'); print(r, flush=True)
