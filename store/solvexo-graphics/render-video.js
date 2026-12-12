// node render-video.js <name> <w> <h> <dsf> <framesDir> [fps] [seconds] [onlyFrame]
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const [, , name, w, h, dsf, dir, fps = 30, secs = 18, only] = process.argv;
  fs.mkdirSync(dir, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: +dsf });
  p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('file://' + path.join(__dirname, 'src', name + '.html'));
  await p.waitForLoadState('networkidle'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
  const n = Math.round(fps * secs);
  for (let i = 0; i < n; i++) {
    if (only && i != +only) continue;
    await p.evaluate(t => window.renderAt(t), i / fps);
    await p.screenshot({ path: path.join(dir, String(i).padStart(4, '0') + '.jpg'), type: 'jpeg', quality: 92 });
  }
  await b.close();
})();
