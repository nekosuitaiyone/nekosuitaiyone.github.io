import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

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
    // 日まで決まっていれば 2026-12-24、月までなら 2026-10
    date: z.union([z.date(), z.string()]).transform((d) => (typeof d === 'string' ? d : d.toISOString().slice(0, 10))),
    draft: z.boolean().default(false),
  }),
});

export const collections = { news, notes, research };
