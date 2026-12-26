import { expect, test } from '@playwright/test';
import { films } from '../../data/films';
import historicalFilms from '../../docs/research/PHASE_11G_HISTORICAL_FILM_RECORDS.json';

const viewports = [
  [1920, 1080], [1440, 900], [1280, 800], [1024, 768],
  [768, 1024], [430, 932], [390, 844], [360, 800], [320, 640],
] as const;

const published = films.filter((f) => f.status === 'published');
const drafts = films.filter((f) => f.status === 'draft');

test('India in Motion serves all 60 published cinematic travel films, eliminates duplicates, covers 36/36 regions and 36/36 destinations, and isolates retired IDs', async ({ page, request }) => {
  expect(published).toHaveLength(60);
  expect(drafts).toHaveLength(0);
  expect(new Set(published.flatMap((f) => f.regions)).size).toBe(36);
  expect(new Set(published.flatMap((f) => f.destinations)).size).toBe(36);
  expect(published[0].id).toBe('cherrapunji-meghalaya-gupta');

  const sitemap = await (await request.get('/sitemap.xml')).text();
  expect(sitemap).toContain('/films</loc>');

  const res = await request.get('/films');
  expect(res.status()).toBe(200);
  const html = await res.text();
  expect(html).toContain('VideoObject');

  for (const retired of historicalFilms) {
    if ('videoId' in retired.media) {
      expect(html, `Retired videoId leaked for ${retired.id}`).not.toContain(retired.media.videoId);
    }
  }

  await page.goto('/films');
  const h1 = page.getByRole('heading', { name: 'India in Motion', level: 1 });
  await expect(h1).toBeVisible();
  // Ensure J1-04 opening flash-then-hide regression is permanently gone.
  const midOpacity = await h1.evaluate((el) => Number.parseFloat(getComputedStyle(el).opacity));
  expect(midOpacity).toBeGreaterThanOrEqual(0.85);

  await expect(page.locator('[data-films-featured="cherrapunji-meghalaya-gupta"]')).toBeVisible();
  // Initial progressive batch: 18 archive films + 1 featured (zero duplicate featured card).
  await expect(page.locator('[data-films-row]')).toHaveCount(18);
  await expect(page.locator('[data-films-row="cherrapunji-meghalaya-gupta"]')).toHaveCount(0);
  await expect(page.locator('iframe[src*="youtube"]')).toHaveCount(0);

  // Expanding reaches all 59 non-featured archive records (60 unique total on page).
  await page.getByRole('button', { name: /Show all 59/ }).click();
  await expect(page.locator('[data-films-row]')).toHaveCount(59);

  // VideoObject JSON-LD carries all 60 verified releases with verbatim creator titles.
  const ld = await page.locator('script[type="application/ld+json"]').first().textContent();
  expect(ld).toBeTruthy();
  const parsed = JSON.parse(ld!);
  const videos = parsed['@graph'].filter((item: { '@type': string }) => item['@type'] === 'VideoObject');
  expect(videos).toHaveLength(60);
});

test('search, theme filter, region filter, view toggle, URL persistence, empty state, and reset work cleanly', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/films');

  const count = page.locator('.films-result-count');
  await expect(count).toHaveText('Showing 18 of 59 more films (+1 featured above)');

  await page.getByRole('button', { name: /^Craft \(/ }).click();
  await expect(page).toHaveURL(/category=craft/);
  const craftCount = await page.locator('[data-films-row]').count();
  expect(craftCount).toBeGreaterThanOrEqual(1);

  await page.getByRole('button', { name: 'Index', exact: true }).click();
  await expect(page).toHaveURL(/view=index/);
  await expect(page.locator('.films-ledger-row')).toHaveCount(craftCount);

  await page.locator('#films-region').selectOption('meghalaya');
  await page.getByRole('button', { name: /^All \(/ }).click();
  await expect(page).toHaveURL(/region=meghalaya/);
  // Filtering includes the featured film so every film remains directly discoverable.
  await expect(page.locator('[data-films-row="cherrapunji-meghalaya-gupta"]')).toBeVisible();

  await page.reload();
  await expect(page.locator('[data-films-row="cherrapunji-meghalaya-gupta"]')).toBeVisible();

  await page.locator('#films-search').fill('nonexistent-film-xyz');
  await expect(count).toHaveText('Showing 0 of 60 films');
  await expect(page.locator('.films-empty')).toBeVisible();
  await page.locator('.films-empty').getByRole('button', { name: 'Reset filters' }).click();
  // Resetting filters preserves the user's chosen Index layout preference.
  await expect(count).toHaveText('Showing 59 of 59 more films (+1 featured above)');
  await expect(page).toHaveURL(/\/films\?view=index$/);
  await page.getByRole('button', { name: 'Gallery', exact: true }).click();
  await expect(count).toHaveText('Showing 18 of 59 more films (+1 featured above)');
  await expect(page).toHaveURL(/\/films$/);
});

test('global navigation, homepage band, regional monograph, and destination guide connect to /films with zero preload requests', async ({ page }) => {
  const providerRequests: string[] = [];
  page.on('request', (req) => {
    if (/youtube|googlevideo|vimeo/i.test(req.url())) providerRequests.push(req.url());
  });

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');

  const band = page.locator('.home-films-band');
  await expect(band).toBeVisible();
  await expect(band).toContainText('60');
  await expect(band).toContainText('36 regions');
  await expect(band.getByRole('link', { name: /Enter India in Motion/ })).toHaveAttribute('href', '/films');

  await page.locator('nav.nav').getByRole('link', { name: 'Films', exact: true }).click();
  await expect(page).toHaveURL(/\/films$/);
  await expect(page.getByRole('heading', { name: 'India in Motion', level: 1 })).toBeVisible();

  await page.goto('/destinations/cherrapunji');
  await expect(page.locator('[data-documentary="cherrapunji-meghalaya-gupta"]')).toBeVisible();
  await expect(page.locator('[data-documentary="cherrapunji-meghalaya-gupta"] .eyebrow')).not.toContainText('Island livelihoods');
  await expect(page.locator('[data-documentary="cherrapunji-meghalaya-gupta"] h2')).toHaveText('Meghalaya — Rain & Living Roots');

  await page.goto('/states/haryana');
  const cont = page.locator('[data-documentary="morni-hills-ishaan-babbar"] .film-chapter__archive-link a');
  await expect(cont).toHaveAttribute('href', '/films?region=haryana');
  await cont.click();
  await expect(page).toHaveURL(/\/films\?region=haryana$/);
  await expect(page.locator('[data-films-row="morni-hills-ishaan-babbar"]')).toBeVisible();

  expect(providerRequests).toEqual([]);
});

test('deferred screening modal, rapid switching, keyboard close, focus restore, and route cleanup work', async ({ page }) => {
  const providerRequests: string[] = [];
  await page.route('https://www.youtube-nocookie.com/**', (route) => {
    providerRequests.push(route.request().url());
    return route.fulfill({ contentType: 'text/html', body: '<button>Mock play</button>' });
  });

  await page.goto('/films');
  expect(providerRequests).toEqual([]);

  const firstTrigger = page.locator('[data-films-featured="cherrapunji-meghalaya-gupta"]').getByRole('button', { name: /Play on YouTube:/ });
  await firstTrigger.focus();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('button', { name: 'Close film' })).toBeFocused();
  // Screening dialog preserves verbatim original creator title & captions disclosure.
  await expect(dialog).toContainText('Original title:');
  await expect(dialog.locator('iframe')).toHaveAttribute('src', 'https://www.youtube-nocookie.com/embed/CsBmy8oJiLM');
  await page.keyboard.press('Escape');
  await expect(page.locator('iframe')).toHaveCount(0);
  await expect(firstTrigger).toBeFocused();

  const secondTrigger = page.locator('[data-films-row="varanasi-schmelz"]').getByRole('button', { name: /Play on YouTube:/ });
  await secondTrigger.click();
  await expect(dialog.locator('iframe')).toHaveAttribute('src', 'https://www.youtube-nocookie.com/embed/0WOAd9cdAUA');
  await expect(page.locator('iframe')).toHaveCount(1);

  await page.goto('/credits');
  await expect(page.locator('iframe')).toHaveCount(0);
  expect(providerRequests).toEqual([
    'https://www.youtube-nocookie.com/embed/CsBmy8oJiLM',
    'https://www.youtube-nocookie.com/embed/0WOAd9cdAUA',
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
    await expect(page.locator('[data-films-featured="cherrapunji-meghalaya-gupta"]')).toBeVisible();
    await expect(page.locator('.films-ledger-row')).toHaveCount(60);
    await expect(page.locator('iframe')).toHaveCount(0);
    await expect(page.locator('[data-films-featured="cherrapunji-meghalaya-gupta"] a.films-hero-source[href="https://www.youtube.com/watch?v=CsBmy8oJiLM"]')).toBeVisible();
  } finally {
    await ctx.close();
  }
});
