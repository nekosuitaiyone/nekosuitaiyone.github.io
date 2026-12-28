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
| 名前、フッターの GitHub、CV の PDF | `src/data/site.ts` |
| 検索結果に出るトップの題名と説明、Google Search Console の確認コード | `src/data/site.ts` の `title`、`description`、`googleVerification` |
| SNS などでリンクを貼ったときの画像 | `public/og.jpg`（1200×630） |
| トップの自己紹介 | `src/pages/index.astro` |
| News | `src/content/news/` に `.md` を足す。1ファイルが1ページになる（書き方は下） |
| 研究 | `src/content/research/` に `.md` を足す。`thumb` に書いた画像が一覧に出る |
| 論文 | `src/content/publications/` に `.md` を足す |
| 発表 | `src/content/presentations/` に `.md` を足す |
| 学歴、経歴、助成金、スキル、所属学会 | `src/content/cv/` に `.md` を足す |
| 連絡先 | `src/content/contact/` に `.md` を足す |
| 趣味や自分のこと（Others） | `src/content/others/` に `.md` を足す |
| 備忘録 | `src/content/notes/` に `.md` を足す。タグと検索での絞り込みは自動で付く |
| 自作サイトの一覧（Notes の横） | `src/content/tools/` に `.md` を足す |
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

## 内容を足す、消す

どのページも、`src/content/` の中の `.md` 1つが1件です。ファイルを足して push すると載り、消して push すると消えます。並び順と見出しは自動で付きます。1件もなくなった見出しは出ません。

- `draft: true` と書くと、手元の画面だけに出ます。
- 値の中に `: `（コロンと空白）があるときは、値全体を `"` で囲みます。
- 必要な項目を書き忘れるとビルドが止まり、公開中のサイトは前のまま残ります。
- ページは別々です。同じ発表を News と Presentations の両方に載せているときは、両方のファイルを消します。

### 論文 `src/content/publications/`

```md
---
title: 論文の題名
authors: Ishimoto, T., et al.
date: 2027-05
venue: ApJ, 999, 1
url: https://doi.org/...
---
```

準備中の論文は `date` と `venue` の代わりに `inPrep: true` と書きます。`url` は省けます。

### 発表 `src/content/presentations/`

```md
---
title: 発表の題名
date: 2027-03-15
kind: Oral
event: 研究会の名前
place: Tokyo, Japan
url: https://...
---
```

`kind` は `Oral`、`Poster`、`Seminar` のどれかです。`url` は省けます。

### CV `src/content/cv/`

```md
---
section: grants
title: 助成金の名前
date: 2027-04
period: April 2027 to March 2029
---

ここに説明を書きます。
```

`section` は `education`、`experience`、`grants`、`outreach`、`skills`、`membership` のどれかです。画面に出るのは `period` で、`date` は並べる順番（新しいものが上）だけに使います。`skills` と `membership` では、どちらも要りません。順番を決めたいときは `order: 1` のように書きます。

### 連絡先 `src/content/contact/`

```md
---
title: Email
order: 3
---

[name@example.com](mailto:name@example.com)
```

### 趣味や自分のこと `src/content/others/`

```md
---
title: Coffee
photos:
  - src: ./coffee.jpg
    alt: A cup of coffee on my desk
order: 1
---

ここに文章を書きます。
```

`photos` は省けます。写真は同じフォルダに置き、何枚でも並べられます。日本語で書くときは `lang: ja` を足します。スマホの写真には撮影場所が記録されていることがあり、GitHub に push した元の写真からは誰でも読めます。位置情報を消してから置きます。

好きな曲の一覧は `music.md` の `### Favorite pieces` の下です。作曲家を `####` の見出しにして名字のアルファベット順に並べ、その下に1曲1行で足します。リンクと一言は、付けたい曲だけに付けます。一覧が長くなると、枠の中でスクロールするようになります。

```md
#### 作曲家

- 曲名 (指揮者, オーケストラ) [Listen](https://...)

好きな理由を書くなら、ここに1、2文。
```

### News `src/content/news/`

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
