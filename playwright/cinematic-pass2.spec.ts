import { devices, expect, test } from '@playwright/test';

test('the States landscape carries into Ladakh and Back restores native position', async ({ page }) => {
  await page.addInitScript(() => {
    const start = document.startViewTransition.bind(document);
    document.startViewTransition = (...args: Parameters<typeof start>) => {
      const cut = start(...args);
      void cut.ready.then(() => {
        if (!cut.types.has('chapter-forward')) return;
        document.documentElement.dataset.chapterPhoto = String(document.getAnimations().some(animation =>
          (animation.effect as KeyframeEffect | null)?.pseudoElement?.includes('explore-photo-ladakh'),
        ));
      }, () => {});
      return cut;
    };
  });
  await page.goto('/states');
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'on');
  const plate = page.getByRole('link', { name: 'Explore Pangong Tso, Ladakh' });
  await plate.locator('img').evaluate((image: HTMLImageElement) => image.decode());
  await plate.scrollIntoViewIfNeeded();
  const origin = await page.evaluate(() => scrollY);
  await plate.press('Enter');
  await expect(page).toHaveURL('/states/ladakh');
  await expect(page.getByRole('heading', { name: 'Ladakh', level: 1, exact: true })).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('data-chapter-photo', 'true');
  await page.goBack();
  await expect(page).toHaveURL('/states');
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(origin);
  await page.goForward();
  await expect(page.getByRole('heading', { name: 'Ladakh', level: 1, exact: true })).toBeVisible();
});

test('the field viewer holds the previous plate and credit during a slow decode', async ({ page }) => {
  await page.goto('/destinations/ladakh');
  const plates = page.locator('.gallery-trigger');
  const nextSource = await plates.nth(1).locator('img').evaluate((image: HTMLImageElement) =>
    new URL(image.src).searchParams.get('url'));
  expect(nextSource).toBeTruthy();
  const opener = plates.first();
  await opener.click();
  const viewer = page.getByRole('dialog', { name: 'Image viewer' });
  const counter = viewer.locator('.lightbox-counter');
  const first = await viewer.getByRole('img').getAttribute('alt');
  let release = () => {};
  const wait = new Promise<void>(resolve => { release = resolve; });
  await page.route(
    url => url.pathname === '/_next/image' && url.searchParams.get('url') === nextSource,
    async route => { await wait; await route.continue(); },
  );
  try {
    await viewer.getByRole('button', { name: 'Next image' }).click();
    await expect(viewer.locator('[data-plate-layer="pending"]')).toHaveCount(1);
    await expect(counter).toHaveText(/^1 \//);
    await expect(viewer.getByRole('img')).toHaveAttribute('alt', first ?? '');
  } finally {
    release();
  }
  await expect(counter).toHaveText(/^2 \//);
  await expect(viewer.getByRole('img')).not.toHaveAttribute('alt', first ?? '');
  await page.keyboard.press('ArrowLeft');
  await expect(counter).toHaveText(/^1 \//);
  await page.keyboard.press('Escape');
  await expect(opener).toBeFocused();
});

test('the interlude has reversible perspective planes and settles on a live reduced-motion change', async ({ page }) => {
  await page.goto('/destinations/ladakh');
  const scene = page.locator('.dest-interlude');
  const image = scene.locator('img');
  const caption = scene.locator('.dest-interlude-caption');
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'on');
  await page.evaluate(() => document.fonts.ready);
  await scene.scrollIntoViewIfNeeded();
  await image.evaluate((element: HTMLImageElement) => element.decode());
  const start = await scene.evaluate(element => Math.round(window.scrollY + element.getBoundingClientRect().top));
  const frame = async (offset: number) => {
    await page.evaluate(top => window.scrollTo({ top, behavior: 'instant' }), start + offset);
    return image.evaluate(async element => {
      await new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
      const transform = getComputedStyle(element).transform;
      return { isPerspective: transform.startsWith('matrix3d'), rotation: new DOMMatrixReadOnly(transform).m23 };
    });
  };
  const entry = await frame(-575);
  expect(entry.isPerspective).toBe(true);
  expect(Math.abs((await frame(80)).rotation - entry.rotation)).toBeGreaterThan(.01);
  expect(Math.abs((await frame(-575)).rotation - entry.rotation)).toBeLessThan(.003);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(image).toHaveCSS('animation-name', 'none');
  await expect(caption).toHaveCSS('animation-name', 'none');
});

test('touch changes a plate with reduced motion and the chapter links work without browser snapshots', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ ...devices['Pixel 7'], baseURL, reducedMotion: 'reduce' });
  try {
    await context.addInitScript(() => { Reflect.deleteProperty(Document.prototype, 'startViewTransition'); });
    const page = await context.newPage();
    await page.goto('/living-atlas');
    await page.getByRole('link', { name: 'Read the Ladakh story' }).first().tap();
    await expect(page).toHaveURL('/destinations/ladakh');
    await page.locator('.gallery-trigger').first().tap();
    const frame = page.locator('.gallery-lightbox-image');
    const bounds = await frame.boundingBox();
    expect(bounds).not.toBeNull();
    const client = await context.newCDPSession(page);
    const x = Math.round(bounds!.x + bounds!.width * .8);
    const y = Math.round(bounds!.y + bounds!.height * .55);
    await client.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
    await client.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x - 115, y: y + 8 }] });
    await client.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await expect(page.locator('.lightbox-counter')).toHaveText(/^2 \//);
    await expect(frame.locator('[data-plate-layer="previous"]')).toHaveCount(0);
    await page.getByRole('button', { name: 'Close image viewer' }).tap();
    await expect(page.getByRole('dialog')).toHaveCount(0);
  } finally {
    await context.close();
  }
});
