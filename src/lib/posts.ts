import { getCollection, type CollectionEntry } from 'astro:content';

export type BlogPost = CollectionEntry<'blog'>;

export async function getPublishedPosts() {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf());
}

export function getTags(posts: BlogPost[]) {
  return [...new Set(posts.flatMap((post) => post.data.tags))].sort((a, b) => a.localeCompare(b, 'zh-CN'));
}

export function getTagCounts(posts: BlogPost[]) {
  const counts = posts.flatMap((post) => post.data.tags).reduce<Record<string, number>>((result, tag) => {
    result[tag] = (result[tag] ?? 0) + 1;
    return result;
  }, {});

  return Object.entries(counts).sort(([left], [right]) => left.localeCompare(right, 'zh-CN'));
}

export function formatDate(date: Date) {
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

export function formatPostDate(date: Date) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

export function getExcerpt(text: string, length = 110) {
  return text.length > length ? `${text.slice(0, length).trim()}…` : text;
}

export function getReadingTime(post: BlogPost) {
  const text = post.body ?? '';
  const cjkCharacters = (text.match(/[\u3040-\u9fff]/g) ?? []).length;
  const latinWords = (text.match(/[A-Za-z0-9]+/g) ?? []).length;
  return Math.max(1, Math.ceil(cjkCharacters / 450 + latinWords / 200));
}

export function formatArchiveDate(date: Date) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}
