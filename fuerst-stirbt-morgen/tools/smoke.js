const { open } = require('./driver');
(async () => { const D = await open(); await D.p.waitForTimeout(1500); await D.shot('title'); console.log(D.errs.join('\n') || 'keine Fehler'); console.log(JSON.stringify(await D.st()).slice(0,300)); await D.b.close(); })();
