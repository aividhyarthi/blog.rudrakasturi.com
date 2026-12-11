// Adds an "Also read" box with two related articles after the 3rd paragraph of every post.
// Gives every article in-body internal links (good for readers, Google and AI answers) with no manual work.
import fs from 'node:fs';
import path from 'node:path';

const DIR = path.resolve('src/content/blog');
const GENERIC = new Set(['uncategorized', 'explainers', 'explainer', 'news', 'blog']);
let INDEX = null;

function field(fm, key) {
  const m = fm.match(new RegExp(`^${key}:\\s*(.*)$`, 'm'));
  return m ? m[1].trim() : '';
}
function list(raw) {
  try { return JSON.parse(raw); } catch { return []; }
}
function unquote(v) {
  if (v.startsWith('"')) { try { return JSON.parse(v); } catch {} }
  return v.replace(/^['"]|['"]$/g, '');
}
function index() {
  if (INDEX) return INDEX;
  const now = Date.now();
  INDEX = [];
  for (const f of fs.readdirSync(DIR)) {
    if (!/\.mdx?$/.test(f)) continue;
    const src = fs.readFileSync(path.join(DIR, f), 'utf8');
    const fm = src.match(/^---\n([\s\S]*?)\n---/)?.[1];
    if (!fm || /^draft:\s*true/m.test(fm)) continue;
    const date = new Date(unquote(field(fm, 'date'))).valueOf();
    if (!date || date > now) continue;
    const terms = [...list(field(fm, 'categories')), ...list(field(fm, 'tags'))].map((t) => String(t).toLowerCase());
    INDEX.push({ slug: f.replace(/\.mdx?$/, ''), title: unquote(field(fm, 'title')), date, terms, arabic: terms.includes('arabic') });
  }
  return INDEX;
}

function pick(slug) {
  const all = index();
  const me = all.find((p) => p.slug === slug);
  if (!me) return [];
  const mine = new Set(me.terms.filter((t) => !GENERIC.has(t)));
  return all
    .filter((p) => p.slug !== slug && p.arabic === me.arabic)
    .map((p) => ({ p, score: p.terms.filter((t) => mine.has(t)).length }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || b.p.date - a.p.date)
    .slice(0, 4)
    .map((x) => x.p);
}

const el = (tagName, properties, children) => ({ type: 'element', tagName, properties, children });
const text = (value) => ({ type: 'text', value });

export default function rehypeAlsoRead() {
  return (tree, file) => {
    const p = file.path || file.history?.[0] || '';
    if (!p.includes(`${path.sep}content${path.sep}blog${path.sep}`)) return;
    const related = pick(path.basename(p).replace(/\.mdx?$/, ''));
    if (!related.length) return;
    const paras = tree.children.map((n, i) => [n, i]).filter(([n]) => n.type === 'element' && n.tagName === 'p');
    if (paras.length < 4) return;
    const box = (items) => el('aside', { className: ['also-read'] }, [
      el('p', { className: ['also-read-label'] }, [text('Also read')]),
      el('ul', {}, items.map((r) => el('li', {}, [el('a', { href: `/${r.slug}/` }, [text(r.title)])]))),
    ]);
    // Second box about two-thirds of the way down, for longer articles (insert the later one first).
    if (related.length > 2 && paras.length >= 9) {
      tree.children.splice(paras[Math.floor(paras.length * 0.66)][1] + 1, 0, box(related.slice(2, 4)));
    }
    tree.children.splice(paras[2][1] + 1, 0, box(related.slice(0, 2)));
  };
}
