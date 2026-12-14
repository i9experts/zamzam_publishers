# Page-header banners: About Us, Sale New, Contact Us.
# python3 pages.py -> src/page-*.html ; render with render.js-style jobs in pages-jobs.json
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build as B

EMB = '../../../design-system/assets/Logos/store/zamzam-emblem-2048.png'
G, G7, G9, G1, YEL, GOLD, PARCH = B.G, B.G7, B.G9, B.G1, B.YEL, B.GOLD, B.PARCH
ARW = B.ARROW

CSS = """
.pt{position:absolute;display:flex;flex-direction:column;justify-content:center}
.pt h1{line-height:1.02;letter-spacing:-1.8px;margin-top:18px}
.pt .sub{line-height:1.55;margin-top:18px}
.crumb{font:600 16px Inter;color:#55615c;margin-top:22px;display:flex;gap:10px;align-items:center}
.crumb b{color:#1f4a42}
.art{position:absolute;width:640px;height:460px;transform-origin:0 0}
.pill{position:absolute;display:flex;align-items:center;gap:12px;background:#fff;border-radius:18px;padding:14px 20px 14px 14px;
 box-shadow:0 14px 34px rgba(31,74,66,.16);z-index:30;white-space:nowrap}
.pill i{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;flex:none}
.pill b{display:block;font:800 19px 'Roboto Slab';color:#1f4a42}
.pill span{display:block;font:600 13px Inter;color:#55615c;margin-top:2px}
"""


def svg_i(bg, path):
    return (f'<i style="background:{bg}"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1f4a42" stroke-width="2" '
            f'stroke-linecap="round" stroke-linejoin="round">{path}</svg></i>')


PHONE = "<path d='M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A18 18 0 0 1 3 5a2 2 0 0 1 2-2z'/>"
PIN = "<path d='M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z'/><circle cx='12' cy='9' r='2.5'/>"
CLOCK = "<circle cx='12' cy='12' r='9'/><path d='M12 7v5l3 2'/>"
TRUCK = "<path d='M3 7h11v9H3zM14 10h4l3 3v3h-7'/><circle cx='7' cy='17' r='2'/><circle cx='17' cy='17' r='2'/>"
BOOK = "<path d='M4 5h7v14H4zM13 5h7v14h-7z'/>"
GLOBE = "<circle cx='12' cy='12' r='9'/><path d='M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18'/>"


def arch_svg(fill, stroke, x=150, w=360, top=20, h=460):
    return (f'<svg class="abs" style="left:0;top:0" width="640" height="460">'
            f'<path d="{B.arch_d(x, top, w, h)}" fill="{fill}"/>'
            f'<path d="{B.arch_d(x+16, top+20, w-32, h)}" fill="none" stroke="{stroke}" stroke-width="2.2"/></svg>')


def art_about():
    a = arch_svg(G9, GOLD)
    a += (f'<div class="abs" style="left:150px;width:360px;top:92px;text-align:center;z-index:2">'
          f'<img src="{EMB}" style="width:150px;height:150px;object-fit:contain">'
          f'<div style="font:900 34px \'Roboto Slab\';color:{YEL};margin-top:8px">Since 1992</div>'
          f'<div style="font:700 13px Inter;letter-spacing:3px;color:#cfe3dd;margin-top:6px">URDU BAZAAR · KARACHI</div></div>')
    a += B.book('fiqh', 60, 250, 200, ry=24, back='#163a6b', z=5)
    a += B.book('quran13', 470, 250, 196, ry=-24, back='#4a1712', z=5)
    a += f'<div class="pill" style="left:420px;top:40px">{svg_i("#dcefe8", GLOBE)}<div><b>Exporters</b><span>books shipped abroad</span></div></div>'
    return a


def art_sale():
    a = arch_svg('#fffdf2', G)
    a += B.book('munajat', 150, 210, 230, ry=26, back='#1d6b2c', z=4)
    a += B.book('wood', 380, 210, 230, ry=-26, back='#1e88c7', z=4)
    a += B.book('syntax', 248, 150, 290, ry=-12, back='#5d1f1a', z=6)
    a += (f'<svg class="abs" style="left:420px;top:20px;z-index:9;transform:rotate(14deg)" width="190" height="190" viewBox="0 0 200 200">'
          f'<path d="M96 36 H158 a6 6 0 0 1 6 6 V104 L94 174 a8 8 0 0 1-11 0 L38 129 a8 8 0 0 1 0-11Z" fill="{G9}"/>'
          f'<circle cx="138" cy="62" r="9" fill="{YEL}"/>'
          f'<text x="98" y="122" text-anchor="middle" font-family="Roboto Slab" font-weight="900" font-size="44" fill="{YEL}" transform="rotate(-45 98 112)">SALE</text></svg>')
    a += f'<div class="pill" style="left:0;top:60px">{svg_i("#fff1c2", TRUCK)}<div><b>Free delivery</b><span>on orders over Rs 3,000</span></div></div>'
    return a


def art_contact():
    a = arch_svg('#dcefe8', G)
    a += (f'<svg class="abs" style="left:236px;top:120px;z-index:3" width="190" height="330" viewBox="0 0 190 330">'
          f'<rect x="10" y="10" width="170" height="320" rx="28" fill="{G9}"/>'
          f'<rect x="22" y="30" width="146" height="300" rx="16" fill="{PARCH}"/>'
          f'<rect x="70" y="16" width="50" height="7" rx="3.5" fill="#2e6b60"/>'
          f'<rect x="34" y="56" width="104" height="38" rx="14" fill="#fff" stroke="#e2dac7"/>'
          f'<rect x="46" y="68" width="66" height="6" rx="3" fill="#cfd8d4"/><rect x="46" y="80" width="44" height="6" rx="3" fill="#cfd8d4"/>'
          f'<rect x="56" y="108" width="100" height="38" rx="14" fill="{G}"/>'
          f'<rect x="68" y="120" width="70" height="6" rx="3" fill="#bfe0d6"/><rect x="68" y="132" width="46" height="6" rx="3" fill="#bfe0d6"/>'
          f'<rect x="34" y="160" width="90" height="30" rx="14" fill="#fff" stroke="#e2dac7"/>'
          f'<rect x="46" y="172" width="58" height="6" rx="3" fill="#cfd8d4"/></svg>')
    a += (f'<svg class="abs" style="left:150px;top:96px;z-index:4" width="84" height="84" viewBox="0 0 84 84">'
          f'<circle cx="42" cy="42" r="40" fill="#25d366" stroke="#fff" stroke-width="4"/>'
          f'<path d="M28 58l3-10a14 14 0 1 1 6 5z" fill="none" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"/></svg>')
    a += (f'<svg class="abs" style="left:430px;top:60px;z-index:4" width="70" height="90" viewBox="0 0 70 90">'
          f'<path d="M35 4a30 30 0 0 1 30 30c0 24-30 52-30 52S5 58 5 34A30 30 0 0 1 35 4z" fill="{GOLD}" stroke="{G9}" stroke-width="4"/>'
          f'<circle cx="35" cy="34" r="11" fill="{G9}"/></svg>')
    a += f'<div class="pill" style="left:0;top:250px">{svg_i("#fff1c2", PHONE)}<div><b>+92 309 8204773</b><span>Call or WhatsApp</span></div></div>'
    a += f'<div class="pill" style="left:400px;top:330px">{svg_i("#fbe3d6", PIN)}<div><b>Urdu Bazaar</b><span>Karachi, Pakistan</span></div></div>'
    return a


def art_faq():
    a = arch_svg('#e8e3f3', G)
    rows = [('How do I place an order?', True), ('Do you deliver outside Karachi?', False), ('Can madrasahs order in bulk?', False)]
    y = 150
    for q, open_ in rows:
        h = 96 if open_ else 58
        a += (f'<div class="abs" style="left:150px;top:{y}px;width:360px;height:{h}px;background:#fff;border-radius:16px;z-index:4;'
              f'box-shadow:0 12px 28px rgba(31,74,66,.12);padding:16px 18px">'
              f'<div style="display:flex;justify-content:space-between;align-items:center;font:700 15px Inter;color:{G9}">{q}'
              f'<span style="width:26px;height:26px;border-radius:50%;background:{G1 if not open_ else G};color:{G9 if not open_ else "#fff"};'
              f'display:grid;place-items:center;font:800 17px Inter;flex:none">{"–" if open_ else "+"}</span></div>'
              + ('<div style="margin-top:12px"><div style="height:7px;width:88%;border-radius:4px;background:#e6ece9"></div>'
                 '<div style="height:7px;width:62%;border-radius:4px;background:#e6ece9;margin-top:8px"></div></div>' if open_ else '')
              + '</div>')
        y += h + 14
    a += (f'<svg class="abs" style="left:440px;top:36px;z-index:5" width="130" height="120" viewBox="0 0 130 120">'
          f'<path d="M14 10h102a10 10 0 0 1 10 10v56a10 10 0 0 1-10 10H50l-24 22v-22H14A10 10 0 0 1 4 76V20a10 10 0 0 1 10-10z" fill="{GOLD}" stroke="{G9}" stroke-width="4" stroke-linejoin="round"/>'
          f'<text x="65" y="66" text-anchor="middle" font-family="Roboto Slab" font-weight="900" font-size="46" fill="{G9}">?</text></svg>')
    a += (f'<svg class="abs" style="left:70px;top:70px;z-index:5" width="100" height="92" viewBox="0 0 100 92">'
          f'<path d="M86 8H14A10 10 0 0 0 4 18v40a10 10 0 0 0 10 10h8v18l20-18h44a10 10 0 0 0 10-10V18A10 10 0 0 0 86 8z" fill="#fff" stroke="{G9}" stroke-width="4" stroke-linejoin="round"/>'
          f'<circle cx="30" cy="38" r="5" fill="{G}"/><circle cx="50" cy="38" r="5" fill="{G}"/><circle cx="70" cy="38" r="5" fill="{G}"/></svg>')
    return a


def art_shipping():
    a = arch_svg('#dcefe8', G)
    a += (f'<svg class="abs" style="left:120px;top:110px;z-index:3" width="420" height="340" viewBox="0 0 300 243">'
          f'<path d="M6 214 C60 170 110 236 170 200 S260 150 286 60" fill="none" stroke="{G}" stroke-width="3" stroke-dasharray="2 10" stroke-linecap="round"/>'
          f'<g transform="translate(70 66)">'
          f'<path d="M0 40 L70 10 L140 40 L70 70Z" fill="#e8c48e" stroke="{G9}" stroke-width="3.5" stroke-linejoin="round"/>'
          f'<path d="M0 40 V110 L70 140 V70Z" fill="#d6a86a" stroke="{G9}" stroke-width="3.5" stroke-linejoin="round"/>'
          f'<path d="M140 40 V110 L70 140 V70Z" fill="#c4935a" stroke="{G9}" stroke-width="3.5" stroke-linejoin="round"/>'
          f'<path d="M35 25 L105 55 V82" fill="none" stroke="{G9}" stroke-width="3"/>'
          f'<path d="M105 55 L105 82 L118 76 L118 49Z" fill="{PARCH}" stroke="{G9}" stroke-width="2.5" stroke-linejoin="round"/>'
          f'<path d="M30 96 L52 106 M30 104 L46 111" stroke="{G9}" stroke-width="3" stroke-linecap="round"/></g></svg>')
    a += (f'<svg class="abs" style="left:500px;top:70px;z-index:4" width="70" height="90" viewBox="0 0 70 90">'
          f'<path d="M35 4a30 30 0 0 1 30 30c0 24-30 52-30 52S5 58 5 34A30 30 0 0 1 35 4z" fill="{GOLD}" stroke="{G9}" stroke-width="4"/>'
          f'<circle cx="35" cy="34" r="11" fill="{G9}"/></svg>')
    a += f'<div class="pill" style="left:0;top:60px">{svg_i("#fff1c2", TRUCK)}<div><b>Free delivery</b><span>on orders over Rs 3,000</span></div></div>'
    a += f'<div class="pill" style="left:380px;top:360px">{svg_i("#fbe3d6", PIN)}<div><b>Across Pakistan</b><span>from Urdu Bazaar, Karachi</span></div></div>'
    return a


PAGES = [
    ('about-us', 'About us', 'Serving the Ummah<span>through books since 1992</span>',
     'Zam Zam Publishers is a publisher, bookseller and exporter in Urdu Bazaar, Karachi, printing Quran, Dars-e-Nizami, '
     'everyday du\'as and children\'s books in Urdu, Arabic and English.', 'About Us', art_about,
     f'radial-gradient(70% 120% at 75% 40%,#fffdf6,{PARCH} 55%,{B.SAND})', G),
    ('sale', 'Sale now live', 'Special prices<span>on selected titles</span>',
     'Quran, Dars-e-Nizami, du\'a books and children\'s favourites, marked down while stock lasts. '
     'Free delivery in Pakistan on orders over Rs 3,000.', 'Sale New', art_sale,
     f'radial-gradient(80% 120% at 75% 35%,#fffbd0,{YEL} 55%,#f6e05a)', G9),
    ('contact-us', 'Contact us', 'We\'re here<span>to help</span>',
     'Questions about an order, bulk orders for madrasahs, or a title you can\'t find? Call or WhatsApp us, '
     'or visit our store in Urdu Bazaar, Karachi.', 'Contact Us', art_contact,
     f'radial-gradient(80% 120% at 75% 35%,#f4fbf8,{G1} 60%,#cfe5dd)', G),
    ('faq', 'FAQ', 'Frequently asked<span>questions</span>',
     'Orders, payment, delivery and returns, answered. Can\'t find what you need? Call or WhatsApp us on +92 309 8204773.',
     'FAQ', art_faq, f'radial-gradient(80% 120% at 75% 35%,#faf8ff,#efeaf8 60%,#e2dcf0)', G),
    ('shipping-policy', 'Shipping policy', 'Delivered with care,<span>across Pakistan</span>',
     'How we pack and ship your order, delivery charges and what to expect after you order. '
     'Delivery is free on orders over Rs 3,000.', 'Shipping Policy', art_shipping,
     f'radial-gradient(80% 120% at 75% 35%,#f4fbf8,{G1} 60%,#cfe5dd)', G),
]


JOBS = []
for slug, eb, h1, sub, crumb, art, bg, line in PAGES:
    crumb_html = f'<div class="crumb">Home <span>›</span> <b>{crumb}</b></div>'
    # desktop 1600x500 (rendered 1.2x -> 1920x600)
    body = f'<div class="abs" style="inset:0;background:{bg}"></div>' + B.arcade(1600, 500, line, .08)
    body += (f'<div class="pt" style="left:110px;top:0;bottom:0;width:760px"><div class="eb">{eb}</div>'
             f'<h1 style="font-size:64px">{h1}</h1><p class="sub" style="font-size:20px;max-width:640px">{sub}</p>{crumb_html}</div>')
    body += f'<div class="art" style="left:880px;top:40px">{art()}</div>'
    B.page('page-' + slug, 1600, 500, body, CSS)
    JOBS.append(dict(html='src/page-' + slug + '.html', out='page-banners/' + slug + '-1920x600', w=1600, h=500, dsf=1.2))
    # mobile 800x800 (rendered 1.35x -> 1080x1080)
    body = f'<div class="abs" style="inset:0;background:{bg}"></div>' + B.arcade(800, 800, line, .08, cell=100)
    body += (f'<div class="pt" style="left:64px;top:56px;width:680px"><div class="eb">{eb}</div>'
             f'<h1 style="font-size:54px">{h1}</h1><p class="sub" style="font-size:19px">{sub}</p></div>')
    body += f'<div class="art" style="left:42px;top:300px;transform:scale(1.12)">{art()}</div>'
    B.page('page-' + slug + '-m', 800, 800, body, CSS)
    JOBS.append(dict(html='src/page-' + slug + '-m.html', out='page-banners/' + slug + '-mobile-1080x1080', w=800, h=800, dsf=1.35))
json.dump(JOBS, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'pages-jobs.json'), 'w'), indent=1)
print(len(JOBS))
