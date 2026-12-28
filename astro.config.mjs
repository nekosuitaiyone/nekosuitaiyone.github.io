import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fonts from './fonts.mjs';

// GitHub の上でビルドするときは、リポジトリ名（〇〇.github.io）がそのまま公開先のURLになる
const repo = process.env.GITHUB_REPOSITORY?.split('/')[1];

export default defineConfig({
  site: repo ? `https://${repo}` : 'http://localhost:4321',
  // sitemap は、検索エンジンに渡すページの一覧（sitemap-index.xml）をビルドのたびに作る
  integrations: [fonts(), sitemap()],
  // CSSはHTMLの中に入れる。別ファイルを待たずに描き始められる
  build: { inlineStylesheets: 'always' },
  // 画面に見えているリンクの先を、手が空いたときに読んでおく。押すとすぐ開く
  prefetch: { prefetchAll: true, defaultStrategy: 'viewport' },
  // 対応するブラウザでは、カーソルを合わせた時点で次のページを描き終えておく
  experimental: { clientPrerender: true },
  markdown: { shikiConfig: { theme: 'github-light' } },
});
