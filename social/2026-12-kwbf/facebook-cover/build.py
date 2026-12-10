# Builds kwbf-facebook-cover.html (1640x624 Facebook cover). Run: python3 build.py
import random, math
R=random.Random(58)
W,H=1640,624
# gold dust
dust=''.join(f'<circle cx="{R.uniform(0,W):.1f}" cy="{R.uniform(0,H):.1f}" r="{R.choice([1,1,1.4,2,2.6]):.1f}" fill="#fff685" opacity="{R.uniform(.15,.75):.2f}"/>' for _ in range(170))
# flying pages (open-book shapes)
def page(x,y,s,r,o,blur):
    return (f'<g transform="translate({x} {y}) rotate({r}) scale({s})" opacity="{o}" filter="{"url(#b%d)"%blur if blur else "none"}">'
            '<path d="M0 0 C-14 -10 -34 -12 -52 -6 L-52 34 C-34 28 -14 30 0 40 Z" fill="#faf7ef"/>'
            '<path d="M0 0 C14 -10 34 -12 52 -6 L52 34 C34 28 14 30 0 40 Z" fill="#eee7d3"/>'
            '<path d="M-44 4 C-30 0 -16 2 -6 8 M-44 12 C-30 8 -16 10 -6 16 M-44 20 C-30 16 -16 18 -6 24 M6 8 C16 2 30 0 44 4 M6 16 C16 10 30 8 44 12" stroke="#c9b98f" stroke-width="1.6" fill="none"/>'
            '<path d="M0 0 V40" stroke="#c9b98f" stroke-width="2"/></g>')
pages=''.join([
 page(330,120,0.55,-18,.55,2), page(560,70,0.45,14,.45,2), page(250,470,0.4,10,.35,3),
 page(1110,80,0.5,-12,.5,2), page(1300,230,0.42,20,.4,2), page(1490,520,0.7,-10,.6,1),
 page(160,250,0.9,12,.8,1), page(1520,120,1.0,-16,.85,0), page(430,560,0.32,-22,.3,3),
 page(1180,560,0.38,16,.35,3), page(980,40,0.3,-8,.35,3), page(70,90,0.6,-24,.5,2)])
# arcade pattern
arc='<path d="M10 120V60C10 32 28 18 40 8C52 18 70 32 70 60V120" fill="none" stroke="#f4c430" stroke-width="1.4"/>'
# receding arches around the stall arch (centre x=820)
def archpath(cx,top,w,bottom):
    hw=w/2; sh=top+w*0.62
    return f'M{cx-hw} {bottom}V{sh:.1f}C{cx-hw} {sh-w*0.34:.1f} {cx-hw*0.4:.1f} {top+w*0.12:.1f} {cx} {top}C{cx+hw*0.4:.1f} {top+w*0.12:.1f} {cx+hw} {sh-w*0.34:.1f} {cx+hw} {sh:.1f}V{bottom}'
tunnel=''.join(f'<path d="{archpath(820,40-i*34,300+i*92,624)}" fill="none" stroke="#f4c430" stroke-width="{2.2-i*0.3:.1f}" opacity="{0.7-i*0.13:.2f}"/>' for i in range(5))
main=archpath(820,46,290,624)
inner=archpath(820,70,250,624)
# book stacks for the outer edges
def stack(x,base,books):
    out='';y=base
    for w,h,c,dx in books:
        y-=h; out+=f'<rect x="{x+dx}" y="{y}" width="{w}" height="{h}" rx="3" fill="{c}"/><rect x="{x+dx+10}" y="{y+h/2-1.5}" width="{w*0.45:.0f}" height="3" fill="#f4c430" opacity=".8"/>'
    return out
cols=['#3b8476','#faf7ef','#f4c430','#2e6b60','#e4f0ec','#fff685']
L=stack(24,624,[(230,34,'#2e6b60',0),(214,28,'#faf7ef',8),(222,32,'#f4c430',-4),(206,26,'#3b8476',12),(218,30,'#e4f0ec',2)])
Rs=stack(1400,624,[(220,32,'#faf7ef',0),(206,28,'#3b8476',10),(214,30,'#fff685',-2),(198,26,'#2e6b60',14)])

html=f'''<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Roboto+Slab:wght@600;700;800&family=Inter:wght@500;600;700;800&family=Noto+Nastaliq+Urdu:wght@600&display=swap" rel="stylesheet">
<style>
*{{box-sizing:border-box}}body{{margin:0}}
.cv{{width:{W}px;height:{H}px;position:relative;overflow:hidden;font-family:Inter,sans-serif;
 background:radial-gradient(42% 80% at 50% 62%,#3b8476 0%,#2e6b60 30%,#1f4a42 62%,#122b26 100%)}}
svg.bg{{position:absolute;inset:0}}
.book{{position:absolute;border-radius:2px 7px 7px 2px;box-shadow:0 24px 40px rgba(0,0,0,.45),inset 6px 0 0 rgba(0,0,0,.18)}}
.eyebrow{{position:absolute;left:285px;top:150px;display:inline-flex;align-items:center;gap:12px;background:rgba(255,246,133,.12);border:1.5px solid rgba(255,246,133,.55);color:#fff685;font-weight:700;font-size:14px;letter-spacing:2.2px;padding:9px 16px;border-radius:999px}}
.eyebrow i{{width:9px;height:9px;background:#f4c430;border-radius:50%;box-shadow:0 0 10px #f4c430}}
h1{{position:absolute;left:285px;top:202px;margin:0;width:390px;font-family:'Roboto Slab',serif;font-weight:800;font-size:70px;line-height:1.02;letter-spacing:-1.5px;color:#faf7ef}}
h1 em{{font-style:normal;color:#fff685;background:linear-gradient(transparent 78%,rgba(244,196,48,.55) 78% 94%,transparent 94%)}}
.ur{{position:absolute;left:285px;top:358px;width:370px;direction:rtl;text-align:right;font-family:'Noto Nastaliq Urdu',serif;font-size:25px;line-height:2.0;color:#e4f0ec}}
.tags{{position:absolute;left:285px;top:452px;display:flex;gap:8px}}
.tags span{{background:#faf7ef;color:#1f4a42;font-weight:700;font-size:15px;padding:8px 13px;border-radius:999px}}
.stall{{position:absolute;left:675px;top:150px;width:290px;text-align:center;color:#1f4a42}}
.stall .k{{font-weight:800;font-size:22px;letter-spacing:12px;padding-left:12px;color:#2e6b60}}
.stall .n{{font-family:'Roboto Slab',serif;font-weight:800;font-size:200px;line-height:.92;letter-spacing:-6px;color:#1f4a42}}
.stall .h{{display:inline-block;margin-top:14px;background:#1f4a42;color:#fff685;border-radius:999px;font-weight:800;font-size:20px;letter-spacing:4px;padding:10px 22px}}
.date{{position:absolute;left:1000px;top:150px;color:#faf7ef}}
.date .d{{font-family:'Roboto Slab',serif;font-weight:800;font-size:96px;line-height:.95;color:#fff685;letter-spacing:-2px}}
.date .m{{margin-top:6px;font-weight:800;font-size:25px;letter-spacing:6px}}
.date .rule{{margin:18px 0 16px;width:300px;height:2px;background:linear-gradient(90deg,#f4c430,transparent)}}
.date .v{{font-weight:700;font-size:22px}}
.date .v small{{display:block;margin-top:4px;font-weight:500;font-size:17px;color:#c9ddd6}}
.logo{{position:absolute;left:1000px;top:458px;height:58px}}
</style></head><body><div class="cv">
<svg class="bg" viewBox="0 0 {W} {H}">
<defs>
 <pattern id="arc" width="80" height="130" patternUnits="userSpaceOnUse">{arc}</pattern>
 <radialGradient id="glow" cx="50%" cy="60%" r="50%"><stop offset="0" stop-color="#fff685" stop-opacity=".55"/><stop offset=".45" stop-color="#f4c430" stop-opacity=".18"/><stop offset="1" stop-color="#f4c430" stop-opacity="0"/></radialGradient>
 <linearGradient id="archfill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbe0"/><stop offset=".55" stop-color="#faf7ef"/><stop offset="1" stop-color="#eee7d3"/></linearGradient>
 <linearGradient id="fadeV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".0"/><stop offset=".5" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity=".2"/></linearGradient>
 <mask id="pm"><rect width="{W}" height="{H}" fill="url(#fadeV)"/></mask>
 <filter id="b1"><feGaussianBlur stdDeviation="1.2"/></filter><filter id="b2"><feGaussianBlur stdDeviation="2.4"/></filter><filter id="b3"><feGaussianBlur stdDeviation="4"/></filter>
 <filter id="sh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="0" stdDeviation="18" flood-color="#f4c430" flood-opacity=".55"/></filter>
</defs>
<rect width="{W}" height="{H}" fill="url(#arc)" opacity=".12" mask="url(#pm)"/>
<g opacity=".22">{''.join(f'<path d="M820 600 L{820+math.cos(math.radians(a))*1400:.0f} {600-math.sin(math.radians(a))*1400:.0f} L{820+math.cos(math.radians(a+4))*1400:.0f} {600-math.sin(math.radians(a+4))*1400:.0f}Z" fill="#fff685" opacity="{0.25+0.2*(i%2)}"/>' for i,a in enumerate(range(12,170,13)))}</g>
<ellipse cx="820" cy="380" rx="560" ry="360" fill="url(#glow)"/>
{tunnel}
<path d="{main}Z" fill="url(#archfill)" filter="url(#sh)"/>
<path d="{inner}" fill="none" stroke="#f4c430" stroke-width="2.5"/>
<path d="{archpath(820,92,214,624)}" fill="none" stroke="#3b8476" stroke-width="1.2" opacity=".6"/>
<g>{dust}</g>
<g opacity=".95">{L}</g><g opacity=".95">{Rs}</g>
{pages}
</svg>
<img class="book" src="img/cover1.jpg" style="left:40px;top:170px;width:120px;transform:rotate(-12deg)">
<img class="book" src="img/fiqh.jpg" style="left:110px;top:120px;width:140px;transform:rotate(6deg)">
<img class="book" src="img/cover2.jpg" style="left:1440px;top:140px;width:122px;transform:rotate(-7deg)">
<div class="eyebrow"><i></i>KARACHI WORLD BOOK FAIR 2026</div>
<h1>Meet us <em>in person</em></h1>
<div class="ur">زم زم پبلشرز آپ کا منتظر ہے</div>
<div class="tags"><span>Quran</span><span>Islamic books</span><span>Children's books</span></div>
<div class="stall"><div class="k">STALL</div><div class="n">58</div><div class="h">HALL 1</div></div>
<div class="date"><div class="d">17–21</div><div class="m">DECEMBER 2026</div><div class="rule"></div><div class="v">Karachi Expo Centre<small>Shop online: zamzampublishers.com.pk</small></div></div>
<img class="logo" src="img/logo-light.svg" alt="Zam Zam Publishers">
</div></body></html>'''
open('kwbf-facebook-cover.html','w').write(html)
print('ok')
