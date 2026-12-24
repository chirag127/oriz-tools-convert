import { describe, expect, it } from 'vitest';
import { convertTimeZone, formatOffset, isValidZone, parseWall, wallToUtc } from '../src/lib/timezone';

describe('timezone', () => {
  it('UTC to Kolkata is +5:30', () => {
    const [r] = convertTimeZone('2026-01-15', '09:00', 'UTC', ['Asia/Kolkata']);
    expect(r.time).toBe('14:30');
    expect(r.offset).toBe('UTC+05:30');
    expect(r.dayShift).toBe(0);
  });
  it('handles daylight saving in New York', () => {
    const [winter] = convertTimeZone('2026-01-15', '12:00', 'UTC', ['America/New_York']);
    const [summer] = convertTimeZone('2026-07-15', '12:00', 'UTC', ['America/New_York']);
    expect(winter.time).toBe('07:00');
    expect(summer.time).toBe('08:00');
  });
  it('reports day shift', () => {
    const [r] = convertTimeZone('2026-01-15', '23:00', 'UTC', ['Asia/Tokyo']);
    expect(r.date).toBe('2026-01-16');
    expect(r.dayShift).toBe(1);
  });
  it('moves a skipped spring-forward time forward', () => {
    const utc = wallToUtc(parseWall('2026-03-08', '02:30'), 'America/New_York');
    expect(new Date(utc).toISOString()).toBe('2026-03-08T07:30:00.000Z');
  });
  it('rejects nonexistent calendar dates instead of normalizing them', () => {
    for (const date of ['2026-02-29', '2026-02-31', '2026-04-31']) {
      expect(() => convertTimeZone(date, '09:00', 'UTC', ['UTC'])).toThrow(/range/);
    }
    expect(convertTimeZone('2024-02-29', '09:00', 'UTC', ['UTC'])[0].date).toBe('2024-02-29');
  });
  it('rejects bad input and zones', () => {
    expect(() => parseWall('15-01-2026', '9:00')).toThrow();
    expect(() => convertTimeZone('2026-01-15', '09:00', 'Nope/Zone', ['UTC'])).toThrow();
    expect(isValidZone('Europe/Paris')).toBe(true);
    expect(formatOffset(-210)).toBe('UTC-03:30');
  });
});
