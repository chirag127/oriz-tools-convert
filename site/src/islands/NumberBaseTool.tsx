import { Alert, Input, Label, NativeSelect, NativeSelectOption } from '@chirag127/oriz-shell';
import { useMemo, useState } from 'react';
import { parseInBase, toBase } from '../lib/bases';
import { CopyTile, tileGrid, useCopy } from './shared';

const BASES = [
  { id: 2, label: 'Binary (2)' },
  { id: 8, label: 'Octal (8)' },
  { id: 10, label: 'Decimal (10)' },
  { id: 16, label: 'Hex (16)' },
  { id: 36, label: 'Base 36' },
];

export default function NumberBaseTool() {
  const [input, setInput] = useState('255');
  const [base, setBase] = useState(10);
  const [copied, copy] = useCopy();

  const result = useMemo(() => {
    if (!input.trim()) return null;
    try {
      const v = parseInBase(input, base);
      return { ok: true as const, rows: BASES.map(b => ({ k: b.label, v: toBase(v, b.id) })) };
    } catch (e) {
      return { ok: false as const, err: (e as Error).message };
    }
  }, [input, base]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-3">
        <div className="space-y-1">
          <Label htmlFor="nb-in">Number</Label>
          <Input
            id="nb-in"
            className="w-64 font-mono"
            value={input}
            placeholder="e.g. 255, 0xff, 0b1010"
            onChange={e => setInput(e.target.value)}
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="nb-base">Input base</Label>
          <NativeSelect id="nb-base" value={base} onChange={e => setBase(Number(e.target.value))}>
            {BASES.map(b => (
              <NativeSelectOption key={b.id} value={b.id}>
                {b.label}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>
      </div>
      {result && !result.ok && (
        <Alert variant="destructive" className="font-mono">
          {result.err}
        </Alert>
      )}
      {result?.ok && (
        <div className="grid gap-3" style={tileGrid}>
          {result.rows.map(r => (
            <CopyTile key={r.k} label={r.k} value={r.v} copied={copied === r.k} onCopy={() => copy(r.v, r.k)} />
          ))}
        </div>
      )}
    </div>
  );
}
