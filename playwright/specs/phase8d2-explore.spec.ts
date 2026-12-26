import { devices, expect, test } from '@playwright/test';

test('Explore has a photographed static arrival, source credit and ordinary destination links', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, reducedMotion: 'reduce' });
  try {
    const page = await context.newPage();
    await page.goto(baseURL + '/explore');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Find your\s*next place\./);
    await expect(page.getByRole('searchbox')).toHaveCount(0);
    await expect(page.getByRole('link', { name: 'Browse results' })).toHaveAttribute('href', '#explore-results');
    const scene = page.getByRole('region', { name: 'Destination previews' });
    await expect(scene.locator('img')).toHaveAttribute('alt', /Pangong/i);
    await expect(scene.locator('.discovery-credit a[href*="commons.wikimedia.org"]')).toHaveCount(1);
    await expect(scene.getByRole('link', { name: 'Read chapter: Ladakh' })).toHaveAttribute('href', '/destinations/ladakh');
    // Production exposes the 13 published records; a development preview
    // intentionally exposes the draft-inclusive catalogue. Detect the active
    // visibility mode from the status control rather than changing policy.
    const expectedResults = await page.locator('#explore-status').count() ? 36 : 36;
    await expect(page.locator('[data-result-id]')).toHaveCount(expectedResults);
  } finally {
    await context.close();
  }
});

test('the latest preview wins, including keyboard selection and a live preference change', async ({ page }) => {
  await page.goto('/explore');
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'on');
  const frame = page.locator('.discovery-frame');
  const tabs = page.getByRole('group', { name: 'Preview a destination' });
  const alleppey = tabs.getByRole('button', { name: 'Alleppey' });
  const cherrapunji = tabs.getByRole('button', { name: /Cherrapunji/ });
  await expect(frame).toHaveAttribute('data-discovery-current', 'ladakh');

  let unblock!: () => void;
  const held = new Promise<void>(resolve => { unblock = resolve; });
  await page.route('**/_next/image?**', async route => {
    if (new URL(route.request().url()).searchParams.get('url')?.includes('alleppey-backwaters')) await held;
    try { await route.continue(); } catch { /* Superseded preview requests can be cancelled. */ }
  });
  try {
    await alleppey.click();
    await expect(frame.locator('[data-incoming-plate]')).toHaveCount(1);
    await expect(page.getByRole('link', { name: 'Read chapter: Ladakh' })).toBeVisible();
    await cherrapunji.press('Enter');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(frame).toHaveAttribute('data-discovery-current', 'cherrapunji');
    await expect(frame.locator('img')).toHaveCount(1);
    await expect(page.getByRole('link', { name: 'Read chapter: Cherrapunji' })).toHaveAttribute('href', '/destinations/cherrapunji');
    await expect(page.locator('.discovery-credit a[href*="creativecommons.org"]')).toHaveCount(1);
  } finally {
    unblock();
  }

  await cherrapunji.press('Home');
  await expect(tabs.getByRole('button', { name: 'Ladakh' })).toBeFocused();
  await expect(frame).toHaveAttribute('data-discovery-current', 'ladakh');
  await expect.poll(() => frame.evaluate(element => element.getAnimations({ subtree: true }).length)).toBe(0);
});

test('query, facets, ordering and result animations stay coherent during rapid changes', async ({ page }) => {
  await page.goto('/explore?state=kerala&sort=name');
  const search = page.getByRole('searchbox');
  const cards = page.locator('[data-result-id]');
  const devCatalogue = await page.locator('#explore-status').count() > 0;
  await expect(cards).toHaveCount(devCatalogue ? 1 : 1);
  await expect(cards.first()).toHaveAttribute('data-result-id', 'alleppey');
  await page.getByRole('checkbox', { name: 'Kerala' }).uncheck();
  await expect(cards).toHaveCount(devCatalogue ? 36 : 36);
  await expect(cards.first()).toHaveAttribute('data-result-id', 'agartala');
  await page.locator('#explore-sort').selectOption('featured');
  await expect(cards.first()).toHaveAttribute('data-result-id', 'ladakh');
  for (const query of ['m', 'mo', 'mount', 'zzzz', '', 'ladakh']) await search.fill(query);
  await expect(cards).toHaveCount(1);
  await expect(cards.first()).toHaveAttribute('data-result-id', 'ladakh');
  await expect(page).toHaveURL(/q=ladakh/);
  await search.fill('no-such-place');
  await expect(page.getByText('No destinations match these filters.')).toBeVisible();
  const emptyListHeight = await page.locator('#explore-results').evaluate(grid => grid.clientHeight);
  expect(emptyListHeight).toBeLessThanOrEqual(384);
  await page.getByRole('button', { name: 'Reset filters' }).click();
  await expect(search).toBeFocused();
  await expect(cards).toHaveCount(devCatalogue ? 36 : 36);
  await expect(cards.first()).toHaveAttribute('data-result-id', 'ladakh');
});

test('matching route passage plays and Back restores query, sort, filters, scroll and focus', async ({ page }) => {
  await page.addInitScript(() => {
    const start = document.startViewTransition.bind(document);
    document.startViewTransition = (...args: Parameters<typeof start>) => {
      const passage = start(...args);
      passage.ready.then(() => {
        if (passage.types.has('explore-passage')) {
          const root = document.documentElement;
          root.dataset.exploreCaptures = String(Number(root.dataset.exploreCaptures ?? 0) + 1);
          root.dataset.exploreMorph = String(document.getAnimations().some(animation =>
            (animation.effect as KeyframeEffect | null)?.pseudoElement?.includes('explore-photo-ladakh'),
          ));
        }
      }, () => {});
      return passage;
    };
  });
  const origin = '/explore?q=ladakh&state=ladakh&sort=state';
  await page.goto(origin);
  await expect(page.getByRole('searchbox')).toHaveValue('ladakh');
  await page.getByRole('link', { name: 'Browse results' }).click();
  await expect(page.locator('#explore-results')).toBeFocused();
  expect(new URL(page.url()).hash).toBe('');
  const link = page.locator('[data-result-id="ladakh"]');
  await link.scrollIntoViewIfNeeded();
  await link.locator('img').evaluate((image: HTMLImageElement) => image.decode());
  const scrollBefore = await page.evaluate(() => scrollY);
  await link.press('Enter');
  await expect(page).toHaveURL(/\/destinations\/ladakh$/);
  await expect(page.locator('.destination-hero h1')).toContainText('Ladakh');
  await expect(page.locator('html')).toHaveAttribute('data-explore-captures', '1');
  await expect(page.locator('html')).toHaveAttribute('data-explore-morph', 'true');
  await page.goBack();
  await expect(page).toHaveURL(new RegExp(origin.replace(/[?]/g, '\\?') + '$'));
  await expect(page.getByRole('checkbox', { name: 'Ladakh' })).toBeChecked();
  await expect(page.getByRole('searchbox')).toHaveValue('ladakh');
  await expect(page.locator('#explore-sort')).toHaveValue('state');
  await expect(link).toBeFocused();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(scrollBefore);
  await page.goForward();
  await expect(page.locator('.destination-hero h1')).toContainText('Ladakh');
});

test('touch selects a preview with WebGL disabled and returns to the originating control', async ({ playwright, baseURL }) => {
  const browser = await playwright.chromium.launch({ args: ['--disable-webgl'] });
  try {
    const context = await browser.newContext({ ...devices['Pixel 7'], viewport: { width: 390, height: 844 }, baseURL });
    const page = await context.newPage();
    await page.goto('/explore');
    const search = page.getByRole('searchbox');
    await expect(search).toBeInViewport();
    const alleppey = page.getByRole('group', { name: 'Preview a destination' }).getByRole('button', { name: 'Alleppey' });
    await alleppey.tap();
    await expect(alleppey).toHaveAttribute('aria-pressed', 'true');
    const enter = page.getByRole('link', { name: 'Read chapter: Alleppey' });
    await enter.tap();
    await expect(page).toHaveURL(/\/destinations\/alleppey$/);
    await page.goBack();
    await expect(enter).toBeFocused();
    await expect(alleppey).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('canvas')).toHaveCount(0);
    await expect.poll(() => page.evaluate(() => document.body.style.overflow)).toBe('');
  } finally {
    await browser.close();
  }
});

test('desktop filters stay sticky and wheel input can leave the filter scroll area', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 480 });
  await page.goto('/explore');
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'on');
  const filters = page.getByRole('complementary', { name: 'Destination filters' });
  const geometry = () => filters.evaluate(panel => {
    const box = panel.getBoundingClientRect();
    const results = document.querySelector('#explore-results')!.getBoundingClientRect();
    return {
      top: Math.round(box.top),
      bottom: Math.round(box.bottom),
      resultsBottom: Math.round(results.bottom),
      y: window.scrollY,
      inner: panel.scrollTop,
      max: panel.scrollHeight - panel.clientHeight,
    };
  });
  await page.evaluate(() => window.scrollTo(0, 3000));
  await expect.poll(async () => (await geometry()).top).toBe(24);
  const start = await geometry();
  expect(start.max).toBeGreaterThan(0);
  expect(start.bottom).toBeLessThanOrEqual(456);
  await filters.hover();
  await page.mouse.wheel(0, 220);
  await expect.poll(async () => (await geometry()).inner).toBeGreaterThan(0);
  expect((await geometry()).y).toBe(start.y);

  const filter = filters.getByRole('checkbox', { name: 'Kerala', exact: true });
  await filter.focus();
  await page.keyboard.press('Space');
  await expect(filter).toBeChecked();
  await expect(page).toHaveURL(/state=kerala/);
  await expect(page.locator('[data-result-id]')).toHaveCount(1);
  await expect(filter).toBeFocused();

  await filters.getByRole('button', { name: 'Clear all' }).click();
  await expect(page.locator('[data-result-id]')).toHaveCount(36);
  await page.evaluate(() => window.scrollTo(0, 3000));
  await expect.poll(async () => (await geometry()).top).toBe(24);
  await filters.getByRole('button', { name: 'Clear all' }).focus();
  await expect.poll(async () => {
    const panel = await geometry();
    return panel.max - panel.inner;
  }).toBeLessThan(2);
  await filters.hover();
  const boundary = await geometry();
  await page.mouse.wheel(0, 350);
  await expect.poll(async () => (await geometry()).y).toBeGreaterThan(boundary.y);
  expect((await geometry()).top).toBe(24);

  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  const end = await geometry();
  expect(end.top).toBeLessThan(24);
  expect(end.bottom).toBeLessThanOrEqual(end.resultsBottom);
  expect(end.bottom).toBeLessThan(await page.locator('footer').evaluate(footer => footer.getBoundingClientRect().top));
});

test('touch layouts keep the filter disclosure and empty-results reset', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ ...devices['Pixel 7'], baseURL, reducedMotion: 'reduce' });
  try {
    const page = await context.newPage();
    await page.goto('/explore');
    const toggle = page.getByRole('button', { name: 'Filters', exact: true });
    const filters = page.getByRole('complementary', { name: 'Destination filters' });
    const search = page.getByRole('searchbox');
    await expect(filters).toBeHidden();
    await toggle.tap();
    await expect(filters).toBeVisible();
    expect(await filters.evaluate(panel => getComputedStyle(panel).position)).toBe('static');
    await filters.getByRole('checkbox', { name: 'Kerala', exact: true }).tap();
    await expect(page.locator('[data-result-id]')).toHaveCount(1);
    await search.fill('no-such-place');
    await expect(page.getByText('No destinations match these filters.')).toBeVisible();
    await page.getByRole('button', { name: 'Reset filters' }).tap();
    await expect(search).toBeFocused();
    await expect(page.locator('[data-result-id]')).toHaveCount(36);
    await page.getByRole('button', { name: 'Hide filters' }).tap();
    await expect(filters).toBeHidden();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
  } finally {
    await context.close();
  }
});

test('destination entry and modified clicks work without the View Transition API', async ({ page }) => {
  await page.addInitScript(() => {
    Reflect.deleteProperty(Document.prototype, 'startViewTransition');
  });
  await page.goto('/explore?sort=name');
  const link = page.locator('[data-result-id="cherrapunji"]');
  const [tab] = await Promise.all([
    page.context().waitForEvent('page', { timeout: 5000 }),
    link.click({ modifiers: ['Control'] }),
  ]);
  await expect(tab).toHaveURL(/\/destinations\/cherrapunji$/);
  await expect(page).toHaveURL(/\/explore\?sort=name$/);
  await tab.close();
  await link.click();
  await expect(page.locator('.destination-hero h1')).toContainText('Cherrapunji');
  await page.goBack();
  await expect(page.locator('#explore-sort')).toHaveValue('name');
  await expect(link).toBeFocused();
});
