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

const phase11d4Drafts = [
  ['hampi-valley-of-the-kings', 'Hampi - Valley of the Kings - documentary about wildlife conservation in India', 'cWhzd6YvpBQ', ['/states/karnataka', '/destinations/hampi']],
  ['madurai-naiks-films-division', 'Madurai of the Naiks', 'wqhHygKtuCY', ['/states/tamil-nadu', '/destinations/madurai']],
  ['konark-films-division', 'Konark', 'a-pYWFZ9gtQ', ['/states/odisha', '/destinations/konark']],
  ['ajanta-painted-delight-pb', 'Ajanta - The Painted Delight | World Heritage Monuments of India | Ep. 03', '4ApssyKuKrE', ['/states/maharashtra', '/destinations/ajanta-ellora']],
  ['old-goa-faith-architecture-pb', 'Old Goa - Where Faith Meets Architecture | World Heritage Monuments of India | Ep. 09', 'cVVkyNHZ85A', ['/states/goa', '/destinations/old-goa']],
  ['sunderbans-wildlife-pb', 'Flora & Fauna of India | Wildlife in Sunderbans | Ep. 01', '0Z40RamKkQM', ['/states/west-bengal']],
  ['land-of-enlightenment-fd', 'Land Of Enlightenment', 'KlPXJTn-314', ['/states/bihar', '/destinations/bodh-gaya']],
  ['kashmir-living-water-pb', 'Living on the Water | Kashmir | Spectacular India | Episode - 4', 'D9hbAhsWHfM', ['/states/jammu-and-kashmir']],
  ['pondicherry-french-window-pb', 'Pondicherry - Through A French Window | Take A Break | Episode 11', 'XnOhJaC4Qrw', ['/states/puducherry', '/destinations/puducherry']],
  ['chandigarh-nature-trails-pb', 'Chandigarh | Nature Trails | Episode - 5', '6i1M34U9STU', ['/states/chandigarh']],
  ['shahjahanabad-sansad', 'Talking History |10| Delhi: Shahjahanabad - The City of Gold', 'quvN6P6khIQ', ['/states/delhi', '/destinations/old-delhi']],
  ['amritsar-tale-of-city-sansad', 'Talking History – Season 2: Amritsar: The Tale of A City', 'yai8wj70BPQ', ['/states/punjab', '/destinations/amritsar']],
  ['world-cup-cicada-meghalaya-tht', "World Cup Cicada: Meghalaya's Rare Forest Delicacy | THT Films", 'o3L93Wbsx38', ['/states/meghalaya']],
  ['thangnang-mizoram-tht', "Thangnang: Mizoram's Famous Stink Bug | THT Films", '_arOq0dncKg', ['/states/mizoram']],
  ['diu-ahmedpur-mandvi-pb', 'Looking Beyond | Ahmedpur Mandvi & Diu | Travel Series', 'jU8YOCHD6UI', ['/states/dadra-and-nagar-haveli-and-daman-and-diu']],
  ['ramman-garhwal-unesco', 'Ramman: religious festival and ritual theatre of the Garhwal Himalayas, India', 'TNvPNwOvWOg', ['/states/uttarakhand']],
  ['ramlila-unesco', 'Ramlila - the Traditional Performance of the Ramayana', '89dtCI4oNzU', ['/states/uttar-pradesh']],
  ['amaravati-sculpture-pb', 'THE SCULPTURE OF INDIA EPI 05 PROFUSION OF LIFE AMARAVATI AND NAGARJUNAKONDA', 'HBQyXn8x1Q0', ['/states/andhra-pradesh']],
  ['hyderabad-lakes-pb', 'Hyderabad lakes, Conservation Movements, & Air Pollution | Living on the Edge | Ep. 22', 'qX7oBxD90oU', ['/states/telangana', '/destinations/hyderabad']],
] as const;

const contemporaryDrafts = [
  ["raat-ki-jagmag","Raat ki Jagmag | CCF 2023","7G4doGrtEDs",["/states/gujarat"]],
  ["shab-parak","Shab-Parak | The Night-Fliers","HkCnK6uhsyY",["/states/delhi"]],
  ["janwaar-skateboarding","Skateboarding Changing Lives | Janwaar","6Zej3ETkv64",["/states/madhya-pradesh"]],
  ["west-sikkim-ronnie-barty","This Is the Sikkim No One Shows You (West Sikkim)","OQthUZMgiS0",["/states/sikkim"]],
  ["last-honey-hunter-wui","The Last Honey Hunter: Nagaland's Vanishing Cliffside Tradition | THT Films","HWOONor8AAo",["/states/nagaland"]],
  ['into-the-depths-roundglass', 'Into the Depths', 'lZEkOATLKJ8', ['/states/andaman-and-nicobar-islands']],
  ['changthang-nomads-gupta', 'Life in India’s Most Remote Place | Himalayan Nomads of Changthang Ladakh', 'p_4o2haEQsE', ['/states/ladakh', '/destinations/ladakh']],
  ['ajrakh-timeless-prints-iiad', 'Ajrakh: Timeless Prints of Kutch | A documentary by Fashion Communication at IIAD', '9uLvFrqTZq4', ['/states/gujarat', '/destinations/kutch']],
] as const;

test('the film review surface is private by default', async ({ request }) => {
  test.skip(process.env.DZONGA_FILM_REVIEW === '1', 'Review server is explicitly enabled');
  expect((await request.get(path)).status()).toBe(404);
  expect((await request.get(path + '?film=choora-ncf')).status()).toBe(404);
  expect((await request.get(path + '?film=sewn-boats-kerala')).status()).toBe(404);
  for (const [id] of draftPreviews) {
    expect((await request.get(path + '?film=' + id)).status()).toBe(404);
  }
  for (const [id, , videoId, routes] of [...phase11d3Drafts, ...phase11d4Drafts, ...contemporaryDrafts]) {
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
    test.setTimeout(120_000);
    expect((await request.get(path + '?film=unknown')).status()).toBe(404);
    await page.route(provider, route => route.fulfill({ body: 'Mock review player' }));

    for (const [id, title, videoId] of [
      ['choora-ncf', 'Choora', '9zp16uMcqfU'],
      ['sewn-boats-kerala', 'The Sewn Boats of Kerala', 'xtpZPvpRMr4'],
      ...draftPreviews,
      ...phase11d3Drafts,
      ...phase11d4Drafts,
      ...contemporaryDrafts,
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
