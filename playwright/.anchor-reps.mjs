import { chromium } from '@playwright/test';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const cdp = await page.context().newCDPSession(page);
await page.goto('http://localhost:3001/');
await page.waitForTimeout(2200);
const top = async () => {
  await page.evaluate(() => { window.__lenis?.scrollTo(0, { immediate: true, force: true }); window.scrollTo({ top: 0, behavior: 'instant' }); });
  await page.waitForTimeout(450);
};
const clickAndSample = async (label) => {
  await page.evaluate(() => { window.__s = []; const t = performance.now(); const tick = () => { window.__s.push([Math.round(performance.now() - t), Math.round(scrollY)]); if (performance.now() - t < 1200) requestAnimationFrame(tick); }; requestAnimationFrame(tick); });
  const a = await page.$('a[href="#explore"]');
  await a.click({ force: true });
  await page.waitForTimeout(1300);
  const samples = await page.evaluate(() => window.__s);
  const second = samples[1]?.[1];
  console.log(label, 'early', JSON.stringify(samples.slice(0, 4)), 'mid', JSON.stringify(samples.slice(10, 14)));
  return second;
};
for (let i = 0; i < 3; i++) { await top(); await clickAndSample('clean-' + i); }
for (let i = 0; i < 3; i++) {
  await top();
  await cdp.send('Input.synthesizeScrollGesture', { x: 700, y: 450, xDistance: 0, yDistance: -900, speed: 1600, gestureSourceType: 'mouse' });
  await page.waitForTimeout(1200);
  await top();
  await clickAndSample('wheel-' + i);
}
await browser.close();
