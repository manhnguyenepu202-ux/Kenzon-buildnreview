import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from '../config.js';

/**
 * Optional long-form text for a best-of guide: content/guides/<slug>.md.
 * Front matter (key: value lines between --- markers):
 *   updated  YYYY-MM-DD shown as "Updated" on the page (prices date)
 *   posts    comma separated blog slugs for the sidebar "More from the blog"
 * The body is Markdown rendered under the picks. A "## Frequently asked questions" section whose questions are
 * "### " headings is also sent to Google as FAQPage data.
 */
const DIR = path.join(ROOT, 'content', 'guides');
// Same format for head-to-head pages: content/compare/<slug>.md
const COMPARE_DIR = path.join(ROOT, 'content', 'compare');

// "### question" blocks under "## FAQ" or "## Frequently asked questions".
export function parseFaq(body) {
  const faq = [];
  const faqPart = body.split(/^## (?:FAQ|Frequently asked questions)\s*$/m)[1];
  if (faqPart) {
    const section = faqPart.split(/^## /m)[0];
    // Questions are "### " headings, or a line starting with a bold question.
    const blocks = /^### /m.test(section) ? section.split(/^### /m) : section.split(/^(?=\*\*[^*\n]+\?\*\*)/m);
    for (const block of blocks.slice(/^### /m.test(section) ? 1 : 0)) {
      const [q, ...rest] = block.replace(/^\*\*([^*\n]+\?)\*\*[ \t]*/, '$1\n').split('\n');
      if (!q.trim().endsWith('?')) continue;
      const a = rest.join('\n').trim().split(/\n\s*\n/).filter((x) => !x.startsWith('**Sources')).slice(0, 2).join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\{\{[^}]*\}\}/g, '').replace(/[*_`]/g, '').replace(/\s+/g, ' ').trim();
      if (q.trim() && a) faq.push({ q: q.trim(), a });
    }
  }
  return faq;
}

export const getCompareExtras = (slug) => getGuideExtras(slug, COMPARE_DIR);

export function getGuideExtras(slug, dir = DIR) {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  const file = path.join(dir, `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const meta = {};
  if (m) {
    for (const line of m[1].split('\n')) {
      const i = line.indexOf(':');
      if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
    }
  }
  const body = m ? m[2] : raw;
  const faq = parseFaq(body);
  return {
    updated: meta.updated || null,
    posts: (meta.posts || '').split(',').map((s) => s.trim()).filter(Boolean),
    body,
    faq,
  };
}
