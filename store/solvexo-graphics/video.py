# Builds the scrolling book-collage hero video pages (Sidr-style marquee columns).
# python3 video.py  -> src/video-hero.html (1600x700 slider) and src/video-collage.html (collage only)
# then: node render-video.js  (frames + ffmpeg)
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build as B  # reuses tokens, book() and base CSS (also rebuilds the stills, harmless)

T = 18  # loop length in seconds
EMB = '../../../design-system/assets/Logos/store/zamzam-emblem-2048.png'

TILE_BG = ['#efe7d3', '#dcefe8', '#fbe3d6', '#fff1c2', '#dfeef3', '#e8e3f3']


def book_tile(img, h, bg, ry=-18):
    bh = int(h * 0.66)
    bw = bh * B.AR[img]
    if bw > 220 * 0.70:            # wide picture books: fit by width
        bh = int(220 * 0.66 / B.AR[img]); bw = bh * B.AR[img]
    x = (220 - bw) / 2 - 6
    y = (h - bh) / 2 - 4
    return (f'<div class="tile" style="height:{h}px;background:{bg}">'
            + B.book(img, round(x), round(y), bh, ry=ry, back='#1f4a42', z=2) + '</div>')


def icon_tile(name, h, bg):
    return (f'<div class="tile" style="height:{h}px;background:{bg};display:grid;place-items:center">'
            f'<img src="../out/category-icons/{name}.png" style="width:170px;height:170px"></div>')


def logo_tile(h):
    return (f'<div class="tile" style="height:{h}px;background:radial-gradient(90% 80% at 50% 30%,#2e6b60,#1f4a42);'
            f'display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;color:#faf7ef">'
            f'<img src="{EMB}" style="width:120px;height:120px;object-fit:contain">'
            f'<div style="font:800 26px \'Roboto Slab\';color:#fff685">Zam Zam</div>'
            f'<div style="font:700 13px Inter;letter-spacing:3px;opacity:.85">SINCE 1992</div></div>')


def iqra_tile(h):
    return (f'<div class="tile" style="height:{h}px;background:#faf7ef;box-shadow:inset 0 0 0 2px #f4c430;'
            f'display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 18px">'
            f'<div style="font:700 78px/1.3 Amiri;color:#2e6b60;direction:rtl">اقْرَأْ</div>'
            f'<div style="font:600 15px/1.45 Inter;color:#55615c;margin-top:6px">"Read in the name of your Lord who created."</div>'
            f'<div style="font:800 11px Inter;letter-spacing:2.5px;color:#3b8476;margin-top:10px">AL-ALAQ 96:1</div></div>')


def delivery_tile(h):
    return (f'<div class="tile" style="height:{h}px;background:#fff685;display:flex;flex-direction:column;'
            f'justify-content:center;padding:0 22px;color:#1f4a42">'
            f'<div style="font:800 12px Inter;letter-spacing:2.5px;color:#2e6b60">ACROSS PAKISTAN</div>'
            f'<div style="font:800 34px/1.02 \'Roboto Slab\';margin-top:10px">Free delivery</div>'
            f'<div style="font:600 17px/1.4 Inter;margin-top:8px">on orders over Rs&nbsp;3,000</div></div>')


C1 = [book_tile('fiqh', 250, TILE_BG[0]), book_tile('elephant', 230, TILE_BG[2]), book_tile('syntax', 250, TILE_BG[1]),
      book_tile('dua2', 250, TILE_BG[3]), book_tile('shamail', 250, TILE_BG[4])]
C2 = [logo_tile(300), book_tile('quran13', 330, TILE_BG[1]), iqra_tile(300), book_tile('wood', 300, TILE_BG[2]),
      icon_tile('holy-quran', 240, '#ffffff'), delivery_tile(220)]
C3 = [book_tile('sacred', 250, TILE_BG[1]), book_tile('easy1', 250, TILE_BG[5]), book_tile('wideawake', 230, TILE_BG[3]),
      book_tile('beauty1', 250, TILE_BG[2]), book_tile('munajat', 250, TILE_BG[0]), book_tile('tahawi', 250, TILE_BG[4])]
GAP = 18


def set_h(col):
    import re
    return sum(int(re.search(r'height:(\d+)px', t).group(1)) for t in col) + GAP * len(col)


H1, H2, H3 = set_h(C1), set_h(C2), set_h(C3)

CSS = """
.tile{position:relative;width:220px;border-radius:22px;margin-bottom:18px;overflow:hidden;flex:none}
.col{position:absolute;top:0;width:220px;display:flex;flex-direction:column;will-change:transform}
.wall{position:absolute;overflow:hidden;-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 13%,#000 87%,transparent 100%)}
.b3 .fl{bottom:-7%}
.hero-t{position:absolute;left:96px;top:0;bottom:0;width:700px;display:flex;flex-direction:column;justify-content:center}
.hero-t h1{font-size:66px;line-height:1.04;letter-spacing:-1.8px;margin-top:20px}
.hero-t h1 em{font-style:normal}
.hero-t .sub{font-size:20px;line-height:1.6;margin-top:22px;max-width:640px}
.ctas{display:flex;gap:14px;margin-top:32px}
.ctas .btn{font-size:18px;padding:17px 28px}
.stats{display:flex;gap:34px;margin-top:38px}
.st i{width:42px;height:42px;border-radius:12px;display:grid;place-items:center;margin-bottom:10px}
.st b{display:block;font:800 24px 'Roboto Slab';color:#1f4a42}
.st span{display:block;font:600 14px/1.35 Inter;color:#55615c;margin-top:4px}
"""


def wall(x, y, w, h):
    cols = [(C1, H1, 'up'), (C2, H2, 'down'), (C3, H3, 'up')]
    html = f'<div class="wall" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px">'
    for i, (c, sh, d) in enumerate(cols):
        html += f'<div class="col" id="c{i}" data-h="{sh}" data-d="{d}" style="left:{i*(220+GAP)}px">{"".join(c*3)}</div>'
    return html + '</div>'


JS = f"""<script>
const T={T};
window.renderAt=function(t){{
  document.querySelectorAll('.col').forEach(c=>{{
    const h=+c.dataset.h, p=(t%T)/T;
    const y = c.dataset.d==='up' ? -h*p : -h*(1-p);
    c.style.transform='translate3d(0,'+(y-h*0.35).toFixed(2)+'px,0)';
  }});
}};
window.renderAt(0);
</script>"""

ICO = lambda bg, path: (f'<i style="background:{bg}"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1f4a42" '
                        f'stroke-width="2" stroke-linecap="round" stroke-linejoin="round">{path}</svg></i>')

# ---- 1600x700 hero slide (text + wall)
bg = ('<div class="abs" style="inset:0;background:#faf7ef"></div>'
      '<div class="abs" style="left:-220px;top:-260px;width:620px;height:620px;border-radius:50%;background:#dcefe8;filter:blur(60px);opacity:.9"></div>'
      '<div class="abs" style="right:-200px;bottom:-300px;width:600px;height:600px;border-radius:50%;background:#fbe3d6;filter:blur(70px);opacity:.9"></div>')
text = ('<div class="hero-t"><div class="eb">Islamic publishers &amp; booksellers · Karachi</div>'
        '<h1>Islamic books for every <em style="color:#3b8476">heart</em><br>and every <em style="color:#c9962a">home</em></h1>'
        '<p class="sub">Quran, Dars-e-Nizami, everyday du\'as and children\'s stories, printed with care in Urdu Bazaar and delivered across Pakistan.</p>'
        f'<div class="ctas"><span class="btn">Shop now {B.ARROW}</span><span class="btn ghost">Browse categories</span></div>'
        '<div class="stats">'
        f'<div class="st">{ICO("#fbe3d6", "<path d=\'M4 5h7v14H4zM13 5h7v14h-7z\'/>")}<b>30+ years</b><span>of Islamic publishing,<br>since 1992</span></div>'
        f'<div class="st">{ICO("#dcefe8", "<circle cx=\'12\' cy=\'12\' r=\'9\'/><path d=\'M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18\'/>")}<b>3</b><span>languages: Urdu,<br>Arabic, English</span></div>'
        f'<div class="st">{ICO("#fff1c2", "<path d=\'M3 7h11v9H3zM14 10h4l3 3v3h-7\'/><circle cx=\'7\' cy=\'17\' r=\'2\'/><circle cx=\'17\' cy=\'17\' r=\'2\'/>")}<b>Free</b><span>delivery on orders<br>over Rs 3,000</span></div>'
        '</div></div>')
B.page('video-hero', 1600, 700, bg + text + wall(850, 0, 696, 700) + JS, CSS)

# ---- collage only, 720x800 (to sit beside live HTML text)
bg2 = '<div class="abs" style="inset:0;background:#faf7ef"></div>'
B.page('video-collage', 720, 800, bg2 + wall(12, 0, 696, 800) + JS, CSS)
print('heights', H1, H2, H3)

# ---- 1920x1080 full-HD hero (designed at 1600x900, rendered at 1.2x)
CSS_FHD = CSS + """
.hero-t{left:110px;width:720px}
.hero-t h1{font-size:76px}
.hero-t .sub{font-size:22px;max-width:660px}
.ctas .btn{font-size:20px;padding:19px 32px}
.stats{margin-top:46px;gap:40px}
.wall-z{position:absolute;left:770px;top:0;width:800px;height:900px;transform-origin:0 0}
"""
bg3 = bg.replace('width:620px;height:620px', 'width:760px;height:760px').replace('width:600px;height:600px', 'width:760px;height:760px')
# wall scaled 1.12x so the tiles fill the taller frame
B.page('video-hero-1080', 1600, 900,
       bg3 + text + '<div class="wall-z" style="transform:scale(1.1)">' + wall(20, 0, 696, 818) + '</div>' + JS, CSS_FHD)
