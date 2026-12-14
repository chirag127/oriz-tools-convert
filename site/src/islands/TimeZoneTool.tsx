import { Alert, Button, Input, Label, NativeSelect, NativeSelectOption } from '@chirag127/oriz-shell';
import { useEffect, useMemo, useState } from 'react';
import { allZones, convertTimeZone, COMMON_ZONES } from '../lib/timezone';

const pad = (n: number) => String(n).padStart(2, '0');

export default function TimeZoneTool() {
  const [date, setDate] = useState('2026-01-15');
  const [time, setTime] = useState('09:00');
  const [from, setFrom] = useState('UTC');
  const [targets, setTargets] = useState<string[]>(['Asia/Kolkata', 'America/New_York', 'Europe/London']);
  const [add, setAdd] = useState('Asia/Tokyo');
  const [zones, setZones] = useState<string[]>(COMMON_ZONES);

  useEffect(() => {
    setZones(allZones());
    const d = new Date();
    setDate(`${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`);
    setTime(`${pad(d.getHours())}:${pad(d.getMinutes())}`);
    try {
      setFrom(Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC');
    } catch {
      setFrom('UTC');
    }
  }, []);

  const out = useMemo(() => {
    try {
      return { ok: true as const, rows: convertTimeZone(date, time, from, targets) };
    } catch (e) {
      return { ok: false as const, err: (e as Error).message };
    }
  }, [date, time, from, targets]);

  const now = () => {
    const d = new Date();
    setDate(`${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`);
    setTime(`${pad(d.getHours())}:${pad(d.getMinutes())}`);
  };

  const zoneSelect = (id: string, value: string, set: (z: string) => void) => (
    <NativeSelect id={id} value={value} onChange={e => set(e.target.value)}>
      {(zones.includes(value) ? zones : [value, ...zones]).map(z => (
        <NativeSelectOption key={z} value={z}>
          {z}
        </NativeSelectOption>
      ))}
    </NativeSelect>
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-3">
        <div className="space-y-1">
          <Label htmlFor="tz-date">Date</Label>
          <Input id="tz-date" type="date" value={date} onChange={e => setDate(e.target.value)} />
        </div>
        <div className="space-y-1">
          <Label htmlFor="tz-time">Time</Label>
          <Input id="tz-time" type="time" value={time} onChange={e => setTime(e.target.value)} />
        </div>
        <div className="space-y-1">
          <Label htmlFor="tz-from">From zone</Label>
          {zoneSelect('tz-from', from, setFrom)}
        </div>
        <Button type="button" variant="outline" onClick={now}>
          Now
        </Button>
      </div>
      <div className="flex flex-wrap items-end gap-3">
        <div className="space-y-1">
          <Label htmlFor="tz-add">Add a zone</Label>
          {zoneSelect('tz-add', add, setAdd)}
        </div>
        <Button type="button" variant="outline" onClick={() => setTargets(t => (t.includes(add) ? t : [...t, add]))}>
          Add
        </Button>
      </div>
      {!out.ok && <Alert variant="destructive">{out.err}</Alert>}
      {out.ok && (
        <ul className="divide-y rounded-lg border" aria-live="polite">
          {out.rows.map(r => (
            <li key={r.zone} className="flex flex-wrap items-center justify-between gap-2 p-3">
              <span className="font-medium">{r.zone}</span>
              <span className="font-mono text-lg" data-testid="tz-row">
                {r.date} {r.time}
                <span className="ml-2 text-sm text-muted-foreground">
                  {r.offset}
                  {r.dayShift !== 0 && ` (${r.dayShift > 0 ? '+' : ''}${r.dayShift} day)`}
                </span>
              </span>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                aria-label={`Remove ${r.zone}`}
                onClick={() => setTargets(t => t.filter(z => z !== r.zone))}
              >
                Remove
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
