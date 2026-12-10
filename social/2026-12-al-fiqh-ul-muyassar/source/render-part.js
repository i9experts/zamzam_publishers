const { chromium } = require('playwright');
(async()=>{ const [,,html,dir,fps,dur]=process.argv; const b=await chromium.launch(); const p=await b.newPage({viewport:{width:720,height:1280}});
 p.on('pageerror',e=>console.log('PAGEERR',e.message));
 await p.goto('file://'+html); await p.waitForLoadState('networkidle'); await p.evaluate(()=>document.fonts.ready);
 const n=Math.round(fps*dur);
 const s0=+(process.argv[6]||0), s1=+(process.argv[7]||n); for(let i=s0;i<s1;i++){ await p.evaluate(t=>window.renderAt(t),i/fps); await p.screenshot({path:dir+'/'+String(i).padStart(4,'0')+'.jpg',type:'jpeg',quality:92}); if(i%150==0)console.log('frame',i); }
 await b.close(); console.log('done',n); })();
