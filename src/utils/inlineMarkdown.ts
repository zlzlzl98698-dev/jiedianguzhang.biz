/**
 * Lightweight, zero-dependency inline Markdown renderer for structured TypeScript topic data.
 * Escapes raw HTML safely (preserving line breaks) and formats links, inline code, and bold spans.
 */
export function renderInlineMarkdown(input: string): string {
  if (!input) return '';
  let s = input
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // Protect inline code spans first so asterisks/brackets inside code aren't parsed as bold/links
  const codeSpans: string[] = [];
  s = s.replace(/`([^`]+)`/g, (_, code: string) => {
    const idx = codeSpans.length;
    codeSpans.push(`<code class="px-1.5 py-0.5 rounded bg-slate-100 text-slate-800 font-mono text-[0.86em] break-all">${code}</code>`);
    return `@@CODE_${idx}@@`;
  });

  // Markdown links [label](href)
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label: string, href: string) => {
    const cleanHref = href.replace(/"/g, '&quot;');
    const isExt = /^https?:\/\//i.test(cleanHref);
    const attrs = isExt ? ' target="_blank" rel="nofollow noopener"' : '';
    return `<a href="${cleanHref}"${attrs} class="text-blue-700 hover:text-blue-900 underline underline-offset-2 font-medium">${label}</a>`;
  });

  // Bold **text**
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong class="font-semibold text-slate-900">$1</strong>');

  // Restore code spans and convert newlines
  s = s.replace(/@@CODE_(\d+)@@/g, (_, idxStr: string) => codeSpans[Number(idxStr)] ?? '');
  s = s.replace(/\n/g, '<br />');
  return s;
}

export function stripInlineMarkdown(input: string): string {
  if (!input) return '';
  return input
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .trim();
}
