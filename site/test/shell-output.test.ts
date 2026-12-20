// Build-output check for the shared kit shell. Run `pnpm build` first; it reads dist/.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { TOOLS } from '../src/lib/tools';

const dist = join(import.meta.dirname, '..', 'dist');
const page = (path: string): string => {
  const file = join(dist, path, 'index.html');
  if (!existsSync(file)) throw new Error(`${file} is missing. Run pnpm build first.`);
  return readFileSync(file, 'utf8');
};
const header = (html: string): string => html.match(/<header data-oriz-header[\s\S]*?<\/header>/)?.[0] ?? '';
const css = (): string =>
  readdirSync(join(dist, '_astro'))
    .filter((f) => f.endsWith('.css'))
    .map((f) => readFileSync(join(dist, '_astro', f), 'utf8'))
    .join('\n');

const pages = ['', ...TOOLS.map((t) => t.id)];

describe('kit shell in the built pages', () => {
  it.each(pages)('page /%s uses the kit frame, sidebar and footer', (path) => {
    const html = page(path);
    const h = header(html);
    expect(h).not.toBe('');
    expect(h).not.toContain('rounded-full');
    expect(h).not.toContain('sticky');
    expect(html).toContain('data-oriz-frame-grid');
    expect(html).toMatch(/<nav aria-label="Convert tools" class="hidden w-56 shrink-0 border-r/);
    expect(html).toContain('data-oriz-sidebar-heading');
    expect(html).toContain('AGPL-3.0-or-later');
    expect(html).toContain('href="/legal/cookies/">Cookies</a>');
    expect(html).not.toMatch(/\bMIT\b/);
    expect(html).not.toContain('Cookie policy');
  });

  it('header has no duplicate labels', () => {
    const labels = [...header(page('')).matchAll(/<nav aria-label="Sections"[\s\S]*?<\/nav>/g)]
      .flatMap((m) => [...m[0].matchAll(/>([^<>]+)<\/a>/g)].map((x) => x[1].trim()));
    expect(labels.length).toBeGreaterThan(0);
    expect(new Set(labels).size).toBe(labels.length);
  });

  it('home page lists every tool with kit link cards', () => {
    const html = page('');
    const cards = html.match(/class="group\/card flex h-full/g) ?? [];
    expect(cards.length).toBe(TOOLS.length);
    expect((html.match(/data-oriz-card-description/g) ?? []).length).toBe(TOOLS.length);
  });

  it('tool pages show related tools with kit link cards', () => {
    expect(page('data')).toMatch(/class="group\/card flex h-full/);
  });

  it('CSS has the kit button and shell classes', () => {
    const all = css();
    expect(all).toContain('.h-9');
    expect(all).toContain('.w-56');
    expect(all).toContain('rounded-\\[0\\.5rem\\]');
  });
});
