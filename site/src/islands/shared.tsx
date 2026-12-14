import { Button } from '@chirag127/oriz-shell';
import { useState } from 'react';

export function useCopy(): [string, (text: string, id?: string) => void] {
  const [copied, setCopied] = useState('');
  const copy = (text: string, id = 'x') => {
    if (!text) return;
    navigator.clipboard?.writeText(text).then(() => {
      setCopied(id);
      setTimeout(() => setCopied(''), 1200);
    });
  };
  return [copied, copy];
}

export function CopyTile({
  label,
  value,
  copied,
  onCopy,
}: {
  label: string;
  value: string;
  copied: boolean;
  onCopy: () => void;
}) {
  return (
    <Button
      type="button"
      variant="outline"
      className="h-auto flex-col items-start gap-1 whitespace-normal p-4 text-left"
      onClick={onCopy}
      title="Click to copy"
    >
      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {copied ? 'Copied' : label}
      </span>
      <span className="break-all font-mono text-lg font-normal">{value}</span>
    </Button>
  );
}

export function download(text: string, name: string, type = 'text/plain') {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export const tileGrid = { gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 14rem), 1fr))' } as const;
