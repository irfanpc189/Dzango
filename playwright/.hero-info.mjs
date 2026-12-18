import { chromium } from '@playwright/test';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto('http://localhost:3001/');
await p.waitForTimeout(2000);
console.log(await p.evaluate(() => ({
  gsap: typeof window.gsap,
  ScrollTrigger: typeof window.ScrollTrigger,
  gsapCore: typeof window.gsap?.core,
  globals: (() => { try { return Object.keys(window).filter(k => /gsap|scroll/i.test(k)); } catch { return []; } })(),
  depthStyle: document.querySelector('.hero-depth-layer')?.style.transform,
  img: (() => { const i = document.querySelector('.hero-image img'); return i ? { nw: i.naturalWidth, nh: i.naturalHeight, w: i.clientWidth, h: i.clientHeight, src: i.currentSrc.slice(-60), dpr: devicePixelRatio } : null; })(),
  triggers: (() => { try { const s = window.gsap?.core?.globals?.(); return s ? Object.keys(s) : null; } catch { return null; } })(),
})));
await b.close();
