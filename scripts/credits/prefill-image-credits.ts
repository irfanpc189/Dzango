import fs from 'node:fs';
import path from 'node:path';
import { parseCsvTable, serializeCsv } from '../lib/csv';
import { atomicWriteFileSync } from '../lib/fs-safe';

const normalizePublicFilePath = (value: string) =>
  value.replace(/\\/g, '/').replace(/\/+/g, '/').replace(/^.*\/public\//i, '/').replace(/^\/?/, '/');

export function prefillImageCredits(options?: { rootDir?: string; dryRun?: boolean }): {
  unsplash: number;
  plus: number;
  other: number;
  noHost: number;
  unmatched: number;
} {
  const cwd = options?.rootDir ?? process.cwd();
  const dryRun = options?.dryRun ?? false;
  const creditsPath = path.join(cwd, 'image-credits.csv');
  const sourcesPath = path.join(cwd, 'image-sources.csv');

  if (!fs.existsSync(sourcesPath)) {
    throw new Error(`Missing ${sourcesPath}`);
  }
  if (!fs.existsSync(creditsPath)) {
    throw new Error(`Missing ${creditsPath}. Run npm run credits:export first.`);
  }

  const sourceTable = parseCsvTable(fs.readFileSync(sourcesPath, 'utf8'), {
    requiredColumns: ['file', 'host'],
    uniqueKeyColumn: 'file',
  });
  const sources = new Map<string, string>();
  for (const row of sourceTable.rows) {
    sources.set(normalizePublicFilePath(row.file), row.host ?? '');
  }

  const creditTable = parseCsvTable(fs.readFileSync(creditsPath, 'utf8'), {
    requiredColumns: ['id', 'file', 'license'],
    uniqueKeyColumn: 'id',
  });

  const headers = [...creditTable.headers];
  for (const col of ['unsplash_cdn_id', 'lens_url', 'tineye_url', 'notes']) {
    if (!headers.includes(col)) {
      headers.push(col);
      for (const row of creditTable.rows) {
        row[col] = '';
      }
    }
  }

  let unsplash = 0;
  let plus = 0;
  let other = 0;
  let noHost = 0;
  let unmatched = 0;

  for (const row of creditTable.rows) {
    const hostUrl = sources.get(normalizePublicFilePath(row.file ?? ''));
    if (hostUrl === undefined) {
      unmatched += 1;
      continue;
    }

    let hostname = '';
    let parsedUrl: URL | null = null;
    try {
      parsedUrl = new URL(hostUrl.trim());
      hostname = parsedUrl.hostname.toLowerCase();
    } catch {
      parsedUrl = null;
    }

    if (hostname === 'images.unsplash.com' && parsedUrl) {
      unsplash += 1;
      if (!row.license) row.license = 'unsplash';
      const clean = `${parsedUrl.origin}${parsedUrl.pathname}`;
      const match = parsedUrl.pathname.match(/photo-\d+-[A-Za-z0-9]+/);
      if (!row.unsplash_cdn_id) row.unsplash_cdn_id = match?.[0] ?? '';
      if (!row.lens_url) row.lens_url = `https://lens.google.com/uploadbyurl?url=${encodeURIComponent(clean)}`;
      if (!row.tineye_url) row.tineye_url = `https://tineye.com/search?url=${encodeURIComponent(clean)}`;
    } else if (hostname === 'plus.unsplash.com') {
      plus += 1;
      if (!row.notes) row.notes = 'UNSPLASH+ - not covered by free licence, replace image';
    } else if (hostname) {
      other += 1;
      if (!row.notes) row.notes = `source unproven: ${hostname}`;
    } else {
      noHost += 1;
      if (!row.notes) row.notes = 'source unproven: empty';
    }
  }

  if (!dryRun) {
    const output = serializeCsv(headers, creditTable.rows, {
      eol: creditTable.eol,
      quoteAll: true,
      trailingNewline: true,
    });
    atomicWriteFileSync(creditsPath, output);
  }

  return { unsplash, plus, other, noHost, unmatched };
}

if (require.main === module) {
  const dryRun = process.argv.includes('--dry-run');
  const stats = prefillImageCredits({ rootDir: process.cwd(), dryRun });
  if (dryRun) console.log('[dry-run] No files written.');
  console.log(`images.unsplash.com: ${stats.unsplash}`);
  console.log(`plus.unsplash.com: ${stats.plus}`);
  console.log(`other hosts: ${stats.other}`);
  console.log(`no host: ${stats.noHost}`);
  console.log(`rows unmatched: ${stats.unmatched}`);
}
