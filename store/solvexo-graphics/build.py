# Builds HTML sources for the Zam Zam Solvexo store graphics.
# Run: python3 build.py  -> writes src/*.html and jobs.json ; then node render.js
import json, os
from PIL import Image

ROOT = os.path.dirname(os.path.abspath(__file__))
IMG = os.path.join(ROOT, 'img')
SRC = os.path.join(ROOT, 'src')
os.makedirs(SRC, exist_ok=True)

G, G7, G9, G1 = '#3b8476', '#2e6b60', '#1f4a42', '#e4f0ec'
YEL, GOLD, PARCH, SAND, INK, MUTED = '#fff685', '#f4c430', '#faf7ef', '#eee7d3', '#1b2420', '#55615c'

FONTS = ('<link href="https://fonts.googleapis.com/css2?family=Roboto+Slab:wght@600;700;800;900'
         '&family=Inter:wght@500;600;700;800&family=Amiri:wght@700&family=Baloo+2:wght@700;800'
         '&family=Noto+Nastaliq+Urdu:wght@700&display=swap" rel="stylesheet">')

AR = {}
for f in os.listdir(IMG):
    w, h = Image.open(os.path.join(IMG, f)).size
    AR[f[:-4]] = w / h

BASE_CSS = f"""
*{{box-sizing:border-box}}html,body{{margin:0;background:transparent}}
.c{{position:relative;overflow:hidden;font-family:Inter,sans-serif;color:{INK}}}
.abs{{position:absolute}}
.eb{{display:flex;align-items:center;gap:14px;font-weight:800;font-size:17px;letter-spacing:3.5px;text-transform:uppercase;color:{G7}}}
.eb:before{{content:"";width:38px;height:4px;border-radius:2px;background:{GOLD}}}
h1{{font-family:'Roboto Slab',serif;font-weight:800;letter-spacing:-2px;color:{G9};margin:0}}
h1 span{{display:block;color:{G}}}
.sub{{font-weight:500;color:{MUTED};margin:0}}
.btn{{display:inline-flex;align-items:center;gap:12px;font-weight:700;border-radius:999px;background:{G9};color:#fff;white-space:nowrap}}
.btn svg{{width:20px;height:20px}}
.btn.ghost{{background:transparent;color:{G9};box-shadow:inset 0 0 0 2px {G9}}}
.chip{{position:absolute;display:flex;align-items:center;gap:10px;background:#fff;border-radius:999px;padding:12px 20px 12px 14px;font-weight:700;font-size:17px;color:{G9};box-shadow:0 14px 34px rgba(31,74,66,.16);white-space:nowrap;z-index:30}}
.chip i{{width:28px;height:28px;border-radius:50%;background:{G1};display:grid;place-items:center}}
.chip i:after{{content:"";width:10px;height:10px;border-radius:50%;background:{GOLD}}}
/* 3D book */
.b3{{position:absolute;perspective:1900px;perspective-origin:50% 45%}}
.b3 .bk{{position:absolute;inset:0;transform-style:preserve-3d;transform:rotateY(var(--ry)) rotateZ(var(--rz))}}
.b3 .bk>div{{position:absolute}}
.b3 .bc{{inset:0;background:var(--bc);border-radius:3px 8px 8px 3px;transform:translateZ(calc(-1 * var(--t)))}}
.b3 .pg{{left:100%;top:1.4%;width:var(--t);height:97.2%;transform-origin:0 50%;transform:translateZ(-1px) rotateY(90deg);
 background:linear-gradient(90deg,rgba(0,0,0,.20),rgba(0,0,0,0) 30%,rgba(0,0,0,.10)),repeating-linear-gradient(180deg,#f8f4ea 0 1.5px,#e2dac7 1.5px 2.4px)}}
.b3 .sp{{left:0;top:0;width:var(--t);height:100%;transform-origin:0 50%;transform:rotateY(90deg);background:linear-gradient(90deg,rgba(0,0,0,.35),rgba(255,255,255,.12) 45%,rgba(0,0,0,.3)),var(--bc)}}
.b3 .fr{{inset:0;background-size:cover;background-position:center;border-radius:2px 7px 7px 2px;overflow:hidden}}
.b3 .fr:before{{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,0,.40) 0,rgba(0,0,0,.10) 2.2%,rgba(255,255,255,.22) 3.4%,rgba(0,0,0,.16) 5.2%,rgba(0,0,0,0) 8%)}}
.b3 .fr:after{{content:"";position:absolute;inset:0;background:linear-gradient(112deg,rgba(255,255,255,0) 32%,rgba(255,255,255,.20) 46%,rgba(255,255,255,0) 58%),linear-gradient(90deg,rgba(0,0,0,0) 72%,rgba(0,0,0,.12))}}
.b3 .fl{{position:absolute;left:-14%;right:-26%;bottom:-6%;height:12%;border-radius:50%;background:radial-gradient(closest-side,rgba(15,40,34,.55),rgba(15,40,34,.18) 60%,transparent);filter:blur(3px);transform:none}}
"""


def book(img, x, y, h, ry=-24, rz=0, t=None, back=G9, z=5, floor=True):
    w = round(h * AR[img])
    t = t or max(12, round(h * 0.075))
    fl = '<div class="fl"></div>' if floor else ''
    return (f'<div class="b3" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px;z-index:{z};'
            f'--t:{t}px;--ry:{ry}deg;--rz:{rz}deg;--bc:{back}">{fl}<div class="bk"><div class="bc"></div>'
            f'<div class="sp"></div><div class="pg"></div>'
            f'<div class="fr" style="background-image:url(../img/{img}.jpg)"></div></div></div>')


def arch_d(x, y, w, h):
    """Pointed (mihrab) arch path: springs at ~55% of width below the apex."""
    s = y + w * 0.62
    return (f'M{x},{y+h} V{s:.1f} C{x},{y+w*0.24:.1f} {x+w*0.30:.1f},{y+w*0.06:.1f} {x+w/2:.1f},{y} '
            f'C{x+w*0.70:.1f},{y+w*0.06:.1f} {x+w},{y+w*0.24:.1f} {x+w},{s:.1f} V{y+h} Z')


def arcade(W, H, color, op, cell=120, sw=1.4):
    """Faint repeating row(s) of pointed arches as a background texture."""
    paths = []
    rows = int(H / (cell * 1.5)) + 2
    for r in range(rows):
        for i in range(int(W / cell) + 2):
            x = i * cell + (cell / 2 if r % 2 else 0) - cell / 2
            y = r * cell * 1.5 - 30
            paths.append(f'<path d="{arch_d(x+12, y+12, cell-24, cell*1.5-12)}"/>')
    return (f'<svg class="abs" style="left:0;top:0" width="{W}" height="{H}" viewBox="0 0 {W} {H}">'
            f'<g fill="none" stroke="{color}" stroke-width="{sw}" opacity="{op}">{"".join(paths)}</g></svg>')


ARROW = '<svg viewBox="0 0 20 20"><path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'


def page(name, W, H, body, css='', bg='transparent'):
    html = (f'<!doctype html><html><head><meta charset="utf-8">{FONTS}<style>{BASE_CSS}{css}'
            f'.c{{width:{W}px;height:{H}px;background:{bg}}}</style></head><body><div class="c">{body}</div></body></html>')
    open(os.path.join(SRC, name + '.html'), 'w').write(html)


JOBS = []


def job(name, W, H, out, transparent=False):
    JOBS.append(dict(html='src/' + name + '.html', out=out, w=W, h=H, transparent=transparent))


# ------------------------------------------------------------------ SLIDERS 1600x700
SW, SH = 1600, 700
SLIDER_CSS = """
.txt{position:absolute;left:112px;top:0;bottom:0;width:690px;display:flex;flex-direction:column;justify-content:center}
.txt h1{font-size:80px;line-height:1.0;margin-top:22px}
.txt .sub{font-size:22px;line-height:1.55;margin-top:24px;max-width:590px}
.ctas{display:flex;gap:14px;margin-top:36px;align-items:center}
.ctas .btn{font-size:19px;padding:18px 30px}
.pills{display:flex;gap:10px;margin-top:30px}
.pills b{font-family:'Baloo 2',sans-serif;font-weight:800;font-size:22px;padding:8px 20px 6px;border-radius:999px;background:#fff;color:#1f4a42;box-shadow:0 8px 20px rgba(31,74,66,.10)}
"""


def slider_arch(fill, stroke, x=880, w=600, top=58, extra=''):
    return (f'<svg class="abs" style="left:0;top:0;z-index:1" width="{SW}" height="{SH}" viewBox="0 0 {SW} {SH}">{extra}'
            f'<path d="{arch_d(x, top, w, SH-top+40)}" fill="{fill}"/>'
            f'<path d="{arch_d(x+22, top+26, w-44, SH-top+40)}" fill="none" stroke="{stroke}" stroke-width="2.5"/>'
            f'<path d="{arch_d(x+34, top+40, w-68, SH-top+40)}" fill="none" stroke="{stroke}" stroke-width="1" opacity=".6"/></svg>')


def bg_parch():
    return (f'<div class="abs" style="inset:0;background:radial-gradient(70% 90% at 72% 40%,#fffdf6,{PARCH} 55%,{SAND})"></div>'
            + arcade(SW, SH, G, .07))


# S1 Holy Quran
body = bg_parch() + slider_arch(f'url(#gq)', GOLD, extra=(
    '<defs><linearGradient id="gq" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e6b60"/>'
    '<stop offset="1" stop-color="#173a33"/></linearGradient></defs>'))
body += ('<div class="abs" style="left:880px;width:600px;top:150px;text-align:center;z-index:2;font-family:Amiri,serif;'
         f'font-size:64px;color:{GOLD};opacity:.9;direction:rtl">القرآن الكريم</div>')
body += book('amma4c', 935, 312, 300, ry=26, back='#b99a2e', z=4)
body += book('quran13', 1110, 250, 380, ry=-24, back='#4a1712', z=6)
body += '<div class="chip" style="left:1330px;top:300px"><i></i>13 · 15 · 16 line</div>'
body += '<div class="chip" style="left:850px;top:560px"><i></i>Colour-coded tajweed</div>'
body += (f'<div class="txt"><div class="eb">The Holy Quran</div><h1>A light for<span>every heart</span></h1>'
         f'<p class="sub">Mushafs in 13, 15 and 16 lines, colour-coded tajweed editions, translations and Amma para, printed with care since 1992.</p>'
         f'<div class="ctas"><span class="btn" style="background:{G9}">Shop the Quran {ARROW}</span>'
         f'<span class="btn ghost">Translations</span></div></div>')
page('slider-1-holy-quran', SW, SH, body, SLIDER_CSS)

# S2 Dars-e-Nizami
body = bg_parch() + slider_arch('#ece2c6', G7)
body += ('<div class="abs" style="left:880px;width:600px;top:136px;text-align:center;z-index:2;font-family:Amiri,serif;'
         f'font-size:50px;color:{G7};opacity:.55;direction:rtl">درس نظامی</div>')
body += book('morph', 905, 300, 310, ry=28, back='#3a1f17', z=4)
body += book('tahawi', 1255, 300, 310, ry=-28, back='#5d1f1a', z=4)
body += book('syntax', 1062, 228, 392, ry=-12, back='#5d1f1a', z=7)
body += '<div class="chip" style="left:1300px;top:232px"><i></i>Urdu · Arabic · English</div>'
body += '<div class="chip" style="left:868px;top:600px"><i></i>Nahw · Sarf · Fiqh · Hadith</div>'
body += (f'<div class="txt"><div class="eb">Dars-e-Nizami</div><h1>Classical texts,<span>carefully printed</span></h1>'
         f'<p class="sub">Textbooks and shuruhaat for every year of the madrasah course, in Urdu, Arabic and English, for students and teachers alike.</p>'
         f'<div class="ctas"><span class="btn">Browse the syllabus {ARROW}</span><span class="btn ghost">English editions</span></div></div>')
page('slider-2-dars-e-nizami', SW, SH, body, SLIDER_CSS)

# S3 Children
dots = ''.join(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{c}"/>' for cx, cy, r, c in [
    (950, 210, 9, GOLD), (1420, 260, 7, G), (1010, 150, 5, G), (1385, 175, 10, '#f19b7c'), (1180, 120, 6, GOLD),
    (930, 420, 6, '#f19b7c'), (1450, 470, 8, GOLD)])
moon = '<path d="M1218 178a34 34 0 1 0 30 52 27 27 0 1 1-30-52z" fill="#f4c430"/>'
body = bg_parch() + slider_arch('#fbe3d6', '#f19b7c') + \
    f'<svg class="abs" style="left:0;top:0;z-index:2" width="{SW}" height="{SH}">{dots}{moon}</svg>'
body += book('elephant', 900, 395, 232, ry=24, back='#3c7cb5', z=6, t=12)
body += book('dua2', 1090, 252, 372, ry=-14, back='#2d8a4e', z=5)
body += book('wood', 1270, 330, 296, ry=-28, back='#1e88c7', z=7)
body += (f'<div class="txt"><div class="eb">Children\'s books</div><h1>Little hearts,<span>big imaan</span></h1>'
         f'<p class="sub">Stories, du\'a books, journals and board books that make loving Allah and His Messenger <span style="font-family:Amiri">ﷺ</span> part of every day.</p>'
         f'<div class="pills"><b>1–3</b><b>3–5</b><b>6–12</b><b>Teens</b></div>'
         f'<div class="ctas" style="margin-top:28px"><span class="btn">Shop by age {ARROW}</span></div></div>')
page('slider-3-childrens-books', SW, SH, body, SLIDER_CSS)

# S4 New arrivals (dark)
body = (f'<div class="abs" style="inset:0;background:radial-gradient(70% 100% at 72% 35%,#2e6b60,{G9} 60%,#163731)"></div>'
        + arcade(SW, SH, GOLD, .10))
body += slider_arch('rgba(250,247,239,.07)', GOLD)
body += book('sacred', 905, 300, 318, ry=26, back='#18452e', z=4)
body += book('beauty2', 1300, 270, 300, ry=-30, back='#1f8fa3', z=3)
body += book('beauty1', 1250, 318, 300, ry=-30, back='#c8457a', z=5)
body += book('fiqh', 1070, 218, 402, ry=-14, back='#163a6b', z=7)
body += (f'<div class="abs" style="left:1328px;top:150px;width:128px;height:128px;border-radius:50%;background:{GOLD};z-index:9;'
         f'display:grid;place-items:center;transform:rotate(-10deg);box-shadow:0 16px 34px rgba(0,0,0,.3);font-family:\'Roboto Slab\';'
         f'font-weight:900;font-size:30px;color:{G9};text-align:center;line-height:1">NEW<br><small style="font:800 13px Inter;letter-spacing:2px">ARRIVALS</small></div>')
body += (f'<div class="txt"><div class="eb" style="color:{YEL}">New from Zam Zam</div>'
         f'<h1 style="color:{PARCH}">Fresh from<span style="color:{YEL}">our press</span></h1>'
         f'<p class="sub" style="color:#cfe3dd">Al Fiqh-ul Muyassar in English, Sacred Spellings and Glimpses of True Beauty, now on our shelves.</p>'
         f'<div class="ctas"><span class="btn" style="background:{YEL};color:{G9}">See what\'s new {ARROW}</span>'
         f'<span class="btn ghost" style="color:{PARCH};box-shadow:inset 0 0 0 2px {PARCH}">All books</span></div></div>')
page('slider-4-new-arrivals', SW, SH, body, SLIDER_CSS)

for n in ['slider-1-holy-quran', 'slider-2-dars-e-nizami', 'slider-3-childrens-books', 'slider-4-new-arrivals']:
    job(n, SW, SH, 'sliders/' + n)

# ------------------------------------------------------------------ CATEGORY ICONS 800x800 (transparent)
S = 'stroke="#1f4a42" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"'
ICONS = {
 'holy-quran': ('#dcefe8', f'''
  <path d="M58 132 L142 178 M142 132 L58 178" {S} stroke-width="13" stroke="#1f4a42"/>
  <path d="M58 132 L142 178 M142 132 L58 178" stroke="#c8963e" stroke-width="7" stroke-linecap="round"/>
  <path d="M100 96 C84 86 62 84 40 90 L40 140 C62 134 84 136 100 146 C116 136 138 134 160 140 L160 90 C138 84 116 86 100 96Z" fill="#2e6b60" {S}/>
  <path d="M100 92 C86 82 66 80 48 84 L48 130 C66 126 86 128 100 138Z" fill="#fffdf6" {S}/>
  <path d="M100 92 C114 82 134 80 152 84 L152 130 C134 126 114 128 100 138Z" fill="#fffdf6" {S}/>
  <path d="M60 98h28M60 108h28M60 118h20M112 98h28M112 108h28M120 118h20" stroke="#3b8476" stroke-width="3.5" stroke-linecap="round"/>
  <circle cx="100" cy="62" r="9" fill="#f4c430" {S}/>'''),
 'islahi-books': ('#fff1c2', f'''
  <rect x="58" y="44" width="86" height="118" rx="8" fill="#3b8476" {S}/>
  <path d="M58 150 h86 v12 a0 0 0 0 1 0 0 H66 a8 8 0 0 1-8-8z" fill="#fffdf6" {S}/>
  <path d="M74 44 v106" stroke="#1f4a42" stroke-width="4.5"/>
  <path d="M110 76 C92 86 92 110 110 122 C128 110 128 86 110 76Z" fill="#f4c430" {S}/>
  <path d="M110 84 V118" stroke="#1f4a42" stroke-width="3" stroke-linecap="round"/>
  <path d="M150 60 c10-10 22-10 28-6 c-4 10-16 16-28 6z" fill="#8cc5b2" {S}/>
  <circle cx="44" cy="70" r="5" fill="#f4c430"/><circle cx="166" cy="128" r="4" fill="#3b8476"/>'''),
 'dars-e-nizami': ('#f3e7cf', f'''
  <rect x="40" y="136" width="120" height="26" rx="5" fill="#2e6b60" {S}/>
  <path d="M52 149h96" stroke="#f4c430" stroke-width="3.5" stroke-linecap="round"/>
  <rect x="50" y="110" width="104" height="26" rx="5" fill="#a8432f" {S}/>
  <rect x="44" y="84" width="112" height="26" rx="5" fill="#f4c430" {S}/>
  <path d="M56 97h70" stroke="#1f4a42" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M92 84 v-10 a8 8 0 0 1 8-8 h14 a8 8 0 0 1 8 8 v10z" fill="#1f4a42"/>
  <path d="M116 68 L150 30" stroke="#1f4a42" stroke-width="7" stroke-linecap="round"/>
  <path d="M116 68 L150 30" stroke="#fffdf6" stroke-width="2.5" stroke-linecap="round"/>'''),
 'children-books': ('#fbe1d3', f'''
  <rect x="38" y="104" width="54" height="54" rx="8" fill="#f4c430" {S}/>
  <text x="65" y="146" font-family="Amiri" font-weight="700" font-size="40" text-anchor="middle" fill="#1f4a42">ب</text>
  <rect x="106" y="104" width="54" height="54" rx="8" fill="#8cc5b2" {S}/>
  <text x="133" y="148" font-family="Amiri" font-weight="700" font-size="42" text-anchor="middle" fill="#1f4a42">أ</text>
  <rect x="72" y="50" width="54" height="54" rx="8" fill="#f19b7c" {S}/>
  <text x="99" y="92" font-family="Amiri" font-weight="700" font-size="40" text-anchor="middle" fill="#1f4a42">ت</text>
  <path d="M150 52 a18 18 0 1 0 16 28 a14 14 0 1 1-16-28z" fill="#f4c430" {S}/>
  <circle cx="44" cy="70" r="5" fill="#3b8476"/>'''),
 'accessories': ('#dfeef3', ''.join(
     f'<circle cx="{100+46*__import__("math").cos(a/22*6.2832-1.5708):.1f}" cy="{92+46*__import__("math").sin(a/22*6.2832-1.5708):.1f}" r="6.2" fill="{"#2e6b60" if a%2 else "#3b8476"}" stroke="#1f4a42" stroke-width="2.5"/>'
     for a in range(0, 22) if a not in (0,)) + f'''
  <path d="M100 138 v14" {S}/>
  <rect x="91" y="132" width="18" height="16" rx="5" fill="#f4c430" {S}/>
  <path d="M100 152 C92 162 90 172 92 178 M100 152 C100 164 100 172 100 180 M100 152 C108 162 110 172 108 178" stroke="#c8963e" stroke-width="5" stroke-linecap="round" fill="none"/>
  <circle cx="100" cy="46" r="9" fill="#f4c430" {S}/>'''),
 'imported-books': ('#e8e3f3', f'''
  <circle cx="118" cy="82" r="48" fill="#8cc5b2" {S}/>
  <path d="M70 82h96M118 34c-18 16-18 80 0 96M118 34c18 16 18 80 0 96M78 58h80M78 106h80" fill="none" stroke="#1f4a42" stroke-width="3"/>
  <rect x="40" y="96" width="66" height="76" rx="6" fill="#2e6b60" {S}/>
  <path d="M40 160h66v12H46a6 6 0 0 1-6-6z" fill="#fffdf6" {S}/>
  <path d="M54 116h38M54 128h26" stroke="#f4c430" stroke-width="4" stroke-linecap="round"/>
  <path d="M150 176 c18-6 30-22 30-40" fill="none" stroke="#3b8476" stroke-width="4" stroke-dasharray="2 8" stroke-linecap="round"/><circle cx="180" cy="132" r="6" fill="#f4c430" {S}/>'''),
 'qaida-namaz': ('#dcefe8', f'''
  <g transform="rotate(-8 100 104)">
  <rect x="52" y="30" width="96" height="148" rx="6" fill="#2e6b60" {S}/>
  <rect x="62" y="40" width="76" height="128" rx="4" fill="#3b8476" stroke="#f4c430" stroke-width="3"/>
  <path d="M74 150 V92 C74 74 90 62 100 56 C110 62 126 74 126 92 V150Z" fill="#1f4a42" stroke="#f4c430" stroke-width="3"/>
  <path d="M84 116h32M84 128h32" stroke="#f4c430" stroke-width="3" stroke-linecap="round"/>
  <path d="M58 178v10M70 178v10M82 178v10M94 178v10M106 178v10M118 178v10M130 178v10M142 178v10M58 20v10M70 20v10M82 20v10M94 20v10M106 20v10M118 20v10M130 20v10M142 20v10" stroke="#c8963e" stroke-width="4" stroke-linecap="round"/>
  </g>'''),
 'pocket-size': ('#fff1c2', f'''
  <rect x="80" y="30" width="58" height="80" rx="6" fill="#a8432f" {S} transform="rotate(8 109 70)"/>
  <path d="M96 52h28M96 64h20" stroke="#f4c430" stroke-width="4" stroke-linecap="round" transform="rotate(8 109 70)"/>
  <path d="M44 82 H156 V146 C156 166 140 178 120 178 H80 C60 178 44 166 44 146Z" fill="#3b8476" {S}/>
  <path d="M54 92 H146 V144 C146 158 134 168 120 168 H80 C66 168 54 158 54 144Z" fill="none" stroke="#fffdf6" stroke-width="2.5" stroke-dasharray="6 6"/>
  <path d="M44 82 H156 V100 H44Z" fill="#2e6b60" {S}/>'''),
 'tajweed': ('#e8e3f3', f'''
  <path d="M100 82 C84 72 62 70 40 76 L40 150 C62 144 84 146 100 156 C116 146 138 144 160 150 L160 76 C138 70 116 72 100 82Z" fill="#fffdf6" {S}/>
  <path d="M100 82V156" stroke="#1f4a42" stroke-width="4"/>
  <path d="M54 96h16" stroke="#e05a4f" stroke-width="7" stroke-linecap="round"/><path d="M74 96h14" stroke="#1f4a42" stroke-width="5" stroke-linecap="round"/>
  <path d="M54 112h10" stroke="#1f4a42" stroke-width="5" stroke-linecap="round"/><path d="M68 112h20" stroke="#3b8476" stroke-width="7" stroke-linecap="round"/>
  <path d="M54 128h24" stroke="#1f4a42" stroke-width="5" stroke-linecap="round"/>
  <path d="M112 96h14" stroke="#1f4a42" stroke-width="5" stroke-linecap="round"/><path d="M130 96h16" stroke="#4a78c8" stroke-width="7" stroke-linecap="round"/>
  <path d="M112 112h20" stroke="#e05a4f" stroke-width="7" stroke-linecap="round"/><path d="M136 112h10" stroke="#1f4a42" stroke-width="5" stroke-linecap="round"/>
  <path d="M112 128h34" stroke="#1f4a42" stroke-width="5" stroke-linecap="round"/>
  <path d="M94 150 v30 l6-6 6 6 v-30" fill="#e05a4f" {S} stroke-width="3.5"/>
  <circle cx="100" cy="52" r="9" fill="#f4c430" {S}/>'''),
 'hadith': ('#f3e7cf', f'''
  <path d="M56 50 H140 V150 C140 162 130 170 118 170 H50" fill="#fffdf6" {S}/>
  <path d="M50 170 C38 170 34 160 34 152 C34 144 40 138 48 138 H118 C118 150 118 160 128 170" fill="#f3d9a4" {S}/>
  <path d="M56 50 C44 50 40 60 40 66 C40 74 46 80 56 80 V50Z" fill="#f3d9a4" {S}/>
  <path d="M74 76h50M74 92h50M74 108h36" stroke="#3b8476" stroke-width="4" stroke-linecap="round"/>
  <path d="M176 30 C150 44 130 78 118 118 C140 96 164 70 176 30Z" fill="#f4c430" {S}/>
  <path d="M118 118 L146 72" stroke="#1f4a42" stroke-width="3"/>'''),
 'seerah': ('#dcefe8', f'''
  <rect x="44" y="132" width="112" height="40" rx="4" fill="#fffdf6" {S}/>
  <path d="M60 172v-20a8 8 0 0 1 16 0v20M92 172v-20a8 8 0 0 1 16 0v20M124 172v-20a8 8 0 0 1 16 0v20" fill="none" stroke="#1f4a42" stroke-width="4"/>
  <rect x="70" y="112" width="60" height="20" fill="#fffdf6" {S}/>
  <path d="M70 112 C70 80 84 64 100 58 C116 64 130 80 130 112Z" fill="#2e9b6a" {S}/>
  <path d="M100 58 V40" {S}/><circle cx="100" cy="36" r="5" fill="#f4c430" {S}/>
  <rect x="150" y="62" width="16" height="110" fill="#fffdf6" {S}/>
  <path d="M146 62 h24 l-12-26z" fill="#2e9b6a" {S}/>
  <path d="M146 96h24" {S}/>'''),
 'deals': ('#fff1c2', f'''
  <path d="M96 36 H158 a6 6 0 0 1 6 6 V104 L94 174 a8 8 0 0 1-11 0 L38 129 a8 8 0 0 1 0-11Z" fill="#f4c430" {S}/>
  <circle cx="138" cy="62" r="9" fill="#fff1c2" {S}/>
  <path d="M138 53 C150 30 176 30 182 46" fill="none" stroke="#1f4a42" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M78 136 L124 90" stroke="#1f4a42" stroke-width="6" stroke-linecap="round"/>
  <circle cx="84" cy="100" r="9" fill="none" {S} stroke-width="5.5"/><circle cx="118" cy="128" r="9" fill="none" {S} stroke-width="5.5"/>'''),
}

ICON_CSS = '.c{background:transparent}'
icon_names = []
for name, (fill, art) in ICONS.items():
    svg = (f'<svg width="800" height="800" viewBox="0 0 200 200">'
           f'<path d="{arch_d(22, 14, 156, 180)}" fill="{fill}"/>'
           f'<path d="{arch_d(29, 21, 142, 166)}" fill="none" stroke="#f4c430" stroke-width="1.6" opacity=".9"/>'
           f'<ellipse cx="100" cy="184" rx="62" ry="5" fill="#1f4a42" opacity=".10"/>'
           f'{art}</svg>')
    page('icon-' + name, 800, 800, svg, ICON_CSS)
    job('icon-' + name, 800, 800, 'category-icons/' + name, transparent=True)
    icon_names.append(name)

# ------------------------------------------------------------------ BANNERS 1440x630
BW, BH = 1440, 630
BAN_CSS = """
.bt{position:absolute;left:96px;top:0;bottom:0;width:700px;display:flex;flex-direction:column;justify-content:center}
.bt h1{font-size:84px;line-height:1;margin-top:20px}
.bt .sub{font-size:23px;line-height:1.5;margin-top:22px;max-width:600px}
.bt .btn{font-size:20px;padding:18px 32px;margin-top:34px;align-self:flex-start}
"""

# B1 Free delivery
truck = f'''<svg class="abs" style="left:740px;top:96px;z-index:3" width="680" height="476" viewBox="0 0 300 210">
 <path d="M10 170 C70 120 120 196 190 150 S270 110 292 60" fill="none" stroke="{YEL}" stroke-width="3" stroke-dasharray="2 10" stroke-linecap="round"/>
 <path d="M276 26 a16 16 0 0 1 16 16 c0 14-16 30-16 30 s-16-16-16-30 a16 16 0 0 1 16-16z" fill="{GOLD}" stroke="{G9}" stroke-width="3"/>
 <circle cx="276" cy="42" r="6" fill="{G9}"/>
 <g transform="translate(70 70)">
  <path d="M0 40 L70 10 L140 40 L70 70Z" fill="#e8c48e" stroke="{G9}" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M0 40 V110 L70 140 V70Z" fill="#d6a86a" stroke="{G9}" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M140 40 V110 L70 140 V70Z" fill="#c4935a" stroke="{G9}" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M35 25 L105 55 V82" fill="none" stroke="{G9}" stroke-width="3"/>
  <path d="M105 55 L105 82 L118 76 L118 49Z" fill="{PARCH}" stroke="{G9}" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M30 96 L52 106 M30 104 L46 111" stroke="{G9}" stroke-width="3" stroke-linecap="round"/>
 </g></svg>'''
body = (f'<div class="abs" style="inset:0;background:radial-gradient(80% 120% at 75% 30%,{G},{G7} 55%,{G9})"></div>'
        + arcade(BW, BH, '#ffffff', .07) + truck)
body += (f'<div class="bt"><div class="eb" style="color:{YEL}">Nationwide shipping</div>'
         f'<h1 style="color:{PARCH}">Free delivery<span style="color:{YEL};font-size:56px;margin-top:12px;letter-spacing:-1px">on orders over Rs 3,000</span></h1>'
         f'<p class="sub" style="color:#d7ebe5">Delivered anywhere in Pakistan, packed with care at our Urdu Bazaar, Karachi store.</p>'
         f'<span class="btn" style="background:{YEL};color:{G9}">Start shopping {ARROW}</span></div>')
page('banner-1-free-delivery', BW, BH, body, BAN_CSS)

# B2 KWBF
body = (f'<div class="abs" style="inset:0;background:radial-gradient(70% 100% at 70% 40%,#fffdf6,{PARCH} 55%,{SAND})"></div>'
        + arcade(BW, BH, G, .07))
body += (f'<svg class="abs" style="left:0;top:0;z-index:1" width="{BW}" height="{BH}">'
         f'<path d="{arch_d(880, 40, 440, 640)}" fill="{G9}"/><path d="{arch_d(898, 60, 404, 640)}" fill="none" stroke="{GOLD}" stroke-width="2.5"/></svg>')
body += (f'<div class="abs" style="left:880px;width:440px;top:150px;z-index:2;text-align:center;color:{PARCH}">'
         f'<div style="font:800 18px Inter;letter-spacing:4px;color:{YEL}">VISIT US AT</div>'
         f'<div style="font:900 128px/1 \'Roboto Slab\';color:{YEL};margin-top:8px">Stall 58</div>'
         f'<div style="font:700 34px \'Roboto Slab\';margin-top:6px">Hall 1</div>'
         f'<div style="width:60px;height:3px;background:{GOLD};margin:20px auto"></div>'
         f'<div style="font:600 20px/1.4 Inter;color:#cfe3dd">Expo Centre, Karachi</div></div>')
body += book('sacred', 850, 418, 200, ry=24, back='#18452e', z=4)
body += book('beauty1', 1290, 430, 180, ry=-26, back='#c8457a', z=4)
body += (f'<div class="bt" style="width:740px"><div class="eb">Karachi International Book Fair 2026</div>'
         f'<h1>Meet us at<span>the Book Fair</span></h1>'
         f'<p class="sub">New titles, fair-only prices and our full range of Islamic books, all in one place.</p>'
         f'<span class="btn" style="background:{GOLD};color:{G9};font-weight:800">17 – 21 December 2026</span></div>')
page('banner-2-book-fair', BW, BH, body, BAN_CSS)

# B3 Deal of the week
tag = (f'<svg class="abs" style="left:1060px;top:60px;z-index:9;transform:rotate(14deg)" width="230" height="230" viewBox="0 0 200 200">'
       f'<path d="M96 36 H158 a6 6 0 0 1 6 6 V104 L94 174 a8 8 0 0 1-11 0 L38 129 a8 8 0 0 1 0-11Z" fill="{G9}" stroke="{G9}" stroke-width="4" stroke-linejoin="round"/>'
       f'<circle cx="138" cy="62" r="9" fill="{YEL}"/>'
       f'<text x="98" y="122" text-anchor="middle" font-family="Roboto Slab" font-weight="900" font-size="42" fill="{YEL}" transform="rotate(-45 98 112)">DEAL</text></svg>')
body = (f'<div class="abs" style="inset:0;background:radial-gradient(80% 120% at 75% 35%,#fffbd0,{YEL} 55%,#f6e05a)"></div>'
        + arcade(BW, BH, G9, .08))
body += (f'<svg class="abs" style="left:0;top:0;z-index:1" width="{BW}" height="{BH}">'
         f'<path d="{arch_d(860, 70, 470, 640)}" fill="#fffdf2"/><path d="{arch_d(880, 92, 430, 640)}" fill="none" stroke="{G}" stroke-width="2.2"/></svg>')
body += book('munajat', 890, 300, 260, ry=26, back='#1d6b2c', z=4)
body += book('wood', 1150, 290, 270, ry=-26, back='#1e88c7', z=4)
body += book('syntax', 1000, 230, 330, ry=-12, back='#5d1f1a', z=6)
body += tag
body += (f'<div class="bt"><div class="eb">This week only</div>'
         f'<h1>Deal of<span>the week</span></h1>'
         f'<p class="sub" style="color:{G9}">Hand-picked titles at special prices, with fresh picks every week. Grab yours before stock runs out.</p>'
         f'<span class="btn">See this week\'s deals {ARROW}</span></div>')
page('banner-3-deal-of-the-week', BW, BH, body, BAN_CSS)

# B4 Islamic essentials (illustrated)
import math
beads = ''.join(
    f'<circle cx="{120+70*math.cos(a/33*6.2832-1.5708):.1f}" cy="{110+70*math.sin(a/33*6.2832-1.5708):.1f}" r="10" fill="{G7 if a%2 else G}" stroke="{G9}" stroke-width="3"/>'
    for a in range(1, 33))
ess = f'''<svg class="abs" style="left:730px;top:36px;z-index:3" width="700" height="569" viewBox="0 0 640 520">
 <g transform="translate(250 290)">
  <rect x="0" y="40" width="300" height="150" rx="10" fill="{G7}" stroke="{G9}" stroke-width="4"/>
  <rect x="16" y="54" width="268" height="122" rx="6" fill="{G}" stroke="{GOLD}" stroke-width="3"/>
  <path d="M90 176 V110 C90 86 120 70 150 62 C180 70 210 86 210 110 V176Z" fill="{G9}" stroke="{GOLD}" stroke-width="3"/>
  <ellipse cx="300" cy="115" rx="34" ry="75" fill="#2a5e54" stroke="{G9}" stroke-width="4"/>
  <ellipse cx="300" cy="115" rx="16" ry="40" fill="none" stroke="{GOLD}" stroke-width="3"/>
 </g>
 <g transform="translate(20 60)">{beads}
  <rect x="108" y="172" width="24" height="22" rx="7" fill="{GOLD}" stroke="{G9}" stroke-width="3.5"/>
  <path d="M120 194 C108 210 106 226 110 236 M120 194 V240 M120 194 C132 210 134 226 130 236" stroke="#c8963e" stroke-width="7" stroke-linecap="round" fill="none"/>
  <circle cx="120" cy="40" r="12" fill="{GOLD}" stroke="{G9}" stroke-width="3.5"/>
 </g>
 <g transform="translate(330 40)">
  <rect x="38" y="0" width="34" height="34" rx="6" fill="{GOLD}" stroke="{G9}" stroke-width="4"/>
  <rect x="46" y="34" width="18" height="18" fill="{GOLD}" stroke="{G9}" stroke-width="4"/>
  <path d="M10 112 C10 76 30 56 55 52 C80 56 100 76 100 112 V196 a12 12 0 0 1-12 12 H22 a12 12 0 0 1-12-12Z" fill="#b8e0d2" stroke="{G9}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M26 120 C26 96 38 82 55 78" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"/>
  <rect x="24" y="130" width="62" height="44" rx="6" fill="{PARCH}" stroke="{G9}" stroke-width="3"/>
  <path d="M36 146h38M36 158h26" stroke="{G}" stroke-width="4" stroke-linecap="round"/>
 </g>
 <g transform="translate(470 40) rotate(22)">
  <rect x="0" y="0" width="22" height="200" rx="11" fill="#e8cf9e" stroke="{G9}" stroke-width="4"/>
  <path d="M0 22 h22" stroke="{G9}" stroke-width="3"/>
  <path d="M3 4 l4 18 M11 2 v20 M19 4 l-4 18" stroke="#b88a4a" stroke-width="2.5" stroke-linecap="round"/>
 </g>
 <ellipse cx="320" cy="500" rx="290" ry="14" fill="{G9}" opacity=".12"/>
</svg>'''
body = (f'<div class="abs" style="inset:0;background:radial-gradient(80% 120% at 75% 35%,#f4fbf8,{G1} 60%,#cfe5dd)"></div>'
        + arcade(BW, BH, G, .09) + ess)
body += (f'<div class="bt"><div class="eb">Accessories</div>'
         f'<h1>Islamic<span>essentials</span></h1>'
         f'<p class="sub">Tasbeeh counters, prayer mats, miswak, attar, Ihram and more for everyday worship and travel to the Haramain.</p>'
         f'<span class="btn">Shop accessories {ARROW}</span></div>')
page('banner-4-islamic-essentials', BW, BH, body, BAN_CSS)

for n in ['banner-1-free-delivery', 'banner-2-book-fair', 'banner-3-deal-of-the-week', 'banner-4-islamic-essentials']:
    job(n, BW, BH, 'banners/' + n)

# ------------------------------------------------------------------ COLLECTIONS 800x1000
CW, CH = 800, 1000
COL_CSS = f"""
.ct{{position:absolute;left:70px;right:70px;bottom:62px}}
.ct h1{{font-size:58px;line-height:1.02;letter-spacing:-1.5px;margin-top:16px}}
.ct .sub{{font-size:21px;line-height:1.5;margin-top:14px}}
.ct .btn{{font-size:18px;padding:15px 26px;margin-top:24px}}
.eb{{font-size:15px;letter-spacing:3px}}
"""


def col_bg(bg, win, line, dark=False):
    return (f'<div class="abs" style="inset:0;background:{bg}"></div>' + arcade(CW, CH, line, .08 if not dark else .12, cell=100)
            + f'<svg class="abs" style="left:0;top:0;z-index:1" width="{CW}" height="{CH}">'
            f'<path d="{arch_d(70, 54, 660, 560)}" fill="{win}"/>'
            f'<path d="{arch_d(88, 74, 624, 532)}" fill="none" stroke="{GOLD}" stroke-width="2.2"/></svg>')


COLLECTIONS = [
    ('learn-arabic', 'Learn Arabic', 'Step-by-step courses in Arabic grammar, morphology and vocabulary.', '#dfeef3', '#f6fbfd',
     [('easy2', 110, 300, 250, 26, '#1d3a6b'), ('morph', 470, 290, 260, -26, '#24353f'), ('easy1', 270, 230, 330, -12, '#1d3a6b')]),
    ('pocket-duas', 'Pocket du\'as & adhkar', 'Small enough to carry, made to be read every day.', '#fff1c2', '#fffbea',
     [('wazaaif', 120, 310, 240, 26, '#7a5a2a'), ('janazah', 470, 312, 236, -26, '#6b1e1a'), ('munajat', 290, 240, 320, -12, '#1d6b2c')]),
    ('qaida-tajweed', 'Qaida & tajweed', 'Start right: qaidahs, colour-coded Amma para and the rules of recitation.', '#dcefe8', '#f5fbf8',
     [('qaidah', 112, 304, 250, 26, '#8a7a1e'), ('amma4c', 462, 300, 250, -26, '#b99a2e'), ('sacred', 282, 232, 330, -12, '#18452e')]),
    ('story-time', 'Story time', 'Picture books and read-alouds that plant imaan early.', '#fbe1d3', '#fff6f1',
     [('elephant', 100, 360, 200, 24, '#3c7cb5'), ('wideawake', 470, 360, 200, -24, '#2c2a5a'), ('wood', 270, 236, 330, -12, '#1e88c7')]),
    ('classical-english', 'Classical texts in English', 'Aqeedah, usul and shama\'il, translated for English readers.', '#f3e7cf', '#fcf7ea',
     [('shaashi', 104, 316, 236, 26, '#2a6f8a'), ('shamail', 480, 312, 240, -26, '#4a1f14'), ('tahawi', 278, 236, 320, -12, '#5d1f1a')]),
    ('new-from-zamzam', 'New from Zam Zam', 'The latest titles from our press, just in.', G9, 'rgba(250,247,239,.08)',
     [('sacred', 106, 310, 246, 26, '#18452e'), ('beauty1', 486, 316, 240, -26, '#c8457a'), ('fiqh', 274, 230, 334, -12, '#163a6b')]),
]
for slug, title, sub, bg, win, books in COLLECTIONS:
    dark = bg == G9
    body = col_bg(bg, win, G if not dark else GOLD, dark)
    for i, (im, x, y, h, ry, back) in enumerate(books):
        h2 = round(h * 1.16); w1, w2 = h * AR[im], h2 * AR[im]
        cx = x + w1 / 2; x2 = round(400 + (cx - 400) * 1.10 - w2 / 2)
        body += book(im, x2, 598 - h2 - (0 if i == 2 else 6), h2, ry=ry, back=back, z=4 + i)
    tc = PARCH if dark else G9
    body += (f'<div class="ct"><div class="eb" style="color:{YEL if dark else G7}">Collection</div>'
             f'<h1 style="color:{tc}">{title}</h1><p class="sub" style="color:{"#cfe3dd" if dark else MUTED}">{sub}</p>'
             f'<span class="btn" style="{"background:"+YEL+";color:"+G9 if dark else ""}">Shop the collection {ARROW}</span></div>')
    page('collection-' + slug, CW, CH, body, COL_CSS)
    job('collection-' + slug, CW, CH, 'collections/' + slug)

# Shop-by-age cards
AGE_ART = {
 'blocks': f'''<rect x="0" y="40" width="44" height="44" rx="7" fill="{GOLD}" stroke="{G9}" stroke-width="3.5"/><rect x="50" y="40" width="44" height="44" rx="7" fill="#8cc5b2" stroke="{G9}" stroke-width="3.5"/><rect x="25" y="-6" width="44" height="44" rx="7" fill="#f19b7c" stroke="{G9}" stroke-width="3.5"/>''',
 'balloon': f'''<path d="M30 0 C10 0 0 16 0 30 C0 50 20 64 30 70 C40 64 60 50 60 30 C60 16 50 0 30 0Z" fill="#f19b7c" stroke="{G9}" stroke-width="3.5"/><path d="M30 70 C24 80 36 88 30 100" fill="none" stroke="{G9}" stroke-width="3"/><path d="M70 30 a14 14 0 1 0 12 22 a11 11 0 1 1-12-22z" fill="{GOLD}" stroke="{G9}" stroke-width="3"/>''',
 'book': f'''<path d="M50 14 C38 6 20 4 2 8 L2 74 C20 70 38 72 50 80 C62 72 80 70 98 74 L98 8 C80 4 62 6 50 14Z" fill="#fffdf6" stroke="{G9}" stroke-width="3.5" stroke-linejoin="round"/><path d="M50 14V80M14 24h26M14 36h26M60 24h26M60 36h20" stroke="{G}" stroke-width="3.5" stroke-linecap="round"/>''',
 'journal': f'''<rect x="10" y="0" width="70" height="92" rx="6" fill="{G}" stroke="{G9}" stroke-width="3.5"/><rect x="22" y="14" width="46" height="26" rx="4" fill="{PARCH}"/><path d="M90 6 L100 16 L64 76 L52 80 L54 68Z" fill="{GOLD}" stroke="{G9}" stroke-width="3" stroke-linejoin="round"/>''',
}
AGES = [
    ('1-3', '1–3', 'Little ones', 'Board books, first words and first zikr.', '#fff1c2', 'blocks'),
    ('3-5', '3–5', 'Early learners', 'Du\'a books, picture stories and colouring.', '#fbe1d3', 'balloon'),
    ('6-12', '6–12', 'Young readers', 'Seerah, stories of the Sahabah and journals.', '#dcefe8', 'book'),
    ('teens', 'Teens', 'Teen readers', 'True stories and big questions about faith.', '#e8e3f3', 'journal'),
]
for slug, num, title, sub, bg, art in AGES:
    body = col_bg(bg, '#ffffff', G)
    fs = 250 if len(num) <= 3 else 190
    body += (f'<div class="abs" style="left:70px;width:660px;top:170px;z-index:3;text-align:center">'
             f'<div style="font:800 20px Inter;letter-spacing:5px;color:{G7}">AGES</div>'
             f'<div style="font-family:\'Baloo 2\';font-weight:800;font-size:{fs}px;line-height:1;color:{G9};margin-top:10px">{num}</div>'
             + ('' if slug == 'teens' else f'<div style="font:700 26px \'Roboto Slab\';color:{G};margin-top:-6px">years</div>') + '</div>')
    body += (f'<svg class="abs" style="left:530px;top:420px;z-index:4" width="200" height="200" viewBox="-10 -10 120 120">{AGE_ART[art]}</svg>')
    body += (f'<div class="ct"><div class="eb">Shop by age</div><h1>{title}</h1><p class="sub">{sub}</p>'
             f'<span class="btn">Shop ages {num} {ARROW}</span></div>')
    page('age-' + slug, CW, CH, body, COL_CSS)
    job('age-' + slug, CW, CH, 'collections/shop-by-age-' + slug)

json.dump(JOBS, open(os.path.join(ROOT, 'jobs.json'), 'w'), indent=1)
print(len(JOBS), 'jobs')
