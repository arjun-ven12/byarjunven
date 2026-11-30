import { getCollection, type CollectionEntry } from 'astro:content';

export type Essay = CollectionEntry<'essays'>;

export function isPublished(essay: Essay) {
  return !essay.data.draft && Boolean(essay.body?.trim()) &&
    Boolean(essay.data.published && essay.data.published.getTime() <= Date.now());
}

export async function getWriting() {
  const essays = await getCollection('essays');
  const published = essays.filter(isPublished).sort((a, b) =>
    (b.data.published?.getTime() ?? 0) - (a.data.published?.getTime() ?? 0));
  const upcoming = essays.filter((essay) => essay.data.announce && !isPublished(essay))
    .sort((a, b) => a.data.order - b.data.order);
  return { published, upcoming, featured: published.find((essay) => essay.data.featured) ?? published[0] };
}

export function readTime(markdown: string) {
  const prose = markdown
    .replace(/![[^]]*]\([^)]+\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/^```[^\n]*$/gm, '')
    .replace(/<[^>]+>/g, '');
  const words = prose.match(/\p{L}[\p{L}\p{M}\p{N}’'-]*/gu)?.length ?? 0;
  return Math.max(1, Math.ceil(words / 225));
}

export const formatDate = (date: Date) => new Intl.DateTimeFormat('en', {
  month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC',
}).format(date);
