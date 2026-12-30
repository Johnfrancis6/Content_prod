"""Voice takes of the film, one model load, batches of 12 lines of the same length; a take already on disk is kept.
takes.py LINES.json SAMPLES_DIR OUT SEED,SEED [SECTION,SECTION]   → OUT/<id>_<seed>.wav (Qwen3-TTS Base, LIC-QWEN-0001, CPU)"""
import glob, json, os, sys, time, numpy as np, torch, soundfile as sf
from pathlib import Path
from qwen_tts import Qwen3TTSModel
smp, out, seeds = Path(sys.argv[2]), Path(sys.argv[3]), [int(x) for x in sys.argv[4].split(',')]; out.mkdir(parents=True, exist_ok=True)
N = json.loads(Path('channel/narrator/narrator.json').read_text()); nar = N.get('voice', {}).get('tone_clips') or N['tone_clips']
FEM = {'irony': "Oh, sure. Twenty million dollars. For the company that was worth billions last year. What a bargain."}
L = [l for l in json.loads(Path(sys.argv[1]).read_text()) if len(sys.argv) < 6 or l['id'][:2] in sys.argv[5].split(',')]
local = glob.glob(os.path.expanduser('~/.cache/huggingface/hub/models--Qwen--Qwen3-TTS-12Hz-1.7B-Base/snapshots/*/'))           # already on disk: no call to the hub
tts = Qwen3TTSModel.from_pretrained(local[0].rstrip('/') if local else 'Qwen/Qwen3-TTS-12Hz-1.7B-Base', device_map='cpu', dtype=torch.float32); pr = {}   # float32: this CPU has no bfloat16 unit
# the model decodes the whole reference clip again before every line; 3 s of it are enough as a run-up, the rest is replaced by silence of the same length
st = tts.model.speech_tokenizer; st.model.float(); full = st.decode; REF = []
def decode(items):
    o = []                                                                          # one line at a time: the whole batch at once fills the memory (killed at 14 GB, 2026-12-30)
    for c, n in zip(items, REF): k = max(0, n - 38); w, sr = full([{'audio_codes': c['audio_codes'][k:]}]); o.append(np.concatenate([np.zeros(k * 1920, w[0].dtype), w[0]]))
    return o, sr
st.decode = decode
def prompt(l):
    k = (l['speaker'], l['tone'])
    if k not in pr: f, t = (f"FEMALE_{k[1]}.mp3", FEM[k[1]]) if k[0] == 'ROSA' else (f"NARRATOR_{k[1]}.mp3", nar[k[1]]['ref_text']); pr[k] = tts.create_voice_clone_prompt(ref_audio=str(smp / f), ref_text=t, x_vector_only_mode=False)
    return pr[k]
BATCH = 7; pairs = [('02', '03'), ('04', '05'), ('06', '07'), ('08', '09')]      # lines of near length together: a batch costs as much as its longest line
for s in seeds:
    for pair in pairs:
        todo = [l for l in sorted(L, key=lambda l: -len(l['text'])) if l['id'][:2] in pair and not (out / f"{l['id']}_{s}.wav").exists()]
        for i in range(0, len(todo), BATCH):
            b = todo[i:i + BATCH]; torch.manual_seed(s); t0 = time.time(); P = [p for l in b for p in prompt(l)]; REF[:] = [int(p.ref_code.shape[0]) for p in P]
            w, sr = tts.generate_voice_clone(text=[l['text'] for l in b], language=['English'] * len(b), voice_clone_prompt=P, max_new_tokens=int(max(len(l['text'].split()) for l in b) * 7 + 60))   # a take that never stops is cut, then refused by check.py
            for l, y in zip(b, w): sf.write(out / f"{l['id']}_{s}.wav", y, sr)
            print(pair, s, len(b), 'lines', round(time.time() - t0), 's', round(sum(len(y) for y in w) / sr), 's of voice', flush=True)
