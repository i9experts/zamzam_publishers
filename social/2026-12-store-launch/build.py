# Store-launch post (4:5, 1080x1350 -> rendered 2x). python3 build.py ; then screenshot launch-post.html
import os

G, G7, G9, G1, YEL, GOLD, PARCH = '#3b8476', '#2e6b60', '#1f4a42', '#e4f0ec', '#fff685', '#f4c430', '#faf7ef'


def arch_d(x, y, w, h):
    s = y + w * 0.62
    return (f'M{x},{y+h} V{s:.1f} C{x},{y+w*0.24:.1f} {x+w*0.30:.1f},{y+w*0.06:.1f} {x+w/2:.1f},{y} '
            f'C{x+w*0.70:.1f},{y+w*0.06:.1f} {x+w},{y+w*0.24:.1f} {x+w},{s:.1f} V{y+h} Z')


def arcade(W, H, color, op, cell=110):
    out = []
    for r in range(int(H / (cell * 1.5)) + 2):
        for i in range(int(W / cell) + 2):
            x = i * cell + (cell / 2 if r % 2 else 0) - cell / 2
            y = r * cell * 1.5 - 30
            out.append(f'<path d="{arch_d(x+12, y+12, cell-24, cell*1.5-12)}"/>')
    return (f'<svg style="position:absolute;left:0;top:0" width="{W}" height="{H}">'
            f'<g fill="none" stroke="{color}" stroke-width="1.3" opacity="{op}">{"".join(out)}</g></svg>')


def ico(path):
    return (f'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="{G9}" stroke-width="2.1" '
            f'stroke-linecap="round" stroke-linejoin="round">{path}</svg>')


FEATS = [
    ("<circle cx='11' cy='11' r='7'/><path d='M20 20l-4-4'/>", 'Search the<br>whole collection'),
    ("<path d='M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z'/>", 'Wishlist &amp;<br>quick checkout'),
    ("<rect x='7' y='2' width='10' height='20' rx='2'/><path d='M11 18h2'/>", 'Made for<br>your phone'),
    ("<path d='M3 7h11v9H3zM14 10h4l3 3v3h-7'/><circle cx='7' cy='17' r='2'/><circle cx='17' cy='17' r='2'/>", 'Free delivery<br>over Rs 3,000'),
]

html = f"""<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Roboto+Slab:wght@700;800;900&family=Inter:wght@500;600;700;800&family=Noto+Nastaliq+Urdu:wght@600;700&display=swap" rel="stylesheet">
<style>
*{{box-sizing:border-box}}body{{margin:0}}
.p{{width:1080px;height:1350px;position:relative;overflow:hidden;font-family:Inter,sans-serif;
 background:radial-gradient(70% 45% at 50% 52%,#2f7365,{G9} 62%,#14332d)}}
.a{{position:absolute}}
.brand{{left:64px;top:56px;display:flex;align-items:center;gap:16px}}
.brand img{{width:64px;height:64px;object-fit:contain}}
.brand b{{display:block;font:800 22px 'Roboto Slab';color:{PARCH};letter-spacing:1px}}
.brand span{{display:block;font:600 13px Inter;color:#a9cfc5;letter-spacing:3px;margin-top:3px}}
.live{{right:64px;top:68px;display:flex;align-items:center;gap:12px;background:{YEL};color:{G9};font:800 18px Inter;letter-spacing:3px;
 padding:13px 24px 13px 18px;border-radius:999px;box-shadow:0 0 0 8px rgba(255,246,133,.14),0 0 0 18px rgba(255,246,133,.06)}}
.live i{{width:14px;height:14px;border-radius:50%;background:#2e9b6a;box-shadow:0 0 0 5px rgba(46,155,106,.25)}}
h1{{position:absolute;left:0;right:0;top:162px;margin:0;text-align:center;font:900 84px/1.0 'Roboto Slab';color:{PARCH};letter-spacing:-2.5px}}
h1 em{{font-style:normal;color:{YEL}}}
.ur{{left:0;right:0;top:350px;text-align:center;font:700 34px/2 'Noto Nastaliq Urdu';color:#cfe3dd;direction:rtl}}
/* laptop */
.lap{{left:118px;top:478px;width:844px}}
.scr{{width:844px;height:540px;background:#0e1a17;border-radius:26px 26px 6px 6px;padding:18px 18px 22px;box-shadow:0 40px 80px rgba(0,0,0,.45),inset 0 0 0 2px #2b3a36}}
.scr div{{width:100%;height:100%;border-radius:8px;background:url(img/site-desktop.jpg) top center/cover}}
.base{{width:1010px;margin-left:-83px;height:24px;background:linear-gradient(#d9dedc,#9aa39f);border-radius:2px 2px 22px 22px;position:relative}}
.base:before{{content:"";position:absolute;left:50%;top:0;width:150px;height:9px;margin-left:-75px;background:#b8c0bc;border-radius:0 0 10px 10px}}
/* phone */
.ph{{left:790px;top:610px;width:228px;height:470px;border-radius:40px;background:#0e1a17;padding:11px;box-shadow:0 34px 70px rgba(0,0,0,.5),inset 0 0 0 2px #33433f;transform:rotate(4deg)}}
.ph div{{width:100%;height:100%;border-radius:30px;background:url(img/site-mobile.jpg) top left/100% auto no-repeat #faf7ef}}
.ph:after{{content:"";position:absolute;left:50%;top:20px;width:62px;height:18px;margin-left:-31px;border-radius:12px;background:#0e1a17}}
.glow{{left:140px;top:420px;width:800px;height:620px}}
/* features */
.feats{{left:64px;right:64px;top:1084px;display:flex;gap:14px}}
.f{{flex:1;background:{PARCH};border-radius:20px;padding:16px 14px;display:flex;align-items:center;gap:12px}}
.f i{{width:48px;height:48px;border-radius:14px;background:{G1};display:grid;place-items:center;flex:none}}
.f div{{font:700 16px/1.25 Inter;color:{G9}}}
.foot{{left:64px;right:64px;top:1206px;height:88px;display:flex;align-items:center;justify-content:space-between;
 background:{YEL};border-radius:24px;padding:0 30px 0 34px}}
.url{{font:900 36px 'Roboto Slab';color:{G9};letter-spacing:-.5px}}
.url small{{display:block;font:700 13px Inter;letter-spacing:3px;color:{G7};margin-bottom:2px}}
.call{{text-align:right;font:800 21px Inter;color:{G9}}}
.call small{{display:block;font:600 14px Inter;color:{G7};margin-top:3px}}
.pw{{left:0;right:0;top:1306px;text-align:center;font:600 14px Inter;color:#a9cfc5;letter-spacing:2px}}
.pw b{{color:{PARCH}}}
</style></head><body><div class="p">
{arcade(1080, 1350, GOLD, .09)}
<svg class="a glow" viewBox="0 0 800 620"><defs><radialGradient id="g" cx="50%" cy="60%" r="55%"><stop offset="0" stop-color="{YEL}" stop-opacity=".22"/><stop offset="1" stop-color="{YEL}" stop-opacity="0"/></radialGradient></defs>
<path d="{arch_d(110, 10, 580, 700)}" fill="url(#g)"/><path d="{arch_d(110, 10, 580, 700)}" fill="none" stroke="{GOLD}" stroke-width="2" opacity=".55"/>
<path d="{arch_d(132, 36, 536, 700)}" fill="none" stroke="{GOLD}" stroke-width="1" opacity=".35"/></svg>
<div class="a brand"><img src="img/emblem.png"><div><b>ZAM ZAM PUBLISHERS</b><span>SINCE 1992 · KARACHI</span></div></div>
<div class="a live"><i></i>NOW LIVE</div>
<h1>Our new online<br>store <em>is live</em></h1>
<div class="a ur">کتابیں خریدنا اب اور بھی آسان</div>
<div class="a lap"><div class="scr"><div></div></div><div class="base"></div></div>
<div class="a ph"><div></div></div>
<div class="a feats">{''.join(f'<div class="f"><i>{ico(p)}</i><div>{t}</div></div>' for p, t in FEATS)}</div>
<div class="a foot"><div class="url"><small>SHOP NOW AT</small>zamzampublishers.com.pk</div>
<div class="call">+92 309 8204773<small>Call / WhatsApp</small></div></div>
<div class="a pw">UPGRADED PLATFORM · POWERED BY <b>SOLVEXO</b></div>
</div></body></html>"""
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'launch-post.html'), 'w').write(html)
print('ok')
