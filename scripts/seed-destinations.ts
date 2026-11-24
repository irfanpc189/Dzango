import fs from 'node:fs';
import path from 'node:path';

const rootDir = path.resolve(__dirname, '..');
const csvPath = path.join(rootDir, 'data', 'seed', 'destinations.csv');
const destinationsPath = path.join(rootDir, 'data', 'destinations.ts');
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

const csvRaw = fs.readFileSync(csvPath, 'utf8').trim();
const lines = csvRaw.split(/\r?\n/).filter(Boolean);
const [header, ...rows] = lines;

const destinationsContent = fs.readFileSync(destinationsPath, 'utf8');
const existingIds = new Set<string>();
const idRegex = /id:\s*['"]([^'"]+)['"]/g;
while ((m = idRegex.exec(destinationsContent)) !== null) {
  existingIds.add(m[1]);
}

let added = 0;
let skipped = 0;

const newRecordsCode: string[] = [];
const stateDestMap = new Map<string, string[]>();

for (const row of rows) {
  const parts = row.split(',');
  if (parts.length < 4) continue;
  const [id, title, stateName, treasures] = parts;
  const cleanId = id.trim();
  const cleanTitle = title.trim();
  const cleanStateName = stateName.trim();
  const cleanTreasures = treasures.trim().split('|').map((t) => t.trim()).filter(Boolean);

  const stateSlug = nameToSlug.get(cleanStateName);
  if (!stateSlug) {
    console.error(`Error: State name "${cleanStateName}" could not be mapped to an existing slug in data/states.ts.`);
    process.exit(1);
  }

  if (existingIds.has(cleanId)) {
    skipped++;
    continue;
  }

  newRecordsCode.push(
    `  {\n` +
    `    id: '${cleanId}',\n` +
    `    status: 'draft',\n` +
    `    tier: 'standard',\n` +
    `    title: '${cleanTitle.replace(/'/g, "\\'")}',\n` +
    `    state: '${stateSlug}',\n` +
    `    treasureTags: [${cleanTreasures.map((t) => `'${t}'`).join(', ')}],\n` +
    `  },`
  );

  if (!stateDestMap.has(stateSlug)) {
    stateDestMap.set(stateSlug, []);
  }
  stateDestMap.get(stateSlug)!.push(cleanId);

  // Ensure public/destination/<state-slug>/.gitkeep exists
  const destDir = path.join(rootDir, 'public', 'destination', stateSlug);
  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
  }
  const gitkeepPath = path.join(destDir, '.gitkeep');
  if (!fs.existsSync(gitkeepPath)) {
    fs.writeFileSync(gitkeepPath, '');
  }

  existingIds.add(cleanId);
  added++;
}

if (added > 0) {
  // Append new records to data/destinations.ts
  const pushStart = destinationsContent.indexOf('destinations.push(');
  const closingIdx = destinationsContent.indexOf('\n);', pushStart);
  if (closingIdx === -1) {
    console.error('Could not find closing ");" for destinations.push in data/destinations.ts');
    process.exit(1);
  }
  const updatedDestinations =
    destinationsContent.slice(0, closingIdx) + '\n' +
    newRecordsCode.join('\n') +
    destinationsContent.slice(closingIdx);
  fs.writeFileSync(destinationsPath, updatedDestinations, 'utf8');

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
