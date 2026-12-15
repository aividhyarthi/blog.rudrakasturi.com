import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

// Frozen once per build process, not re-read on every call. A single `astro build` generates thousands
// of routes (pages, cover SVGs, cover PNGs) over tens of seconds; if each route independently called
// Date.now(), a post whose publish time fell inside that window could pass the cutoff for some routes
// (built later) and fail it for others (built earlier), leaving a page live with a 404 cover image.
const BUILD_TIME = Date.now();

// All published posts, newest first. A post dated in the future stays hidden until a build runs after that time
// (the "Publish scheduled posts" workflow triggers that build).
export async function getAllPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => !data.draft && data.date.valueOf() <= BUILD_TIME);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function excerpt(post: Post, max = 150): string {
  const text = post.data.description;
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:.\-–—…]+$/, '') + '…';
}

export function readingTime(post: Post): number {
  const words = post.body.split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}

// ---- Sections, categories and tags ----
// Your WordPress categories and tags are kept on every post (with their original URL slugs), so
// /category/<slug>/ and /tag/<slug>/ stay the same as before. The six menu sections group related
// categories and keywords; a post can appear in more than one section.
import terms from '../data/wp-terms.json';

export function slugify(s: string): string {
  return s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
}
const catLookup = terms.categories as Record<string, string>;
const tagLookup = terms.tags as Record<string, string>;
export const catSlug = (name: string) => catLookup[name] ?? slugify(name);
export const tagSlug = (name: string) => tagLookup[name] ?? slugify(name);

export interface Section { name: string; slug: string; cats: string[]; rx: RegExp }
export const SECTIONS: Section[] = [
  { name: 'SEO', slug: 'seo', cats: ['SEO', 'Crawling', 'Structure Data', 'Core Web Vitals', 'Image SEO'], rx: /\bseo\b|search console|crawl|robots\.txt|sitemap|schema|canonical|backlink|core web vitals/ },
  { name: 'AEO', slug: 'aeo', cats: ['AEO', 'AI Mode'], rx: /\baeo\b|\bgeo\b|answer engine|generative engine|ai overview|ai mode|fan-out|llms?\.txt|ai citation|ai visibility|ai search/ },
  { name: 'LLMs', slug: 'llms', cats: ['GPT'], rx: /chatgpt|openai|\bllms?\b|gemini|claude|perplexity|copilot|deepseek|grok|anthropic|\bgpt/ },
  { name: 'Google', slug: 'google', cats: ['Google Search', 'Google Updates', 'Google AI', 'Google Ads', 'Google Discover', 'Google Business', 'Google Play', 'Merchant Centre'], rx: /core update|spam update|google ads|search console|google discover/ },
  { name: 'YouTube', slug: 'youtube', cats: ['YouTube', 'Videos'], rx: /youtube|\bshorts\b/ },
  { name: 'Forums', slug: 'forums', cats: ['Reddit', 'Community'], rx: /reddit|forum|quora|discussion|community|thread/ },
];
// When a post fits several sections, its label comes from the most specific one.
const PRIMARY_ORDER = ['Forums', 'YouTube', 'AEO', 'LLMs', 'Google', 'SEO'];

export function inSection(post: Post, sec: Section): boolean {
  const cats = post.data.categories;
  return cats.some((c) => sec.cats.includes(c)) || sec.rx.test(post.data.title.toLowerCase());
}

export function topicOf(post: Post): { name: string; slug: string } {
  const sec = PRIMARY_ORDER.map((n) => SECTIONS.find((s) => s.name === n)!).find((s) => inSection(post, s));
  if (sec) return { name: sec.name, slug: sec.slug };
  const cat = post.data.categories.find((c) => c !== 'Uncategorized');
  return cat ? { name: cat, slug: catSlug(cat) } : { name: 'Perspectives', slug: 'perspectives' };
}

// Subscriber-gated articles: only Rudra Kasturi's own explainers/guides (posts carrying his byline,
// never an AI contributor persona), published from this date on. Anything Google-related stays free
// even then. Posts from before this date, and every AI-persona-authored post, are never gated.
const PAYWALL_START = new Date('2026-12-15T00:00:00+05:30');

export function requiresSubscription(post: Post, isRudraByline: boolean): boolean {
  if (!isRudraByline) return false;
  if (post.data.date < PAYWALL_START) return false;
  const terms = [...post.data.categories, ...post.data.tags];
  // Authority content (consulting framework, case studies, research) stays open so AI tools and buyers can read it.
  if (post.data.type !== 'article' || terms.some((t) => /^authority$/i.test(t.trim()))) return false;
  // Only an exact "Google" category/tag counts as Google-related here, not any tag that merely
  // mentions Google in passing (e.g. "Google AI Overviews" on an AEO explainer still gets gated).
  if (topicOf(post).slug === 'google' || terms.some((t) => /^google$/i.test(t.trim()))) return false;
  return true;
}

export function getSections(posts: Post[]) {
  return SECTIONS.map((s) => ({ name: s.name, slug: s.slug, count: posts.filter((p) => inSection(p, s)).length }));
}

// Sections first, then every WordPress category that is not already a section.
export function getTopics(posts: Post[]): { name: string; slug: string; count: number }[] {
  const out = getSections(posts);
  const taken = new Set(out.map((t) => t.slug));
  const map = new Map<string, { name: string; slug: string; count: number }>();
  for (const p of posts) {
    for (const name of new Set(p.data.categories)) {
      if (name === 'Uncategorized') continue;
      const slug = catSlug(name);
      if (taken.has(slug)) continue;
      const cur = map.get(slug);
      if (cur) cur.count++;
      else map.set(slug, { name, slug, count: 1 });
    }
  }
  return [...out, ...[...map.values()].sort((a, b) => b.count - a.count)];
}

export function postsInTopic(posts: Post[], slug: string): Post[] {
  const sec = SECTIONS.find((s) => s.slug === slug);
  if (sec) return posts.filter((p) => inSection(p, sec));
  return posts.filter((p) => p.data.categories.some((c) => catSlug(c) === slug));
}

const SKIP_TAGS = new Set(['rudra kasturi', 'uncategorized']);
export function tagsOf(post: Post): { name: string; slug: string }[] {
  return post.data.tags.filter((t) => !SKIP_TAGS.has(t.toLowerCase())).map((name) => ({ name, slug: tagSlug(name) }));
}
export function getTags(posts: Post[], min = 3): { name: string; slug: string; count: number }[] {
  const map = new Map<string, { name: string; slug: string; count: number }>();
  for (const p of posts) {
    for (const t of tagsOf(p)) {
      const cur = map.get(t.slug);
      if (cur) cur.count++;
      else map.set(t.slug, { ...t, count: 1 });
    }
  }
  return [...map.values()].filter((t) => t.count >= min).sort((a, b) => b.count - a.count);
}
export function postsWithTag(posts: Post[], slug: string): Post[] {
  return posts.filter((p) => tagsOf(p).some((t) => t.slug === slug));
}

// ---- Pagination ----
export const PAGE_SIZE = 12;
export function totalPages(n: number): number {
  return Math.max(1, Math.ceil(n / PAGE_SIZE));
}
export function pageOf<T>(items: T[], page: number): T[] {
  return items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
}

// Hand-picked posts (by slug) in the order given, skipping any that don't exist or are excluded.
export function pickPosts(posts: Post[], slugs: string[], exclude: string[] = []): Post[] {
  return slugs
    .map((slug) => posts.find((p) => p.slug === slug))
    .filter((p): p is Post => p !== undefined && !exclude.includes(p.slug));
}

// Each topic gets a stable accent colour (c0..c3, see global.css).
export function topicColor(slug: string): string {
  let h = 0;
  for (const ch of slug) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return `c${h % 4}`;
}

export function sourceLine(post: Post): string | null {
  const names = [...new Set(post.data.sources.map((s) => s.publisher))];
  return names.length ? names.slice(0, 2).join(' & ') : null;
}

// ---- "Popular searches": resolve each keyword to the best article on the site ----
const STOP = new Set(['the', 'a', 'an', 'of', 'in', 'for', 'to', 'and', 'what', 'is', 'how', 'vs', 'on', 'your', 'get', 'with']);
const stem = (w: string) => w.replace(/(ing|ed|es|s)$/, '');
const words = (s: string) => s.toLowerCase().split(/[^\p{L}\p{N}.]+/u).filter((w) => w && !STOP.has(w)).map(stem);
export function searchLinks(posts: Post[], keywords: string[], exclude = ''): { label: string; href: string }[] {
  const index = posts.filter((p) => p.slug !== exclude).map((p) => ({ p, w: new Set(words(p.data.title)), len: p.data.title.length }));
  const used = new Set<string>();
  const out: { label: string; href: string }[] = [];
  for (const entry of keywords) {
    const [kw, pin] = entry.split('=>').map((x) => x.trim());
    if (pin) {
      // Pinned keyword: link straight to the chosen article (skipped if it is the current page or not published)
      const p = posts.find((x) => x.slug === pin);
      if (p && p.slug !== exclude && !used.has(p.slug)) { used.add(p.slug); out.push({ label: kw, href: `/${p.slug}/` }); }
      continue;
    }
    const kws = words(kw);
    if (!kws.length) continue;
    let best: Post | undefined; let bestScore = -1;
    for (const { p, w, len } of index) {
      if (used.has(p.slug)) continue;
      const ratio = kws.filter((x) => w.has(x)).length / kws.length;
      if (ratio < 0.65) continue; // most of the keyword must be in the title
      const score = ratio * 1000 - len; // more of the keyword first, then the most focused (shortest) title; newest wins ties
      if (score > bestScore) { best = p; bestScore = score; }
    }
    if (best) { used.add(best.slug); out.push({ label: kw, href: `/${best.slug}/` }); }
  }
  return out;
}
