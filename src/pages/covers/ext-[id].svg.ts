// Cover art for the AppRankr cross-promotion cards.
import type { APIRoute } from 'astro';
import { getAppRankrPosts } from '../../lib/apprankr';
import { coverSvg } from '../../lib/cover';

export async function getStaticPaths() {
  return (await getAppRankrPosts()).map((p) => ({ params: { id: p.id }, props: { p } }));
}

export const GET: APIRoute = ({ props }) => {
  const fake = { slug: `apprankr-${props.p.id}`, data: { title: props.p.title, tag: 'apps' } } as never;
  return new Response(coverSvg(fake, 'phone'), { headers: { 'Content-Type': 'image/svg+xml' } });
};
