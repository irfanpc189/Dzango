import { chromium } from '@playwright/test';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto('http://localhost:3001/');
await p.waitForTimeout(2200);
await p.evaluate(() => {
  window.__log = [];
  const lenis = window.__lenis;
  if (lenis) {
    const original = lenis.scrollTo.bind(lenis);
    lenis.scrollTo = (target, options) => {
      window.__log.push({ fn: 'lenis.scrollTo', target, immediate: options?.immediate, duration: options?.duration, stopped: lenis.isStopped, scrolling: lenis.isScrolling, t: Math.round(performance.now()) });
      return original(target, options);
    };
  }
  const raw = window.scrollTo.bind(window);
  window.scrollTo = (...args) => {
    window.__log.push({ fn: 'window.scrollTo', args: JSON.stringify(args), t: Math.round(performance.now()), y: Math.round(scrollY) });
    return raw(...args);
  };
  for (const type of ['pointerdown', 'mousedown', 'focusin', 'click', 'hashchange']) {
    window.addEventListener(type, event => {
      window.__log.push({ fn: 'event:' + type, target: event.target?.tagName + '.' + (event.target?.className || ''), trusted: event.isTrusted, prevented: event.defaultPrevented, t: Math.round(performance.now()), y: Math.round(scrollY) });
    }, true);
  }
});
const handle = await p.$('a[href="#explore"]');
await handle.click({ force: true });
await p.waitForTimeout(1200);
console.log(await p.evaluate(() => window.__log));
console.log('final', await p.evaluate(() => ({ y: scrollY, hash: location.hash })));
await b.close();
