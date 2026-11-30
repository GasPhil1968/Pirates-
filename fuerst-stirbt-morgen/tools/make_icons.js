const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
(async () => { const b = await chromium.launch(); const p = await b.newPage(); await p.goto('file://' + path.resolve(__dirname, 'icon.html'));
  for (const s of [180, 192, 512]) { const d = await p.evaluate(n => window.dump(n), s); fs.writeFileSync(path.resolve(__dirname, '../game/icon-' + s + '.png'), Buffer.from(d.split(',')[1], 'base64')); }
  await b.close(); console.log('Symbole geschrieben'); })();
