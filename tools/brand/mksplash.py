import numpy as np, sys, os
from PIL import Image, ImageDraw, ImageFont
SP=os.path.dirname(os.path.abspath(__file__))
a=np.load(SP+'/a_new.npy'); ys,xs=np.where(a>0.5)
logo=Image.fromarray((a[ys.min()-8:ys.max()+8, xs.min()-8:xs.max()+8]*255).astype('uint8'))
def hexc(h): return np.array([int(h[i:i+2],16) for i in (1,3,5)],float)
def splash(W,H,dark):
    yy,xx=np.mgrid[0:H,0:W].astype('float32'); u=xx/W; v=yy/H
    t=((u+v)/2)[...,None]
    c0,c1=(hexc('#1B1719'),hexc('#171629')) if dark else (hexc('#FFF1E6'),hexc('#F3EEFF'))
    img=c0*(1-t)+c1*t
    def glow(cx,cy,col,stop,alpha):
        d=np.sqrt(((u-cx)/1.2)**2+((v-cy)/1.4)**2); k=np.clip(1-d/stop,0,1)[...,None]*alpha
        return k,hexc(col)
    for cx,cy,col,stop,al in ((1,0,'#FF9669' if dark else '#FFD9C2',.55,.26 if dark else 1),(0,1,'#7882FF' if dark else '#D6DCFF',.60,.28 if dark else 1)):
        k,c=glow(cx,cy,col,stop,al); img=img*(1-k)+c*k
    img=Image.fromarray(np.clip(img,0,255).round().astype('uint8'))
    lw=int(W*0.25); lg=logo.resize((lw,int(lw*logo.height/logo.width)),Image.LANCZOS)
    ink=Image.new('RGB',lg.size,(244,244,247) if dark else (38,38,46))
    img.paste(ink,((W-lg.width)//2,(H-lg.height)//2),lg)
    return img
if __name__=='__main__':
    L=splash(1206,2622,False); D=splash(1206,2622,True)
    f=ImageFont.truetype('arialbd.ttf',30)
    o=Image.new('RGB',(2*420+60,960),'#55555C'); d=ImageDraw.Draw(o)
    for i,(k,im) in enumerate((('Launch screen: light',L),('Launch screen: dark',D))):
        s=im.resize((402,874),Image.LANCZOS); m=Image.new('L',s.size,0); ImageDraw.Draw(m).rounded_rectangle((0,0,401,873),52,fill=255)
        o.paste(s,(20+i*440,60),m); d.text((20+i*440,14),k,font=f,fill='#fff')
    o.save(r'C:\Claude code\collectrip-previews\launch-screen.png'); L.save(SP+'/s_test.png',optimize=True); print(os.path.getsize(SP+'/s_test.png'))
