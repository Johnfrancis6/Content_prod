"""Voice purity: mean normalised autocorrelation peak of voiced frames (1 = one clean voice; doubling lowers it), as HNR dB."""
import sys,numpy as np
from audit import load
def hnr(f,sr=16000,n=640):
    x=load(f); o=[]
    for i in range(0,len(x)-2*n,160):
        w=x[i:i+2*n]
        if np.sqrt((w**2).mean())<.1*np.sqrt((x**2).mean())*3: continue
        w=(w-w.mean())*np.hanning(2*n); h=np.hanning(2*n); A=lambda v:np.fft.irfft(abs(np.fft.rfft(v,4*n))**2)[:n]
        a=A(w)/A(h); a/=a[0]; k=40+np.argmax(a[40:228]); r=min(a[k],.9999)
        if r>.5: o.append(10*np.log10(r/(1-r)))
    return np.mean(o),len(o)
for f in sys.argv[1:]: print(f"{f:28} HNR {hnr(f)[0]:5.1f} dB")
