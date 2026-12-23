import { films } from '../../data/films';
import { getFilmEmbedUrl } from '../../lib/film-providers';

type HealthResult = {
  id: string;
  status: 'draft' | 'published';
  availability: string;
  sourceUrl: string;
  sourceStatus: number | string;
  embedCheck: number | string;
  providerTitle?: string;
  ok: boolean;
  notes: string[];
};

const includeDrafts = process.argv.includes('--all');
const targets = includeDrafts ? films : films.filter((film) => film.status === 'published');

async function probeUrl(url: string): Promise<{ status: number | string; text?: string }> {
  try {
    const res = await fetch(url, {
      method: 'GET',
      signal: AbortSignal.timeout(12000),
      headers: { 'User-Agent': 'DZONGA-Maintenance-Check/1.0' },
    });
    const text = res.ok ? await res.text() : undefined;
    return { status: res.status, text };
  } catch (err) {
    return { status: err instanceof Error ? err.message : 'fetch-error' };
  }
}

async function checkFilm(film: (typeof films)[number]): Promise<HealthResult> {
  const notes: string[] = [];
  const embed = getFilmEmbedUrl(film.media);
  let embedCheck: number | string = 'link-only';
  let providerTitle: string | undefined;

  if (film.media.provider === 'youtube' && embed) {
    const oe = await probeUrl(
      `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(film.sourceUrl)}`,
    );
    embedCheck = oe.status;
    if (oe.status === 200 && oe.text) {
      try {
        const data = JSON.parse(oe.text) as { title?: string };
        providerTitle = data.title;
        if (providerTitle && providerTitle !== film.title) {
          notes.push(`Title differs from provider oEmbed: "${providerTitle}"`);
        }
      } catch {
        notes.push('Could not parse YouTube oEmbed JSON.');
      }
    } else {
      notes.push(`YouTube oEmbed returned ${oe.status} (check removal, privacy or embedding).`);
    }
  } else if (film.media.provider === 'vimeo' && embed) {
    const oe = await probeUrl(
      `https://vimeo.com/api/oembed.json?url=${encodeURIComponent(film.sourceUrl)}`,
    );
    embedCheck = oe.status;
    if (oe.status !== 200) {
      notes.push(`Vimeo oEmbed returned ${oe.status} (check domain restriction or privacy).`);
    }
  }

  const source = await probeUrl(film.sourceUrl);
  const ok =
    source.status === 200 &&
    (embedCheck === 'link-only' || embedCheck === 200);
  if (source.status !== 200) {
    notes.push(`Original source returned ${source.status}.`);
  }

  return {
    id: film.id,
    status: film.status,
    availability: film.availability,
    sourceUrl: film.sourceUrl,
    sourceStatus: source.status,
    embedCheck,
    providerTitle,
    ok,
    notes,
  };
}

async function main() {
  if (process.argv.includes('--help')) {
    console.log('Usage: npm run films:check [-- --all]');
    console.log('Checks official oEmbed endpoints and source HTTP status without downloading media.');
    return;
  }
  const results: HealthResult[] = [];
  for (const film of targets) {
    results.push(await checkFilm(film));
  }
  const failing = results.filter((r) => !r.ok);
  for (const r of results) {
    const tag = r.ok ? 'OK  ' : 'FAIL';
    console.log(`${tag} ${r.id} [${r.status}] source=${r.sourceStatus} oembed=${r.embedCheck}`);
    for (const n of r.notes) console.log(`     - ${n}`);
  }
  console.log(`\nChecked ${results.length} record(s), ${failing.length} issue(s).`);
  console.log('Note: oEmbed confirms public metadata/embed eligibility only — not live playback or caption accuracy.');
  if (failing.length) process.exitCode = 1;
}

main();
