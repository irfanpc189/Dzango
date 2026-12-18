import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { performance } from 'node:perf_hooks';
import { chromium, devices } from '@playwright/test';

const base = process.env.DZONGA_BASE_URL ?? 'http://127.0.0.1:3201';
const output = '.cache/destination-8d5-evidence';
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const results = [];
const routes = [
  ['ladakh', 'expansive', '/explore?q=ladakh', '[data-result-id="ladakh"]'],
  ['alleppey', 'fluid', '/states/kerala', 'main a[href="/destinations/alleppey"]'],
  ['cherrapunji', 'atmospheric', '/living-atlas#record-cherrapunji-places', '#record-cherrapunji-places a[href="/destinations/cherrapunji"]'],
];
try {
  for (const [id, direction, source, linkSelector] of routes) {
    for (const mobile of [false, true]) {
      const name = id + (mobile ? '-mobile' : '-desktop');
      const viewport = mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 };
      const context = await browser.newContext({ ...(mobile ? devices['Pixel 7'] : {}), viewport, recordVideo: { dir: output, size: viewport } });
      try {
        const page = await context.newPage();
        const cdp = await context.newCDPSession(page);
        await cdp.send('Performance.enable');
        if (mobile) {
          await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
          await cdp.send('Network.enable');
          await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 125, downloadThroughput: 200000, uploadThroughput: 93750 });
        }
        const errors = [];
        page.on('pageerror', error => errors.push(error.message));
        await page.addInitScript(() => {
          window.arrivalPerf = { lcp: 0, longTasks: [] };
          new PerformanceObserver(list => {
            window.arrivalPerf.lcp = list.getEntries().at(-1)?.startTime ?? 0;
          }).observe({ type: 'largest-contentful-paint', buffered: true });
          new PerformanceObserver(list => {
            window.arrivalPerf.longTasks.push(...list.getEntries().map(item => item.duration));
          }).observe({ type: 'longtask', buffered: true });
        });
        const destination = '/destinations/' + id;
        const hero = page.locator(`[data-cinematic-arrival="${direction}"]`);
        assert.equal((await page.goto(base + destination)).status(), 200);
        await hero.locator('img').evaluateAll(images => Promise.all(images.map(image => image.decode())));
        await page.evaluate(() => document.fonts.ready.then(() => undefined));
        await page.locator('html[data-motion="on"]').waitFor({ state: 'attached' });
        await page.waitForFunction(() => window.arrivalPerf.lcp > 0);
        const startup = await page.evaluate(() => window.arrivalPerf);
        await page.screenshot({ path: output + '/' + name + '.png' });
        const transform = y => page.evaluate(async y => {
          if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true, force: true });
          else scrollTo({ top: y, behavior: 'instant' });
          await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
          return getComputedStyle(document.querySelector('.destination-depth-plate')).transform;
        }, y);
        const start = await transform(0);
        assert.notEqual(await transform(360), start);
        assert.equal(await transform(0), start);
        await page.evaluate(() => {
          window.arrivalFrames = [];
          const start = performance.now();
          const frame = now => {
            window.arrivalFrames.push(now);
            if (now - start < 2400) requestAnimationFrame(frame);
          };
          requestAnimationFrame(frame);
        });
        await page.mouse.move(viewport.width / 2, viewport.height / 2);
        for (const delta of [270, 340, -260, -400]) {
          await page.mouse.wheel(0, delta);
          await page.waitForTimeout(400);
        }
        await page.waitForTimeout(900);
        const times = await page.evaluate(() => window.arrivalFrames);
        const gaps = times.slice(1).map((time, i) => time - times[i]).sort((a, b) => a - b);
        await transform(0);
        await hero.getByRole('link', { name: 'Enter the field guide' }).click();
        await page.locator('#destination-synopsis:focus').waitFor({ state: 'attached' });
        await page.goto(base + source);
        const link = page.locator(linkSelector).first();
        const cycles = [];
        for (let i = 0; i < 4; i++) {
          await link.scrollIntoViewIfNeeded();
          const y = await page.evaluate(() => scrollY);
          const start = performance.now();
          if (i === 0 && !mobile) await link.press('Enter');
          else await link.click();
          await hero.locator('h1').waitFor();
          const latency = performance.now() - start;
          await page.goBack();
          await link.waitFor();
          if (id === 'ladakh') {
            await page.locator(linkSelector + ':focus').waitFor({ state: 'attached' });
            await page.waitForFunction(top => Math.abs(scrollY - top) <= 2, y);
          }
          const scrollRestored = await page.waitForFunction(top => Math.abs(scrollY - top) <= 2, y, { timeout: 2000 })
            .then(() => true, error => {
              if (error.name !== 'TimeoutError') throw error;
              return false;
            });
          await cdp.send('HeapProfiler.collectGarbage');
          const { metrics } = await cdp.send('Performance.getMetrics');
          cycles.push({ latency, scrollRestored, restoredScrollDelta: await page.evaluate(top => Math.abs(scrollY - top), y),
            ...Object.fromEntries(metrics.filter(({ name }) => ['JSHeapUsedSize', 'Nodes', 'JSEventListeners'].includes(name)).map(({ name, value }) => [name, value])) });
        }
        await page.goForward();
        await hero.waitFor();
        await page.reload();
        await hero.waitFor();
        await page.emulateMedia({ reducedMotion: 'reduce' });
        assert.equal(await hero.locator('.destination-camera').evaluate(el => getComputedStyle(el).animationName), 'none');
        assert.deepEqual(errors, []);
        const video = page.video();
        await page.close();
        await video.saveAs(output + '/' + name + '.webm');
        results.push({ name, startup, p95: gaps[Math.floor(gaps.length * .95)], max: gaps.at(-1), over50: gaps.filter(gap => gap > 50).length, cycles });
        await writeFile(output + '/metrics.json', JSON.stringify(results, null, 2));
        console.log(name, 'passed');
      } finally {
        await context.close();
      }
    }
  }
} finally {
  await browser.close();
}
