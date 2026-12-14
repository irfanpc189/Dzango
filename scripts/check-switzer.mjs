import { open } from 'node:fs/promises';

const fontPath = new URL('../app/fonts/switzer/Switzer-Variable.woff2', import.meta.url);

try {
  const file = await open(fontPath);
  try {
    const signature = Buffer.alloc(4);
    const { bytesRead } = await file.read(signature);
    if (bytesRead !== 4 || signature.toString('ascii') !== 'wOF2') {
      throw new Error('Expected a WOFF2 font file.');
    }
  } finally {
    await file.close();
  }
} catch (error) {
  console.error(`Switzer build prerequisite: ${error.message}`);
  console.error('Download the official variable WOFF2 from https://www.fontshare.com/fonts/switzer and provision app/fonts/switzer/Switzer-Variable.woff2 before building. See the adjacent FFL.txt.');
  process.exitCode = 1;
}
