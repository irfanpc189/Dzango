import { devices, expect, test, type Page, type Route } from '@playwright/test';

async function setupFirstGalleryRequest(page: Page, accept: (route: Route) => Promise<void>) {
  await page.goto('/destinations/cherrapunji');
  const opener = page.locator('.gallery-trigger').first();
  await opener.scrollIntoViewIfNeeded();
  const thumbnail = await opener.locator('img').evaluate(async image => {
    await (image as HTMLImageElement).decode();
    return (image as HTMLImageElement).currentSrc;
  });
  const candidate = new URL(thumbnail);
  await page.route('**/_next/image?*', route => {
    const requested = new URL(route.request().url());
    return requested.searchParams.get('url') === candidate.searchParams.get('url') &&
      Number(requested.searchParams.get('w')) > Number(candidate.searchParams.get('w'))
      ? accept(route)
      : route.continue();
  });
  return { opener, thumbnail };
}

test('CIN-001 carries the decoded thumbnail while the first full-size plate loads', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  let release!: () => void;
  const ready = new Promise<void>(resolve => { release = resolve; });
  const { opener, thumbnail } = await setupFirstGalleryRequest(page, async route => {
    await ready;
    await route.continue().catch(() => {});
  });
  try {
    await opener.click();
    const viewer = page.getByRole('dialog', { name: 'Image viewer' });
    await expect(viewer.locator('.lightbox-thumbnail')).toHaveAttribute('src', thumbnail);
    await expect(viewer.locator('.lightbox-thumbnail')).toBeVisible();
    await expect(viewer.getByRole('status')).toHaveText('Loading full-size photograph…');
    await expect(viewer.locator('[data-full-plate]')).toBeHidden();
    release();
    await expect(viewer.locator('.lightbox-thumbnail')).toHaveCount(0);
    await expect(viewer.getByRole('img')).toBeVisible();
    await expect(viewer.getByRole('status')).toHaveCount(0);
    await page.keyboard.press('Escape');
    await expect(opener).toBeFocused();
  } finally { release(); }
});

test('CIN-002 announces an initial decode failure and permits Escape', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const { opener } = await setupFirstGalleryRequest(page, route => route.abort());
  await opener.click();
  const viewer = page.getByRole('dialog', { name: 'Image viewer' });
  await expect(viewer.getByRole('status')).toContainText('The full-size photograph could not load');
  await expect(viewer.locator('.lightbox-thumbnail')).toBeVisible();
  await expect(viewer.locator('[data-full-plate]')).toBeHidden();
  await expect(viewer.getByRole('button', { name: 'Close image viewer' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(viewer).toHaveCount(0);
  await expect(opener).toBeFocused();
  await expect(page.locator('main')).not.toHaveAttribute('inert', '');
});

test('CIN-003 releases Explore menu and scroll lock on same-page Back', async ({ page }) => {
  await page.goto('/explore');
  await page.locator('#explore-sort').selectOption('name');
  await expect(page).toHaveURL(/sort=name/);
  await page.getByRole('button', { name: 'Open menu' }).click();
  await expect(page.locator('main')).toHaveAttribute('inert', '');
  await page.goBack();
  await expect(page).toHaveURL(/\/explore$/);
  await expect(page.getByRole('dialog', { name: 'Site navigation' })).toHaveCount(0);
  await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden');
  await expect(page.locator('main')).toBeFocused();
});

test('CIN-003 restores the Atlas record focus on fragment Back', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ ...devices['Pixel 7'], baseURL, viewport: { width: 390, height: 844 } });
  try {
    const page = await context.newPage();
    await page.goto('/living-atlas');
    await page.getByRole('navigation', { name: 'Arrival map' }).getByRole('link', { name: 'Alleppey' }).tap();
    const places = page.locator('#record-alleppey-places');
    await places.getByRole('link', { name: 'Nature' }).tap();
    await expect(page).toHaveURL(/#record-alleppey-nature$/);
    await page.getByRole('button', { name: 'Open menu' }).tap();
    await page.goBack();
    await expect(page).toHaveURL(/#record-alleppey-places$/);
    await expect(page.getByRole('dialog', { name: 'Site navigation' })).toHaveCount(0);
    await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden');
    await expect(places).toBeFocused();
  } finally { await context.close(); }
});

test('CIN-004 uses native mobile menu links with JavaScript disabled', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ ...devices['Pixel 7'], baseURL, viewport: { width: 320, height: 640 }, javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto('/explore', { waitUntil: 'domcontentloaded' });
    await expect(page.getByRole('button', { name: 'Open menu' })).toBeHidden();
    await page.locator('.site-menu-fallback summary').tap();
    await page.getByRole('navigation', { name: 'Site navigation' }).getByRole('link', { name: 'States' }).tap();
    await expect(page).toHaveURL(/\/states$/);
  } finally { await context.close(); }
});

test('CIN-007 uses the existing readable dark-surface label color in the menu', async ({ page }) => {
  await page.goto('/explore');
  await page.getByRole('button', { name: 'Open menu' }).click();
  const contrast = await page.locator('.menu-overlay').evaluate(dialog => {
    const label = dialog.querySelector('.eyebrow')!;
    const luma = (color: string) => color.match(/[\d.]+/g)!.slice(0, 3)
      .map(value => Number(value) / 255)
      .map(value => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4)
      .reduce((sum, value, index) => sum + value * [0.2126, 0.7152, 0.0722][index], 0);
    const colors = [luma(getComputedStyle(label).color), luma(getComputedStyle(dialog).backgroundColor)];
    return (Math.max(...colors) + 0.05) / (Math.min(...colors) + 0.05);
  });
  expect(contrast).toBeGreaterThanOrEqual(4.5);
});

test('CIN-009 identifies the Explore photo passage before the Ladakh arrival', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ ...devices['Pixel 7'], baseURL, viewport: { width: 390, height: 844 } });
  try {
    const page = await context.newPage();
    await page.addInitScript(() => {
      const start = document.startViewTransition.bind(document);
      document.startViewTransition = (...args: Parameters<typeof start>) => {
        const transition = start(...args);
        if (transition.types.has('explore-passage')) {
          void transition.ready.then(() => {
            const photograph = document.getAnimations().some(animation =>
              (animation.effect as KeyframeEffect | null)?.pseudoElement?.includes('explore-photo-ladakh'),
            );
            if (photograph) document.documentElement.dataset.sharedPlate = 'ladakh';
          }, () => {});
        }
        return transition;
      };
      const recordPassage = () => {
        if (document.querySelector('.destination-hero[data-arrival-stage="passage"]')) {
          document.documentElement.dataset.ladakhArrival = 'passage';
        }
        if (document.querySelector('[data-preparing-layout]')) {
          document.documentElement.dataset.preparedDistantChapters = 'true';
        }
      };
      new MutationObserver(recordPassage).observe(document, {
        childList: true, subtree: true, attributes: true, attributeFilter: ['data-arrival-stage', 'data-preparing-layout'],
      });
    });
    await page.goto('/explore');
    const root = page.locator('html');
    await expect(root).toHaveAttribute('data-motion', 'on');
    await page.locator('.discovery-frame img').evaluate(image => (image as HTMLImageElement).decode());
    await page.getByRole('link', { name: 'Read chapter: Ladakh' }).tap();
    await expect(page).toHaveURL(/\/destinations\/ladakh$/);
    await expect(root).toHaveAttribute('data-ladakh-arrival', 'passage');
    await expect(root).toHaveAttribute('data-shared-plate', 'ladakh');
    await expect(root).toHaveAttribute('data-prepared-distant-chapters', 'true');
    await page.locator('.ladakh-index a[href="#ladakh-plates"]').tap();
    await expect(page).toHaveURL(/#ladakh-plates$/);
    await expect(page.locator('[data-preparing-layout]')).toHaveCount(0);
    await expect(page.locator('#ladakh-plates')).toBeFocused();
  } finally { await context.close(); }
});
test('script-disabled discovery uses native destination, region and gallery links', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  try {
    const page = await context.newPage();
    await page.goto('/explore');
    await expect(page.getByRole('search')).toBeHidden();
    await expect(page.getByRole('button', { name: 'Filters' })).toBeHidden();
    await expect(page.getByRole('group', { name: 'Preview a destination' })).toBeHidden();
    await page.getByRole('link', { name: 'Browse results' }).click();
    await expect(page).toHaveURL(/#explore-results$/);
    await expect(page.getByRole('navigation', { name: 'Expedition chapters' }).getByRole('link')).toHaveCount(36);

    await page.goto('/states');
    await expect(page.getByRole('search', { name: 'Find a region' })).toBeHidden();
    const directory = page.locator('details.region-direct');
    await directory.locator('summary').click();
    await expect(directory.getByRole('link')).toHaveCount(36);
    await directory.getByRole('link', { name: 'Kerala', exact: true }).click();
    await expect(page).toHaveURL('/states/kerala');

    await page.goto('/destinations/ladakh');
    const photo = page.getByRole('link', { name: /^View photo: Nubra Valley/ });
    const url = await photo.getAttribute('href');
    expect(url).toMatch(/^\/destination\//);
    const response = page.waitForResponse(result => new URL(result.url()).pathname === url);
    await photo.click();
    expect((await response).status()).toBe(200);
    await expect(page).toHaveURL(url!);
  } finally {
    await context.close();
  }
});

test('script-disabled Credits preserves attribution and bounds image requests', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  try {
    const page = await context.newPage();
    const imageRequests = new Set<string>();
    page.on('request', request => {
      if (new URL(request.url()).pathname === '/_next/image') imageRequests.add(request.url());
    });
    await page.goto('/credits');
    const cards = page.locator('.credit-card[id]');
    expect(await cards.count()).toBeGreaterThan(350);
    await cards.last().locator('xpath=ancestor::details/summary').click();
    await expect(cards.last().getByRole('link').first()).toBeVisible();
    await cards.last().scrollIntoViewIfNeeded();
    expect(imageRequests.size).toBe(0);
  } finally {
    await context.close();
  }
});

test('Credits search includes filmmakers and loads a responsive photograph only by request', async ({ page }) => {
  await page.goto('/credits');
  const search = page.getByRole('searchbox');
  await search.fill('Kanishk Gupta');
  await expect(page.locator('[data-film-credit]').first()).toBeVisible();
  await search.fill('Mai fotography');
  const later = page.locator('.credit-card[id]').first();
  await expect(later).toBeVisible();
  await expect(later.locator('img')).toHaveCount(0);
  await later.getByRole('button', { name: 'Preview photograph' }).click();
  await expect.poll(() => later.locator('img').evaluate((image: HTMLImageElement) =>
    image.complete && image.naturalWidth > 1 && new URL(image.currentSrc).pathname === '/_next/image'
  )).toBe(true);
});
