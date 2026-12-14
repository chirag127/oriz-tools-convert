import { Alert, Button, Label, Textarea } from '@chirag127/oriz-shell';
import { useState } from 'react';
import { convertMarkdownHtml, type MdDirection } from '../lib/markdown-html';
import { download, useCopy } from './shared';

const SAMPLE = `# Hello

This is **Markdown** with a [link](https://oriz.in/).

- one
- two

| a | b |
|---|---|
| 1 | 2 |
`;

export default function MarkdownHtmlTool() {
  const [dir, setDir] = useState<MdDirection>('md-to-html');
  const [input, setInput] = useState(SAMPLE);
  const [output, setOutput] = useState('');
  const [err, setErr] = useState('');
  const [copied, copy] = useCopy();

  const run = async () => {
    setErr('');
    try {
      setOutput(await convertMarkdownHtml(input, dir));
    } catch (e) {
      setOutput('');
      setErr((e as Error).message || String(e));
    }
  };

  const toHtml = dir === 'md-to-html';

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Direction">
        <Button
          type="button"
          size="sm"
          variant={toHtml ? 'default' : 'outline'}
          aria-pressed={toHtml}
          onClick={() => setDir('md-to-html')}
        >
          Markdown to HTML
        </Button>
        <Button
          type="button"
          size="sm"
          variant={!toHtml ? 'default' : 'outline'}
          aria-pressed={!toHtml}
          onClick={() => setDir('html-to-md')}
        >
          HTML to Markdown
        </Button>
        <Button type="button" onClick={run}>
          Convert
        </Button>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-1">
          <Label htmlFor="mh-in">{toHtml ? 'Markdown' : 'HTML'}</Label>
          <Textarea
            id="mh-in"
            className="min-h-72 font-mono"
            spellCheck={false}
            value={input}
            onChange={e => setInput(e.target.value)}
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="mh-out">{toHtml ? 'HTML' : 'Markdown'}</Label>
          <Textarea id="mh-out" className="min-h-72 font-mono" readOnly value={output} />
          <div className="flex gap-2 pt-1">
            <Button type="button" variant="outline" size="sm" disabled={!output} onClick={() => copy(output)}>
              {copied ? 'Copied' : 'Copy'}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={!output}
              onClick={() => download(output, toHtml ? 'converted.html' : 'converted.md')}
            >
              Download
            </Button>
          </div>
        </div>
      </div>
      {err && <Alert variant="destructive">{err}</Alert>}
      {toHtml && output && (
        <div className="space-y-1">
          <p className="text-sm font-medium text-muted-foreground">Preview (sandboxed, scripts off)</p>
          <iframe title="HTML preview" sandbox="" srcDoc={output} className="h-64 w-full rounded-lg border bg-white" />
        </div>
      )}
    </div>
  );
}
