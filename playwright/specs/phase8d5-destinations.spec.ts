import { devices, expect, test } from '@playwright/test';

const arrivals = [
  { id: 'ladakh', title: 'Ladakh' },
  { id: 'alleppey', title: 'Alleppey' },
  { id: 'cherrapunji', title: 'Cherrapunji' },
] as const;

test('editorial headings keep their entry alignment, stick during reading and release before the next section', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const spreads = [
    ['/destinations/alleppey', '.why-spread', '.why-aside'],
    ['/states/tripura', '.regional-essay-spread', '.regional-aside'],
    ['/states/andhra-pradesh', '.regional-broadsheet-top', '.regional-broadsheet-head'],
    ['/states/kerala', '.regional-claims-spread', '.regional-aside'],
    ['/states', '.region-reader-grid', '.region-selector'],
  ];
  for (const [path, spread, heading] of spreads) {
    await page.goto(path);
    await expect(page.locator('html')).toHaveAttribute('data-motion', 'off');
    await page.evaluate(() => document.fonts.ready);
    const guide = page.locator(spread).first().locator(heading);
    await expect(guide).toHaveCSS('position', 'sticky');
    const sample = (point: 'entry' | 'mid' | 'exit') => guide.evaluate((node, point) => {
      const grid = node.parentElement!;
      const start = scrollY + grid.getBoundingClientRect().top;
      const middle = start + Math.min(grid.offsetHeight / 2, grid.offsetHeight - node.clientHeight - 45);
      const target = { entry: start - 120, mid: middle, exit: start + grid.offsetHeight - 14 }[point];
      scrollTo({ top: target, behavior: 'instant' });
      const box = node.getBoundingClientRect();
      const container = grid.getBoundingClientRect();
      return { top: box.top, bottom: box.bottom, containerTop: container.top, containerBottom: container.bottom };
    }, point);
    const entry = await sample('entry');
    expect(entry.top).toBeCloseTo(entry.containerTop, 0);
    const mid = await sample('mid');
    expect(mid.top).toBeCloseTo(28, 0);
    expect(mid.bottom).toBeLessThan(900);
    const exit = await sample('exit');
    expect(exit.bottom).toBeLessThanOrEqual(exit.containerBottom + 1);
    if (path !== '/states') expect(exit.top).toBeLessThan(28);
    expect((await sample('mid')).top).toBeCloseTo(mid.top, 0);
    expect((await sample('entry')).top).toBeCloseTo(entry.top, 0);
  }
});

test('the Sense of Place group uses normal flow on narrow and short viewports', async ({ page }) => {
  for (const viewport of [{ width: 390, height: 844 }, { width: 1024, height: 480 }]) {
    await page.setViewportSize(viewport);
    await page.goto('/destinations/alleppey');
    const heading = page.locator('.why-spread > .why-aside');
    await expect(heading).toHaveCSS('position', 'static');
    await expect(heading.getByRole('heading')).toHaveText('Sense of place');
    await expect(heading.locator('.why-aside-meta')).toHaveText('Kerala');
  }
});

test('unified destination experience shares Kerala-inspired architecture and reversible scroll-linked motion', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const arrival of arrivals) {
    await page.goto(`/destinations/${arrival.id}`);
    await expect(page.locator('html')).toHaveAttribute('data-motion', 'on');
    const hero = page.locator('[data-cinematic-arrival="monograph"]');
    await expect(hero).toHaveAttribute('data-arrival-stage', 'settled', { timeout: 3000 });
    const camera = hero.locator('.destination-camera');
    const title = hero.locator('.destination-title-line');
    await expect(hero.locator('h1')).toContainText(arrival.title);
    await expect(hero.locator('.destination-hero-credit a').first()).toBeVisible();

    const sample = async (y: number) => page.evaluate(async pos => {
      if (window.__lenis) window.__lenis.scrollTo(pos, { immediate: true, force: true });
      else window.scrollTo({ top: pos, behavior: 'instant' });
      await new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
      const cameraEl = document.querySelector('.destination-camera');
      const titleEl = document.querySelector('.destination-title-line');
      return {
        camera: cameraEl ? getComputedStyle(cameraEl).transform : 'none',
        title: titleEl ? getComputedStyle(titleEl).transform : 'none',
      };
    }, y);

    const rest = await sample(0);
    const mid = await sample(360);
    expect(mid.camera).not.toBe(rest.camera);
    expect(mid.title).not.toBe(rest.title);
    expect(await sample(0)).toEqual(rest);

    await hero.getByRole('link', { name: 'Enter the field guide' }).click();
    await expect(page.locator('#destination-synopsis')).toBeFocused();
    await expect(page.locator('.dest-continue')).toBeVisible();
    await page.reload();
    await expect(hero).toBeVisible();

    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(page.locator('html')).toHaveAttribute('data-motion', 'off');
    await expect(camera).toHaveCSS('animation-name', 'none');
    await expect(title).toHaveCSS('animation-name', 'none');
    await page.emulateMedia({ reducedMotion: null });
  }
});

test('handheld destination heroes load a single q=45 mobile candidate without duplicate fetches', async ({ baseURL, playwright }) => {
  const browser = await playwright.chromium.launch();
  try {
    const context = await browser.newContext({ ...devices['Pixel 7'], viewport: { width: 390, height: 844 }, baseURL });
    const page = await context.newPage();
    for (const { id } of arrivals) {
      const heroRequests: string[] = [];
      const listener = (request: import('@playwright/test').Request) => {
        const url = new URL(request.url());
        if (url.pathname === '/_next/image' && request.headers()['sec-fetch-dest'] !== 'script') {
          const srcParam = url.searchParams.get('url') ?? '';
          if (srcParam.includes(id === 'ladakh' ? 'pangong-tso' : id === 'alleppey' ? 'alleppey-backwaters' : 'powerful-nohkalikai-waterfall')) {
            heroRequests.push(url.href);
          }
        }
      };
      page.on('request', listener);
      await page.goto(`/destinations/${id}`);
      const img = page.locator('[data-cinematic-arrival="monograph"] .destination-cover');
      await img.evaluate((el: HTMLImageElement) => el.decode());
      const current = new URL(await img.evaluate((el: HTMLImageElement) => el.currentSrc));
      expect(current.searchParams.get('q')).toBe('45');
      expect(Number(current.searchParams.get('w'))).toBeLessThanOrEqual(1080);
      expect(heroRequests).toEqual([current.href]);
      page.off('request', listener);
    }
    await context.close();
  } finally {
    await browser.close();
  }
});

test('Living Atlas and States preserve exact scroll and history across destination departures', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });

  // 1. Cold-loaded Living Atlas fragment + scroll -> Cherrapunji -> Back -> Forward
  await page.goto('/living-atlas#record-cherrapunji-places');
  const atlasLink = page.locator('#record-cherrapunji-places a[href="/destinations/cherrapunji"]');
  await atlasLink.scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  const coldBefore = await page.evaluate(() => Math.round(window.scrollY));
  await atlasLink.click();
  await expect(page.locator('.destination-hero h1')).toContainText('Cherrapunji');
  await page.goBack();
  await expect(atlasLink).toBeVisible();
  await expect.poll(() => page.evaluate((top) => Math.abs(Math.round(window.scrollY) - top), coldBefore)).toBeLessThanOrEqual(2);
  await page.goForward();
  await expect(page.locator('.destination-hero h1')).toContainText('Cherrapunji');

  // 2. Soft-selected Living Atlas marker -> scroll -> Cherrapunji -> Back
  await page.goto('/living-atlas');
  const placesDisclosure = page.locator('details').filter({ has: page.locator('.atlas-place-index') }).locator('summary').first();
  await placesDisclosure.click();
  await page.locator('.atlas-place-index a[href="#record-cherrapunji-places"]').click();
  await placesDisclosure.click();
  await atlasLink.scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  const softBefore = await page.evaluate(() => Math.round(window.scrollY));
  await atlasLink.click();
  await expect(page.locator('.destination-hero h1')).toContainText('Cherrapunji');
  await page.goBack();
  await expect(page).toHaveURL(/\/living-atlas#record-cherrapunji-places$/);
  await expect(atlasLink).toBeVisible();
  await expect.poll(() => page.evaluate((top) => Math.abs(Math.round(window.scrollY) - top), softBefore)).toBeLessThanOrEqual(2);

  // 3. States -> Alleppey -> Back preserves scroll
  await page.goto('/states/kerala');
  const stateLink = page.locator('main a[href="/destinations/alleppey"]').first();
  await stateLink.scrollIntoViewIfNeeded();
  const stateBefore = await page.evaluate(() => Math.round(window.scrollY));
  await stateLink.click();
  await expect(page.locator('.destination-hero h1')).toContainText('Alleppey');
  await page.goBack();
  await expect.poll(() => page.evaluate((top) => Math.abs(Math.round(window.scrollY) - top), stateBefore)).toBeLessThanOrEqual(2);
});

test('Phase 8D.5C-R four-stage arrival coordinates Explore passage, masked photo transition, kinetic typography, and clean Back/reduced-motion', async ({ page, browser }) => {
  const errors: string[] = [];
  page.on('pageerror', (err) => errors.push(err.message));
  await page.setViewportSize({ width: 1440, height: 900 });

  // Stage 1 -> 2 -> 3 -> 4 from Explore across all three published destinations
  for (const id of ['ladakh', 'alleppey', 'cherrapunji'] as const) {
    await page.goto(`/explore?q=${id}`);
    const card = page.locator(`[data-result-id="${id}"]`);
    await card.locator('img').evaluate((img: HTMLImageElement) => img.decode());
    await card.click();
    await expect(page.locator('.destination-hero h1')).toContainText(
      id === 'ladakh' ? 'Ladakh' : id === 'alleppey' ? 'Alleppey' : 'Cherrapunji',
    );
    const destHero = page.locator('.destination-hero');
    await expect(destHero.locator('.dest-space-veil')).toBeAttached();
    await expect(destHero).toHaveAttribute('data-arrival-stage', /^(passage|entering|typography)$/);
    await expect(destHero).toHaveAttribute('data-arrival-stage', 'settled', { timeout: 3000 });
    await expect(destHero.locator('.destination-title-line')).toHaveCSS('opacity', '1');
    // Verify ViewTransition target img matches frame bounds without overflow/crop jump
    const bounds = await page.evaluate(() => {
      const f = document.querySelector('.dest-hero-frame')!.getBoundingClientRect();
      const i = document.querySelector('img.destination-cover')!.getBoundingClientRect();
      return { dx: Math.abs(i.left - f.left), dw: Math.abs(i.width - f.width), dh: Math.abs(i.height - f.height) };
    });
    expect(bounds.dx).toBeLessThan(1);
    expect(bounds.dw).toBeLessThan(1);
    expect(bounds.dh).toBeLessThan(1);
  }
  const hero = page.locator('.destination-hero');

  // Verify zero aspect-ratio stretching across hero scroll
  for (const pos of [0, 240, 480, 720]) {
    await page.evaluate((y) => window.scrollTo(0, y), pos);
    const ratios = await page.evaluate(() => {
      const frame = document.querySelector('.dest-hero-frame')!.getBoundingClientRect();
      const img = document.querySelector('img.destination-cover')!.getBoundingClientRect();
      return {
        frameRatio: frame.width / Math.max(1, frame.height),
        imgRatio: img.width / Math.max(1, img.height),
      };
    });
    expect(Math.abs(ratios.imgRatio - ratios.frameRatio)).toBeLessThan(0.001);
  }
  await page.evaluate(() => window.scrollTo(0, 0));

  // Direct entry runs masked aperture + kinetic typography and interrupts cleanly on scroll
  await page.goto('/destinations/alleppey');
  await expect(page.locator('.destination-hero h1')).toContainText('Alleppey');
  await page.evaluate(() => window.scrollTo(0, 260));
  await expect(page.locator('.destination-hero')).toHaveAttribute('data-arrival-stage', 'settled', { timeout: 1500 });

  // Destination -> Destination & Back skips replay
  await page.locator('.dest-continue a[href="/destinations/cherrapunji"]').click();
  await expect(page.locator('.destination-hero h1')).toContainText('Cherrapunji');
  await expect(page.locator('.destination-hero')).toHaveAttribute('data-arrival-stage', 'settled', { timeout: 3000 });
  await page.goBack();
  await expect(page.locator('.destination-hero h1')).toContainText('Alleppey');
  await expect(page.locator('.destination-hero')).toHaveAttribute('data-arrival-stage', 'settled', { timeout: 1000 });
  expect(errors).toEqual([]);

  // Reduced motion resolves immediately with no animation
  const reducedCtx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'reduce',
  });
  const reducedPage = await reducedCtx.newPage();
  await reducedPage.goto('/destinations/cherrapunji');
  await expect(reducedPage.locator('.destination-hero h1')).toContainText('Cherrapunji');
  await expect(reducedPage.locator('.destination-hero')).toHaveAttribute('data-arrival-stage', 'settled');
  await expect(reducedPage.locator('.destination-title-line')).toHaveCSS('opacity', '1');
  await expect(reducedPage.locator('.destination-title-line')).toHaveCSS('transform', 'none');
  await reducedCtx.close();
});
test('a field plate opens from its visible frame and keeps controls available during the cut', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/destinations/ladakh');
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'on');
  const opener = page.locator('.gallery-trigger').first();
  await opener.evaluate(element => element.scrollIntoView({ block: 'center', behavior: 'instant' }));
  const state = await opener.evaluate(async element => {
    (element as HTMLButtonElement).click();
    await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
    const plate = document.querySelector('.gallery-lightbox-image');
    return plate?.getAnimations().length;
  });
  expect(state).toBe(1);
  await expect(page.getByRole('button', { name: 'Close image viewer' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(opener).toBeFocused();

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'off');
  await opener.press('Enter');
  expect(await page.locator('.gallery-lightbox-image').evaluate(element => element.getAnimations().length)).toBe(0);
});
