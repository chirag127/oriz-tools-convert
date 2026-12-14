import { describe, expect, it } from 'vitest';
import { getTool, TOOLS, toolHref } from '../src/lib/tools';

describe('tools registry', () => {
  it('has the six convert tools', () => {
    expect(TOOLS.map((t) => t.id)).toEqual(['data', 'units', 'number-base', 'time-zone', 'spreadsheet', 'markdown-html']);
  });
  it('every tool has steps, 3+ faqs and valid related ids', () => {
    for (const t of TOOLS) {
      expect(t.steps.length).toBeGreaterThanOrEqual(3);
      expect(t.faqs.length).toBeGreaterThanOrEqual(3);
      for (const r of t.related) expect(() => getTool(r)).not.toThrow();
    }
  });
  it('hrefs end with a slash', () => {
    expect(toolHref('data')).toBe('/tools/convert/data/');
  });
});
