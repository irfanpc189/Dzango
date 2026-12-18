import { chromium } from '@playwright/test';

const base = process.argv[2] || 'http://localhost:3001';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(base + '/');
await page.waitForTimeout(1800);
console.log('state', await page.evaluate(() => ({
  lenis: Boolean(window.__lenis),
  motion: document.documentElement.dataset.motion ?? null,
  y: Math.round(scrollY),
  height: document.documentElement.scrollHeight,
})));
await page.evaluate(() => {
  window.__wheel = [];
  addEventListener('wheel', event => {
    window.__wheel.push([Math.round(event.timeStamp), event.deltaY, event.deltaMode]);
  }, { passive: true });
});
const cdp = await page.context().newCDPSession(page);
const started = Date.now();
try {
  await cdp.send('Input.synthesizeScrollGesture', {
    x: 700, y: 450, xDistance: 0, yDistance: -1800, speed: 1600,
    gestureSourceType: 'mouse',
  });
  console.log('gesture returned', Date.now() - started, await page.evaluate(() => ({
    y: Math.round(scrollY), events: window.__wheel.length,
    first: window.__wheel.slice(0, 4), last: window.__wheel.slice(-3),
  })));
} catch (error) {
  console.log('gesture failed', error.message);
}
await page.waitForTimeout(1500);
console.log('settled', await page.evaluate(() => Math.round(scrollY)));
await page.evaluate(() => { scrollTo(0, 0); window.__wheel = []; });
const second = Date.now();
for (let i = 0; i < 30; i++) {
  await page.mouse.wheel(0, 60);
  await new Promise(resolve => setTimeout(resolve, 16));
}
console.log('wheel loop', Date.now() - second, await page.evaluate(() => ({
  y: Math.round(scrollY), events: window.__wheel.length,
})));
await browser.close();
