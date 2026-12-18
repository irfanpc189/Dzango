import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { performance } from 'node:perf_hooks';
import { chromium, devices } from '@playwright/test';

const base = process.env.DZONGA_BASE_URL ?? 'http://127.0.0.1:3197';
const output = '.cache/expedition-integration-evidence';
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const report = [];
try {
  for (const [name, viewport] of [['desktop', { width: 1440, height: 900 }], ['mobile', { width: 390, height: 844 }]]) {
    const mobile = name === 'mobile';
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
        window.expeditionPerf = { lcp: 0, longTasks: [] };
        new PerformanceObserver(list => {
          window.expeditionPerf.lcp = list.getEntries().at(-1)?.startTime ?? 0;
        }).observe({ type: 'largest-contentful-paint', buffered: true });
        new PerformanceObserver(list => {
          window.expeditionPerf.longTasks.push(...list.getEntries().map(item => item.duration));
        }).observe({ type: 'longtask', buffered: true });
      });
      await page.goto(base + '/explore');
      await page.locator('html[data-motion="on"]').waitFor({ state: 'attached' });
      await page.waitForFunction(() => window.expeditionPerf.lcp > 0);
      const startup = await page.evaluate(() => window.expeditionPerf);
      await page.evaluate(() => document.fonts.ready.then(() => undefined));
      await page.getByRole('link', { name: 'Browse results' }).click();
      await page.locator('#explore-results:focus').waitFor({ state: 'attached' });
      await page.waitForFunction(() => !window.__lenis?.isScrolling);
      if (mobile) await page.evaluate(() => dispatchEvent(new Event('touchstart')));
      const chapter = page.locator('.expedition-chapter').first();
      const height = await page.evaluate(() => innerHeight);
      await chapter.locator('img').evaluate(image => image.decode());
      const position = [height * .7, height * .3, height * .7];
      const transforms = [];
      for (const offset of position) {
        const y = await chapter.evaluate((element, offset) => element.getBoundingClientRect().top + scrollY - offset, offset);
        await page.evaluate(top => {
          if (window.__lenis) window.__lenis.scrollTo(top, { immediate: true, force: true });
          else scrollTo({ top, behavior: 'instant' });
        }, y);
        await page.waitForFunction(top => Math.abs(scrollY - top) <= 2, y);
        await page.waitForTimeout(180);
        transforms.push(await chapter.locator('.expedition-photo').evaluate(element => getComputedStyle(element).transform));
      }
      assert.notEqual(transforms[0], transforms[1]);
      const components = value => value.slice(value.indexOf('(') + 1, -1).split(',').map(Number);
      assert.ok(components(transforms[0]).every((value, index) =>
        Math.abs(value - components(transforms[2])[index]) < .3), JSON.stringify(transforms));
      await chapter.locator('img').evaluate(image => image.decode());
      await chapter.scrollIntoViewIfNeeded();
      await page.screenshot({ path: output + '/' + name + '.png' });
      await page.evaluate(() => {
        window.expeditionFrameTimes = [];
        const start = performance.now();
        const frame = time => {
          window.expeditionFrameTimes.push(time);
          if (time - start < 3000) requestAnimationFrame(frame);
        };
        requestAnimationFrame(frame);
      });
      await page.mouse.move(viewport.width / 2, viewport.height / 2);
      for (const delta of [480, 450, -490, 210, -650]) {
        await page.mouse.wheel(0, delta);
        await page.waitForTimeout(370);
      }
      await page.waitForTimeout(1150);
      const frameTimes = await page.evaluate(() => window.expeditionFrameTimes);
      const gaps = frameTimes.slice(1).map((time, index) => time - frameTimes[index]).sort((a, b) => a - b);
      const search = page.getByRole('searchbox');
      await search.fill('ladakh');
      await page.waitForURL(url => url.searchParams.get('q') === 'ladakh');
      await page.locator('#explore-sort').selectOption('state');
      const link = page.locator('[data-result-id="ladakh"]');
      const cycles = [];
      for (let index = 0; index < 6; index++) {
        await link.scrollIntoViewIfNeeded();
        await link.locator('img').evaluate(image => image.decode());
        const y = await page.evaluate(() => scrollY);
        const start = performance.now();
        await link.click();
        await page.locator('.destination-hero h1').waitFor();
        const latency = performance.now() - start;
        await page.goBack();
        await page.waitForFunction(scroll => Math.abs(scrollY - scroll) <= 2, y);
        await page.locator('[data-result-id="ladakh"]:focus').waitFor({ state: 'attached' });
        assert.equal(await search.inputValue(), 'ladakh');
        await cdp.send('HeapProfiler.collectGarbage');
        const { metrics } = await cdp.send('Performance.getMetrics');
        cycles.push({ latency, ...Object.fromEntries(metrics.filter(({ name }) =>
          ['JSHeapUsedSize', 'JSEventListeners', 'Nodes'].includes(name)).map(({ name, value }) => [name, value])) });
      }
      await page.emulateMedia({ reducedMotion: 'reduce' });
      assert.equal(await chapter.locator('.expedition-photo').evaluate(element => getComputedStyle(element).animationName), 'none');
      assert.deepEqual(errors, []);
      const video = page.video();
      await page.close();
      await video.saveAs(output + '/' + name + '.webm');
      report.push({ name, startup, transforms, frames: gaps.length, p95FrameGap: gaps[Math.floor(gaps.length * .95)], maxFrameGap: gaps.at(-1), gapsOver50: gaps.filter(gap => gap > 50).length, cycles, errors });
      await writeFile(output + '/measurements.json', JSON.stringify(report, null, 2));
      console.log(name, 'verified');
    } finally {
      await context.close();
    }
  }
} finally {
  await browser.close();
}
