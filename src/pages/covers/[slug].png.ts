// PNG version of each cover, used for link previews on social media (they don't accept SVG).
import type { APIRoute } from 'astro';
import { getAllPosts } from '../../lib/posts';
import { coverPng } from '../../lib/cover';

export async function getStaticPaths() {
  const posts = await getAllPosts();
  return posts.map((post) => ({ params: { slug: post.slug }, props: { post } }));
}

export const GET: APIRoute = ({ props }) =>
  new Response(coverPng(props.post), { headers: { 'Content-Type': 'image/png' } });
