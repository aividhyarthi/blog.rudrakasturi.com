// Latest posts from the AppRankr blog, read from its RSS feed (https://www.apprankr.in/rss.xml)
// every time this site is built, so the "App store insights" boxes stay fresh.
// The site rebuilds whenever new posts are published here. If the feed cannot be reached
// during a build, the hand-written list APPRANKR_POSTS in config.ts is used instead.
import { APPRANKR_POSTS } from '../config';

export interface ExtPost { id: string; title: string; url: string; blurb: string; date?: number }
const FEED = 'https://www.apprankr.in/rss.xml';
let cache: Promise<ExtPost[]> | null = null;

const decode = (s: string) => s
  .replace(/^<!\[CDATA\[|\]\]>$/g, '')
  .replace(/<[^>]+>/g, '')
  .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"').replace(/&#0?39;|&apos;/g, "'").replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
  .replace(/\s+/g, ' ').trim();
const tag = (xml: string, name: string) => {
  const m = xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`, 'i'));
  return m ? decode(m[1].trim()) : '';
};
const short = (s: string, max = 130) => (s.length <= max ? s : s.slice(0, s.lastIndexOf(' ', max)) + '…');

async function load(): Promise<ExtPost[]> {
  try {
    const res = await fetch(FEED, { signal: AbortSignal.timeout(8000), headers: { 'User-Agent': 'blog.rudrakasturi.com build' } });
    if (!res.ok) throw new Error(String(res.status));
    const xml = await res.text();
    const items = [...xml.matchAll(/<item[\s>][\s\S]*?<\/item>/gi)].map((m) => m[0]);
    const posts = items.map((it) => {
      const url = tag(it, 'link') || (it.match(/<link[^>]*href="([^"]+)"/i)?.[1] ?? '');
      const title = tag(it, 'title');
      const id = (url.split('/').filter(Boolean).pop() || title).toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 60);
      const date = Date.parse(tag(it, 'pubDate') || tag(it, 'dc:date') || '') || 0;
      return { id, title, url, blurb: short(tag(it, 'description')), date };
    }).filter((p) => p.title && /^https?:\/\//.test(p.url));
    if (!posts.length) throw new Error('empty feed');
    posts.sort((a, b) => (b.date ?? 0) - (a.date ?? 0));
    console.log(`[apprankr] ${posts.length} posts from the feed, newest: ${posts[0].title}`);
    return posts.slice(0, 8);
  } catch (e) {
    console.warn(`[apprankr] feed not reachable (${(e as Error).message}); using the list in config.ts`);
    return APPRANKR_POSTS;
  }
}
export const getAppRankrPosts = () => (cache ??= load());
