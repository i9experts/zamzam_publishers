# Builds kwbf-whatsapp-status.html (1080x1920 WhatsApp status). Run: python3 build.py
import random, math
R=random.Random(1958)
W,H=1080,1920
CX=540
dust=''.join(f'<circle cx="{R.uniform(0,W):.1f}" cy="{R.uniform(0,H):.1f}" r="{R.choice([1.2,1.2,1.8,2.4,3.2]):.1f}" fill="#fff685" opacity="{R.uniform(.15,.75):.2f}"/>' for _ in range(220))
def page(x,y,s,r,o,blur):
    return (f'<g transform="translate({x} {y}) rotate({r}) scale({s})" opacity="{o}" filter="{"url(#b%d)"%blur if blur else "none"}">'
            '<path d="M0 0 C-14 -10 -34 -12 -52 -6 L-52 34 C-34 28 -14 30 0 40 Z" fill="#faf7ef"/>'
            '<path d="M0 0 C14 -10 34 -12 52 -6 L52 34 C34 28 14 30 0 40 Z" fill="#eee7d3"/>'
            '<path d="M-44 4 C-30 0 -16 2 -6 8 M-44 12 C-30 8 -16 10 -6 16 M-44 20 C-30 16 -16 18 -6 24 M6 8 C16 2 30 0 44 4 M6 16 C16 10 30 8 44 12" stroke="#c9b98f" stroke-width="1.6" fill="none"/>'
            '<path d="M0 0 V40" stroke="#c9b98f" stroke-width="2"/></g>')
pages=''.join([page(120,160,0.8,-18,.55,2),page(930,140,0.9,16,.6,1),page(80,640,0.7,12,.5,2),page(1000,600,0.6,-14,.45,2),
 page(170,1250,1.1,-10,.8,0),page(930,1180,1.2,14,.85,0),page(300,90,0.45,10,.35,3),page(760,80,0.5,-8,.35,3),
 page(60,1560,0.6,18,.45,2),page(1020,1500,0.55,-20,.45,2),page(560,1890,0.5,6,.3,3)])
arc='<path d="M10 120V60C10 32 28 18 40 8C52 18 70 32 70 60V120" fill="none" stroke="#f4c430" stroke-width="1.4"/>'
def archpath(cx,top,w,bottom):
    hw=w/2; sh=top+w*0.62
    return f'M{cx-hw} {bottom}V{sh:.1f}C{cx-hw} {sh-w*0.34:.1f} {cx-hw*0.4:.1f} {top+w*0.12:.1f} {cx} {top}C{cx+hw*0.4:.1f} {top+w*0.12:.1f} {cx+hw} {sh-w*0.34:.1f} {cx+hw} {sh:.1f}V{bottom}'
AT,AB,AW=670,1370,460
tunnel=''.join(f'<path d="{archpath(CX,AT-i*46,AW+i*120,AB)}" fill="none" stroke="#f4c430" stroke-width="{2.6-i*0.35:.1f}" opacity="{0.7-i*0.13:.2f}"/>' for i in range(5))
def stack(x,base,books):
    out='';y=base
    for w,h,c,dx in books:
        y-=h; out+=f'<rect x="{x+dx}" y="{y}" width="{w}" height="{h}" rx="4" fill="{c}"/><rect x="{x+dx+14}" y="{y+h/2-2}" width="{w*0.45:.0f}" height="4" fill="#f4c430" opacity=".8"/>'
    return out
L=stack(40,AB,[(250,44,'#2e6b60',0),(230,38,'#faf7ef',10),(240,42,'#f4c430',-6),(222,34,'#3b8476',14)])
Rs=stack(790,AB,[(250,42,'#faf7ef',0),(232,38,'#3b8476',8),(240,40,'#fff685',-4)])
rays=''.join(f'<path d="M{CX} 1200 L{CX+math.cos(math.radians(a))*2400:.0f} {1200-math.sin(math.radians(a))*2400:.0f} L{CX+math.cos(math.radians(a+4))*2400:.0f} {1200-math.sin(math.radians(a+4))*2400:.0f}Z" fill="#fff685" opacity="{0.25+0.2*(i%2)}"/>' for i,a in enumerate(range(10,172,12)))
html=f'''<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Roboto+Slab:wght@600;700;800&family=Inter:wght@500;600;700;800&family=Noto+Nastaliq+Urdu:wght@600&display=swap" rel="stylesheet">
<style>
*{{box-sizing:border-box}}body{{margin:0}}
.st{{width:{W}px;height:{H}px;position:relative;overflow:hidden;font-family:Inter,sans-serif;
 background:radial-gradient(70% 45% at 50% 58%,#3b8476 0%,#2e6b60 30%,#1f4a42 62%,#122b26 100%)}}
svg.bg{{position:absolute;inset:0}}
.c{{position:absolute;left:0;right:0;text-align:center}}
.eyebrow{{top:226px}}
.eyebrow span{{display:inline-flex;align-items:center;gap:14px;background:rgba(255,246,133,.12);border:2px solid rgba(255,246,133,.55);color:#fff685;font-weight:700;font-size:25px;letter-spacing:3.5px;padding:14px 26px;border-radius:999px}}
.eyebrow i{{width:12px;height:12px;background:#f4c430;border-radius:50%;box-shadow:0 0 12px #f4c430;display:block}}
h1{{top:292px;margin:0;font-family:'Roboto Slab',serif;font-weight:800;font-size:118px;line-height:1.0;letter-spacing:-2.5px;color:#faf7ef}}
h1 em{{font-style:normal;color:#fff685;background:linear-gradient(transparent 78%,rgba(244,196,48,.55) 78% 94%,transparent 94%)}}
.ur{{top:556px;direction:rtl;font-family:'Noto Nastaliq Urdu',serif;font-size:38px;line-height:2.0;color:#e4f0ec}}
.stall{{top:{AT+150}px;color:#1f4a42}}
.stall .k{{font-weight:800;font-size:34px;letter-spacing:16px;padding-left:16px;color:#2e6b60}}
.stall .n{{font-family:'Roboto Slab',serif;font-weight:800;font-size:290px;line-height:.92;letter-spacing:-8px}}
.stall .h{{display:inline-block;margin-top:20px;background:#1f4a42;color:#fff685;border-radius:999px;font-weight:800;font-size:30px;letter-spacing:5px;padding:14px 32px}}
.book{{position:absolute;border-radius:3px 9px 9px 3px;box-shadow:0 30px 50px rgba(0,0,0,.45),inset 8px 0 0 rgba(0,0,0,.18)}}
.when{{top:1418px;display:flex;justify-content:center;align-items:center;gap:30px;color:#faf7ef}}
.when .d{{font-family:'Roboto Slab',serif;font-weight:800;font-size:128px;line-height:.9;color:#fff685;letter-spacing:-3px}}
.when .bar{{width:3px;height:120px;background:linear-gradient(#f4c430,transparent)}}
.when .m{{text-align:left;font-weight:800;font-size:34px;letter-spacing:5px;line-height:1.25}}
.when .m small{{display:block;margin-top:8px;letter-spacing:0;font-weight:600;font-size:28px;color:#c9ddd6}}
.logo{{position:absolute;left:50%;top:1598px;height:84px;transform:translateX(-50%)}}
.web{{top:1700px;color:#fff685;font-weight:700;font-size:26px;letter-spacing:1px}}
</style></head><body><div class="st">
<svg class="bg" viewBox="0 0 {W} {H}">
<defs>
 <pattern id="arc" width="80" height="130" patternUnits="userSpaceOnUse">{arc}</pattern>
 <radialGradient id="glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff685" stop-opacity=".5"/><stop offset=".45" stop-color="#f4c430" stop-opacity=".16"/><stop offset="1" stop-color="#f4c430" stop-opacity="0"/></radialGradient>
 <linearGradient id="archfill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbe0"/><stop offset=".55" stop-color="#faf7ef"/><stop offset="1" stop-color="#eee7d3"/></linearGradient>
 <linearGradient id="fadeV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset=".5" stop-color="#fff" stop-opacity=".1"/><stop offset="1" stop-color="#fff" stop-opacity=".6"/></linearGradient>
 <mask id="pm"><rect width="{W}" height="{H}" fill="url(#fadeV)"/></mask>
 <filter id="b1"><feGaussianBlur stdDeviation="1.4"/></filter><filter id="b2"><feGaussianBlur stdDeviation="2.8"/></filter><filter id="b3"><feGaussianBlur stdDeviation="4.5"/></filter>
 <filter id="sh" x="-30%" y="-20%" width="160%" height="140%"><feDropShadow dx="0" dy="0" stdDeviation="26" flood-color="#f4c430" flood-opacity=".55"/></filter>
</defs>
<rect width="{W}" height="{H}" fill="url(#arc)" opacity=".14" mask="url(#pm)"/>
<g opacity=".2">{rays}</g>
<ellipse cx="{CX}" cy="1000" rx="620" ry="620" fill="url(#glow)"/>
{tunnel}
<path d="{archpath(CX,AT,AW,AB)}Z" fill="url(#archfill)" filter="url(#sh)"/>
<path d="{archpath(CX,AT+30,AW-50,AB)}" fill="none" stroke="#f4c430" stroke-width="3"/>
<path d="{archpath(CX,AT+58,AW-90,AB)}" fill="none" stroke="#3b8476" stroke-width="1.5" opacity=".6"/>
<rect x="0" y="{AB}" width="{W}" height="4" fill="#f4c430" opacity=".7"/>
<g>{dust}</g>
<g>{L}</g><g>{Rs}</g>
{pages}
</svg>
<img class="book" src="img/fiqh.jpg" style="left:44px;top:860px;width:190px;transform:rotate(-9deg)">
<img class="book" src="img/cover1.jpg" style="left:850px;top:830px;width:176px;transform:rotate(8deg)">
<img class="book" src="img/cover2.jpg" style="left:820px;top:1010px;width:150px;transform:rotate(-4deg)">
<div class="c eyebrow"><span><i></i>KARACHI WORLD BOOK FAIR 2026</span></div>
<h1 class="c">Meet us<br><em>in person</em></h1>
<div class="c ur">زم زم پبلشرز آپ کا منتظر ہے</div>
<div class="c stall"><div class="k">STALL</div><div class="n">58</div><div class="h">HALL 1</div></div>
<div class="c when"><div class="d">17–21</div><div class="bar"></div><div class="m">DECEMBER 2026<small>Karachi Expo Centre</small></div></div>
<img class="logo" src="img/logo-light.svg" alt="Zam Zam Publishers">
<div class="c web">zamzampublishers.com.pk</div>
</div></body></html>'''
open('kwbf-whatsapp-status.html','w').write(html); print('ok')
