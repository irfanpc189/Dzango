import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';
import { getPublishedDestinations } from '../../data/destinations';
import { formatLicense, getImage } from '../../data/images';
import { getState } from '../../data/states';

const directions = {
  horizon: ['Beyond the Horizon', 'Approach a landscape', 'Choose a place to bring its photographic plane toward the camera.'],
  archive: ['The Moving Archive', 'Read the contact sheet', 'Move forward or back through the plates, or narrow the archive by region.'],
  expedition: ['The Expedition', 'Travel between landscapes', 'Follow the field notes on foot, from one environment to the next.'],
} as const;
type Direction = keyof typeof directions;
const escape = (value: string) => value.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const places = getPublishedDestinations().flatMap(place => {
  const photo = place.images?.[0] && getImage(place.images[0]);
  if (!photo || photo.status !== 'cleared') return [];
  return [{ id: place.id, title: place.title, state: getState(place.state)?.name ?? place.state,
    note: place.tagline ?? '', search: [place.title, place.region, ...(place.treasureTags ?? []), ...(place.moods ?? [])].join(' '), photo }];
});
const assets = new Map([
  ['/lab.css', ['scripts/explore-lab/lab.css', 'text/css']],
  ['/lab.js', ['scripts/explore-lab/lab.js', 'text/javascript']],
  ['/switzer.woff2', ['app/fonts/switzer/Switzer-Variable.woff2', 'font/woff2']],
  ['/unbounded.woff2', ['app/fonts/unbounded/unbounded-latin-600-normal.woff2', 'font/woff2']],
]);
const sizes = [640, 1280, 1920];
const photos = new Map<string, Promise<Buffer>>();
for (const { id, photo } of places) for (const width of sizes) {
  photos.set('/photo/' + id + '/' + width, sharp(join('public', photo.file)).rotate()
    .resize({ width, withoutEnlargement: true }).webp({ quality: 78 }).toBuffer());
}
const photograph = (place: typeof places[number]) => '<img src="/photo/' + place.id + '/1280" srcset="' +
  sizes.map(width => '/photo/' + place.id + '/' + width + ' ' + width + 'w').join(', ') +
  '" sizes="(max-width: 680px) 90vw, 70vw" alt="' + escape(place.photo.alt) + '" decoding="async">';
const credit = ({ photo }: typeof places[number]) => '<a href="' + escape(photo.sourceUrl) + '">' + escape(photo.creator) + '</a> · <a href="' + escape(photo.licenseUrl) + '">' + escape(formatLicense(photo.license, photo.licenseUrl)) + '</a>';
const links = Object.entries(directions).map(([key, [title]]) => '<a href="/' + key + '">' + title + '</a>').join('');
const go = (direction: Direction, place: typeof places[number]) => '<a class="open" href="/' + direction + '/field/' + place.id + '">Open field note <span aria-hidden="true">↗</span></a>';
const article = (direction: Direction, place: typeof places[number], index: number) =>
  '<article class="plate" id="plate-' + place.id + '" data-id="' + place.id + '" data-title="' + escape(place.title) + '" data-state="' + escape(place.state) + '" data-search="' + escape(place.search) + '"><figure>' + photograph(place) + '<figcaption>' + credit(place) + '</figcaption></figure><div class="ledger"><p class="label">' + escape(place.state) + '</p><h2>' + escape(place.title) + '</h2><p>' + escape(place.note) + '</p>' + go(direction, place) + '</div><span class="folio" aria-hidden="true">0' + (index + 1) + '</span></article>';

const index = '<main id="main" class="comparison"><p class="label">Explore creative studies</p><h1>Three ways<br>into India.</h1><div class="choices">' + Object.entries(directions).map(([key, [title, heading, note]], i) =>
  '<a href="/' + key + '">' + photograph(places[i]) + '<span class="label">' + heading + '</span><strong>' + title + '</strong><p>' + note + '</p></a>').join('') + '</div></main>';

function experience(direction: Direction) {
  const [title, heading, note] = directions[direction];
  return '<main id="main" class="experience ' + direction + '"><section class="opening"><p class="label">' + heading + '</p><h1>' + title + '</h1><p>' + note + '</p></section><form class="filters" role="search"><label>Search places<input name="q" type="search"></label><label>Region<select name="region"><option value="">All regions</option>' +
    Array.from(new Set(places.map(p => p.state))).sort().map(state => '<option>' + escape(state) + '</option>').join('') +
    '</select></label><label>Order<select name="sort"><option value="">Field sequence</option><option value="az">Name A–Z</option><option value="za">Name Z–A</option></select></label><button type="submit">Apply</button></form>' +
    '<div class="transport"><p role="status"></p><div class="steps"><button type="button" data-step="-1" aria-label="Previous landscape">←</button><button type="button" data-step="1" aria-label="Next landscape">→</button></div></div>' +
    '<div class="scene" aria-label="Published landscapes"><div class="camera">' + places.map((place, i) => article(direction, place, i)).join('') + '</div></div><nav class="places" aria-label="Choose landscape">' +
    places.map(place => '<a href="#plate-' + place.id + '" data-choice="' + place.id + '">' + escape(place.title) + '</a>').join('') + '</nav></main>';
}

function field(direction: Direction, place: typeof places[number]) {
  return '<main id="main" class="field"><a id="return" href="/' + direction + '">← Return to ' + directions[direction][0] +
    '</a><figure data-shared="' + place.id + '">' + photograph(place) + '<figcaption>' + credit(place) +
    '</figcaption></figure><p class="label">' + escape(place.state) + '</p><h1>' + escape(place.title) + '</h1><p>' + escape(place.note) +
    '</p><a class="open" href="http://127.0.0.1:' + productionPort + '/destinations/' + place.id + '">Read published destination ↗</a></main>';
}

const productionPort = Number(process.env.DZONGA_PRODUCTION_PORT ?? 3190);
const port = Number(process.env.DZONGA_EXPLORE_LAB_PORT ?? 3193);
const documentHtml = (body: string, title: string) => '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' +
  escape(title) + ' · DZÖNGA</title><link rel="stylesheet" href="/lab.css"><script type="module" src="/lab.js"></script><a class="skip" href="#main">Skip to content</a><header class="mast"><a class="wordmark" href="/">DZÖNGA</a><nav aria-label="Compare directions">' +
  links + '</nav></header>' + body + '<footer><a href="/">Compare all directions ↗</a></footer></html>';

createServer(async (req, res) => {
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  try {
    const path = new URL(req.url ?? '/', 'http://127.0.0.1').pathname;
    const photo = photos.get(path);
    if (photo) {
      res.writeHead(200, { 'Content-Type': 'image/webp', 'Cache-Control': 'private, max-age=300' }).end(await photo);
      return;
    }
    const asset = assets.get(path);
    if (asset) {
      const file = join(process.cwd(), asset[0]);
      res.writeHead(200, { 'Content-Type': asset[1] }).end(await readFile(file));
      return;
    }
    const [, key, section, id, extra] = path.split('/');
    const direction = Object.hasOwn(directions, key) ? key as Direction : undefined;
    const place = places.find(item => item.id === id);
    const body = path === '/' ? index : direction && !section ? experience(direction) :
      direction && section === 'field' && place && !extra ? field(direction, place) : null;
    res.writeHead(body ? 200 : 404, { 'Content-Type': 'text/html; charset=utf-8' })
      .end(documentHtml(body ?? '<main id="main"><h1>Field note unavailable</h1></main>', direction ? directions[direction][0] : 'Explore Lab'));
  } catch { res.destroy(); }
}).listen(port, '127.0.0.1', () => console.log('Explore lab http://127.0.0.1:' + port));
