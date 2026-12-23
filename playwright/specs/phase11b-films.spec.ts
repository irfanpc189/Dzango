import { expect, test } from '@playwright/test';
import { films } from '../../data/films';
import historicalFilms from '../../docs/research/PHASE_11G_HISTORICAL_FILM_RECORDS.json';

const provider = 'https://www.youtube-nocookie.com/**';
const path = '/film-player-review';
test('the film review surface is private by default', async ({ request }) => {
  test.skip(process.env.DZONGA_FILM_REVIEW === '1', 'Review server is explicitly enabled');
  expect((await request.get(path)).status()).toBe(404);
  expect((await request.get(path + '?film=' + historicalFilms[0].id)).status()).toBe(404);
  for (const draft of films) {
    expect((await request.get(path + '?film=' + draft.id)).status(), draft.id).toBe(404);
  }
});

test.describe('film screening on the loopback review build', () => {
  test.skip(process.env.DZONGA_FILM_REVIEW !== '1', 'Requires the opt-in local review server');

  test('the opt-in player cannot resolve historical catalogue IDs', async ({ request }) => {
    expect(historicalFilms).toHaveLength(44);
    for (const { id } of historicalFilms) {
      expect((await request.get(path + '?film=' + id)).status(), id).toBe(404);
    }
  });

  test('active cinematic travel draft previews render cleared covers and exact deferred embeds', async ({ page }) => {
    test.setTimeout(90000);
    await page.route(provider, route => route.fulfill({ contentType: 'text/html', body: '<p>Mock embed</p>' }));
    expect(films).toHaveLength(35);
    for (const draft of films) {
      await page.goto(path + '?film=' + draft.id);
      await expect(page.getByRole('button', { name: 'Play film on YouTube' })).toBeVisible();
      await expect(page.locator('iframe')).toHaveCount(0);
      await page.locator('.film-chapter img').evaluate((img: HTMLImageElement) => img.decode());
      if ('videoId' in draft.media) {
        await page.getByRole('button', { name: 'Play film on YouTube' }).click();
        await expect(page.getByRole('dialog').locator('iframe')).toHaveAttribute(
          'src',
          `https://www.youtube-nocookie.com/embed/${draft.media.videoId}`,
        );
        await page.keyboard.press('Escape');
        await expect(page.locator('iframe')).toHaveCount(0);
      }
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
