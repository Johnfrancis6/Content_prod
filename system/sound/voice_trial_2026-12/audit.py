"""Voice clip audit: level, background noise, melody (pitch spread), speed. argv: files"""
import sys,subprocess,numpy as np,re
def load(f,sr=16000): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,np.float32)
def f0(x,sr=16000,lo=70,hi=400):
    out=[];n=640
    for i in range(0,len(x)-2*n,160):
        w=x[i:i+2*n]; 
        if np.sqrt((w**2).mean())<.02: continue
        w=(w-w.mean())*np.hanning(2*n); s=np.fft.rfft(w,4*n); a=np.fft.irfft(abs(s)**2)[:n]; a/=a[0]+1e-9
        a=a/(1-np.arange(n)/(2*n)); k=sr//hi+np.argmax(a[sr//hi:sr//lo])
        if a[k]>.6: out.append(sr/k)
    return np.array(out)
if __name__=="__main__": print(f"{'clip':34}{'s':>6}{'LUFS':>7}{'noise':>7}{'SNR':>5}{'pitch':>7}{'melody':>8}{'peak':>6}")
for f in (sys.argv[1:] if __name__=="__main__" else []):
    x=load(f); r=np.sqrt(np.convolve(x**2,np.ones(800)/800,'same')[::400]+1e-12); db=20*np.log10(r)
    L=re.findall(r'I:\s+(-?[\d.]+) LUFS',subprocess.run(['ffmpeg','-i',f,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr)[-1]
    p=f0(x); st=12*np.log2(p/np.median(p)); mel=np.percentile(st,90)-np.percentile(st,10)
    print(f"{f.split('/')[-1][:-4]:34}{len(x)/16000:6.1f}{float(L):7.1f}{np.percentile(db,3):7.0f}{np.percentile(db,90)-np.percentile(db,3):5.0f}{np.median(p):7.0f}{mel:8.1f}{20*np.log10(abs(x).max()):6.1f}")
