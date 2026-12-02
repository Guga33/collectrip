import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
SP=r'C:\Users\PC\AppData\Local\Temp\claude\38860bb0d0af075b\45b8da33-d4b4-4143-8f86-b45a102278a8\scratchpad'
OUT=r'C:\Claude code\collectrip-previews'
def split(path):
    x=np.array(Image.open(path).convert('RGB')).astype(float)
    lum=x.mean(2)
    a=np.clip((190-lum)/(190-16),0,1)            # ink coverage
    H,W=lum.shape; yy,xx=np.mgrid[0:H,0:W]
    m=a<0.01; A=np.c_[xx[m]/W,yy[m]/H,(xx[m]/W)**2,(yy[m]/H)**2,(xx[m]/W)*(yy[m]/H),np.ones(m.sum())]
    idx=np.random.RandomState(0).choice(len(A),60000,replace=False)
    full=np.stack([xx/W,yy/H,(xx/W)**2,(yy/H)**2,(xx/W)*(yy/H),np.ones_like(xx,float)],-1)
    bg=np.zeros_like(x)
    for c in range(3):
        co,_,_,_=np.linalg.lstsq(A[idx],x[...,c][m][idx],rcond=None); bg[...,c]=full@co
    return a,np.clip(bg,0,255)
def icon(a,bg,ink):
    out=bg*(1-a[...,None])+np.array(ink,float)*a[...,None]
    return Image.fromarray(out.round().astype('uint8'))
a_old,bg_old=split(SP+r'\ai_page0.png'); a_new,bg_new=split(SP+r'\ai_page1.png')
INK=(14,14,18); SOFT=(38,38,46)
np.save(SP+r'\a_new.npy',a_new.astype('float32')); np.save(SP+r'\bg_new.npy',bg_new.astype('float32'))
icons={'Now':icon(a_old,bg_old,INK),'Your new one':icon(a_new,bg_new,INK),'New + softer black':icon(a_new,bg_new,SOFT)}
for k,v in icons.items(): v.resize((1024,1024),Image.LANCZOS).save(SP+'\icon_'+k.split()[0].lower()+('_soft' if 'soft' in k else '')+'.png')
f=ImageFont.truetype('arialbd.ttf',30); f2=ImageFont.truetype('arial.ttf',24)
# 1) big side by side
o=Image.new('RGB',(3*420+40,540),'#2B2B31'); d=ImageDraw.Draw(o)
for i,(k,v) in enumerate(icons.items()):
    im=v.resize((380,380),Image.LANCZOS); mask=Image.new('L',(380,380),0); ImageDraw.Draw(mask).rounded_rectangle((0,0,379,379),86,fill=255)
    o.paste(im,(40+i*420,40),mask); d.text((40+i*420,440),k,font=f,fill='#fff')
o.save(OUT+r'\icon-before-after.png')
# 2) on the real home screen
home=Image.open(r'C:\Users\PC\AppData\Local\Temp\claude\38860bb0d0af075b\45b8da33-d4b4-4143-8f86-b45a102278a8\images\13.jpg').convert('RGB')
box=(501,1334,643,1476); s=box[2]-box[0]
rows=[]
for k,v in icons.items():
    h=home.copy()
    if k!='Now':
        im=v.resize((s,s),Image.LANCZOS); mask=Image.new('L',(s*4,s*4),0); ImageDraw.Draw(mask).rounded_rectangle((0,0,s*4-1,s*4-1),int(s*4*0.235),fill=255); mask=mask.resize((s,s),Image.LANCZOS)
        h.paste(im,box[:2],mask)
    c=h.crop((40,1080,881,1540)); dd=ImageDraw.Draw(c); dd.rectangle((0,0,330,44),fill='#000'); dd.text((10,6),k,font=f,fill='#fff'); rows.append(c)
o=Image.new('RGB',(rows[0].width,sum(r.height for r in rows)+20),'#000'); y=0
for r in rows: o.paste(r,(0,y)); y+=r.height+10
o.save(OUT+r'\icon-on-home-screen.png')
print('ok')
