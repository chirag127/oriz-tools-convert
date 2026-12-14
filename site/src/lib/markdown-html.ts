/** Markdown to HTML and HTML to Markdown. Parsers load on first use. */

export type MdDirection = 'md-to-html' | 'html-to-md';

export async function markdownToHtml(md: string): Promise<string> {
  const { marked } = await import('marked');
  return await marked.parse(md, { gfm: true, async: true });
}

export async function htmlToMarkdown(html: string): Promise<string> {
  const { default: TurndownService } = await import('turndown');
  const td = new TurndownService({ headingStyle: 'atx', codeBlockStyle: 'fenced', bulletListMarker: '-' });
  return td.turndown(html);
}

export async function convertMarkdownHtml(text: string, direction: MdDirection): Promise<string> {
  return direction === 'md-to-html' ? markdownToHtml(text) : htmlToMarkdown(text);
}
