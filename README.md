# oriz-tools-convert

Convert tools for oriz.in, served at `/tools/convert/`. Everything runs in the browser. Nothing is uploaded.

| Tool | Path |
| --- | --- |
| CSV, JSON, YAML, XML | `/tools/convert/data/` |
| Unit converter | `/tools/convert/units/` |
| Number base | `/tools/convert/number-base/` |
| Time zone converter | `/tools/convert/time-zone/` |
| Excel and CSV viewer | `/tools/convert/spreadsheet/` |
| Markdown, HTML | `/tools/convert/markdown-html/` |

## Layout

- `site/` is the Astro site (React islands, Tailwind v4, shadcn/ui from `@chirag127/oriz-shell`).
- `subs/` holds nested repos. It is empty here (`.gitkeep`).

## Commands

Run these inside `site/`.

- `pnpm install`
- `pnpm test` runs Vitest.
- `pnpm build` writes `dist/`. The base path is `/tools/convert`.
