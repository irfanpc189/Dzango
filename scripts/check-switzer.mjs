import { readFile } from 'node:fs/promises';
import { switzerPath, verifySwitzer } from './switzer-integrity.mjs';

try {
  verifySwitzer(await readFile(switzerPath));
} catch (error) {
  console.error(`Switzer build prerequisite: ${error.message}`);
  console.error('Download the official variable WOFF2 from https://www.fontshare.com/fonts/switzer and provision app/fonts/switzer/Switzer-Variable.woff2 before building. See the adjacent FFL.txt.');
  process.exitCode = 1;
}
