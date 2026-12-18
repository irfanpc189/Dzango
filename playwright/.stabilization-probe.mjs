import { mkdir, writeFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';

const output = process.env.DZONGA_EVIDENCE_DIR ?? '.cache/stabilization-browser';
await mkdir(output, { recursive: true });
const browser = await chromium.launch(process.env.DZONGA_CHROME_PATH
  ? { executablePath: process.env.DZONGA_CHROME_PATH }
  : { channel: 'chrome' });
try {
  for (const mobile of [false, true]) {
    const viewport = mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 };
    const context = await browser.newContext({ viewport, ...(process.env.DZONGA_RECORD === '1'
      ? { recordVideo: { dir: output, size: viewport } } : {}) });
    try {
      const page = await context.newPage();
      for (const [name, route] of [['home', '/?heroDebug=1'], ['lab-a', '/hero-lab']]) {
        const label = name + (mobile ? '-390' : '-1440');
        const response = await page.goto(new URL(route, process.env.DZONGA_BASE_URL).href);
        if (!response?.ok()) throw new Error('Preview returned ' + response?.status());
        await page.locator('html[data-motion="on"]').waitFor({ state: 'attached' });
        await page.evaluate(() => document.fonts.ready.then(() => undefined));
        await page.screenshot({ path: output + '/' + label + '.png' });
        await page.mouse.move(viewport.width / 2, viewport.height / 2);
        await page.evaluate(() => {
          const frames = [];
          const layers = [...document.querySelectorAll('.hero-depth-layer, .hero-entry-layer, .hero-handheld-track, .hero-image img, .lab-photo')];
          const start = performance.now();
          const sample = time => {
            const trigger = window.__dzongaHeroDebug?.trigger;
            frames.push({ time, y: scrollY, animated: window.__lenis?.animatedScroll,
              target: window.__lenis?.targetScroll, trigger: trigger?.progress, active: trigger?.isActive,
              progress: trigger?.animation?.progress(), transforms: layers.map(layer => getComputedStyle(layer).transform) });
            if (time - start < 4000) requestAnimationFrame(sample);
          };
          window.__stabilizationFrames = frames;
          requestAnimationFrame(sample);
        });
        for (const delta of [2200, -1800, 160, -160, -180, 90, -360]) {
          await page.mouse.wheel(0, delta);
          await page.waitForTimeout(delta === 2200 ? 800 : 180);
        }
        await page.waitForTimeout(2400);
        const frames = await page.evaluate(() => window.__stabilizationFrames);
        await writeFile(output + '/' + label + '.json', JSON.stringify(frames));
      }
      if (page.video()) {
        const video = page.video();
        await page.close();
        await video.saveAs(output + (mobile ? '/hero-390.webm' : '/hero-1440.webm'));
      }
      const navigation = await context.newPage();
      await navigation.addInitScript(() => {
        window.__longTasks = [];
        new PerformanceObserver(entries => {
          window.__longTasks.push(...entries.getEntries().map(entry => entry.duration));
        }).observe({ type: 'longtask', buffered: true });
      });
      await navigation.goto(new URL('/explore', process.env.DZONGA_BASE_URL).href);
      const cdp = await context.newCDPSession(navigation);
      await cdp.send('Performance.enable');
      const memory = async () => {
        await cdp.send('HeapProfiler.collectGarbage');
        const { metrics } = await cdp.send('Performance.getMetrics');
        return Object.fromEntries(metrics.filter(({ name }) => ['JSHeapUsedSize', 'Nodes', 'JSEventListeners'].includes(name))
          .map(({ name, value }) => [name, value]));
      };
      const cycles = [];
      for (let index = 0; index < 6; index++) {
        const enter = navigation.getByRole('link', { name: 'Read the Ladakh chapter' });
        await enter.waitFor();
        const start = performance.now();
        await enter.click();
        await navigation.waitForURL('**/destinations/ladakh');
        await navigation.getByRole('heading', { level: 1 }).waitFor();
        const latency = performance.now() - start;
        await navigation.goBack();
        await enter.waitFor();
        cycles.push({ latency, ...await memory() });
      }
      const longTasks = await navigation.evaluate(() => window.__longTasks);
      await writeFile(output + (mobile ? '/navigation-390.json' : '/navigation-1440.json'),
        JSON.stringify({ cycles, longTasks }, null, 2));
    } finally {
      await context.close();
    }
  }
} finally {
  await browser.close();
}
