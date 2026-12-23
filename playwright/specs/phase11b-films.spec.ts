import { expect, test } from '@playwright/test';

const provider = 'https://www.youtube-nocookie.com/**';
const path = '/film-player-review';
const draftPreviews = [
  ['mon-shugu-habitats-trust', "Mon Shugu: Northeast India's 1000-Year-Old Paper Craft | THT Films", 'lzPhkKGnqQI', '/states/arunachal-pradesh'],
  ['sankirtana-unesco', 'Sankirtana, ritual singing, drumming and dancing of Manipur', 'TaIr4jvY9vE', '/states/manipur'],
  ['buddhist-chanting-ladakh', 'Buddhist chanting of Ladakh, India', '0CvWZvoIqws', '/states/ladakh'],
  ['sohrai-murals-ichcap', 'India_Sohrai: Murals of Memory', 'R4OsFwSAp-c', '/states/jharkhand'],
] as const;

const phase11d3Drafts = [
  ['kalbelia-unesco', 'Kalbelia folk songs and dances of Rajasthan', 'RGGmW5CQmdw', ['/states/rajasthan']],
  ['tingvong-lepcha-sikkim', '1. Tingvong: A Lepcha Village in Sikkim (2005)', '6HkdE155PdM', ['/states/sikkim']],
  ['tripura-ethnic-heritage-ezcc', 'Cultural Heritage of The Ethnic People of Tripura | Documentary | EZCC', 'pgbXFDtB-pY', ['/states/tripura']],
  ['andaman-corals-sansad', "Special Report - अंडमान का खज़ाना | Andaman's Corals - The Jewels of our Ecosystem", 'UWhwWHGjdhE', ['/states/andaman-and-nicobar-islands']],
  ['kutiyattam-unesco', 'Kutiyattam, Sanskrit Theatre', 'sHGfu-wdVfw', ['/states/kerala']],
  ['garba-gujarat-unesco', 'Garba of Gujarat', '4xrxfFkefKw', ['/states/gujarat']],
  ['bastar-dussehra-sansad', "Sansad TV Special: Bastar Dussehra: The World's Longest Festival | 18 Oct, 2026", 'iGeMuDrcmlU', ['/states/chhattisgarh']],
  ['amur-falcon-nagaland-tht', "Falcon Capital of the World: Nagaland's Amur Falcon | THT Films", 'WqJa3sVSyYM', ['/states/nagaland']],
  ['deepor-beel-assam-tht', "A Vanishing Lifeline: Assam's Deepor Beel | THT Films", 'G3v1Bg3es_s', ['/states/assam']],
  ['shenmos-kibber-greenhub', "SHEN MO's of Kibber", 'Xu4_WN8HV9s', ['/states/himachal-pradesh', '/destinations/spiti-valley']],
  ['khajuraho-films-division', 'Khajuraho', 'B6cqE4VZriA', ['/states/madhya-pradesh', '/destinations/khajuraho']],
] as const;

test('the film review surface is private by default', async ({ request }) => {
  test.skip(process.env.DZONGA_FILM_REVIEW === '1', 'Review server is explicitly enabled');
  expect((await request.get(path)).status()).toBe(404);
  expect((await request.get(path + '?film=choora-ncf')).status()).toBe(404);
  expect((await request.get(path + '?film=sewn-boats-kerala')).status()).toBe(404);
  for (const [id] of draftPreviews) {
    expect((await request.get(path + '?film=' + id)).status()).toBe(404);
  }
  for (const [id, , videoId, routes] of phase11d3Drafts) {
    expect((await request.get(path + '?film=' + id)).status()).toBe(404);
    for (const route of routes) {
      const page = await request.get(route);
      expect(page.status(), route).toBe(200);
      expect(await page.text(), `${route} leaked ${id}`).not.toContain(videoId);
    }
  }
});

test.describe('film screening on the loopback review build', () => {
  test.skip(process.env.DZONGA_FILM_REVIEW !== '1', 'Requires the opt-in local review server');

  test('candidate previews use their cleared covers and exact deferred embeds', async ({ page, request }) => {
    expect((await request.get(path + '?film=unknown')).status()).toBe(404);
    await page.route(provider, route => route.fulfill({ body: 'Mock review player' }));

    for (const [id, title, videoId] of [
      ['choora-ncf', 'Choora', '9zp16uMcqfU'],
      ['sewn-boats-kerala', 'The Sewn Boats of Kerala', 'xtpZPvpRMr4'],
      ...draftPreviews,
      ...phase11d3Drafts,
    ]) {
      await page.goto(path + '?film=' + id);
      await expect(page.getByRole('heading', { name: title, exact: true })).toBeVisible();
      const cover = page.locator('.film-chapter figure img');
      await cover.scrollIntoViewIfNeeded();
      await cover.evaluate((img: HTMLImageElement) => img.decode());
      await expect(page.locator('iframe')).toHaveCount(0);
      await page.getByRole('button', { name: 'Play film on YouTube' }).click();
      const dialog = page.getByRole('dialog');
      await expect(dialog.locator('iframe')).toHaveAttribute('src', 'https://www.youtube-nocookie.com/embed/' + videoId);
      await dialog.getByRole('button', { name: 'Close film' }).click();
      await expect(page.locator('iframe')).toHaveCount(0);
    }
  });

  for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    test('intentional load, keyboard close and history at ' + viewport.width, async ({ page }, testInfo) => {
      let requests = 0;
      await page.route(provider, async route => {
        requests += 1;
        await route.fulfill({ contentType: 'text/html', body: '<button>Mock provider play</button>' });
      });
      await page.setViewportSize(viewport);
      await page.goto(path);
      const trigger = page.getByRole('button', { name: 'Play film on YouTube' });
      await expect(trigger).toBeVisible();
      const cover = page.getByRole('img', { name: 'Pangong Tso lake in Ladakh' });
      await cover.evaluate((img: HTMLImageElement) => img.decode());
      expect(requests).toBe(0);
      await expect(page.locator('iframe')).toHaveCount(0);
      await page.screenshot({ path: testInfo.outputPath('cover.png') });
      await trigger.focus();
      await page.keyboard.press('Enter');
      const dialog = page.getByRole('dialog');
      await expect(dialog).toBeVisible();
      await expect(dialog.getByRole('button', { name: 'Close film' })).toBeFocused();
      await expect(page.frameLocator('.film-screening iframe').getByRole('button')).toHaveText('Mock provider play');
      await page.screenshot({ path: testInfo.outputPath('screening.png'), animations: 'disabled' });
      await page.keyboard.press('Escape');
      await expect(page.locator('iframe')).toHaveCount(0);
      await expect(trigger).toBeFocused();
      await trigger.click();
      await expect(dialog).toBeVisible();
      await page.goto('/credits');
      await page.goBack();
      await expect(trigger).toBeVisible();
      await expect(page.locator('iframe')).toHaveCount(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(viewport.width);
    });
  }

  test('a stalled provider can be retried or dismissed under reduced motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.route(provider, () => {});
    await page.goto(path);
    const trigger = page.getByRole('button', { name: 'Play film on YouTube' });
    await trigger.click();
    await expect(page.getByRole('status')).toHaveText('The player did not load.', { timeout: 15000 });
    await expect(page.locator('iframe')).toHaveCount(0);
    await expect(page.getByRole('link', { name: /Watch at the original source/ })).toBeVisible();
    await page.getByRole('button', { name: 'Try again' }).click();
    await expect(page.locator('iframe')).toHaveCount(1);
    await page.getByRole('button', { name: 'Close film' }).click();
    await expect(page.locator('iframe')).toHaveCount(0);
    await expect(trigger).toBeFocused();
  });
});
