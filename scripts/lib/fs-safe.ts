import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

export type Eol = '\r\n' | '\n';

/**
 * Detects the dominant line-ending style in text so file updates preserve CRLF vs LF.
 */
export function detectEol(text: string, fallback: Eol = '\n'): Eol {
  const crlfMatches = text.match(/\r\n/g);
  const allLfMatches = text.match(/\n/g);
  const crlfCount = crlfMatches ? crlfMatches.length : 0;
  const totalLfCount = allLfMatches ? allLfMatches.length : 0;
  const lfOnlyCount = totalLfCount - crlfCount;
  if (crlfCount === 0 && lfOnlyCount === 0) return fallback;
  return crlfCount > lfOnlyCount ? '\r\n' : '\n';
}

/**
 * Normalizes line endings in generated text to the target EOL sequence.
 */
export function normalizeEol(text: string, eol: Eol): string {
  const normalizedLf = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  return eol === '\r\n' ? normalizedLf.replace(/\n/g, '\r\n') : normalizedLf;
}

/**
 * Atomically writes a file via a staged temp file and restores original bytes if post-write verification fails.
 */
export function atomicWriteFileSync(
  targetPath: string,
  content: string | Buffer,
  options?: { verify?: (written: Buffer) => void }
): void {
  const resolvedTarget = path.resolve(targetPath);
  const dir = path.dirname(resolvedTarget);
  const base = path.basename(resolvedTarget);
  fs.mkdirSync(dir, { recursive: true });

  const payload = Buffer.isBuffer(content) ? content : Buffer.from(content, 'utf8');
  const tempPath = path.join(dir, `.${base}.tmp.${process.pid}.${crypto.randomBytes(6).toString('hex')}`);
  const hadOriginal = fs.existsSync(resolvedTarget);
  const originalBytes = hadOriginal ? fs.readFileSync(resolvedTarget) : null;

  let replaced = false;
  try {
    const fd = fs.openSync(tempPath, 'wx', 0o666);
    try {
      let offset = 0;
      while (offset < payload.length) {
        offset += fs.writeSync(fd, payload, offset, payload.length - offset);
      }
      fs.fsyncSync(fd);
    } finally {
      fs.closeSync(fd);
    }

    const written = fs.readFileSync(tempPath);
    if (Buffer.compare(written, payload) !== 0) {
      throw new Error(`Atomic write verification mismatch on staged temp file for ${resolvedTarget}`);
    }

    renameWithRetry(tempPath, resolvedTarget);
    replaced = true;

    const finalBytes = fs.readFileSync(resolvedTarget);
    if (Buffer.compare(finalBytes, payload) !== 0) {
      throw new Error(`Post-rename byte verification failed for ${resolvedTarget}`);
    }
    if (options?.verify) {
      options.verify(finalBytes);
    }
  } catch (error) {
    if (replaced) {
      rollbackFile(resolvedTarget, originalBytes);
    }
    throw error;
  } finally {
    if (fs.existsSync(tempPath)) {
      try {
        fs.unlinkSync(tempPath);
      } catch {
        // Best-effort cleanup of temp file
      }
    }
  }
}

function renameWithRetry(fromPath: string, toPath: string): void {
  const maxAttempts = 3;
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      fs.renameSync(fromPath, toPath);
      return;
    } catch (error) {
      const code = (error as NodeJS.ErrnoException).code;
      if ((code === 'EPERM' || code === 'EBUSY') && attempt < maxAttempts) {
        continue;
      }
      throw error;
    }
  }
}

function rollbackFile(targetPath: string, originalBytes: Buffer | null): void {
  try {
    if (originalBytes === null) {
      if (fs.existsSync(targetPath)) fs.unlinkSync(targetPath);
      return;
    }
    const dir = path.dirname(targetPath);
    const base = path.basename(targetPath);
    const rollbackTemp = path.join(dir, `.${base}.rollback.${process.pid}.${crypto.randomBytes(4).toString('hex')}`);
    fs.writeFileSync(rollbackTemp, originalBytes);
    renameWithRetry(rollbackTemp, targetPath);
  } catch (rollbackError) {
    console.error(`Rollback failed for ${targetPath}:`, rollbackError);
  }
}
