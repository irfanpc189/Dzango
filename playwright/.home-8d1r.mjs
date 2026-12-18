import { mkdir, writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { chromium, devices } from '@playwright/test';

const base = process.env.DZONGA_BASE_URL ?? 'http://127.0.0.1:3206';
const output = '.cache/home-8d1r-' + (process.env.DZONGA_SAMPLE ?? 'after');
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const results = [];
try {
  for (const mobile of [false, true]) {
    const label = mobile ? 'mobile' : 'desktop';
    const viewport = mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 };
    const context = await browser.newContext({
      ...(mobile ? devices['Pixel 7'] : {}), viewport, recordVideo: { dir: output, size: viewport },
    });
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
        window.homeMetrics = { lcp: 0, cls: 0, long: [] };
        for (const type of ['largest-contentful-paint', 'layout-shift', 'longtask']) {
          new PerformanceObserver(list => {
            for (const entry of list.getEntries()) {
              if (type === 'largest-contentful-paint') window.homeMetrics.lcp = entry.startTime;
              if (type === 'layout-shift' && !entry.hadRecentInput) window.homeMetrics.cls += entry.value;
              if (type === 'longtask') window.homeMetrics.long.push(entry.duration);
            }
          }).observe({ type, buffered: true });
        }
      });
      await page.goto(base);
      await page.locator('.hero-image img').evaluate(img => img.decode());
      await page.evaluate(() => document.fonts.ready.then(() => undefined));
      await page.waitForTimeout(1000);
      const startup = await page.evaluate(() => window.homeMetrics);
      await page.screenshot({ path: output + '/' + label + '-opening.png' });
      await page.evaluate(() => {
        window.homeFrames = [];
        const start = performance.now();
        const sample = time => {
          window.homeFrames.push(time);
          if (time - start < 2300) requestAnimationFrame(sample);
        };
        requestAnimationFrame(sample);
      });
      await page.mouse.move(viewport.width / 2, viewport.height / 2);
      for (const delta of [480, 610, -370, -750]) {
        await page.mouse.wheel(0, delta);
        await page.waitForTimeout(400);
      }
      await page.waitForTimeout(800);
      const frames = await page.evaluate(() => window.homeFrames);
      const gaps = frames.slice(1).map((time, index) => time - frames[index]).sort((a, b) => a - b);
      const chapters = page.getByRole('navigation', { name: 'On this page' });
      for (const chapter of ['Field dispatches', 'Five Treasures', 'Regional atlas']) {
        await chapters.getByRole('link', { name: chapter }).click();
        await page.waitForTimeout(1200);
        const section = page.locator(chapter === 'Five Treasures' ? '.treasures' : chapter === 'Regional atlas' ? '.atlas-preview' : '#explore');
        await section.screenshot({ path: output + '/' + label + '-' + chapter.split(' ')[0].toLowerCase() + '.png' });
        if (chapter === 'Five Treasures') {
          const tabs = section.getByRole('tab');
          for (const index of [1, 3, 0]) {
            await tabs.nth(index).click();
            await page.waitForTimeout(900);
            await section.screenshot({ path: output + '/' + label + '-treasure-' + index + '.png' });
          }
        }
      }
      const disclosures = page.locator('.atlas-region-grid details');
      if (await disclosures.count()) {
        const second = disclosures.nth(1);
        const summary = second.locator('summary');
        if (mobile) await summary.tap();
        else await summary.press('Enter');
        assert.equal(await second.getAttribute('open'), '');
        assert.equal(await page.locator('.atlas-region-grid details[open]').count(), 1);
        assert.equal(await second.locator('a').first().isVisible(), true);
      }
      const cycles = [];
      for (let index = 0; index < 3; index++) {
        await page.locator('[data-dispatch-destination="ladakh"]').click();
        await page.locator('.destination-hero h1').waitFor();
        await page.goBack();
        await page.locator('.hero h1').waitFor();
        await cdp.send('HeapProfiler.collectGarbage');
        const { metrics } = await cdp.send('Performance.getMetrics');
        cycles.push(Object.fromEntries(metrics.filter(({ name }) => ['JSHeapUsedSize', 'Nodes', 'JSEventListeners'].includes(name)).map(({ name, value }) => [name, value])));
      }
      const video = page.video();
      assert.deepEqual(errors, []);
      await page.close();
      await video.saveAs(output + '/' + label + '.webm');
      results.push({ label, startup, p95: gaps[Math.floor(gaps.length * .95)], max: gaps.at(-1), cycles, errors });
      await writeFile(output + '/metrics.json', JSON.stringify(results, null, 2));
    } finally {
      await context.close();
    }
  }
} finally {
  await browser.close();
}
