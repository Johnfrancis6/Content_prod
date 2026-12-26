import subprocess,numpy as np,soundfile as sf
x,sr=sf.read('3_talk_77.wav'); r=np.convolve(x**2,np.ones(int(.02*sr))/int(.02*sr),'same')
def m(a,b): i,j=int(a*sr),int(b*sr); return i+int(np.argmin(r[i:j]))
c=[0,m(1.9,2.1),m(2.25,2.45),m(3.5,3.9),m(4.35,4.6),len(x)]; print([round(k/sr,2) for k in c])
out=[]
for n,(a,b) in enumerate(zip(c,c[1:])):
    s=x[a:b]
    st=-2.0 if n in(1,3) else 0.6
    sf.write('t.wav',s,sr); subprocess.run(['ffmpeg','-v','error','-y','-i','t.wav','-af',f'rubberband=pitch={2**(st/12)}:formant=preserved:pitchq=quality','t2.wav'],check=True)
    s=sf.read('t2.wav')[0]; f=int(.006*sr); s[:f]*=np.linspace(0,1,f); s[-f:]*=np.linspace(1,0,f); out+=[s,np.zeros(int(.16*sr) if n in(0,2) else int(.10*sr) if n in(1,3) else 0)]
sf.write('3t.wav',np.concatenate(out),sr)
