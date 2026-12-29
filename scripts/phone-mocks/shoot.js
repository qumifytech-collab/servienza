const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1300, height: 1800 }, deviceScaleFactor: 2 });
  await p.goto('file://' + __dirname + '/mocks.html');
  await p.evaluate(() => document.fonts.ready);
  const out = process.argv[2];
  const only = process.argv.slice(3); // optional ids: shoot just those
  for (const el of await p.$$('.screen')) {
    const id = await el.getAttribute('id');
    if (only.length && !only.includes(id)) continue;
    // Clip to exactly 390x844: with a type scale in build.js the zoomed box can round a pixel tall.
    await el.scrollIntoViewIfNeeded();
    const box = await el.boundingBox();
    await p.screenshot({ path: `${out}/${id}.png`, clip: { x: box.x, y: box.y, width: 390, height: 844 } });
    console.log(id);
  }
  await b.close();
})();
