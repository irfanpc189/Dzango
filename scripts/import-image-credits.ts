import fs from 'node:fs';
import path from 'node:path';

const registryPath = path.join(process.cwd(), 'data', 'images.ts');
const csvPath = path.join(process.cwd(), 'image-credits.csv');
const urls: Record<string, string> = {
  unsplash: 'https://unsplash.com/license',
  pexels: 'https://www.pexels.com/license/',
  pixabay: 'https://pixabay.com/service/license-summary/',
  cc0: 'https://creativecommons.org/publicdomain/zero/1.0/'
};

function parseCsv(text: string) {
  const rows: string[][] = [];
  let row: string[] = [], cell = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted && c === '"' && text[i + 1] === '"') { cell += '"'; i++; continue; }
    if (c === '"') { quoted = !quoted; continue; }
    if (!quoted && c === ',') { row.push(cell); cell = ''; continue; }
    if (!quoted && (c === '\n' || c === '\r')) {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
      continue;
    }
    cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows.filter((r) => r.some(Boolean));
}

if (!fs.existsSync(csvPath)) throw new Error(`Missing ${csvPath}. Run npm run credits:export first.`);
const rows = parseCsv(fs.readFileSync(csvPath, 'utf8'));
const headers = rows.shift() ?? [];
const at = (name: string) => headers.indexOf(name);
let source = fs.readFileSync(registryPath, 'utf8');
let updated = 0;
let skipped = 0;

for (const row of rows) {
  const id = row[at('id')] ?? '';
  if ((row[at('verified')] ?? '').trim().toLowerCase() !== 'yes') {
    skipped++;
    continue;
  }
  const license = (row[at('license')] ?? '').trim();
  const creator = (row[at('creator')] ?? '').trim();
  const sourceUrl = (row[at('sourceUrl')] ?? '').trim();
  const licenseUrl = (row[at('licenseUrl')] ?? '').trim() || urls[license] || '';
  const csvAlt = (row[at('alt')] ?? '').trim();

  if (!['unsplash', 'pexels', 'pixabay', 'cc0', 'public-domain', 'cc-by', 'cc-by-sa', 'own', 'permission'].includes(license)) {
    throw new Error(`${id}: unsupported license`);
  }
  if (!licenseUrl) throw new Error(`${id}: licenseUrl is required`);
  if (!creator || (!sourceUrl && license !== 'own')) throw new Error(`${id}: creator and sourceUrl are required`);

  const key = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const direct = new RegExp(`images\\['${key}'\\]\\s*=\\s*\\{`);
  if (direct.test(source)) throw new Error(`${id}: direct registry entries are not supported by this importer`);

  // Check if there is an existing non-empty alt in source
  const existingRegex = new RegExp(`imageOverrides\\[["']${key}["']\\]\\s*=\\s*\\{([^}]+)\\}`);
  const match = source.match(existingRegex);
  let existingAlt = '';
  if (match) {
    const altMatch = match[1].match(/alt:\s*["']([^"']+)["']/);
    if (altMatch && altMatch[1].trim()) {
      existingAlt = altMatch[1].trim();
    }
  }

  // Keep existing non-empty alt, or fallback to csvAlt if existing was empty
  const finalAlt = existingAlt || csvAlt;
  const altEntry = finalAlt ? `, alt: ${JSON.stringify(finalAlt)}` : '';

  const values = `creator: ${JSON.stringify(creator)}, license: ${JSON.stringify(license)}, licenseUrl: ${JSON.stringify(licenseUrl)}, sourceUrl: ${JSON.stringify(sourceUrl)}${altEntry}, status: 'cleared'`;

  if (match) {
    source = source.replace(existingRegex, `imageOverrides[${JSON.stringify(id)}] = { ${values} }`);
  } else {
    const marker = 'export const images:';
    if (!source.includes(marker)) throw new Error(`${id}: registry insertion point not found`);
    source = source.replace(marker, `imageOverrides[${JSON.stringify(id)}] = { ${values} };\n\n${marker}`);
  }
  updated++;
}

fs.writeFileSync(registryPath, source, 'utf8');
console.log(`Updated: ${updated}`);
console.log(`Skipped: ${skipped}`);
