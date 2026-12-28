export interface Paper { title: string; authors: string; venue: string; year: string; url?: string }

// 論文が投稿・受理されたら、ここに1件ずつ足す。新しいものを上に
export const papers: Paper[] = [];

// 準備中の主著論文。題名は決まるまで出さず、何についての論文かだけを書く
export const inPrep = [
  { authors: 'Ishimoto et al.', topic: 'N₂H⁺ and HCN emission in the Seyfert galaxy NGC 1068' },
];
