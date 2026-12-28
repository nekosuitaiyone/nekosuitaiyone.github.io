# 個人ホームページ

[Astro](https://astro.build/) で作った[個人サイト](https://nekosuitaiyone.github.io/)です。`main` に push すると、GitHub Actions が HTML を作って GitHub Pages に公開します。

## 手元で見る

Node.js 22.23.4 以上が必要です。Astro 7 がそれより古い版では動かないためです。

```sh
npm install    # Astro 本体を入れる。最初の1回だけ必要
npm run dev    # 確認用のサーバーを起動する。保存するとすぐ画面に反映される
```

表示された http://localhost:4321 を開きます。止めるときは Ctrl + C です。

## どこを直すか

| 直したいもの | ファイル |
|---|---|
| 名前、GitHub、メール、CV | `src/data/site.ts` |
| トップの自己紹介 | `src/pages/index.astro` |
| News | `src/content/news/` に `.md` を足す。1ファイルが1ページになる（書き方は下） |
| 研究 | `src/content/research/` に `.md` を足す。`thumb` に書いた画像が一覧に出る |
| 論文 | `src/data/publications.ts` |
| 発表 | `src/data/presentations.ts` |
| 学歴、経歴、助成金、スキル | `src/data/cv.ts` |
| 備忘録 | `src/content/notes/` に `.md` を足す。タグと検索での絞り込みは自動で付く |
| 自作サイトの一覧 | `src/data/projects.ts` |
| 自作の HTML ページ | `public/` にフォルダごと入れる |
| 色と文字の大きさ | `src/styles/global.css` |
| 書体 | `fonts.mjs` |
| トップの銀河の画像 | `public/galaxy-wide-*.webp`（横長）、`galaxy-tall-*.webp`（スマホ）。数字は幅で、画面に合う1枚だけが読み込まれる |
| レンズの中の画像 | `public/lens/`。高解像度版を小さく分けたもの。レンズの下の数枚だけが読み込まれる |
| トップの手書きの書き込み | `public/ink-wide.svg`、スマホ用の `ink-tall.svg` |
| 一覧ページの上の帯 | `public/band-*.webp`。全ページで同じ画像なので、2ページ目からは読み込みがない |
| レンズ | `src/scripts/lens.ts` |
| 研究ページの図の文言 | `src/data/figures.ts` |
| 研究ページの星団の図 | `src/scripts/cluster.ts` |
| 研究ページのガスの図 | `src/scripts/gas.ts` |

## News を足す

`src/content/news/2027-01-example.md` のような名前でファイルを作ります。ファイル名がそのままURLになるので、英数字とハイフンで付けます。

```md
---
title: Observing run at Subaru
date: 2027-01-15
---

ここに詳しい内容を書きます。

![写真の説明](./photo.jpg)
```

日が決まっていないときは `date: 2027-01` のように月まで書きます。写真は同じフォルダに置きます。置いた写真は、公開用の軽い画像に自動で変換されます。

## 使っているもの

- 書体は Zen Old Mincho（SIL Open Font License）です。サイトに出てくる文字だけを `fonts.mjs` が抜き出します。新しい漢字を使ったあと、手元の画面でその字だけ見た目が違うときは、`npm run dev` を起動し直すと直ります。
- 化学式の添え字だけ STIX Two Text（SIL Open Font License）を使っています。
- ライセンス文は `src/assets/fonts/` にあります。
- 手書きの文字は Nothing You Could Do（SIL Open Font License）を輪郭にしたものです。自分の手書きを写真に撮って置き換えられます。
- レンズの屈折の計算は liquidglass.dev（gentpan、MIT License）の考え方を参考にしました。
