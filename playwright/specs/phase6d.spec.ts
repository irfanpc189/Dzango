import { expect, test, type Page } from '@playwright/test';

const viewports = [
  { width: 1920, height: 1080 }, { width: 1440, height: 900 },
  { width: 1280, height: 800 }, { width: 1024, height: 768 },
  { width: 768, height: 1024 }, { width: 430, height: 932 },
  { width: 390, height: 844 }, { width: 360, height: 800 },
  { width: 320, height: 640 },
];

const routes = [
  '/', '/explore', '/states', '/credits',
  '/destinations/ladakh', '/destinations/alleppey', '/destinations/cherrapunji',
];

async function assertNoHorizontalOverflow(page: Page) {
  const geometry = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    scroll: document.documentElement.scrollWidth,
    body: document.body.scrollWidth,
  }));
  expect(geometry.scroll, JSON.stringify(geometry)).toBeLessThanOrEqual(geometry.viewport + 1);
  expect(geometry.body, JSON.stringify(geometry)).toBeLessThanOrEqual(geometry.viewport + 1);
}

test('production preview is reachable and has expected build routes', async ({ page, baseURL }) => {
  const response = await page.goto('/');
  expect(response?.status()).toBe(200);
  expect(page.url()).toBe(`${baseURL}/`);
  await expect(page.getByRole('heading', { name: /five lenses for one continent/i })).toBeVisible();
  for (const route of routes.slice(1)) {
    const result = await page.request.get(route);
    expect(result.status(), route).toBe(200);
  }
  for (const route of ['/hero-lab', '/destinations/nonexistent-draft-check']) {
    const result = await page.request.get(route);
    expect(result.status(), route).toBe(404);
  }
  const favicon = await page.request.get('/favicon.ico');
  expect(favicon.status()).toBe(200);
  expect(favicon.headers()['content-type']).toContain('image/svg+xml');
});

for (const viewport of viewports) {
  test(`responsive route sweep ${viewport.width}x${viewport.height}`, async ({ page }, testInfo) => {
    await page.setViewportSize(viewport);
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    const failedRequests: string[] = [];
    const measurements: unknown[] = [];
    page.on('console', message => { if (message.type() === 'error') consoleErrors.push(message.text()); });
    page.on('pageerror', error => pageErrors.push(error.message));
    page.on('requestfailed', request => {
      const failure = request.failure()?.errorText ?? '';
      if (!failure.includes('ERR_ABORTED')) failedRequests.push(`${request.url()} ${failure}`);
    });
    for (const route of routes) {
      await page.goto(route);
      await expect(page.locator('main')).toHaveCount(1);
      await expect(page.locator('main')).toBeVisible();
      await assertNoHorizontalOverflow(page);
      if (route === '/') {
        const chapters = page.getByRole('navigation', { name: 'On this page' });
        for (const [label, anchor] of [
          ['Field dispatches', '#explore'],
          ['Five Treasures', '#treasures-heading'],
          ['Regional atlas', '#atlas-heading'],
        ]) {
          await expect(chapters.getByRole('link', { name: label })).toHaveAttribute('href', anchor);
          await expect(page.locator(anchor)).toHaveCount(1);
        }
        const dispatches = await page.locator('.cards > article').evaluateAll((cards) =>
          cards.map((card) => {
            const { left, top } = card.getBoundingClientRect();
            return { left, top };
          }),
        );
        expect(dispatches).toHaveLength(3);
        if (viewport.width <= 767) {
          expect(dispatches.map(({ left }) => left)).toEqual(Array(3).fill(dispatches[0].left));
          expect(dispatches[2].top).toBeGreaterThan(dispatches[1].top);
          expect(dispatches[1].top).toBeGreaterThan(dispatches[0].top);
        } else {
          expect(dispatches[1].left).toBeGreaterThan(dispatches[0].left);
          expect(dispatches[2].left).toBe(dispatches[1].left);
        }
      }
      const layout = await page.evaluate(() => {
        const rect = (selector: string) => {
          const element = document.querySelector(selector);
          if (!element) return null;
          const { x, y, width, height } = element.getBoundingClientRect();
          return { x, y, width, height, right: x + width, bottom: y + height };
        };
        return { viewport: innerWidth, documentWidth: document.documentElement.scrollWidth, main: rect('main'), gallery: rect('.destination-gallery'), hero: rect('.destination-cover, .home-hero, .hero') };
      });
      measurements.push({ route, ...layout });
      expect(layout.main?.x ?? -1, `${route} main left edge`).toBeGreaterThanOrEqual(0);
      expect(layout.main?.right ?? viewport.width + 1, `${route} main right edge`).toBeLessThanOrEqual(viewport.width + 1);
      if (route.startsWith('/destinations/')) {
        const gallery = page.locator('.destination-gallery');
        const geometry = await gallery.evaluate((el) => {
          const heading = el.querySelector('h2')!.getBoundingClientRect();
          const grid = el.querySelector('.gallery-grid')!.getBoundingClientRect();
          const plates = Array.from(el.querySelectorAll('figure'), (figure) => {
            const image = figure.querySelector('.gallery-image')!.getBoundingClientRect();
            const caption = figure.querySelector('figcaption')!.getBoundingClientRect();
            return { x: image.x, right: image.right, width: image.width, height: image.height, captionX: caption.x };
          });
          return { headingX: heading.x, gridRight: grid.right, plates };
        });
        expect(geometry.plates).toHaveLength(2);
        expect(geometry.plates[0].x).toBeCloseTo(geometry.headingX, 1);
        for (const plate of geometry.plates) {
          expect(plate.captionX).toBeCloseTo(plate.x, 1);
          expect(plate.width / plate.height).toBeCloseTo(4 / 3, 2);
        }
        expect(geometry.plates[1].right).toBeCloseTo(geometry.gridRight, 1);
        if (viewport.width < 768) {
          expect(geometry.plates[1].x).toBeCloseTo(geometry.headingX, 1);
        } else {
          expect(geometry.plates[1].x).toBeGreaterThan(geometry.plates[0].right);
          expect(Math.abs(geometry.plates[1].width - geometry.plates[0].width)).toBeLessThan(0.1);
        }
        measurements.push({ route, galleryGeometry: geometry });
        const galleryImages = page.locator('.destination-gallery img');
        await expect(galleryImages).toHaveCount(2);
        for (const image of await galleryImages.all()) {
          await expect(image).toHaveAttribute('alt', /.+/);
          const figure = image.locator('xpath=ancestor::figure');
          await expect(figure.locator('a[href*="commons.wikimedia.org"]')).toHaveCount(1);
          await expect(figure.locator('a[href*="creativecommons.org/licenses/"]')).toHaveCount(1);
          if (viewport.width === 1920 || viewport.width === 390) {
            await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
            await image.evaluate((el: HTMLImageElement) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
            await expect(image).toHaveAttribute('src', /.+/, { timeout: 10000 });
            await expect.poll(() => image.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0), { timeout: 15000 }).toBe(true);
          }
        }
      }
      if (route === '/credits') {
        const search = page.getByRole('searchbox', { name: /Search by place/ });
        for (const label of ['Nubra Valley mountains', 'Thiksey Monastery', 'Alleppey backwaters', 'Kuttanad backwater', 'living root bridge', 'Nohkalikai Falls']) {
          await search.fill(label);
          await expect(page.locator('.credit-card[id]').getByText(new RegExp(label, 'i')).first()).toBeVisible();
        }
        await search.clear();
      }
      if ((viewport.width === 1440 || viewport.width === 390) && route === '/') {
        await page.goto('/?motion=off');
        await expect(page.locator('html')).toHaveAttribute('data-motion', 'off');
        await page.evaluate(() => document.fonts.ready);
        await page.screenshot({ path: `playwright/.artifacts/screenshots/home-${viewport.width}x${viewport.height}.png` });
        const dispatches = page.locator('#explore');
        for (const image of await dispatches.locator('img').all()) {
          await image.scrollIntoViewIfNeeded();
          await image.evaluate((element: HTMLImageElement) => element.decode());
        }
        await dispatches.screenshot({ path: `playwright/.artifacts/screenshots/dispatches-${viewport.width}.png` });
      }
      if (viewport.width === 390 && route === '/destinations/ladakh') {
        await page.goto('/destinations/ladakh?motion=off');
        await page.locator('.destination-gallery').scrollIntoViewIfNeeded();
        await page.waitForTimeout(250);
        await page.screenshot({ path: `playwright/.artifacts/screenshots/ladakh-${viewport.width}x${viewport.height}.png` });
      }
    }
    await testInfo.attach('responsive-layout-measurements.json', {
      body: JSON.stringify(measurements, null, 2),
      contentType: 'application/json',
    });
    expect(consoleErrors, `${viewport.width} console errors`).toEqual([]);
    expect(pageErrors, `${viewport.width} uncaught page errors`).toEqual([]);
    expect(failedRequests, `${viewport.width} failed requests`).toEqual([]);
  });
}

test('gallery dialog supports navigation, Escape, and focus restoration', async ({ page }) => {
  await page.goto('/destinations/ladakh');
  const opener = page.getByRole('button', { name: /^View photo: Nubra Valley/ });
  await opener.focus();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog', { name: 'Image viewer' });
  await expect(dialog).toBeVisible();
  await expect(page.getByRole('button', { name: 'Close image viewer' })).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(dialog.getByText(/2 \/ 2/)).toBeVisible();
  const lastFocusable = dialog.locator('a[href]').last();
  await page.keyboard.press('Shift+Tab');
  await expect(lastFocusable).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'Close image viewer' })).toBeFocused();
  await expect(dialog).toContainText('Tiered whitewashed');
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(opener).toBeFocused();
});

test('Five Treasures responds to keyboard and archive links follow selection', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const index = page.getByRole('group', { name: 'Five treasures chapter index' });
  const places = index.getByRole('button', { name: /places/i });
  await expect(places).toHaveAttribute('aria-pressed', 'true');
  await expect(index.getByRole('link')).toHaveCount(5);
  await expect(index.getByRole('link', { name: 'Explore Culture destinations' })).toHaveAttribute('href', '/explore?treasure=culture');
  await places.focus();
  await page.keyboard.press('ArrowRight');
  const culture = index.getByRole('button', { name: /culture/i });
  await expect(culture).toBeFocused();
  await expect(culture).toHaveAttribute('aria-pressed', 'true');
  await expect(places).toHaveAttribute('aria-pressed', 'false');
  await expect(page.getByRole('region', { name: 'Culture treasure' })).toHaveAttribute('id', 'treasure-panel');
  await expect(page.getByRole('link', { name: /enter culture archive/i })).toHaveAttribute('href', '/explore?treasure=culture');
});

test('reduced motion preference and runtime diagnostics', async ({ page }) => {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  const failedRequests: string[] = [];
  page.on('console', message => { if (message.type() === 'error') consoleErrors.push(message.text()); });
  page.on('pageerror', error => pageErrors.push(error.message));
  page.on('requestfailed', request => failedRequests.push(`${request.url()} ${request.failure()?.errorText ?? ''}`));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  expect(await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches)).toBe(true);
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'off');
  expect(await page.evaluate(() => Boolean((window as unknown as { __lenis?: unknown }).__lenis))).toBe(false);
  await expect(page.locator('main')).toHaveCount(1);
  await expect(page.locator('main')).toBeVisible();
  expect(pageErrors).toEqual([]);
  expect(consoleErrors).toEqual([]);
  expect(failedRequests).toEqual([]);
});

test('default desktop motion initializes Lenis', async ({ page }) => {
  await page.goto('/?motion=on');
  await expect.poll(() => page.evaluate(() => Boolean((window as unknown as { __lenis?: unknown }).__lenis))).toBe(true);
});

test('Explore keeps enlarged text and keyboard controls inside narrow viewports', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 320, height: 844 });
  await page.goto('/explore');
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'off');
  await page.evaluate(async () => {
    document.documentElement.style.fontSize = '200%';
    await document.fonts.ready;
  });
  const previews = page.getByRole('group', { name: 'Preview a destination' });
  const filters = page.getByRole('button', { name: 'Filters', exact: true });
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await assertNoHorizontalOverflow(page);
    for (const button of await previews.getByRole('button').all()) {
      expect(await button.evaluate(element => element.scrollWidth - element.clientWidth)).toBeLessThanOrEqual(1);
    }
    const cherrapunji = previews.getByRole('button', { name: 'Cherrapunji' });
    await cherrapunji.press('Enter');
    await expect(cherrapunji).toHaveAttribute('aria-pressed', 'true');
    await filters.press('Enter');
    await expect(page.getByRole('button', { name: 'Hide filters' })).toHaveAttribute('aria-expanded', 'true');
    await assertNoHorizontalOverflow(page);
    await page.keyboard.press('Escape');
    await expect(filters).toBeFocused();
  }
});

test('mobile chapter selection and Ladakh index work by keyboard', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const tabs = page.getByRole('group', { name: 'Five treasures selector' });
  const places = tabs.getByRole('button', { name: /Places/i });
  const culture = tabs.getByRole('button', { name: /Culture/i });
  await places.press('ArrowRight');
  await expect(culture).toBeFocused();
  await expect(culture).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('link', { name: /Enter Culture archive/i })).toBeVisible();

  await page.goto('/destinations/ladakh');
  const plates = page.getByRole('navigation', { name: 'On this page' })
    .getByRole('link', { name: /Photographic plates/ });
  await plates.press('Enter');
  await expect(page).toHaveURL(/#ladakh-plates$/);
  await expect(page.locator('#ladakh-plates')).toBeInViewport();
});
