// fight_video.js — rendert die Kämpfe Bild für Bild (30 fps) aus dem Spiel und schreibt ein MP4 (1280×720, Pixel scharf).
// Aufruf: node tools/fight_video.js <ausgabe.mp4> [k1,k2,...]
const { chromium } = require('playwright'); const { spawn } = require('child_process'); const fs = require('fs'); const path = require('path');
const OUT = process.argv[2] || 'kaempfe.mp4';
const IDS = (process.argv[3] || 'k1,k2,k3a,k3b,k4,k5,k6,k7').split(',');
const TITEL = { k1: 'Akt I · Schatten auf dem Wandschirm', k2: 'Akt III · Der falsche Sieger', k3a: 'Akt IV · Vor den Zeugen', k3b: 'Akt IV · Durch den Rauch', k4: 'Akt V · Am offenen Tor', k5: 'Akt V · Schatten vom Dach', k6: 'Akt V · Das Urteil', k7: 'Akt V · Daigos letzter Gang' };
const FPS = 30, W = 320, H = 144;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  await p.goto('http://localhost:8822/index.html');
  await p.evaluate(() => { localStorage.setItem('fsm.settings', JSON.stringify({ ageOk: true, music: 0, sfx: 0 })); });
  await p.reload(); await p.waitForTimeout(800);
  const font = ['/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf', '/usr/share/fonts/truetype/liberation/LiberationSerif-Regular.ttf'].find(f => fs.existsSync(f));
  const tmp = path.join(path.dirname(OUT), 'video_teile'); fs.mkdirSync(tmp, { recursive: true });
  const parts = [];
  for (const id of IDS) {
    const part = path.join(tmp, id + '.mp4'); parts.push(part);
    const title = TITEL[id] || id;
    const vf = `scale=1280:576:flags=neighbor,pad=1280:720:0:72:black` + (font ? `,drawtext=fontfile=${font}:text='${title.replace(/'/g, '')}':fontcolor=0xe9cf66:fontsize=30:x=(w-text_w)/2:y=22:alpha='if(lt(t,4),1,max(0,1-(t-4)))'` : '');
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', W + 'x' + H, '-r', String(FPS), '-i', '-', '-vf', vf, '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '16', '-preset', 'medium', part], { stdio: ['pipe', 'inherit', 'inherit'] });
    await p.evaluate(i => FS.G.videoStart(i), id);
    let n = 0, done = false, tail = 0;
    while (!done || tail < FPS * 1.2) {
      const chunk = await p.evaluate(([fps, cnt]) => { const out = []; let fin = false; const c = document.getElementById('world').getContext('2d'); for (let i = 0; i < cnt; i++) { const r = FS.G.videoStep(1 / fps); fin = r.done; const d = c.getImageData(0, 0, 320, 144).data; let s = ''; for (let j = 0; j < d.length; j += 8192) s += String.fromCharCode.apply(null, d.subarray(j, j + 8192)); out.push(btoa(s)); } return { frames: out, done: fin }; }, [FPS, 15]);
      for (const f of chunk.frames) { if (!ff.stdin.write(Buffer.from(f, 'base64'))) await new Promise(r => ff.stdin.once('drain', r)); n++; }
      if (chunk.done) { done = true; } if (done) tail += chunk.frames.length;
      if (n > FPS * 120) break;
    }
    ff.stdin.end(); await new Promise(r => ff.on('close', r));
    await p.evaluate(() => FS.G.endVideo());
    console.log(id, (n / FPS).toFixed(1) + ' s');
  }
  await b.close();
  const list = path.join(tmp, 'liste.txt'); fs.writeFileSync(list, parts.map(f => `file '${path.resolve(f)}'`).join('\n'));
  await new Promise(r => spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', OUT], { stdio: 'inherit' }).on('close', r));
  console.log('Video:', OUT, (fs.statSync(OUT).size / 1048576).toFixed(1), 'MB');
})();
