import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { chromium, devices } from '@playwright/test';

const base = process.env.DZONGA_BASE_URL ?? 'http://127.0.0.1:3199';
const output = '.cache/states-reset-evidence';
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
try {
  for (const name of ['desktop', 'mobile']) {
    const mobile = name === 'mobile';
    const viewport = mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 };
    const context = await browser.newContext({
      ...(mobile ? devices['Pixel 7'] : {}), viewport, recordVideo: { dir: output, size: viewport },
    });
    try {
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      assert.equal((await page.goto(base + '/states')).status(), 200);
      await page.locator('.region-names li').last().waitFor({ state: 'attached' });
      assert.equal(await page.locator('.region-names li').count(), 36);
      await page.evaluate(() => document.fonts.ready.then(() => undefined));
      await page.locator('.culture-plane img').evaluateAll(images => Promise.all(images.map(image => image.decode())));
      await page.screenshot({ path: output + '/' + name + '-opening.png' });
      await page.locator('html[data-motion="on"]').waitFor({ state: 'attached' });
      const transform = y => page.evaluate(async y => {
        if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true, force: true });
        else scrollTo({ top: y, behavior: 'instant' });
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        return getComputedStyle(document.querySelector('.culture-plane-0 .culture-image')).transform;
      }, y);
      const start = await transform(0);
      assert.notEqual(await transform(440), start);
      assert.equal(await transform(0), start);
      await page.getByRole('link', { name: 'Find a region' }).click();
      await page.locator('#region-reader:focus').waitFor({ state: 'attached' });
      await page.getByLabel('Region type').selectOption('state');
      assert.equal(await page.locator('.region-names li').count(), 28);
      await page.getByLabel('Region type').selectOption('union-territory');
      assert.equal(await page.locator('.region-names li').count(), 8);
      await page.getByLabel('Region type').selectOption('all');
      const search = page.getByRole('searchbox', { name: 'Region name' });
      await search.fill('no match');
      await page.getByText('0 regions').waitFor();
      await page.getByRole('button', { name: 'Clear search and filters' }).click();
      await search.fill('Kerala');
      const option = page.getByRole('button', { name: 'Kerala', exact: true });
      if (mobile) await option.tap();
      else { await option.focus(); await page.keyboard.press('Enter'); }
      await page.locator('#region-preview img').evaluate(image => image.decode());
      await page.locator('#region-preview').scrollIntoViewIfNeeded();
      await page.screenshot({ path: output + '/' + name + '-reader.png' });
      await page.getByRole('link', { name: 'Read Kerala' }).click();
      await page.getByRole('heading', { level: 1, name: 'Kerala' }).waitFor();
      await page.locator('.state-hero-image img').evaluate(image => image.decode());
      await page.screenshot({ path: output + '/' + name + '-kerala.png' });
      await page.goBack();
      await page.getByRole('heading', { level: 1, name: 'A Continent of Cultures' }).waitFor();
      await search.fill('Assam');
      await page.getByRole('link', { name: 'Read Assam' }).click();
      await page.getByRole('heading', { level: 1, name: 'Assam' }).waitFor();
      await page.getByText('There are no published destinations for Assam yet.').waitFor();
      assert.equal(await page.locator('.state-hero-image').count(), 0);
      await page.screenshot({ path: output + '/' + name + '-assam.png' });
      await page.goto(base + '/states');
      await page.emulateMedia({ reducedMotion: 'reduce' });
      assert.equal(await page.locator('.culture-image').first().evaluate(element => getComputedStyle(element).animationName), 'none');
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), 0);
      assert.deepEqual(errors, []);
      const video = page.video();
      await page.close();
      await video.saveAs(output + '/' + name + '.webm');
      console.log(name, 'passed');
    } finally {
      await context.close();
    }
  }
} finally {
  await browser.close();
}
