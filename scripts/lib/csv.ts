import { detectEol, type Eol } from './fs-safe';

export interface ParseCsvOptions {
  stripBom?: boolean;
  stripNullBytes?: boolean;
}

export interface ParseCsvTableOptions extends ParseCsvOptions {
  requiredColumns?: string[];
  uniqueKeyColumn?: string;
  rejectEmptyKey?: boolean;
  allowEmpty?: boolean;
}

export interface CsvTable {
  headers: string[];
  rows: Record<string, string>[];
  eol: Eol;
}

export interface SerializeCsvOptions {
  eol?: Eol;
  trailingNewline?: boolean;
  quoteAll?: boolean;
}

/**
 * Parses RFC-4180 CSV text while handling UTF-8 BOM, CRLF/LF, multiline quoted fields,
 * escaped quotes, and missing final newlines, while rejecting malformed quoting.
 */
export function parseCsv(rawText: string, options?: ParseCsvOptions): string[][] {
  let text = rawText;
  if (options?.stripBom !== false && text.startsWith('\uFEFF')) {
    text = text.slice(1);
  }
  if (options?.stripNullBytes !== false && text.indexOf('\0') !== -1) {
    text = text.replace(/\0/g, '');
  }
  if (!text) return [];

  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;
  let cellStarted = false;
  let justClosedQuote = false;
  let rowHadQuotes = false;
  let line = 1;
  let quoteStartLine = 1;

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];

    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          cell += '"';
          i += 1;
        } else {
          inQuotes = false;
          justClosedQuote = true;
        }
      } else {
        if (ch === '\n') {
          line += 1;
        } else if (ch === '\r' && text[i + 1] !== '\n') {
          line += 1;
        }
        cell += ch;
      }
      continue;
    }

    if (justClosedQuote) {
      if (ch === ',') {
        row.push(cell);
        cell = '';
        cellStarted = false;
        justClosedQuote = false;
      } else if (ch === '\r' || ch === '\n') {
        if (ch === '\r' && text[i + 1] === '\n') {
          i += 1;
        }
        line += 1;
        row.push(cell);
        rows.push(row);
        row = [];
        cell = '';
        cellStarted = false;
        justClosedQuote = false;
        rowHadQuotes = false;
      } else {
        throw new Error(
          `Malformed CSV: unexpected character ${JSON.stringify(ch)} after closing quote at line ${line}`
        );
      }
      continue;
    }

    if (ch === '"') {
      if (!cellStarted) {
        inQuotes = true;
        cellStarted = true;
        rowHadQuotes = true;
        quoteStartLine = line;
      } else {
        throw new Error(`Malformed CSV: unexpected quote in unquoted field at line ${line}`);
      }
    } else if (ch === ',') {
      row.push(cell);
      cell = '';
      cellStarted = false;
    } else if (ch === '\r' || ch === '\n') {
      if (ch === '\r' && text[i + 1] === '\n') {
        i += 1;
      }
      line += 1;
      if (row.length > 0 || cellStarted || rowHadQuotes) {
        row.push(cell);
        rows.push(row);
      }
      row = [];
      cell = '';
      cellStarted = false;
      rowHadQuotes = false;
    } else {
      cell += ch;
      cellStarted = true;
    }
  }

  if (inQuotes) {
    throw new Error(`Malformed CSV: unterminated quoted field starting at line ${quoteStartLine}`);
  }

  if (row.length > 0 || cellStarted || rowHadQuotes) {
    row.push(cell);
    rows.push(row);
  }

  return rows;
}

/**
 * Parses CSV text into keyed records, validating header uniqueness, uniform column count,
 * required columns, and optional duplicate-ID rejection.
 */
export function parseCsvTable(rawText: string, options?: ParseCsvTableOptions): CsvTable {
  const cleaned =
    (options?.stripBom !== false && rawText.startsWith('\uFEFF') ? rawText.slice(1) : rawText).replace(/\0/g, '');
  const eol = detectEol(cleaned);
  const matrix = parseCsv(rawText, options);

  if (matrix.length === 0) {
    if (options?.allowEmpty) {
      return { headers: [], rows: [], eol };
    }
    throw new Error('Malformed CSV: missing header row');
  }

  const headers = matrix[0];
  if (headers.length === 0) {
    throw new Error('Malformed CSV: header row is empty');
  }

  const seenHeaders = new Set<string>();
  for (let i = 0; i < headers.length; i += 1) {
    const header = headers[i];
    if (!header.trim()) {
      throw new Error(`Malformed CSV: empty column header at column ${i + 1}`);
    }
    if (seenHeaders.has(header)) {
      throw new Error(`Malformed CSV: duplicate column header "${header}"`);
    }
    seenHeaders.add(header);
  }

  for (const required of options?.requiredColumns ?? []) {
    if (!seenHeaders.has(required)) {
      throw new Error(`Malformed CSV: missing required column "${required}"`);
    }
  }

  const uniqueKeyColumn = options?.uniqueKeyColumn;
  if (uniqueKeyColumn && !seenHeaders.has(uniqueKeyColumn)) {
    throw new Error(`Malformed CSV: missing key column "${uniqueKeyColumn}"`);
  }

  const seenKeys = new Set<string>();
  const rows: Record<string, string>[] = [];

  for (let rowIndex = 1; rowIndex < matrix.length; rowIndex += 1) {
    const row = matrix[rowIndex];
    const recordNumber = rowIndex + 1;
    if (row.length !== headers.length) {
      throw new Error(
        `Malformed CSV record at row ${recordNumber}: expected ${headers.length} columns, got ${row.length}`
      );
    }

    const record: Record<string, string> = {};
    for (let colIndex = 0; colIndex < headers.length; colIndex += 1) {
      record[headers[colIndex]] = row[colIndex];
    }

    if (uniqueKeyColumn) {
      const key = (record[uniqueKeyColumn] ?? '').trim();
      if (options?.rejectEmptyKey !== false && !key) {
        throw new Error(
          `Malformed CSV record at row ${recordNumber}: empty value in key column "${uniqueKeyColumn}"`
        );
      }
      if (key && seenKeys.has(key)) {
        throw new Error(
          `Duplicate CSV ID "${key}" in column "${uniqueKeyColumn}" at row ${recordNumber}`
        );
      }
      if (key) {
        seenKeys.add(key);
      }
    }

    rows.push(record);
  }

  return { headers, rows, eol };
}

/**
 * Formats a single CSV cell value with RFC-4180 quote escaping.
 */
export function formatCsvCell(value: string, quoteAll = true): string {
  const safe = String(value ?? '').replace(/\0/g, '');
  if (quoteAll || /[",\r\n]/.test(safe) || /^\s|\s$/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
}

/**
 * Serializes headers and record/array rows into canonical RFC-4180 CSV text.
 */
export function serializeCsv(
  headers: string[],
  rows: Array<Record<string, string> | string[]>,
  options?: SerializeCsvOptions
): string {
  if (headers.length === 0) {
    throw new Error('Cannot serialize CSV without headers');
  }
  const seenHeaders = new Set<string>();
  for (const header of headers) {
    if (!header.trim()) {
      throw new Error('Cannot serialize CSV with an empty header');
    }
    if (seenHeaders.has(header)) {
      throw new Error(`Cannot serialize CSV with duplicate header "${header}"`);
    }
    seenHeaders.add(header);
  }

  const eol = options?.eol ?? '\n';
  const quoteAll = options?.quoteAll ?? true;
  const trailingNewline = options?.trailingNewline ?? true;

  const lines: string[] = [headers.map((header) => formatCsvCell(header, quoteAll)).join(',')];

  for (let idx = 0; idx < rows.length; idx += 1) {
    const row = rows[idx];
    let cells: string[];
    if (Array.isArray(row)) {
      if (row.length !== headers.length) {
        throw new Error(
          `Cannot serialize CSV row ${idx + 1}: expected ${headers.length} columns, got ${row.length}`
        );
      }
      cells = row.map((cell) => formatCsvCell(cell, quoteAll));
    } else {
      cells = headers.map((header) => formatCsvCell(row[header] ?? '', quoteAll));
    }
    lines.push(cells.join(','));
  }

  const output = lines.join(eol);
  return trailingNewline ? `${output}${eol}` : output;
}
