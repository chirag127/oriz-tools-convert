import { describe, expect, it } from 'vitest';
import { convertMarkdownHtml, htmlToMarkdown, markdownToHtml } from '../src/lib/markdown-html';

describe('markdown-html', () => {
  it('markdown to html', async () => {
    const html = await markdownToHtml('# Hi\n\n**bold** and [a](https://oriz.in/)');
    expect(html).toContain('<h1>Hi</h1>');
    expect(html).toContain('<strong>bold</strong>');
    expect(html).toContain('href="https://oriz.in/"');
  });
  it('supports GFM tables', async () => {
    const html = await markdownToHtml('| a | b |\n|---|---|\n| 1 | 2 |');
    expect(html).toContain('<table>');
  });
  it('html to markdown', async () => {
    const md = await htmlToMarkdown('<h2>Title</h2><p>Some <em>text</em></p><ul><li>x</li></ul>');
    expect(md).toContain('## Title');
    expect(md).toContain('_text_');
    expect(md).toMatch(/-\s+x/);
  });
  it('dispatches by direction', async () => {
    expect(await convertMarkdownHtml('# A', 'md-to-html')).toContain('<h1>');
    expect(await convertMarkdownHtml('<h1>A</h1>', 'html-to-md')).toContain('# A');
  });
});
