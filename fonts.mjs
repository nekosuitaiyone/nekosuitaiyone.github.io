// 明朝体（Zen Old Mincho）から、サイトに出てくる文字だけを抜き出して小さなフォントを作る。
// 元のフォントは1つ5MBあり、そのままでは表示が遅くなるため。`npm run dev` と `npm run build` のたびに自動で動く。
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import subsetFont from 'subset-font';

const OUT = new URL('./src/assets/fonts/made/', import.meta.url);
const WEIGHTS = { 400: '400Regular/ZenOldMincho_400Regular.ttf', 700: '700Bold/ZenOldMincho_700Bold.ttf' };
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => String.fromCodePoint(a + i)).join('');
const japanese = /[\u3000-\u30ff\u3400-\u9fff\uf900-\ufaff\uff00-\uffef]/gu;

async function usedJapanese() {
  const src = new URL('./src/', import.meta.url), seen = new Set(range(0x3001, 0x3002) + range(0x300c, 0x300f) + range(0x3041, 0x3093) + range(0x30a1, 0x30fc));
  for (const f of await readdir(src, { recursive: true })) if (/\.(md|mdx|astro|ts)$/.test(f)) for (const c of (await readFile(new URL(encodeURI(f), src), 'utf8')).match(japanese) ?? []) seen.add(c);
  return [...seen].sort().join('');
}

export default function fonts() {
  return {
    name: 'fonts',
    hooks: {
      'astro:config:setup': async ({ logger }) => {
        const name = (await readFile(new URL('./src/data/site.ts', import.meta.url), 'utf8')).match(/nameJa: '([^']*)'/)?.[1] ?? '';
        const sets = {
          latin: range(0x20, 0x7e) + range(0xa0, 0xff) + '–—‘’“”…•→−' + name, // 名前の漢字は最初のページで使うので、先に読む側に入れる
          ja: await usedJapanese(),
        };
        const stamp = new URL('chars.json', OUT), now = JSON.stringify(sets);
        if ((await readFile(stamp, 'utf8').catch(() => '')) === now) return; // 文字が増えていなければ前回のものを使う
        await mkdir(OUT, { recursive: true });
        for (const [w, path] of Object.entries(WEIGHTS)) {
          const ttf = await readFile(createRequire(import.meta.url).resolve(`@expo-google-fonts/zen-old-mincho/${path}`));
          for (const [k, text] of Object.entries(sets)) await writeFile(new URL(`${k}-${w}.woff2`, OUT), await subsetFont(ttf, text, { targetFormat: 'woff2' }));
        }
        await writeFile(stamp, now);
        logger.info(`日本語 ${sets.ja.length} 文字のフォントを作りました`);
      },
    },
  };
}
