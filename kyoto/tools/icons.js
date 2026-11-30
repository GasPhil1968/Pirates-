/* icons.js — erzeugt die App-Symbole (Fuß der achten Schale auf Tusche) mit dem Spielcode. node tools/icons.js */
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  const root = path.resolve(__dirname, '..');
  await p.goto('file://' + root + '/tools/figuren.html');
  for (const n of [180, 192, 512]) {
    const data = await p.evaluate((n) => {
      const c = K.leinwand(48, 48), g = K.maler(c);
      g.rect(0, 0, 48, 48, 'i1'); g.dith(0, 0, 48, 48, null, 'i2', 'q');
      K.schaleFuss(g, 24, 24, 19, 8, { geschliffen: false });
      const big = document.createElement('canvas'); big.width = n; big.height = n; const x = big.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(c, 0, 0, n, n);
      return big.toDataURL('image/png');
    }, n);
    require('fs').writeFileSync(root + '/icon-' + n + '.png', Buffer.from(data.split(',')[1], 'base64'));
  }
  await b.close(); console.log('Symbole geschrieben');
})();
