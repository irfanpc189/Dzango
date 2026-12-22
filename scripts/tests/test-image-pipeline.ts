import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';
import type { Destination } from '../../data/destinations';
import type { ImageRecord } from '../../data/images';
import type { StateRecord } from '../../data/states';
import { runImageAudit } from '../audits/audit-images';
import { runPublishAudit } from '../audits/audit-publish';
import { exportImageCredits } from '../credits/export-image-credits';
import {
  fetchCommonsImages,
  formatFetchCommonsHelp,
  parseFetchCommonsCliArgs,
  resolveCommonsLicense,
} from '../media/fetch-commons-images';
import { importImageCredits } from '../credits/import-image-credits';
import { parseCsv, parseCsvTable, serializeCsv } from '../lib/csv';
import { atomicWriteFileSync } from '../lib/fs-safe';
import {
  readImageRegistry,
  syncImageRegistry,
  validateImageRegistryCandidate,
} from '../lib/image-registry';
import { validateImageBuffer } from '../lib/image-validation';
import { prefillImageCredits } from '../credits/prefill-image-credits';
import { reportImageCredits } from '../credits/report-image-credits';

const baseRegistryTemplate = fs.readFileSync(path.join(process.cwd(), 'data', 'images.ts'), 'utf8');

function withTempWorkspace(fn: (dir: string) => void): void {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dzonga-img-test-'));
  try {
    fn(dir);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

async function withTempWorkspaceAsync(fn: (dir: string) => Promise<void>): Promise<void> {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dzonga-img-test-'));
  try {
    await fn(dir);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

function crc32(buf: Buffer): number {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i += 1) {
    c ^= buf[i];
    for (let k = 0; k < 8; k += 1) {
      c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makePngChunk(type: string, data: Buffer): Buffer {
  const typeBuf = Buffer.from(type, 'ascii');
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}

function makeValidPng(width: number, height: number): Buffer {
  const sig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // RGB
  const compressed = zlib.deflateSync(Buffer.from([0, 0, 0, 0]));
  return Buffer.concat([
    sig,
    makePngChunk('IHDR', ihdr),
    makePngChunk('IDAT', compressed),
    makePngChunk('IEND', Buffer.alloc(0)),
  ]);
}

function makeValidJpeg(width: number, height: number): Buffer {
  const sofPayload = Buffer.alloc(11);
  sofPayload.writeUInt16BE(11, 0); // length including 2-byte field (8 + 1 component * 3)
  sofPayload[2] = 8; // precision
  sofPayload.writeUInt16BE(height, 3);
  sofPayload.writeUInt16BE(width, 5);
  sofPayload[7] = 1; // components

  return Buffer.concat([
    Buffer.from([0xff, 0xd8]), // SOI
    Buffer.from([0xff, 0xe0, 0x00, 0x04, 0x00, 0x00]), // APP0
    Buffer.from([0xff, 0xc0]),
    sofPayload,
    Buffer.from([0xff, 0xda, 0x00, 0x04, 0x00, 0x00]), // SOS
    Buffer.from([0x11, 0x22, 0x33]), // scan payload
    Buffer.from([0xff, 0xd9]), // EOI
  ]);
}

function makeValidWebpVp8x(width: number, height: number): Buffer {
  const wMinus1 = width - 1;
  const hMinus1 = height - 1;
  const vp8xPayload = Buffer.alloc(10);
  vp8xPayload[4] = wMinus1 & 0xff;
  vp8xPayload[5] = (wMinus1 >> 8) & 0xff;
  vp8xPayload[6] = (wMinus1 >> 16) & 0xff;
  vp8xPayload[7] = hMinus1 & 0xff;
  vp8xPayload[8] = (hMinus1 >> 8) & 0xff;
  vp8xPayload[9] = (hMinus1 >> 16) & 0xff;

  const chunkHeader = Buffer.alloc(8);
  chunkHeader.write('VP8X', 0, 'ascii');
  chunkHeader.writeUInt32LE(vp8xPayload.length, 4);

  const riffPayload = Buffer.concat([Buffer.from('WEBP', 'ascii'), chunkHeader, vp8xPayload]);
  const riffHeader = Buffer.alloc(8);
  riffHeader.write('RIFF', 0, 'ascii');
  riffHeader.writeUInt32LE(riffPayload.length, 4);
  return Buffer.concat([riffHeader, riffPayload]);
}

function writeMinimalRegistry(dir: string, overridesSnippet = '', localFilesSnippet = ''): string {
  const target = path.join(dir, 'data', 'images.ts');
  fs.mkdirSync(path.dirname(target), { recursive: true });
  const content = [
    `export const imageLicenses = ['unsplash', 'pexels', 'pixabay', 'cc0', 'public-domain', 'cc-by', 'cc-by-sa', 'own', 'permission', 'ai-generated'] as const;`,
    `export type ImageLicense = typeof imageLicenses[number];`,
    `export type ImageRecord = {`,
    `  file: string;`,
    `  destinationId?: string;`,
    `  alt: string;`,
    `  creator: string;`,
    `  license: ImageLicense;`,
    `  licenseUrl: string;`,
    `  sourceUrl: string;`,
    `  status: 'placeholder' | 'cleared';`,
    `  legacyLicence?: string;`,
    `  prompt?: string;`,
    `  illustrative?: boolean;`,
    `  generator?: string;`,
    `};`,
    `export const imageOverrides: Record<string, Partial<ImageRecord>> = {};`,
    ``,
    `export const localFiles = [${localFilesSnippet}] as const;`,
    ``,
    `const slug = (file: string) => file.replace(/\\.[^.]+$/, '').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase();`,
    ``,
    overridesSnippet,
    `export const images: Record<string, ImageRecord> = Object.fromEntries(localFiles.map((file) => [slug(file), {`,
    `  file: \`/destination/\${file}\`,`,
    `  alt: \`Unverified destination image: \${file.split('/')[0].replace(/-/g, ' ')}\`,`,
    `  creator: '', license: 'permission', licenseUrl: '', sourceUrl: '', status: 'placeholder', ...imageOverrides[slug(file)],`,
    `}])) as Record<string, ImageRecord>;`,
    ``,
    `export type ImageId = keyof typeof images;`,
    `export function getImage(id: ImageId): ImageRecord { return images[id]; }`,
    ``,
  ].join('\n');
  fs.writeFileSync(target, content, 'utf8');
  return target;
}

function writeCreditsCsv(dir: string, rows: Record<string, string>[]): void {
  const headers = [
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
  ];
  fs.writeFileSync(path.join(dir, 'image-credits.csv'), serializeCsv(headers, rows), 'utf8');
}

async function main() {
  // 1. CSV Parser & Serializer Tests
  {
    const trickyCsv =
      '\uFEFF"id","creator","alt","notes"\r\n' +
      '"img-1","A, B","He said ""hi"" {test}","line 1\nline 2"\r\n' +
      '"img-2","Creator\0 Two","No trailing newline","ok"';

    const parsed = parseCsvTable(trickyCsv, {
      requiredColumns: ['id', 'creator', 'alt', 'notes'],
      uniqueKeyColumn: 'id',
    });
    assert.equal(parsed.eol, '\r\n');
    assert.equal(parsed.rows.length, 2);
    assert.equal(parsed.rows[0].creator, 'A, B');
    assert.equal(parsed.rows[0].alt, 'He said "hi" {test}');
    assert.equal(parsed.rows[0].notes, 'line 1\nline 2');
    assert.equal(parsed.rows[1].id, 'img-2');
    assert.equal(parsed.rows[1].creator, 'Creator Two');

    const reserialized = serializeCsv(parsed.headers, parsed.rows, { eol: '\r\n' });
    const reparsed = parseCsvTable(reserialized, { uniqueKeyColumn: 'id' });
    assert.deepEqual(reparsed.rows, parsed.rows);

    assert.throws(
      () => parseCsvTable('"id","val"\n"dup","a"\n"dup","b"\n', { uniqueKeyColumn: 'id' }),
      /Duplicate CSV ID "dup"/
    );
    assert.throws(
      () => parseCsvTable('"id","val"\n"row-1","ok","extra"\n', { uniqueKeyColumn: 'id' }),
      /expected 2 columns, got 3/
    );
    assert.throws(() => parseCsv('"id","val"\n"row-1","unterminated'), /unterminated quoted field/i);
    assert.throws(() => parseCsv('"id","val"\nrow-1,bad"quote\n'), /unexpected quote in unquoted field/i);
  }

  // 2. Binary Image Validation Tests
  {
    const png1600 = makeValidPng(1600, 900);
    const jpeg1600 = makeValidJpeg(1600, 1200);
    const webp1600 = makeValidWebpVp8x(1800, 1000);

    assert.deepEqual(validateImageBuffer(png1600, { minWidth: 1600, expectedExtension: '.png' }), {
      format: 'png',
      width: 1600,
      height: 900,
      byteLength: png1600.length,
    });
    assert.deepEqual(validateImageBuffer(jpeg1600, { minWidth: 1600, expectedExtension: '.jpg' }), {
      format: 'jpeg',
      width: 1600,
      height: 1200,
      byteLength: jpeg1600.length,
    });
    assert.deepEqual(validateImageBuffer(webp1600, { minWidth: 1600, expectedExtension: '.webp' }), {
      format: 'webp',
      width: 1800,
      height: 1000,
      byteLength: webp1600.length,
    });

    assert.throws(
      () => validateImageBuffer(makeValidPng(1200, 800), { minWidth: 1600 }),
      /below minimum required 1600px/i
    );
    assert.throws(
      () => validateImageBuffer(Buffer.from('<html><body>404</body></html>'), { expectedExtension: '.jpg' }),
      /unsupported binary image signature/i
    );
    assert.throws(
      () => validateImageBuffer(png1600, { expectedExtension: '.jpg' }),
      /does not match file extension/i
    );
    assert.throws(
      () => validateImageBuffer(jpeg1600.subarray(0, jpeg1600.length - 2), { expectedExtension: '.jpg' }),
      /missing trailing EOI marker/i
    );
    assert.throws(
      () => validateImageBuffer(png1600.subarray(0, png1600.length - 6), { expectedExtension: '.png' }),
      /Incomplete PNG/i
    );
    assert.throws(
      () => validateImageBuffer(png1600.subarray(0, png1600.length - 14), { expectedExtension: '.png' }),
      /Incomplete PNG chunk/i
    );
    assert.throws(
      () => validateImageBuffer(webp1600.subarray(0, webp1600.length - 3), { expectedExtension: '.webp' }),
      /Incomplete WebP download/i
    );
    assert.throws(
      () => validateImageBuffer(jpeg1600, { expectedByteLength: jpeg1600.length + 50 }),
      /Incomplete image download/i
    );
  }

  // 3. Sync Engine Tests: filtering, apostrophes/$1, Windows paths, dry-run, idempotency, collisions, ambiguity, rollback
  withTempWorkspace((dir) => {
    const destRoot = path.join(dir, 'public', 'destination');
    fs.mkdirSync(path.join(destRoot, 'goa'), { recursive: true });
    fs.mkdirSync(path.join(destRoot, 'kerala'), { recursive: true });
    fs.mkdirSync(path.join(destRoot, '.hidden'), { recursive: true });

    fs.writeFileSync(path.join(destRoot, 'goa', '.gitkeep'), '');
    fs.writeFileSync(path.join(destRoot, 'goa', 'readme.txt'), 'ignore me');
    fs.writeFileSync(path.join(destRoot, '.hidden', 'secret.jpg'), 'ignore dotdir');
    fs.writeFileSync(path.join(dir, 'public', 'favicon.ico'), 'ignore outside destination');
    fs.writeFileSync(path.join(destRoot, 'goa', "St._Xavier's_$1_Church.jpg"), makeValidJpeg(1600, 900));
    fs.writeFileSync(path.join(destRoot, 'kerala', 'backwaters.webp'), makeValidWebpVp8x(1600, 900));

    const registryPath = writeMinimalRegistry(
      dir,
      `imageOverrides["kerala-backwaters"] = { destinationId: "alleppey", creator: "Mohsin", license: "cc-by-sa", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Backwaters.jpg", alt: "Kerala backwaters {calm}", status: "cleared" };`,
      `'kerala/backwaters.webp'`
    );
    const beforeDryRun = fs.readFileSync(registryPath, 'utf8');

    const dryResult = syncImageRegistry({ rootDir: dir, dryRun: true, silent: true });
    assert.equal(dryResult.dryRun, true);
    assert.equal(dryResult.changed, true);
    assert.deepEqual(dryResult.added, ["goa/St._Xavier's_$1_Church.jpg"]);
    assert.deepEqual(dryResult.unchanged, ['kerala/backwaters.webp']);
    assert.equal(fs.readFileSync(registryPath, 'utf8'), beforeDryRun);

    const firstRun = syncImageRegistry({ rootDir: dir, silent: true });
    assert.equal(firstRun.changed, true);
    assert.equal(firstRun.clearedCount, 1);

    const afterFirst = fs.readFileSync(registryPath, 'utf8');
    assert.ok(!afterFirst.includes('.gitkeep'));
    assert.ok(!afterFirst.includes('favicon.ico'));
    assert.ok(!afterFirst.includes('readme.txt'));
    assert.ok(!afterFirst.includes('secret.jpg'));
    assert.ok(afterFirst.includes(`"goa/St._Xavier's_$1_Church.jpg"`));
    assert.ok(afterFirst.includes(`alt: "Kerala backwaters {calm}"`));
    assert.ok(afterFirst.includes(`destinationId: "alleppey"`));

    const secondRun = syncImageRegistry({ rootDir: dir, silent: true });
    assert.equal(secondRun.changed, false);
    assert.equal(fs.readFileSync(registryPath, 'utf8'), afterFirst);

    fs.writeFileSync(path.join(destRoot, 'kerala', 'backwaters.png'), makeValidPng(1600, 900));
    assert.throws(() => syncImageRegistry({ rootDir: dir, silent: true }), /slug collision/i);
    assert.equal(fs.readFileSync(registryPath, 'utf8'), afterFirst);
    fs.unlinkSync(path.join(destRoot, 'kerala', 'backwaters.png'));

    fs.mkdirSync(path.join(dir, 'data'), { recursive: true });
    fs.writeFileSync(path.join(dir, 'data', 'destinations.ts'), `export const refs = ['kerala-backwaters'];`, 'utf8');
    fs.unlinkSync(path.join(destRoot, 'kerala', 'backwaters.webp'));
    const missingRefRun = syncImageRegistry({ rootDir: dir, silent: true });
    assert.deepEqual(missingRefRun.stillMissing, ['kerala-backwaters']);
    const parsedAfterMissing = readImageRegistry(dir);
    assert.ok(parsedAfterMissing.localFiles.includes('kerala/backwaters.webp'));
    assert.equal(parsedAfterMissing.overrides.get('kerala-backwaters')?.status, 'cleared');

    assert.throws(
      () =>
        validateImageRegistryCandidate(
          afterFirst.replace('"cc-by-sa"', '"bogus-license"'),
          registryPath
        ),
      /Unsupported license "bogus-license"/i
    );
    assert.throws(
      () =>
        validateImageRegistryCandidate(
          `${afterFirst}\nconst invalidTypeCheck: number = "not-a-number";\n`,
          registryPath
        ),
      /TypeScript validation failed/i
    );

    const corruptContent = afterFirst.replace(
      'export const images:',
      'imageOverrides["kerala-backwaters"] = { status: "placeholder" };\n\nexport const images:'
    );
    fs.writeFileSync(registryPath, corruptContent, 'utf8');
    assert.throws(() => syncImageRegistry({ rootDir: dir, silent: true }), /Duplicate override ID/i);
    assert.equal(fs.readFileSync(registryPath, 'utf8'), corruptContent);

    fs.writeFileSync(registryPath, afterFirst, 'utf8');
    assert.throws(() => {
      atomicWriteFileSync(registryPath, 'broken content', {
        verify() {
          throw new Error('forced verify failure');
        },
      });
    }, /forced verify failure/);
    assert.equal(fs.readFileSync(registryPath, 'utf8'), afterFirst);
  });

  // 4. Export / Import / Prefill / Report Integration Tests
  withTempWorkspace((dir) => {
    const destRoot = path.join(dir, 'public', 'destination');
    fs.mkdirSync(path.join(destRoot, 'ladakh'), { recursive: true });
    fs.mkdirSync(path.join(destRoot, 'goa'), { recursive: true });
    fs.writeFileSync(path.join(destRoot, 'ladakh', 'lake.jpg'), makeValidJpeg(1600, 900));
    fs.writeFileSync(path.join(destRoot, 'goa', 'bad-pin.jpg'), makeValidJpeg(1600, 900));
    fs.writeFileSync(path.join(destRoot, 'goa', 'ai-art.png'), makeValidPng(1600, 900));

    writeMinimalRegistry(
      dir,
      [
        `imageOverrides["ladakh-lake"] = { destinationId: "ladakh", creator: "A", license: "cc-by", licenseUrl: "https://creativecommons.org/licenses/by/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Lake.jpg", alt: "Pangong's {mirror} water", status: "cleared" };`,
        `imageOverrides["goa-ai-art"] = { creator: "Studio", license: "ai-generated", alt: "Old Goa sketch", status: "placeholder", generator: "imagen-3", prompt: "Watercolor street", illustrative: true };`,
      ].join('\n'),
      `'ladakh/lake.jpg', 'goa/bad-pin.jpg', 'goa/ai-art.png'`
    );

    const csvPath = path.join(dir, 'image-credits.csv');
    fs.writeFileSync(
      csvPath,
      '\uFEFF"id","file","guessed_source","guessed_creator","guessed_source_url","license","creator","sourceUrl","licenseUrl","alt","verified","unsplash_cdn_id","lens_url","tineye_url","notes"\n' +
        '"goa-ai-art","/destination/goa/ai-art.png","","","","ai-generated","Studio","","","Old Goa watercolor","yes","","","","ai"\n' +
        '"ladakh-lake","/destination/ladakh/lake.jpg","","","","cc-by","A","https://commons.wikimedia.org/wiki/File:Lake.jpg","https://creativecommons.org/licenses/by/4.0/","","yes","","","","preserved-last-row"',
      'utf8'
    );

    const exported = exportImageCredits({ rootDir: dir });
    assert.equal(exported.rowCount, 3);
    const exportedTable = parseCsvTable(fs.readFileSync(csvPath, 'utf8'), { uniqueKeyColumn: 'id' });
    const lakeRow = exportedTable.rows.find((r) => r.id === 'ladakh-lake');
    assert.equal(lakeRow?.notes, 'preserved-last-row');
    assert.equal(lakeRow?.destinationId, 'ladakh');

    const imported = importImageCredits({
      rootDir: dir,
      validateDestinationId: (id) => id === 'ladakh',
    });
    assert.equal(imported.updated, 2);
    const parsedAfterImport = readImageRegistry(dir);
    assert.equal(parsedAfterImport.overrides.get('ladakh-lake')?.alt, "Pangong's {mirror} water");
    assert.equal(parsedAfterImport.overrides.get('ladakh-lake')?.destinationId, 'ladakh');
    assert.equal(parsedAfterImport.overrides.get('goa-ai-art')?.status, 'cleared');
    assert.equal(parsedAfterImport.overrides.get('goa-ai-art')?.generator, 'imagen-3');

    const sourcesPath = path.join(dir, 'image-sources.csv');
    fs.writeFileSync(
      sourcesPath,
      '\uFEFF"file","referrer","host"\r\n' +
        '"C:\\old\\public\\destination\\goa\\bad-pin.jpg","https://google.com","https://images.unsplash.com/photo-123456-abc?w=1000\0"\r\n',
      'utf8'
    );
    const prefilled = prefillImageCredits({ rootDir: dir });
    assert.equal(prefilled.unsplash, 1);

    fs.writeFileSync(
      sourcesPath,
      '"file","referrer","host"\n' +
        '"C:\\old\\public\\destination\\goa\\bad-pin.jpg","https://in.pinterest.com/\nline2","https://i.pinimg.com/736x/x.jpg\0"\n',
      'utf8'
    );
    const reported = reportImageCredits({ rootDir: dir, quarantine: true });
    assert.equal(reported.moved, 1);
    assert.ok(!fs.existsSync(path.join(destRoot, 'goa', 'bad-pin.jpg')));
    assert.ok(fs.existsSync(path.join(dir, '_quarantine', 'destination', 'goa', 'bad-pin.jpg')));
    assert.ok(!readImageRegistry(dir).localFiles.includes('goa/bad-pin.jpg'));
  });

  // 5. Full Mocked Fetch Workflow, Interrupted Downloads & Rollback Consistency Tests
  {
    assert.deepEqual(resolveCommonsLicense('CC BY 3.0'), [
      'cc-by',
      'https://creativecommons.org/licenses/by/3.0/',
    ]);
    assert.deepEqual(
      resolveCommonsLicense('CC BY-SA 2.0', 'http://creativecommons.org/licenses/by-sa/2.0/'),
      ['cc-by-sa', 'https://creativecommons.org/licenses/by-sa/2.0/']
    );
    // Rejects contradictory CC license family URL, contradictory version URL, NC/ND URL, and invalid URL
    assert.equal(
      resolveCommonsLicense('CC BY 3.0', 'https://creativecommons.org/licenses/by-sa/4.0/'),
      null
    );
    assert.equal(
      resolveCommonsLicense('CC BY 3.0', 'https://creativecommons.org/licenses/by/4.0/'),
      null
    );
    assert.equal(
      resolveCommonsLicense('CC BY 3.0', 'https://creativecommons.org/licenses/by-nc/3.0/'),
      null
    );
    assert.equal(
      resolveCommonsLicense('CC BY 3.0', 'https://example.invalid/custom-license'),
      null
    );
    assert.equal(
      resolveCommonsLicense('CC BY 4.0', 'https://creativecommons.org/licenses/by/4.0/', {
        licenseCode: 'cc-by-sa-4.0',
      }),
      null
    );
    assert.equal(
      resolveCommonsLicense('CC BY 4.0', 'https://creativecommons.org/licenses/by/4.0/', {
        usageTerms: 'Non-Commercial only',
      }),
      null
    );
    assert.deepEqual(
      resolveCommonsLicense('CC BY 3.0', 'https://creativecommons.org/licenses/by/3.0/deed.en'),
      ['cc-by', 'https://creativecommons.org/licenses/by/3.0/deed.en']
    );
    // Normalizes trailing slashes omitted by live Wikimedia Commons extmetadata URLs
    assert.deepEqual(
      resolveCommonsLicense('CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0'),
      ['cc-by-sa', 'https://creativecommons.org/licenses/by-sa/4.0/']
    );
    assert.deepEqual(
      resolveCommonsLicense('CC BY 4.0', 'http://creativecommons.org/licenses/by/4.0'),
      ['cc-by', 'https://creativecommons.org/licenses/by/4.0/']
    );
    assert.equal(resolveCommonsLicense('CC BY-NC-SA 4.0'), null);
    assert.equal(resolveCommonsLicense('CC BY-ND 4.0'), null);

    await withTempWorkspaceAsync(async (dir) => {
      const registryPath = writeMinimalRegistry(dir);
      writeCreditsCsv(dir, []);
      const validPng = makeValidPng(2000, 1200);
      const validJpeg = makeValidJpeg(1800, 1100);
      const smallPng = makeValidPng(900, 600);
      const truncatedJpeg = validJpeg.subarray(0, validJpeg.length - 3);

      const mockDest: Destination = {
        id: 'spiti-valley',
        status: 'draft',
        tier: 'standard',
        title: 'Spiti Valley',
        state: 'himachal-pradesh',
      };

      const apiPayload = {
        query: {
          pages: {
            1: {
              title: 'File:Svg_ignored.svg',
              pageid: 1,
              imageinfo: [
                {
                  mime: 'image/svg+xml',
                  width: 2400,
                  url: 'https://mock.invalid/1.svg',
                  extmetadata: {
                    LicenseShortName: { value: 'CC BY 4.0' },
                    ImageDescription: { value: 'SVG graphic' },
                  },
                },
              ],
            },
            2: {
              title: 'File:Html_disguised.jpg',
              pageid: 2,
              imageinfo: [
                {
                  mime: 'image/jpeg',
                  width: 2400,
                  url: 'https://mock.invalid/2.jpg',
                  extmetadata: {
                    LicenseShortName: { value: 'CC BY 4.0' },
                    ImageDescription: { value: 'Fake JPEG' },
                  },
                },
              ],
            },
            3: {
              title: 'File:Lying_width.png',
              pageid: 3,
              imageinfo: [
                {
                  mime: 'image/png',
                  width: 2400,
                  url: 'https://mock.invalid/3.png',
                  extmetadata: {
                    LicenseShortName: { value: 'CC BY 4.0' },
                    ImageDescription: { value: 'Actually small PNG' },
                  },
                },
              ],
            },
            4: {
              title: 'File:Truncated_download.jpg',
              pageid: 4,
              imageinfo: [
                {
                  mime: 'image/jpeg',
                  width: 2400,
                  url: 'https://mock.invalid/4.jpg',
                  extmetadata: {
                    LicenseShortName: { value: 'CC BY 4.0' },
                    ImageDescription: { value: 'Truncated JPEG' },
                  },
                },
              ],
            },
            5: {
              title: 'File:Contradictory_license.jpg',
              pageid: 45,
              imageinfo: [
                {
                  mime: 'image/jpeg',
                  width: 2400,
                  url: 'https://mock.invalid/45.jpg',
                  extmetadata: {
                    LicenseShortName: { value: 'CC BY 3.0' },
                    LicenseUrl: { value: 'https://creativecommons.org/licenses/by-sa/4.0/' },
                    ImageDescription: { value: 'Contradictory metadata' },
                  },
                },
              ],
            },
            6: {
              title: 'File:Key_Monastery_Spiti.png',
              pageid: 505,
              imageinfo: [
                {
                  mime: 'image/png',
                  width: 2000,
                  url: 'https://mock.invalid/5.png',
                  extmetadata: {
                    LicenseShortName: { value: 'CC BY-SA 3.0' },
                    LicenseUrl: { value: 'http://creativecommons.org/licenses/by-sa/3.0/' },
                    Artist: { value: 'Photographer One' },
                    ImageDescription: { value: 'Key Monastery above Spiti River' },
                  },
                },
              ],
            },
          },
        },
      };

      const mockFetch = (async (input: string | URL) => {
        const url = String(input);
        if (url.includes('commons.wikimedia.org/w/api.php')) {
          return new Response(JSON.stringify(apiPayload), { status: 200 });
        }
        if (url === 'https://mock.invalid/2.jpg') {
          return new Response('<html>not an image</html>', { status: 200 });
        }
        if (url === 'https://mock.invalid/3.png') {
          return new Response(new Uint8Array(smallPng), { status: 200 });
        }
        if (url === 'https://mock.invalid/4.jpg') {
          return new Response(new Uint8Array(truncatedJpeg), { status: 200 });
        }
        if (url === 'https://mock.invalid/5.png') {
          return new Response(new Uint8Array(validPng), {
            status: 200,
            headers: { 'content-length': String(validPng.length) },
          });
        }
        return new Response('Not Found', { status: 404 });
      }) as typeof fetch;

      // Dry run writes nothing
      const dryFetch = await fetchCommonsImages({
        rootDir: dir,
        contactEmail: 'test@example.invalid',
        requestsOverride: [{ destinationId: 'spiti-valley', query: 'Spiti', count: 1 }],
        getDestinationFn: () => mockDest,
        fetchFn: mockFetch,
        skipRateLimitDelay: true,
        dryRun: true,
      });
      assert.equal(dryFetch.fetched.length, 1);
      assert.equal(dryFetch.rejected.length, 5);
      assert.equal(readImageRegistry(dir).localFiles.length, 0);

      const exactQuery = 'File:Spiti field plate.png';
      let exactRequests = 0;
      const exactOptions = {
        rootDir: dir,
        contactEmail: 'test@example.invalid',
        requestsOverride: [{ destinationId: 'spiti-valley', query: exactQuery, count: 1 }],
        getDestinationFn: () => mockDest,
        fetchFn: (async (input: string | URL) => {
          const params = new URL(input).searchParams;
          assert.equal(params.get('titles'), exactQuery);
          assert.equal(params.has('generator'), false);
          exactRequests += 1;
          return new Response(JSON.stringify({ error: { code: 'cirrussearch-too-busy-error' } }));
        }) as typeof fetch,
        skipRateLimitDelay: true,
        dryRun: true,
      };
      const failedExact = await fetchCommonsImages(exactOptions);
      assert.equal(failedExact.rejected[0]?.rule, 'Commons API error: cirrussearch-too-busy-error');
      await fetchCommonsImages(exactOptions);
      assert.equal(exactRequests, 2, 'An HTTP 200 API error must not be cached');

      const regionalFetch = await fetchCommonsImages({
        ...exactOptions,
        requestsOverride: [{ regionSlug: 'kerala', query: 'File:Kerala field plate.png', count: 1 }],
        fetchFn: mockFetch,
      });
      assert.equal(regionalFetch.fetched.length, 1);
      assert.match(regionalFetch.fetched[0], /^kerala-/);

      // Clear cache before real run and test real fetch commit
      fs.rmSync(path.join(dir, '.cache'), { recursive: true, force: true });
      const realFetch = await fetchCommonsImages({
        rootDir: dir,
        contactEmail: 'test@example.invalid',
        requestsOverride: [{ destinationId: 'spiti-valley', query: 'Spiti', count: 1 }],
        getDestinationFn: () => mockDest,
        fetchFn: mockFetch,
        skipRateLimitDelay: true,
      });
      assert.equal(realFetch.fetched.length, 1);
      assert.equal(realFetch.rejected.length, 5);
      assert.ok(realFetch.rejected.some((r) => r.title === 'File:Contradictory_license.jpg' && r.rule === 'licence'));
      assert.ok(realFetch.rejected.some((r) => /unsupported binary image signature/i.test(r.rule)));
      assert.ok(realFetch.rejected.some((r) => /below minimum required 1600px/i.test(r.rule)));
      assert.ok(realFetch.rejected.some((r) => /missing trailing EOI marker/i.test(r.rule)));

      const expectedFile = path.join(
        dir,
        'public',
        'destination',
        'himachal-pradesh',
        'spiti-valley-key-monastery-spiti-505.png'
      );
      assert.ok(fs.existsSync(expectedFile));
      const regAfterFetch = readImageRegistry(dir);
      const fetchedId = 'himachal-pradesh-spiti-valley-key-monastery-spiti-505';
      assert.equal(regAfterFetch.overrides.get(fetchedId)?.destinationId, 'spiti-valley');
      assert.equal(
        regAfterFetch.overrides.get(fetchedId)?.licenseUrl,
        'https://creativecommons.org/licenses/by-sa/3.0/'
      );
      const csvAfterFetch = parseCsvTable(fs.readFileSync(path.join(dir, 'image-credits.csv'), 'utf8'), {
        uniqueKeyColumn: 'id',
      });
      assert.equal(csvAfterFetch.rows.find((r) => r.id === fetchedId)?.destinationId, 'spiti-valley');

      // Search relevance ordering: higher numeric pageid with index: 1 beats lower pageid with index: 2
      const rankedResult = await fetchCommonsImages({
        rootDir: dir,
        contactEmail: 'qa@example.com',
        contactUrl: 'https://example.com',
        dryRun: true,
        skipRateLimitDelay: true,
        requestsOverride: [{ destinationId: 'hampi', query: 'Hampi Test Rank', count: 1 }],
        getDestinationFn: (id) =>
          id === 'hampi' ? ({ id: 'hampi', status: 'draft', tier: 'standard', title: 'Hampi', state: 'karnataka' } as Destination) : undefined,
        fetchFn: (async (input: string | URL) => {
          const url = String(input);
          if (url.includes('commons.wikimedia.org/w/api.php')) {
            return new Response(
              JSON.stringify({
                query: {
                  pages: {
                    100: {
                      pageid: 100,
                      index: 2,
                      title: 'File:Secondary_Hampi_View.png',
                      imageinfo: [
                        {
                          mime: 'image/png',
                          width: 2000,
                          url: 'https://mock.invalid/rank2.png',
                          extmetadata: {
                            LicenseShortName: { value: 'CC BY 4.0' },
                            LicenseUrl: { value: 'https://creativecommons.org/licenses/by/4.0' },
                            Artist: { value: 'Second Author' },
                            ImageDescription: { value: 'Lower-ranked search result' },
                          },
                        },
                      ],
                    },
                    200: {
                      pageid: 200,
                      index: 1,
                      title: 'File:Top_Hampi_View.png',
                      imageinfo: [
                        {
                          mime: 'image/png',
                          width: 2000,
                          url: 'https://mock.invalid/rank1.png',
                          extmetadata: {
                            LicenseShortName: { value: 'CC BY-SA 4.0' },
                            LicenseUrl: { value: 'https://creativecommons.org/licenses/by-sa/4.0' },
                            Artist: { value: 'First Author' },
                            ImageDescription: { value: 'Top-ranked search result' },
                          },
                        },
                      ],
                    },
                  },
                },
              }),
              { status: 200, headers: { 'content-encoding': 'gzip', 'content-length': '120' } }
            );
          }
          return new Response(new Uint8Array(validPng), {
            status: 200,
            headers: { 'content-length': String(validPng.length) },
          });
        }) as typeof fetch,
      });
      assert.equal(rankedResult.fetched.length, 1);
      assert.ok(rankedResult.fetched[0].includes('karnataka-hampi-top-hampi-view-200'));

      // Rollback consistency: interrupted download mid-run (--max-requests abort after 1st item fetched)
      const baselineRegistry = fs.readFileSync(registryPath, 'utf8');
      const baselineCsv = fs.readFileSync(path.join(dir, 'image-credits.csv'), 'utf8');
      const rollbackApi = {
        query: {
          pages: {
            6: {
              title: 'File:Second_Spiti_View.jpg',
              pageid: 606,
              imageinfo: [
                {
                  mime: 'image/jpeg',
                  width: 1800,
                  url: 'https://mock.invalid/6.jpg',
                  extmetadata: {
                    LicenseShortName: { value: 'CC BY 4.0' },
                    Artist: { value: 'Photographer Two' },
                    ImageDescription: { value: 'Second view' },
                  },
                },
              ],
            },
          },
        },
      };

      const interruptedFetch = (async (input: string | URL) => {
        const url = String(input);
        if (url.includes('gsrsearch=SpitiOne')) {
          return new Response(JSON.stringify(rollbackApi), { status: 200 });
        }
        if (url === 'https://mock.invalid/6.jpg') {
          return new Response(new Uint8Array(validJpeg), { status: 200 });
        }
        return new Response('404', { status: 404 });
      }) as typeof fetch;

      await assert.rejects(
        () =>
          fetchCommonsImages({
            rootDir: dir,
            contactEmail: 'test@example.invalid',
            requestsOverride: [
              { destinationId: 'spiti-valley', query: 'SpitiOne', count: 1 },
              { destinationId: 'spiti-valley', query: 'SpitiTwo', count: 1 },
            ],
            getDestinationFn: () => mockDest,
            fetchFn: interruptedFetch,
            skipRateLimitDelay: true,
            maxRequests: 2,
          }),
        /Reached --max-requests limit/
      );
      assert.ok(
        !fs.existsSync(
          path.join(
            dir,
            'public',
            'destination',
            'himachal-pradesh',
            'spiti-valley-second-spiti-view-606.jpg'
          )
        )
      );
      assert.equal(fs.readFileSync(registryPath, 'utf8'), baselineRegistry);
      assert.equal(fs.readFileSync(path.join(dir, 'image-credits.csv'), 'utf8'), baselineCsv);

      // Rollback consistency: CSV commit failure AFTER registry write succeeded rolls back BOTH registry and files
      fs.rmSync(path.join(dir, '.cache'), { recursive: true, force: true });
      await assert.rejects(
        () =>
          fetchCommonsImages({
            rootDir: dir,
            contactEmail: 'test@example.invalid',
            requestsOverride: [{ destinationId: 'spiti-valley', query: 'SpitiOne', count: 1 }],
            getDestinationFn: () => mockDest,
            fetchFn: interruptedFetch,
            skipRateLimitDelay: true,
            writeCsvFn: () => {
              throw new Error('simulated CSV write failure');
            },
          }),
        /simulated CSV write failure/
      );
      assert.ok(
        !fs.existsSync(
          path.join(
            dir,
            'public',
            'destination',
            'himachal-pradesh',
            'spiti-valley-second-spiti-view-606.jpg'
          )
        )
      );
      assert.equal(fs.readFileSync(registryPath, 'utf8'), baselineRegistry);
      assert.equal(fs.readFileSync(path.join(dir, 'image-credits.csv'), 'utf8'), baselineCsv);
    });
  }

  // 6. Audit Gate Tests: Same-state mismatch, AI provenance/anti-bypass, license consistency, ledger, AST refs
  withTempWorkspace((dir) => {
    const destRoot = path.join(dir, 'public', 'destination');
    fs.mkdirSync(path.join(destRoot, 'rajasthan'), { recursive: true });
    fs.mkdirSync(path.join(destRoot, 'goa'), { recursive: true });
    fs.mkdirSync(path.join(dir, 'components', 'editorial'), { recursive: true });

    fs.writeFileSync(path.join(destRoot, 'rajasthan', 'jaipur-hawa-mahal.jpg'), makeValidJpeg(1600, 900));
    fs.writeFileSync(path.join(destRoot, 'rajasthan', 'udaipur-lake.jpg'), makeValidJpeg(1600, 900));
    fs.writeFileSync(path.join(destRoot, 'goa', 'ai-sketch.png'), makeValidPng(1600, 900));
    fs.writeFileSync(path.join(destRoot, 'goa', 'own-chapora.jpg'), makeValidJpeg(1600, 900));
    fs.writeFileSync(
      path.join(dir, 'components', 'editorial', 'MapSketch.tsx'),
      `import { getImage } from '../../data/images'; export function S() { return getImage('goa-ai-sketch'); }`,
      'utf8'
    );

    const statesFixture: StateRecord[] = [
      {
        slug: 'rajasthan',
        name: 'Rajasthan',
        kind: 'state',
        tier: 'standard',
        destinations: ['jaipur', 'udaipur'],
      },
      { slug: 'goa', name: 'Goa', kind: 'state', tier: 'standard', destinations: ['old-goa'] },
    ];

    const baseFact = {
      roads: {
        value: { summary: 'NH 48' },
        sources: [{ label: 'Rajasthan Tourism', url: 'https://www.tourism.rajasthan.gov.in/' as const }],
        lastVerified: '2026-12-01',
      },
    };

    const destJaipur: Destination = {
      id: 'jaipur',
      status: 'published',
      tier: 'standard',
      title: 'Jaipur',
      state: 'rajasthan',
      images: ['rajasthan-jaipur-hawa-mahal'],
      whyVisit: ['Pink sandstone facades.'],
      facts: baseFact,
    };

    const destUdaipur: Destination = {
      id: 'udaipur',
      status: 'published',
      tier: 'standard',
      title: 'Udaipur',
      state: 'rajasthan',
      images: ['rajasthan-udaipur-lake'],
      whyVisit: ['Lake Pichola ghats.'],
      facts: baseFact,
    };

    const destGoa: Destination = {
      id: 'old-goa',
      status: 'published',
      tier: 'standard',
      title: 'Old Goa',
      state: 'goa',
      images: ['goa-own-chapora'],
      whyVisit: ['Laterite churches.'],
      facts: baseFact,
    };

    const validImages: Record<string, ImageRecord> = {
      'rajasthan-jaipur-hawa-mahal': {
        file: '/destination/rajasthan/jaipur-hawa-mahal.jpg',
        destinationId: 'jaipur',
        alt: 'Hawa Mahal in Jaipur',
        creator: 'Photographer A',
        license: 'cc-by',
        licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Hawa_Mahal.jpg',
        status: 'cleared',
      },
      'rajasthan-udaipur-lake': {
        file: '/destination/rajasthan/udaipur-lake.jpg',
        destinationId: 'udaipur',
        alt: 'Lake Pichola in Udaipur',
        creator: 'Photographer B',
        license: 'cc-by-sa',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Lake_Pichola.jpg',
        status: 'cleared',
      },
      'goa-ai-sketch': {
        file: '/destination/goa/ai-sketch.png',
        alt: 'Illustrative Goa map sketch',
        creator: 'DZONGA Studio',
        license: 'ai-generated',
        licenseUrl: '',
        sourceUrl: '',
        status: 'cleared',
        generator: 'imagen-3',
        prompt: 'Editorial watercolor map sketch of Old Goa',
        illustrative: true,
      },
      'goa-own-chapora': {
        file: '/destination/goa/own-chapora.jpg',
        destinationId: 'old-goa',
        alt: 'Chapora fort ruins',
        creator: 'Editorial',
        license: 'own',
        licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
        sourceUrl: '',
        status: 'cleared',
      },
    };

    const validCsvRows = [
      {
        id: 'rajasthan-jaipur-hawa-mahal',
        file: '/destination/rajasthan/jaipur-hawa-mahal.jpg',
        destinationId: 'jaipur',
        license: 'cc-by',
        creator: 'Photographer A',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Hawa_Mahal.jpg',
        licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
        alt: 'Hawa Mahal in Jaipur',
        verified: 'yes',
        notes: '',
      },
      {
        id: 'rajasthan-udaipur-lake',
        file: '/destination/rajasthan/udaipur-lake.jpg',
        destinationId: 'udaipur',
        license: 'cc-by-sa',
        creator: 'Photographer B',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Lake_Pichola.jpg',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        alt: 'Lake Pichola in Udaipur',
        verified: 'yes',
        notes: '',
      },
      {
        id: 'goa-ai-sketch',
        file: '/destination/goa/ai-sketch.png',
        destinationId: '',
        license: 'ai-generated',
        creator: 'DZONGA Studio',
        sourceUrl: '',
        licenseUrl: '',
        alt: 'Illustrative Goa map sketch',
        verified: 'yes',
        notes: 'generator=imagen-3; illustrative editorial graphic',
      },
      {
        id: 'goa-own-chapora',
        file: '/destination/goa/own-chapora.jpg',
        destinationId: 'old-goa',
        license: 'own',
        creator: 'Editorial',
        sourceUrl: '',
        licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
        alt: 'Chapora fort ruins',
        verified: 'yes',
        notes: 'Captured on-site by DZONGA editorial team on 2026-11-20',
      },
    ];
    writeCreditsCsv(dir, validCsvRows);

    const passAudit = runImageAudit({
      rootDir: dir,
      imagesOverride: validImages,
      localFilesOverride: [
        'rajasthan/jaipur-hawa-mahal.jpg',
        'rajasthan/udaipur-lake.jpg',
        'goa/ai-sketch.png',
        'goa/own-chapora.jpg',
      ],
      destinationsOverride: [destJaipur, destUdaipur, destGoa],
      statesOverride: statesFixture,
    });
    assert.deepEqual(passAudit.errors, []);

    // Same-state cross-destination mismatch fails BOTH audit:images and audit:publish
    const crossDestAudit = runImageAudit({
      rootDir: dir,
      imagesOverride: validImages,
      localFilesOverride: [
        'rajasthan/jaipur-hawa-mahal.jpg',
        'rajasthan/udaipur-lake.jpg',
        'goa/ai-sketch.png',
        'goa/own-chapora.jpg',
      ],
      destinationsOverride: [{ ...destJaipur, images: ['rajasthan-udaipur-lake'] }, destUdaipur, destGoa],
      statesOverride: statesFixture,
    });
    assert.ok(
      crossDestAudit.errors.some((e) => e.includes('belongs to destination "udaipur", not "jaipur"'))
    );
    const crossDestPublish = runPublishAudit({
      rootDir: dir,
      destinationsOverride: [{ ...destJaipur, images: ['rajasthan-udaipur-lake'] }],
      imagesOverride: validImages,
    });
    assert.ok(crossDestPublish.errors[0].includes('destinationId="jaipur"'));

    // AI-generated image CANNOT satisfy destination hero, gallery, state heroImage, or homepage featured showcase
    const aiDestinationAudit = runImageAudit({
      rootDir: dir,
      imagesOverride: validImages,
      localFilesOverride: [
        'rajasthan/jaipur-hawa-mahal.jpg',
        'rajasthan/udaipur-lake.jpg',
        'goa/ai-sketch.png',
        'goa/own-chapora.jpg',
      ],
      destinationsOverride: [
        destJaipur,
        destUdaipur,
        { ...destGoa, images: ['goa-ai-sketch'], gallery: ['goa-ai-sketch'] },
      ],
      statesOverride: [statesFixture[0], { ...statesFixture[1], heroImage: 'goa-ai-sketch' }],
    });
    assert.ok(
      aiDestinationAudit.errors.some((e) =>
        e.includes('AI-generated / illustrative image "goa-ai-sketch" cannot satisfy authentic destination photography (hero)')
      )
    );
    assert.ok(
      aiDestinationAudit.errors.some((e) =>
        e.includes('AI-generated / illustrative image "goa-ai-sketch" cannot satisfy authentic destination photography (gallery)')
      )
    );
    assert.ok(
      aiDestinationAudit.errors.some((e) =>
        e.includes('AI-generated / illustrative image "goa-ai-sketch" cannot be state heroImage')
      )
    );
    const aiPublishFail = runPublishAudit({
      rootDir: dir,
      destinationsOverride: [{ ...destGoa, images: ['goa-ai-sketch'] }],
      imagesOverride: validImages,
    });
    assert.ok(aiPublishFail.errors[0].includes('authentic non-AI photography'));

    // Ledger bypass removal: removing an entry from image-credits.csv fails audit:images
    writeCreditsCsv(dir, validCsvRows.slice(1));
    const missingLedgerAudit = runImageAudit({
      rootDir: dir,
      imagesOverride: validImages,
      localFilesOverride: [
        'rajasthan/jaipur-hawa-mahal.jpg',
        'rajasthan/udaipur-lake.jpg',
        'goa/ai-sketch.png',
        'goa/own-chapora.jpg',
      ],
      destinationsOverride: [destJaipur, destUdaipur, destGoa],
      statesOverride: statesFixture,
    });
    assert.ok(
      missingLedgerAudit.errors.some((e) =>
        e.includes('rajasthan-jaipur-hawa-mahal: missing verified entry in image-credits.csv')
      )
    );

    // Deleting image-credits.csv completely fails audit:images
    fs.unlinkSync(path.join(dir, 'image-credits.csv'));
    const noLedgerFileAudit = runImageAudit({
      rootDir: dir,
      imagesOverride: validImages,
      localFilesOverride: [
        'rajasthan/jaipur-hawa-mahal.jpg',
        'rajasthan/udaipur-lake.jpg',
        'goa/ai-sketch.png',
        'goa/own-chapora.jpg',
      ],
      destinationsOverride: [destJaipur, destUdaipur, destGoa],
      statesOverride: statesFixture,
    });
    assert.ok(noLedgerFileAudit.errors.some((e) => e.includes('Missing verification ledger')));

    // Restore valid CSV and test license URL/version mismatch, raw CDN sourceUrl, and AST homepage/hardcoded refs
    writeCreditsCsv(dir, validCsvRows);
    fs.mkdirSync(path.join(dir, 'app'), { recursive: true });
    fs.writeFileSync(
      path.join(dir, 'app', 'page.tsx'),
      `import { getImage } from '../data/images';
      const featuredDestinations = [{ slug: 'jaipur', state: 'rajasthan', imageId: 'rajasthan-udaipur-lake' as const }];
      export default function Page() { return [getImage('missing-home-hero'), featuredDestinations]; }`,
      'utf8'
    );
    fs.writeFileSync(
      path.join(dir, 'components', 'editorial', 'Hardcoded.tsx'),
      `export function Bad() { return <img src="/destination/rajasthan/jaipur-hawa-mahal.jpg" alt="x" />; }`,
      'utf8'
    );
    fs.writeFileSync(
      path.join(dir, 'app', 'custom.css'),
      `.bad { background-image: url('/destination/rajasthan/jaipur-hawa-mahal.jpg'); }`,
      'utf8'
    );

    const badLicenseAndAstAudit = runImageAudit({
      rootDir: dir,
      imagesOverride: {
        ...validImages,
        'rajasthan-jaipur-hawa-mahal': {
          ...validImages['rajasthan-jaipur-hawa-mahal'],
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl: 'https://upload.wikimedia.org/wikipedia/commons/a/ab/Hawa.jpg',
        },
      },
      localFilesOverride: [
        'rajasthan/jaipur-hawa-mahal.jpg',
        'rajasthan/udaipur-lake.jpg',
        'goa/ai-sketch.png',
        'goa/own-chapora.jpg',
      ],
      destinationsOverride: [destJaipur, destUdaipur, destGoa],
      statesOverride: statesFixture,
      checkCsv: false,
    });
    const badText = badLicenseAndAstAudit.errors.join('\n');
    assert.ok(badText.includes('cc-by requires a canonical Creative Commons BY licenseUrl'));
    assert.ok(badText.includes('sourceUrl must link to the source description page'));
    assert.ok(badText.includes('app/page.tsx: getImage("missing-home-hero") references unknown image ID'));
    assert.ok(badText.includes('app/page.tsx: imageId "rajasthan-udaipur-lake" destinationId "udaipur" does not match slug "jaipur"'));
    assert.ok(badText.includes('hardcoded <img src="/destination/rajasthan/jaipur-hawa-mahal.jpg"> bypasses image registry'));
    assert.ok(badText.includes('Hardcoded CSS /destination/ asset bypasses registry in app/custom.css'));
  });

  // 7. CLI argument parsing, --help, validation, --requests safety, and --only vs --destination behavior
  assert.equal(parseFetchCommonsCliArgs(['--help']).help, true);
  assert.equal(parseFetchCommonsCliArgs(['-h']).help, true);
  assert.ok(formatFetchCommonsHelp().includes('--requests <file>'));
  assert.throws(() => parseFetchCommonsCliArgs(['--unknown-flag']), /Unknown or unexpected argument/);
  assert.throws(() => parseFetchCommonsCliArgs(['--requests']), /Option --requests requires a value/);
  assert.throws(() => parseFetchCommonsCliArgs(['--max-requests', '0']), /Invalid --max-requests/);
  const parsedBatchArgs = parseFetchCommonsCliArgs([
    '--dry-run',
    '--requests',
    'data/custom-batch.json',
    '--destination',
    'ladakh',
    '--only',
    'ExactQuery.jpg',
    '--max-requests',
    '12',
  ]);
  assert.deepEqual(parsedBatchArgs, {
    help: false,
    dryRun: true,
    requestsPath: 'data/custom-batch.json',
    destination: 'ladakh',
    only: 'ExactQuery.jpg',
    maxRequests: 12,
  });

  await withTempWorkspaceAsync(async (dir) => {
    const registryPath = writeMinimalRegistry(dir, '', "'goa/seed.jpg'");
    fs.mkdirSync(path.join(dir, 'data'), { recursive: true });
    fs.writeFileSync(
      path.join(dir, 'data', 'batch.json'),
      JSON.stringify([
        { destinationId: 'ladakh', query: 'QueryA.png', count: 1 },
        { destinationId: 'alleppey', query: 'QueryB.png', count: 1 },
      ]),
      'utf8'
    );
    const validPng = makeValidPng(1600, 900);
    let requestedUrls: string[] = [];
    const customFetch = (async (input: string | URL) => {
      const url = String(input);
      requestedUrls.push(url);
      if (url.includes('commons.wikimedia.org/w/api.php')) {
        const parsedUrl = new URL(url);
        const q = parsedUrl.searchParams.get('gsrsearch') ?? 'item';
        const idNum = q.includes('QueryA') ? 701 : 702;
        return new Response(
          JSON.stringify({
            query: {
              pages: {
                [idNum]: {
                  pageid: idNum,
                  index: 1,
                  title: `File:${q}`,
                  imageinfo: [
                    {
                      mime: 'image/png',
                      width: 1800,
                      url: `https://mock.invalid/${idNum}.png`,
                      extmetadata: {
                        LicenseShortName: { value: 'CC BY 4.0' },
                        LicenseUrl: { value: 'https://creativecommons.org/licenses/by/4.0/' },
                        Artist: { value: 'Photographer Test' },
                        ImageDescription: { value: `Description for ${q}` },
                      },
                    },
                  ],
                },
              },
            },
          }),
          { status: 200 }
        );
      }
      return new Response(new Uint8Array(validPng), { status: 200 });
    }) as typeof fetch;

    const getTestDest = (id: string): Destination | undefined =>
      id === 'ladakh'
        ? { id: 'ladakh', status: 'published', tier: 'standard', title: 'Ladakh', state: 'ladakh' }
        : id === 'alleppey'
          ? { id: 'alleppey', status: 'published', tier: 'standard', title: 'Alleppey', state: 'kerala' }
          : undefined;

    await assert.rejects(
      () =>
        fetchCommonsImages({
          rootDir: dir,
          contactEmail: 'test@example.invalid',
          requestsPath: '../outside.json',
          getDestinationFn: getTestDest,
          fetchFn: customFetch,
          skipRateLimitDelay: true,
        }),
      /Request file must resolve inside repository root/
    );
    assert.equal(requestedUrls.length, 0);

    // --only matches exact query string (NOT destinationId)
    const onlyDestResult = await fetchCommonsImages({
      rootDir: dir,
      contactEmail: 'test@example.invalid',
      requestsPath: 'data/batch.json',
      only: 'ladakh',
      dryRun: true,
      getDestinationFn: getTestDest,
      fetchFn: customFetch,
      skipRateLimitDelay: true,
    });
    assert.equal(onlyDestResult.fetched.length, 0);
    assert.equal(onlyDestResult.requestsMade, 0);

    // --destination filters by destinationId inside custom request file
    const byDestResult = await fetchCommonsImages({
      rootDir: dir,
      contactEmail: 'test@example.invalid',
      requestsPath: 'data/batch.json',
      destination: 'alleppey',
      dryRun: true,
      getDestinationFn: getTestDest,
      fetchFn: customFetch,
      skipRateLimitDelay: true,
    });
    assert.equal(byDestResult.fetched.length, 1);
    assert.ok(byDestResult.fetched[0].includes('kerala-alleppey-queryb-702'));
    assert.equal(byDestResult.requestsMade, 2);
    assert.ok(fs.existsSync(registryPath));
  });

  assert.ok(baseRegistryTemplate.includes('export const images'));

  console.log(
    'Image pipeline tests passed: CSV, binary image validation, AST sync/rollback, mocked Commons fetch, destinationId, license/ledger enforcement, and audit coverage.'
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
