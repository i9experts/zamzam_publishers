const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:2000}});
await p.goto('file://'+process.argv[2]);await p.waitForLoadState('networkidle');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);
for(const id of process.argv[4].split(',')){await (await p.$('#'+id)).screenshot({path:process.argv[3]+'/'+id+'.png'});}
await b.close();})();
