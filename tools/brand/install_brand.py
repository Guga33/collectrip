import io, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from PIL import Image
from mksplash import splash
R=r'C:\Claude code\collectrip'; SP=os.path.dirname(os.path.abspath(__file__))
ic=Image.open(os.path.join(SP,'icon_new_soft.png')).convert('RGB')
for n in (180,192,512): ic.resize((n,n),Image.LANCZOS).save(R+r'\icons\icon-%d.png'%n,optimize=True)
os.makedirs(R+r'\splash',exist_ok=True)
DEV=[(320,568,2),(375,667,2),(414,736,3),(375,812,3),(414,896,2),(414,896,3),(390,844,3),(428,926,3),(393,852,3),(430,932,3),(402,874,3),(440,956,3),(420,912,3)]
tags=[]; total=0
for w,h,r in DEV:
    for dark in (False,True):
        name='splash/%s-%dx%d.png'%('d' if dark else 'l',w*r,h*r)
        im=splash(w*r,h*r,dark).quantize(256,dither=Image.Dither.NONE) if False else splash(w*r,h*r,dark)
        im.save(os.path.join(R,name),optimize=True); total+=os.path.getsize(os.path.join(R,name))
        tags.append('<link rel="apple-touch-startup-image" media="screen and (device-width: %dpx) and (device-height: %dpx) and (-webkit-device-pixel-ratio: %d) and (orientation: portrait)%s" href="%s">'%(w,h,r,' and (prefers-color-scheme: dark)' if dark else '',name))
# light tags first, dark after, so a dark-mode phone picks the later matching dark one
tags=[t for t in tags if 'dark' not in t]+[t for t in tags if 'dark' in t]
p=R+r'\index.html'; s=io.open(p,encoding='utf-8').read()
a='<link rel="apple-touch-icon" href="icons/icon-180.png">'
assert s.count(a)==1 and 'apple-touch-startup-image' not in s
s=s.replace(a,'<link rel="apple-touch-icon" href="icons/icon-180.png?v=2">\n<!-- Launch screens (iPhone shows one while the app starts). Made by the splash script; one per screen size, light and dark. -->\n'+'\n'.join(tags))
assert s.count('Collectrip version 3.0')==1
s=s.replace('Collectrip version 3.0','Collectrip version 3.1')
io.open(p,'w',encoding='utf-8',newline='\n').write(s)
print('files',len(tags),'total MB',round(total/1e6,2))
