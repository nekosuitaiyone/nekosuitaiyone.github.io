import { getCollection } from 'astro:content';
export async function getResearch() {
  const all = await getCollection('research', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort((a, b) => a.data.order - b.data.order);
}
