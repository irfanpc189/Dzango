import { expect, test } from '@playwright/test';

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
    const images = knowledge.getByRole('img');
    await expect(images).toHaveCount(9);
    for (const image of await images.all()) {
      await expect(image).toHaveAttribute('loading', 'lazy');
      await image.scrollIntoViewIfNeeded();
      await image.evaluate((element: HTMLImageElement) => element.decode());
    }
    await expect(page.getByRole('link').and(page.locator('a[href="/destinations/alleppey"]'))).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect((await page.request.get('/destinations/varanasi')).status()).toBe(404);
  await page.goto('/credits');
  await expect(page.getByRole('link', { name: 'Avinash Singh', exact: true })).toHaveAttribute('href', /153315480|29029437323/);
  await expect(page.getByRole('link', { name: 'Shagil Kannur', exact: true })).toHaveAttribute('href', /Theyyam_of_Kerala/);
  await expect(page.getByRole('link', { name: 'Amr vignesh', exact: true })).toHaveAttribute('href', /Balaramapuram_Handloom_House/);
  await expect(page.getByRole('link', { name: 'Adhyaru19', exact: true })).toHaveAttribute('href', /Periyar_Tiger_Reserve/);
  await expect(page.getByRole('link', { name: 'Ishtihaar', exact: true })).toHaveAttribute('href', /Fishermen_repairing_their_fishing_net/);
  await expect(page.getByRole('link', { name: 'Vinayaraj', exact: true }).and(page.locator('a[href*="Pattanam_Excavation_Museum"]'))).toBeVisible();
  await expect(page.getByRole('link', { name: 'Sneha G Gupta', exact: true })).toHaveAttribute('href', /Tea_plantation_at_Wayanad/);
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
    const photos = chapterArea.getByRole('img');
    await expect(photos).toHaveCount(9);
    for (const photo of await photos.all()) {
      await photo.scrollIntoViewIfNeeded();
      await photo.evaluate((element: HTMLImageElement) => element.decode());
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect((await page.request.get('/destinations/madurai')).status()).toBe(404);
  await page.goto('/credits');
  await expect(page.getByRole('link', { name: 'McKay Savage', exact: true }).and(page.locator('a[href*="Silk_Sari_Weaving"]'))).toBeVisible();
});

test('Karnataka renders sourced knowledge and cleared photography without exposing Hampi', async ({ page }) => {
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    const response = await page.goto('/states/karnataka');
    expect(response?.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1, name: 'Karnataka' })).toBeVisible();
    const chapterArea = page.getByRole('region', { name: 'Regional knowledge' });
    await expect(chapterArea.getByRole('heading', { level: 3 })).toHaveCount(10);
    await expect(chapterArea.locator('#karnataka-mother-tongues')).toContainText('2011');
    const photos = chapterArea.getByRole('img');
    await expect(photos).toHaveCount(9);
    for (const photo of await photos.all()) {
      await photo.scrollIntoViewIfNeeded();
      await photo.evaluate((element: HTMLImageElement) => element.decode());
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect((await page.request.get('/destinations/hampi')).status()).toBe(404);
  await page.goto('/credits');
  await expect(page.locator('a[href*="Channapatna_artist_making_toy"]')).toHaveText('KartikMistry');
});

test('Andhra Pradesh renders regional knowledge and leaves Araku Valley unpublished', async ({ page }) => {
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    expect((await page.goto('/states/andhra-pradesh'))?.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1, name: 'Andhra Pradesh' })).toBeVisible();
    const chapterArea = page.getByRole('region', { name: 'Regional knowledge' });
    await expect(chapterArea.getByRole('heading', { level: 3 })).toHaveCount(10);
    await expect(chapterArea.locator('#andhra-census-geography')).toContainText(/2011.*Telangana/);
    const photos = chapterArea.getByRole('img');
    await expect(photos).toHaveCount(9);
    for (const photo of await photos.all()) {
      await photo.scrollIntoViewIfNeeded();
      await photo.evaluate((element: HTMLImageElement) => element.decode());
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect((await page.request.get('/destinations/araku-valley')).status()).toBe(404);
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
    const photos = chapterArea.getByRole('img');
    await expect(photos).toHaveCount(10);
    for (const photo of await photos.all()) {
      await photo.scrollIntoViewIfNeeded();
      await photo.evaluate((element: HTMLImageElement) => element.decode());
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect((await page.request.get('/destinations/hyderabad')).status()).toBe(404);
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
    const photos = chapterArea.getByRole('img');
    await expect(photos).toHaveCount(9);
    for (const photo of await photos.all()) {
      await photo.scrollIntoViewIfNeeded();
      await photo.evaluate((element: HTMLImageElement) => element.decode());
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  }
  expect((await page.request.get('/destinations/puducherry')).status()).toBe(404);
  await page.goto('/credits');
  await expect(page.locator('a[href*="Yanam_Godavari_Ghat"]')).toHaveText('Sudha1985');
});

test('Himalayan North entries render cited chapters, decoded photos, Credits and draft boundaries', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const cases = [
    { slug: 'ladakh', name: 'Ladakh', chapters: 11, photos: 9, claimId: '#ladakh-ut-formation', expected: '31 October 2019', draftCheck: '/destinations/srinagar' },
    { slug: 'jammu-and-kashmir', name: 'Jammu and Kashmir', chapters: 12, photos: 10, claimId: '#wular-ramsar-hydrology', expected: '1990', draftCheck: '/destinations/srinagar' },
    { slug: 'himachal-pradesh', name: 'Himachal Pradesh', chapters: 11, photos: 9, claimId: '#hp-statehood-1971', expected: '25 January 1971', draftCheck: '/destinations/spiti-valley' },
    { slug: 'uttarakhand', name: 'Uttarakhand', chapters: 11, photos: 9, claimId: '#uttarakhand-statehood-2000', expected: '9 November 2000', draftCheck: '/destinations/rishikesh' },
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
      const photos = chapterArea.getByRole('img');
      await expect(photos).toHaveCount(entry.photos);
      for (const photo of await photos.all()) {
        await photo.scrollIntoViewIfNeeded();
        await photo.evaluate((element: HTMLImageElement) => element.decode());
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    }
    expect((await page.request.get(entry.draftCheck)).status()).toBe(404);
  }

  await page.goto('/credits');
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
