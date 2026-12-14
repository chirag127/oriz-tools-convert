import { Alert, Button } from '@chirag127/oriz-shell';
import { useState } from 'react';
import { type Cell, gridToCsv, gridToJson, readSpreadsheetFile, type SheetData } from '../lib/spreadsheet';
import { download, useCopy } from './shared';

const MAX_ROWS = 500;

function show(c: Cell): string {
  if (c === null || c === undefined) return '';
  if (c instanceof Date) return c.toISOString().slice(0, 10);
  return String(c);
}

export default function SpreadsheetTool() {
  const [sheets, setSheets] = useState<SheetData[]>([]);
  const [active, setActive] = useState(0);
  const [err, setErr] = useState('');
  const [fileName, setFileName] = useState('');
  const [copied, copy] = useCopy();

  const open = async (file?: File) => {
    if (!file) return;
    setErr('');
    try {
      const data = await readSpreadsheetFile(file);
      setSheets(data);
      setActive(0);
      setFileName(file.name.replace(/\.[^.]+$/, ''));
    } catch (e) {
      setSheets([]);
      setErr((e as Error).message || String(e));
    }
  };

  const sheet = sheets[active];
  const shown = sheet ? sheet.rows.slice(0, MAX_ROWS) : [];
  const width = shown.reduce((m, r) => Math.max(m, r.length), 0);

  return (
    <div className="space-y-4">
      <div
        className="rounded-lg border border-dashed p-6 text-center"
        onDragOver={e => e.preventDefault()}
        onDrop={e => {
          e.preventDefault();
          open(e.dataTransfer.files[0]);
        }}
      >
        <p className="mb-3 text-sm text-muted-foreground">Drop an XLSX or CSV file here, or choose one.</p>
        <label className="inline-flex cursor-pointer items-center rounded-md border px-3 py-2 text-sm hover:bg-muted">
          Choose file
          <input type="file" accept=".xlsx,.csv,.txt" className="sr-only" onChange={e => open(e.target.files?.[0])} />
        </label>
      </div>
      {err && <Alert variant="destructive">{err}</Alert>}
      {sheet && (
        <>
          <div className="flex flex-wrap items-center gap-2">
            {sheets.length > 1 &&
              sheets.map((s, i) => (
                <Button
                  key={s.name}
                  type="button"
                  size="sm"
                  variant={i === active ? 'default' : 'outline'}
                  onClick={() => setActive(i)}
                >
                  {s.name}
                </Button>
              ))}
            <span className="text-sm text-muted-foreground">
              {sheet.rows.length} rows{sheet.rows.length > MAX_ROWS ? `, showing ${MAX_ROWS}` : ''}
            </span>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => download(gridToCsv(sheet.rows), `${fileName || 'sheet'}.csv`, 'text/csv')}
            >
              Download CSV
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => download(gridToJson(sheet.rows), `${fileName || 'sheet'}.json`, 'application/json')}
            >
              Download JSON
            </Button>
            <Button type="button" variant="outline" size="sm" onClick={() => copy(gridToCsv(sheet.rows))}>
              {copied ? 'Copied' : 'Copy CSV'}
            </Button>
          </div>
          <div className="max-h-[32rem] overflow-auto rounded-lg border">
            <table className="w-full border-collapse text-sm">
              <tbody>
                {shown.map((r, i) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: rows have no id
                  <tr key={i} className={i === 0 ? 'bg-muted font-semibold' : 'border-t'}>
                    {Array.from({ length: width }, (_, j) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: cells have no id
                      <td key={j} className="whitespace-nowrap px-3 py-1.5">
                        {show(r[j] ?? null)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
