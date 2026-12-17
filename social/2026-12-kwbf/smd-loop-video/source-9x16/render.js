const { chromium } = require('playwright');
(async()=>{ const [,,html,dir,fps,dur,times]=process.argv; const b=await chromium.launch(); const p=await b.newPage({viewport:{width:720,height:1280}});
 p.on('pageerror',e=>console.log('PAGEERR',e.message));
 await p.goto('file://'+html); await p.waitForLoadState('networkidle'); await p.evaluate(()=>document.fonts.ready);
 await p.evaluate(()=>Promise.all([...document.images].map(i=>i.complete?1:new Promise(r=>{i.onload=i.onerror=r}))));
 if(times){ for(const t of times.split(',')){ await p.evaluate(t=>window.renderAt(t),+t); await p.screenshot({path:dir+'/s_'+t+'.jpg',type:'jpeg',quality:90}); } await b.close(); return; }
 const n=Math.round(fps*dur);
 for(let i=0;i<n;i++){ await p.evaluate(t=>window.renderAt(t),i/fps); await p.screenshot({path:dir+'/'+String(i).padStart(5,'0')+'.jpg',type:'jpeg',quality:93}); if(i%300==0)console.log('frame',i); }
 await b.close(); console.log('done',n); })();
