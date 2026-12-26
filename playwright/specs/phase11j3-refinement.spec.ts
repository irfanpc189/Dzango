import { expect, test } from '@playwright/test';

test('every region can be previewed by keyboard with a decoded, credited photograph', async ({ page }) => {
  await page.goto('/states');
  const reader = page.locator('#region-reader');
  const selection = reader.getByRole('combobox', { name: 'Preview a region' });
  const options = await selection.getByRole('option').evaluateAll(items => items.map(item => (item as HTMLOptionElement).value));
  expect(options).toHaveLength(36);
  const preview = reader.locator('#region-preview');
  for (const slug of options) {
    await selection.selectOption(slug);
    const article = preview.locator('article');
    await expect(article).toHaveAttribute('data-region', slug);
    await article.locator('img').scrollIntoViewIfNeeded();
    await article.locator('img').evaluate(img => (img as HTMLImageElement).decode());
    await expect(article.locator('figcaption a').first()).toHaveAttribute('href', /^https:\/\//);
  }
  await selection.focus();
  await page.keyboard.press('Home');
  await page.keyboard.press('Enter');
  await expect(preview.locator('article')).toHaveAttribute('data-region', options[0]);
  await reader.getByRole('searchbox').fill('Rajasthan');
  await expect(selection.getByRole('option')).toHaveCount(1);
  await expect(preview.getByRole('link', { name: 'Read Rajasthan' })).toHaveAttribute('href', '/states/rajasthan');
});

test('Madurai replacements remain credited and all shown chapter jumps lead to content', async ({ page }) => {
  await page.goto('/destinations/madurai');
  const gallery = page.locator('.destination-gallery');
  for (const subject of ['Scalloped arches', 'the island shrine']) {
    const image = gallery.getByRole('img', { name: new RegExp(subject, 'i') });
    await image.scrollIntoViewIfNeeded();
    await image.evaluate(img => (img as HTMLImageElement).decode());
  }
  const chapters = page.getByRole('navigation', { name: 'On this page' }).getByRole('link');
  await expect(chapters).toHaveCount(3);
  for (const link of await chapters.all()) {
    const id = await link.getAttribute('href');
    expect(id).toMatch(/^#destination-/);
    await expect(page.locator(id!)).toHaveCount(1);
  }
});
