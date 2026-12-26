import torch,time,soundfile as sf
src=open('demo.py').read().split("L=[")[0]; exec(src)
Q,I,C=nar('question'),nar('irony'),nar('calm')
L=[('d1',Q,"Okay, picture the meeting. Who's buying?"),('d2',I,"That would be me."),('d3',Q,"And who's selling?"),('d4',I,"Well... also me."),('d5',Q,"Right. Then please, leave the room."),('st',I,"Before we go on, subscribe, right down here!")]
m=Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-Base",device_map="cpu",dtype=torch.bfloat16)
P=[m.create_voice_clone_prompt(ref_audio=r[0],ref_text=r[1],x_vector_only_mode=False)[0] for _,r,_ in L]
for s in (1234,77,5):
    torch.manual_seed(s); w,sr=m.generate_voice_clone(text=[x[2] for x in L],language=["English"]*len(L),voice_clone_prompt=P)
    for x,y in zip(L,w): sf.write(f'{x[0]}_{s}.wav',y,sr)
