import { devices, expect, test, type Page } from '@playwright/test';

async function observeReturns(page: Page) {
  await page.addInitScript(() => {
    document.addEventListener('animationstart', event => {
      if (event.animationName === 'return-chapter-edge' && event.target instanceof Element &&
        event.target.matches('.hero[data-home-return] .hero-image')) {
        const root = document.documentElement;
        root.dataset.homeReturnCount = String(Number(root.dataset.homeReturnCount ?? 0) + 1);
        root.dataset.homeReturnPhoto = event.animationName;
      }
    });
  });
}

const sources = [
  ['/explore', 'nav.nav .wordmark'],
  ['/states', 'nav.nav .wordmark'],
  ['/states/kerala', 'nav.nav .wordmark'],
  ['/destinations/ladakh', 'main .dest-breadcrumb a[href="/"]'],
  ['/living-atlas', 'footer .footer-links a[href="/"]'],
  ['/credits', '#site-menu-overlay a[href="/"]'],
] as const;

const viewports = [
  [1920, 1080], [1440, 900], [1280, 800], [1024, 768], [768, 1024],
  [430, 932], [390, 844], [360, 800], [320, 640],
];

async function settledHeroGeometry(page: Page) {
  return page.evaluate(async () => {
    await document.fonts.ready;
    const selectors = ['.hero', '.hero-inner', '.hero h1', '.arrival-index', '.hero-intro',
      '.hero-meta-bar', '.hero-credit', '.hero-coords'];
    return {
      scrollX,
      scrollY,
      viewport: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
      bodyWidth: document.body.scrollWidth,
      boxes: selectors.map(selector => {
        const element = document.querySelector(selector)!;
        const { x, y, width, height } = element.getBoundingClientRect();
        const { display, transform, opacity } = getComputedStyle(element);
        return { selector, x, y, width, height, display, transform, opacity };
      }),
      overlayZ: getComputedStyle(document.querySelector('.hero')!, '::after').zIndex,
    };
  });
}

for (const [width, height] of viewports) {
  test(`Credits → Home retains direct-load geometry after Living Atlas at ${width}×${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    if (width === 320) await page.emulateMedia({ reducedMotion: 'reduce' });
    await observeReturns(page);
    await page.addInitScript(() => sessionStorage.setItem('dzonga:shoreline-intro', 'seen'));
    await page.goto('/');
    const root = page.locator('html');
    const hero = page.locator('.editorial-home .hero');
    await expect(root).toHaveAttribute('data-motion', width === 320 ? 'off' : 'on');
    const direct = await settledHeroGeometry(page);
    expect(direct.scrollX).toBe(0);
    expect(direct.scrollWidth).toBe(direct.viewport);
    expect(direct.bodyWidth).toBe(direct.viewport);
    for (const box of direct.boxes) {
      expect(box.x, box.selector).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width, box.selector).toBeLessThanOrEqual(direct.viewport);
    }

    await page.locator('.atlas-preview a[href="/living-atlas"]').click();
    await expect(page).toHaveURL('/living-atlas');
    await expect(page.locator('.atlas-arrival-frame')).toBeVisible();
    await page.locator('footer a[href="/credits"]').click();
    await expect(page).toHaveURL('/credits');
    const logo = page.locator('nav.nav .wordmark');
    await logo.click();
    await expect(page).toHaveURL('/');
    if (width !== 320) await expect(root).toHaveAttribute('data-home-return-count', '1');
    else await expect(root).not.toHaveAttribute('data-home-return-count');
    await expect(hero).not.toHaveAttribute('data-home-return');
    await expect(hero).not.toHaveAttribute('data-atlas-stage');
    await expect.poll(() => settledHeroGeometry(page)).toEqual(direct);

    await page.goBack();
    await expect(page).toHaveURL('/credits');
    await page.goForward();
    await expect(page).toHaveURL('/');
    await expect.poll(() => settledHeroGeometry(page)).toEqual(direct);
    if (width !== 320) await expect(root).toHaveAttribute('data-home-return-count', '1');
  });
}

for (const mobile of [false, true]) {
  test.describe(mobile ? 'mobile homepage return' : 'desktop homepage return', () => {
    test.use({
      viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 },
      hasTouch: mobile,
      isMobile: mobile,
    });

    test('explicit returns animate the existing hero and restore scroll motion', async ({ page }) => {
      await observeReturns(page);
      await page.goto('/');
      const root = page.locator('html');
      const hero = page.locator('.editorial-home .hero');
      await expect(root).toHaveAttribute('data-motion', 'on');
      // A later explicit return must use the chapter treatment even after the tab's opening was seen.
      await page.evaluate(() => sessionStorage.setItem('dzonga:shoreline-intro', 'seen'));
      await page.keyboard.press('Escape');

      for (const [path, selector] of sources) {
        await page.goto(path);
        await expect(root).toHaveAttribute('data-motion', 'on');
        if (path === '/credits') await page.getByRole('button', { name: 'Open menu' }).click();
        const returnLink = page.locator(selector);
        if (mobile) await returnLink.tap();
        else await returnLink.click();
        await expect(page).toHaveURL(/\/$/);
        await expect(root).toHaveAttribute('data-home-return-photo', 'return-chapter-edge');
        await expect(hero).not.toHaveAttribute('data-atlas-stage');
        await expect(root).not.toHaveAttribute('data-atlas-opening');
        await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden');
        const layer = hero.locator(mobile ? '.hero-handheld-track' : '.hero-depth-layer');
        const transformAtTop = await layer.evaluate(element => getComputedStyle(element).transform);
        await page.evaluate(() => {
          if (window.__lenis) window.__lenis.scrollTo(420, { immediate: true, force: true });
          else scrollTo({ top: 420, behavior: 'instant' });
        });
        await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(350);
        await expect.poll(() => layer.evaluate(element => getComputedStyle(element).transform)).not.toBe(transformAtTop);
        await expect(page.locator('.hero-inner')).toHaveCSS('opacity', '1');
      }
    });

    test('browser history restores the homepage scroll without replaying arrival', async ({ page }) => {
      await observeReturns(page);
      await page.addInitScript(() => sessionStorage.setItem('dzonga:shoreline-intro', 'seen'));
      await page.goto('/');
      const root = page.locator('html');
      const regions = page.locator('.atlas-preview a[href="/states"]');
      await regions.scrollIntoViewIfNeeded();
      const previous = await page.evaluate(() => scrollY);
      if (mobile) await regions.tap();
      else await regions.click();
      await expect(page).toHaveURL('/states');
      await expect(page.locator('.culture-index')).toBeVisible();
      const awayLimit = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
      expect(previous).toBeGreaterThan(awayLimit);
      await page.goBack();
      await expect(page).toHaveURL('/');
      await expect.poll(() => page.evaluate(() => scrollY)).toBe(previous);
      await expect(root).not.toHaveAttribute('data-home-return-count');
      await page.goForward();
      await expect(page).toHaveURL('/states');
      await page.locator('nav.nav .wordmark').click();
      await expect(root).toHaveAttribute('data-home-return-count', '1');
      await page.goBack();
      await page.goForward();
      await expect(page).toHaveURL('/');
      await expect(root).toHaveAttribute('data-home-return-count', '1');
      await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
      await expect(page.locator('.hero-inner')).toHaveCSS('opacity', '1');
    });
  });
}

test('return scroll input interrupts the reveal and reduced motion omits it', async ({ page }) => {
  await observeReturns(page);
  await page.goto('/explore');
  const root = page.locator('html');
  await expect(root).toHaveAttribute('data-motion', 'on');
  await page.addStyleTag({ content: '.hero[data-home-return] .hero-image{animation-duration:1800ms!important}' });
  await page.locator('nav.nav .wordmark').click();
  await expect(root).toHaveAttribute('data-home-return-photo', 'return-chapter-edge');
  const hero = page.locator('.editorial-home .hero');
  await expect(hero).toHaveAttribute('data-home-return', '');
  await page.mouse.wheel(0, 380);
  await expect(hero).not.toHaveAttribute('data-home-return', '', { timeout: 1000 });
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(50);

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/states');
  await expect(root).toHaveAttribute('data-motion', 'off');
  await page.locator('nav.nav .wordmark').click();
  await expect(page).toHaveURL('/');
  await expect(root).not.toHaveAttribute('data-home-return-count');
  await expect(page.locator('.hero-inner')).toHaveCSS('opacity', '1');
});
