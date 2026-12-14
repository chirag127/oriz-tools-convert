import { describe, expect, it } from 'vitest'
import { CATEGORIES, convert, formatNumber, getCategory } from '../src/lib/units'

describe('tools-extra units', () => {
  it('length', () => {
    expect(convert(1, 'length', 'mi', 'km')).toBeCloseTo(1.609344, 9)
    expect(convert(12, 'length', 'in', 'ft')).toBeCloseTo(1, 12)
  })
  it('mass incl. tola', () => {
    expect(convert(1, 'mass', 'lb', 'kg')).toBeCloseTo(0.45359237, 10)
    expect(convert(1, 'mass', 'quintal', 'kg')).toBe(100)
    expect(convert(1, 'mass', 'tola', 'g')).toBeCloseTo(11.6638038, 7)
  })
  it('area acre and hectare', () => {
    expect(convert(1, 'area', 'ha', 'm2')).toBe(10_000)
    expect(convert(1, 'area', 'acre', 'sqft')).toBeCloseTo(43_560, 3)
  })
  it('volume gallon to liter', () => {
    expect(convert(1, 'volume', 'gal', 'l')).toBeCloseTo(3.785411784, 9)
    expect(convert(1, 'volume', 'l', 'ml')).toBe(1000)
  })
  it('speed', () => {
    expect(convert(36, 'speed', 'kmh', 'mps')).toBeCloseTo(10, 10)
    expect(convert(1, 'speed', 'mph', 'kmh')).toBeCloseTo(1.609344, 9)
  })
  it('time', () => {
    expect(convert(1, 'time', 'd', 'h')).toBe(24)
    expect(convert(1, 'time', 'yr', 'd')).toBeCloseTo(365.25, 9)
  })
  it('temperature', () => {
    expect(convert(100, 'temperature', 'C', 'F')).toBeCloseTo(212, 10)
    expect(convert(-40, 'temperature', 'C', 'F')).toBeCloseTo(-40, 10)
    expect(convert(0, 'temperature', 'C', 'K')).toBeCloseTo(273.15, 10)
    expect(convert(42, 'temperature', 'K', 'K')).toBe(42)
  })
  it('data and pressure and energy', () => {
    expect(convert(1, 'data', 'MiB', 'KiB')).toBe(1024)
    expect(convert(1, 'data', 'B', 'b')).toBe(8)
    expect(convert(1, 'pressure', 'atm', 'kPa')).toBeCloseTo(101.325, 9)
    expect(convert(1, 'energy', 'kWh', 'kJ')).toBe(3600)
    expect(convert(1, 'energy', 'kcal', 'cal')).toBe(1000)
  })
  it('throws on unknown units', () => {
    expect(() => convert(1, 'length', 'm', 'zz')).toThrow()
    expect(() => convert(1, 'temperature', 'C', 'X')).toThrow()
    expect(() => convert(1, 'temperature', 'X', 'X')).toThrow()
  })
  it('round trip for every category', () => {
    for (const c of CATEGORIES) {
      const ids = getCategory(c.id).units.map((x) => x.id)
      for (const a of ids) for (const b of ids) {
        const back = convert(convert(123.456, c.id, a, b), c.id, b, a)
        expect(back).toBeCloseTo(123.456, 6)
      }
    }
  })
  it('formatNumber', () => {
    expect(formatNumber(0)).toBe('0')
    expect(formatNumber(0.1 + 0.2)).toBe('0.3')
    expect(formatNumber(1e-9)).toBe('1.000000e-9')
    expect(formatNumber(NaN)).toBe('')
  })
})
