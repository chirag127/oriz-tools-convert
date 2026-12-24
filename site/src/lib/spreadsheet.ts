/** Spreadsheet helpers. A sheet is a grid of cells: rows of strings, numbers, booleans, dates or null. */

export type Cell = string | number | boolean | Date | null;
export type Grid = Cell[][];

export interface SheetData {
  name: string;
  rows: Grid;
}

export function parseCsvGrid(text: string): Grid {
  const rows: Grid = [];
  let row: Cell[] = [];
  let field = '';
  let quoted = false;
  let fieldStarted = false;
  const flush = () => {
    row.push(field);
    field = '';
    fieldStarted = false;
  };
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else quoted = false;
      } else field += ch;
    } else if (ch === '"') {
      quoted = true;
      fieldStarted = true;
    }
    else if (ch === ',') flush();
    else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      flush();
      rows.push(row);
      row = [];
    } else field += ch;
  }
  if (quoted) throw new Error('Unterminated quoted CSV field.');
  if (fieldStarted || field !== '' || row.length) {
    flush();
    rows.push(row);
  }
  return rows;
}

function cellText(c: Cell): string {
  if (c === null || c === undefined) return '';
  if (c instanceof Date) return c.toISOString();
  return String(c);
}

export function gridToCsv(grid: Grid): string {
  return grid
    .map(r =>
      r
        .map(c => {
          const s = cellText(c);
          return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
        })
        .join(','),
    )
    .join('\n');
}

/** First row is the header. Empty headers become "column_N". Duplicate headers get a numeric suffix. */
export function gridToObjects(grid: Grid): Record<string, Cell>[] {
  if (grid.length === 0) return [];
  const seen = new Set<string>();
  const headers = grid[0].map((h, i) => {
    const base = cellText(h).trim() || `column_${i + 1}`;
    let header = base;
    let suffix = 2;
    while (seen.has(header)) header = `${base}_${suffix++}`;
    seen.add(header);
    return header;
  });
  return grid.slice(1).map(r => {
    const o: Record<string, Cell> = Object.create(null);
    headers.forEach((h, i) => {
      o[h] = r[i] ?? null;
    });
    return o;
  });
}

export function gridToJson(grid: Grid): string {
  return JSON.stringify(gridToObjects(grid), (_k, v) => v, 2);
}

/** Read a file into sheets. XLSX uses read-excel-file. CSV is parsed locally. */
export async function readSpreadsheetFile(file: File): Promise<SheetData[]> {
  const lower = file.name.toLowerCase();
  if (lower.endsWith('.csv') || lower.endsWith('.txt') || file.type === 'text/csv') {
    return [{ name: file.name, rows: parseCsvGrid(await file.text()) }];
  }
  if (lower.endsWith('.xlsx')) {
    const mod = await import('read-excel-file/browser');
    const sheets = await mod.default(file);
    return sheets.map((s: { sheet: string; data: Grid }) => ({ name: s.sheet, rows: s.data }));
  }
  throw new Error('Unsupported file. Use an XLSX or CSV file.');
}
