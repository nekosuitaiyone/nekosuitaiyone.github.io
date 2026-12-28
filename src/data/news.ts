import { getCollection } from 'astro:content';
// 新しい順。draft: true のものは手元の確認画面だけに出る
export const getNews = async () =>
  (await getCollection('news', (n) => import.meta.env.DEV || !n.data.draft)).sort((a, b) => b.data.date.localeCompare(a.data.date));
