# Медальоны «пути солнца»: сцены зенита и заката из второго листа пересажены в рамки первого листа, чтобы набор был единый (пути к исходникам ниже)
from PIL import Image,ImageDraw,ImageFilter,ImageEnhance,ImageChops
import numpy as np,colorsys
U='/mnt/user-data/uploads/';m=Image.open(U+'c9f04899-image.jpg').convert('RGB');n=Image.open(U+'34bb0116-image.jpg').convert('RGB');print(n.size)
def cut(im,x,y,w):
    l,t=round(x-w/2),round(y-w/2);return im.crop((l,t,l+w,t+w))
def disc(im,r):
    w=im.width;a=Image.new('L',(w*4,w*4),0);c=w*2;q=r*4;ImageDraw.Draw(a).ellipse((c-q,c-q,c+q,c+q),fill=255);return a.resize((w,w),Image.LANCZOS)
C=[(265,266),(758.5,266),(265,758.5),(758.5,758.5)];old=[cut(m,x,y,427) for x,y in C]
k=n.width/1344;new=[cut(n,352.5*k,378*k,round(588*k)),cut(n,991*k,378*k,round(588*k))]
# внутренний радиус рамки: ищем по картинке
def show(r): return r
def merge(rim,sc,hue=None,sat=1.15,bri=.92):
    rim=rim.copy()
    if hue is not None:
        h=np.array(rim.convert('HSV')).astype(int);g=(h[...,1]>70)&(((h[...,0]>150)&(h[...,0]<230)));h[...,0]=np.where(g,hue,h[...,0]);h[...,1]=np.where(g,np.minimum(255,h[...,1]*1.35),h[...,1]);rim=Image.fromarray(h.astype('uint8'),'HSV').convert('RGB')
    w=rim.width;R=143.5; r0=209*k; s=(R+2)/r0; z=sc.resize((round(sc.width*s),)*2,Image.LANCZOS); z=ImageEnhance.Contrast(ImageEnhance.Brightness(ImageEnhance.Color(z).enhance(sat)).enhance(bri)).enhance(1.12)
    o=Image.new('RGB',(w,w));d=(w-z.width)//2;o.paste(z,(d,d))
    yy,xx=np.mgrid[:w,:w];q=np.hypot(xx-w/2+.5,yy-w/2+.5)/R;v=np.clip(1-.62*np.clip((q-.62)/.38,0,1)**1.8,0,1);o=Image.fromarray((np.array(o)*v[...,None]).astype('uint8'))
    rim.paste(o,(0,0),disc(rim,R));return rim
fix=[old[0],merge(old[2],new[0],None,1.3,.86),merge(old[1],new[1],250,1.15,1.02),old[3]]
W=Image.new('RGB',(4*440+20,2*470),'#0e0c1a');D=ImageDraw.Draw(W)
for row,s in enumerate(([old[0],new[0].resize((427,427),Image.LANCZOS),new[1].resize((427,427),Image.LANCZOS),old[3]],fix)):
    for i,x in enumerate(s): W.paste(x,(20+i*440,20+row*470),disc(x,212))
W.save('cmp.png')
for i,x in enumerate(fix): x.save(f'f{i+1}.png')
