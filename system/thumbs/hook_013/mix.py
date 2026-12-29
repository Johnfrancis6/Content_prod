import json,re,subprocess,sys,numpy as np,soundfile as sf
sys.path.insert(0,'/home/user/Content_prod/system/sound_v3'); from effects import effect,music,SR
D='/tmp/claude-0/s/775772029901/scratchpad/snd/'; T=json.load(open('cues.json')); W=json.load(open('hook_times.json')); n=int(W['end']*SR)
def load(f): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,2).astype(float)
def lufs(f): return float(re.findall(r'I:\s+(-?[\d.]+) LUFS',subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',f,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr)[-1])
subprocess.run(['ffmpeg','-v','error','-y','-i','voice.wav','-af','highpass=f=70','-ar',str(SR),'-ac','2','v48.wav'],check=True); v=load('v48.wav')*10**((-16-lufs('v48.wav'))/20); mix=np.zeros((n,2)); mix[:len(v)]+=v[:n]
def put(y,t):
    i=max(0,int(t*SR)); y=y[:n-i]; mix[i:i+len(y)]+=y
P=load('mus/3_playful.mp3')
for a,b,off,fo,lv in [(0,T['same']-.12,0,.12,-23.5),(T['bs']+.35,T['D']+.05,36,.1,-23.5),(T['E']+.0,W['end'],20,.9,-23)]:
    y=music(P[int(off*SR):int((off+b-a)*SR)].copy(),lv); k=int(.05*SR); y[:k]*=np.linspace(0,1,k)[:,None]; o=int(fo*SR); y[-o:]*=np.linspace(1,0,o)[:,None]; put(y,a)
for a,b,f,q in [(0,T['B'],'a10/new/NIGHT.mp3',2),(T['B'],W['end'],'a10/new/CITYN.mp3',10)]:
    y=load(f)[int(q*SR):int((q+b-a+.3)*SR)]; sf.write('t.wav',y,SR); y=y*10**((-42-lufs('t.wav'))/20); k=int(.2*SR); y[:k]*=np.linspace(0,1,k)[:,None]; y[-k:]*=np.linspace(1,0,k)[:,None]; put(y,a)
nv=T['never']-.1; g0=T['house']+.1; g1=T['hotel']+.08
E=[('sfx/STRETCHS',.6,.4,-22),('sfx/COIN',T['goes']+.12,.8,-15),('cta/pop',T['goes']+.32,.3,-19),('sfx/STRETCH',nv-.05,.7,-19),('sfx/KEYS',nv+.62,.6,-17),('sfx/WHOOSH',nv+.85,.6,-17),('cta/blips',T['B']-.62,.4,-19),
('sfx/BOOM',g0-.02,.9,-13),('sfx/SHOVEL',g0+.25,1.,-18),('sfx/HAMMER',T['owner'],.5,-15),('sfx/WHOOSH',g1-.5,.5,-19),('sfx/BOOM',g1-.02,.9,-13),('sfx/SHOVEL',g1+.25,1.,-19),('sfx/HAMMER',g1+.62,.5,-15),('sfx/BREAKER',T['bs']-.04,.8,-12),('new/BUZZ',T['bs']+.02,.5,-25),
('sfx/KEYS',T['C']+.2,.8,-17),('sfx/COIN',T['C']+.5,.6,-18),('sfx/COIN',T['C']+1.1,.6,-19),('sfx/COIN',T['C']+1.75,.6,-19),('sfx/HAMMER',T['spend']-.35,.4,-17),('sfx/HAMMER',T['spend']+.1,.4,-17),('sfx/HAMMER',T['people'],.4,-16),
('sfx/ZIP',T['D'],.4,-20),('sfx/WHOOSH',T['E']-.05,.6,-17),('sfx/STRETCHS',T['rosa']-.1,.4,-19),('sfx/KEYS',T['giant'],.6,-17),('sfx/TILL',W['end']-1.0,1.,-18)]
bed=mix.copy()
for i,(f,t,ln,pk) in enumerate(E): put(effect((f'a10/{f}.mp3' if 'BUZZ' in f else D+f+'.mp3'),ln,pk,i%5),t)
pk=np.abs(mix).max(); mix=np.tanh(mix*1.0/.89)*.89 if pk>.89 else mix; sf.write('mix.wav',mix,SR,subtype='PCM_24'); print('peak',round(pk,2),'LUFS',lufs('mix.wav'),len(mix)/SR)
