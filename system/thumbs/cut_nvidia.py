import numpy as np
from PIL import Image
from scipy import ndimage as N
a=np.asarray(Image.open('raw.png').convert('RGB')).astype(int); H,W,_=a.shape
r,g,b=a[...,0],a[...,1],a[...,2]
sm=(r<75)&(g<100)&(b<115)&(b>=r+6)&(a.max(-1)>17)       # dark blue ground
sm|=(g>r+18)&(g>b+4)&(np.arange(H)[:,None]<545)&(a.max(-1)<190)  # green haze over the card
lab,n=N.label(sm); keep=np.unique(np.concatenate([lab[2,:],lab[:300,2],lab[:300,-3],lab[500,420:480],lab[500,860:930]])); bg=np.isin(lab,keep[keep>0])
yy,xx=np.mgrid[:H,:W]
bg[((xx>485)&(xx<855)&(yy>25)&(yy<450))]=1      # old head
bg[((xx>425)&(xx<920)&(yy>=430)&(yy<538))]=1    # old body and arms
bg[yy>600]=0
bg[(xx>972)&(xx<1050)&(yy>508)&(yy<578)&(a.max(-1)>70)]=0
bg[(xx>338)&(xx<378)&(yy>528)&(yy<570)&(a.max(-1)<150)&(g>=r)]=1
al=N.gaussian_filter((~N.binary_dilation(bg,iterations=1)).astype(float),.8)
Image.fromarray(np.dstack([a,np.clip(al*255,0,255)]).astype('uint8')).resize((1920,1080),3).save('cut.png')
