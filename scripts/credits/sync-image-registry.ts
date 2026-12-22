import { syncImageRegistry } from '../lib/image-registry';

const args = new Set(process.argv.slice(2));
const dryRun = args.has('--dry-run');
const pruneOrphans = args.has('--prune-orphans');

const result = syncImageRegistry({
  rootDir: process.cwd(),
  dryRun,
  pruneOrphans,
});

if (dryRun) {
  console.log('[dry-run] No files written.');
  if (result.added.length > 0) {
    console.log(`Would add (${result.added.length}): ${result.added.join(', ')}`);
  }
  if (result.removed.length > 0) {
    console.log(`Would remove (${result.removed.length}): ${result.removed.join(', ')}`);
  }
}

console.log(`Removed: ${result.removed.length}`);
console.log(`Added: ${result.added.length}`);
console.log(`Still referenced but missing: ${result.stillMissing.length}`);
console.log(`Unchanged: ${result.unchanged.length}`);
console.log(`Cleared: ${result.clearedCount}`);
console.log(`Changed: ${result.changed ? 'yes' : 'no'}`);
