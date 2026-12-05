import path from 'node:path';

export type ValidatedImageFormat = 'jpeg' | 'png' | 'webp' | 'avif';

export type ImageValidationResult = {
  format: ValidatedImageFormat;
  width: number;
  height: number;
  byteLength: number;
};

export type ValidateImageOptions = {
  allowedFormats?: ValidatedImageFormat[];
  expectedExtension?: string;
  minWidth?: number;
  minHeight?: number;
  expectedByteLength?: number;
};

const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const EXTENSION_FORMAT_MAP: Record<string, ValidatedImageFormat> = {
  '.jpg': 'jpeg',
  '.jpeg': 'jpeg',
  '.png': 'png',
  '.webp': 'webp',
  '.avif': 'avif',
};

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) {
      c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buf: Buffer): number {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i += 1) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

export function formatToExtension(format: ValidatedImageFormat): string {
  if (format === 'jpeg') return '.jpg';
  return `.${format}`;
}

export function detectImageFormat(buffer: Buffer): ValidatedImageFormat | null {
  if (buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return 'jpeg';
  }
  if (buffer.length >= 8 && buffer.subarray(0, 8).equals(PNG_MAGIC)) {
    return 'png';
  }
  if (
    buffer.length >= 12 &&
    buffer.toString('ascii', 0, 4) === 'RIFF' &&
    buffer.toString('ascii', 8, 12) === 'WEBP'
  ) {
    return 'webp';
  }
  if (buffer.length >= 16 && buffer.toString('ascii', 4, 8) === 'ftyp') {
    const majorBrand = buffer.toString('ascii', 8, 12);
    if (majorBrand === 'avif' || majorBrand === 'avis') {
      return 'avif';
    }
    const ftypSize = buffer.readUInt32BE(0);
    if (ftypSize >= 16 && ftypSize <= buffer.length) {
      for (let off = 16; off + 4 <= ftypSize; off += 4) {
        const brand = buffer.toString('ascii', off, off + 4);
        if (brand === 'avif' || brand === 'avis') {
          return 'avif';
        }
      }
    }
  }
  return null;
}

function parseAndValidateJpeg(buffer: Buffer): { width: number; height: number } {
  if (buffer.length < 20) {
    throw new Error('Incomplete JPEG image: buffer too small');
  }

  let offset = 2;
  let width = 0;
  let height = 0;
  let sawSos = false;

  while (offset < buffer.length) {
    if (buffer[offset] !== 0xff) {
      throw new Error(`Corrupt or incomplete JPEG stream at byte ${offset}`);
    }
    while (offset < buffer.length && buffer[offset] === 0xff) {
      offset += 1;
    }
    if (offset >= buffer.length) {
      throw new Error('Incomplete JPEG marker at end of buffer');
    }

    const marker = buffer[offset];
    offset += 1;

    if (marker === 0x00 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      continue;
    }
    if (marker === 0xd9) {
      if (!sawSos || width <= 0 || height <= 0) {
        throw new Error('Incomplete JPEG: EOI reached before image frame/scan data');
      }
      return { width, height };
    }

    if (offset + 2 > buffer.length) {
      throw new Error('Incomplete JPEG segment header');
    }
    const segmentLength = buffer.readUInt16BE(offset);
    if (segmentLength < 2 || offset + segmentLength > buffer.length) {
      throw new Error('Incomplete JPEG segment payload (truncated download)');
    }

    const isSof =
      (marker >= 0xc0 && marker <= 0xc3) ||
      (marker >= 0xc5 && marker <= 0xc7) ||
      (marker >= 0xc9 && marker <= 0xcb) ||
      (marker >= 0xcd && marker <= 0xcf);
    if (isSof) {
      if (segmentLength < 7) {
        throw new Error('Corrupt JPEG SOF segment');
      }
      height = buffer.readUInt16BE(offset + 3);
      width = buffer.readUInt16BE(offset + 5);
    }

    offset += segmentLength;

    if (marker === 0xda) {
      sawSos = true;
      break;
    }
  }

  if (!sawSos || width <= 0 || height <= 0) {
    throw new Error('Incomplete JPEG: missing SOF dimensions or SOS scan data');
  }

  // Verify the entropy-coded scan terminates with EOI (0xFF 0xD9), allowing at most trailing 0x00 padding.
  let tailEnd = buffer.length;
  while (tailEnd > offset && buffer[tailEnd - 1] === 0x00) {
    tailEnd -= 1;
  }
  if (tailEnd < offset + 2 || buffer[tailEnd - 2] !== 0xff || buffer[tailEnd - 1] !== 0xd9) {
    throw new Error('Incomplete JPEG download: missing trailing EOI marker (0xFF 0xD9)');
  }

  return { width, height };
}

function parseAndValidatePng(buffer: Buffer): { width: number; height: number } {
  if (buffer.length < 33) {
    throw new Error('Incomplete PNG image: buffer too small');
  }

  let offset = 8;
  let width = 0;
  let height = 0;
  let sawIhdr = false;
  let sawIdat = false;
  let sawIend = false;

  while (offset + 12 <= buffer.length) {
    const length = buffer.readUInt32BE(offset);
    const type = buffer.toString('ascii', offset + 4, offset + 8);
    const dataStart = offset + 8;
    const dataEnd = dataStart + length;
    const crcOffset = dataEnd;

    if (dataEnd + 4 > buffer.length) {
      throw new Error(`Incomplete PNG chunk "${type}" (truncated download)`);
    }

    const expectedCrc = buffer.readUInt32BE(crcOffset);
    const actualCrc = crc32(buffer.subarray(offset + 4, dataEnd));
    if (actualCrc !== expectedCrc) {
      throw new Error(`Corrupt PNG chunk "${type}" CRC mismatch`);
    }

    if (!sawIhdr) {
      if (type !== 'IHDR' || length < 13) {
        throw new Error('Invalid PNG: first chunk must be IHDR');
      }
      width = buffer.readUInt32BE(dataStart);
      height = buffer.readUInt32BE(dataStart + 4);
      sawIhdr = true;
    } else if (type === 'IDAT') {
      sawIdat = true;
    } else if (type === 'IEND') {
      if (length !== 0) {
        throw new Error('Corrupt PNG IEND chunk');
      }
      sawIend = true;
      offset = crcOffset + 4;
      break;
    }

    offset = crcOffset + 4;
  }

  if (!sawIhdr || !sawIdat || !sawIend || width <= 0 || height <= 0) {
    throw new Error('Incomplete PNG image: missing IHDR, IDAT, or IEND chunk');
  }

  return { width, height };
}

function parseAndValidateWebp(buffer: Buffer): { width: number; height: number } {
  if (buffer.length < 20) {
    throw new Error('Incomplete WebP image: buffer too small');
  }

  const riffSize = buffer.readUInt32LE(4);
  if (riffSize < 12 || 8 + riffSize > buffer.length) {
    throw new Error(
      `Incomplete WebP download: RIFF declares ${8 + riffSize} bytes, received ${buffer.length}`
    );
  }

  const end = 8 + riffSize;
  let offset = 12;
  let width = 0;
  let height = 0;

  while (offset + 8 <= end) {
    const fourCc = buffer.toString('ascii', offset, offset + 4);
    const chunkSize = buffer.readUInt32LE(offset + 4);
    const dataStart = offset + 8;
    if (dataStart + chunkSize > end) {
      throw new Error(`Incomplete WebP chunk "${fourCc}" (truncated download)`);
    }

    if (fourCc === 'VP8X' && chunkSize >= 10) {
      width =
        1 +
        (buffer[dataStart + 4] | (buffer[dataStart + 5] << 8) | (buffer[dataStart + 6] << 16));
      height =
        1 +
        (buffer[dataStart + 7] | (buffer[dataStart + 8] << 8) | (buffer[dataStart + 9] << 16));
    } else if (fourCc === 'VP8 ' && chunkSize >= 10 && width === 0) {
      if (
        buffer[dataStart + 3] === 0x9d &&
        buffer[dataStart + 4] === 0x01 &&
        buffer[dataStart + 5] === 0x2a
      ) {
        width = buffer.readUInt16LE(dataStart + 6) & 0x3fff;
        height = buffer.readUInt16LE(dataStart + 8) & 0x3fff;
      }
    } else if (fourCc === 'VP8L' && chunkSize >= 5 && width === 0) {
      if (buffer[dataStart] === 0x2f) {
        const packed = buffer.readUInt32LE(dataStart + 1);
        width = (packed & 0x3fff) + 1;
        height = ((packed >> 14) & 0x3fff) + 1;
      }
    }

    offset = dataStart + chunkSize + (chunkSize % 2);
  }

  if (width <= 0 || height <= 0) {
    throw new Error('Corrupt or incomplete WebP: unable to read image dimensions');
  }
  return { width, height };
}

function parseAndValidateAvif(buffer: Buffer): { width: number; height: number } {
  let offset = 0;
  let sawFtyp = false;
  let sawMdat = false;

  while (offset + 8 <= buffer.length) {
    const size = buffer.readUInt32BE(offset);
    const type = buffer.toString('ascii', offset + 4, offset + 8);
    const actualSize = size === 0 ? buffer.length - offset : size;
    if (actualSize < 8 || offset + actualSize > buffer.length) {
      throw new Error(`Incomplete AVIF box "${type}" (truncated download)`);
    }
    if (type === 'ftyp') sawFtyp = true;
    if (type === 'mdat') sawMdat = true;
    offset += actualSize;
  }

  if (!sawFtyp || !sawMdat || offset !== buffer.length) {
    throw new Error('Incomplete AVIF file: missing ftyp/mdat or trailing truncated box');
  }

  const ispeIdx = buffer.indexOf(Buffer.from('ispe', 'ascii'));
  if (ispeIdx >= 4 && ispeIdx + 16 <= buffer.length) {
    const width = buffer.readUInt32BE(ispeIdx + 8);
    const height = buffer.readUInt32BE(ispeIdx + 12);
    if (width > 0 && height > 0) {
      return { width, height };
    }
  }

  throw new Error('Corrupt AVIF file: missing valid ispe dimensions');
}

/**
 * Validates actual image binary signature, structural completeness, format/extension match,
 * byte length, and minimum pixel dimensions.
 */
export function validateImageBuffer(
  buffer: Buffer,
  options?: ValidateImageOptions
): ImageValidationResult {
  if (!Buffer.isBuffer(buffer) || buffer.length === 0) {
    throw new Error('Empty image buffer');
  }

  if (
    options?.expectedByteLength !== undefined &&
    options.expectedByteLength > 0 &&
    buffer.length !== options.expectedByteLength
  ) {
    throw new Error(
      `Incomplete image download: expected ${options.expectedByteLength} bytes, received ${buffer.length}`
    );
  }

  const format = detectImageFormat(buffer);
  if (!format) {
    throw new Error('Unrecognized or unsupported binary image signature');
  }

  if (options?.allowedFormats && !options.allowedFormats.includes(format)) {
    throw new Error(`Unsupported image format "${format}"`);
  }

  if (options?.expectedExtension) {
    const ext = path.extname(options.expectedExtension).toLowerCase() || options.expectedExtension.toLowerCase();
    const expectedFormat = EXTENSION_FORMAT_MAP[ext];
    if (!expectedFormat || expectedFormat !== format) {
      throw new Error(
        `Image signature "${format}" does not match file extension "${options.expectedExtension}"`
      );
    }
  }

  let dimensions: { width: number; height: number };
  if (format === 'jpeg') {
    dimensions = parseAndValidateJpeg(buffer);
  } else if (format === 'png') {
    dimensions = parseAndValidatePng(buffer);
  } else if (format === 'webp') {
    dimensions = parseAndValidateWebp(buffer);
  } else {
    dimensions = parseAndValidateAvif(buffer);
  }

  if (dimensions.width <= 0 || dimensions.height <= 0) {
    throw new Error(`Invalid decoded image dimensions: ${dimensions.width}x${dimensions.height}`);
  }
  if (options?.minWidth !== undefined && dimensions.width < options.minWidth) {
    throw new Error(
      `Image width ${dimensions.width}px is below minimum required ${options.minWidth}px`
    );
  }
  if (options?.minHeight !== undefined && dimensions.height < options.minHeight) {
    throw new Error(
      `Image height ${dimensions.height}px is below minimum required ${options.minHeight}px`
    );
  }

  return {
    format,
    width: dimensions.width,
    height: dimensions.height,
    byteLength: buffer.length,
  };
}
