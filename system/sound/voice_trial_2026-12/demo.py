import torch,json,sys,time,soundfile as sf
from qwen_tts import Qwen3TTSModel
N=json.load(open('/home/user/Content_prod/channel/narrator/narrator.json'))['tone_clips']
nar=lambda t:(f'narrator/NARRATOR_{t}.mp3',N[t]['ref_text'])
F=lambda t,x:(f'female/FEMALE_{t}.mp3',x)
L=[('1_explain',nar('calm'),"Here's how it works. When a boss sits on both sides of a deal, somebody else has to say yes."),
('2_playful',nar('irony'),"So the buyer is Elon Musk. And the seller? Also Elon Musk. What could possibly go wrong?"),
('3_talk',nar('question'),"Okay, picture the meeting. Who's buying? Me. And who's selling? Also me. Right... then please, leave the room."),
('4_student',nar('question'),"Before we go on, subscribe, right down here!"),
('4b_student',nar('irony'),"Before we go on, subscribe, right down here!"),
('5_woman',F('calm',"We looked at the numbers together. The product was good, people loved it. The problem was simple: every conversation cost us money. And there were millions of them."),"We read every page of the offer. We talked for weeks. And the answer is still no.")]
m=Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-Base",device_map="cpu",dtype=torch.bfloat16)
P=[m.create_voice_clone_prompt(ref_audio=r[0],ref_text=r[1],x_vector_only_mode=False)[0] for _,r,_ in L]
for s in (1234,77):
    t=time.time(); torch.manual_seed(s)
    w,sr=m.generate_voice_clone(text=[x[2] for x in L],language=["English"]*len(L),voice_clone_prompt=P)
    for x,y in zip(L,w): sf.write(f'{x[0]}_{s}.wav',y,sr); print('OUT',x[0],s,round(len(y)/sr,2),flush=True)
    print('SEED',s,round(time.time()-t),flush=True)
