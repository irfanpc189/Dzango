import { devices, expect, test } from '@playwright/test';

test('the projected photograph scale stays continuous at the top boundary', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'on');
  const depth = page.locator('.hero-depth-layer');
  await expect.poll(() => depth.evaluate(element => getComputedStyle(element).transform)).not.toBe('none');
  const projectedScale = async (position: number) => {
    await page.evaluate(y => window.scrollTo({ top: y, behavior: 'instant' }), position);
    return depth.evaluate(async element => {
      await new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
      const matrix = new DOMMatrixReadOnly(getComputedStyle(element).transform);
      return matrix.m11 / matrix.m44;
    });
  };
  await projectedScale(300);
  expect(Math.abs(await projectedScale(1) - await projectedScale(0))).toBeLessThan(.002);
});

test('homepage camera and headline share a reversible score that releases on resize and motion opt-out', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'on');
  const photo = page.locator('.hero-depth-layer');
  const line = page.locator('[data-hero-line]').last();
  const pose = () => line.evaluate(element => getComputedStyle(element).transform);
  const rest = await pose();

  await page.evaluate(() => window.scrollTo(0, 340));
  await expect.poll(pose).not.toBe(rest);
  await expect(photo).toHaveAttribute('style', /translate\([^)]+%/);
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect.poll(pose).toBe(rest);
  await page.evaluate(() => window.scrollTo(0, 520));
  await expect.poll(pose).not.toBe(rest);

  await page.setViewportSize({ width: 390, height: 844 });
  await expect.poll(() => photo.evaluate(element => element.style.transform)).toBe('');
  await expect(page.locator('.hero-handheld-track')).toHaveAttribute('style', /scale/);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'off');
  await expect.poll(() => line.evaluate(element => element.style.transform)).toBe('');
  await expect.poll(() => page.locator('.hero-handheld-track').evaluate(element => element.style.transform)).toBe('');
});

test('homepage chapter links and menu retain native history, focus and scroll locks', async ({ page }) => {
  await page.goto('/');
  const open = page.getByRole('button', { name: 'Open menu' });
  await open.press('Enter');
  const menu = page.getByRole('dialog', { name: 'Site navigation' });
  await expect(menu).toHaveClass(/menu-overlay-home/);
  await expect(menu.getByRole('button', { name: /Close/ })).toBeFocused();
  const locked = () => page.evaluate(() => document.body.style.overflow);
  await expect.poll(locked).toBe('hidden');
  await page.keyboard.press('Escape');
  await expect(open).toBeFocused();
  await expect.poll(locked).toBe('');

  await page.getByRole('link', { name: 'Field dispatches' }).press('Enter');
  await expect(page).toHaveURL(/#explore$/);
  await expect(page.locator('#explore')).toBeFocused();
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);

  await open.press('Enter');
  await menu.getByRole('link', { name: 'Explore', exact: true }).click();
  await expect(page).toHaveURL(/\/explore$/);
  await expect(menu).toHaveCount(0);
  await expect.poll(locked).toBe('');
  await page.goBack();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Five treasures.');
  await expect.poll(locked).toBe('');
});

test('mobile gets one full-density arrival photo and native scrolling without WebGL', async ({ baseURL, playwright }) => {
  const browser = await playwright.chromium.launch({ args: ['--disable-webgl'] });
  try {
    const context = await browser.newContext({ ...devices['Pixel 7'], viewport: { width: 390, height: 844 }, baseURL });
    const page = await context.newPage();
    const heroRequests = new Set<string>();
    page.on('request', request => {
      const url = new URL(request.url());
      if (url.searchParams.get('url')?.endsWith('/pangong-tso-ladakh.jpg')) heroRequests.add(url.href);
    });
    await page.goto('/');
    const hero = page.locator('.hero-image img');
    await hero.evaluate((image: HTMLImageElement) => image.decode());
    const heroSource = new URL(await hero.evaluate((image: HTMLImageElement) => image.currentSrc));
    expect(heroSource.searchParams.get('w')).toBe('1920');
    const treasure = page.locator('.treasures-stage img').first();
    const treasureVariants = await treasure.evaluate((image: HTMLImageElement) =>
      image.srcset.split(',').map(candidate => new URL(candidate.trim().split(' ')[0], location.href).href),
    );
    // The protected Places chapter independently uses Pangong Tso at its own image size.
    const arrivalRequests = Array.from(heroRequests).filter(url => !treasureVariants.includes(url));
    expect(arrivalRequests).toEqual([heroSource.href]);
    await expect(page.locator('canvas')).toHaveCount(0);
    await expect.poll(() => page.evaluate(() => Boolean(window.__lenis))).toBe(false);
    await page.getByRole('link', { name: 'Regional atlas' }).tap();
    await expect(page).toHaveURL(/#atlas-heading$/);
    await expect(page.locator('#atlas-heading')).toBeInViewport();
  } finally {
    await browser.close();
  }
});
