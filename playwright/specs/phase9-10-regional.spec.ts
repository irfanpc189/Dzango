import { devices, expect, test, type Page } from '@playwright/test';
import { destinations } from '../../data/destinations';
import { getImage } from '../../data/images';
import { regionalEntries } from '../../data/regions';
import { getState, states } from '../../data/states';

async function openCreditGroup(page: Page, stateName: string) {
  const group = page.locator('details.credit-group').filter({
    has: page.locator('summary', { hasText: new RegExp(`^${stateName}\\s+\\d+$`) }),
  });
  await expect(group).toHaveCount(1);
  const summary = group.locator('summary');
  await summary.focus();
  await expect(summary).toBeFocused();
  if ((await group.getAttribute('open')) === null) {
    await summary.press('Enter');
  }
  await expect(group).toHaveAttribute('open', '');
  await expect(group.locator('a[href*="creativecommons.org"], a[href*="publicdomain"]').first()).toBeVisible();
  return group;
}

const escapeHtml = (value: string) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#x27;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

test('Batches 1 to 6 are discoverable across all 36 published routes and both Atlas lenses', async ({ page, request }) => {
  test.setTimeout(180_000);
  const batch = ['hampi', 'madurai', 'araku-valley', 'hyderabad', 'puducherry', 'srinagar', 'spiti-valley', 'rishikesh', 'amritsar', 'rock-garden', 'old-delhi', 'kurukshetra', 'varanasi', 'jaipur', 'bodh-gaya', 'kutch', 'ajanta-ellora', 'old-goa', 'diu', 'khajuraho', 'chitrakote-falls', 'konark', 'darjeeling', 'netarhat', 'havelock-island', 'agatti-island', 'tawang', 'kaziranga', 'gangtok', 'loktak-lake', 'aizawl', 'kohima', 'agartala'];
  const published = destinations.filter(destination => destination.status === 'published');
  expect(published).toHaveLength(36);
  const sitemap = await (await request.get('/sitemap.xml')).text();
  for (const { id } of published) {
    expect((await request.get(`/destinations/${id}`)).status()).toBe(200);
    expect(sitemap).toContain(`/destinations/${id}</loc>`);
  }
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const credits = await (await request.get('/credits')).text();
  for (const id of batch) {
    const entry = published.find(destination => destination.id === id)!;
    await page.goto(`/explore?q=${encodeURIComponent(entry.title)}&state=${entry.state}&sort=name`);
    const result = page.locator(`[data-result-id="${id}"]`);
    await expect(result).toBeVisible();
    await result.press('Enter');
    await expect(page).toHaveURL(new RegExp(`/destinations/${id}$`));
    await expect(page.locator('.destination-hero h1')).toHaveText(entry.title);
    await page.goBack();
    await expect(result).toBeFocused();
    await page.goto(`/states/${entry.state}`);
    await expect(page.locator(`main a[href="/destinations/${id}"]`).first()).toBeVisible();
    const stateName = getState(entry.state)!.name;
    expect(credits).toContain(stateName);
    const heroImage = entry.images?.[0] ? getImage(entry.images[0]) : undefined;
    expect(heroImage?.status).toBe('cleared');
    expect(credits).toContain(escapeHtml(heroImage!.creator));
    if (heroImage?.sourceUrl) expect(credits).toContain(escapeHtml(heroImage.sourceUrl));
    for (const lens of ['places', 'nature']) {
      await page.goto(`/living-atlas#record-${id}-${lens}`);
      const record = page.locator(`#record-${id}-${lens}`);
      await expect(record.getByRole('link', { name: /Read the .* story/ })).toHaveAttribute('href', `/destinations/${id}`);
      await record.locator('img').evaluate((image: HTMLImageElement) => image.decode());
      await expect(record.locator('figcaption a[href*="commons.wikimedia.org"]')).toHaveCount(1);
    }
  }
});

test('Kerala publishes sourced regional chapters and keeps the existing destination boundary', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const width of [1440, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    const response = await page.goto('/states/kerala');
    expect(response?.status()).toBe(200);
    await expect(page.getByRole('heading', { name: 'Kerala', level: 1 })).toBeVisible();
    const knowledge = page.getByRole('region', { name: 'Regional knowledge' });
    await expect(knowledge.getByRole('heading', { level: 3 })).toHaveCount(9);
    await expect(knowledge.locator('#census-language')).toContainText(/2011 Census.*114,663/);
    await expect(knowledge.locator('#census-language-district-contrast')).toContainText(/2011.*38,813/);
    const claims = knowledge.locator('[data-regional-claim]');
    expect(await claims.count()).toBeGreaterThan(0);
    for (const claim of await claims.all()) {
      await expect(claim.getByRole('link').first()).toHaveAttribute('href', /^https:/);
      await expect(claim.locator('time')).toHaveAttribute('datetime', /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/);
    }
    const images = knowledge.getByRole('img').and(knowledge.locator('img:not([data-documentary] img)'));
    await expect(images).toHaveCount(9);
    for (const image of await images.all()) {
      await expect(image).toHaveAttribute('loading', 'lazy');
      await image.scrollIntoViewIfNeeded();
      await image.evaluate((element: HTMLImageElement) => element.decode());
    }
    await expect(page.getByRole('link').and(page.locator('a[href="/destinations/alleppey"]'))).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect((await page.request.get('/destinations/nonexistent-draft-check')).status()).toBe(404);
  await page.goto('/credits');
  const keralaCredits = await openCreditGroup(page, 'Kerala');
  await expect(keralaCredits.getByRole('link', { name: 'Avinash Singh', exact: true })).toHaveAttribute('href', /153315480|29029437323/);
  await expect(keralaCredits.getByRole('link', { name: 'Shagil Kannur', exact: true }).and(keralaCredits.locator('a[href*="Theyyam_of_Kerala"]'))).toBeVisible();
  await expect(keralaCredits.getByRole('link', { name: 'Amr vignesh', exact: true })).toHaveAttribute('href', /Balaramapuram_Handloom_House/);
  await expect(keralaCredits.getByRole('link', { name: 'Adhyaru19', exact: true })).toHaveAttribute('href', /Periyar_Tiger_Reserve/);
  await expect(keralaCredits.getByRole('link', { name: 'Ishtihaar', exact: true })).toHaveAttribute('href', /Fishermen_repairing_their_fishing_net/);
  await expect(keralaCredits.getByRole('link', { name: 'Vinayaraj', exact: true }).and(keralaCredits.locator('a[href*="Pattanam_Excavation_Museum"]'))).toBeVisible();
  await expect(keralaCredits.getByRole('link', { name: 'Sneha G Gupta', exact: true })).toHaveAttribute('href', /Tea_plantation_at_Wayanad/);
  // Verify keyboard collapse toggles the native disclosure cleanly.
  const keralaSummary = keralaCredits.locator('summary');
  await keralaSummary.focus();
  await keralaSummary.press('Space');
  await expect(keralaCredits).not.toHaveAttribute('open', '');
  expect(errors).toEqual([]);
});

test('Tamil Nadu keeps the regional template, cited chapters and independent photograph credits', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    const response = await page.goto('/states/tamil-nadu');
    expect(response?.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1, name: 'Tamil Nadu' })).toBeVisible();
    const chapterArea = page.getByRole('region', { name: 'Regional knowledge' });
    await expect(chapterArea.getByRole('heading', { level: 3 })).toHaveCount(9);
    for (const claim of await chapterArea.locator('[data-regional-claim]').all()) {
      await expect(claim.getByRole('link').first()).toHaveAttribute('href', /^https:/);
      await expect(claim.locator('time')).toHaveAttribute('datetime', /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/);
    }
    const photos = chapterArea.getByRole('img').and(chapterArea.locator('img:not([data-documentary] img)'));
    await expect(photos).toHaveCount(9);
    for (const photo of await photos.all()) {
      await photo.scrollIntoViewIfNeeded();
      await photo.evaluate((element: HTMLImageElement) => element.decode());
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect((await page.request.get('/destinations/madurai')).status()).toBe(200);
  await page.goto('/credits');
  const tnCredits = await openCreditGroup(page, 'Tamil Nadu');
  await expect(tnCredits.getByRole('link', { name: 'McKay Savage', exact: true }).and(tnCredits.locator('a[href*="Silk_Sari_Weaving"]'))).toBeVisible();
});

test('Karnataka renders sourced knowledge and cleared photography with the published Hampi destination', async ({ page }) => {
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    const response = await page.goto('/states/karnataka');
    expect(response?.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1, name: 'Karnataka' })).toBeVisible();
    const chapterArea = page.getByRole('region', { name: 'Regional knowledge' });
    await expect(chapterArea.getByRole('heading', { level: 3 })).toHaveCount(10);
    await expect(chapterArea.locator('#karnataka-mother-tongues')).toContainText('2011');
    const photos = chapterArea.getByRole('img').and(chapterArea.locator('img:not([data-documentary] img)'));
    await expect(photos).toHaveCount(9);
    for (const photo of await photos.all()) {
      await photo.scrollIntoViewIfNeeded();
      await photo.evaluate((element: HTMLImageElement) => element.decode());
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect((await page.request.get('/destinations/hampi')).status()).toBe(200);
  await page.goto('/credits');
  await expect(page.locator('a[href*="Channapatna_artist_making_toy"]')).toHaveText('KartikMistry');
});

test('Andhra Pradesh renders regional knowledge and links to published Araku Valley', async ({ page }) => {
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    expect((await page.goto('/states/andhra-pradesh'))?.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1, name: 'Andhra Pradesh' })).toBeVisible();
    const chapterArea = page.getByRole('region', { name: 'Regional knowledge' });
    await expect(chapterArea.getByRole('heading', { level: 3 })).toHaveCount(10);
    await expect(chapterArea.locator('#andhra-census-geography')).toContainText(/2011.*Telangana/);
    const photos = chapterArea.getByRole('img').and(chapterArea.locator('img:not([data-documentary] img)'));
    await expect(photos).toHaveCount(9);
    for (const photo of await photos.all()) {
      await photo.scrollIntoViewIfNeeded();
      await photo.evaluate((element: HTMLImageElement) => element.decode());
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect((await page.request.get('/destinations/araku-valley')).status()).toBe(200);
  await page.goto('/credits');
  await expect(page.locator('a[href*="Coringa_wildlife_sanctuary"]')).toHaveText('Tejalee');
});

test('Telangana renders cited Kakatiya and regional stories with separate Credits', async ({ page }) => {
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    expect((await page.goto('/states/telangana'))?.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1, name: 'Telangana' })).toBeVisible();
    const chapterArea = page.getByRole('region', { name: 'Regional knowledge' });
    await expect(chapterArea.getByRole('heading', { level: 3 })).toHaveCount(10);
    await expect(chapterArea.locator('#telangana-formation')).toContainText('2 June 2014');
    const photos = chapterArea.getByRole('img').and(chapterArea.locator('img:not([data-documentary] img)'));
    await expect(photos).toHaveCount(10);
    for (const photo of await photos.all()) {
      await photo.scrollIntoViewIfNeeded();
      await photo.evaluate((element: HTMLImageElement) => element.decode());
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect((await page.request.get('/destinations/hyderabad')).status()).toBe(200);
  await page.goto('/credits');
  await expect(page.locator('a[href*="Bathukamma_Celebrations_At_Ramalayam"]')).toHaveText('Chanduclicks');
});

test('Puducherry gives all four regions a sourced record and a credited photograph', async ({ page }) => {
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    expect((await page.goto('/states/puducherry'))?.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1, name: 'Puducherry' })).toBeVisible();
    const chapterArea = page.getByRole('region', { name: 'Regional knowledge' });
    await expect(chapterArea.getByRole('heading', { level: 3 })).toHaveCount(9);
    await expect(chapterArea.locator('#puducherry-union-territory')).toContainText('Puducherry, Karaikal, Mahe and Yanam');
    const photos = chapterArea.getByRole('img').and(chapterArea.locator('img:not([data-documentary] img)'));
    await expect(photos).toHaveCount(9);
    for (const photo of await photos.all()) {
      await photo.scrollIntoViewIfNeeded();
      await photo.evaluate((element: HTMLImageElement) => element.decode());
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect((await page.request.get('/destinations/puducherry')).status()).toBe(200);
  await page.goto('/credits');
  await expect(page.locator('a[href*="Yanam_Godavari_Ghat"]')).toHaveText('Sudha1985');
});

test('Himalayan North entries render cited chapters, decoded photos, Credits and draft boundaries', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const cases = [
    { slug: 'ladakh', name: 'Ladakh', chapters: 11, photos: 9, claimId: '#ladakh-ut-formation', expected: '31 October 2019', destCheck: '/destinations/ladakh', expectedStatus: 200 },
    { slug: 'jammu-and-kashmir', name: 'Jammu and Kashmir', chapters: 12, photos: 10, claimId: '#wular-ramsar-hydrology', expected: '1990', destCheck: '/destinations/srinagar', expectedStatus: 200 },
    { slug: 'himachal-pradesh', name: 'Himachal Pradesh', chapters: 11, photos: 9, claimId: '#hp-statehood-1971', expected: '25 January 1971', destCheck: '/destinations/spiti-valley', expectedStatus: 200 },
    { slug: 'uttarakhand', name: 'Uttarakhand', chapters: 11, photos: 9, claimId: '#uttarakhand-statehood-2000', expected: '9 November 2000', destCheck: '/destinations/rishikesh', expectedStatus: 200 },
  ];

  for (const entry of cases) {
    for (const width of [1440, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      expect((await page.goto(`/states/${entry.slug}`))?.status()).toBe(200);
      await expect(page.getByRole('heading', { level: 1, name: entry.name })).toBeVisible();
      const chapterArea = page.getByRole('region', { name: 'Regional knowledge' });
      await expect(chapterArea.getByRole('heading', { level: 3 })).toHaveCount(entry.chapters);
      await expect(chapterArea.locator(entry.claimId)).toContainText(entry.expected);
      for (const claim of await chapterArea.locator('[data-regional-claim]').all()) {
        await expect(claim.getByRole('link').first()).toHaveAttribute('href', /^https:/);
        await expect(claim.locator('time')).toHaveAttribute('datetime', /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/);
      }
      const photos = chapterArea.getByRole('img').and(chapterArea.locator('img:not([data-documentary] img)'));
      await expect(photos).toHaveCount(entry.photos);
      for (const photo of await photos.all()) {
        await photo.scrollIntoViewIfNeeded();
        await photo.evaluate((element: HTMLImageElement) => element.decode());
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    }
    expect((await page.request.get(entry.destCheck)).status()).toBe(entry.expectedStatus);
  }

  await page.goto('/credits');
  for (const stateName of ['Ladakh', 'Jammu and Kashmir', 'Himachal Pradesh', 'Uttarakhand']) {
    await openCreditGroup(page, stateName);
  }
  for (const photographer of [
    'Bernard Gagnon',
    'Rupak Sarkar',
    'Deepank Ranka',
    'Sayantan Sarkar',
    'Harvinder Chandigarh',
    'Schwiki',
    'Rohit Sharma',
    'Ms Sarah Welch',
  ]) {
    await expect(page.getByRole('link', { name: photographer, exact: true }).first()).toBeVisible();
  }
});

test('Assam coverage keeps its geometry when delayed web fonts replace the fallback', async ({ page }) => {
  await page.setViewportSize({ width: 412, height: 839 });
  let releaseFonts!: () => void;
  const fontGate = new Promise<void>(resolve => { releaseFonts = resolve; });
  await page.route(/\.woff2(?:\?|$)/, async route => {
    await fontGate;
    await route.continue();
  });

  const coverage = page.locator('.destination-state');
  try {
    expect((await page.goto('/states/assam', { waitUntil: 'domcontentloaded' }))?.status()).toBe(200);
    await expect(coverage).toBeVisible();
    const before = await coverage.boundingBox();
    expect(before).not.toBeNull();
    releaseFonts();
    expect(await page.evaluate(async () => {
      await document.fonts.ready;
      return Array.from(document.fonts).some(font => font.family.toLowerCase() === 'manrope' && font.status === 'loaded');
    })).toBe(true);
    const after = await coverage.boundingBox();
    expect(after).not.toBeNull();
    expect(Math.abs(after!.height - before!.height)).toBeLessThanOrEqual(1);
  } finally {
    releaseFonts();
  }
});

test('Northern Plains entries render cited chapters, decoded photos, Credits and draft boundaries', async ({ page }) => {
  // A cold build serves and decodes hundreds of responsive plates across this sweep.
  test.setTimeout(60_000);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const cases = [
    { slug: 'punjab', name: 'Punjab', chapters: 11, photos: 10, claimId: '#punjab-1966-reorganisation', expected: '1 November 1966', destCheck: '/destinations/amritsar', expectedStatus: 200 },
    { slug: 'chandigarh', name: 'Chandigarh', chapters: 10, photos: 9, claimId: '#chandigarh-ut-1966-status', expected: '1 November 1966', destCheck: '/destinations/rock-garden', expectedStatus: 200 },
    { slug: 'haryana', name: 'Haryana', chapters: 10, photos: 9, claimId: '#haryana-statehood-1966', expected: '1 November 1966', destCheck: '/destinations/kurukshetra', expectedStatus: 200 },
    { slug: 'delhi', name: 'Delhi', chapters: 10, photos: 9, claimId: '#delhi-nct-constitutional-frame', expected: 'Article 239AA', destCheck: '/destinations/old-delhi', expectedStatus: 200 },
    { slug: 'uttar-pradesh', name: 'Uttar Pradesh', chapters: 11, photos: 10, claimId: '#up-1950-state-reorganisation', expected: '24 January 1950', destCheck: '/destinations/varanasi', expectedStatus: 200 },
    { slug: 'bihar', name: 'Bihar', chapters: 11, photos: 10, claimId: '#bihar-1912-to-2000-identity', expected: '22 March 1912', destCheck: '/destinations/bodh-gaya', expectedStatus: 200 },
    { slug: 'rajasthan', name: 'Rajasthan', chapters: 11, photos: 10, claimId: '#rajasthan-1949-state-formation', expected: '30 March 1949', destCheck: '/destinations/jaipur', expectedStatus: 200 },
  ];

  for (const entry of cases) {
    for (const width of [1440, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      expect((await page.goto(`/states/${entry.slug}`))?.status()).toBe(200);
      await expect(page.getByRole('heading', { level: 1, name: entry.name })).toBeVisible();
      const chapterArea = page.getByRole('region', { name: 'Regional knowledge' });
      await expect(chapterArea.getByRole('heading', { level: 3 })).toHaveCount(entry.chapters);
      await expect(chapterArea.locator(entry.claimId)).toContainText(entry.expected);
      for (const claim of await chapterArea.locator('[data-regional-claim]').all()) {
        await expect(claim.getByRole('link').first()).toHaveAttribute('href', /^https:/);
        await expect(claim.locator('time')).toHaveAttribute('datetime', /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/);
      }
      const photos = chapterArea.getByRole('img').and(chapterArea.locator('img:not([data-documentary] img)'));
      await expect(photos).toHaveCount(entry.photos);
      const sources = new Set<string>();
      for (const photo of await photos.all()) {
        await photo.scrollIntoViewIfNeeded();
        sources.add(await photo.evaluate(async (element: HTMLImageElement) => {
          await element.decode();
          const request = new URL(element.currentSrc);
          return request.searchParams.get('url') ?? request.pathname;
        }));
      }
      expect(sources.size).toBe(entry.photos);
      expect(sources.size).toBeGreaterThanOrEqual(9);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    }
    expect((await page.request.get(entry.destCheck)).status()).toBe(entry.expectedStatus);
  }

  await page.goto('/credits');
  for (const stateName of ['Punjab', 'Chandigarh', 'Haryana', 'Delhi', 'Uttar Pradesh', 'Rajasthan']) {
    await openCreditGroup(page, stateName);
  }
  for (const photographer of [
    'Journojp',
    'Lian Chang',
    'Slyronit',
    'Alessio',
    'Yann',
    'Ajay Parikh 103',
  ]) {
    await expect(page.getByRole('link', { name: photographer, exact: true }).first()).toBeVisible();
  }
});

test('Western and Central entries preserve distinct decoded regional images and draft isolation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const cases = [
    { slug: 'gujarat', chapters: 9, photos: 9, claimId: 'gujarat-bombay-reorganisation', draft: 'kutch' },
    { slug: 'maharashtra', chapters: 11, photos: 9, claimId: 'maharashtra-state-formation', draft: 'ajanta-ellora' },
    { slug: 'goa', chapters: 12, photos: 10, claimId: 'goa-1987-statehood', draft: 'old-goa' },
    { slug: 'madhya-pradesh', chapters: 11, photos: 10, claimId: 'mp-1956-2000-borders', draft: 'khajuraho' },
    { slug: 'chhattisgarh', chapters: 11, photos: 10, claimId: 'cg-statehood', draft: 'chitrakote-falls' },
    { slug: 'dadra-and-nagar-haveli-and-daman-and-diu', chapters: 12, photos: 10, claimId: 'ddd-2020-merger', draft: 'diu' },
  ];

  for (const entry of cases) {
    for (const width of [1440, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      expect((await page.goto(`/states/${entry.slug}`))?.status()).toBe(200);
      const knowledge = page.getByRole('region', { name: 'Regional knowledge' });
      await expect(knowledge.getByRole('heading', { level: 3 })).toHaveCount(entry.chapters);
      const identity = knowledge.locator(`#${entry.claimId}`).locator('..');
      await expect(identity.getByRole('link').first()).toHaveAttribute('href', /^https:\/\//);
      await expect(identity.locator('time')).toHaveAttribute('datetime', /^\d{4}-\d{2}-\d{2}$/);
      const photos = knowledge.getByRole('img').and(knowledge.locator('img:not([data-documentary] img)'));
      await expect(photos).toHaveCount(entry.photos);
      const sources = new Set<string>();
      for (const photo of await photos.all()) {
        await photo.scrollIntoViewIfNeeded();
        sources.add(await photo.evaluate(async (element: HTMLImageElement) => {
          await element.decode();
          const request = new URL(element.currentSrc);
          return request.searchParams.get('url') ?? request.pathname;
        }));
      }
      expect(sources.size).toBe(entry.photos);
      expect(sources.size).toBeGreaterThanOrEqual(9);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    }
    expect((await page.request.get(`/destinations/${entry.draft}`)).status()).toBe(200);
  }
  await page.goto('/credits');
  await expect(page.locator('a[href*="System_of_reservoirs_and_canals_found_at_Dholavira"]')).toHaveText('Bhajish Bharathan');
  await expect(page.locator('a[href*="Vanakbara_Port"]')).toHaveText('SMarndi');
});

test('Eastern India entries show distinct cleared chapter photographs and citations', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const regions = [
    { slug: 'odisha', chapters: 14, photos: 13, identity: 'odisha-province-1936' },
    { slug: 'west-bengal', chapters: 13, photos: 12, identity: 'wb-state-and-partition' },
    { slug: 'jharkhand', chapters: 13, photos: 10, identity: 'jharkhand-statehood' },
  ];

  for (const region of regions) {
    for (const width of [1440, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      expect((await page.goto(`/states/${region.slug}`))?.status()).toBe(200);
      const knowledge = page.getByRole('region', { name: 'Regional knowledge' });
      await expect(knowledge.getByRole('heading', { level: 3 })).toHaveCount(region.chapters);
      const identity = knowledge.locator(`#${region.identity}`).locator('..');
      await expect(identity.getByRole('link').first()).toHaveAttribute('href', /^https:\/\//);
      await expect(identity.locator('time')).toHaveAttribute('datetime', /^\d{4}-\d{2}-\d{2}$/);
      const images = knowledge.getByRole('img').and(knowledge.locator('img:not([data-documentary] img)'));
      await expect(images).toHaveCount(region.photos);
      const sources = new Set<string>();
      for (const photo of await images.all()) {
        await photo.scrollIntoViewIfNeeded();
        sources.add(await photo.evaluate(async (element: HTMLImageElement) => {
          await element.decode();
          const url = new URL(element.currentSrc);
          return url.searchParams.get('url') ?? url.pathname;
        }));
      }
      expect(sources.size).toBe(region.photos);
      expect(sources.size).toBeGreaterThanOrEqual(9);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    }
  }

  await page.goto('/credits');
  await expect(page.locator('a[href*="Weaving_of_Sambalpuri_sari"]')).toHaveText('Saileshpat');
  await expect(page.locator('a[href*="Baul_Artists_of_West_Bengal"]')).toHaveText('Contact Base (WB)');
  await expect(page.locator('a[href*="Palamu_Fort,_Palamu,_Jharkhand_01"]')).toHaveText('Paramanu Sarkar');
});

test('Northeast India entries render 14 categories, decoded chapter photos, citations, Credits and draft boundaries', async ({ page }) => {
  // Eight regions at three widths can exceed the default during image optimization.
  test.setTimeout(90_000);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const regions = [
    { slug: 'arunachal-pradesh', chapters: 12, photos: 10, identity: 'ap-statehood', draft: 'tawang' },
    { slug: 'assam', chapters: 12, photos: 10, identity: 'assam-regional-identity', draft: 'kaziranga' },
    { slug: 'manipur', chapters: 12, photos: 10, identity: 'mn-statehood', draft: 'loktak-lake' },
    { slug: 'meghalaya', chapters: 13, photos: 12, identity: 'ml-statehood', published: 'cherrapunji' },
    { slug: 'mizoram', chapters: 12, photos: 10, identity: 'mz-statehood-1987', draft: 'aizawl' },
    { slug: 'nagaland', chapters: 12, photos: 10, identity: 'nl-statehood-1963', draft: 'kohima' },
    { slug: 'sikkim', chapters: 13, photos: 11, identity: 'sk-statehood-1975', draft: 'gangtok' },
    { slug: 'tripura', chapters: 12, photos: 10, identity: 'tr-statehood-1972', draft: 'agartala' },
  ];

  for (const region of regions) {
    for (const width of [1440, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      expect((await page.goto(`/states/${region.slug}`))?.status()).toBe(200);
      const knowledge = page.getByRole('region', { name: 'Regional knowledge' });
      await expect(knowledge.getByRole('heading', { level: 3 })).toHaveCount(region.chapters);
      const identity = knowledge.locator(`#${region.identity}`).locator('..');
      await expect(identity.getByRole('link').first()).toHaveAttribute('href', /^https:\/\//);
      await expect(identity.locator('time')).toHaveAttribute('datetime', /^\d{4}-\d{2}-\d{2}$/);
      const images = knowledge.getByRole('img').and(knowledge.locator('img:not([data-documentary] img)'));
      await expect(images).toHaveCount(region.photos);
      const sources = new Set<string>();
      for (const photo of await images.all()) {
        await photo.scrollIntoViewIfNeeded();
        sources.add(await photo.evaluate(async (element: HTMLImageElement) => {
          await element.decode();
          const url = new URL(element.currentSrc);
          return url.searchParams.get('url') ?? url.pathname;
        }));
      }
      expect(sources.size).toBe(region.photos);
      expect(sources.size).toBeGreaterThanOrEqual(9);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
      if (region.published) {
        await expect(page.locator(`a[href="/destinations/${region.published}"]`)).toBeVisible();
      }
    }
    if (region.draft) {
      expect((await page.request.get(`/destinations/${region.draft}`)).status()).toBe(200);
    }
  }

  await page.goto('/credits');
  await expect(page.locator('a[href*="The_Tawang_Monastery"]')).toHaveText('Trideep Dutta Photography');
  await expect(page.locator('a[href*="Charaideo_Maidam"]')).toHaveText('Aliahmed2021');
  await expect(page.locator('a[href*="Loktak_Lake_Boat_people_Moirang_Manipur_India"]')).toHaveText('Sharada Prasad CS');
  await expect(page.locator('a[href*="Basket_Ginger_Flowers_Sasatgre_West_Garo"]')).toHaveText('Timothy A. Gonsalves');
  await expect(page.locator('a[href*="Vantawng_waterfall_in_Mizoram"]')).toHaveText('Bodhisattwa');
  await expect(page.locator('a[href*="Kohima_War_Cemetery,_Kohima,_Nagaland"]')).toHaveText('Kanad Sanyal');
  await expect(page.locator('a[href*="Rabdentse_Ruins,_Sikkim"]')).toHaveText('Anjan Kumar Kundu');
  await expect(page.locator('a[href*="Chabimura_carving_on_a_steep_cliff"]')).toHaveText('Mvkraju4b1');
});

test('all 36 destinations are published with zero drafts remaining', async ({ request }) => {
  const drafts = destinations.filter(destination => destination.status === 'draft');
  expect(drafts).toHaveLength(0);
  expect(destinations).toHaveLength(36);
  for (const dest of destinations) {
    const path = `/destinations/${dest.id}`;
    expect((await request.get(path)).status(), path).toBe(200);
  }
});

test('Island territories render 14 categories, decoded chapter photos, citations, Credits and draft boundaries', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const regions = [
    { slug: 'andaman-and-nicobar-islands', chapters: 12, photos: 11, identity: 'an-ut-identity', draft: 'havelock-island' },
    { slug: 'lakshadweep', chapters: 12, photos: 12, identity: 'ld-ut-identity', draft: 'agatti-island' },
  ];

  for (const region of regions) {
    for (const width of [1440, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      expect((await page.goto(`/states/${region.slug}`))?.status()).toBe(200);
      const knowledge = page.getByRole('region', { name: 'Regional knowledge' });
      await expect(knowledge.getByRole('heading', { level: 3 })).toHaveCount(region.chapters);
      const identity = knowledge.locator(`#${region.identity}`).locator('..');
      await expect(identity.getByRole('link').first()).toHaveAttribute('href', /^https:\/\//);
      await expect(identity.locator('time')).toHaveAttribute('datetime', /^\d{4}-\d{2}-\d{2}$/);
      const images = knowledge.getByRole('img').and(knowledge.locator('img:not([data-documentary] img)'));
      await expect(images).toHaveCount(region.photos);
      const sources = new Set<string>();
      for (const photo of await images.all()) {
        await photo.scrollIntoViewIfNeeded();
        sources.add(await photo.evaluate(async (element: HTMLImageElement) => {
          await element.decode();
          const url = new URL(element.currentSrc);
          return url.searchParams.get('url') ?? url.pathname;
        }));
      }
      expect(sources.size).toBe(region.photos);
      expect(sources.size).toBeGreaterThanOrEqual(9);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    }
    expect((await page.request.get(`/destinations/${region.draft}`)).status()).toBe(200);
  }

  await page.goto('/credits');
  const andamanCredits = await openCreditGroup(page, 'Andaman and Nicobar Islands');
  const lakshadweepCredits = await openCreditGroup(page, 'Lakshadweep');
  await expect(andamanCredits.locator('a[href*="Cellular_Jail_(view_from_rooftop)"]')).toHaveText('Avijitchatterjee');
  await expect(andamanCredits.locator('a[href*="Narcondam_Hornbill_DSCN1242_19"]')).toHaveText('Rohitjahnavi');
  await expect(lakshadweepCredits.locator('a[href*="Kolkali-Parichakali_folk_dance"]')).toHaveText('Rudolph.A.furtado');
  await expect(lakshadweepCredits.locator('a[href*="Green_turtle_Lakshadweep"]')).toHaveText('PoojaRathod');
  await expect(lakshadweepCredits.getByRole('link', { name: 'Shagil Kannur', exact: true }).and(lakshadweepCredits.locator('a[href*="Lakshdweep_Sea_by_Shagil_Kannur"]'))).toBeVisible();
});

test('all 36 states and union territories maintain 14 categories and 9+ regional photographs', async () => {
  expect(states).toHaveLength(36);
  const expectedCategories = [
    'identity', 'geography', 'history', 'culture', 'cuisine', 'festivals', 'languages',
    'livelihoods', 'arts', 'architecture', 'nature', 'destinations', 'experiences', 'practical',
  ];
  for (const state of states) {
    const entry = regionalEntries[state.slug];
    expect(entry, `Missing entry for ${state.slug}`).toBeTruthy();
    const seen = new Set(entry!.sections.flatMap(s => s.claims.map(c => c.category)));
    for (const cat of expectedCategories) {
      expect(seen.has(cat as never), `${state.slug} missing category ${cat}`).toBe(true);
    }
    const photos = entry!.sections.filter(s => s.photograph);
    expect(photos.length, `${state.slug} photos`).toBeGreaterThanOrEqual(9);
  }
});

test('every region serves a decoded and attributed hero without JavaScript', async ({ browser, baseURL }) => {
  test.setTimeout(120_000);
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    for (const state of states) {
      expect(state.heroImage, state.slug).toBeTruthy();
      expect((await page.goto(`/states/${state.slug}`))?.status(), state.slug).toBe(200);
      const hero = page.locator('.state-hero-figure');
      const image = hero.locator('img');
      await expect(image).toHaveAttribute('alt', /\S/);
      await image.evaluate((element: HTMLImageElement) => element.decode());
      const source = new URL(await image.evaluate((element: HTMLImageElement) => element.currentSrc));
      expect(source.searchParams.get('url')).toMatch(`/destination/${state.slug}/`);
      await expect(hero.locator('figcaption a').first()).toHaveAttribute('href', /^https:\/\//);
    }
  } finally {
    await context.close();
  }
});

test('shared StatePage hero serves q=45 <=1080px on handheld and q=75 on desktop across Kerala, Ladakh and Meghalaya', async ({ baseURL, playwright }) => {
  const affected = [
    { slug: 'kerala', needle: 'alleppey-backwaters' },
    { slug: 'ladakh', needle: 'pangong-tso' },
    { slug: 'meghalaya', needle: 'powerful-nohkalikai-waterfall' },
  ];
  const browser = await playwright.chromium.launch();
  try {
    const mobileCtx = await browser.newContext({ ...devices['Pixel 7'], viewport: { width: 390, height: 844 }, baseURL });
    const mobilePage = await mobileCtx.newPage();
    for (const { slug, needle } of affected) {
      const heroRequests: string[] = [];
      const errors: string[] = [];
      mobilePage.on('pageerror', e => errors.push(e.message));
      const listener = (req: import('@playwright/test').Request) => {
        const u = new URL(req.url());
        if (u.pathname === '/_next/image' && (u.searchParams.get('url') ?? '').includes(needle)) {
          heroRequests.push(u.href);
        }
      };
      mobilePage.on('request', listener);
      await mobilePage.goto(`/states/${slug}`);
      const img = mobilePage.locator('.state-hero-image img');
      await img.evaluate((el: HTMLImageElement) => el.decode());
      const cur = new URL(await img.evaluate((el: HTMLImageElement) => el.currentSrc));
      expect(cur.searchParams.get('q')).toBe('45');
      expect(Number(cur.searchParams.get('w'))).toBeLessThanOrEqual(1080);
      expect(heroRequests).toEqual([cur.href]);
      expect(errors).toEqual([]);
      expect(await mobilePage.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
      mobilePage.off('request', listener);
      mobilePage.removeAllListeners('pageerror');
    }
    await mobileCtx.close();

    const desktopCtx = await browser.newContext({ viewport: { width: 1440, height: 900 }, baseURL });
    const desktopPage = await desktopCtx.newPage();
    for (const { slug } of affected) {
      await desktopPage.goto(`/states/${slug}`);
      const img = desktopPage.locator('.state-hero-image img');
      await img.evaluate((el: HTMLImageElement) => el.decode());
      const cur = new URL(await img.evaluate((el: HTMLImageElement) => el.currentSrc));
      expect(cur.searchParams.get('q')).toBe('75');
      expect(await desktopPage.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    }
    await desktopCtx.close();
  } finally {
    await browser.close();
  }
});
