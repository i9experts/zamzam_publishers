const { chromium } = require('playwright');
(async()=>{ const [,,html,out,...ts]=process.argv; const b=await chromium.launch(); const p=await b.newPage({viewport:{width:720,height:1280}});
 p.on('pageerror',e=>console.log('PAGEERR',e.message)); p.on('console',m=>{if(m.type()==='error')console.log('CONSOLE',m.text())});
 await p.goto('file://'+html); await p.waitForLoadState('networkidle'); await p.evaluate(()=>document.fonts.ready);
 for(const t of ts){ await p.evaluate(t=>window.renderAt(+t),t); await p.screenshot({path:out+'-'+t+'.png'}); }
 await b.close(); })();
