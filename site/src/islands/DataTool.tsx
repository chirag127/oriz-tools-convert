import { Alert, Button, Label, NativeSelect, NativeSelectOption, Textarea } from '@chirag127/oriz-shell';
import { useState } from 'react';
import { convertData, type DataFormat, FORMAT_LABELS } from '../lib/dataformats';
import { download, useCopy } from './shared';

const FORMATS: DataFormat[] = ['json', 'yaml', 'csv', 'xml'];

const SAMPLE = `[
  { "id": 1, "name": "Mercury", "au": 0.39, "moons": 0 },
  { "id": 2, "name": "Venus", "au": 0.72, "moons": 0 },
  { "id": 3, "name": "Earth", "au": 1.0, "moons": 1 }
]`;

export default function DataTool() {
  const [from, setFrom] = useState<DataFormat>('json');
  const [to, setTo] = useState<DataFormat>('yaml');
  const [input, setInput] = useState(SAMPLE);
  const [output, setOutput] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const [copied, copy] = useCopy();

  const run = async () => {
    setErr('');
    setBusy(true);
    try {
      setOutput(await convertData(input, from, to));
    } catch (e) {
      setOutput('');
      setErr((e as Error).message || String(e));
    } finally {
      setBusy(false);
    }
  };

  const swap = () => {
    setFrom(to);
    setTo(from);
    if (output) setInput(output);
    setOutput('');
  };

  const onFile = async (file?: File) => {
    if (!file) return;
    setInput(await file.text());
    const ext = file.name.split('.').pop()?.toLowerCase();
    if (ext === 'yml') setFrom('yaml');
    else if (ext && (FORMATS as string[]).includes(ext)) setFrom(ext as DataFormat);
  };

  const select = (id: string, label: string, value: DataFormat, set: (f: DataFormat) => void) => (
    <div className="space-y-1">
      <Label htmlFor={id}>{label}</Label>
      <NativeSelect id={id} value={value} onChange={e => set(e.target.value as DataFormat)}>
        {FORMATS.map(f => (
          <NativeSelectOption key={f} value={f}>
            {FORMAT_LABELS[f]}
          </NativeSelectOption>
        ))}
      </NativeSelect>
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-3">
        {select('from-fmt', 'From', from, setFrom)}
        {select('to-fmt', 'To', to, setTo)}
        <Button type="button" variant="outline" onClick={swap}>
          Swap
        </Button>
        <Button type="button" onClick={run} disabled={busy}>
          {busy ? 'Converting' : 'Convert'}
        </Button>
        <label className="inline-flex cursor-pointer items-center rounded-md border px-3 py-2 text-sm hover:bg-muted">
          Open file
          <input
            type="file"
            accept=".json,.yaml,.yml,.csv,.xml,.txt"
            className="sr-only"
            onChange={e => onFile(e.target.files?.[0])}
          />
        </label>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-1">
          <Label htmlFor="data-in">Source ({FORMAT_LABELS[from]})</Label>
          <Textarea
            id="data-in"
            className="min-h-72 font-mono"
            spellCheck={false}
            value={input}
            onChange={e => setInput(e.target.value)}
            onDragOver={e => e.preventDefault()}
            onDrop={e => {
              e.preventDefault();
              onFile(e.dataTransfer.files[0]);
            }}
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="data-out">Result ({FORMAT_LABELS[to]})</Label>
          <Textarea id="data-out" className="min-h-72 font-mono" readOnly value={output} />
          <div className="flex gap-2 pt-1">
            <Button type="button" variant="outline" size="sm" disabled={!output} onClick={() => copy(output)}>
              {copied ? 'Copied' : 'Copy'}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={!output}
              onClick={() => download(output, `converted.${to}`)}
            >
              Download
            </Button>
          </div>
        </div>
      </div>
      {err && <Alert variant="destructive">{err}</Alert>}
    </div>
  );
}
