import { chromium } from '@playwright/test';
const base = process.argv[2] || 'http://localhost:3001';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(base + '/');
await page.waitForTimeout(2500);
console.log('boot', await page.evaluate(() => ({ y: scrollY, lenis: Boolean(window.__lenis), motion: document.documentElement.dataset.motion })));
const cdp = await page.context().newCDPSession(page);
await cdp.send('Input.synthesizeScrollGesture', { x: 700, y: 450, xDistance: 0, yDistance: -2400, speed: 1600, gestureSourceType: 'mouse' });
await page.waitForTimeout(1600);
console.log('after wheel', await page.evaluate(() => ({ y: Math.round(scrollY), state: window.__lenis?.isScrolling })));
console.log('raw scrollTo', await page.evaluate(() => {
  window.scrollTo({ top: 0, behavior: 'instant' });
  return { y: Math.round(scrollY) };
}));
await page.waitForTimeout(500);
console.log('raw after 500ms', await page.evaluate(() => ({ y: Math.round(scrollY), state: window.__lenis?.isScrolling })));
console.log('lenis scrollTo', await page.evaluate(() => {
  window.__lenis?.scrollTo(0, { immediate: true, force: true });
  return { y: Math.round(scrollY) };
}));
await page.waitForTimeout(400);
console.log('lenis after 400ms', await page.evaluate(() => ({ y: Math.round(scrollY) })));
console.log('anchor', await page.evaluate(async () => {
  const a = document.querySelector('a[href="#explore"]');
  const samples = [];
  let t0 = performance.now();
  const tick = () => { samples.push(Math.round(scrollY)); if (performance.now() - t0 < 1600) requestAnimationFrame(tick); };
  a.click();
  requestAnimationFrame(tick);
  await new Promise(r => setTimeout(r, 1700));
  return { samples: samples.filter((_, i) => i % 6 === 0), hash: location.hash };
}));
await browser.close();
