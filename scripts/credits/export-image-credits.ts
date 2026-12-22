import fs from 'node:fs';
import path from 'node:path';
import { parseCsvTable, serializeCsv } from '../lib/csv';
import { atomicWriteFileSync, type Eol } from '../lib/fs-safe';
import {
  compareAscii,
  IMAGE_CREDITS_HEADERS,
  readImageRegistry,
  resolveRegistryImages,
} from '../lib/image-registry';

const rootDir = process.cwd();
const dryRun = process.argv.includes('--dry-run');

function guessSourceFromFilename(file: string): [string, string, string] {
  const name = path.basename(file);
  const unsplash = name.match(/^(.+)-([A-Za-z0-9]+)-unsplash\.[^.]+$/i);
  if (unsplash) return ['unsplash', unsplash[1], `https://unsplash.com/photos/${unsplash[2]}`];
  const pexels = name.match(/^pexels-(.+)-([0-9]+)\.[^.]+$/i);
  if (pexels) return ['pexels', pexels[1], `https://www.pexels.com/photo/${pexels[2]}/`];
  if (/^.+-[0-9]+\.[^.]+$/i.test(name)) return ['pixabay?', '', ''];
  return ['', '', ''];
}

export function exportImageCredits(options?: { rootDir?: string; dryRun?: boolean }): {
  rowCount: number;
  guessedCount: number;
  outputPath: string;
} {
  const cwd = options?.rootDir ?? rootDir;
  const isDryRun = options?.dryRun ?? false;
  const outputPath = path.join(cwd, 'image-credits.csv');

  const parsedRegistry = readImageRegistry(cwd);
  const images = resolveRegistryImages(parsedRegistry);

  const existingById = new Map<string, Record<string, string>>();
  let eol: Eol = '\n';
  if (fs.existsSync(outputPath)) {
    const table = parseCsvTable(fs.readFileSync(outputPath, 'utf8'), {
      requiredColumns: ['id'],
      uniqueKeyColumn: 'id',
      allowEmpty: true,
    });
    eol = table.eol;
    for (const row of table.rows) {
      existingById.set(row.id.trim(), row);
    }
  }

  const headers = Array.from(IMAGE_CREDITS_HEADERS);
  const ids = Object.keys(images).sort(compareAscii);
  let guessedCount = 0;

  const rows: Record<string, string>[] = ids.map((id) => {
    const image = images[id];
    const [guessedSource, guessedCreator, guessedSourceUrl] = guessSourceFromFilename(image.file);
    if (guessedSource) guessedCount += 1;
    const prior = existingById.get(id) ?? {};

    return {
      id,
      file: image.file,
      destinationId: prior.destinationId || image.destinationId || '',
      guessed_source: guessedSource,
      guessed_creator: guessedCreator,
      guessed_source_url: guessedSourceUrl,
      license: prior.license || image.license || '',
      creator: prior.creator || image.creator || '',
      sourceUrl: prior.sourceUrl || image.sourceUrl || '',
      licenseUrl: prior.licenseUrl || image.licenseUrl || '',
      alt: prior.alt || image.alt,
      verified: prior.verified || (image.status === 'cleared' ? 'yes' : ''),
      unsplash_cdn_id: prior.unsplash_cdn_id || '',
      lens_url: prior.lens_url || '',
      tineye_url: prior.tineye_url || '',
      notes: prior.notes || '',
    };
  });

  const csvContent = serializeCsv(headers, rows, { eol, quoteAll: true, trailingNewline: true });
  if (!isDryRun) {
    atomicWriteFileSync(outputPath, csvContent);
  }

  return { rowCount: rows.length, guessedCount, outputPath };
}

if (require.main === module) {
  const result = exportImageCredits({ rootDir, dryRun });
  if (dryRun) console.log('[dry-run] No files written.');
  console.log(`Wrote ${result.rowCount} rows to ${result.outputPath}`);
  console.log(`Filename-based guesses: ${result.guessedCount}`);
}
