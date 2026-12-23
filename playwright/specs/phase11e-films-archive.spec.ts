import { expect, test } from '@playwright/test';
import { films } from '../../data/films';

const viewports = [
  [1920, 1080], [1440, 900], [1280, 800], [1024, 768],
  [768, 1024], [430, 932], [390, 844], [360, 800], [320, 640],
] as const;

const published = films.filter((f) => f.status === 'published');
const drafts = films.filter((f) => f.status === 'draft');

test('India in Motion serves published films only, isolates all 30 drafts, and appears in sitemap', async ({ page, request }) => {
  expect(published).toHaveLength(6);
  expect(drafts).toHaveLength(30);

  const sitemap = await (await request.get('/sitemap.xml')).text();
  expect(sitemap).toContain('/films</loc>');

  const res = await request.get('/films');
  expect(res.status()).toBe(200);
  const html = await res.text();
  expect(html).toContain('VideoObject');

  for (const draft of drafts) {
    if (draft.media.provider !== 'link') {
      expect(html, `Draft videoId leaked for ${draft.id}`).not.toContain(draft.media.videoId);
    }
    expect(html, `Draft title leaked for ${draft.id}`).not.toContain(draft.title);
  }

  await page.goto('/films');
  await expect(page.getByRole('heading', { name: 'India in Motion', level: 1 })).toBeVisible();
  await expect(page.locator('[data-films-featured="choora-ncf"]')).toBeVisible();
  await expect(page.locator('[data-films-row]')).toHaveCount(6);
  await expect(page.locator('iframe[src*="youtube"]')).toHaveCount(0);

  // Verify JSON-LD structured data strictly matches published films.
  const ld = await page.locator('script[type="application/ld+json"]').first().textContent();
  expect(ld).toBeTruthy();
  const parsed = JSON.parse(ld!);
  const videos = parsed['@graph'].filter((item: { '@type': string }) => item['@type'] === 'VideoObject');
  expect(videos).toHaveLength(6);
});

test('search, category filter, region filter, URL persistence, empty state, and reset work cleanly', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/films');

  const count = page.locator('.films-result-count');
  await expect(count).toHaveText('Showing 6 of 6 documentaries');

  // Category filter
  await page.getByRole('button', { name: /Art & craftsmanship/ }).click();
  await expect(count).toHaveText('Showing 3 of 6 documentaries');
  await expect(page).toHaveURL(/category=craft/);

  // Region filter narrows further
  await page.locator('#films-region').selectOption('kerala');
  await expect(count).toHaveText('Showing 1 of 6 documentaries');
  await expect(page).toHaveURL(/region=kerala/);
  await expect(page.locator('[data-films-row="sewn-boats-kerala"]')).toBeVisible();

  // Direct URL reload restores filters
  await page.reload();
  await expect(count).toHaveText('Showing 1 of 6 documentaries');
  await expect(page.locator('[data-films-row="sewn-boats-kerala"]')).toBeVisible();

  // Search empty state & reset
  await page.locator('#films-search').fill('nonexistent-film-xyz');
  await expect(count).toHaveText('Showing 0 of 6 documentaries');
  await expect(page.locator('.films-empty')).toBeVisible();
  await page.locator('.films-empty').getByRole('button', { name: 'Reset filters' }).click();
  await expect(count).toHaveText('Showing 6 of 6 documentaries');
  await expect(page).toHaveURL(/\/films$/);
});

test('global navigation, homepage entry, and regional continuation link connect to /films', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');

  // Homepage restrained band
  const band = page.locator('.home-films-band');
  await expect(band).toBeVisible();
  await expect(band).toContainText('6 documentaries');
  await expect(band.getByRole('link', { name: /Enter India in Motion/ })).toHaveAttribute('href', '/films');

  // Global header navigation
  await page.locator('nav.nav').getByRole('link', { name: 'Films', exact: true }).click();
  await expect(page).toHaveURL(/\/films$/);
  await expect(page.getByRole('heading', { name: 'India in Motion', level: 1 })).toBeVisible();

  // Go to regional placement and follow continuation back to filtered /films
  await page.goto('/states/jharkhand');
  const cont = page.locator('[data-documentary="sohrai-murals-ichcap"] .film-chapter__archive-link a');
  await expect(cont).toHaveAttribute('href', '/films?region=jharkhand');
  await cont.click();
  await expect(page).toHaveURL(/\/films\?region=jharkhand$/);
  await expect(page.locator('.films-result-count')).toHaveText('Showing 1 of 6 documentaries');
  await expect(page.locator('[data-films-row="sohrai-murals-ichcap"]')).toBeVisible();

  // Back restores regional page
  await page.goBack();
  await expect(page).toHaveURL(/\/states\/jharkhand$/);
});

test('deferred screening modal, rapid switching, keyboard close, focus restore, and route cleanup work', async ({ page }) => {
  const providerRequests: string[] = [];
  await page.route('https://www.youtube-nocookie.com/**', (route) => {
    providerRequests.push(route.request().url());
    return route.fulfill({ contentType: 'text/html', body: '<button>Mock play</button>' });
  });

  await page.goto('/films');
  expect(providerRequests).toEqual([]);

  const firstTrigger = page.locator('[data-films-featured="choora-ncf"]').getByRole('button', { name: 'Play film on YouTube' });
  await firstTrigger.focus();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('button', { name: 'Close film' })).toBeFocused();
  await expect(dialog.locator('iframe')).toHaveAttribute('src', 'https://www.youtube-nocookie.com/embed/9zp16uMcqfU');
  await page.keyboard.press('Escape');
  await expect(page.locator('iframe')).toHaveCount(0);
  await expect(firstTrigger).toBeFocused();

  // Rapid switch to second film
  const secondTrigger = page.locator('[data-films-card="sohrai-murals-ichcap"]').getByRole('button', { name: 'Play film on YouTube' });
  await secondTrigger.click();
  await expect(dialog.locator('iframe')).toHaveAttribute('src', 'https://www.youtube-nocookie.com/embed/R4OsFwSAp-c');
  await expect(page.locator('iframe')).toHaveCount(1);

  // Route change clears iframe cleanly
  await page.goto('/credits');
  await expect(page.locator('iframe')).toHaveCount(0);
  expect(providerRequests).toEqual([
    'https://www.youtube-nocookie.com/embed/9zp16uMcqfU',
    'https://www.youtube-nocookie.com/embed/R4OsFwSAp-c',
  ]);
});

test('India in Motion fits all nine responsive viewports with zero horizontal overflow', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/films');
  for (const [width, height] of viewports) {
    await page.setViewportSize({ width, height });
    const metrics = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth > innerWidth,
      h1Size: Number.parseFloat(getComputedStyle(document.querySelector('h1')!).fontSize),
    }));
    expect(metrics.overflow, `${width}x${height}`).toBe(false);
    expect(metrics.h1Size, `${width}x${height}`).toBeGreaterThanOrEqual(32);
  }
});

test('India in Motion preserves full published metadata and source links without JavaScript', async ({ browser, baseURL }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false, baseURL });
  try {
    const page = await ctx.newPage();
    await page.goto('/films');
    await expect(page.getByRole('heading', { name: 'India in Motion', level: 1 })).toBeVisible();
    await expect(page.locator('[data-films-featured="choora-ncf"]')).toBeVisible();
    await expect(page.locator('.films-ledger-row')).toHaveCount(6);
    await expect(page.locator('iframe')).toHaveCount(0);
    await expect(page.locator('[data-films-featured="choora-ncf"] a.films-source-link[href="https://www.youtube.com/watch?v=9zp16uMcqfU"]')).toBeVisible();
  } finally {
    await ctx.close();
  }
});
