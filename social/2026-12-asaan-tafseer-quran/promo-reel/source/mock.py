import sys, math, json
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
dl, out = sys.argv[1], sys.argv[2]
front = Image.open(dl+'/title.jpg').convert('RGB')
from PIL import ImageDraw as _D
spine = front.crop((0,0,60,2951)).resize((240,2951))
_d=_D.Draw(spine)
_d.rectangle((0,0,240,2951),fill=(122,60,78))
for y0 in (180,260,2600,2680): _d.rectangle((0,y0,240,y0+14),fill=(214,178,120))
_d.rectangle((30,700,210,2200),outline=(214,178,120),width=8)
W,H = 1000, 1000*2951/2174; D = 230.0   # paperback, page block depth
TH = math.radians(float(sys.argv[3]) if len(sys.argv)>3 else 30); TX = math.radians(float(sys.argv[4]) if len(sys.argv)>4 else 9)
def P(x,y,z):
    x-=W/2; y-=H/2; z-=D/2
    x,z = x*math.cos(TH)-z*math.sin(TH), x*math.sin(TH)+z*math.cos(TH)
    y,z = y*math.cos(TX)-z*math.sin(TX), y*math.sin(TX)+z*math.cos(TX)
    f=5200; d=5200
    return (x*f/(z+d), y*f/(z+d))
def coeffs(dst, src):
    A=[];B=[]
    for (x,y),(u,v) in zip(dst,src):
        A.append([x,y,1,0,0,0,-u*x,-u*y]); B.append(u)
        A.append([0,0,0,x,y,1,-v*x,-v*y]); B.append(v)
    return np.linalg.solve(np.array(A,float),np.array(B,float)).tolist()
# faces: front z=0 ; spine x=0 (z 0..D) ; top y=0
F=[P(0,0,0),P(W,0,0),P(W,H,0),P(0,H,0)]
S=[P(0,0,D),P(0,0,0),P(0,H,0),P(0,H,D)]
Tp=[P(0,0,D),P(W,0,D),P(W,0,0),P(0,0,0)]
allp=F+S+Tp; mnx=min(p[0] for p in allp)-60; mny=min(p[1] for p in allp)-60
mxx=max(p[0] for p in allp)+60; mxy=max(p[1] for p in allp)+140
CW,CH=int(mxx-mnx),int(mxy-mny)
sh=lambda q:[(x-mnx,y-mny) for x,y in q]
F,S,Tp=sh(F),sh(S),sh(Tp)
canvas=Image.new('RGBA',(CW,CH),(0,0,0,0))
# shadow
shd=Image.new('L',(CW,CH),0); d=ImageDraw.Draw(shd)
bx=[p[0] for p in F+S]; d.ellipse((min(bx)+10,F[3][1]-26,max(bx)+40,F[3][1]+40),fill=150)
shd=shd.filter(ImageFilter.GaussianBlur(22)); canvas.paste((0,0,0,255),(0,0),shd)
def face(tex,q,shade=None):
    tw,th=tex.size; src=[(0,0),(tw,0),(tw,th),(0,th)]
    if shade is not None: tex=shade(tex)
    img=tex.convert('RGBA').transform((CW,CH),Image.PERSPECTIVE,coeffs(q,src),Image.BICUBIC)
    m=Image.new('L',(CW,CH),0); ImageDraw.Draw(m).polygon(q,fill=255)
    canvas.paste(img,(0,0),m)
def sp_shade(t):
    a=np.asarray(t).astype(float); w=a.shape[1]; xs=np.linspace(-1,1,w)
    g=0.62+0.30*np.sqrt(np.clip(1-xs**2*0.9,0,1))   # rounded spine
    g*=np.where(xs>0.86,0.8,1.0)
    return Image.fromarray(np.clip(a*g[None,:,None],0,255).astype('uint8'))
def fr_shade(t):
    a=np.asarray(t).astype(float); w=a.shape[1]; xs=np.arange(w)/w
    g=1.0-0.10*xs+0.0
    hinge=0.045; g=g*np.where(np.abs(xs-hinge)<0.004,0.72,1.0)*np.where(np.abs(xs-hinge-0.008)<0.004,1.10,1.0)
    g=g*np.where(xs<0.012,0.88,1.0)
    return Image.fromarray(np.clip(a*g[None,:,None],0,255).astype('uint8'))
# top: page block lines (lines parallel to x) with cover thickness at both z ends
top=Image.new('RGB',(1000,230),(240,234,218)); dd=ImageDraw.Draw(top)
for y in range(0,230,3): dd.line([(0,y),(1000,y)],fill=(222,214,196) if y%6==0 else (246,241,229))
dd.rectangle((0,0,1000,6),fill=(122,60,78)); dd.rectangle((0,224,1000,230),fill=(122,60,78))
face(spine.resize((230,1357)),S,sp_shade)
face(top,Tp)
face(front.resize((1000,int(H))),F,fr_shade)
# edge highlight on spine/front corner
ImageDraw.Draw(canvas).line([F[0],F[3]],fill=(255,255,255,70),width=3)
canvas=canvas.crop(canvas.getbbox())
bb_off=None
canvas.thumbnail((int(sys.argv[5]) if len(sys.argv)>5 else 760,2000),Image.LANCZOS)
canvas.save(out)
print(canvas.size)
