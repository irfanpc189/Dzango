import { expect, test } from '@playwright/test';

test('hero depth reverts on resize and route changes without replacing Lenis', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const depth = page.locator('.hero-depth-layer');
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'on');
  await expect.poll(() => page.evaluate(() => Boolean(window.__lenis))).toBe(true);
  const engine = await page.evaluateHandle(() => window.__lenis);

  await page.mouse.wheel(0, 350);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(250);
  await expect.poll(() => page.evaluate(() => window.__lenis?.isScrolling)).toBe(false);
  await expect(depth).toHaveAttribute('style', /translate\([^)]+%/);
  await page.setViewportSize({ width: 390, height: 844 });
  await expect.poll(() => depth.evaluate(element => element.style.transform)).toBe('');
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(depth).toHaveAttribute('style', /translate\([^)]+%/);

  const dispatch = page.locator('a[href="/destinations/ladakh"]').first();
  for (let index = 0; index < 3; index++) {
    const oldDepth = await depth.elementHandle();
    await dispatch.click();
    await expect(page).toHaveURL(/\/destinations\/ladakh$/);
    await expect.poll(() => oldDepth?.evaluate(element => (element as HTMLElement).style.transform)).toBe('');
    await expect(await engine.evaluate(initial => initial === window.__lenis)).toBe(true);
    await page.goBack();
    await expect(page).toHaveURL(/\/$/);
    await expect(dispatch).toBeInViewport();
    await expect(await engine.evaluate(initial => initial === window.__lenis)).toBe(true);
    await oldDepth?.dispose();
  }
});

test('live reduced motion interrupts a chapter reveal and respects the session override', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const frame = page.locator('.idea-image-wrapper');
  const root = page.locator('html');
  await expect(root).toHaveAttribute('data-motion', 'on');
  await page.locator('.idea-headline').scrollIntoViewIfNeeded();
  await expect.poll(() => frame.evaluate(element => element.style.clipPath)).toContain('inset(');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(root).toHaveAttribute('data-motion', 'off');
  await expect.poll(() => frame.evaluate(element => element.style.clipPath)).toBe('');
  await expect.poll(() => page.evaluate(() => Boolean(window.__lenis))).toBe(false);
  await expect(page.getByRole('heading', { name: 'Not a checklist.' })).toBeVisible();
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(root).toHaveAttribute('data-motion', 'on');
  await expect.poll(() => page.evaluate(() => Boolean(window.__lenis))).toBe(true);
  await expect.poll(() => frame.evaluate(element => element.style.clipPath)).toBe('');

  await page.evaluate(() => history.pushState(null, '', '/?motion=off'));
  await expect(root).toHaveAttribute('data-motion', 'off');
  await page.evaluate(() => history.replaceState(null, '', '/'));
  await expect(root).toHaveAttribute('data-motion', 'off');
  await page.evaluate(() => history.replaceState(null, '', '/?motion=on'));
  await expect(root).toHaveAttribute('data-motion', 'on');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(root).toHaveAttribute('data-motion', 'off');
});

test('lightbox retains control focus between photos and clears locks after navigation', async ({ page }) => {
  await page.goto('/');
  await page.locator('a[href="/destinations/ladakh"]').first().click();
  await expect(page).toHaveURL(/\/destinations\/ladakh$/);
  const opener = page.locator('.gallery-trigger').first();
  await opener.click();
  const next = page.getByRole('button', { name: 'Next image' });
  await next.click();
  await expect(next).toBeFocused();
  await expect.poll(() => page.evaluate(() => window.__lenis?.isStopped)).toBe(true);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect.poll(() => page.evaluate(() => Boolean(window.__lenis))).toBe(false);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect.poll(() => page.evaluate(() => window.__lenis?.isStopped)).toBe(true);
  await page.keyboard.press('Escape');
  await expect(opener).toBeFocused();
  await expect.poll(() => page.evaluate(() => window.__lenis?.isStopped)).toBe(false);

  await opener.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect.poll(() => page.evaluate(() => ({
    overflow: document.body.style.overflow,
    inert: document.querySelector('main')?.inert,
    stopped: window.__lenis?.isStopped,
  }))).toEqual({ overflow: '', inert: false, stopped: false });
});

test('homepage chapter, image and anchors work with scripting disabled', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL, viewport: { width: 390, height: 844 } });
  try {
    const page = await context.newPage();
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('.hero-image img').first()).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Not a checklist.' })).toBeVisible();
    await page.getByRole('link', { name: 'Field dispatches' }).click();
    await expect(page).toHaveURL(/#explore$/);
    await expect(page.locator('#explore .section-top')).toBeInViewport();
  } finally {
    await context.close();
  }
});
