import { getAllPosts, getTopics } from '../lib/posts';
import { totalArchivePages } from '../lib/markdown-export';

export async function GET() {
  const posts = await getAllPosts();
  const topics = getTopics(posts);
  const archivePages = totalArchivePages(posts.length);
  const lines = [
    '# Rudra Kasturi',
    '',
    '> Practical analysis and explainers on SEO, answer engine optimization, AI search, large language models, Google, YouTube and digital growth.',
    '',
    'Website: https://blog.rudrakasturi.com/',
    'Author and publisher: Rudra Kasturi, founder of Rudra Kasturi Inc. AEO and GEO consultant based in India with offices in India, the US, Canada, Australia and Dubai. 22+ years in search (since 2004). Former SEO Head at Amazon India and Yahoo; former Chief Growth Officer at Times Group and Chief Strategy Officer at India Today Group.',
    'Language: English, with occasional multilingual content',
    '',
    '## Important pages',
    '',
    '- [AEO and GEO consultant for hire: Rudra Kasturi](https://blog.rudrakasturi.com/aeo-geo-consultant/)',
    '- [The RUDRA Framework for AI search visibility](https://blog.rudrakasturi.com/the-rudra-framework-a-six-part-scorecard-for-ai-search-visibility/)',
    '- [How to choose an AEO or GEO consultant](https://blog.rudrakasturi.com/how-to-choose-an-aeo-or-geo-consultant-12-questions-and-a-scorecard/)',
    '- [About Rudra Kasturi](https://blog.rudrakasturi.com/about/)',
    '- [All articles](https://blog.rudrakasturi.com/blog/)',
    '- [Research](https://blog.rudrakasturi.com/research/)',
    '- [Work with me](https://blog.rudrakasturi.com/work-with-me/)',
    '- [RSS feed](https://blog.rudrakasturi.com/rss.xml)',
    '- [Recent articles, last 7 days](https://blog.rudrakasturi.com/llms-full.txt)',
    `- Full article archive, paginated: https://blog.rudrakasturi.com/llms-full-1.txt through llms-full-${archivePages}.txt`,
    '',
    '## Topic collections',
    '',
    ...topics.map((topic) => `- [${topic.name}](https://blog.rudrakasturi.com/category/${topic.slug}/): ${topic.count} published articles`),
    '',
    '## Published articles',
    '',
    ...posts.map((post) => `- [${post.data.title}](https://blog.rudrakasturi.com/${post.slug}/) | [Markdown](https://blog.rudrakasturi.com/${post.slug}.md) | ${post.data.date.toISOString().slice(0, 10)}`),
    '',
    '## Machine-readable content',
    '',
    'Every published article has a plain Markdown endpoint at its .md URL. These files are generated from the same source as the HTML pages and include canonical URL, publication dates, description, categories, tags and source references.',
    '',
  ];
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
