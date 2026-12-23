import { expect, test } from '@playwright/test';
import { films } from '../../data/films';
import historicalFilms from '../../docs/research/PHASE_11G_HISTORICAL_FILM_RECORDS.json';

const viewports = [
  [1920, 1080], [1440, 900], [1280, 800], [1024, 768],
  [768, 1024], [430, 932], [390, 844], [360, 800], [320, 640],
] as const;

const published = films.filter((f) => f.status === 'published');
const drafts = films.filter((f) => f.status === 'draft');

test('India in Motion serves published films only, isolates every draft, and appears in sitemap', async ({ page, request }) => {
  expect(published).toHaveLength(0);
  expect(drafts).toHaveLength(35);

  const sitemap = await (await request.get('/sitemap.xml')).text();
  expect(sitemap).toContain('/films</loc>');

  const res = await request.get('/films');
  expect(res.status()).toBe(200);
  const html = await res.text();
  expect(html).not.toContain('VideoObject');

  for (const draft of [...drafts, ...historicalFilms]) {
    if ('videoId' in draft.media) {
      expect(html, `Draft videoId leaked for ${draft.id}`).not.toContain(draft.media.videoId);
    }
    expect(html, `Draft title leaked for ${draft.id}`).not.toContain(draft.title);
  }

  await page.goto('/films');
  await expect(page.getByRole('heading', { name: 'India in Motion', level: 1 })).toBeVisible();
  await expect(page.locator('[data-films-featured]')).toHaveCount(0);
  await expect(page.locator('[data-films-row]')).toHaveCount(0);
  await expect(page.locator('iframe[src*="youtube"]')).toHaveCount(0);

  // Verify JSON-LD structured data strictly matches published films.
  const ld = await page.locator('script[type="application/ld+json"]').first().textContent();
  expect(ld).toBeTruthy();
  const parsed = JSON.parse(ld!);
  const videos = parsed['@graph'].filter((item: { '@type': string }) => item['@type'] === 'VideoObject');
  expect(videos).toHaveLength(0);
});

test('empty catalogue suppresses homepage promotion, requests and obsolete filters', async ({ page }) => {
  const providerRequests: string[] = [];
  page.on('request', request => {
    if (/youtube|googlevideo|vimeo/i.test(new URL(request.url()).hostname)) {
      providerRequests.push(request.url());
    }
  });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.home-films-band')).toHaveCount(0);
  await page.locator('nav.nav').getByRole('link', { name: 'Films', exact: true }).click();
  await expect(page).toHaveURL(/\/films$/);
  await page.goto('/films?region=kerala&category=craft&q=Choora');
  await expect(page.getByText('No films are currently available.', { exact: false })).toBeVisible();
  await expect(page.locator('#films-search, .films-triptych, [data-films-card], iframe')).toHaveCount(0);
  expect(providerRequests).toEqual([]);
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

test('India in Motion explains the empty catalogue and retains atlas navigation without JavaScript', async ({ browser, baseURL }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false, baseURL });
  try {
    const page = await ctx.newPage();
    await page.goto('/films');
    await expect(page.getByRole('heading', { name: 'India in Motion', level: 1 })).toBeVisible();
    await expect(page.locator('[data-films-featured]')).toHaveCount(0);
    await expect(page.locator('.films-ledger-row')).toHaveCount(0);
    await expect(page.locator('iframe')).toHaveCount(0);
    await expect(page.getByText('No films are currently available.', { exact: false })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Open the Living Atlas', exact: false })).toBeVisible();
  } finally {
    await ctx.close();
  }
});
