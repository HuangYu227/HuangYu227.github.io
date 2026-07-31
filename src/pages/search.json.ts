import type { APIRoute } from 'astro';
import { getPublishedPosts } from '../lib/posts';

export const prerender = true;

export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts();
  const entries = posts.map((post) => ({
    title: post.data.title,
    description: post.data.description,
    tags: post.data.tags,
    url: `/posts/${post.id}/`,
    date: post.data.publishedAt.toISOString(),
  }));

  return new Response(JSON.stringify(entries), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
