/** Unit conversion tables. Pure math, no DOM. Base units: m, g, m2, L, m/s, s, byte, Pa, J. */

export type CategoryId =
  | 'length'
  | 'mass'
  | 'area'
  | 'volume'
  | 'speed'
  | 'time'
  | 'temperature'
  | 'data'
  | 'pressure'
  | 'energy'

export interface UnitDef {
  id: string
  label: string
  /** Multiply by this to reach the category base unit. Unused for temperature. */
  factor: number
}

export interface Category {
  id: CategoryId
  label: string
  units: UnitDef[]
}

const u = (id: string, label: string, factor: number): UnitDef => ({ id, label, factor })

export const CATEGORIES: Category[] = [
  {
    id: 'length',
    label: 'Length',
    units: [
      u('mm', 'Millimeter', 0.001),
      u('cm', 'Centimeter', 0.01),
      u('m', 'Meter', 1),
      u('km', 'Kilometer', 1000),
      u('in', 'Inch', 0.0254),
      u('ft', 'Foot', 0.3048),
      u('yd', 'Yard', 0.9144),
      u('mi', 'Mile', 1609.344),
      u('nmi', 'Nautical mile', 1852),
    ],
  },
  {
    id: 'mass',
    label: 'Mass',
    units: [
      u('mg', 'Milligram', 0.001),
      u('g', 'Gram', 1),
      u('kg', 'Kilogram', 1000),
      u('t', 'Metric ton', 1_000_000),
      u('oz', 'Ounce', 28.349523125),
      u('lb', 'Pound', 453.59237),
      u('st', 'Stone', 6350.29318),
      u('tola', 'Tola', 11.6638038),
      u('quintal', 'Quintal', 100_000),
    ],
  },
  {
    id: 'area',
    label: 'Area',
    units: [
      u('mm2', 'Square millimeter', 1e-6),
      u('cm2', 'Square centimeter', 1e-4),
      u('m2', 'Square meter', 1),
      u('ha', 'Hectare', 10_000),
      u('km2', 'Square kilometer', 1e6),
      u('sqft', 'Square foot', 0.09290304),
      u('sqyd', 'Square yard', 0.83612736),
      u('acre', 'Acre', 4046.8564224),
      u('sqmi', 'Square mile', 2_589_988.110336),
      u('bigha', 'Bigha (Uttar Pradesh)', 2529.285264),
      u('cent', 'Cent', 40.468564224),
    ],
  },
  {
    id: 'volume',
    label: 'Volume',
    units: [
      u('ml', 'Milliliter', 0.001),
      u('l', 'Liter', 1),
      u('m3', 'Cubic meter', 1000),
      u('tsp', 'Teaspoon (US)', 0.00492892159375),
      u('tbsp', 'Tablespoon (US)', 0.01478676478125),
      u('floz', 'Fluid ounce (US)', 0.0295735295625),
      u('cup', 'Cup (US)', 0.2365882365),
      u('pt', 'Pint (US)', 0.473176473),
      u('gal', 'Gallon (US)', 3.785411784),
    ],
  },
  {
    id: 'speed',
    label: 'Speed',
    units: [
      u('mps', 'Meter per second', 1),
      u('kmh', 'Kilometer per hour', 1 / 3.6),
      u('mph', 'Mile per hour', 0.44704),
      u('kn', 'Knot', 1852 / 3600),
      u('fps', 'Foot per second', 0.3048),
      u('mach', 'Mach (sea level, 15 C)', 340.29),
    ],
  },
  {
    id: 'time',
    label: 'Time',
    units: [
      u('ms', 'Millisecond', 0.001),
      u('s', 'Second', 1),
      u('min', 'Minute', 60),
      u('h', 'Hour', 3600),
      u('d', 'Day', 86_400),
      u('wk', 'Week', 604_800),
      u('mo', 'Month (30.4375 days)', 2_629_800),
      u('yr', 'Year (365.25 days)', 31_557_600),
    ],
  },
  {
    id: 'temperature',
    label: 'Temperature',
    units: [u('C', 'Celsius', 1), u('F', 'Fahrenheit', 1), u('K', 'Kelvin', 1)],
  },
  {
    id: 'data',
    label: 'Data',
    units: [
      u('b', 'Bit', 0.125),
      u('B', 'Byte', 1),
      u('KB', 'Kilobyte (1000)', 1e3),
      u('KiB', 'Kibibyte (1024)', 1024),
      u('MB', 'Megabyte (1000)', 1e6),
      u('MiB', 'Mebibyte (1024)', 1024 ** 2),
      u('GB', 'Gigabyte (1000)', 1e9),
      u('GiB', 'Gibibyte (1024)', 1024 ** 3),
      u('TB', 'Terabyte (1000)', 1e12),
      u('TiB', 'Tebibyte (1024)', 1024 ** 4),
    ],
  },
  {
    id: 'pressure',
    label: 'Pressure',
    units: [
      u('Pa', 'Pascal', 1),
      u('kPa', 'Kilopascal', 1000),
      u('bar', 'Bar', 100_000),
      u('atm', 'Atmosphere', 101_325),
      u('psi', 'Pound per square inch', 6894.757293168),
      u('mmHg', 'Millimeter of mercury', 133.322387415),
    ],
  },
  {
    id: 'energy',
    label: 'Energy',
    units: [
      u('J', 'Joule', 1),
      u('kJ', 'Kilojoule', 1000),
      u('cal', 'Calorie (thermochemical)', 4.184),
      u('kcal', 'Kilocalorie (food)', 4184),
      u('Wh', 'Watt hour', 3600),
      u('kWh', 'Kilowatt hour', 3_600_000),
      u('BTU', 'British thermal unit (IT)', 1055.05585262),
    ],
  },
]

export function getCategory(id: CategoryId): Category {
  const c = CATEGORIES.find((x) => x.id === id)
  if (!c) throw new Error(`unknown category ${id}`)
  return c
}

function toCelsius(value: number, from: string): number {
  switch (from) {
    case 'C':
      return value
    case 'F':
      return (value - 32) * (5 / 9)
    case 'K':
      return value - 273.15
    default:
      throw new Error(`unknown temperature unit ${from}`)
  }
}

function fromCelsius(c: number, to: string): number {
  switch (to) {
    case 'C':
      return c
    case 'F':
      return c * (9 / 5) + 32
    case 'K':
      return c + 273.15
    default:
      throw new Error(`unknown temperature unit ${to}`)
  }
}

/** Convert a value inside one category. Throws on an unknown unit. */
export function convert(value: number, category: CategoryId, fromId: string, toId: string): number {
  const cat = getCategory(category)
  if (category === 'temperature') {
    if (fromId === toId) {
      toCelsius(value, fromId)
      return value
    }
    return fromCelsius(toCelsius(value, fromId), toId)
  }
  const from = cat.units.find((x) => x.id === fromId)
  const to = cat.units.find((x) => x.id === toId)
  if (!from || !to) throw new Error(`unknown unit ${fromId} or ${toId} in ${category}`)
  return (value * from.factor) / to.factor
}

/** Round to 10 significant digits; very small or large numbers use exponent form. */
export function formatNumber(n: number): string {
  if (!Number.isFinite(n)) return ''
  if (n === 0) return '0'
  const abs = Math.abs(n)
  if (abs < 1e-6 || abs >= 1e15) return n.toExponential(6)
  return String(Number(n.toPrecision(10)))
}
