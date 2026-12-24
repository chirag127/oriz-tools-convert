/** Time zone conversion built on Intl. Pure functions, no DOM. */

export interface WallTime {
  year: number;
  month: number; // 1..12
  day: number;
  hour: number;
  minute: number;
}

export function isValidZone(zone: string): boolean {
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: zone });
    return true;
  } catch {
    return false;
  }
}

function partsInZone(utcMs: number, zone: string): WallTime & { second: number } {
  const dtf = new Intl.DateTimeFormat('en-US', {
    timeZone: zone,
    hourCycle: 'h23',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
  });
  const get: Record<string, number> = {};
  for (const p of dtf.formatToParts(new Date(utcMs))) {
    if (p.type !== 'literal') get[p.type] = Number(p.value);
  }
  return { year: get.year, month: get.month, day: get.day, hour: get.hour, minute: get.minute, second: get.second };
}

/** Offset of `zone` from UTC at the instant `utcMs`, in minutes (east is positive). */
export function offsetMinutes(utcMs: number, zone: string): number {
  const p = partsInZone(utcMs, zone);
  const asUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
  return Math.round((asUtc - Math.floor(utcMs / 1000) * 1000) / 60000);
}

/** Turn a wall-clock time in `zone` into a UTC instant (ms). Gap times move forward. */
export function wallToUtc(w: WallTime, zone: string): number {
  if (!isValidZone(zone)) throw new Error(`unknown time zone ${zone}`);
  const naive = Date.UTC(w.year, w.month - 1, w.day, w.hour, w.minute);
  const DAY = 86_400_000;
  const before = offsetMinutes(naive - DAY, zone);
  const after = offsetMinutes(naive + DAY, zone);
  const valid: number[] = [];
  for (const off of new Set([before, after])) {
    const utc = naive - off * 60000;
    if (offsetMinutes(utc, zone) === off) valid.push(utc);
  }
  // Two matches: the clock repeats (fall back). Use the earlier instant.
  if (valid.length) return Math.min(...valid);
  // No match: the time is skipped (spring forward). Use the offset from before the gap, so the clock moves forward.
  return naive - before * 60000;
}

export function formatOffset(minutes: number): string {
  const sign = minutes < 0 ? '-' : '+';
  const abs = Math.abs(minutes);
  const h = String(Math.floor(abs / 60)).padStart(2, '0');
  const m = String(abs % 60).padStart(2, '0');
  return `UTC${sign}${h}:${m}`;
}

export interface ZoneResult {
  zone: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  offset: string; // UTC+05:30
  dayShift: number; // -1, 0, +1 compared with the source date
}

const pad = (n: number) => String(n).padStart(2, '0');

/** Show an instant in a zone. `sourceDate` (YYYY-MM-DD) is used to compute dayShift. */
export function showInZone(utcMs: number, zone: string, sourceDate: string): ZoneResult {
  const p = partsInZone(utcMs, zone);
  const date = `${p.year}-${pad(p.month)}-${pad(p.day)}`;
  const dayShift = Math.round((Date.parse(`${date}T00:00:00Z`) - Date.parse(`${sourceDate}T00:00:00Z`)) / 86_400_000);
  return {
    zone,
    date,
    time: `${pad(p.hour)}:${pad(p.minute)}`,
    offset: formatOffset(offsetMinutes(utcMs, zone)),
    dayShift,
  };
}

/** Parse "YYYY-MM-DD" and "HH:MM" into a WallTime. Throws on bad input. */
export function parseWall(date: string, time: string): WallTime {
  const d = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  const t = /^(\d{2}):(\d{2})$/.exec(time);
  if (!d || !t) throw new Error('Enter a date as YYYY-MM-DD and a time as HH:MM.');
  const w = { year: +d[1], month: +d[2], day: +d[3], hour: +t[1], minute: +t[2] };
  const leap = w.year % 4 === 0 && (w.year % 100 !== 0 || w.year % 400 === 0);
  const daysInMonth = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  if (w.month < 1 || w.month > 12 || w.day < 1 || w.day > daysInMonth[w.month - 1] || w.hour > 23 || w.minute > 59) {
    throw new Error('That date or time is out of range.');
  }
  return w;
}

/** Main entry: convert one wall time in `from` to every zone in `to`. */
export function convertTimeZone(date: string, time: string, from: string, to: string[]): ZoneResult[] {
  const utc = wallToUtc(parseWall(date, time), from);
  return to.map(z => showInZone(utc, z, date));
}

export const COMMON_ZONES: string[] = [
  'UTC',
  'Asia/Kolkata',
  'America/New_York',
  'America/Chicago',
  'America/Denver',
  'America/Los_Angeles',
  'America/Sao_Paulo',
  'Europe/London',
  'Europe/Paris',
  'Europe/Berlin',
  'Europe/Moscow',
  'Africa/Cairo',
  'Africa/Lagos',
  'Asia/Dubai',
  'Asia/Karachi',
  'Asia/Dhaka',
  'Asia/Bangkok',
  'Asia/Singapore',
  'Asia/Shanghai',
  'Asia/Tokyo',
  'Asia/Seoul',
  'Australia/Sydney',
  'Pacific/Auckland',
];

export function allZones(): string[] {
  const fn = (Intl as unknown as { supportedValuesOf?: (k: string) => string[] }).supportedValuesOf;
  const list = fn ? fn('timeZone') : [];
  return list.length ? Array.from(new Set(['UTC', ...list])) : COMMON_ZONES;
}
