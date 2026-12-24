import { describe, expect, it } from 'vitest';
import { gridToCsv, gridToJson, gridToObjects, parseCsvGrid } from '../src/lib/spreadsheet';

describe('spreadsheet', () => {
  it('parses quoted CSV with commas, quotes and newlines', () => {
    const g = parseCsvGrid('a,b\n"x, y","say ""hi"""\n"line1\nline2",3\n');
    expect(g).toEqual([
      ['a', 'b'],
      ['x, y', 'say "hi"'],
      ['line1\nline2', '3'],
    ]);
  });
  it('handles CRLF', () => {
    expect(parseCsvGrid('a,b\r\n1,2')).toEqual([
      ['a', 'b'],
      ['1', '2'],
    ]);
  });
  it('round trips grid to CSV', () => {
    const g = [['a', 'b'], ['x,y', 'q"r'], [1, null]];
    expect(gridToCsv(g)).toBe('a,b\n"x,y","q""r"\n1,');
  });
  it('builds objects with safe headers', () => {
    const o = gridToObjects([['id', '', 'id'], [1, 'a', 'b']]);
    expect(o).toEqual([{ id: 1, column_2: 'a', id_2: 'b' }]);
    expect(JSON.parse(gridToJson([['n'], [5]]))).toEqual([{ n: 5 }]);
  });
  it('preserves every column when literal and generated headers collide', () => {
    const row = gridToObjects([['id', 'id', 'id_2', '', 'column_4'], [1, 2, 3, 4, 5]])[0];
    expect(Object.keys(row)).toHaveLength(5);
    expect(Object.values(row)).toEqual([1, 2, 3, 4, 5]);
    expect(row.id).toBe(1);
  });
  it('exports a __proto__ column as ordinary JSON data', () => {
    expect(JSON.parse(gridToJson([['__proto__', 'constructor'], ['kept', 'also kept']]))).toEqual([
      { ['__proto__']: 'kept', constructor: 'also kept' },
    ]);
  });
  it('preserves a final quoted empty field and rejects unterminated quotes', () => {
    expect(parseCsvGrid('""')).toEqual([['']]);
    expect(parseCsvGrid('a\n""')).toEqual([['a'], ['']]);
    expect(() => parseCsvGrid('a\n"unfinished')).toThrow(/quote/i);
  });
  it('empty grid gives empty list', () => {
    expect(gridToObjects([])).toEqual([]);
  });
});
