import { devices, expect, test } from '@playwright/test';
import { createHash } from 'node:crypto';

test('the shoreline introduction runs once per tab and leaves the arrival settled on refresh', async ({ page }) => {
  // Exercise the on-time photograph path independently of a cold AVIF encode.
  await page.route(
    url => url.pathname === '/_next/image' && url.searchParams.get('url') === '/destination/ladakh/pangong-tso-ladakh.jpg',
    route => route.fulfill({ path: 'public/destination/ladakh/pangong-tso-ladakh.jpg', contentType: 'image/jpeg' }),
  );
  await page.goto('/');
  await expect.poll(() => page.evaluate(() => sessionStorage.getItem('dzonga:shoreline-intro'))).toBe('seen');
  const aperture = page.locator('.arrival-aperture');
  await expect(aperture).toHaveCSS('opacity', '0');

  await page.addInitScript(() => {
    // Keep the following visit eligible if the refresh safeguard fails.
    sessionStorage.removeItem('dzonga:shoreline-intro');
  });
  await page.reload();
  await expect(page.locator('.hero-depth-layer')).toHaveAttribute('style', /scale/);
  await expect(aperture).toHaveCSS('opacity', '0');
  expect(await page.evaluate(() => sessionStorage.getItem('dzonga:shoreline-intro'))).toBeNull();
});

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

test('the 5-prism daylight opening animates and clears inline styles cleanly on skip', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  // Resource delivery varies with the image cache and worker load. Hold the
  // browser clock during startup so this test always exercises the active intro.
  // The fallback tests below still exercise the production deadline in real time.
  const start = new Date('2026-01-01T00:00:00Z');
  await page.clock.install({ time: start });
  await page.clock.pauseAt(new Date(start.getTime() + 100));
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  const stage = page.locator('#top[data-atlas-stage]');
  await expect(stage).toBeVisible();
  await page.clock.resume();
  const skip = page.locator('[data-intro-skip]');
  await expect(skip).toBeVisible();

  const check = await page.evaluate(() => {
    const hero = document.querySelector('#top') as HTMLElement | null;
    const heroImg = document.querySelector('.hero-entry-layer img') as HTMLImageElement | null;
    const wordmark = document.querySelector('.atlas-prism-wordmark');
    const panes = document.querySelectorAll('[data-prism-pane]');
    const skipBox = document.querySelector('[data-intro-skip]')?.getBoundingClientRect();
    return {
      heroBg: hero ? getComputedStyle(hero).backgroundColor : '',
      imgReady: Boolean(heroImg?.complete && heroImg.naturalWidth > 0),
      imgOpacity: heroImg ? getComputedStyle(heroImg).opacity : '0',
      paneCount: panes.length,
      wordmarkVisible: Boolean(wordmark && wordmark.getBoundingClientRect().width > 200),
      skipHeight: skipBox?.height ?? 0,
    };
  });
  expect(check.heroBg).toBe('rgb(245, 245, 240)');
  expect(check.imgReady).toBe(true);
  expect(check.imgOpacity).toBe('1');
  expect(check.paneCount).toBe(5);
  expect(check.wordmarkVisible).toBe(true);
  expect(check.skipHeight).toBeGreaterThanOrEqual(44);

  await skip.click();
  await expect(page.locator('#top[data-atlas-stage]')).toHaveCount(0);
  await expect(page.locator('.atlas-prism-stage')).toHaveCSS('display', 'none');
  await expect(page.locator('.arrival-aperture')).toHaveCSS('opacity', '0');
  await expect(page.locator('.hero-kicker')).toHaveCSS('opacity', '1');
  await expect(page.locator('.hero-kicker')).toHaveCSS('transform', 'none');
  await expect(page.locator('.hero-meta-bar')).toHaveCSS('opacity', '1');
});

test('the signature prism opening stays bypassed on internal navigation and reduced motion', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await context.newPage();
  try {
    await page.goto(new URL('/explore', baseURL!).toString(), { waitUntil: 'load' });
    expect(await page.evaluate(() => sessionStorage.getItem('dzonga:shoreline-intro'))).toBeNull();
    await page.locator('nav.nav a.wordmark').click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator('.hero h1')).toBeVisible();
    await expect(page.locator('#top[data-atlas-stage]')).toHaveCount(0);
    await expect(page.locator('.atlas-prism-stage')).toHaveCSS('display', 'none');
  } finally {
    await context.close();
  }

  const reduced = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    reducedMotion: 'reduce',
  });
  const reducedPage = await reduced.newPage();
  try {
    await reducedPage.goto(new URL('/', baseURL!).toString(), { waitUntil: 'load' });
    await expect(reducedPage.locator('#top[data-atlas-stage]')).toHaveCount(0);
    await expect(reducedPage.locator('.atlas-prism-stage')).toHaveCSS('display', 'none');
    await expect(reducedPage.locator('.hero-kicker')).toHaveCSS('opacity', '1');
  } finally {
    await reduced.close();
  }
});

test('first paint holds the daylight canvas cleanly without a dark or typography flash across delayed image and font loads', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  let fontRequests = 0;
  let imageRequests = 0;
  let releaseImage = () => {};
  const imageGate = new Promise<void>(resolve => { releaseImage = resolve; });
  await page.route('**/*.woff2', async (route) => {
    fontRequests++;
    await new Promise((r) => setTimeout(r, 180));
    await route.continue();
  });
  await page.route(
    url => url.pathname === '/_next/image' && url.searchParams.get('url') === '/destination/ladakh/pangong-tso-ladakh.jpg',
    async route => {
      imageRequests++;
      await imageGate;
      await route.continue();
    },
  );

  try {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect.poll(() => fontRequests).toBeGreaterThan(0);
    await expect.poll(() => imageRequests).toBeGreaterThan(0);
    const initialPaint = await page.evaluate(() => ({
      pending: document.documentElement.dataset.atlasOpening ?? null,
      heroBg: getComputedStyle(document.querySelector('#top')!).backgroundColor,
      heroInnerOpacity: getComputedStyle(document.querySelector('.hero-inner')!).opacity,
      navOpacity: getComputedStyle(document.querySelector('nav.nav')!).opacity,
      clipPath: getComputedStyle(document.querySelector('.hero-image')!).clipPath,
    }));
    expect(initialPaint.pending).toBe('pending');
    expect(initialPaint.heroBg).toBe('rgb(245, 245, 240)');
    expect(initialPaint.heroInnerOpacity).toBe('0');
    expect(initialPaint.navOpacity).toBe('0');
    expect(initialPaint.clipPath).toContain('dzonga-prism-clip');
  } finally {
    releaseImage();
  }

  await expect.poll(() => page.evaluate(() => sessionStorage.getItem('dzonga:shoreline-intro'))).toBe('seen');
  await expect(page.locator('#top[data-atlas-stage]')).toHaveCount(0, { timeout: 6000 });
  await expect.poll(() => page.evaluate(() => document.documentElement.dataset.atlasOpening ?? null)).toBeNull();
  await expect(page.locator('.hero-kicker')).toHaveCSS('opacity', '1');

  await page.reload({ waitUntil: 'domcontentloaded' });
  const reloadPaint = await page.evaluate(() => ({
    pending: document.documentElement.dataset.atlasOpening ?? null,
    heroInnerOpacity: getComputedStyle(document.querySelector('.hero-inner')!).opacity,
  }));
  expect(reloadPaint.pending).toBeNull();
  expect(reloadPaint.heroInnerOpacity).toBe('1');
});

test('the pre-paint hold releases for keyboard input and times out without hydration', async ({ page }) => {
  await page.route('**/_next/static/**/*.js', route => route.abort());
  await page.route('**/*.woff2', route => route.abort());
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  const root = page.locator('html');
  await expect(root).toHaveAttribute('data-atlas-opening', 'pending');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to main content' })).toBeFocused();
  expect(await root.getAttribute('data-atlas-opening')).toBeNull();
  await page.keyboard.press('Tab');
  await expect(page.locator('nav.nav .wordmark')).toBeFocused();
  await expect(page.locator('nav.nav')).toHaveCSS('opacity', '1');

  // A fresh document with no user input still has a deadline.
  await page.goto('/?watchdog', { waitUntil: 'domcontentloaded' });
  await expect(root).toHaveAttribute('data-atlas-opening', 'pending');
  await expect(page.locator('.hero-inner')).toHaveCSS('opacity', '1', { timeout: 2500 });
  expect(await root.getAttribute('data-atlas-opening')).toBeNull();
  await expect(page.locator('#top[data-atlas-stage]')).toHaveCount(0);
});

test('a CSP that blocks only the pre-paint guard leaves the hydrated homepage settled', async ({ page }) => {
  await page.route(url => url.pathname === '/', async route => {
    const response = await route.fetch();
    const body = await response.text();
    const hashes = Array.from(body.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g), match => match[1])
      .filter(script => script && !(script.startsWith('(() =>') && script.includes('root.dataset.atlasOpening')))
      .map(script => "'sha256-" + createHash('sha256').update(script).digest('base64') + "'");
    await route.fulfill({
      status: response.status(),
      contentType: 'text/html',
      body,
      headers: {
        'Content-Security-Policy': "script-src 'self' " + hashes.join(' '),
      },
    });
  }, { times: 1 });
  await page.goto('/', { waitUntil: 'load' });
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'on');
  await expect(page.locator('.hero-inner')).toHaveCSS('opacity', '1');
  await expect(page.locator('nav.nav')).toHaveCSS('opacity', '1');
  expect(await page.locator('html').getAttribute('data-atlas-opening')).toBeNull();
  expect(await page.evaluate(() => sessionStorage.getItem('dzonga:shoreline-intro'))).toBeNull();
  await expect(page.locator('#top[data-atlas-stage]')).toHaveCount(0);
});

test('a failed hero and font request restore the controls and leave history usable', async ({ page }) => {
  await page.route('**/*.woff2', route => route.abort());
  await page.route(url => (url.searchParams.get('url') ?? url.pathname).endsWith('/pangong-tso-ladakh.jpg'),
    route => route.abort());
  await page.goto('/');
  await expect(page.locator('.hero-inner')).toHaveCSS('opacity', '1', { timeout: 2500 });
  await expect(page.locator('#top[data-atlas-stage]')).toHaveCount(0);
  const states = page.getByRole('navigation', { name: 'Primary navigation' }).getByRole('link', { name: 'States' });
  await states.press('Enter');
  await expect(page).toHaveURL('/states');
  await page.goBack();
  await expect(page).toHaveURL('/');
  await expect(page.locator('#top[data-atlas-stage]')).toHaveCount(0);
  await expect(page.locator('.hero-inner')).toHaveCSS('opacity', '1');
  await page.goForward();
  await expect(page).toHaveURL('/states');
});
