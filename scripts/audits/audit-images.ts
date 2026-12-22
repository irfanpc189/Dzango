import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
import { type Destination, destinations } from '../../data/destinations';
import { imageLicenses, type ImageRecord, images, localFiles } from '../../data/images';
import { type StateRecord, states } from '../../data/states';
import { regionalEntries } from '../../data/regions';
import { parseCsvTable } from '../lib/csv';
import {
  isLicenseUrlMatchingType,
  isSourceUrlValidForLicense,
  isSupportedImageFile,
  isValidHttpsUrl,
  readImageRegistry,
  slugImageFile,
} from '../lib/image-registry';
import { validateImageBuffer } from '../lib/image-validation';

const BANNED_TEXT_PATTERN =
  /pinterest|pinimg\.com|i\.pinimg|plus\.unsplash\.com|encrypted-tbn\d*\.gstatic\.com|gstatic\.com\/images|istockphoto\.com|gettyimages\.[a-z.]+|alamy\.com|shutterstock\.com|dreamstime\.com|123rf\.com|depositphotos\.com|stock\.adobe\.com/i;

const BANNED_HOST_PATTERN =
  /(^|\.)(pinterest\.com|pinimg\.com|plus\.unsplash\.com|gstatic\.com|istockphoto\.com|gettyimages\.[a-z.]+|alamy\.com|shutterstock\.com|dreamstime\.com|123rf\.com|depositphotos\.com|adobe\.com)$/i;

function hasBannedHost(urlString: string): boolean {
  try {
    const parsed = new URL(urlString);
    const host = parsed.hostname.toLowerCase();
    if (/^encrypted-tbn\d*\.gstatic\.com$/.test(host)) return true;
    if (host === 'gstatic.com' || host.endsWith('.gstatic.com')) {
      return parsed.pathname.startsWith('/images');
    }
    return BANNED_HOST_PATTERN.test(host);
  } catch {
    return false;
  }
}

function unwrapConstOrParen(expr: ts.Expression): ts.Expression {
  let current = expr;
  while (
    ts.isAsExpression(current) ||
    ts.isTypeAssertionExpression(current) ||
    ts.isParenthesizedExpression(current) ||
    ts.isSatisfiesExpression(current)
  ) {
    current = current.expression;
  }
  return current;
}

function getStringLiteralValue(expr: ts.Expression | undefined): string | null {
  if (!expr) return null;
  const unwrapped = unwrapConstOrParen(expr);
  if (ts.isStringLiteral(unwrapped) || ts.isNoSubstitutionTemplateLiteral(unwrapped)) {
    return unwrapped.text;
  }
  return null;
}

function getObjectStringProperty(obj: ts.ObjectLiteralExpression, propName: string): string | null {
  for (const prop of obj.properties) {
    if (!ts.isPropertyAssignment(prop)) continue;
    const name =
      ts.isIdentifier(prop.name) || ts.isStringLiteral(prop.name) ? prop.name.text : null;
    if (name === propName) {
      return getStringLiteralValue(prop.initializer);
    }
  }
  return null;
}

export type ImageAuditOptions = {
  rootDir?: string;
  imagesOverride?: Record<string, ImageRecord>;
  localFilesOverride?: readonly string[];
  destinationsOverride?: Destination[];
  statesOverride?: StateRecord[];
  regionalEntriesOverride?: typeof regionalEntries;
  checkCsv?: boolean;
};

export type ImageAuditResult = {
  errors: string[];
  warnings: string[];
  total: number;
  cleared: number;
  counts: Record<string, number>;
};

export function runImageAudit(options?: ImageAuditOptions): ImageAuditResult {
  const root = options?.rootDir ?? process.cwd();
  const activeImages = options?.imagesOverride ?? images;
  const activeLocalFiles = options?.localFilesOverride ?? localFiles;
  const activeDestinations = options?.destinationsOverride ?? destinations;
  const activeStates = options?.statesOverride ?? states;
  const activeRegionalEntries = options?.regionalEntriesOverride ?? (options?.statesOverride ? {} : regionalEntries);
  const shouldCheckCsv = options?.checkCsv ?? true;

  const errors: string[] = [];
  const warnings: string[] = [];
  const referenced = new Set<string>();
  const allowed = new Set<string>(imageLicenses);
  const destinationById = new Map(activeDestinations.map((dest) => [dest.id, dest]));

  // 1. Check for forbidden image hosts across text files
  for (const dir of ['data', 'app', 'components', 'content', 'public']) {
    const target = path.join(root, dir);
    if (!fs.existsSync(target)) continue;
    const walk = (folder: string) =>
      fs.readdirSync(folder, { withFileTypes: true }).forEach((entry) => {
        const full = path.join(folder, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (
          /\.(ts|tsx|js|jsx|json|css|html|md|txt|svg|ya?ml)$/i.test(entry.name) &&
          BANNED_TEXT_PATTERN.test(fs.readFileSync(full, 'utf8'))
        ) {
          errors.push(`Disallowed image source reference found in ${path.relative(root, full)}`);
        }
      });
    walk(target);
  }

  // 2. Validate localFiles uniqueness, supported extensions, and slug collisions
  const seenFiles = new Set<string>();
  const seenSlugs = new Map<string, string>();
  for (const file of activeLocalFiles) {
    if (file.includes('\\') || file.includes('..') || !isSupportedImageFile(file)) {
      errors.push(`localFiles contains unsupported or unsafe entry: "${file}"`);
      continue;
    }
    const lower = file.toLowerCase();
    if (seenFiles.has(lower)) {
      errors.push(`Duplicate localFiles entry: "${file}"`);
    }
    seenFiles.add(lower);

    const slugId = slugImageFile(file);
    if (!idIsNonEmpty(slugId)) {
      errors.push(`localFiles entry produces empty ID: "${file}"`);
    } else {
      const prior = seenSlugs.get(slugId);
      if (prior) {
        errors.push(`Duplicate slug ID "${slugId}" in localFiles: "${prior}" and "${file}"`);
      }
      seenSlugs.set(slugId, file);
    }
  }

  if (!options?.imagesOverride && fs.existsSync(path.join(root, 'data', 'images.ts'))) {
    try {
      const parsed = readImageRegistry(root);
      const localSlugSet = new Set(parsed.localFiles.map(slugImageFile));
      for (const overrideId of Array.from(parsed.overrides.keys())) {
        if (!localSlugSet.has(overrideId)) {
          warnings.push(`Orphaned imageOverrides entry not present in localFiles: ${overrideId}`);
        }
      }
    } catch (error) {
      errors.push(
        `Unable to parse data/images.ts cleanly: ${error instanceof Error ? error.message : String(error)}`
      );
    }
  }

  // 3. Validate images registry entries & binary signatures on disk
  for (const [id, image] of Object.entries(activeImages)) {
    if (image.status !== 'cleared') errors.push(`${id}: status is ${image.status}`);
    if (!allowed.has(image.license)) errors.push(`${id}: unsupported license ${image.license}`);
    if (!image.alt.trim()) errors.push(`${id}: missing alt`);
    if (image.alt.startsWith('Unverified')) {
      errors.push(`${id}: alt text must not start with 'Unverified' ("${image.alt}")`);
    }

    if (image.destinationId !== undefined) {
      const trimmedDestId = image.destinationId.trim();
      const targetDest = trimmedDestId ? destinationById.get(trimmedDestId) : undefined;
      if (!targetDest) {
        errors.push(`${id}: unknown destinationId "${image.destinationId}"`);
      } else if (!image.file.startsWith(`/destination/${targetDest.state}/`)) {
        errors.push(
          `${id}: file "${image.file}" does not match destination "${trimmedDestId}" state directory /destination/${targetDest.state}/`
        );
      }
    }

    if (image.license === 'ai-generated') {
      if (!image.creator.trim()) errors.push(`${id}: missing creator`);
      if (!image.generator?.trim()) errors.push(`${id}: missing generator`);
      if (!image.prompt?.trim()) errors.push(`${id}: missing prompt`);
      if (image.illustrative !== true) errors.push(`${id}: illustrative must be true`);
      if (image.licenseUrl.trim() && !isValidHttpsUrl(image.licenseUrl)) {
        errors.push(`${id}: licenseUrl must be a valid https:// URL when provided`);
      }
      if (image.sourceUrl.trim() && !isValidHttpsUrl(image.sourceUrl)) {
        errors.push(`${id}: sourceUrl must be a valid https:// URL when provided`);
      }
    } else {
      if (!image.creator.trim()) errors.push(`${id}: missing creator`);
      const licErr = isLicenseUrlMatchingType(image.license, image.licenseUrl);
      if (licErr) errors.push(`${id}: ${licErr}`);
      const srcErr = isSourceUrlValidForLicense(image.license, image.sourceUrl);
      if (srcErr) errors.push(`${id}: ${srcErr}`);
    }

    if (image.sourceUrl.trim() && hasBannedHost(image.sourceUrl)) {
      errors.push(`${id}: sourceUrl uses disallowed host (${image.sourceUrl})`);
    }
    if (image.licenseUrl.trim() && hasBannedHost(image.licenseUrl)) {
      errors.push(`${id}: licenseUrl uses disallowed host (${image.licenseUrl})`);
    }

    if (!image.file.startsWith('/destination/')) {
      errors.push(`${id}: file path must start with "/destination/" (got "${image.file}")`);
    } else if (image.file.includes('..') || image.file.includes('\\') || !isSupportedImageFile(image.file)) {
      errors.push(`${id}: file path is unsafe or has unsupported extension ("${image.file}")`);
    } else {
      const diskPath = path.join(root, 'public', image.file.slice(1));
      if (!fs.existsSync(diskPath)) {
        errors.push(`${id}: file does not exist: ${image.file}`);
      } else {
        try {
          validateImageBuffer(fs.readFileSync(diskPath), {
            expectedExtension: path.extname(image.file),
            minWidth: 1,
            minHeight: 1,
          });
        } catch (validationErr) {
          errors.push(
            `${id}: invalid image binary (${image.file}): ${
              validationErr instanceof Error ? validationErr.message : String(validationErr)
            }`
          );
        }
      }
    }
  }

  // 4. Enforce verification ledger (image-credits.csv) with no bypass
  const csvPath = path.join(root, 'image-credits.csv');
  if (shouldCheckCsv) {
    if (!fs.existsSync(csvPath)) {
      if (Object.keys(activeImages).length > 0) {
        errors.push(`Missing verification ledger ${path.relative(root, csvPath)}`);
      }
    } else {
      try {
        const csvTable = parseCsvTable(fs.readFileSync(csvPath, 'utf8'), {
          requiredColumns: ['id', 'file', 'license', 'creator', 'sourceUrl', 'licenseUrl', 'alt', 'verified'],
          uniqueKeyColumn: 'id',
          allowEmpty: true,
        });
        const hasDestinationIdCol = csvTable.headers.includes('destinationId');
        const csvById = new Map<string, Record<string, string>>();
        for (const row of csvTable.rows) {
          csvById.set(row.id.trim(), row);
        }

        for (const [id, image] of Object.entries(activeImages)) {
          const csvRow = csvById.get(id);
          if (!csvRow) {
            errors.push(`${id}: missing verified entry in image-credits.csv`);
            continue;
          }
          const verified = csvRow.verified.trim().toLowerCase() === 'yes';
          if (!verified) {
            errors.push(`${id}: image-credits.csv verified is "${csvRow.verified}" (expected "yes")`);
            continue;
          }
          if (csvRow.file.trim() !== image.file) {
            errors.push(`${id}: image-credits.csv file "${csvRow.file}" does not match registry "${image.file}"`);
          }
          if (hasDestinationIdCol && (csvRow.destinationId ?? '').trim() !== (image.destinationId ?? '').trim()) {
            errors.push(
              `${id}: image-credits.csv destinationId "${csvRow.destinationId ?? ''}" does not match registry "${
                image.destinationId ?? ''
              }"`
            );
          }
          if (csvRow.license.trim() !== image.license) {
            errors.push(`${id}: image-credits.csv license "${csvRow.license}" does not match registry "${image.license}"`);
          }
          if (csvRow.creator.trim() !== image.creator.trim()) {
            errors.push(`${id}: image-credits.csv creator "${csvRow.creator}" does not match registry "${image.creator}"`);
          }
          if (csvRow.sourceUrl.trim() !== image.sourceUrl.trim()) {
            errors.push(`${id}: image-credits.csv sourceUrl does not match registry`);
          }
          if (csvRow.licenseUrl.trim() !== image.licenseUrl.trim()) {
            errors.push(`${id}: image-credits.csv licenseUrl does not match registry`);
          }
          if (csvRow.alt.trim() && csvRow.alt.trim() !== image.alt.trim()) {
            errors.push(`${id}: image-credits.csv alt does not match registry`);
          }
          if (image.license === 'own' && !image.sourceUrl.trim() && !(csvRow.notes ?? '').trim()) {
            errors.push(`${id}: own-licensed image without sourceUrl requires documented evidence in image-credits.csv notes`);
          }
        }

        for (const [id, csvRow] of Array.from(csvById.entries())) {
          if (csvRow.verified.trim().toLowerCase() === 'yes' && !activeImages[id]) {
            warnings.push(`image-credits.csv verified row "${id}" is not registered in images`);
          }
        }
      } catch (error) {
        errors.push(
          `image-credits.csv validation failed: ${error instanceof Error ? error.message : String(error)}`
        );
      }
    }
  }

  // 5. Validate state slugs in destinations match states
  const validStateSlugs = new Set(activeStates.map((s) => s.slug));
  for (const destination of activeDestinations) {
    if (!validStateSlugs.has(destination.state)) {
      errors.push(`${destination.id}: state "${destination.state}" does not match any state slug in data/states.ts`);
    }
  }

  // 6. Validate explicit destination-to-image associations, gallery, state heroImage, and disallow AI destination photography
  for (const destination of activeDestinations) {
    const expectedPrefix = `/destination/${destination.state}/`;
    const validateDestImage = (id: string, kind: 'hero' | 'gallery') => {
      referenced.add(id);
      const record = activeImages[id];
      if (!record) {
        errors.push(`${destination.id}: unknown ${kind === 'hero' ? 'image' : 'gallery image'} id ${id}`);
        return;
      }
      if (record.license === 'ai-generated' || record.illustrative === true) {
        errors.push(
          `${destination.id}: AI-generated / illustrative image "${id}" cannot satisfy authentic destination photography (${kind})`
        );
      }
      if (!record.destinationId?.trim()) {
        errors.push(`${destination.id}: ${kind} image "${id}" is missing explicit destinationId association`);
      } else if (record.destinationId.trim() !== destination.id) {
        errors.push(
          `${destination.id}: ${kind} image "${id}" belongs to destination "${record.destinationId}", not "${destination.id}"`
        );
      }
      if (!record.file.startsWith(expectedPrefix)) {
        errors.push(
          `${destination.id}: ${kind} image "${id}" (${record.file}) does not match state directory ${expectedPrefix}`
        );
      }
    };

    for (const id of destination.images ?? []) {
      validateDestImage(id, 'hero');
    }
    for (const id of destination.gallery ?? []) {
      validateDestImage(id, 'gallery');
    }
  }

  for (const state of activeStates) {
    for (const { photograph } of activeRegionalEntries[state.slug]?.sections ?? []) {
      if (!photograph) continue;
      referenced.add(photograph.imageId);
      const record = activeImages[photograph.imageId];
      const linkedDestination = record?.destinationId ? destinationById.get(record.destinationId) : undefined;
      if (!record || record.status !== 'cleared' || record.illustrative || record.license === 'ai-generated'
        || !record.file.startsWith(`/destination/${state.slug}/`)
        || (record.destinationId && (!linkedDestination || linkedDestination.state !== state.slug || linkedDestination.status !== 'published'))
        || ![photograph.width, photograph.height].every(size => Number.isInteger(size) && size > 0)
        || !photograph.caption.trim()) {
        errors.push(`state ${state.slug}: invalid regional photograph "${photograph.imageId}"`);
      }
    }
    if (!state.heroImage) continue;
    referenced.add(state.heroImage);
    const record = activeImages[state.heroImage];
    if (!record) {
      errors.push(`state ${state.slug}: unknown heroImage id ${state.heroImage}`);
      continue;
    }
    if (record.license === 'ai-generated' || record.illustrative === true) {
      errors.push(`state ${state.slug}: AI-generated / illustrative image "${state.heroImage}" cannot be state heroImage`);
    }
    if (record.status !== 'cleared') {
      errors.push(`state ${state.slug}: heroImage "${state.heroImage}" must be cleared`);
    }
    if (!record.file.startsWith(`/destination/${state.slug}/`)) {
      errors.push(
        `state ${state.slug}: heroImage "${state.heroImage}" (${record.file}) does not match /destination/${state.slug}/`
      );
    }
    if (record.destinationId?.trim()) {
      const linkedDest = destinationById.get(record.destinationId.trim());
      if (!linkedDest || linkedDest.state !== state.slug) {
        errors.push(
          `state ${state.slug}: heroImage "${state.heroImage}" destinationId "${record.destinationId}" does not belong to state ${state.slug}`
        );
      } else if (linkedDest.status !== 'published') {
        errors.push(`state ${state.slug}: heroImage "${state.heroImage}" belongs to a draft destination`);
      }
    }
  }

  // 7. AST audit of homepage, component, and data hardcoded image references + CSS URLs
  const allowedSourceUrls = new Set<string>();
  for (const image of Object.values(activeImages)) {
    if (image.sourceUrl) allowedSourceUrls.add(image.sourceUrl);
    if (image.licenseUrl) allowedSourceUrls.add(image.licenseUrl);
  }

  const imagePattern =
    /https?:\/\/[^\s'"\`)]+?\.(?:jpe?g|png|webp|gif|avif|svg)(?:\?[^\s'"\`)]*)?|https?:\/\/images\.unsplash\.com\/[^\s'"\`)]+/gi;

  const isDestinationOrHomeScope = (relPath: string) =>
    relPath === 'app/page.tsx' ||
    relPath.startsWith('components/home/') ||
    relPath.startsWith('components/destination/') ||
    relPath.startsWith('components/state/') ||
    relPath.startsWith('components/explore/');

  for (const dir of ['app', 'components', 'data']) {
    const target = path.join(root, dir);
    if (!fs.existsSync(target)) continue;
    const walk = (folder: string) =>
      fs.readdirSync(folder, { withFileTypes: true }).forEach((entry) => {
        const full = path.join(folder, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (/\.(ts|tsx|js|jsx|css)$/i.test(entry.name)) {
          const relPath = path.relative(root, full).replace(/\\/g, '/');
          if (relPath === 'data/images.ts') return;
          const content = fs.readFileSync(full, 'utf8');

          if (/\.css$/i.test(entry.name)) {
            const cssUrls = content.match(/url\s*\(\s*['"]?([^'")]+)['"]?\s*\)/gi);
            if (cssUrls) {
              for (const rawMatch of cssUrls) {
                const inner = rawMatch
                  .replace(/^url\s*\(\s*['"]?/i, '')
                  .replace(/['"]?\s*\)$/i, '')
                  .trim();
                if (/^https?:\/\//i.test(inner)) {
                  errors.push(`Disallowed external CSS URL in ${relPath}: ${rawMatch}`);
                } else if (inner.startsWith('/')) {
                  if (inner.startsWith('/destination/')) {
                    errors.push(`Hardcoded CSS /destination/ asset bypasses registry in ${relPath}: ${inner}`);
                  } else if (!fs.existsSync(path.join(root, 'public', inner.slice(1)))) {
                    errors.push(`Missing local CSS asset in ${relPath}: ${inner}`);
                  }
                }
              }
            }
          }

          const matches = content.match(imagePattern);
          if (matches) {
            for (const match of matches) {
              if (!allowedSourceUrls.has(match)) {
                errors.push(`Disallowed image URL found in ${relPath}: ${match}`);
              }
            }
          }

          if (/\.(ts|tsx|js|jsx)$/i.test(entry.name)) {
            const scriptKind = entry.name.endsWith('.tsx')
              ? ts.ScriptKind.TSX
              : entry.name.endsWith('.jsx')
              ? ts.ScriptKind.JSX
              : ts.ScriptKind.TS;
            const sourceFile = ts.createSourceFile(relPath, content, ts.ScriptTarget.Latest, true, scriptKind);

            const visit = (node: ts.Node) => {
              // getImage('...') literal calls
              if (
                ts.isCallExpression(node) &&
                ts.isIdentifier(node.expression) &&
                node.expression.text === 'getImage' &&
                node.arguments.length >= 1
              ) {
                const argId = getStringLiteralValue(node.arguments[0]);
                if (argId !== null) {
                  referenced.add(argId);
                  const record = activeImages[argId];
                  if (!record) {
                    errors.push(`${relPath}: getImage("${argId}") references unknown image ID`);
                  } else if (record.status !== 'cleared') {
                    errors.push(`${relPath}: getImage("${argId}") references unverified image (status=${record.status})`);
                  } else if (
                    isDestinationOrHomeScope(relPath) &&
                    (record.license === 'ai-generated' || record.illustrative === true)
                  ) {
                    errors.push(
                      `${relPath}: getImage("${argId}") cannot use AI-generated image for destination/homepage showcase`
                    );
                  }
                }
              }

              // imageId: '...' properties (e.g. featuredDestinations in app/page.tsx)
              if (ts.isPropertyAssignment(node)) {
                const propName =
                  ts.isIdentifier(node.name) || ts.isStringLiteral(node.name) ? node.name.text : null;
                if (propName === 'imageId') {
                  const idVal = getStringLiteralValue(node.initializer);
                  if (idVal !== null) {
                    referenced.add(idVal);
                    const record = activeImages[idVal];
                    if (!record) {
                      errors.push(`${relPath}: imageId "${idVal}" references unknown image ID`);
                    } else {
                      if (record.status !== 'cleared') {
                        errors.push(`${relPath}: imageId "${idVal}" is not cleared`);
                      }
                      if (
                        isDestinationOrHomeScope(relPath) &&
                        (record.license === 'ai-generated' || record.illustrative === true)
                      ) {
                        errors.push(
                          `${relPath}: imageId "${idVal}" cannot use AI-generated image`
                        );
                      }
                      if (ts.isObjectLiteralExpression(node.parent)) {
                        const siblingSlug = getObjectStringProperty(node.parent, 'slug');
                        const siblingState = getObjectStringProperty(node.parent, 'state');
                        if (siblingSlug && record.destinationId !== siblingSlug) {
                          errors.push(
                            `${relPath}: imageId "${idVal}" destinationId "${
                              record.destinationId ?? ''
                            }" does not match slug "${siblingSlug}"`
                          );
                        }
                        if (siblingState && !record.file.startsWith(`/destination/${siblingState}/`)) {
                          errors.push(
                            `${relPath}: imageId "${idVal}" (${record.file}) does not match state "${siblingState}"`
                          );
                        }
                      }
                    }
                  }
                }
              }

              // Hardcoded JSX <img src="/..."> / <Image src="/..."> / <RegistryImage src="/...">
              if (ts.isJsxOpeningLikeElement(node)) {
                const tagName = node.tagName.getText(sourceFile);
                if (tagName === 'img' || tagName === 'Image' || tagName === 'RegistryImage') {
                  for (const attr of node.attributes.properties) {
                    if (!ts.isJsxAttribute(attr) || attr.name.getText(sourceFile) !== 'src' || !attr.initializer) {
                      continue;
                    }
                    let srcLiteral: string | null = null;
                    if (ts.isStringLiteral(attr.initializer)) {
                      srcLiteral = attr.initializer.text;
                    } else if (ts.isJsxExpression(attr.initializer) && attr.initializer.expression) {
                      srcLiteral = getStringLiteralValue(attr.initializer.expression);
                    }
                    if (srcLiteral !== null) {
                      errors.push(
                        `${relPath}: hardcoded <${tagName} src="${srcLiteral}"> bypasses image registry`
                      );
                    }
                  }
                }
              }

              ts.forEachChild(node, visit);
            };

            visit(sourceFile);
          }
        }
      });
    walk(target);
  }

  // 8. Check unreferenced images
  const sourceText = ['app', 'data', 'components', 'content']
    .flatMap((dir) => {
      const target = path.join(root, dir);
      if (!fs.existsSync(target)) return [];
      const files: string[] = [];
      const walk = (folder: string) =>
        fs.readdirSync(folder, { withFileTypes: true }).forEach((entry) => {
          const full = path.join(folder, entry.name);
          if (entry.isDirectory()) walk(full);
          else if (/\.(ts|tsx|js|jsx|css)$/i.test(entry.name)) {
            files.push(fs.readFileSync(full, 'utf8'));
          }
        });
      walk(target);
      return files;
    })
    .join('\n');

  for (const id of Object.keys(activeImages)) {
    if (sourceText.includes(`['${id}']`) || sourceText.includes(`'${id}'`) || sourceText.includes(`"${id}"`)) {
      referenced.add(id);
    }
  }
  for (const id of Object.keys(activeImages)) {
    if (!referenced.has(id)) warnings.push(`Unreferenced image: ${id}`);
  }

  const counts = Object.fromEntries(
    imageLicenses.map((license) => [
      license,
      Object.values(activeImages).filter((image) => image.license === license).length,
    ])
  );
  const cleared = Object.values(activeImages).filter((image) => image.status === 'cleared').length;

  return {
    errors,
    warnings,
    total: Object.keys(activeImages).length,
    cleared,
    counts,
  };
}

function idIsNonEmpty(value: string): boolean {
  return value.length > 0;
}

if (require.main === module) {
  const result = runImageAudit();
  console.log(
    `Image audit: ${result.total} total, ${result.cleared} cleared, ${result.errors.length} errors, ${result.warnings.length} warnings`
  );
  console.log(
    `By license: ${Object.entries(result.counts)
      .map(([license, count]) => `${license}=${count}`)
      .join(', ')}`
  );
  if (result.errors.length) {
    console.error('\nErrors:\n- ' + result.errors.join('\n- '));
  }
  if (result.warnings.length) {
    console.warn('\nWarnings:\n- ' + result.warnings.join('\n- '));
  }
  process.exitCode = result.errors.length ? 1 : 0;
}
