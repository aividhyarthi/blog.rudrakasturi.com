import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import rehypeAlsoRead from './plugins/rehype-also-read.mjs';
import rehypeTextPolish from './plugins/rehype-text-polish.mjs';

export default defineConfig({
  site: 'https://blog.rudrakasturi.com',
  output: 'static',
  markdown: { rehypePlugins: [rehypeTextPolish, rehypeAlsoRead] },
  // The Research page stays out of the sitemap until it has posts.
  integrations: [sitemap({ filter: (page) => !page.endsWith('/research/') && !page.endsWith('.md') && !page.endsWith('/llms.txt') && !/\/llms-full(-\d+)?\.txt$/.test(page) })],
});
