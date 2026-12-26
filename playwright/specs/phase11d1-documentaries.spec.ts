import { expect, test } from '@playwright/test';
import { getPublishedFilms } from '../../data/films';

test('Ladakh screens photograph Tso Moriri and Zanskar separately from the chapter plates', async ({ page }) => {
  await page.goto('/states/ladakh');
  for (const [id, filename, editorialFilename] of [
    ['road-to-silence-tso-moriri', 'lake-tso-moriri-49572107.jpg', 'salty-tso-kar'],
    ['ralakung-zanskar-journey', 'zanskar-padum-padum-5207164.jpg', 'confluence-point-nimmu'],
  ]) {
    const film = page.locator(`[data-documentary="${id}"]`);
    await expect(film.locator('img')).toHaveAttribute('src', new RegExp(filename.replace('.', '\\.')));
    await expect(film.locator('figcaption')).toContainText('CC BY-SA');
    await expect(page.locator(`.regional-figure img[src*="${editorialFilename}"]`)).toHaveCount(1);
  }
});

test('an adjacent regional duplicate keeps the film action without repeating the plate', async ({ page }) => {
  await page.goto('/states/haryana');
  const film = page.locator('[data-documentary="morni-hills-ishaan-babbar"]');
  await expect(film.locator('figure')).toHaveCount(0);
  await expect(film.getByRole('button', { name: 'Play on YouTube: Morni Hills' })).toBeVisible();
  await expect(film.locator('iframe')).toHaveCount(0);
});

const placements = [
  { route: '/states/lakshadweep', scope: '#ld-tuna-fishery-livelihoods', id: 'choora-ncf', title: 'Choora', video: '9zp16uMcqfU', runtime: '16:42', creator: 'Anand Rama Krishnan', captions: 'Captions: English', eyebrow: 'India in Motion · Livelihoods' },
  { route: '/destinations/agatti-island', scope: '.destination-screening', id: 'choora-ncf', title: 'Choora', video: '9zp16uMcqfU', runtime: '16:42', creator: 'Anand Rama Krishnan', captions: 'Captions: English', eyebrow: 'India in Motion · Island livelihoods' },
  { route: '/states/kerala', scope: '#coastal-fishing-livelihoods', id: 'sewn-boats-kerala', title: 'The Sewn Boats of Kerala', video: 'xtpZPvpRMr4', runtime: '26:00', creator: 'Raymond Collet', captions: 'Captions: English', eyebrow: 'India in Motion · Livelihoods' },
  { route: '/states/arunachal-pradesh', scope: '#ap-monpa-paper', id: 'mon-shugu-habitats-trust', title: "Mon Shugu: Northeast India's 1000-Year-Old Paper Craft | THT Films", video: 'lzPhkKGnqQI', runtime: '4:35', creator: 'Tallo Anthony', captions: 'Captions: Hindi (auto-generated)', eyebrow: 'India in Motion · Arts & crafts · Festivals' },
  { route: '/states/manipur', scope: '#mn-performance-and-textiles', id: 'sankirtana-unesco', title: 'Sankirtana, ritual singing, drumming and dancing of Manipur', video: 'TaIr4jvY9vE', runtime: '9:57', creator: 'Sangeet Natak Akademi', captions: 'Captions: English (auto-generated)', eyebrow: 'India in Motion · Arts & crafts · Culture & traditions' },
  { route: '/states/ladakh', scope: '#monasteries-palaces-and-festivals', id: 'buddhist-chanting-ladakh', title: 'Buddhist chanting of Ladakh, India', video: '0CvWZvoIqws', runtime: '10:05', creator: 'Central Institute of Buddhist Studies', captions: null, eyebrow: 'India in Motion · Festivals' },
  { route: '/states/jharkhand', scope: '#jharkhand-sohrai-khovar', id: 'sohrai-murals-ichcap', title: 'India_Sohrai: Murals of Memory', video: 'R4OsFwSAp-c', runtime: '29:18', creator: 'Contact Base', captions: 'Captions: Hindi (auto-generated)', eyebrow: 'India in Motion · Arts & crafts' },
] as const;

const publishedPlacements = placements.filter(({ id }) => getPublishedFilms().some(film => film.id === id));
const withdrawnPlacements = placements.filter(item => !publishedPlacements.includes(item));

test('withdrawn films leave their former public placements without removing editorial content', async ({ page }) => {
  for (const item of withdrawnPlacements) {
    const response = await page.goto(item.route);
    expect(response?.status()).toBe(200);
    expect(await response?.text()).not.toContain(item.video);
    await expect(page.locator(`[data-documentary="${item.id}"]`)).toHaveCount(0);
    await expect(page.locator('iframe[src*="youtube"]')).toHaveCount(0);
    if (item.route.startsWith('/states/')) {
      await expect(page.locator(item.scope)).toBeAttached();
    }
  }
});

const viewports = [[1920, 1080], [1440, 900], [1280, 800], [1024, 768], [768, 1024], [430, 932], [390, 844], [360, 800], [320, 640]];

test('published film identities and credits appear only at the approved placements', async ({ page }) => {
  for (const item of publishedPlacements) {
    await page.goto(item.route);
    const film = page.locator('[data-documentary="' + item.id + '"]');
    await expect(page.locator('[data-documentary]')).toHaveCount(1);
    if (item.route.startsWith('/states/')) {
      await expect(page.locator('section').filter({ has: page.locator(item.scope) }).last().locator('[data-documentary]')).toHaveCount(1);
    } else {
      await expect(page.locator(item.scope).locator('[data-documentary]')).toHaveCount(1);
    }
    await expect(film.getByRole('heading', { name: item.title, exact: true })).toBeVisible();
    await expect(film).toContainText(item.runtime);
    await expect(film).toContainText(item.creator);
    await expect(film.locator('.eyebrow')).toContainText(item.eyebrow);
    if (item.captions) {
      await expect(film).toContainText(item.captions);
    } else {
      await expect(film).not.toContainText('Captions:');
    }
    if (item.route.startsWith('/states/')) {
      await expect(film).not.toContainText('Coastal livelihoods');
    }
    await expect(film.getByRole('link', { name: /Original source/ })).toHaveAttribute('href', 'https://www.youtube.com/watch?v=' + item.video);
    await expect(film.locator('figcaption')).toContainText('Editorial photograph');
    await expect(page.locator('iframe[src*="youtube"]')).toHaveCount(0);
  }
  for (const route of ['/explore', '/living-atlas', '/credits']) {
    await page.goto(route);
    await expect(page.locator('[data-documentary]')).toHaveCount(0);
  }
  for (const item of withdrawnPlacements) {
    await page.goto(item.route);
    await expect(page.locator(`[data-documentary="${item.id}"]`)).toHaveCount(0);
  }
});

for (const item of publishedPlacements) {
  test('documentary fits all nine viewports on ' + item.route, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(item.route);
    const film = page.locator('[data-documentary]');
    await film.scrollIntoViewIfNeeded();
    await film.locator('img').evaluate((img: HTMLImageElement) => img.decode());
    for (const [width, height] of viewports) {
      await page.setViewportSize({ width, height });
      const geometry = await film.evaluate(node => {
        const children = Array.from(node.querySelectorAll('figure, figcaption, .film-chapter__editorial > :is(h2, h4, button)'));
        return {
          overflow: document.documentElement.scrollWidth > innerWidth,
          contained: children.every(child => {
            const rect = child.getBoundingClientRect();
            return rect.left >= -0.5 && rect.right <= innerWidth + 0.5 && rect.width > 0;
          }),
          touch: node.querySelector('button')!.getBoundingClientRect().height,
          clip: getComputedStyle(node.querySelector('.film-chapter__aperture')!).clipPath,
        };
      });
      expect(geometry, width + ' × ' + height).toMatchObject({ overflow: false, contained: true, clip: 'none' });
      expect(geometry.touch).toBeGreaterThanOrEqual(44);
    }
  });
}

test('trusted activation defers the exact mock embed and restores focus and history', async ({ page }, testInfo) => {
  const providerRequests: string[] = [];
  await page.route('https://www.youtube-nocookie.com/**', route => {
    providerRequests.push(route.request().url());
    return route.fulfill({ contentType: 'text/html', body: '<title>Mock provider</title><button>Mock Play</button>' });
  });
  test.skip(!publishedPlacements.some(item => item.route === '/destinations/agatti-island'), 'Agatti film is withheld');
  await page.goto('/explore');
  await page.goto('/destinations/agatti-island');
  const film = page.locator('[data-documentary]');
  const trigger = film.getByRole('button', { name: /Play on YouTube:/ });
  await trigger.focus();
  expect(providerRequests).toEqual([]);
  const start = Date.now();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByRole('button', { name: 'Close film' })).toBeFocused();
  await expect(dialog.frameLocator('iframe').getByRole('button', { name: 'Mock Play' })).toBeVisible();
  await testInfo.attach('mock-startup-ms', { body: String(Date.now() - start), contentType: 'text/plain' });
  expect(providerRequests).toEqual(['https://www.youtube-nocookie.com/embed/9zp16uMcqfU']);
  await page.keyboard.press('Escape');
  await expect(page.locator('iframe')).toHaveCount(0);
  await expect(trigger).toBeFocused();
  await trigger.click();
  await expect(dialog).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL(/\/explore$/);
  await expect(page.locator('iframe')).toHaveCount(0);
  await page.goForward();
  await expect(trigger).toBeVisible();
  await expect(page.locator('iframe')).toHaveCount(0);
});

test('documentary publication boundaries hold without scripts', async ({ browser, baseURL }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false, baseURL });
  try {
    const page = await ctx.newPage();
    for (const item of placements) {
      const response = await page.goto(item.route);
      expect(response?.status()).toBe(200);
      const film = page.locator(`[data-documentary="${item.id}"]`);
      if (withdrawnPlacements.includes(item)) {
        await expect(film).toHaveCount(0);
        expect(await response?.text()).not.toContain(item.video);
        continue;
      }
      await expect(film.getByRole('heading', { name: item.title, exact: true })).toBeVisible();
      await expect(film).toContainText(item.creator);
      await expect(film.getByRole('link', { name: /Original source/ })).toBeVisible();
      await expect(page.locator('iframe')).toHaveCount(0);
    }
  } finally {
    await ctx.close();
  }
});

test('the photographic aperture follows forward and reverse scroll and clears on opt-out', async ({ page }) => {
  test.skip(!publishedPlacements.some(item => item.route === '/states/lakshadweep'), 'Lakshadweep film is withheld');
  await page.goto('/states/lakshadweep');
  const plate = page.locator('[data-documentary] .film-chapter__aperture');
  const alignAt = (viewportFraction: number) => plate.evaluate((node, fraction) => {
    window.scrollTo({ top: window.scrollY + node.getBoundingClientRect().top - window.innerHeight * fraction, behavior: 'instant' });
  }, viewportFraction);
  const inset = () => plate.evaluate(node => getComputedStyle(node).clipPath);
  const insetTop = async () => Number.parseFloat((await inset()).replace('inset(', ''));

  await alignAt(1.04);
  await expect.poll(insetTop).toBeGreaterThan(8.5);
  await alignAt(.43);
  await expect.poll(insetTop).toBeLessThan(.2);
  await alignAt(1.04);
  await expect.poll(insetTop).toBeGreaterThan(8.5);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect.poll(inset).toBe('none');
});
