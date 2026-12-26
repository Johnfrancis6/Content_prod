"""Version 3: no pitch shifter, no compressor. Separate takes; answers and student 4 % faster and higher by plain resampling (one waveform, cannot double)."""
import subprocess,numpy as np,soundfile as sf
def up(f,k): subprocess.run(['ffmpeg','-v','error','-y','-i',f,'-af',f'asetrate=24000*{k},aresample=24000','t.wav'],check=True); return sf.read('t.wav')[0]
def trim(x):
    e=np.where(abs(x)>.006)[0]; return x[max(0,e[0]-480):e[-1]+1200]
def lev(x): v=x[abs(x)>.01]; return x*(.11/np.sqrt((v**2).mean()))
def fade(x): x=x.copy(); x[:120]*=np.linspace(0,1,120); x[-480:]*=np.linspace(1,0,480); return x
g=lambda f,k=1: fade(lev(trim(up(f,k) if k!=1 else sf.read(f)[0])))
z=lambda s:np.zeros(int(24000*s))
D=np.concatenate([g('d1_77.wav'),z(.28),g('d2_1234.wav',1.04),z(.32),g('d3_1234.wav'),z(.28),g('d4_77.wav',1.04),z(.45),g('d5_1234.wav')])
sf.write('g_dialog.wav',np.clip(D,-.89,.89),24000)
s=g('st_77.wav',1.04); r=np.convolve(s**2,np.ones(480)/480,'same'); a,b=int(.6*24000),int(1.4*24000); c=a+int(np.argmin(r[a:b])); print('gap at',c/24000,10*np.log10(r[c]+1e-12))
T=np.zeros(24000*6); p=int(.75*24000); q=int(2.1*24000); T[p:p+c]+=s[:c]; T[q:q+len(s)-c]+=s[c:]
sf.write('g_student.wav',np.clip(T,-.89,.89),24000); print(abs(D).max(),abs(T).max(),len(D)/24000)
sf.write('g_raw.wav',lev(trim(sf.read('2_playful_1234.wav')[0])).clip(-.89,.89),24000)
