import { createHash } from 'node:crypto';

export const switzerPath = new URL('../../app/fonts/switzer/Switzer-Variable.woff2', import.meta.url);
export const switzerSha256 = 'd1bf801ffb1a6096def70a7c532255722ad87d948b13a8a586e342f7091f8ee4';

export function verifySwitzer(font) {
  if (font.subarray(0, 4).toString('ascii') !== 'wOF2') {
    throw new Error('Expected a WOFF2 font file.');
  }
  const sha256 = createHash('sha256').update(font).digest('hex');
  if (font.length !== 43220 || sha256 !== switzerSha256) {
    throw new Error('Switzer does not match the approved WOFF2 size and SHA-256.');
  }
}
