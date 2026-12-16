// Headings of a Markdown text (## and ###), with stable ids — the blog's table of contents
// links to the ids the Markdown component puts on the same headings.
export interface MarkdownHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

const slug = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);

export const headingId = (text: string, index: number) => `h${index}-${slug(text)}`;

export const extractHeadings = (text: string): MarkdownHeading[] => {
  const headings: MarkdownHeading[] = [];
  let inCode = false;
  for (const line of text.split('\n')) {
    if (line.startsWith('```')) inCode = !inCode;
    if (inCode) continue;
    const level = line.startsWith('### ') ? 3 : line.startsWith('## ') ? 2 : null;
    if (!level) continue;
    const content = line.slice(level + 1).trim();
    headings.push({ id: headingId(content, headings.length), text: content, level });
  }
  return headings;
};
