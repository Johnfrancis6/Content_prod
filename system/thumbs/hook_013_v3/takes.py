"""013 hook v3, voice takes: one model load, several seeds, each line cloned from the clip of its tone (blocks/C.md).
takes.py LINES.json SAMPLES_DIR OUT SEED,SEED,...   → OUT/<line>_<ref>_<seed>.wav ; model Qwen3-TTS Base (LIC-QWEN-0001), CPU."""
import json, sys, time, torch, soundfile as sf
from pathlib import Path
from qwen_tts import Qwen3TTSModel
L, smp, out, seeds = sys.argv[1], Path(sys.argv[2]), Path(sys.argv[3]), [int(x) for x in sys.argv[4].split(',')]
out.mkdir(parents=True, exist_ok=True)
nar = json.loads(Path('channel/narrator/narrator.json').read_text())['voice']['tone_clips'] if 'tone_clips' in json.loads(Path('channel/narrator/narrator.json').read_text()).get('voice', {}) else json.loads(Path('channel/narrator/narrator.json').read_text())['tone_clips']
FEM = {'sample': "I didn't know what it was at first. A chat app, I thought. Something to pass the time. Then I saw how many hours went into it, every single night… and I started asking questions.",
       'irony': "Oh, sure. Twenty million dollars. For the company that was worth billions last year. What a bargain.",
       'tension': "No. You don't get to call this a mistake. Somebody decided it was fine. I want to know who — and I want to know when."}
lines = json.loads(Path(L).read_text())['sections'][0]['blocks'][0]['lines']
tts = Qwen3TTSModel.from_pretrained('Qwen/Qwen3-TTS-12Hz-1.7B-Base', device_map='cpu', dtype=torch.bfloat16)
pr = {}
def prompt(key):
    if key not in pr:
        f, t = (smp / f'FEMALE_{key[1]}.mp3', FEM[key[1]]) if key[0] == 'F' else (smp / f'NARRATOR_{key[1]}.mp3', nar[key[1]]['ref_text'])
        pr[key] = tts.create_voice_clone_prompt(ref_audio=str(f), ref_text=t, x_vector_only_mode=False)
    return pr[key]
jobs = [(l, k) for l in lines for k in ([('F', x) for x in FEM] if l['speaker'] == 'ROSA' else [('N', l['tone'])])]
jobs.sort(key=lambda j: -len(j[0]['text']))
for s in seeds:
    torch.manual_seed(s); t0 = time.time()
    w, sr = tts.generate_voice_clone(text=[l['text'] for l, _ in jobs], language=['English'] * len(jobs), voice_clone_prompt=[p for _, k in jobs for p in prompt(k)])
    for (l, k), y in zip(jobs, w): sf.write(out / f"{l['id'][-2:]}_{k[1]}_{s}.wav", y, sr)
    print(s, round(time.time() - t0), 's', round(sum(len(y) for y in w) / sr, 1), 's of voice', flush=True)
