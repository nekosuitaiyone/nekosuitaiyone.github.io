import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// 日まで決まっていれば 2026-12-24、月までなら 2026-10
const day = z.union([z.date(), z.string()]).transform((d) => (typeof d === 'string' ? d : d.toISOString().slice(0, 10)));
const draft = z.boolean().default(false);
const order = z.number().default(99); // 小さいものほど上に出る
const files = (name: string) => glob({ pattern: '**/*.md', base: `./src/content/${name}` });

const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string().optional(), // 一覧で題名の下に出る1、2文
    tags: z.array(z.string()).default([]),
    lang: z.enum(['ja', 'en']).default('ja'),
    draft: z.boolean().default(false),
  }),
});

// 研究1つにつき1ファイル。src/content/research/ に足すと、一覧と個別ページが自動でできる
const research = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/research' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    searchTitle: z.string().optional(), // 検索結果とタブに出る題名。省くと title と同じ
    summary: z.string(),
    facility: z.string(),
    order: z.number(),
    thumb: image().optional(), // 一覧に出る画像。同じフォルダに置いて ./名前.webp と書く
    figure: z.enum(['cluster', 'gas']).optional(), // 個別ページの動く図。ない研究では省く
    draft: z.boolean().default(false),
  }),
});

// ニュース1件につき1ファイル。src/content/news/ に足すと、一覧と個別ページが自動でできる
const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: day,
    draft,
  }),
});

// 論文1本につき1ファイル。準備中のものは inPrep: true と書き、date と venue を省く
const publications = defineCollection({
  loader: files('publications'),
  schema: z.object({
    title: z.string(), // 準備中で題名が決まっていなければ、何についての論文かを書く
    authors: z.string(),
    inPrep: z.boolean().default(false),
    date: day.optional(),
    venue: z.string().optional(), // 雑誌名、巻、ページなど
    url: z.url().optional(),
    draft,
  }).refine((p) => p.inPrep || (p.date && p.venue), 'date と venue を書いてください。準備中の論文なら inPrep: true と書きます'),
});

// 発表1件につき1ファイル
const presentations = defineCollection({
  loader: files('presentations'),
  schema: z.object({
    title: z.string(),
    date: day,
    kind: z.enum(['Oral', 'Poster', 'Seminar']),
    event: z.string(),
    place: z.string(),
    url: z.url().optional(),
    draft,
  }),
});

// CVの1項目につき1ファイル。section で入る見出しが決まり、本文が説明になる
const cv = defineCollection({
  loader: files('cv'),
  schema: z.object({
    section: z.enum(['education', 'experience', 'grants', 'outreach', 'skills', 'membership']),
    title: z.string(),
    date: day.optional(), // 並べる順番に使う。新しいものが上
    period: z.string().optional(), // 画面に出る時期。'April 2026 to present' など
    order,
    draft,
  }),
});

// 連絡先1つにつき1ファイル。title が左の見出し、本文が右に出る
const contact = defineCollection({ loader: files('contact'), schema: z.object({ title: z.string(), order, draft }) });

// Notes のページの横に並ぶ、自作のサイトやツール。本文が説明になる
const tools = defineCollection({
  loader: files('tools'),
  schema: z.object({ title: z.string(), url: z.string(), source: z.url().optional(), order, draft }),
});

// 趣味や自分のこと。話題1つにつき1ファイル。title が見出し、本文がその下に出る
const others = defineCollection({
  loader: files('others'),
  schema: ({ image }) => z.object({
    title: z.string(),
    // 写真。何枚でもよい。src は同じフォルダに置いて ./名前.jpg、alt は何が写っているか（画面を見られない人のための説明）
    photos: z.array(z.object({ src: image(), alt: z.string() })).default([]),
    lang: z.enum(['ja', 'en']).default('en'),
    order,
    draft,
  }),
});

export const collections = { news, notes, research, publications, presentations, cv, contact, tools, others };
