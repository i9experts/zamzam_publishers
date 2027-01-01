import base64, json, sys, os
tl=json.load(open('timeline.json'))
emb='data:image/svg+xml;base64,'+base64.b64encode(open('emblem.svg','rb').read()).decode()
o={k:open('outro/'+k).read() for k in ['base.css','shared.js','scene-star.js','scene-reveal.js','scene-end.js']}
shim='''
window.OUT=[];
function mkKit(){ const st=document.createElement('div'); st.style.cssText='position:absolute;inset:0'; document.getElementById('stage').append(st);
 const rng=(seed)=>{let a=seed*9301+49297;return ()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};};
 const el=(tag,o={},ch=[])=>{const e=document.createElement(tag); if(o.class)e.className=o.class; if(o.style)e.style.cssText=o.style; if(o.text)e.textContent=o.text; if(o.attrs)for(const k in o.attrs)e.setAttribute(k,o.attrs[k]); ch.forEach(c=>e.append(c)); return e;};
 const h=(s)=>{const d=document.createElement('div'); d.innerHTML=s.trim(); return d.firstElementChild;};
 return {stage:st, seg, lerp, eo, ei, eio, eob, clamp01, rng, el, h, W:1080, H:1920, assets:{url:()=>EMB}};
}
const kit={scene(id,def){ const k=mkKit(); def.init&&def.init(k); def.root=k.stage; OUT.push({root:k.stage, render:(t)=>def.render(t,k)}); }, seg, lerp, eo, ei, eio, eob, clamp01};
'''
css=open('reel.css').read(); _m='url(data:image/png;base64,'+base64.b64encode(open('img/mock.png','rb').read()).decode()+')'; css=css.replace('mask:url(img/mock.png)','mask:'+_m); body=open('body.html').read()
html=f'''<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Amiri:wght@700&family=Cinzel:wght@500;700;800&family=Saira+Condensed:wght@700;800;900&family=Baloo+2:wght@600;700;800&family=Noto+Nastaliq+Urdu:wght@700&family=Roboto+Slab:wght@400;700;800;900&family=Inter:wght@400;600;700;800&display=swap" rel="stylesheet">
<style>{css}
{o['base.css']}</style></head><body>{body}
<script>const EMB="{emb}"; window.TL={json.dumps(tl)}; window.CLIPN={json.dumps({d:len(os.listdir('v/'+d)) for d in os.listdir('v')})};</script>
<script>{open('reel.js').read()}</script>
<script>{shim}</script>
<script>{o['shared.js']}</script>
<script>{{{o['scene-star.js']}}}</script>
<script>{{{o['scene-reveal.js']}}}</script>
<script>{{{o['scene-end.js']}}}</script>
</body></html>'''
open('reel.html','w').write(html); print('built',len(html))
