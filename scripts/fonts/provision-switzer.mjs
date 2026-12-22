import { link, mkdtemp, readFile, unlink, rmdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { switzerPath, verifySwitzer } from './switzer-integrity.mjs';

try {
  const [source, ...extra] = process.argv.slice(2);
  if (!source || extra.length) {
    throw new Error('Usage: npm run font:provision -- <authorized Switzer-Variable.woff2>');
  }

  let font;
  try {
    font = await readFile(source);
  } catch {
    throw new Error('Could not read the supplied font. Select the official extracted WOFF2 file.');
  }
  verifySwitzer(font);

  // Verify before publishing the file, and never overwrite a developer's local copy.
  const temp = await mkdtemp(new URL('./.provision-', switzerPath));
  const candidate = join(temp, 'font');
  try {
    await writeFile(candidate, font, { flag: 'wx', mode: 0o600 });
    try {
      await link(candidate, switzerPath);
    } catch (error) {
      if (error.code !== 'EEXIST') throw error;
      verifySwitzer(await readFile(switzerPath));
    }
  } finally {
    await unlink(candidate).catch(error => { if (error.code !== 'ENOENT') throw error; });
    await rmdir(temp);
  }
  console.log('Approved Switzer WOFF2 provisioned and verified.');
} catch (error) {
  // Filesystem errors may include a licensee-specific absolute path.
  console.error(`Switzer provisioning failed: ${error.code ?? error.message}`);
  process.exitCode = 1;
}
