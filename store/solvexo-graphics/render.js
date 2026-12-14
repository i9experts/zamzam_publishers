// Renders every job in jobs.json at 2x into out/<path>.png  (usage: node render.js [filter])
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
(async () => {
  const jobs = JSON.parse(fs.readFileSync(path.join(__dirname, process.env.JOBS || 'jobs.json')));
  const filt = process.argv[2] || '';
  const b = await chromium.launch();
  for (const j of jobs.filter(j => j.out.includes(filt))) {
    const p = await b.newPage({ viewport: { width: j.w, height: j.h }, deviceScaleFactor: j.dsf || 2 });
    p.on('pageerror', e => console.log('PAGEERR', j.out, e.message));
    await p.goto('file://' + path.join(__dirname, j.html));
    await p.waitForLoadState('networkidle');
    await p.evaluate(() => document.fonts.ready);
    const ok = await p.evaluate(() => ['800 20px "Roboto Slab"', '700 20px Inter', '700 20px Amiri', '800 20px "Baloo 2"'].map(f => document.fonts.check(f)));
    await p.waitForTimeout(250);
    const out = path.join(__dirname, 'out', j.out + '.png');
    fs.mkdirSync(path.dirname(out), { recursive: true });
    await p.screenshot({ path: out, omitBackground: !!j.transparent });
    console.log(j.out, ok.join(','));
    await p.close();
  }
  await b.close();
})();
