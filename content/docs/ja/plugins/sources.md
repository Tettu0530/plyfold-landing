---
title: ソース
description: 課題管理サービスなどから項目の一覧を読んで、新しいセッションの「issue から」に出すプラグインの作り方を説明します。
---

ソースは外部のサービスから項目の一覧を読みます。新しいセッションの画面に「issue から」が出て、選んだ項目でプロンプトを埋められます。schema 5 が必要です。

## GitHub の Issue を一覧にする

GitHub の Issue から始めるだけなら、プラグインは要りません。[GitHub から始める](/docs/sessions/from-github)を見てください。ここでは、ソースの書き方の例として使います。フォルダーは `github-issues` です。

`plugin.json`:

```json
{
  "schema": 5,
  "id": "github-issues",
  "name": "GitHub issues",
  "version": "0.1.0",
  "description": "Start a session or a comparison from an open issue in a GitHub repository",
  "permissions": ["network:api.github.com"],
  "secrets": [
    { "name": "repo", "label": "Repository (owner/name)" },
    { "name": "token", "label": "Token with read access to issues", "url": "https://github.com/settings/personal-access-tokens" }
  ],
  "sources": [{ "id": "issues", "name": "GitHub issues", "script": "issues.js" }]
}
```

`issues.js`:

```js
// リポジトリの開いている issue を新しい順に並べて、入力された語で絞り込む。リポジトリとトークンは秘密の値で、
// {{secret:repo}} と {{secret:token}} を Plyfold が埋める。スクリプトから中身は見えない
async function handle(event) {
  const words = (event.query || "").trim();
  // 秘密の値は Plyfold が埋められるように、そのまま書く。エンコードするのは入力された語だけ
  const q = `repo:{{secret:repo}}+is:issue+is:open${words ? `+${encodeURIComponent(words)}` : ""}`;
  const res = await plyfold.fetch(`https://api.github.com/search/issues?q=${q}&sort=created&order=desc&per_page=30`, {
    headers: { Accept: "application/vnd.github+json", Authorization: "Bearer {{secret:token}}", "User-Agent": "plyfold" },
  });
  if (!res.ok) throw new Error(`GitHub answered ${res.status}: ${res.text.slice(0, 200)}`);
  return (res.json?.items ?? []).map((i) => ({ id: `#${i.number}`, title: i.title, url: i.html_url, body: i.body ?? "" }));
}
```

## 試す

1. プラグイン画面で「読み直す」を押します。
2. 「インストール済み」で行を開いて、「キー」の 2 項目を設定します。1 つ目は `owner/name` の形のリポジトリ名、2 つ目は Issue を読めるトークンです。
3. 新しいセッションの画面で、「リポジトリ」の行にある「issue から」を押します。一覧が出ます。
4. 上の欄に入力すると、手が止まってから検索し直します。
5. 項目を選ぶと、タイトル、本文、リンクがプロンプトに入ります。

プロンプトは送る前に自由に直せます。すでに書いた文があれば、その後ろに足されます。

「issue から」が出るのは、コーディングのセッション、並列比較、Ultra ワークフローを始めるときです。会話だけのセッションでは出ません。ソースが複数あるときは、欄の上で切り替えます。

## ソースの宣言

`sources` には 8 個まで書けます。

| キー | 内容 |
| --- | --- |
| `id` | 小文字の英字、数字、ハイフン |
| `name` | 画面に出る名前。80 文字まで |
| `script` | `function handle(event)` を宣言した `.js` ファイル |

## 受け取る値

```json
{ "on": "source", "source": "issues", "query": "" }
```

- `source` は、宣言した `id` です。1 つのスクリプトを複数のソースで使うときに見分けます。
- `query` は、使う人が入力した語です。最初は空で、200 文字までです。

## 返す形

`[{ id, title, url?, body? }]` の配列を返します。

| キー | 内容 |
| --- | --- |
| `id` | 必須。文字列か 0 以上の整数 |
| `title` | 必須。200 バイトで切られます |
| `url` | `https://` で始まるもの。ほかは無視されます |
| `body` | 本文。16 KB で切られます |

読むのは先頭の 100 件です。`id` か `title` のない項目が 1 つでもあると、一覧全体の読み込みが失敗します。抜けがありえるサービスでは、返す前に除いてください。

失敗すると、一覧の場所に「読み込めませんでした」と理由が出ます。

## できないこと

ソースはセッションと結びついていません。使える呼び出しは `plyfold.fetch` だけです。`git` や `notify` などは、権限を宣言していても例外になります。使っているリポジトリの名前も渡りません。上の例ではリポジトリの名前を `secrets` で受け取っています。

全体の時間は待ち時間を含めて 30 秒までです。通信の決まりは[外部サービスと通信する](/docs/plugins/services)と同じです。

「フックを使う」のスイッチは、ソースには影響しません。

## 関連ページ

- [外部サービスと通信する](/docs/plugins/services)
- [Issue から PR まで進める](/docs/recipes/issue-to-pr)
- [セッションを始める](/docs/sessions/start)
