import { chromium } from '@playwright/test';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto('http://localhost:3001/');
await p.waitForTimeout(2000);
console.log(await p.evaluate(() => {
  const g = window._gsap;
  const out = { keys: g ? Object.keys(g).slice(0, 40) : null };
  try { out.globals = g.core.globals(); out.globalsKeys = Object.keys(out.globals); } catch (e) { out.globalsError = e.message; }
  try { out.version = g.version; } catch {}
  try { out.st = g.core.globals().ScrollTrigger ? 'yes' : 'no'; } catch {}
  return out;
}));
await b.close();
