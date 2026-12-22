import fs from 'node:fs';
import path from 'node:path';
import { getDestination } from '../../data/destinations';
import { parseCsvTable } from '../lib/csv';
import {
  DEFAULT_LICENSE_URLS,
  IMAGE_LICENSES,
  type ImageLicenseValue,
  type ImageOverrideRecord,
  isLicenseUrlMatchingType,
  isSourceUrlValidForLicense,
  isValidHttpsUrl,
  readImageRegistry,
  renderImageRegistrySource,
  slugImageFile,
  writeImageRegistrySafe,
} from '../lib/image-registry';

export function importImageCredits(options?: {
  rootDir?: string;
  dryRun?: boolean;
  validateDestinationId?: (id: string) => boolean;
}): {
  updated: number;
  skipped: number;
  changed: boolean;
} {
  const cwd = options?.rootDir ?? process.cwd();
  const dryRun = options?.dryRun ?? false;
  const csvPath = path.join(cwd, 'image-credits.csv');
  const validateDest = options?.validateDestinationId ?? ((id: string) => Boolean(getDestination(id)));

  if (!fs.existsSync(csvPath)) {
    throw new Error(`Missing ${csvPath}. Run npm run credits:export first.`);
  }

  const table = parseCsvTable(fs.readFileSync(csvPath, 'utf8'), {
    requiredColumns: ['id', 'license', 'creator', 'sourceUrl', 'licenseUrl', 'alt', 'verified'],
    uniqueKeyColumn: 'id',
  });

  const parsedRegistry = readImageRegistry(cwd);
  const localSlugs = new Set(parsedRegistry.localFiles.map(slugImageFile));
  const nextOverrides = new Map<string, ImageOverrideRecord>(parsedRegistry.overrides);

  let updated = 0;
  let skipped = 0;

  for (const row of table.rows) {
    const id = row.id.trim();
    if (row.verified.trim().toLowerCase() !== 'yes') {
      skipped += 1;
      continue;
    }

    if (!localSlugs.has(id)) {
      throw new Error(`${id}: image ID does not correspond to any entry in localFiles`);
    }

    const license = row.license.trim() as ImageLicenseValue;
    if (!IMAGE_LICENSES.includes(license)) {
      throw new Error(`${id}: unsupported license "${row.license}"`);
    }

    const creator = row.creator.trim();
    const sourceUrl = row.sourceUrl.trim();
    const licenseUrl = row.licenseUrl.trim() || DEFAULT_LICENSE_URLS[license] || '';
    const csvAlt = row.alt.trim();
    const existing = nextOverrides.get(id);
    const destinationId = (row.destinationId ?? '').trim() || existing?.destinationId?.trim() || '';
    const existingAlt = existing?.alt?.trim() ?? '';
    const finalAlt = existingAlt || csvAlt;

    if (!finalAlt || finalAlt.startsWith('Unverified')) {
      throw new Error(`${id}: descriptive non-placeholder alt text is required`);
    }
    if (!creator) {
      throw new Error(`${id}: creator is required`);
    }
    if (destinationId && !validateDest(destinationId)) {
      throw new Error(`${id}: unknown destinationId "${destinationId}"`);
    }

    const nextRecord: ImageOverrideRecord = {
      ...(existing ?? {}),
      ...(destinationId ? { destinationId } : {}),
      creator,
      license,
      alt: finalAlt,
      status: 'cleared',
    };

    if (license === 'ai-generated') {
      const generator = (row.generator ?? '').trim() || existing?.generator?.trim() || '';
      const prompt = (row.prompt ?? '').trim() || existing?.prompt?.trim() || '';
      const illustrative =
        row.illustrative !== undefined && row.illustrative.trim() !== ''
          ? row.illustrative.trim().toLowerCase() === 'true'
          : existing?.illustrative;

      if (!generator || !prompt || illustrative !== true) {
        throw new Error(
          `${id}: ai-generated images require generator, prompt, and illustrative=true`
        );
      }
      if (licenseUrl && !isValidHttpsUrl(licenseUrl)) {
        throw new Error(`${id}: licenseUrl must be a valid https:// URL when provided`);
      }
      if (sourceUrl && !isValidHttpsUrl(sourceUrl)) {
        throw new Error(`${id}: sourceUrl must be a valid https:// URL when provided`);
      }
      nextRecord.licenseUrl = licenseUrl;
      nextRecord.sourceUrl = sourceUrl;
      nextRecord.generator = generator;
      nextRecord.prompt = prompt;
      nextRecord.illustrative = true;
    } else {
      const licErr = isLicenseUrlMatchingType(license, licenseUrl);
      if (licErr) throw new Error(`${id}: ${licErr}`);
      const srcErr = isSourceUrlValidForLicense(license, sourceUrl);
      if (srcErr) throw new Error(`${id}: ${srcErr}`);
      if (license === 'own' && !sourceUrl && !(row.notes ?? '').trim()) {
        throw new Error(`${id}: own-licensed images without sourceUrl require documented evidence in notes`);
      }
      nextRecord.licenseUrl = licenseUrl;
      nextRecord.sourceUrl = sourceUrl;
    }

    nextOverrides.set(id, nextRecord);
    updated += 1;
  }

  const nextContent = renderImageRegistrySource(parsedRegistry, parsedRegistry.localFiles, nextOverrides);
  const changed = nextContent !== parsedRegistry.sourceText;

  if (!dryRun && changed) {
    writeImageRegistrySafe(nextContent, cwd);
  }

  return { updated, skipped, changed };
}

if (require.main === module) {
  const dryRun = process.argv.includes('--dry-run');
  const result = importImageCredits({ rootDir: process.cwd(), dryRun });
  if (dryRun) console.log('[dry-run] No files written.');
  console.log(`Updated: ${result.updated}`);
  console.log(`Skipped: ${result.skipped}`);
}
