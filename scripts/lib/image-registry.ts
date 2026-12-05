import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
import { atomicWriteFileSync, detectEol, normalizeEol, type Eol } from './fs-safe';

export const IMAGE_LICENSES = [
  'unsplash',
  'pexels',
  'pixabay',
  'cc0',
  'public-domain',
  'cc-by',
  'cc-by-sa',
  'own',
  'permission',
  'ai-generated',
] as const;

export type ImageLicenseValue = (typeof IMAGE_LICENSES)[number];

export const SUPPORTED_IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif']);

export const IMAGE_CREDITS_HEADERS = [
  'id',
  'file',
  'destinationId',
  'guessed_source',
  'guessed_creator',
  'guessed_source_url',
  'license',
  'creator',
  'sourceUrl',
  'licenseUrl',
  'alt',
  'verified',
  'unsplash_cdn_id',
  'lens_url',
  'tineye_url',
  'notes',
] as const;

export const DEFAULT_LICENSE_URLS: Record<string, string> = {
  unsplash: 'https://unsplash.com/license',
  pexels: 'https://www.pexels.com/license/',
  pixabay: 'https://pixabay.com/service/license-summary/',
  cc0: 'https://creativecommons.org/publicdomain/zero/1.0/',
};

export function isValidHttpsUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' && Boolean(parsed.hostname);
  } catch {
    return false;
  }
}

export function isLicenseUrlMatchingType(license: ImageLicenseValue, licenseUrl: string): string | null {
  const url = licenseUrl.trim();
  if (!isValidHttpsUrl(url)) {
    return `licenseUrl must be a valid https:// URL (got "${licenseUrl}")`;
  }
  switch (license) {
    case 'cc-by':
      if (!/^https:\/\/creativecommons\.org\/licenses\/by\/\d+\.\d+\/(?:[a-z.-]+\/?)?$/i.test(url)) {
        return `cc-by requires a canonical Creative Commons BY licenseUrl (got "${url}")`;
      }
      return null;
    case 'cc-by-sa':
      if (!/^https:\/\/creativecommons\.org\/licenses\/by-sa\/\d+\.\d+\/(?:[a-z.-]+\/?)?$/i.test(url)) {
        return `cc-by-sa requires a canonical Creative Commons BY-SA licenseUrl (got "${url}")`;
      }
      return null;
    case 'cc0':
      if (!/^https:\/\/creativecommons\.org\/publicdomain\/zero\/\d+\.\d+\/(?:[a-z.-]+\/?)?$/i.test(url)) {
        return `cc0 requires a canonical Creative Commons CC0 licenseUrl (got "${url}")`;
      }
      return null;
    case 'public-domain':
      if (
        !/^https:\/\/creativecommons\.org\/publicdomain\/(?:mark\/\d+\.\d+\/|zero\/\d+\.\d+\/|)$/i.test(url) &&
        !/^https:\/\/commons\.wikimedia\.org\/wiki\/Commons:Licensing(?:#.*)?$/i.test(url)
      ) {
        return `public-domain requires a recognized public-domain licenseUrl (got "${url}")`;
      }
      return null;
    case 'unsplash':
      if (!/^https:\/\/unsplash\.com\/(?:license|terms)\/?$/i.test(url)) {
        return `unsplash requires https://unsplash.com/license (got "${url}")`;
      }
      return null;
    case 'pexels':
      if (!/^https:\/\/(?:www\.)?pexels\.com\/license\/?$/i.test(url)) {
        return `pexels requires https://www.pexels.com/license/ (got "${url}")`;
      }
      return null;
    case 'pixabay':
      if (!/^https:\/\/pixabay\.com\/service\/(?:license-summary|terms)\/?$/i.test(url)) {
        return `pixabay requires https://pixabay.com/service/license-summary/ (got "${url}")`;
      }
      return null;
    case 'own':
    case 'permission':
    case 'ai-generated':
      return null;
  }
}

export function isSourceUrlValidForLicense(license: ImageLicenseValue, sourceUrl: string): string | null {
  const url = sourceUrl.trim();
  if (!url) {
    if (license === 'own' || license === 'ai-generated') return null;
    return 'missing sourceUrl';
  }
  if (!isValidHttpsUrl(url)) {
    return `sourceUrl must be a valid https:// URL (got "${sourceUrl}")`;
  }
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return 'sourceUrl is malformed';
  }
  const host = parsed.hostname.toLowerCase();
  if (host === 'upload.wikimedia.org') {
    return `sourceUrl must link to the source description page, not raw Wikimedia CDN (${url})`;
  }
  if (host === 'commons.wikimedia.org' && !/^\/wiki\/File:.+/i.test(parsed.pathname)) {
    return `Wikimedia Commons sourceUrl must link to /wiki/File:... (${url})`;
  }
  if (license === 'unsplash' && !/^https:\/\/unsplash\.com\/photos\/[A-Za-z0-9_-]+\/?$/i.test(url)) {
    return `unsplash sourceUrl must point to https://unsplash.com/photos/<id> (got "${url}")`;
  }
  if (license === 'pexels' && !/^https:\/\/(?:www\.)?pexels\.com\/photo\/[A-Za-z0-9-]+\/?$/i.test(url)) {
    return `pexels sourceUrl must point to https://www.pexels.com/photo/<slug> (got "${url}")`;
  }
  if (
    license === 'pixabay' &&
    !/^https:\/\/pixabay\.com\/(?:photos|illustrations|vectors)\/[A-Za-z0-9-]+\/?$/i.test(url)
  ) {
    return `pixabay sourceUrl must point to https://pixabay.com/photos/<slug>/ (got "${url}")`;
  }
  return null;
}

export type ImageOverrideRecord = {
  file?: string;
  destinationId?: string;
  alt?: string;
  creator?: string;
  license?: ImageLicenseValue;
  licenseUrl?: string;
  sourceUrl?: string;
  status?: 'placeholder' | 'cleared';
  legacyLicence?: string;
  prompt?: string;
  illustrative?: boolean;
  generator?: string;
};

export type ParsedImageRegistry = {
  sourceText: string;
  eol: Eol;
  localFiles: string[];
  overrides: Map<string, ImageOverrideRecord>;
  localFilesSpan: { start: number; end: number };
  overridesInitSpan: { start: number; end: number } | null;
  overridesSpan: { start: number; end: number };
};

export type ResolvedRegistryImage = {
  file: string;
  destinationId?: string;
  alt: string;
  creator: string;
  license: ImageLicenseValue;
  licenseUrl: string;
  sourceUrl: string;
  status: 'placeholder' | 'cleared';
  legacyLicence?: string;
  prompt?: string;
  illustrative?: boolean;
  generator?: string;
};

export type SyncOptions = {
  rootDir?: string;
  dryRun?: boolean;
  pruneOrphans?: boolean;
  silent?: boolean;
};

export type SyncResult = {
  changed: boolean;
  dryRun: boolean;
  added: string[];
  removed: string[];
  unchanged: string[];
  stillMissing: string[];
  orphanedCleared: string[];
  prunedOrphans: string[];
  clearedCount: number;
  warnings: string[];
  generatedContent: string;
};

const VALID_OVERRIDE_KEYS = new Set<keyof ImageOverrideRecord>([
  'file',
  'destinationId',
  'alt',
  'creator',
  'license',
  'licenseUrl',
  'sourceUrl',
  'status',
  'legacyLicence',
  'generator',
  'prompt',
  'illustrative',
]);

const OVERRIDE_KEY_ORDER: Array<keyof ImageOverrideRecord> = [
  'destinationId',
  'creator',
  'license',
  'licenseUrl',
  'sourceUrl',
  'alt',
  'status',
  'legacyLicence',
  'generator',
  'prompt',
  'illustrative',
  'file',
];

const BOOLEAN_OVERRIDE_KEYS = new Set<keyof ImageOverrideRecord>(['illustrative']);

export function compareAscii(a: string, b: string): number {
  if (a < b) return -1;
  if (a > b) return 1;
  return 0;
}

export function slugImageFile(file: string): string {
  return file
    .replace(/\.[^.]+$/, '')
    .replace(/[^a-z0-9]+/gi, '-')
    .replace(/^-|-$/g, '')
    .toLowerCase();
}

export function normalizePosixRelativePath(rawPath: string): string {
  const posix = rawPath.replace(/\\/g, '/').replace(/^\.\//, '').replace(/^\/+/, '');
  if (!posix || posix.indexOf('\0') !== -1) {
    throw new Error(`Invalid image path: ${JSON.stringify(rawPath)}`);
  }
  if (/^[a-zA-Z]:/.test(posix)) {
    throw new Error(`Expected relative image path under public/destination/, got absolute path: ${JSON.stringify(rawPath)}`);
  }
  const segments = posix.split('/');
  if (segments.some((segment) => !segment || segment === '.' || segment === '..')) {
    throw new Error(`Unsafe relative image path segment in ${JSON.stringify(rawPath)}`);
  }
  return posix;
}

export function isSupportedImageFile(filePath: string): boolean {
  const base = path.posix.basename(filePath.replace(/\\/g, '/'));
  if (!base || base.startsWith('.')) return false;
  const dotIndex = base.lastIndexOf('.');
  if (dotIndex <= 0) return false;
  return SUPPORTED_IMAGE_EXTENSIONS.has(base.slice(dotIndex).toLowerCase());
}

/**
 * Walks public/destination/ and returns sorted POSIX relative paths for supported image files,
 * ignoring dotfiles, .gitkeep, and unrelated files while rejecting duplicate IDs and slug collisions.
 */
export function scanDestinationImages(destinationRoot: string): string[] {
  if (!fs.existsSync(destinationRoot)) {
    throw new Error(`Destination image root does not exist: ${destinationRoot}`);
  }
  if (!fs.statSync(destinationRoot).isDirectory()) {
    throw new Error(`Destination image root is not a directory: ${destinationRoot}`);
  }

  const found: string[] = [];
  const walk = (dir: string) => {
    const entries = fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => compareAscii(a.name, b.name));
    for (const entry of entries) {
      if (entry.name.startsWith('.')) continue;
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
        continue;
      }
      if (!entry.isFile()) continue;
      const relative = normalizePosixRelativePath(path.relative(destinationRoot, fullPath));
      if (!isSupportedImageFile(relative)) continue;
      found.push(relative);
    }
  };

  walk(destinationRoot);
  found.sort(compareAscii);

  const bySlug = new Map<string, string>();
  const byLowerPath = new Map<string, string>();
  for (const relative of found) {
    const lower = relative.toLowerCase();
    const existingCase = byLowerPath.get(lower);
    if (existingCase) {
      throw new Error(`Case-colliding image paths in public/destination/: "${existingCase}" and "${relative}"`);
    }
    byLowerPath.set(lower, relative);

    const id = slugImageFile(relative);
    if (!id) {
      throw new Error(`Image file "${relative}" produces an empty slug ID`);
    }
    const existingSlugFile = bySlug.get(id);
    if (existingSlugFile) {
      throw new Error(
        `Image slug collision for ID "${id}": "${existingSlugFile}" and "${relative}"`
      );
    }
    bySlug.set(id, relative);
  }

  return found;
}

/**
 * Parses data/images.ts via the TypeScript AST so broken or ambiguous formatting is detected safely
 * without executing module code.
 */
export function parseImageRegistrySource(sourceText: string, fileName = 'data/images.ts'): ParsedImageRegistry {
  const eol = detectEol(sourceText);
  const transpiled = ts.transpileModule(sourceText, {
    fileName,
    reportDiagnostics: true,
    compilerOptions: {
      target: ts.ScriptTarget.ESNext,
      module: ts.ModuleKind.ESNext,
    },
  });

  const syntaxErrors = (transpiled.diagnostics ?? []).filter(
    (diag) => diag.category === ts.DiagnosticCategory.Error
  );
  if (syntaxErrors.length > 0) {
    const messages = syntaxErrors.map((diag) =>
      ts.flattenDiagnosticMessageText(diag.messageText, '\n')
    );
    throw new Error(`Cannot parse ${fileName} without ambiguity (syntax error): ${messages.join('; ')}`);
  }

  const sourceFile = ts.createSourceFile(fileName, sourceText, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);

  let localFilesStmt: ts.VariableStatement | null = null;
  let imageOverridesDeclStmt: ts.VariableStatement | null = null;
  let slugStmt: ts.VariableStatement | null = null;
  let imagesDeclStmt: ts.VariableStatement | null = null;
  let localFilesDecl: ts.VariableDeclaration | null = null;
  let imageOverridesDecl: ts.VariableDeclaration | null = null;

  const overrideAssignments: Array<{ key: string; record: ImageOverrideRecord; stmt: ts.Statement }> = [];

  for (const stmt of sourceFile.statements) {
    if (ts.isVariableStatement(stmt)) {
      const decls = stmt.declarationList.declarations;
      if (decls.length !== 1) {
        const names = decls.map((d) => d.name.getText(sourceFile)).join(', ');
        throw new Error(`Unsupported multi-declarator statement in ${fileName}: ${names}`);
      }
      const decl = decls[0];
      if (ts.isIdentifier(decl.name)) {
        const name = decl.name.text;
        if (name === 'localFiles') {
          if (localFilesStmt) throw new Error(`Duplicate localFiles declaration in ${fileName}`);
          localFilesStmt = stmt;
          localFilesDecl = decl;
          continue;
        }
        if (name === 'imageOverrides') {
          if (imageOverridesDeclStmt) throw new Error(`Duplicate imageOverrides declaration in ${fileName}`);
          imageOverridesDeclStmt = stmt;
          imageOverridesDecl = decl;
          continue;
        }
        if (name === 'slug') {
          slugStmt = stmt;
          continue;
        }
        if (name === 'images') {
          imagesDeclStmt = stmt;
          continue;
        }
      }
    }

    const parsedAssignment = tryParseOverrideAssignment(stmt, sourceFile, fileName);
    if (parsedAssignment) {
      overrideAssignments.push({ ...parsedAssignment, stmt });
      continue;
    }

    if (slugStmt && !imagesDeclStmt) {
      throw new Error(
        `Ambiguous statement inside imageOverrides section of ${fileName}: ${stmt.getText(sourceFile)}`
      );
    }
  }

  if (!localFilesStmt || !localFilesDecl) {
    throw new Error(`Missing "export const localFiles" declaration in ${fileName}`);
  }
  if (!imageOverridesDeclStmt || !imageOverridesDecl) {
    throw new Error(`Missing "export const imageOverrides" declaration in ${fileName}`);
  }
  if (!slugStmt) {
    throw new Error(`Missing "const slug" declaration in ${fileName}`);
  }
  if (!imagesDeclStmt) {
    throw new Error(`Missing "export const images" declaration in ${fileName}`);
  }

  const localFiles = extractLocalFilesArray(localFilesDecl, sourceFile, fileName);
  const overrides = new Map<string, ImageOverrideRecord>();
  let overridesInitSpan: { start: number; end: number } | null = null;

  if (imageOverridesDecl.initializer) {
    if (!ts.isObjectLiteralExpression(imageOverridesDecl.initializer)) {
      throw new Error(`Ambiguous imageOverrides initializer in ${fileName}`);
    }
    if (imageOverridesDecl.initializer.properties.length > 0) {
      overridesInitSpan = {
        start: imageOverridesDecl.initializer.getStart(sourceFile),
        end: imageOverridesDecl.initializer.getEnd(),
      };
    }
    for (const prop of imageOverridesDecl.initializer.properties) {
      if (!ts.isPropertyAssignment(prop)) {
        throw new Error(`Ambiguous property in imageOverrides initializer in ${fileName}`);
      }
      const key = extractPropertyKey(prop.name, sourceFile, fileName);
      if (overrides.has(key)) {
        throw new Error(`Duplicate override ID "${key}" in ${fileName}`);
      }
      overrides.set(key, extractOverrideObject(prop.initializer, sourceFile, fileName, key));
    }
  }

  for (const item of overrideAssignments) {
    if (overrides.has(item.key)) {
      throw new Error(`Duplicate override ID "${item.key}" in ${fileName}`);
    }
    overrides.set(item.key, item.record);
  }

  const localFilesSpan = {
    start: localFilesStmt.getStart(sourceFile),
    end: localFilesStmt.getEnd(),
  };

  let overridesStart = slugStmt.getEnd();
  const overridesEnd = imagesDeclStmt.getStart(sourceFile);

  if (overrideAssignments.length > 0) {
    for (const item of overrideAssignments) {
      if (item.stmt.getStart(sourceFile) < slugStmt.getEnd() || item.stmt.getEnd() > imagesDeclStmt.getStart(sourceFile)) {
        throw new Error(
          `imageOverrides[${JSON.stringify(item.key)}] appears outside the expected section in ${fileName}`
        );
      }
    }
    overridesStart = overrideAssignments[0].stmt.getStart(sourceFile);
  } else {
    const between = sourceText.slice(overridesStart, overridesEnd).trim();
    if (between.length > 0) {
      throw new Error(`Unexpected content between slug and images in ${fileName}`);
    }
  }

  return {
    sourceText,
    eol,
    localFiles,
    overrides,
    localFilesSpan,
    overridesInitSpan,
    overridesSpan: { start: overridesStart, end: overridesEnd },
  };
}

function tryParseOverrideAssignment(
  stmt: ts.Statement,
  sourceFile: ts.SourceFile,
  fileName: string
): { key: string; record: ImageOverrideRecord } | null {
  if (!ts.isExpressionStatement(stmt)) return null;
  if (!ts.isBinaryExpression(stmt.expression)) return null;
  if (stmt.expression.operatorToken.kind !== ts.SyntaxKind.EqualsToken) return null;

  const left = stmt.expression.left;
  let key: string | null = null;
  if (
    ts.isElementAccessExpression(left) &&
    ts.isIdentifier(left.expression) &&
    left.expression.text === 'imageOverrides'
  ) {
    const arg = left.argumentExpression;
    if (!arg || (!ts.isStringLiteral(arg) && !ts.isNoSubstitutionTemplateLiteral(arg))) {
      throw new Error(`Dynamic imageOverrides key cannot be recovered safely in ${fileName}: ${stmt.getText(sourceFile)}`);
    }
    key = arg.text;
  } else if (
    ts.isPropertyAccessExpression(left) &&
    ts.isIdentifier(left.expression) &&
    left.expression.text === 'imageOverrides'
  ) {
    key = left.name.text;
  }

  if (key === null) return null;
  if (!key.trim()) {
    throw new Error(`Empty imageOverrides key in ${fileName}`);
  }
  const record = extractOverrideObject(stmt.expression.right, sourceFile, fileName, key);
  return { key, record };
}

function extractLocalFilesArray(
  decl: ts.VariableDeclaration,
  sourceFile: ts.SourceFile,
  fileName: string
): string[] {
  if (!decl.initializer) {
    throw new Error(`Missing localFiles initializer in ${fileName}`);
  }
  let expr: ts.Expression = decl.initializer;
  while (ts.isAsExpression(expr) || ts.isTypeAssertionExpression(expr) || ts.isSatisfiesExpression(expr)) {
    expr = expr.expression;
  }
  if (!ts.isArrayLiteralExpression(expr)) {
    throw new Error(`localFiles is not an array literal in ${fileName}`);
  }

  const files: string[] = [];
  const seenFiles = new Set<string>();
  const seenSlugs = new Map<string, string>();

  for (const element of expr.elements) {
    if (!ts.isStringLiteral(element) && !ts.isNoSubstitutionTemplateLiteral(element)) {
      throw new Error(
        `Ambiguous non-literal entry in localFiles in ${fileName}: ${element.getText(sourceFile)}`
      );
    }
    const normalized = normalizePosixRelativePath(element.text);
    const lower = normalized.toLowerCase();
    if (seenFiles.has(lower)) {
      throw new Error(`Duplicate localFiles entry "${normalized}" in ${fileName}`);
    }
    seenFiles.add(lower);

    const id = slugImageFile(normalized);
    if (!id) {
      throw new Error(`localFiles entry "${normalized}" yields an empty slug ID in ${fileName}`);
    }
    const prior = seenSlugs.get(id);
    if (prior) {
      throw new Error(`Duplicate slug ID "${id}" in localFiles (${prior} vs ${normalized}) in ${fileName}`);
    }
    seenSlugs.set(id, normalized);
    files.push(normalized);
  }

  return files;
}

function extractPropertyKey(
  nameNode: ts.PropertyName,
  sourceFile: ts.SourceFile,
  fileName: string
): string {
  if (ts.isIdentifier(nameNode) || ts.isStringLiteral(nameNode) || ts.isNumericLiteral(nameNode)) {
    return nameNode.text;
  }
  throw new Error(
    `Computed property key cannot be recovered without ambiguity in ${fileName}: ${nameNode.getText(sourceFile)}`
  );
}

function extractOverrideObject(
  node: ts.Expression,
  sourceFile: ts.SourceFile,
  fileName: string,
  id: string
): ImageOverrideRecord {
  let expr = node;
  while (ts.isAsExpression(expr) || ts.isParenthesizedExpression(expr)) {
    expr = expr.expression;
  }
  if (!ts.isObjectLiteralExpression(expr)) {
    throw new Error(`imageOverrides[${JSON.stringify(id)}] is not an object literal in ${fileName}`);
  }

  const record: ImageOverrideRecord = {};
  const seenProps = new Set<string>();

  for (const prop of expr.properties) {
    if (!ts.isPropertyAssignment(prop)) {
      throw new Error(
        `Unsupported property syntax in imageOverrides[${JSON.stringify(id)}] in ${fileName}: ${prop.getText(sourceFile)}`
      );
    }
    const key = extractPropertyKey(prop.name, sourceFile, fileName) as keyof ImageOverrideRecord;
    if (!VALID_OVERRIDE_KEYS.has(key)) {
      throw new Error(
        `Unknown property "${String(key)}" in imageOverrides[${JSON.stringify(id)}] in ${fileName}`
      );
    }
    if (seenProps.has(key)) {
      throw new Error(
        `Duplicate property "${String(key)}" in imageOverrides[${JSON.stringify(id)}] in ${fileName}`
      );
    }
    seenProps.add(key);

    if (BOOLEAN_OVERRIDE_KEYS.has(key)) {
      if (prop.initializer.kind === ts.SyntaxKind.TrueKeyword) {
        record.illustrative = true;
      } else if (prop.initializer.kind === ts.SyntaxKind.FalseKeyword) {
        record.illustrative = false;
      } else {
        throw new Error(
          `Expected boolean literal for "${String(key)}" in imageOverrides[${JSON.stringify(id)}] in ${fileName}`
        );
      }
      continue;
    }

    if (!ts.isStringLiteral(prop.initializer) && !ts.isNoSubstitutionTemplateLiteral(prop.initializer)) {
      throw new Error(
        `Expected string literal for "${String(key)}" in imageOverrides[${JSON.stringify(id)}] in ${fileName}`
      );
    }

    const value = prop.initializer.text;
    if (key === 'license') {
      if (!IMAGE_LICENSES.includes(value as ImageLicenseValue)) {
        throw new Error(
          `Unsupported license "${value}" in imageOverrides[${JSON.stringify(id)}] in ${fileName}`
        );
      }
      record.license = value as ImageLicenseValue;
    } else if (key === 'status') {
      if (value !== 'placeholder' && value !== 'cleared') {
        throw new Error(
          `Unsupported status "${value}" in imageOverrides[${JSON.stringify(id)}] in ${fileName}`
        );
      }
      record.status = value;
    } else if (key === 'file') {
      record.file = value;
    } else if (key === 'destinationId') {
      record.destinationId = value;
    } else if (key === 'alt') {
      record.alt = value;
    } else if (key === 'creator') {
      record.creator = value;
    } else if (key === 'licenseUrl') {
      record.licenseUrl = value;
    } else if (key === 'sourceUrl') {
      record.sourceUrl = value;
    } else if (key === 'legacyLicence') {
      record.legacyLicence = value;
    } else if (key === 'generator') {
      record.generator = value;
    } else if (key === 'prompt') {
      record.prompt = value;
    }
  }

  return record;
}

/**
 * Resolves parsed localFiles and imageOverrides into the exact runtime ImageRecord map matching data/images.ts.
 */
export function resolveRegistryImages(parsed: ParsedImageRegistry): Record<string, ResolvedRegistryImage> {
  const out: Record<string, ResolvedRegistryImage> = {};
  for (const file of parsed.localFiles) {
    const id = slugImageFile(file);
    const override = parsed.overrides.get(id) ?? {};
    const stateLabel = file.split('/')[0].replace(/-/g, ' ');
    out[id] = {
      file: `/destination/${file}`,
      alt: `Unverified destination image: ${stateLabel}`,
      creator: '',
      license: 'permission',
      licenseUrl: '',
      sourceUrl: '',
      status: 'placeholder',
      ...override,
    };
  }
  return out;
}

/**
 * Reads and parses data/images.ts cleanly using the AST engine.
 */
export function readImageRegistry(rootDir = process.cwd()): ParsedImageRegistry {
  const registryPath = path.join(rootDir, 'data', 'images.ts');
  if (!fs.existsSync(registryPath)) {
    throw new Error(`Missing image registry at ${registryPath}`);
  }
  const sourceText = fs.readFileSync(registryPath, 'utf8');
  return parseImageRegistrySource(sourceText, path.relative(rootDir, registryPath).replace(/\\/g, '/'));
}

/**
 * Deterministically renders updated localFiles and imageOverrides blocks into the registry source.
 */
export function renderImageRegistrySource(
  parsed: ParsedImageRegistry,
  nextLocalFiles: string[],
  nextOverrides: Map<string, ImageOverrideRecord>
): string {
  const sortedFiles = Array.from(nextLocalFiles).map(normalizePosixRelativePath).sort(compareAscii);
  const seenSlugs = new Map<string, string>();
  const seenFiles = new Set<string>();
  for (const file of sortedFiles) {
    const lower = file.toLowerCase();
    if (seenFiles.has(lower)) {
      throw new Error(`Cannot generate registry with duplicate file "${file}"`);
    }
    seenFiles.add(lower);

    const id = slugImageFile(file);
    if (!id) {
      throw new Error(`Cannot generate registry with empty slug for "${file}"`);
    }
    const existing = seenSlugs.get(id);
    if (existing) {
      throw new Error(`Cannot generate registry with slug collision "${id}": "${existing}" and "${file}"`);
    }
    seenSlugs.set(id, file);
  }

  const localFilesBlock =
    sortedFiles.length === 0
      ? `export const localFiles = [] as const;`
      : `export const localFiles = [\n${sortedFiles
          .map((file) => `  ${JSON.stringify(file)},`)
          .join('\n')}\n] as const;`;

  const sortedOverrideKeys = Array.from(nextOverrides.keys()).sort(compareAscii);
  const overrideLines = sortedOverrideKeys.map((id) => {
    const rec = nextOverrides.get(id)!;
    const entries: string[] = [];
    for (const key of OVERRIDE_KEY_ORDER) {
      const value = rec[key];
      if (value === undefined) continue;
      entries.push(`${key}: ${JSON.stringify(value)}`);
    }
    return `imageOverrides[${JSON.stringify(id)}] = { ${entries.join(', ')} };`;
  });

  let sourcePrefix = parsed.sourceText;
  let localStart = parsed.localFilesSpan.start;
  let localEnd = parsed.localFilesSpan.end;
  let overridesStart = parsed.overridesSpan.start;
  let overridesEnd = parsed.overridesSpan.end;

  if (parsed.overridesInitSpan && parsed.overridesInitSpan.end <= localStart) {
    const { start, end } = parsed.overridesInitSpan;
    const delta = 2 - (end - start);
    sourcePrefix = `${sourcePrefix.slice(0, start)}{}${sourcePrefix.slice(end)}`;
    localStart += delta;
    localEnd += delta;
    overridesStart += delta;
    overridesEnd += delta;
  }

  const beforeLocal = sourcePrefix.slice(0, localStart);
  const betweenLocalAndOverrides = sourcePrefix.slice(localEnd, overridesStart);
  const afterOverrides = sourcePrefix.slice(overridesEnd);

  let overridesReplacement = '';
  let trimmedBetween = betweenLocalAndOverrides;
  const hadOverrides = parsed.overridesSpan.start !== parsed.overridesSpan.end;

  if (hadOverrides) {
    if (overrideLines.length > 0) {
      overridesReplacement = `${overrideLines.join('\n')}\n\n`;
    } else {
      trimmedBetween = trimmedBetween.replace(/\s+$/, '\n\n');
    }
  } else if (overrideLines.length > 0) {
    trimmedBetween = `${trimmedBetween.replace(/\s+$/, '')}\n\n`;
    overridesReplacement = `${overrideLines.join('\n')}\n\n`;
  }

  const combined = `${beforeLocal}${localFilesBlock}${trimmedBetween}${overridesReplacement}${afterOverrides}`;
  return normalizeEol(combined, parsed.eol);
}

/**
 * Validates candidate data/images.ts content using TypeScript's compiler (syntax + strict typecheck)
 * and re-parses it via AST to guarantee lossless round-trip integrity before writing to disk.
 */
export function validateImageRegistryCandidate(
  candidateText: string,
  registryPath: string
): void {
  const resolvedPath = path.resolve(registryPath);
  const parsedAgain = parseImageRegistrySource(candidateText, resolvedPath);

  const compilerOptions: ts.CompilerOptions = {
    target: ts.ScriptTarget.ES5,
    lib: ['lib.dom.d.ts', 'lib.esnext.d.ts'],
    strict: true,
    noEmit: true,
    esModuleInterop: true,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    skipLibCheck: true,
  };

  const baseHost = ts.createCompilerHost(compilerOptions);
  const normalizedTarget = path.normalize(resolvedPath).toLowerCase();

  const customHost: ts.CompilerHost = {
    ...baseHost,
    fileExists(fileName) {
      if (path.normalize(path.resolve(fileName)).toLowerCase() === normalizedTarget) return true;
      return baseHost.fileExists(fileName);
    },
    readFile(fileName) {
      if (path.normalize(path.resolve(fileName)).toLowerCase() === normalizedTarget) return candidateText;
      return baseHost.readFile(fileName);
    },
    getSourceFile(fileName, languageVersion, onError, shouldCreateNewSourceFile) {
      if (path.normalize(path.resolve(fileName)).toLowerCase() === normalizedTarget) {
        return ts.createSourceFile(fileName, candidateText, languageVersion, true);
      }
      return baseHost.getSourceFile(fileName, languageVersion, onError, shouldCreateNewSourceFile);
    },
  };

  const program = ts.createProgram([resolvedPath], compilerOptions, customHost);
  const sourceFile = program.getSourceFile(resolvedPath);
  if (!sourceFile) {
    throw new Error(`TypeScript validation failed: unable to load virtual source for ${resolvedPath}`);
  }

  const diagnostics = [
    ...program.getSyntacticDiagnostics(sourceFile),
    ...program.getSemanticDiagnostics(sourceFile),
  ].filter((diag) => diag.category === ts.DiagnosticCategory.Error);

  if (diagnostics.length > 0) {
    const errors = diagnostics.map((diag) =>
      ts.flattenDiagnosticMessageText(diag.messageText, '\n')
    );
    throw new Error(`Pre-write TypeScript validation failed for ${resolvedPath}:\n- ${errors.join('\n- ')}`);
  }

  // Ensure override statuses and licenses stay semantically valid even if unused directly.
  for (const [id, rec] of Array.from(parsedAgain.overrides.entries())) {
    if (rec.license && !IMAGE_LICENSES.includes(rec.license)) {
      throw new Error(`Invalid license "${rec.license}" on ${id}`);
    }
    if (rec.status && rec.status !== 'placeholder' && rec.status !== 'cleared') {
      throw new Error(`Invalid status "${rec.status}" on ${id}`);
    }
  }
}

/**
 * Validates and atomically replaces data/images.ts with automatic rollback on post-write verification error.
 */
export function writeImageRegistrySafe(
  candidateText: string,
  rootDir = process.cwd()
): void {
  const registryPath = path.join(rootDir, 'data', 'images.ts');
  validateImageRegistryCandidate(candidateText, registryPath);

  atomicWriteFileSync(registryPath, candidateText, {
    verify(writtenBytes) {
      const diskText = writtenBytes.toString('utf8');
      parseImageRegistrySource(diskText, registryPath);
    },
  });
}

function collectReferencedImageIds(rootDir: string): Set<string> {
  const dirs = ['app', 'components', 'data', 'content'];
  const registryResolved = path.resolve(rootDir, 'data', 'images.ts').toLowerCase();
  const texts: string[] = [];

  const walk = (folder: string) => {
    for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
      const full = path.join(folder, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else if (
        /\.(ts|tsx|js|jsx|json|css|md)$/i.test(entry.name) &&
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

  const corpus = texts.join('\n');
  const found = new Set<string>();
  const tokenRegex = /['"]([a-z0-9-]+)['"]/g;
  let match: RegExpExecArray | null;
  while ((match = tokenRegex.exec(corpus)) !== null) {
    found.add(match[1]);
  }
  return found;
}

/**
 * Synchronizes data/images.ts against supported image files under public/destination/
 * deterministically and idempotently, preserving verified records and aborting on ambiguity.
 */
export function syncImageRegistry(options?: SyncOptions): SyncResult {
  const rootDir = options?.rootDir ?? process.cwd();
  const dryRun = options?.dryRun ?? false;
  const pruneOrphans = options?.pruneOrphans ?? false;

  const parsed = readImageRegistry(rootDir);
  const destinationRoot = path.join(rootDir, 'public', 'destination');
  const diskFiles = scanDestinationImages(destinationRoot);
  const diskSet = new Set(diskFiles);
  const oldSet = new Set(parsed.localFiles);
  const referencedIds = collectReferencedImageIds(rootDir);

  const warnings: string[] = [];
  const added = diskFiles.filter((file) => !oldSet.has(file));
  const unchanged = diskFiles.filter((file) => oldSet.has(file));
  const removed: string[] = [];
  const stillMissing: string[] = [];
  const nextLocalFiles = [...diskFiles];
  const nextLocalSlugs = new Set(nextLocalFiles.map(slugImageFile));

  for (const oldFile of parsed.localFiles) {
    if (diskSet.has(oldFile)) continue;
    const id = slugImageFile(oldFile);
    if (referencedIds.has(id)) {
      if (nextLocalSlugs.has(id)) {
        throw new Error(
          `Slug collision between missing referenced file "${oldFile}" and disk file for ID "${id}"`
        );
      }
      stillMissing.push(id);
      nextLocalFiles.push(oldFile);
      nextLocalSlugs.add(id);
      warnings.push(`Still referenced but missing on disk: ${id} (${oldFile})`);
    } else {
      removed.push(oldFile);
    }
  }

  const nextOverrides = new Map<string, ImageOverrideRecord>();
  const orphanedCleared: string[] = [];
  const prunedOrphans: string[] = [];

  for (const [id, rec] of Array.from(parsed.overrides.entries())) {
    if (nextLocalSlugs.has(id)) {
      nextOverrides.set(id, rec);
      continue;
    }

    if (rec.status === 'cleared' && !pruneOrphans) {
      nextOverrides.set(id, rec);
      orphanedCleared.push(id);
      warnings.push(
        `Orphaned verified override preserved (${id} has no file on disk; pass --prune-orphans to remove)`
      );
    } else {
      prunedOrphans.push(id);
    }
  }

  const generatedContent = renderImageRegistrySource(parsed, nextLocalFiles, nextOverrides);
  const changed = generatedContent !== parsed.sourceText;

  validateImageRegistryCandidate(generatedContent, path.join(rootDir, 'data', 'images.ts'));

  if (!dryRun && changed) {
    writeImageRegistrySafe(generatedContent, rootDir);
  }

  let clearedCount = 0;
  for (const file of nextLocalFiles) {
    const id = slugImageFile(file);
    if (nextOverrides.get(id)?.status === 'cleared') {
      clearedCount += 1;
    }
  }

  if (!options?.silent) {
    for (const warning of warnings) {
      console.warn(`Warning: ${warning}`);
    }
  }

  return {
    changed,
    dryRun,
    added,
    removed,
    unchanged,
    stillMissing,
    orphanedCleared,
    prunedOrphans,
    clearedCount,
    warnings,
    generatedContent,
  };
}
