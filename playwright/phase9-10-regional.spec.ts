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
