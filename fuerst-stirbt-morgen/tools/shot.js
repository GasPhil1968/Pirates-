const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1900,height:1200}});
p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(m.type()==='error')console.log('CON',m.text())});
await p.goto(process.argv[2]);await p.waitForTimeout(800);await p.screenshot({path:process.argv[3],fullPage:true});await b.close();})();
