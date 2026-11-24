import { destinations } from '../data/destinations';
import { images } from '../data/images';

const errors: string[] = [];

for (const destination of destinations) {
  if (destination.status === 'draft') continue;

  const missing: string[] = [];
  const heroImageId = destination.images?.[0];
  if (!heroImageId || !images[heroImageId]) {
    missing.push('hero image in registry');
  }
  if (!destination.whyVisit || destination.whyVisit.length === 0) {
    missing.push('whyVisit');
  }
  if (!destination.facts || Object.keys(destination.facts).length === 0) {
    missing.push('facts');
  }

  if (missing.length > 0) {
    errors.push(`Published destination "${destination.id}" is missing required fields: ${missing.join(', ')}`);
  }
}

const publishedCount = destinations.filter((d) => d.status === 'published').length;
console.log(`Publish audit: ${publishedCount} published destinations, ${errors.length} errors`);
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
}
