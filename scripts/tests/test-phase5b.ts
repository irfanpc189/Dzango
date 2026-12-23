import assert from 'node:assert/strict';
import { destinations, getDestination, getPublishedDestinations, type Treasure } from '../../data/destinations';
import { getImage, images } from '../../data/images';
import { getState, states } from '../../data/states';
import sitemap from '../../app/sitemap';

// 1. Publishing isolation & baseline data integrity
const published = getPublishedDestinations();
assert.equal(destinations.length, 36, 'Expected 36 total destinations');
assert.equal(published.length, 36, 'Expected 36 published destinations');
assert.deepEqual(
  published.map((d) => d.id).sort(),
  ['agartala', 'agatti-island', 'aizawl', 'ajanta-ellora', 'alleppey', 'amritsar', 'araku-valley', 'bodh-gaya', 'cherrapunji', 'chitrakote-falls', 'darjeeling', 'diu', 'gangtok', 'hampi', 'havelock-island', 'hyderabad', 'jaipur', 'kaziranga', 'khajuraho', 'kohima', 'konark', 'kurukshetra', 'kutch', 'ladakh', 'loktak-lake', 'madurai', 'netarhat', 'old-delhi', 'old-goa', 'puducherry', 'rishikesh', 'rock-garden', 'spiti-valley', 'srinagar', 'tawang', 'varanasi'],
  'Published destination IDs must match all 36 approved chapters',
);

// 2. Credits production visibility parity (only published destination assets exposed)
const publishedImageIds = new Set(
  published.flatMap((d) => [...(d.images ?? []), ...(d.gallery ?? [])]),
);
const visibleInProdCredits = Object.entries(images).filter(([id]) => publishedImageIds.has(id));
assert.ok(visibleInProdCredits.length > 0, 'Published destinations must have cleared credits');
for (const [id, img] of visibleInProdCredits) {
  assert.equal(img.status, 'cleared', `Published credit ${id} must be cleared`);
  assert.ok(img.destinationId, `Published credit ${id} must have destinationId`);
  const owner = getDestination(img.destinationId);
  assert.equal(owner?.status, 'published', `Prod credit ${id} must not belong to draft ${img.destinationId}`);
}

// 3. Sitemap isolation (no draft destination routes)
const sitemapEntries = sitemap();
const urls = sitemapEntries.map((entry) => entry.url);
assert.equal(urls.length, 5 + 36 + 36, 'Sitemap should contain 5 core + 36 published + 36 state routes');
assert.ok(urls.some((url) => url.endsWith('/films')), 'Sitemap should include /films');
for (const d of destinations) {
  if (d.status === 'draft') {
    assert.ok(
      !urls.some((u) => u.endsWith(`/destinations/${d.id}`)),
      `Draft destination ${d.id} must never appear in sitemap`,
    );
  }
}

// 4. State coverage & destination-to-state referential integrity
assert.equal(states.length, 36, 'Expected 36 states/UTs');
for (const d of destinations) {
  const st = getState(d.state);
  assert.ok(st, `Destination ${d.id} references unknown state ${d.state}`);
  for (const imgId of [...(d.images ?? []), ...(d.gallery ?? [])]) {
    const img = getImage(imgId);
    assert.ok(img, `Destination ${d.id} references missing image ${imgId}`);
  }
}

// 5. Explore search, filter & deterministic sort checks
function filterExplore(opts: { q?: string; state?: string[]; treasure?: Treasure[]; month?: number; sort?: 'featured' | 'name' | 'state' }) {
  const q = (opts.q ?? '').trim().toLowerCase();
  const filtered = destinations.filter((d) => {
    const stateOk = !opts.state?.length || opts.state.includes(d.state);
    const tags = d.treasureTags ?? [];
    const treasureOk = !opts.treasure?.length || opts.treasure.some((t) => tags.includes(t));
    const monthOk = !opts.month || Boolean(d.facts?.bestSeason?.value.months?.includes(opts.month));
    if (!stateOk || !treasureOk || !monthOk) return false;
    if (!q) return true;
    const stateName = getState(d.state)?.name ?? d.state;
    const haystack = [d.title, d.name, stateName, d.tagline, ...(d.treasureTags ?? []), ...(d.moods ?? [])]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
  if (opts.sort === 'name') return [...filtered].sort((a, b) => a.title.localeCompare(b.title));
  if (opts.sort === 'state') {
    return [...filtered].sort((a, b) => {
      const sa = getState(a.state)?.name ?? a.state;
      const sb = getState(b.state)?.name ?? b.state;
      return sa.localeCompare(sb) || a.title.localeCompare(b.title);
    });
  }
  return filtered;
}

assert.equal(filterExplore({ q: '  kerala  ' })[0]?.id, 'alleppey', 'Whitespace-normalized search should match Kerala -> alleppey');
assert.equal(filterExplore({ q: 'nonexistent-place-xyz' }).length, 0, 'Unknown query should return 0 results');
const sortedByName = filterExplore({ sort: 'name' });
for (let i = 1; i < sortedByName.length; i += 1) {
  assert.ok(sortedByName[i - 1].title.localeCompare(sortedByName[i].title) <= 0, 'Name sort must be deterministic A-Z');
}
const janFiltered = filterExplore({ month: 1, treasure: ['nature'] });
assert.ok(janFiltered.length > 0 && janFiltered.every((d) => d.facts?.bestSeason?.value.months?.includes(1)), 'Month + treasure combined filter must only include destinations verified for that month');

console.log('Phase 5B regression tests passed: publishing isolation, credits visibility, sitemap, state integrity, search/filter/sort.');
