---
title: 最初のプラグインを作る
description: フォルダーと plugin.json を用意して、最小のプラグインを読み込みます。直して試す手順と schema の選び方も説明します。
---

プラグインは `plugin.json` と、そこで指定したファイルを入れたフォルダーです。ビルドは要りません。ここでは、プロンプトを 1 つ足すだけの `hello` を作ります。

## フォルダーを用意する

1. ウィンドウの左端の「プラグイン」を押します。
2. 「手動インストール」を押して、「フォルダーを開く」を押します。自分のプラグインを置くフォルダーが開きます。
3. その中に `hello` というフォルダーを作ります。

フォルダーの名前は、あとで書く `id` と同じにします。違っていると読み込めません。

| OS | プラグインを置く場所 |
| --- | --- |
| macOS | `~/Library/Application Support/plyfold/plugins/` |
| Windows | `%APPDATA%\plyfold\plugins\` |
| Linux | `~/.local/share/plyfold/plugins/` |

できあがりは次の形です。

```text
plugins/
└── hello/
    ├── plugin.json
    └── prompts/
        └── summarize.md
```

## plugin.json を書く

`hello/plugin.json` を作ります。

```json
{
  "schema": 1,
  "id": "hello",
  "name": "Hello",
  "version": "0.1.0",
  "description": "Ask the agent to summarize the branch",
  "permissions": [],
  "commands": [
    {
      "name": "summarize",
      "description": "Summarize the work on this branch",
      "hint": "[focus]",
      "prompt": "prompts/summarize.md"
    }
  ]
}
```

- `schema` は、このファイルの書き方の版です。
- `id` は小文字の英字、数字、ハイフンで書きます。
- `name`、`version`、`description` は、プラグイン画面とインストール前の確認画面に出ます。
- `prompt` は、プラグインのフォルダーから見たパスです。

Plyfold が対応していないキーがあると、読み込みは失敗します。JSON なので、コメントも書けません。

## プロンプトを書く

`hello/prompts/summarize.md` を作ります。

```markdown
Summarize the changes on branch {{branch}} in {{cwd}}. Focus on: {{args}}
```

`{{branch}}` などは、送るときに Plyfold が置き換えます。使える変数は[スラッシュコマンド](/docs/plugins/commands)にあります。

## 読み込んで試す

1. プラグイン画面の「読み直す」を押します。
2. 「インストール済み」に `Hello` が出ることを確かめます。「読み込めません」と出たら、行の下に出た理由を見て直してから、もう一度読み直します。
3. git リポジトリでセッションを開きます。新しく作ったときは、最初のメッセージを送って開始しておきます。
4. 入力欄に `/summarize tests` と入力して送ります。

変数を埋めた文が普通のメッセージとしてエージェントに届きます。

ファイルを直したら、毎回「読み直す」を押します。Plyfold の再起動は要りません。

> [!TIP]
> 開発用のフォルダーをほかの場所に置いているときは、プラグインのフォルダーにシンボリックリンクを作れます。リンクの名前を `id` に合わせてください。プラグイン画面から削除すると、消えるのはリンクだけです。

## リポジトリに置く

チームで使うプラグインは、リポジトリの `.plyfold/plugins/<id>/` に置けます。中身の書き方は同じです。

使う人は一度プラグイン画面で許可する必要があります。ファイルを変えるたびに、もう一度許可が必要です。書いている間は自分のフォルダーに置いて、固まってからリポジトリに移すと手間が減ります。

プロバイダーとテーマは、リポジトリに置いても使われません。

## schema を選ぶ

`schema` には、使う機能に必要な版を書きます。大きい版でも、前の版の機能はすべて使えます。

| schema | 使えるようになるもの | 必要な Plyfold |
| --- | --- | --- |
| 1 | コマンド、プロバイダー | 0.21 |
| 2 | 変換、レポート | 0.21.1 |
| 3 | フックと権限 | 0.22 |
| 4 | 外部サービスとの通信、キー | 0.22 |
| 5 | ソース、`permission_request`、`pr_create`、`branch_status` のフック | 0.25 |
| 6 | コンテキストの内訳 | 0.27 |
| 7 | テーマ | 0.29 |

必要な版より低い番号で新しい機能を書くと、「hooks need schema 3」のような理由が出て読み込めません。使っている Plyfold が対応していない新しい版も読み込めません。古い Plyfold でも使えるように、必要な中でいちばん小さい版を書いてください。

## 関連ページ

- [スラッシュコマンド](/docs/plugins/commands)
- [フック](/docs/plugins/hooks)
- [まとめて配る](/docs/plugins/share)
- [プラグインのリファレンス](/docs/plugins/reference)
