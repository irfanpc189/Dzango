import fs from 'node:fs';
import path from 'node:path';
import { parseCsvTable } from '../lib/csv';
import {
  type ImageOverrideRecord,
  readImageRegistry,
  renderImageRegistrySource,
  resolveRegistryImages,
  slugImageFile,
  validateImageRegistryCandidate,
  writeImageRegistrySafe,
} from '../lib/image-registry';

const normalizePublicPath = (value: string) =>
  value.replace(/\\/g, '/').replace(/\/+/g, '/').replace(/^.*\/public\//i, '/').replace(/^\/?/, '/');

function collectReferenceCorpus(rootDir: string): string {
  const dirs = ['app', 'components', 'data', 'content'];
  const registryResolved = path.resolve(rootDir, 'data', 'images.ts').toLowerCase();
  const texts: string[] = [];

  const walk = (folder: string) => {
    for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
      const full = path.join(folder, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else if (
        /\.(ts|tsx|js|jsx|json|css)$/i.test(entry.name) &&
        path.resolve(full).toLowerCase() !== registryResolved
      ) {
        texts.push(fs.readFileSync(full, 'utf8'));
      }
    }
  };

  for (const dir of dirs) {
    const target = path.join(rootDir, dir);
    if (fs.existsSync(target)) walk(target);
  }
  return texts.join('\n');
}

export function reportImageCredits(options?: { rootDir?: string; quarantine?: boolean }): {
  total: number;
  cleared: number;
  moved: number;
  badCount: number;
} {
  const rootDir = options?.rootDir ?? process.cwd();
  const quarantine = options?.quarantine ?? false;
  const sourcesPath = path.join(rootDir, 'image-sources.csv');

  const sourceByFile = new Map<string, string>();
  if (fs.existsSync(sourcesPath)) {
    const table = parseCsvTable(fs.readFileSync(sourcesPath, 'utf8'), {
      requiredColumns: ['file', 'host'],
      uniqueKeyColumn: 'file',
      allowEmpty: true,
    });
    for (const row of table.rows) {
      sourceByFile.set(normalizePublicPath(row.file), row.host ?? '');
    }
  }

  const parsedRegistry = readImageRegistry(rootDir);
  const images = resolveRegistryImages(parsedRegistry);
  const sourceText = collectReferenceCorpus(rootDir);
  const registryByFile = new Map(
    Object.entries(images).map(([id, image]) => [normalizePublicPath(image.file), id])
  );

  const categories = new Map<string, number>();
  const bad = Array.from(sourceByFile.entries()).filter(([, hostUrl]) => {
    let host = '';
    try {
      host = new URL(hostUrl).hostname.toLowerCase();
    } catch {
      host = '';
    }
    const isBad = !host || /pinimg\.com|gstatic\.com|google\.com/i.test(host);
    if (isBad) categories.set(host || 'empty', (categories.get(host || 'empty') ?? 0) + 1);
    return isBad;
  });

  console.log(`Images: ${Object.keys(images).length}`);
  console.log(`Cleared: ${Object.values(images).filter((image) => image.status === 'cleared').length}`);
  console.log('Host categories:');
  for (const [host, count] of Array.from(categories)) console.log(`- ${host}: ${count}`);
  console.log(`\nQuarantine candidates: ${bad.length}`);

  const filesToQuarantine: Array<{ publicRelative: string; registryRelative: string; id: string }> = [];

  for (const [file] of Array.from(bad)) {
    const id = registryByFile.get(file) ?? '(not registered)';
    const escapedId = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const references =
      id === '(not registered)'
        ? 0
        : Array.from(sourceText.matchAll(new RegExp(`['"]${escapedId}['"]`, 'g'))).length;
    const label = references ? 'NEEDS REPLACEMENT' : 'unreferenced';
    console.log(`${label}\t${file}\t${id}\treferences=${references}`);

    if (quarantine && !references && id !== '(not registered)') {
      const publicRelative = file.replace(/^\//, '');
      const registryRelative = file.replace(/^\/destination\//, '');
      filesToQuarantine.push({ publicRelative, registryRelative, id });
    }
  }

  let moved = 0;
  if (quarantine && filesToQuarantine.length > 0) {
    const removedSet = new Set(filesToQuarantine.map((item) => item.registryRelative));
    const removedIds = new Set(filesToQuarantine.map((item) => item.id));

    const nextLocalFiles = parsedRegistry.localFiles.filter((file) => !removedSet.has(file));
    const nextOverrides = new Map<string, ImageOverrideRecord>();
    for (const [id, rec] of Array.from(parsedRegistry.overrides.entries())) {
      if (removedIds.has(id) && rec.status !== 'cleared') continue;
      nextOverrides.set(id, rec);
    }

    const nextContent = renderImageRegistrySource(parsedRegistry, nextLocalFiles, nextOverrides);
    validateImageRegistryCandidate(nextContent, path.join(rootDir, 'data', 'images.ts'));

    const movedPairs: Array<{ source: string; destination: string }> = [];
    try {
      for (const item of filesToQuarantine) {
        const source = path.join(rootDir, 'public', item.publicRelative);
        const destination = path.join(rootDir, '_quarantine', item.publicRelative);
        if (!fs.existsSync(source)) continue;
        fs.mkdirSync(path.dirname(destination), { recursive: true });
        fs.renameSync(source, destination);
        movedPairs.push({ source, destination });
        moved += 1;
      }
      writeImageRegistrySafe(nextContent, rootDir);
    } catch (error) {
      for (const pair of movedPairs.reverse()) {
        try {
          if (fs.existsSync(pair.destination) && !fs.existsSync(pair.source)) {
            fs.mkdirSync(path.dirname(pair.source), { recursive: true });
            fs.renameSync(pair.destination, pair.source);
          }
        } catch (rollbackErr) {
          console.error(`Failed to roll back ${pair.destination}:`, rollbackErr);
        }
      }
      throw error;
    }
  }

  if (quarantine) console.log(`\nQuarantined: ${moved}`);

  return {
    total: Object.keys(images).length,
    cleared: Object.values(images).filter((image) => image.status === 'cleared').length,
    moved,
    badCount: bad.length,
  };
}

if (require.main === module) {
  const quarantine = process.argv.includes('--quarantine');
  reportImageCredits({ rootDir: process.cwd(), quarantine });
}
