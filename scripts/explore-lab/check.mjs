import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { chromium, devices } from '@playwright/test';

const base = 'http://127.0.0.1:3193';
const output = '.cache/8d2c-evidence';
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const results = [];
try {
  for (const direction of ['horizon', 'archive', 'expedition']) {
    for (const mobile of [false, true]) {
      const name = direction + (mobile ? '-mobile' : '-desktop');
      const viewport = mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 };
      const context = await browser.newContext({
        ...(mobile ? devices['Pixel 7'] : {}), viewport,
        recordVideo: { dir: output, size: viewport },
      });
      try {
        await context.addInitScript(() => {
          window.labPerf = { lcp: 0, long: [] };
          window.photoTransition = false;
          addEventListener('pagereveal', event => {
            event.viewTransition?.ready.then(() => {
              window.photoTransition = document.getAnimations().some(animation =>
                animation.effect?.pseudoElement?.includes('field-photo'));
            }, () => {});
          });
          new PerformanceObserver(list => {
            window.labPerf.lcp = list.getEntries().at(-1)?.startTime ?? 0;
          }).observe({ type: 'largest-contentful-paint', buffered: true });
          new PerformanceObserver(list => {
            window.labPerf.long.push(...list.getEntries().map(item => item.duration));
          }).observe({ type: 'longtask', buffered: true });
        });
        const page = await context.newPage();
        const errors = [];
        page.on('pageerror', error => errors.push(error.message));
        page.on('response', response => { if (response.status() >= 400) errors.push(response.url()); });
        assert.equal((await page.goto(base + '/' + direction)).status(), 200);
        await page.locator('.ready').waitFor();
        await page.evaluate(() => document.fonts.ready.then(() => undefined));
        await page.locator('.plate:visible img').evaluateAll(images => Promise.all(images.map(image => image.decode())));
        await page.waitForFunction(() => window.labPerf.lcp > 0);
        const performance = await page.evaluate(() => ({
          ...window.labPerf,
          imageBytes: performance.getEntriesByType('resource').filter(item => item.name.includes('/photo/'))
            .reduce((sum, item) => sum + item.encodedBodySize, 0),
          overflow: document.documentElement.scrollWidth - innerWidth,
        }));
        assert.equal(performance.overflow, 0);
        await page.screenshot({ path: output + '/' + name + '.png', fullPage: true });
        const next = page.getByRole('button', { name: 'Next landscape' });
        if (mobile) await next.tap();
        else { await next.focus(); await page.keyboard.press('ArrowRight'); }
        await page.waitForTimeout(650);
        await page.getByRole('button', { name: 'Previous landscape' }).click();
        await page.getByLabel('Order').selectOption('za');
        await page.getByLabel('Region').selectOption('Kerala');
        await page.waitForFunction(() => document.querySelector('[role=status]').textContent.includes('Alleppey'));
        await page.getByRole('searchbox').fill('no-place');
        await page.getByText('No matching landscapes').waitFor();
        await page.getByRole('searchbox').fill('Alleppey');
        await page.waitForURL(url => url.searchParams.get('q') === 'Alleppey');
        const from = page.url();
        const link = page.locator('#plate-alleppey .open');
        await link.scrollIntoViewIfNeeded();
        const y = await page.evaluate(() => scrollY);
        const start = Date.now();
        await link.click();
        await page.getByRole('heading', { name: 'Alleppey', exact: true }).waitFor();
        const handoff = Date.now() - start;
        await page.waitForTimeout(600);
        const photoTransition = await page.evaluate(() => window.photoTransition);
        await page.goBack();
        await page.locator('#plate-alleppey').waitFor();
        await page.waitForFunction(top => Math.abs(scrollY - top) <= 2, y);
        assert.equal(page.url(), from);
        assert.equal(await page.getByRole('searchbox').inputValue(), 'Alleppey');
        await page.waitForFunction(() => !document.getAnimations().some(animation =>
          animation.effect?.pseudoElement?.startsWith('::view-transition')));
        await page.emulateMedia({ reducedMotion: 'reduce' });
        assert.equal(await page.locator('#plate-alleppey figure').evaluate(element => getComputedStyle(element).animationName), 'none');
        assert.deepEqual(errors, []);
        const video = page.video();
        await page.close();
        await video.saveAs(output + '/' + name + '.webm');
        results.push({ name, ...performance, handoff, photoTransition, restoredScroll: y, errors });
        await writeFile(output + '/results.json', JSON.stringify(results, null, 2));
        console.log(name, 'passed');
      } finally {
        await context.close();
      }
    }
  }
  const response = await fetch(base + '/horizon/field/jaipur');
  assert.equal(response.status, 404);
  const page = await browser.newPage();
  await page.goto(base);
  await page.screenshot({ path: output + '/comparison.png', fullPage: true });
} finally {
  await browser.close();
}
