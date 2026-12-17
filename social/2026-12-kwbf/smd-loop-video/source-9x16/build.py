import json, os
D = os.path.dirname(os.path.abspath(__file__))
books = json.load(open(os.path.join(D, 'books.json')))
CATS = [
  ('quran', 'Quran & Qaida', 'قرآنِ مجید و قاعدہ'),
  ('urdu', 'Urdu & Arabic Books', 'اردو و عربی کتب'),
  ('english', 'English Books', 'انگریزی کتب'),
  ('children', "Children's Books", 'بچوں کی کتب'),
]
def chunks(lst):
    n = len(lst); pages = -(-n // 6); base, extra = divmod(n, pages)
    out, k = [], 0
    for p in range(pages):
        s = base + (1 if p < extra else 0); out.append(lst[k:k+s]); k += s
    return out
scenes = [{'type': 'intro', 'dur': 6.5}]
for key, en, ur in CATS:
    bs = [b for b in books if b['cat'] == key]
    pages = chunks(bs)
    scenes.append({'type': 'cat', 'dur': 2.6, 'en': en, 'ur': ur, 'n': len(bs), 'fan': [b['img'] for b in bs[:3]]})
    for pi, pg in enumerate(pages):
        scenes.append({'type': 'page', 'dur': 4.6, 'en': en, 'ur': ur, 'pi': pi + 1, 'pn': len(pages), 'books': pg})
scenes.append({'type': 'outro', 'dur': 6.5})
t = 0
for s in scenes:
    s['start'] = round(t, 3); t += s['dur']
TOTAL = round(t, 3)
mosaic = [b['img'] for b in books]

html = open(os.path.join(D, 'tpl.html'), encoding='utf-8').read()
html = html.replace('/*DATA*/', 'const SCENES=' + json.dumps(scenes, ensure_ascii=False) + ';const TOTAL=' + str(TOTAL) + ';const MOSAIC=' + json.dumps(mosaic) + ';')
open(os.path.join(D, 'index.html'), 'w', encoding='utf-8').write(html)
json.dump({'total': TOTAL, 'scenes': [(s['type'], s['start'], s.get('en', '')) for s in scenes]}, open(os.path.join(D, 'timeline.json'), 'w'), indent=0)
print('total', TOTAL, 'scenes', len(scenes))
