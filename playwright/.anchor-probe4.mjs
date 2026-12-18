import { chromium } from '@playwright/test';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto('http://localhost:3001/');
await p.waitForTimeout(2200);
await p.evaluate(() => {
  window.__frames = [];
  const tick = () => {
    const lenis = window.__lenis;
    window.__frames.push([Math.round(performance.now()), Math.round(scrollY), Math.round(lenis?.animatedScroll ?? -1), Math.round(lenis?.targetScroll ?? -1), lenis?.isScrolling]);
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
});
const handle = await p.$('a[href="#explore"]');
const t0 = await p.evaluate(() => performance.now());
await handle.click({ force: true });
await p.waitForTimeout(1400);
console.log(await p.evaluate((t0) => window.__frames.filter(f => f[0] > t0 - 40).slice(0, 30).map(f => f.map(v => typeof v === 'number' ? v - Math.round(t0) : v)), t0));
console.log('final', await p.evaluate(() => ({ y: scrollY, hash: location.hash })));
await b.close();
