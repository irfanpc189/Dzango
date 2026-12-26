import { devices, expect, test, type Page } from '@playwright/test';

const atlas = '/living-atlas';
const viewports = [[1920, 1080], [1440, 900], [1280, 800], [1024, 768], [768, 1024], [430, 932], [390, 844], [360, 800], [320, 640]];

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
  page.on('requestfailed', (request) => {
    if (request.failure()?.errorText !== 'net::ERR_ABORTED') errors.push(`${request.url()} ${request.failure()?.errorText}`);
  });
  page.on('response', (response) => { if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`); });
  return errors;
}

test('atlas geometry, photograph loading, and marker targets at all nine viewports', async ({ page }) => {
  const errors = collectErrors(page);
  for (const [width, height] of viewports) {
    await page.setViewportSize({ width, height });
    const response = await page.goto(atlas);
    expect(response?.status()).toBe(200);
    await expect(page.locator('.atlas-record:visible')).toHaveCount(1);
    await page.locator('.atlas-arrival-photo img').evaluate((image: HTMLImageElement) => image.decode());
    await page.locator('#record-ladakh-places img').scrollIntoViewIfNeeded();
    await page.locator('#record-ladakh-places img').evaluate((image: HTMLImageElement) => image.decode());

    const layout = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth - innerWidth,
      gutters: Array.from(document.querySelectorAll('.atlas-arrival-frame, .atlas-field-lead')).map((item) => item.getBoundingClientRect().left),
      targets: Array.from(document.querySelectorAll('.atlas-marker')).filter((item) => item.getClientRects().length).map((item) => {
        const rect = item.getBoundingClientRect();
        const map = item.parentElement!.getBoundingClientRect();
        const point = item.querySelector('i')!.getBoundingClientRect();
        const midpoint = document.elementFromPoint(point.x + point.width / 2, point.y + point.height / 2);
        return { width: rect.width, height: rect.height, withinMap: rect.left >= map.left - 1 && rect.right <= map.right + 1,
          hittable: point.top < 0 || point.bottom > innerHeight || midpoint?.closest('.atlas-marker')?.parentElement === item.parentElement };
      }),
    }));
    expect(layout.overflow, `${width} × ${height}`).toBe(0);
    expect(layout.gutters.every((gutter) => gutter >= 19)).toBe(true);
    expect(layout.targets).toHaveLength(72);
    for (const target of layout.targets) expect(target).toMatchObject({ height: 44, withinMap: true, hittable: true });
    expect(layout.targets.every((target) => target.width >= 44)).toBe(true);

    await page.goto(`${atlas}#record-cherrapunji-nature`);
    const title = page.getByRole('heading', { name: 'Cherrapunji', exact: true });
    await expect(title).toBeVisible();
    const right = await title.evaluate((element) => {
      const range = document.createRange();
      range.selectNodeContents(element);
      return range.getBoundingClientRect().right;
    });
    expect(right, `Long field heading at ${width} × ${height}`).toBeLessThanOrEqual(width);
  }
  expect(errors).toEqual([]);
});

test('dense map markers offer individually selectable nearby places with touch and keyboard', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ ...devices['Pixel 7'], viewport: { width: 390, height: 844 }, baseURL, reducedMotion: 'reduce' });
  try {
    const page = await context.newPage();
    await page.goto(atlas);
    await expect(page.locator('.living-atlas')).toHaveAttribute('data-atlas-pointer', '');
    const map = page.getByRole('navigation', { name: 'Arrival map' });
    const gangtok = map.getByRole('link', { name: 'Gangtok' });
    const darjeeling = map.getByRole('link', { name: 'Darjeeling' });
    await gangtok.scrollIntoViewIfNeeded();
    const [a, b] = await Promise.all([gangtok.locator('i').boundingBox(), darjeeling.locator('i').boundingBox()]);
    expect(a && b).toBeTruthy();
    if (!a || !b) return;
    const x = (a.x + a.width / 2 + b.x + b.width / 2) / 2;
    const y = (a.y + a.height / 2 + b.y + b.height / 2) / 2;
    await page.touchscreen.tap(x, y);
    const dialog = page.getByRole('dialog', { name: 'Choose a nearby place' });
    await expect(dialog.getByRole('button', { name: 'Darjeeling' })).toBeVisible();
    await expect(dialog.getByRole('button', { name: 'Gangtok' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
    await page.touchscreen.tap(x, y);
    await dialog.getByRole('button', { name: 'Darjeeling' }).tap();
    await expect(page.locator('#record-darjeeling-places')).toBeFocused();
  } finally { await context.close(); }
});

test('keyboard map, lens, and return share selection and restore visible focus', async ({ page }) => {
  await page.goto(atlas);
  const index = page.getByRole('link', { name: 'Find a place' });
  await index.focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#field-index$/);
  const pin = page.getByRole('navigation', { name: 'Places map', exact: true }).getByRole('link', { name: 'Cherrapunji' });
  await pin.focus();
  await expect(pin).toBeFocused();
  await expect(pin).toHaveCSS('outline-style', 'solid');
  await page.keyboard.press('Enter');
  const places = page.locator('#record-cherrapunji-places');
  await expect(places).toBeFocused();
  await expect(places.getByRole('heading', { name: 'A crossing grown from roots' })).toBeVisible();
  await places.getByRole('link', { name: 'Nature' }).focus();
  await page.keyboard.press('Enter');
  const nature = page.locator('#record-cherrapunji-nature');
  await expect(nature.getByRole('link', { name: 'Nature', exact: true })).toBeFocused();
  await expect(nature.getByRole('link', { name: 'Nature', exact: true })).toHaveAttribute('aria-current', 'true');
  await expect(nature.getByRole('heading', { name: 'Where the plateau falls away' })).toBeVisible();
  await nature.getByRole('link', { name: 'Back to the map' }).focus();
  await page.keyboard.press('Enter');
  const selected = page.getByRole('navigation', { name: 'Nature place index' }).getByRole('link', { name: 'Cherrapunji' });
  await expect(selected).toBeFocused();
  await expect(selected).toHaveAttribute('aria-current', 'location');
  await expect(selected).toHaveCSS('outline-style', 'solid');
  await expect(nature).toBeVisible();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#record-alleppey-nature$/);
  await page.goBack();
  await expect(page).toHaveURL(/#map-cherrapunji-nature$/);
  await expect(selected).toHaveAttribute('aria-current', 'location');
  await page.reload();
  await expect(nature).toBeVisible();
  await nature.getByRole('link', { name: /Read the Cherrapunji.* story/ }).click();
  await expect(page).toHaveURL(/\/destinations\/cherrapunji$/);
  await page.goBack();
  await expect(nature).toBeVisible();
});

test('all six field observations use their cleared photo and individual source and license', async ({ page }) => {
  const errors = collectErrors(page);
  const observations = [
    ['ladakh', 'places', 'Hanasikkar'], ['ladakh', 'nature', 'Shri 4545'],
    ['cherrapunji', 'places', 'PJeganathan'], ['cherrapunji', 'nature', 'Vikramjit Kakati'],
    ['alleppey', 'places', 'Mohanrangaphotography'], ['alleppey', 'nature', 'Bibin das'],
  ];
  await page.goto('/');
  await page.getByRole('link', { name: /Open the Living Atlas/ }).click();
  for (const [site, lens, creator] of observations) {
    await page.goto(`${atlas}#record-${site}-${lens}`);
    const record = page.locator(`#record-${site}-${lens}`);
    const plate = record.locator('img');
    await expect(record).toBeVisible();
    await plate.scrollIntoViewIfNeeded();
    await plate.evaluate((image: HTMLImageElement) => image.decode());
    await expect(plate).toHaveAttribute('alt', /\S.{20}/);
    await expect(record.getByRole('link', { name: creator })).toHaveAttribute('href', /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
    await expect(record.getByRole('link', { name: /CC BY-SA/ })).toHaveAttribute('href', /^https:\/\/creativecommons\.org/);
  }
  expect(errors).toEqual([]);
});

test('native map and lens links remain readable with JavaScript disabled', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  try {
    const page = await context.newPage();
    await page.goto(atlas);
    await page.getByRole('navigation', { name: 'Arrival map' }).getByRole('link', { name: 'Alleppey' }).click();
    const places = page.locator('#record-alleppey-places');
    await expect(places.getByRole('heading', { name: 'An evening on the backwaters' })).toBeVisible();
    await places.getByRole('link', { name: 'Nature' }).click();
    const nature = page.locator('#record-alleppey-nature');
    await expect(nature.getByRole('heading', { name: 'Water beside the paddy fields' })).toBeVisible();
    await nature.getByRole('link', { name: 'Back to the map' }).click();
    await expect(nature).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'Nature place index' })).toBeVisible();
  } finally { await context.close(); }
});

test('touch and reduced motion preserve the route without a moving cut or a shifted plate', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ ...devices['Pixel 7'], viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', baseURL });
  try {
    const page = await context.newPage();
    await page.goto(atlas);
    await expect(page.locator('html')).toHaveAttribute('data-motion', 'off');
    await page.locator('.atlas-arrival-photo img').evaluate((img: HTMLImageElement) => img.decode());
    const coverWidths = await page.evaluate(() => performance.getEntriesByType('resource')
      .filter(({ name }) => name.includes('/_next/image') && name.includes('pangong-tso-ladakh'))
      .map(({ name }) => new URL(name).searchParams.get('w')));
    expect(coverWidths).toEqual(['1080']);
    await page.getByRole('navigation', { name: 'Arrival map' }).getByRole('link', { name: 'Ladakh' }).tap();
    const places = page.locator('#record-ladakh-places');
    const before = await places.locator('.atlas-plate').boundingBox();
    await places.getByRole('link', { name: 'Nature' }).tap();
    const nature = page.locator('#record-ladakh-nature');
    const after = await nature.locator('.atlas-plate').boundingBox();
    expect([before?.width, before?.height]).toEqual([after?.width, after?.height]);
    expect(await page.locator('.living-atlas').evaluate((root) => root.getAnimations({ subtree: true }).length)).toBe(0);
    await nature.getByRole('link', { name: 'Back to the map' }).tap();
    await expect(page.getByRole('navigation', { name: 'Nature place index' }).getByRole('link', { name: 'Ladakh' })).toBeFocused();
  } finally { await context.close(); }
});

test('scroll moves the arrival planes, and focus and route exit release the prototype motion', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(atlas);
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'on');
  const cover = page.locator('.atlas-arrival-photo');
  await expect(cover).toHaveCSS('animation-name', 'atlas-shoreline');
  const initial = await cover.evaluate((item) => getComputedStyle(item).transform);
  await page.evaluate(() => scrollTo({ top: 380, behavior: 'instant' }));
  await expect.poll(() => cover.evaluate((item) => getComputedStyle(item).transform)).not.toBe(initial);
  await page.locator('.atlas-field-places').getByText('Browse all places').click();
  await page.getByRole('navigation', { name: 'Places place index' }).getByRole('link', { name: 'Alleppey' }).click();
  const plate = page.locator('#record-alleppey-places [data-atlas-plate]');
  await expect.poll(() => plate.evaluate((item) => item.getAnimations().length), { intervals: [20, 35, 50] }).toBe(1);
  await page.locator('#record-alleppey-places .atlas-lenses a').first().focus();
  await expect.poll(() => plate.evaluate((item) => item.getAnimations().length)).toBe(0);

  const delayed = (url: URL) => url.pathname === '/_next/image' && url.searchParams.get('url')?.includes('kuttanad-beauty') === true;
  let releaseImage!: () => void;
  const pending = new Promise<void>((resolve) => { releaseImage = resolve; });
  await page.route(delayed, async (route) => { await pending; await route.continue(); });
  const nature = page.locator('#record-alleppey-nature');
  try {
    const request = page.waitForRequest((event) => delayed(new URL(event.url())));
    await page.locator('#record-alleppey-places').getByRole('link', { name: 'Nature' }).click();
    await request;
    await expect(nature.getByRole('heading', { name: 'Water beside the paddy fields' })).toBeVisible();
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(cover).toHaveCSS('animation-name', 'none');
  } finally { releaseImage(); }
  await nature.locator('img').evaluate((image: HTMLImageElement) => image.decode());
  expect(await nature.evaluate((record) => record.getAnimations({ subtree: true }).length)).toBe(0);
  await nature.getByRole('link', { name: 'Read the Alleppey story' }).click();
  await expect(page.locator('.living-atlas')).toHaveCount(0);
});
