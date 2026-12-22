import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { type Destination, getDestination } from '../../data/destinations';
import { getState } from '../../data/states';
import { parseCsvTable, serializeCsv } from '../lib/csv';
import { atomicWriteFileSync, type Eol } from '../lib/fs-safe';
import {
  compareAscii,
  IMAGE_CREDITS_HEADERS,
  type ImageLicenseValue,
  type ImageOverrideRecord,
  isLicenseUrlMatchingType,
  isValidHttpsUrl,
  readImageRegistry,
  renderImageRegistrySource,
  resolveRegistryImages,
  slugImageFile,
  validateImageRegistryCandidate,
  writeImageRegistrySafe,
} from '../lib/image-registry';
import { formatToExtension, validateImageBuffer } from '../lib/image-validation';

export type FetchRequest = { query: string; count: number } & (
  | { destinationId: string; regionSlug?: never }
  | { regionSlug: string; destinationId?: never }
);
type Page = { title: string; pageid: number; index?: number; imageinfo?: Array<Record<string, unknown>> };
export type RejectedFetch = { query: string; title: string; rule: string };

export type FetchCommonsOptions = {
  rootDir?: string;
  contactEmail?: string;
  contactUrl?: string;
  only?: string;
  destination?: string;
  requestsPath?: string;
  maxRequests?: number;
  dryRun?: boolean;
  requestsOverride?: FetchRequest[];
  getDestinationFn?: (id: string) => Destination | undefined;
  fetchFn?: typeof fetch;
  sleepFn?: (ms: number) => Promise<void>;
  skipRateLimitDelay?: boolean;
  writeRegistryFn?: (content: string, rootDir: string) => void;
  writeCsvFn?: (csvPath: string, content: string) => void;
};

export type FetchCommonsResult = {
  fetched: string[];
  rejected: RejectedFetch[];
  dryRun: boolean;
  writtenFiles: string[];
  requestsMade: number;
};

export type ParsedFetchCommonsCliArgs = {
  help: boolean;
  dryRun: boolean;
  only?: string;
  destination?: string;
  requestsPath?: string;
  maxRequests: number;
};

export function formatFetchCommonsHelp(): string {
  return [
    'Usage: npm run images:fetch -- [options]',
    '',
    'Options:',
    '  -h, --help                 Show this help message without making network requests',
    '      --dry-run              Validate and cache downloads without writing assets or registries',
    '      --requests <file>      Use an isolated JSON request file inside the repo (default: data/requests/image-requests.json)',
    '      --only <query>         Run only requests matching exact request.query string',
    '      --destination <id>     Run only requests matching request.destinationId',
    '      --max-requests <n>     Maximum Wikimedia HTTP requests allowed (1-200, default: 30)',
    '',
    'Notes:',
    '  Use either destinationId or regionSlug in each JSON request.',
    '  Prefix a request query with File: to resolve one exact Commons file title.',
    '  COMMONS_CONTACT_EMAIL must be configured in the environment or .env.local before fetching.',
    '',
  ].join('\n');
}

export function parseFetchCommonsCliArgs(argv: string[]): ParsedFetchCommonsCliArgs {
  const result: ParsedFetchCommonsCliArgs = {
    help: false,
    dryRun: false,
    maxRequests: 30,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') {
      result.help = true;
      continue;
    }
    if (arg === '--dry-run') {
      result.dryRun = true;
      continue;
    }
    if (arg === '--only' || arg === '--destination' || arg === '--requests' || arg === '--max-requests') {
      const next = argv[i + 1];
      if (!next || next.startsWith('-')) {
        throw new Error(`Option ${arg} requires a value.`);
      }
      i += 1;
      if (arg === '--only') result.only = next;
      else if (arg === '--destination') result.destination = next;
      else if (arg === '--requests') result.requestsPath = next;
      else {
        const num = Number(next);
        if (!Number.isInteger(num) || num < 1 || num > 200) {
          throw new Error(`Invalid --max-requests value "${next}". Expected an integer between 1 and 200.`);
        }
        result.maxRequests = num;
      }
      continue;
    }
    throw new Error(`Unknown or unexpected argument: ${arg}`);
  }

  return result;
}

function loadDotEnvFallback(rootDir: string): void {
  const envFile = path.join(rootDir, '.env.local');
  if (!fs.existsSync(envFile)) return;
  const lines = fs.readFileSync(envFile, 'utf8').split(/\r?\n/);
  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIndex = trimmed.indexOf('=');
    if (eqIndex <= 0) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    if (key !== 'COMMONS_CONTACT_EMAIL' && key !== 'COMMONS_CONTACT_URL') continue;
    if (process.env[key]) continue;
    let val = trimmed.slice(eqIndex + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"') && val.length >= 2) ||
      (val.startsWith("'") && val.endsWith("'") && val.length >= 2)
    ) {
      val = val.slice(1, -1);
    }
    if (val) {
      process.env[key] = val;
    }
  }
}

const clean = (v: string) => v.replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const slug = (v: string) =>
  v.toLowerCase().replace(/\.[^.]+$/, '').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').slice(0, 72);
const defaultSleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

export function resolveCommonsLicense(
  shortName: string,
  metaLicenseUrl?: string,
  extraMeta?: { licenseCode?: string; usageTerms?: string }
): [ImageLicenseValue, string] | null {
  const x = shortName.toLowerCase();
  const extraCombined = `${extraMeta?.licenseCode ?? ''} ${extraMeta?.usageTerms ?? ''}`.toLowerCase();
  if (
    !x ||
    /\b(nc|nd|non-?free|non-?commercial|no-?derivatives?|fair\s*use|all\s*rights\s*reserved|copyrighted)\b/i.test(
      `${x} ${extraCombined}`
    )
  ) {
    return null;
  }

  let normalizedMetaUrl = '';
  if (metaLicenseUrl !== undefined && metaLicenseUrl.trim() !== '') {
    const trimmed = metaLicenseUrl
      .trim()
      .replace(/^http:\/\/creativecommons\.org\//i, 'https://creativecommons.org/')
      .replace(
        /^(https:\/\/creativecommons\.org\/(?:licenses\/by(?:-sa)?|publicdomain\/zero)\/\d+\.\d+)$/i,
        '$1/'
      );
    if (!isValidHttpsUrl(trimmed)) {
      return null;
    }
    if (/(?:by-nc|by-nd|-nc-|-nd-|noncommercial|noderivs|fair[_-]?use)/i.test(trimmed)) {
      return null;
    }
    normalizedMetaUrl = trimmed;
  }

  const versionMatch = x.match(/(\d+\.\d+)/);
  const version = versionMatch?.[1];

  const pickUrl = (license: ImageLicenseValue, fallbackUrl: string): [ImageLicenseValue, string] | null => {
    const code = (extraMeta?.licenseCode ?? '').trim().toLowerCase();
    if (code) {
      if (license === 'cc-by' && (/cc[-_ ]?by[-_ ]?sa/.test(code) || /cc0|public[-_ ]?domain|\bpd\b/.test(code))) {
        return null;
      }
      if (license === 'cc-by-sa' && (!/cc[-_ ]?by[-_ ]?sa/.test(code) && /cc[-_ ]?by|cc0|public[-_ ]?domain/.test(code))) {
        return null;
      }
      if (license === 'cc0' && !/cc0/.test(code) && /cc[-_ ]?by|public[-_ ]?domain/.test(code)) {
        return null;
      }
      if (license === 'public-domain' && /cc[-_ ]?by|cc0/.test(code)) {
        return null;
      }
      const codeVersion = code.match(/(\d+\.\d+)/)?.[1];
      if (version && codeVersion && version !== codeVersion) {
        return null;
      }
    }

    if (normalizedMetaUrl) {
      if (isLicenseUrlMatchingType(license, normalizedMetaUrl) !== null) {
        return null;
      }
      const urlVersion = normalizedMetaUrl.match(/\/(\d+\.\d+)(?:\/|$)/)?.[1];
      if (version && urlVersion && version !== urlVersion) {
        return null;
      }
      return [license, normalizedMetaUrl];
    }
    return [license, fallbackUrl];
  };

  if (x.includes('cc0')) {
    return pickUrl('cc0', `https://creativecommons.org/publicdomain/zero/${version ?? '1.0'}/`);
  }
  if (x.includes('public domain') || /\bpd\b/.test(x)) {
    return pickUrl('public-domain', 'https://creativecommons.org/publicdomain/');
  }
  if (/cc[\s-]*by[\s-]*sa/.test(x)) {
    return pickUrl('cc-by-sa', `https://creativecommons.org/licenses/by-sa/${version ?? '4.0'}/`);
  }
  if (/cc[\s-]*by/.test(x)) {
    return pickUrl('cc-by', `https://creativecommons.org/licenses/by/${version ?? '4.0'}/`);
  }
  return null;
}

export async function fetchCommonsImages(options?: FetchCommonsOptions): Promise<FetchCommonsResult> {
  const root = options?.rootDir ?? process.cwd();
  const contactEmail = options?.contactEmail ?? process.env.COMMONS_CONTACT_EMAIL;
  const contactUrl = options?.contactUrl ?? process.env.COMMONS_CONTACT_URL ?? 'https://example.invalid/dzonga';
  if (!contactEmail) {
    throw new Error('COMMONS_CONTACT_EMAIL is required; no Wikimedia requests were made.');
  }

  const dryRun = options?.dryRun ?? false;
  const only = options?.only;
  const destinationFilter = options?.destination;
  const maxRequests = options?.maxRequests ?? 30;
  const fetchImpl = options?.fetchFn ?? fetch;
  const sleep = options?.sleepFn ?? defaultSleep;
  const skipDelay = options?.skipRateLimitDelay ?? false;
  const resolveDestination = options?.getDestinationFn ?? getDestination;
  const writeRegistry = options?.writeRegistryFn ?? writeImageRegistrySafe;
  const writeCsv = options?.writeCsvFn ?? ((targetPath: string, content: string) => atomicWriteFileSync(targetPath, content));

  let resolvedRequestsFile = path.join(root, 'data', 'requests', 'image-requests.json');
  if (options?.requestsPath) {
    const resolvedRoot = path.resolve(root);
    const candidatePath = path.resolve(resolvedRoot, options.requestsPath);
    const rel = path.relative(resolvedRoot, candidatePath);
    if (!rel || rel.startsWith('..') || path.isAbsolute(rel)) {
      throw new Error(`Request file must resolve inside repository root: "${options.requestsPath}"`);
    }
    if (!fs.existsSync(candidatePath) || !fs.statSync(candidatePath).isFile()) {
      throw new Error(`Request file not found: "${options.requestsPath}"`);
    }
    resolvedRequestsFile = candidatePath;
  }

  const requests =
    options?.requestsOverride ??
    (JSON.parse(fs.readFileSync(resolvedRequestsFile, 'utf8')) as FetchRequest[]);

  const registryPath = path.join(root, 'data', 'images.ts');
  const csvPath = path.join(root, 'image-credits.csv');
  const originalRegistryBytes = fs.readFileSync(registryPath);
  const originalCsvExists = fs.existsSync(csvPath);
  const originalCsvBytes = originalCsvExists ? fs.readFileSync(csvPath) : null;

  const parsedRegistry = readImageRegistry(root);
  const resolvedImages = resolveRegistryImages(parsedRegistry);

  const nextLocalFiles = [...parsedRegistry.localFiles];
  const nextSlugs = new Set(nextLocalFiles.map(slugImageFile));
  const nextOverrides = new Map<string, ImageOverrideRecord>(parsedRegistry.overrides);
  const existingSources = new Set<string>(
    Object.values(resolvedImages)
      .map((img) => img.sourceUrl)
      .filter(Boolean)
  );
  for (const rec of Array.from(nextOverrides.values())) {
    if (rec.sourceUrl) existingSources.add(rec.sourceUrl);
  }

  let csvHeaders: string[] = Array.from(IMAGE_CREDITS_HEADERS);
  let csvRows: Record<string, string>[] = [];
  let csvEol: Eol = '\n';
  const existingCsvIds = new Set<string>();

  if (originalCsvExists) {
    const table = parseCsvTable(originalCsvBytes!.toString('utf8'), {
      requiredColumns: ['id', 'file', 'license', 'creator', 'sourceUrl', 'licenseUrl', 'alt', 'verified'],
      uniqueKeyColumn: 'id',
      allowEmpty: true,
    });
    if (table.headers.length > 0) {
      csvHeaders = [...table.headers];
      if (!csvHeaders.includes('destinationId')) {
        csvHeaders.splice(2, 0, 'destinationId');
      }
    }
    csvRows = table.rows;
    csvEol = table.eol;
    for (const row of csvRows) {
      existingCsvIds.add(row.id.trim());
    }
  }

  const headers = {
    'User-Agent': `DZONGA-image-fetcher/0.2 (${contactUrl}; contact: ${contactEmail}) node-fetch`,
  };
  const cacheDir = path.join(root, '.cache', 'commons');
  fs.mkdirSync(cacheDir, { recursive: true });

  let requestsMade = 0;
  let lastRequestAt = 0;
  let lastDownloadAt = 0;
  const fetched: string[] = [];
  const rejected: RejectedFetch[] = [];
  const writtenFiles: string[] = [];

  async function requestWithRetry(
    url: string,
    cacheKey: string,
    kind: 'json' | 'image'
  ): Promise<{ bytes: Buffer; contentLength?: number; cachePath: string } | null> {
    const ext = kind === 'json' ? 'json' : 'bin';
    const cachePath = path.join(
      cacheDir,
      `${crypto.createHash('sha256').update(cacheKey).digest('hex')}.${ext}`
    );
    if (fs.existsSync(cachePath)) {
      return { bytes: fs.readFileSync(cachePath), cachePath };
    }

    let lastError = '';
    for (let attempt = 1; attempt <= 3; attempt += 1) {
      if (requestsMade >= maxRequests) {
        throw new Error(`Reached --max-requests limit (${maxRequests})`);
      }
      if (!skipDelay) {
        const interval = kind === 'image' ? 2000 : 1500;
        const previous = kind === 'image' ? lastDownloadAt : lastRequestAt;
        const wait = interval - (Date.now() - previous);
        if (wait > 0) await sleep(wait);
      }
      if (kind === 'image') lastDownloadAt = Date.now();
      lastRequestAt = Date.now();
      requestsMade += 1;

      try {
        const response = await fetchImpl(url, { headers });
        if (response.ok) {
          const buf = Buffer.from(await response.arrayBuffer());
          const contentEncoding = (response.headers.get('content-encoding') ?? '').trim().toLowerCase();
          const rawLength = response.headers.get('content-length');
          // Content-Length on compressed HTTP responses reflects compressed wire size, whereas arrayBuffer() is decoded.
          const contentLength =
            (!contentEncoding || contentEncoding === 'identity') &&
            rawLength !== null &&
            /^\d+$/.test(rawLength.trim())
              ? Number(rawLength.trim())
              : undefined;
          if (contentLength !== undefined && buf.length !== contentLength) {
            lastError = `Incomplete response: expected ${contentLength} bytes, got ${buf.length}`;
          } else {
            if (kind === 'json' && !JSON.parse(buf.toString('utf8')).error) {
              atomicWriteFileSync(cachePath, buf);
            }
            return { bytes: buf, contentLength, cachePath };
          }
        } else if (response.status === 429 || response.status === 503) {
          const retry = skipDelay
            ? 0
            : Math.max(60000, Number(response.headers.get('retry-after') ?? 60) * 1000);
          if (attempt < 3) await sleep(retry);
          else throw new Error('Rate limited by Wikimedia; wait at least an hour before retrying');
        } else {
          lastError = `HTTP ${response.status} ${response.statusText}`;
        }
      } catch (error) {
        lastError = error instanceof Error ? error.message : String(error);
        if (/Reached --max-requests limit|Rate limited by Wikimedia/i.test(lastError)) {
          throw error;
        }
      }
    }

    console.error(`Download failed: ${lastError}`);
    return null;
  }

  try {
    for (const request of requests.filter(
      (item) => (!only || item.query === only) && (!destinationFilter || item.destinationId === destinationFilter)
    )) {
      if (Boolean(request.destinationId) === Boolean(request.regionSlug)) {
        throw new Error('An image request must have exactly one destinationId or regionSlug');
      }
      const destination = request.destinationId ? resolveDestination(request.destinationId) : undefined;
      if (request.destinationId && !destination) {
        throw new Error(`Unknown destinationId "${request.destinationId}" in image requests`);
      }
      const region = request.regionSlug ? getState(request.regionSlug) : undefined;
      const stateSlug = destination?.state ?? region?.slug;
      if (!stateSlug) throw new Error(`Unknown regionSlug "${request.regionSlug}" in image requests`);

      const api = new URL('https://commons.wikimedia.org/w/api.php');
      const exactTitle = /^File:.+/i.test(request.query);
      if (exactTitle && request.count !== 1) {
        throw new Error('A File: request must have count 1');
      }
      api.search = new URLSearchParams({
        action: 'query',
        format: 'json',
        ...(exactTitle ? { titles: request.query } : {
          generator: 'search',
          gsrsearch: request.query,
          gsrnamespace: '6',
          gsrlimit: String(Math.max(request.count * 4, 12)),
        }),
        prop: 'imageinfo',
        iiprop: 'url|extmetadata|size|mime',
        iiurlwidth: '2400',
      }).toString();

      const apiResult = await requestWithRetry(api.toString(), api.toString(), 'json');
      if (!apiResult) continue;
      const data = JSON.parse(apiResult.bytes.toString('utf8')) as {
        query?: { pages?: Record<string, Page> };
        error?: { code?: string };
      };
      if (data.error) {
        rejected.push({ query: request.query, title: request.query, rule: `Commons API error: ${data.error.code ?? 'unknown'}` });
        continue;
      }
      let accepted = 0;

      const orderedPages = Object.values(data.query?.pages ?? {}).sort(
        (a, b) => (a.index ?? Number.MAX_SAFE_INTEGER) - (b.index ?? Number.MAX_SAFE_INTEGER)
      );
      for (const page of orderedPages) {
        if (accepted >= request.count) break;
        const info = page.imageinfo?.[0];
        if (!info) {
          rejected.push({ query: request.query, title: page.title, rule: 'missing image metadata' });
          continue;
        }

        const meta = (info.extmetadata ?? {}) as Record<string, { value?: unknown }>;
        const mime = String(info.mime ?? '');
        const short = clean(String(meta.LicenseShortName?.value ?? ''));
        const metaLicUrl = clean(String(meta.LicenseUrl?.value ?? ''));
        const metaLicCode = clean(String(meta.License?.value ?? ''));
        const metaUsageTerms = clean(String(meta.UsageTerms?.value ?? ''));
        const lic = resolveCommonsLicense(short, metaLicUrl, {
          licenseCode: metaLicCode,
          usageTerms: metaUsageTerms,
        });
        const width = Number(info.width ?? 0);
        const artist = clean(String(meta.Artist?.value ?? ''));
        const description = clean(
          String(meta.ImageDescription?.value ?? meta.ObjectName?.value ?? '')
        );
        const source = `https://commons.wikimedia.org/wiki/${page.title.replace(/ /g, '_')}`;

        if (!/^image\/(jpeg|png|webp)$/i.test(mime)) {
          rejected.push({ query: request.query, title: page.title, rule: 'mime' });
          continue;
        }
        if (width < 1600) {
          rejected.push({ query: request.query, title: page.title, rule: 'width < 1600px' });
          continue;
        }
        if (!lic) {
          rejected.push({ query: request.query, title: page.title, rule: 'licence' });
          continue;
        }
        if (!description) {
          rejected.push({ query: request.query, title: page.title, rule: 'missing description' });
          continue;
        }
        if (existingSources.has(source)) {
          rejected.push({ query: request.query, title: page.title, rule: 'already present' });
          continue;
        }

        const candidates: Array<{ url: string; note: string }> = [
          { url: String(info.url), note: '' },
        ];
        if (info.thumburl) {
          candidates.push({ url: String(info.thumburl), note: '2400px thumbnail used' });
        }

        let validatedDownload: {
          bytes: Buffer;
          ext: string;
          note: string;
        } | null = null;
        let lastValidationRule = 'download error (original and thumbnail)';

        for (const candidate of candidates) {
          const downloaded = await requestWithRetry(candidate.url, `image:${candidate.url}`, 'image');
          if (!downloaded) {
            lastValidationRule = 'download error (original and thumbnail)';
            continue;
          }
          try {
            const validated = validateImageBuffer(downloaded.bytes, {
              allowedFormats: ['jpeg', 'png', 'webp'],
              minWidth: 1600,
              minHeight: 1,
              expectedByteLength: downloaded.contentLength,
            });
            atomicWriteFileSync(downloaded.cachePath, downloaded.bytes);
            validatedDownload = {
              bytes: downloaded.bytes,
              ext: formatToExtension(validated.format),
              note: candidate.note,
            };
            break;
          } catch (validationErr) {
            lastValidationRule =
              validationErr instanceof Error ? validationErr.message : String(validationErr);
          }
        }

        if (!validatedDownload) {
          rejected.push({ query: request.query, title: page.title, rule: lastValidationRule });
          continue;
        }

        const fileSlug = slug(page.title.replace(/^File:/i, ''));
        const fileName =
          !destination || stateSlug === destination.id
            ? `${fileSlug}-${page.pageid}${validatedDownload.ext}`
            : `${destination.id}-${fileSlug}-${page.pageid}${validatedDownload.ext}`;
        const relative = `${stateSlug}/${fileName}`;
        const id = slugImageFile(relative);

        if (!id || nextSlugs.has(id)) {
          rejected.push({ query: request.query, title: page.title, rule: 'slug collision' });
          continue;
        }

        const target = path.join(root, 'public', 'destination', relative);
        if (!dryRun) {
          atomicWriteFileSync(target, validatedDownload.bytes);
          writtenFiles.push(target);
        }

        const creator = /flickr account|own work|unknown/i.test(artist) ? '' : artist;
        const csvNote = [validatedDownload.note, !creator ? source : ''].filter(Boolean).join('; ');

        nextLocalFiles.push(relative);
        nextSlugs.add(id);
        existingSources.add(source);
        nextOverrides.set(id, {
          ...(destination ? { destinationId: destination.id } : {}),
          alt: description.slice(0, 240),
          creator,
          license: lic[0],
          licenseUrl: lic[1],
          sourceUrl: source,
          status: 'placeholder',
        });

        if (!existingCsvIds.has(id)) {
          existingCsvIds.add(id);
          csvRows.push({
            id,
            file: `/destination/${relative}`,
            destinationId: destination?.id ?? '',
            guessed_source: '',
            guessed_creator: '',
            guessed_source_url: '',
            license: lic[0],
            creator,
            sourceUrl: source,
            licenseUrl: lic[1],
            alt: description.slice(0, 240),
            verified: '',
            unsplash_cdn_id: '',
            lens_url: '',
            tineye_url: '',
            notes: csvNote,
          });
        }

        fetched.push(
          `${id}\t${creator || '(blank; inspect Commons author)'}\t${lic[0]}\t${source}${csvNote ? `\t${csvNote}` : ''}`
        );
        accepted += 1;
        if (!skipDelay) {
          await sleep(1000);
        }
      }
    }

    if (fetched.length === 0) return { fetched, rejected, dryRun, writtenFiles, requestsMade };

    const nextRegistryContent = renderImageRegistrySource(parsedRegistry, nextLocalFiles, nextOverrides);
    validateImageRegistryCandidate(nextRegistryContent, registryPath);

    const sortedCsvRows = [...csvRows].sort((a, b) => compareAscii(a.id, b.id));
    const nextCsvContent = serializeCsv(csvHeaders, sortedCsvRows, {
      eol: csvEol,
      quoteAll: true,
      trailingNewline: true,
    });

    if (!dryRun) {
      writeRegistry(nextRegistryContent, root);
      if (originalCsvExists || sortedCsvRows.length > 0) {
        writeCsv(csvPath, nextCsvContent);
      }
    }

    return { fetched, rejected, dryRun, writtenFiles, requestsMade };
  } catch (error) {
    for (const filePath of writtenFiles) {
      try {
        if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
      } catch {
        // Best-effort cleanup
      }
    }
    if (!dryRun) {
      try {
        atomicWriteFileSync(registryPath, originalRegistryBytes);
      } catch (rollbackErr) {
        console.error('Failed to roll back data/images.ts:', rollbackErr);
      }
      try {
        if (originalCsvExists && originalCsvBytes !== null) {
          atomicWriteFileSync(csvPath, originalCsvBytes);
        } else if (!originalCsvExists && fs.existsSync(csvPath)) {
          fs.unlinkSync(csvPath);
        }
      } catch (rollbackErr) {
        console.error('Failed to roll back image-credits.csv:', rollbackErr);
      }
    }
    throw error;
  }
}

if (require.main === module) {
  let parsed: ParsedFetchCommonsCliArgs;
  try {
    parsed = parseFetchCommonsCliArgs(process.argv.slice(2));
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    console.error('');
    console.error(formatFetchCommonsHelp());
    process.exitCode = 1;
    parsed = { help: false, dryRun: false, maxRequests: 0 };
  }

  if (parsed.help) {
    console.log(formatFetchCommonsHelp());
  } else if (process.exitCode !== 1) {
    loadDotEnvFallback(process.cwd());
    fetchCommonsImages({
      rootDir: process.cwd(),
      dryRun: parsed.dryRun,
      only: parsed.only,
      destination: parsed.destination,
      requestsPath: parsed.requestsPath,
      maxRequests: parsed.maxRequests,
    })
      .then((result) => {
        if (result.dryRun) console.log('[dry-run] No files written.');
        console.log('\nFETCHED\n' + (result.fetched.join('\n') || '(none)'));
        console.log('\nREJECTED');
        console.table(result.rejected);
        console.log(
          `Summary: fetched ${result.fetched.length}, rejected ${result.rejected.length}, requestsMade ${result.requestsMade}`
        );
      })
      .catch((error) => {
        console.error(error);
        process.exitCode = 1;
      });
  }
}
