---
title: このサイトに備忘録を追加する方法
date: 2026-12-28
summary: Markdown のファイルを1つ足すと1ページになる。題名の付け方、下書きの隠し方、自作ページの置き方。
tags: [website]
---

備忘録は Markdown ファイル1つが1ページになります。一覧への追加は自動です。

## 1. ファイルを作る

`src/content/notes/` に `.md` ファイルを作ります。ファイル名がそのままURLになるので、半角の英数字とハイフンで付けます。

```text
src/content/notes/hscpipe-memo.md  →  /notes/hscpipe-memo/
```

## 2. 先頭に題名と日付を書く

一覧の題名と並び順はこの部分から作られます。`title` と `date` は必須で、書き忘れるとビルドが止まります。`summary` は一覧で題名の下に出る短い説明で、省いてもかまいません。`tags` は一覧の絞り込みに使われます。

```yaml
---
title: hscPipe の備忘録
date: 2027-01-10
summary: 一次処理からカタログ作成までのコマンド
tags: [HSC, Python]
draft: true
---
```

`draft: true` を付けたノートは、手元の確認画面では見えますが、公開用のサイトには入りません。書きかけのものに付けておき、公開するときに行ごと消します。ただし、GitHub の公開リポジトリに push したファイルは、`draft: true` でも GitHub の画面で誰でも読めます。見られて困るものは push しません。

## 3. 本文を書く

コードは言語名を付けて囲むと、色分けされます。

```python
# 距離指数 (m - M)_0 から距離 [kpc] を求める
def distance_kpc(dm):
    return 10 ** (dm / 5 + 1) / 1e3
```

## 自作のページをそのまま置く

HTML や JavaScript で作ったページは、フォルダごと `public/` に入れます。`public/` の中身は加工されずにそのまま公開されるので、このサイトの見た目に合わせる必要はありません。

```text
public/tools/my-page/index.html  →  /tools/my-page/
```

手元の確認画面で見るときは、`/tools/my-page/index.html` のようにファイル名まで入れます。公開後は `/tools/my-page/` で開けます。

`src/content/tools/` に `.md` を1つ足すと、Notes のページの Tools にも並びます。
