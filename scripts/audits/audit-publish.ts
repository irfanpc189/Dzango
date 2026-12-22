import fs from 'node:fs';
import path from 'node:path';
import { type Destination, destinations } from '../../data/destinations';
import { type ImageRecord, images } from '../../data/images';

export type PublishAuditOptions = {
  rootDir?: string;
  destinationsOverride?: Destination[];
  imagesOverride?: Record<string, ImageRecord>;
};

export function runPublishAudit(options?: PublishAuditOptions): {
  errors: string[];
  publishedCount: number;
} {
  const root = options?.rootDir ?? process.cwd();
  const activeDestinations = options?.destinationsOverride ?? destinations;
  const activeImages = options?.imagesOverride ?? images;
  const errors: string[] = [];

  for (const destination of activeDestinations) {
    if (destination.status === 'draft') continue;

    const missing: string[] = [];
    const validatePublishedPhoto = (id: string, kind: 'hero' | 'gallery') => {
      const record = activeImages[id];
      if (!record) {
        missing.push(`${kind} image "${id}" in registry`);
        return;
      }
      if (record.status !== 'cleared') {
        missing.push(`cleared status on ${kind} image "${id}"`);
      }
      if (record.license === 'ai-generated' || record.illustrative === true) {
        missing.push(`authentic non-AI photography on ${kind} image "${id}"`);
      }
      if (record.destinationId !== destination.id) {
        missing.push(`destinationId="${destination.id}" on ${kind} image "${id}"`);
      }
      if (!record.file.startsWith(`/destination/${destination.state}/`)) {
        missing.push(`state-matched path on ${kind} image "${id}"`);
      } else if (!fs.existsSync(path.join(root, 'public', record.file.slice(1)))) {
        missing.push(`${kind} image file on disk (${record.file})`);
      }
    };

    const heroImageId = destination.images?.[0];
    if (!heroImageId) {
      missing.push('hero image in registry');
    } else {
      validatePublishedPhoto(heroImageId, 'hero');
    }

    for (const galleryId of destination.gallery ?? []) {
      validatePublishedPhoto(galleryId, 'gallery');
    }

    if (!destination.whyVisit || destination.whyVisit.length === 0) {
      missing.push('whyVisit');
    }
    if (!destination.facts || Object.keys(destination.facts).length === 0) {
      missing.push('facts');
    }

    if (missing.length > 0) {
      errors.push(`Published destination "${destination.id}" failed publish gate: ${missing.join(', ')}`);
    }
  }

  const publishedCount = activeDestinations.filter((d) => d.status === 'published').length;
  return { errors, publishedCount };
}

if (require.main === module) {
  const result = runPublishAudit();
  console.log(`Publish audit: ${result.publishedCount} published destinations, ${result.errors.length} errors`);
  if (result.errors.length) {
    console.error(result.errors.join('\n'));
    process.exitCode = 1;
  }
}
