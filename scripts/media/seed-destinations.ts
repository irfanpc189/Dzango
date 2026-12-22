import fs from 'node:fs';
import path from 'node:path';
import { parseCsvTable } from '../lib/csv';
import { destinations } from '../../data/destinations';

const rootDir = path.resolve(__dirname, '../..');
const csvPath = path.join(rootDir, 'data', 'seed', 'destinations.csv');
const destinationsDir = path.join(rootDir, 'data', 'destinations');
const destinationsPath = path.join(destinationsDir, 'index.ts');
const statesPath = path.join(rootDir, 'data', 'states.ts');

if (!fs.existsSync(csvPath)) {
  console.error(`CSV file not found at ${csvPath}`);
  process.exit(1);
}

const statesContent = fs.readFileSync(statesPath, 'utf8');
const stateNamesMatch = statesContent.match(/const stateNames:\s*Array<\[string,\s*string\]>\s*=\s*\[([\s\S]*?)\];/);
if (!stateNamesMatch) {
  console.error('Could not parse stateNames from data/states.ts');
  process.exit(1);
}

const nameToSlug = new Map<string, string>();
const pairRegex = /\['([^']+)',\s*'([^']+)'\]/g;
let m: RegExpExecArray | null;
while ((m = pairRegex.exec(stateNamesMatch[1])) !== null) {
  nameToSlug.set(m[2], m[1]);
}

const csvTable = parseCsvTable(fs.readFileSync(csvPath, 'utf8'), {
  requiredColumns: ['id', 'title', 'state', 'treasures'],
  uniqueKeyColumn: 'id',
});

const destinationsContent = fs.readFileSync(destinationsPath, 'utf8');
const existingIds = new Set(destinations.map(destination => destination.id));

let added = 0;
let skipped = 0;

const newRecords: { id: string; state: string; source: string }[] = [];
const stateDestMap = new Map<string, string[]>();

for (const row of csvTable.rows) {
  const cleanId = (row.id ?? '').trim();
  const cleanTitle = (row.title ?? '').trim();
  const cleanStateName = (row.state ?? '').trim();
  const cleanTreasures = (row.treasures ?? '').trim().split('|').map((t) => t.trim()).filter(Boolean);

  const stateSlug = nameToSlug.get(cleanStateName);
  if (!stateSlug) {
    console.error(`Error: State name "${cleanStateName}" could not be mapped to an existing slug in data/states.ts.`);
    process.exit(1);
  }

  if (existingIds.has(cleanId)) {
    skipped++;
    continue;
  }

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(cleanId)) throw new Error(`Invalid destination ID: ${cleanId}`);
  newRecords.push({ id: cleanId, state: stateSlug, source:
    `  {\n` +
    `    id: '${cleanId}',\n` +
    `    status: 'draft',\n` +
    `    tier: 'standard',\n` +
    `    title: '${cleanTitle.replace(/'/g, "\\'")}',\n` +
    `    state: '${stateSlug}',\n` +
    `    treasureTags: [${cleanTreasures.map((t) => `'${t}'`).join(', ')}],\n` +
    `  }`
  });

  if (!stateDestMap.has(stateSlug)) {
    stateDestMap.set(stateSlug, []);
  }
  stateDestMap.get(stateSlug)!.push(cleanId);

  existingIds.add(cleanId);
  added++;
}

if (added > 0) {
  const listMarker = 'export const destinations: Destination[] = [';
  const listStart = destinationsContent.indexOf(listMarker);
  const listEnd = destinationsContent.indexOf('\n];', listStart);
  if (listStart === -1 || listEnd === -1) throw new Error('Could not locate the modular destination list');
  for (const record of newRecords) {
    if (fs.existsSync(path.join(destinationsDir, `${record.id}.ts`))) {
      throw new Error(`Destination module already exists: ${record.id}`);
    }
  }
  const imports = newRecords.map(record => {
    const name = `seeded_${record.id.replaceAll('-', '_')}`;
    const modulePath = path.join(destinationsDir, `${record.id}.ts`);
    fs.writeFileSync(modulePath, `import type { Destination } from './types';\n\nexport default ${record.source.trim()} satisfies Destination;\n`, { flag: 'wx' });
    const destDir = path.join(rootDir, 'public', 'destination', record.state);
    if (!fs.existsSync(destDir)) {
      fs.mkdirSync(destDir, { recursive: true });
      fs.writeFileSync(path.join(destDir, '.gitkeep'), '');
    }
    return { name, statement: `import ${name} from './${record.id}';` };
  });
  fs.writeFileSync(destinationsPath,
    imports.map(entry => entry.statement).join('\n') + '\n' +
    destinationsContent.slice(0, listEnd) + '\n' +
    imports.map(entry => `  ${entry.name},`).join('\n') +
    destinationsContent.slice(listEnd), 'utf8');

  // Update stateDestinations in data/states.ts
  let updatedStates = fs.readFileSync(statesPath, 'utf8');
  stateDestMap.forEach((destIds: string[], stateSlug: string) => {
    const slugKeyRegex = new RegExp(`(['"]?${stateSlug}['"]?\\s*:\\s*\\[)([^\\]]*)\\]`);
    const match = updatedStates.match(slugKeyRegex);
    if (match) {
      const currentList = match[2].split(',').map((s) => s.trim().replace(/['"]/g, '')).filter(Boolean);
      for (const destId of destIds) {
        if (!currentList.includes(destId)) {
          currentList.push(destId);
        }
      }
      const replacement = `${match[1]}${currentList.map((id: string) => `'${id}'`).join(', ')}]`;
      updatedStates = updatedStates.replace(match[0], replacement);
    } else {
      // Add new key to stateDestinations object
      const objClosingIdx = updatedStates.indexOf('};', updatedStates.indexOf('const stateDestinations'));
      if (objClosingIdx !== -1) {
        const addition = `  '${stateSlug}': [${destIds.map((id: string) => `'${id}'`).join(', ')}],\n`;
        updatedStates = updatedStates.slice(0, objClosingIdx) + addition + updatedStates.slice(objClosingIdx);
      }
    }
  });
  fs.writeFileSync(statesPath, updatedStates, 'utf8');
}

console.log(`Seed destinations: ${added} added, ${skipped} skipped.`);
