import { destinations, type VerifiedFact } from '../../data/destinations';
import { states } from '../../data/states';
import { regionalEntries } from '../../data/regions';

export function localDate(value: string) { const [year, month, day] = value.split('-').map(Number); return new Date(year, month - 1, day); }
export function factAge(lastVerified: string, today = new Date()) { const valid = /^\d{4}-\d{2}-\d{2}$/.test(lastVerified) && !Number.isNaN(localDate(lastVerified).getTime()); if (!valid) return { valid: false, age: 0 }; const current = new Date(today.getFullYear(), today.getMonth(), today.getDate()); return { valid: true, age: Math.floor((current.getTime() - localDate(lastVerified).getTime()) / 86400000) }; }
const today = new Date(); const errors: string[] = []; const rows: { destination: string; field: string; date: string; age: number; status: string }[] = [];
const validStateSlugs = new Set(states.map((s) => s.slug));
for (const destination of destinations) {
  if (!validStateSlugs.has(destination.state)) {
    errors.push(`${destination.id}: state "${destination.state}" does not match any state slug in data/states.ts`);
  }
}
function check(destination: string, field: string, fact: VerifiedFact<unknown> | undefined) { if (!fact) return; const result = factAge(fact.lastVerified, today); const age = result.age; let status = 'ok'; if (!fact.sources.length) { errors.push(`${destination}.${field}: no sources`); status = 'error'; } for (const source of fact.sources) if (!source.url.startsWith('https://')) { errors.push(`${destination}.${field}: non-https source ${source.url}`); status = 'error'; } if (field === 'bestSeason' && typeof fact.value === 'object' && fact.value && 'months' in fact.value) { const months = (fact.value as { months?: unknown }).months; if (!Array.isArray(months) || months.some((month) => !Number.isInteger(month) || month < 1 || month > 12)) { errors.push(`${destination}.${field}: months must contain integers from 1 to 12`); status = 'error'; } } if (!result.valid || age < 0) { errors.push(`${destination}.${field}: invalid or future lastVerified ${fact.lastVerified}`); status = 'error'; } else if (age > 365) status = 'stale'; if (field === 'permits' || field === 'roads') if (age > 90) status = 'fast-changing-stale'; rows.push({ destination, field, date: fact.lastVerified, age, status }); }
for (const destination of destinations) for (const [field, fact] of Object.entries(destination.facts ?? {})) check(destination.id, field, fact as VerifiedFact<unknown>);
for (const [slug, entry] of Object.entries(regionalEntries)) {
  if (!entry) continue;
  if (!validStateSlugs.has(slug)) errors.push(`Unknown regional knowledge slug: ${slug}`);
  const ids = new Set<string>(['regional-knowledge', 'main-content']);
  for (const section of entry.sections) {
    for (const id of [section.id, ...section.claims.map(claim => claim.id)]) {
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) || ids.has(id)) errors.push(`${slug}: invalid or duplicate regional anchor "${id}"`);
      ids.add(id);
    }
    if (!section.title.trim() || !section.claims.length) errors.push(`${slug}.${section.id}: empty section`);
    for (const claim of section.claims) {
      if (!claim.value.trim() || claim.sources.some(source => !source.label.trim())) errors.push(`${slug}.${claim.id}: missing claim or source label`);
      check(`state:${slug}`, claim.id, claim);
    }
  }
}
console.table(rows); console.log(`Fact audit: ${rows.length} facts, ${errors.length} errors`); if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
