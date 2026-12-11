# Builds rajab-post.html (1080x1350 Facebook/Instagram post). Run: python3 build.py
import random
R=random.Random(1448)
W,H=1080,1350
dust=''.join(f'<circle cx="{R.uniform(0,W):.1f}" cy="{R.uniform(0,520):.1f}" r="{R.choice([1,1,1.3,1.8,2.4]):.1f}" fill="#fff685" opacity="{R.uniform(.15,.8):.2f}"/>' for _ in range(140))
dust+=''.join(f'<circle cx="{R.uniform(0,W):.1f}" cy="{R.uniform(520,H):.1f}" r="{R.choice([1,1.3,1.8]):.1f}" fill="#fff685" opacity="{R.uniform(.1,.45):.2f}"/>' for _ in range(50))
def arch(cx,top,w,bottom):
    hw=w/2; sh=top+w*0.36
    return f'M{cx-hw} {bottom}V{sh:.1f}C{cx-hw} {sh-w*0.2:.1f} {cx-hw*0.45:.1f} {top+w*0.07:.1f} {cx} {top}C{cx+hw*0.45:.1f} {top+w*0.07:.1f} {cx+hw} {sh-w*0.2:.1f} {cx+hw} {sh:.1f}V{bottom}'
AT,AB=446,1196
html=f'''<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Roboto+Slab:ital,wght@0,600;0,700;0,800&family=Inter:wght@500;600;700;800&family=Amiri:ital,wght@0,400;0,700;1,400&family=Aref+Ruqaa:wght@700&family=Noto+Nastaliq+Urdu:wght@500;600&display=swap" rel="stylesheet">
<style>
*{{box-sizing:border-box}}body{{margin:0}}
.p{{width:{W}px;height:{H}px;position:relative;overflow:hidden;font-family:Inter,sans-serif;
 background:radial-gradient(70% 45% at 72% 10%,#2e6b60 0%,#1f4a42 40%,#122b26 100%)}}
svg.bg{{position:absolute;inset:0}}
.c{{position:absolute;left:0;right:0;text-align:center}}
.eyebrow{{top:64px}}
.eyebrow span{{display:inline-flex;align-items:center;gap:12px;border:2px solid rgba(255,246,133,.5);background:rgba(255,246,133,.1);color:#fff685;font-weight:800;font-size:21px;letter-spacing:4px;padding:11px 22px;border-radius:999px}}
.eyebrow i{{width:9px;height:9px;border-radius:50%;background:#f4c430;box-shadow:0 0 10px #f4c430;display:block}}
.rajab{{top:96px;font-family:'Aref Ruqaa',serif;font-size:160px;line-height:1.25;color:#f4c430;direction:rtl;text-shadow:0 8px 40px rgba(244,196,48,.25)}}
.wel{{top:340px;font-family:'Roboto Slab',serif;font-weight:800;font-size:44px;color:#faf7ef}}
.sac{{top:398px;font-size:20px;font-weight:600;color:#c9ddd6;letter-spacing:.3px}}
.box{{position:absolute;left:96px;right:96px;top:{AT}px;bottom:{H-AB}px;padding:146px 50px 0;text-align:center}}
.lab{{font-weight:800;font-size:19px;letter-spacing:3.5px;color:#2e6b60}}
.lab .s{{font-family:Amiri,serif;font-size:30px;letter-spacing:0;color:#b48a1c;vertical-align:-4px}}
.ar{{margin-top:14px;direction:rtl;font-family:Amiri,serif;font-weight:700;font-size:58px;line-height:1.85;color:#1f4a42}}
.div{{margin:10px auto 16px;display:flex;align-items:center;justify-content:center;gap:12px}}
.div b{{width:120px;height:2px;background:linear-gradient(90deg,transparent,#f4c430)}}.div b+i+b{{background:linear-gradient(90deg,#f4c430,transparent)}}
.div i{{width:12px;height:12px;border:2px solid #f4c430;border-radius:50% 50% 50% 0;transform:rotate(-45deg)}}
.tr{{font-size:21px;font-weight:600;font-style:italic;color:#55615c;letter-spacing:.2px}}
.en{{margin-top:12px;font-family:'Roboto Slab',serif;font-weight:700;font-size:30px;line-height:1.3;color:#1b2420}}
.ur{{margin-top:18px;direction:rtl;font-family:'Noto Nastaliq Urdu',serif;font-weight:500;font-size:24px;line-height:2.0;color:#2e6b60}}
.src{{margin-top:18px;font-size:16px;font-weight:600;color:#8a8f86}}
.foot{{position:absolute;left:0;right:0;bottom:0;height:118px;display:flex;align-items:center;justify-content:space-between;padding:0 70px}}
.foot img{{height:66px}}
.foot div{{color:#fff685;font-weight:700;font-size:21px;letter-spacing:.5px}}
</style></head><body><div class="p">
<svg class="bg" viewBox="0 0 {W} {H}">
<defs>
 <pattern id="arc" width="80" height="120" patternUnits="userSpaceOnUse"><path d="M10 112V56C10 30 28 18 40 8C52 18 70 30 70 56V112" fill="none" stroke="#f4c430" stroke-width="1.3"/></pattern>
 <linearGradient id="fd" x1="0" y1="0" x2="0" y2="1"><stop offset=".25" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".9"/></linearGradient>
 <mask id="mk"><rect width="{W}" height="{H}" fill="url(#fd)"/></mask>
 <radialGradient id="moonglow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff685" stop-opacity=".45"/><stop offset="1" stop-color="#fff685" stop-opacity="0"/></radialGradient>
 <linearGradient id="parch" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf4"/><stop offset=".6" stop-color="#faf7ef"/><stop offset="1" stop-color="#efe8d5"/></linearGradient>
 <filter id="sh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="0" stdDeviation="22" flood-color="#f4c430" flood-opacity=".35"/></filter>
 <mask id="cres"><rect width="{W}" height="{H}" fill="#000"/><circle cx="905" cy="150" r="66" fill="#fff"/><circle cx="932" cy="132" r="60" fill="#000"/></mask>
</defs>
<rect width="{W}" height="{H}" fill="url(#arc)" opacity=".13" mask="url(#mk)"/>
<g>{dust}</g>
<circle cx="900" cy="150" r="150" fill="url(#moonglow)"/>
<rect width="{W}" height="{H}" fill="#fff685" mask="url(#cres)"/>
<g stroke="#f4c430" fill="none">
 <path d="M126 0V150" stroke-width="1.5" opacity=".7"/><path d="M126 150c-14 0-22 12-22 24s10 22 22 22 22-10 22-22-8-24-22-24z" stroke-width="2"/>
 <path d="M180 0V92" stroke-width="1.2" opacity=".6"/><circle cx="180" cy="106" r="14" stroke-width="1.8"/>
</g>
<path d="{arch(540,AT-26,940,AB+20)}" fill="none" stroke="#f4c430" stroke-width="2" opacity=".55"/>
<path d="{arch(540,AT,888,AB)}Z" fill="url(#parch)" filter="url(#sh)"/>
<path d="{arch(540,AT+22,846,AB-20)}Z" fill="none" stroke="#f4c430" stroke-width="2.5"/>
<path d="{arch(540,AT+36,820,AB-34)}Z" fill="none" stroke="#3b8476" stroke-width="1.2" opacity=".5"/>
<rect x="0" y="{H-118}" width="{W}" height="118" fill="#122b26" opacity=".7"/>
<rect x="0" y="{H-118}" width="{W}" height="3" fill="#f4c430" opacity=".8"/>
</svg>
<div class="c eyebrow"><span><i></i>RAJAB 1448 AH</span></div>
<div class="c rajab">رَجَب</div>
<div class="c wel">The sacred month of Rajab</div>
<div class="c sac">One of the four sacred months · Surah At-Tawbah 9:36</div>
<div class="box">
 <div class="lab">THE DU‘A OF OUR BELOVED NABI <span class="s">ﷺ</span></div>
 <div class="ar">اللَّهُمَّ بَارِكْ لَنَا فِي رَجَبٍ وَشَعْبَانَ<br>وَبَلِّغْنَا رَمَضَانَ</div>
 <div class="div"><b></b><i></i><b></b></div>
 <div class="tr">Allāhumma bārik lanā fī Rajaba wa Sha‘bān, wa ballighnā Ramaḍān</div>
 <div class="en">“O Allah, bless us in Rajab and Sha‘ban,<br>and let us reach Ramadan.”</div>
 <div class="ur">اے اللہ! ہمارے لیے رجب اور شعبان میں برکت عطا فرما اور ہمیں رمضان تک پہنچا دے</div>
 <div class="src">Narrated by Anas ibn Malik (RA) · al-Bayhaqi, Shu‘ab al-Iman · al-Tabarani, al-Mu‘jam al-Awsat</div>
</div>
<div class="foot"><img src="img/logo-light.svg" alt="Zam Zam Publishers"><div>zamzampublishers.com.pk</div></div>
</div></body></html>'''
open('rajab-post.html','w').write(html); print('ok')
