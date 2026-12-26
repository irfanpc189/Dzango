import { devices, expect, test } from '@playwright/test';

test('treasure plate turns follow keyboard direction and retain only the selected photograph', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'on');
  const panel = page.getByRole('region', { name: / treasure$/ });
  const frame = panel.locator('.treasure-preview-frame');
  const selector = page.getByRole('group', { name: 'Five treasures selector' });
  const places = selector.getByRole('button', { name: /Places/i });
  const culture = selector.getByRole('button', { name: /Culture/i });
  const stories = selector.getByRole('button', { name: /Stories/i });
  await places.focus();
  const box = await frame.boundingBox();

  await places.press('ArrowRight');
  await expect(culture).toBeFocused();
  await expect(culture).toHaveAttribute('aria-pressed', 'true');
  await expect(panel).toHaveAttribute('data-direction', 'forward');
  await expect(panel).toHaveAccessibleName('Culture treasure');
  await expect(panel).toHaveAttribute('data-phase', 'still');
  await expect(frame.locator('img:not(noscript img)')).toHaveCount(1);

  await culture.press('ArrowLeft');
  await places.press('ArrowLeft');
  await expect(stories).toBeFocused();
  await expect(panel).toHaveAttribute('data-direction', 'backward');
  await expect(panel).toHaveAccessibleName('Stories treasure');
  await expect(panel.getByRole('link', { name: /Enter Stories archive/ })).toHaveAttribute('href', '/explore?treasure=stories');
  await expect(panel).toHaveAttribute('data-phase', 'still');
  await expect(frame.locator('img:not(noscript img)')).toHaveCount(1);
  const after = await frame.boundingBox();
  expect(after?.width).toBe(box?.width);
  expect(after?.height).toBe(box?.height);
});

test('switching to reduced motion during a delayed plate request settles the latest selection', async ({ page }) => {
  let releaseImage!: () => void;
  const delay = new Promise<void>(resolve => { releaseImage = resolve; });
  await page.route('**/_next/image?**', async route => {
    if (decodeURIComponent(route.request().url()).includes('thikse-monastery')) await delay;
    await route.continue();
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'on');
  const panel = page.getByRole('region', { name: / treasure$/ });
  const selector = page.getByRole('group', { name: 'Five treasures selector' });
  try {
    await selector.getByRole('button', { name: /Culture/i }).click();
    await expect(panel).toHaveAttribute('data-phase', 'waiting');
    await expect(panel.locator('[data-current="false"]')).toHaveCount(1);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(panel).toHaveAttribute('data-phase', 'still');
    await selector.getByRole('button', { name: /Food/i }).click();
    await expect(panel).toHaveAccessibleName('Food treasure');
  } finally {
    releaseImage();
  }
  await expect(panel.locator('[data-current="false"]')).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'on');
  await expect(panel).toHaveAttribute('data-phase', 'still');
});

test('monograph and dispatch depth follow scroll and release when motion is turned off', async ({ page }) => {
  await page.goto('/#explore');
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'on');
  const scene = page.locator('.place-card-lead .place-image');
  const depth = scene.locator('.dispatch-depth-layer');
  await scene.evaluate(element => element.scrollIntoView({ block: 'end', behavior: 'instant' }));
  await expect.poll(() => depth.evaluate(element => element.style.transform)).toContain('scale');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect.poll(() => depth.evaluate(element => element.style.transform)).toBe('');
  await expect.poll(() => page.locator('.idea-depth-layer').evaluate(element => element.style.transform)).toBe('');
  await expect(page.getByRole('link', { name: /Ladakh/ }).first()).toBeVisible();
});

test('the five archive chapters are readable and linked without JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  try {
    const page = await context.newPage();
    await page.goto('/#treasures-heading');
    const archive = page.getByRole('navigation', { name: 'Treasure archives' });
    await expect(archive.locator('summary')).toHaveCount(5);
    await archive.getByText('Food', { exact: true }).click();
    await expect(archive.locator('p').filter({ hasText: /brings rice, pappadam/i })).toBeVisible();
    await expect(archive.getByRole('link', { name: /Photograph/ }).filter({ visible: true })).toHaveAttribute('href', /\.jpg$/);
    await expect(archive.getByRole('link', { name: /Enter Food archive/ })).toHaveAttribute('href', '/explore?treasure=food');
  } finally {
    await context.close();
  }
});

test('handheld hero requests the approved high-density candidate without an oversized duplicate', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ ...devices['Pixel 7'], viewport: { width: 390, height: 844 }, baseURL });
  try {
    const page = await context.newPage();
    const widths = new Set<number>();
    page.on('request', request => {
      const url = new URL(request.url());
      if (url.searchParams.get('url')?.endsWith('/pangong-tso-ladakh.jpg')) widths.add(Number(url.searchParams.get('w')));
    });
    await page.goto('/');
    const hero = page.locator('.hero-image img');
    await expect.poll(() => hero.evaluate((image: HTMLImageElement) => new URL(image.currentSrc).searchParams.get('w'))).toBe('1920');
    await hero.evaluate((image: HTMLImageElement) => image.decode());
    expect(widths.has(1920)).toBe(true);
    expect(Array.from(widths).filter(width => width > 1920)).toEqual([]);
  } finally {
    await context.close();
  }
});
