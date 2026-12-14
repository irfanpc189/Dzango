import { devices, expect, test, type Page } from '@playwright/test';

const HEADER_CLEARANCE = 16;
const SCROLL_MARGIN = 24;

async function startScrollSampling(page: Page) {
  await page.evaluate(() => {
    const state = window as unknown as { __samples?: number[]; __sampling?: boolean };
    state.__samples = [];
    state.__sampling = true;
    const tick = () => {
      state.__samples!.push(Math.round(window.scrollY));
      if (state.__sampling) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

async function stopScrollSampling(page: Page) {
  return page.evaluate(() => {
    const state = window as unknown as { __samples?: number[]; __sampling?: boolean };
    state.__sampling = false;
    const samples = state.__samples ?? [];
    return {
      samples,
      distinct: Array.from(new Set(samples)).length,
      first: samples[0] ?? 0,
      last: samples[samples.length - 1] ?? 0,
    };
  });
}

async function targetTop(page: Page, id: string) {
  return page.evaluate(anchor => {
    const target = document.getElementById(anchor);
    if (!target) return Number.NaN;
    return Math.round(target.getBoundingClientRect().top);
  }, id);
}

async function navBottom(page: Page) {
  return page.evaluate(() => {
    const nav = document.querySelector('nav.nav');
    if (!nav) return 0;
    const style = getComputedStyle(nav);
    if (style.position !== 'fixed' && style.position !== 'sticky') return 0;
    return Math.round(nav.getBoundingClientRect().bottom);
  });
}

test.describe('global smooth anchor navigation', () => {
  test('desktop anchor scroll animates to a framed target and keeps the URL fragment', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('data-motion', 'on');
    await expect.poll(() => page.evaluate(() => Boolean(window.__lenis))).toBe(true);

    await startScrollSampling(page);
    await page.getByRole('link', { name: 'Field dispatches' }).click();
    await expect(page).toHaveURL(/#explore$/);
    await expect.poll(async () => Math.abs(await targetTop(page, 'explore') - SCROLL_MARGIN), {
      timeout: 5000,
    }).toBeLessThanOrEqual(3);

    const motion = await stopScrollSampling(page);
    expect(motion.distinct).toBeGreaterThan(4);
    expect(motion.last).toBeGreaterThan(motion.first);
    const top = await targetTop(page, 'explore');
    expect(top).toBeGreaterThanOrEqual(SCROLL_MARGIN - 3);
    expect(top).toBeLessThan(SCROLL_MARGIN + 80);
    const header = await navBottom(page);
    expect(header).toBeLessThanOrEqual(top + 1);
    expect(errors).toEqual([]);
  });

  test('desktop pointer input interrupts an in-flight anchor scroll', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await expect.poll(() => page.evaluate(() => Boolean(window.__lenis))).toBe(true);

    await page.getByRole('link', { name: 'Regional atlas' }).click();
    await expect(page).toHaveURL(/#atlas-heading$/);
    await page.waitForTimeout(140);
    const interrupting = await page.evaluate(() => Math.round(window.scrollY));
    expect(interrupting).toBeGreaterThan(24);

    await page.mouse.move(720, 420);
    await page.mouse.down();
    // Cancel with pointerdown without activating a link that scrolls under the pointer.
    await page.mouse.move(0, 0);
    await page.mouse.up();
    await expect(page).toHaveURL(/\/#atlas-heading$/);
    await page.waitForTimeout(90);
    const settled = await page.evaluate(() => Math.round(window.scrollY));
    await page.waitForTimeout(600);
    const later = await page.evaluate(() => Math.round(window.scrollY));
    expect(Math.abs(later - settled)).toBeLessThanOrEqual(2);

    const atlasTop = await page.evaluate(() => Math.round(document.getElementById('atlas-heading')!.getBoundingClientRect().top));
    // Cancelled navigation must not have reached the destination framing.
    expect(atlasTop).toBeGreaterThan(120);
  });

  test('desktop keyboard activation focuses the target and history restores instantly', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Five Treasures' }).press('Enter');
    await expect(page).toHaveURL(/#treasures-heading$/);
    await expect(page.locator('#treasures-heading')).toBeFocused();
    await expect.poll(async () => Math.abs(await targetTop(page, 'treasures-heading') - SCROLL_MARGIN)).toBeLessThanOrEqual(3);

    await startScrollSampling(page);
    await page.goBack();
    await expect(page).toHaveURL(/\/$/);
    const back = await stopScrollSampling(page);
    expect(back.distinct).toBeLessThanOrEqual(3);
    expect(back.last).toBeLessThan(80);

    await page.goForward();
    await expect(page).toHaveURL(/#treasures-heading$/);
    await expect.poll(async () => Math.abs(await targetTop(page, 'treasures-heading') - SCROLL_MARGIN)).toBeLessThanOrEqual(3);
  });

  test('reduced motion keeps anchors instant and disables the smooth engine', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('data-motion', 'off');
    await expect.poll(() => page.evaluate(() => Boolean(window.__lenis))).toBe(false);

    await startScrollSampling(page);
    await page.getByRole('link', { name: 'Field dispatches' }).click();
    await expect(page).toHaveURL(/#explore$/);
    await page.waitForTimeout(120);
    const instant = await stopScrollSampling(page);
    expect(instant.distinct).toBeLessThanOrEqual(3);
    expect(Math.abs((await targetTop(page, 'explore')) - SCROLL_MARGIN)).toBeLessThanOrEqual(3);
  });

  test('initial hash arrival frames the target without a stuck offset', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/#atlas-heading');
    await expect.poll(async () => Math.abs(await targetTop(page, 'atlas-heading') - SCROLL_MARGIN), {
      timeout: 5000,
    }).toBeLessThanOrEqual(3);
    await expect(page).toHaveURL(/#atlas-heading$/);
  });

  test('mobile tap scrolls smoothly and touch input interrupts it', async ({ playwright, baseURL }) => {
    const browser = await playwright.chromium.launch();
    try {
      const context = await browser.newContext({ ...devices['Pixel 7'], viewport: { width: 390, height: 844 }, baseURL });
      const page = await context.newPage();
      await page.goto('/');
      await expect(page.locator('html')).toHaveAttribute('data-motion', 'on');
      expect(await page.evaluate(() => Boolean(window.__lenis))).toBe(false);

      await startScrollSampling(page);
      await page.getByRole('link', { name: 'Field dispatches' }).tap();
      await expect(page).toHaveURL(/#explore$/);
      await expect.poll(async () => Math.abs(await targetTop(page, 'explore') - SCROLL_MARGIN), {
        timeout: 5000,
      }).toBeLessThanOrEqual(3);
      const motion = await stopScrollSampling(page);
      expect(motion.distinct).toBeGreaterThan(4);
      expect(motion.last).toBeGreaterThan(motion.first);

      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(250);
      await page.getByRole('link', { name: 'Regional atlas' }).tap();
      await expect(page).toHaveURL(/#atlas-heading$/);
      await page.waitForTimeout(140);
      const before = await page.evaluate(() => Math.round(window.scrollY));
      await page.evaluate(() => window.dispatchEvent(new Event('touchstart')));
      await page.waitForTimeout(120);
      const after = await page.evaluate(() => Math.round(window.scrollY));
      await page.waitForTimeout(600);
      const later = await page.evaluate(() => Math.round(window.scrollY));
      expect(Math.abs(later - after)).toBeLessThanOrEqual(2);
      const reached = await targetTop(page, 'atlas-heading');
      expect(reached).toBeGreaterThan(SCROLL_MARGIN + 60);
      expect(before).toBeGreaterThan(0);
    } finally {
      await browser.close();
    }
  });

  test('living atlas and five treasures keep their own anchor behaviour', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/living-atlas');
    await page.getByRole('link', { name: 'Find a place' }).click();
    await expect(page).toHaveURL(/#field-index$/);
    await expect.poll(async () => {
      const top = await targetTop(page, 'field-index');
      return top >= -2 && top <= 40;
    }).toBe(true);
    await expect(page.locator('#field-index')).toBeFocused();

    await page.goto('/');
    const tabs = page.getByRole('group', { name: 'Five treasures chapter index' }).getByRole('button');
    const initial = await tabs.first().getAttribute('aria-pressed');
    await tabs.nth(1).click();
    await expect(tabs.nth(1)).toHaveAttribute('aria-pressed', 'true');
    expect(initial).toBe('true');
    await expect(page.locator('#treasure-panel')).toBeVisible();
  });

  test('destination chapter anchors and cross-page returns use the same framing', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/destinations/ladakh');
    await expect.poll(() => page.evaluate(() => Boolean(window.__lenis))).toBe(true);

    await page.getByRole('link', { name: 'Photographic plates' }).click();
    await expect(page).toHaveURL(/#ladakh-plates$/);
    await expect.poll(async () => Math.abs(await targetTop(page, 'ladakh-plates') - SCROLL_MARGIN)).toBeLessThanOrEqual(3);
    const header = await navBottom(page);
    expect(header).toBeLessThanOrEqual((await targetTop(page, 'ladakh-plates')) + 1);

    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.getByRole('link', { name: 'Return to the atlas' }).click();
    await expect(page).toHaveURL(/\/#top$/);
    await expect.poll(() => page.evaluate(() => Math.round(window.scrollY))).toBeLessThan(6);
  });
});
