/* kampfvideo.js — nimmt die vier Kampfszenen als Video auf (Bild ohne Ton). node tools/kampfvideo.js <ordner> */
const { chromium } = require('playwright');
const out = process.argv[2] || '/tmp/kampfvideo';
const KAEMPFE = ['k1', 'k2', 'k3', 'k4'];
(async () => {
  const b = await chromium.launch();
  for (const id of KAEMPFE) {
    const ctx = await b.newContext({ viewport: { width: 1152, height: 648 }, recordVideo: { dir: out + '/roh', size: { width: 1152, height: 648 } } });
    const p = await ctx.newPage();
    await p.goto('http://localhost:8833/index.html'); await p.waitForTimeout(300);
    const dauer = await p.evaluate((id) => {
      document.getElementById('titel').classList.remove('offen');
      const st = document.createElement('style');
      st.textContent = '#leiste,#kampfSkip,#toasts,#ortsname{display:none!important} #szeneRahmen{left:0!important;top:0!important;width:1152px!important;height:648px!important}';
      document.head.appendChild(st);
      document.documentElement.style.setProperty('--fs', '22px');
      K.Kampf.spielen(id);
      return K.KAEMPFE[id].dauer;
    }, id);
    await p.waitForTimeout(dauer + 700);
    const v = p.video(); await ctx.close();
    await v.saveAs(out + '/' + id + '.webm');
    console.log(id, dauer, 'ms');
  }
  await b.close();
})();
