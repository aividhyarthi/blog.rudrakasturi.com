// 1) Removes em dashes from article text.  2) Adds in-text links: the first mention of each phrase in
// src/data/auto-links.json links to the chosen article (max N per post, never to itself).
import fs from 'node:fs';
import path from 'node:path';
import { noDashes } from './dashes.mjs';

const cfg = JSON.parse(fs.readFileSync(path.resolve('src/data/auto-links.json'), 'utf8'));
const MAX = cfg.max ?? 4;
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const RULES = cfg.links.map((l) => ({
  ...l,
  rx: new RegExp(`(?<![\\p{L}\\p{N}/.-])${esc(l.phrase)}(?![\\p{L}\\p{N}-])`, l.caseSensitive ? 'u' : 'iu'),
}));
const NODASH_SKIP = new Set(['code', 'pre', 'script', 'style']);
const SKIP = new Set(['a', 'code', 'pre', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'figcaption', 'script', 'style', 'svg', 'button']);

export default function rehypeTextPolish() {
  return (tree, file) => {
    const p = file.path || file.history?.[0] || '';
    const isPost = p.includes(`${path.sep}content${path.sep}blog${path.sep}`);
    const self = path.basename(p).replace(/\.mdx?$/, '');
    const usedSlugs = new Set([self]);
    let added = 0;

    const walk = (node, skip, inText, codeSkip = false) => {
      if (!node.children) return;
      for (let i = 0; i < node.children.length; i++) {
        const c = node.children[i];
        if (c.type === 'text') {
          if (!codeSkip) c.value = noDashes(c.value, i === 0);
          if (!isPost || skip || !inText || added >= MAX) continue;
          // earliest match among phrases whose target is not used yet
          let best = null;
          for (const r of RULES) {
            if (usedSlugs.has(r.slug)) continue;
            const m = r.rx.exec(c.value);
            if (m && (!best || m.index < best.m.index)) best = { r, m };
          }
          if (!best) continue;
          const { r, m } = best;
          usedSlugs.add(r.slug); added++;
          const before = c.value.slice(0, m.index), after = c.value.slice(m.index + m[0].length);
          const link = { type: 'element', tagName: 'a', properties: { href: `/${r.slug}/`, className: ['in-link'] }, children: [{ type: 'text', value: m[0] }] };
          node.children.splice(i, 1, ...(before ? [{ type: 'text', value: before }] : []), link, { type: 'text', value: after });
          i += before ? 1 : 0; // continue scanning from the text after the link
        } else if (c.type === 'raw' && !codeSkip) {
          c.value = c.value.replace(/>([^<]*—[^<]*)</g, (m, t) => '>' + noDashes(t, false) + '<');
        } else if (c.type === 'element') {
          walk(c, skip || SKIP.has(c.tagName), inText || c.tagName === 'p' || c.tagName === 'li', codeSkip || NODASH_SKIP.has(c.tagName));
        }
      }
    };
    walk(tree, false, false);
  };
}
