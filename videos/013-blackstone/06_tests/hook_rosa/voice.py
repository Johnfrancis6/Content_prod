# picks takes, trims, soft tails, places lines, words by whisper → voice.wav, words.json
import json,sys,numpy as np,soundfile as sf
from faster_whisper import WhisperModel
from scipy.signal import resample_poly
SR=24000; pick=json.loads(sys.argv[1]) if len(sys.argv)>1 else {}
gap=[1.15,.42,.75,.45,.5,1.1]; txt=[l['text'] for l in json.load(open('hook_lines.json'))['sections'][0]['blocks'][0]['lines']]
m=WhisperModel('small.en',device='cpu',compute_type='int8'); t=.35; parts=[];words=[]
for i,x in enumerate(txt):
    d=pick.get(str(i+1),'take1236'); y,_=sf.read(f'{d}/L01.01.0{i+1}.wav'); y=y if y.ndim==1 else y.mean(1)
    e=np.sqrt(np.convolve(y**2,np.ones(240)/240,'same')); on=np.nonzero(e>e.max()*10**(-42/20))[0]; a=max(0,on[0]-int(.03*SR)); b=min(len(y),on[-1]+int(.12*SR)); y=y[a:b].copy()
    r=np.sqrt((y**2).mean()); f=np.abs(np.fft.rfft(y)); q=np.fft.rfftfreq(len(y),1/SR); hi=20*np.log10(np.sqrt((f[(q>3000)]**2).sum()/(f[(q<3000)&(q>100)]**2).sum()))
    end=20*np.log10(np.sqrt((y[-int(.02*SR):]**2).mean())/r+1e-9); n=int(.09*SR); y[-n:]*=np.cos(np.linspace(0,np.pi/2,n))**2; k=int(.012*SR); y[:k]*=np.linspace(0,1,k); y*=.09/r
    seg,_=m.transcribe(resample_poly(y,2,3).astype(np.float32),language='en',word_timestamps=True,beam_size=5); W=[w for s in seg for w in s.words]
    print(i+1,d,round(len(y)/SR,2),'highs',round(hi,1),'end',round(end,1),''.join(w.word for w in W)); words.append([[w.word.strip(),round(t+w.start,3),round(t+w.end,3)] for w in W])
    parts.append((t,y)); t+=len(y)/SR+gap[i]
o=np.zeros(int(t*SR)+1)
for a,y in parts: i=int(a*SR); o[i:i+len(y)]+=y
sf.write('voice.wav',o,SR); json.dump({'lines':words,'end':round(t,2)},open('hook_times.json','w')); print('end',t)
