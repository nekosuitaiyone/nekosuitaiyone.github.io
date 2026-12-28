import { getCollection, render, type CollectionEntry } from 'astro:content';

type Name = 'publications' | 'presentations' | 'cv' | 'contact' | 'tools' | 'others';
type Sortable = { date?: string; order?: number };

// order の小さい順、同じなら新しい順。draft: true のものは手元の確認画面だけに出る
export async function getEntries<N extends Name>(name: N): Promise<CollectionEntry<N>[]> {
  const all = await getCollection(name, (e) => import.meta.env.DEV || !e.data.draft);
  return all.sort((x, y) => {
    const a = x.data as Sortable, b = y.data as Sortable;
    return (a.order ?? 0) - (b.order ?? 0) || (b.date ?? '').localeCompare(a.date ?? '') || x.id.localeCompare(y.id);
  });
}

// 本文も使うページ用。<e.Content /> で本文が出る
export async function getEntriesWithBody<N extends 'cv' | 'contact' | 'tools' | 'others'>(name: N) {
  return Promise.all((await getEntries(name)).map(async (e) => ({ ...e.data as CollectionEntry<N>['data'], Content: (await render(e)).Content })));
}
