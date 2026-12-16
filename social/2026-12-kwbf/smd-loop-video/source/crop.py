import sys, json, os
from PIL import Image, ImageChops
Image.MAX_IMAGE_PIXELS=None
man=json.load(open(sys.argv[1])); out=sys.argv[2]; os.makedirs(out,exist_ok=True)
C={1:(1.5,43,0,100),4:(9.5,47.6,13,87),6:(1,45.5,1,99),7:(0,49.5,0,100),8:(1,47,0,100),
12:(2,46,1,95),19:(5,46.5,0,96),24:(0,44.5,0,100),25:(0,45,0,100),27:(0,46,2,100),28:(0,43,0,100),
29:(0,44.5,2,100),30:(0,43,0,96),31:(0,45.5,0,97),32:(0,45.5,2,100),33:(0,44.5,2,96),34:(0,48,0,93),
35:(0,46.5,2,100),37:(0,42.5,0,100),38:(0,47,0,100),39:(0,46,0,100),41:(0.5,46,6,96.5),43:(0,44,0,93),
44:(0,44.5,0,100),46:(53.5,100,0,100),47:(0,50,0,100),48:(0,45,0,100),50:(51,100,0,100),55:(53,100,0,100),
56:(54.5,100,0,100),58:(55.5,96,5,93),59:(55.5,96,5,95),60:(55.5,94,9,90.3),63:(50,97,2,96),73:(52,100,0,100)}
keep=[]
for m in man:
    i=m['i']
    if i==5: continue
    im=Image.open(m['file']).convert('RGB'); w,h=im.size
    if i in C:
        a,b,c,d=C[i]; im=im.crop((int(w*a/100),int(h*c/100),int(w*b/100),int(h*d/100)))
    bg=Image.new('RGB',im.size,(255,255,255)); diff=ImageChops.difference(im,bg).convert('L').point(lambda v:255 if v>18 else 0)
    bb=diff.getbbox()
    if bb: im=im.crop(bb)
    if im.height>1000: im=im.resize((round(im.width*1000/im.height),1000),Image.LANCZOS)
    f=f'{out}/{i:02d}.jpg'; im.save(f,quality=90)
    m2=dict(m); m2['cover']=f; m2['w']=im.width; m2['h']=im.height; keep.append(m2)
if True:
    for m in keep:
        if m['i']==7: m['title']="Juz 'Amma (Madrasah Edition)"
        if m['i']==70: m['title']='Quran Journal of Emotions'
json.dump(keep,open(sys.argv[3],'w'),indent=1)
print(len(keep))
