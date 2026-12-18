import { chromium } from '@playwright/test';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto('http://localhost:3001/');
await p.waitForTimeout(2200);
console.log(await p.evaluate(() => [...document.querySelectorAll('a[href="#explore"]')].map(a => {
  const r = a.getBoundingClientRect();
  return { text: a.textContent.trim().slice(0, 60), cls: a.className, top: Math.round(r.top), height: Math.round(r.height), parent: a.parentElement.className };
})));
console.log(await p.evaluate(() => [...document.querySelectorAll('a[href^="#"]')].map(a => a.getAttribute('href'))));
await b.close();
