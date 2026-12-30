---
title: プラグインのリファレンス
description: plugin.json の全キー、schema の版、フックのイベント、使える API、上限をまとめた一覧です。
---

書き方の手順はそれぞれの機能のページにあります。このページは書いている途中で値を調べるためのものです。

## plugin.json のキー

| キー | 必須 | schema | 決まり |
| --- | --- | --- | --- |
| `schema` | はい | 1 | 1〜7 の整数 |
| `id` | はい | 1 | フォルダーの名前と同じ値 |
| `name` | はい | 1 | 1〜80 文字 |
| `version` | いいえ | 1 | `0.1.0` のような文字列 |
| `description` | いいえ | 1 | 説明の文字列 |
| `permissions` | いいえ | 3 | 権限の配列。schema 1 と 2 では空にします。フックかソースがあるときだけ書けます |
| `commands` | いいえ | 1 | スラッシュコマンドの配列 |
| `providers` | いいえ | 1 | プロバイダーの配列 |
| `reports` | いいえ | 2 | レポートの配列 |
| `hooks` | いいえ | 3 | フックの配列 |
| `secrets` | いいえ | 4 | キーの配列。16 個まで。`network:` の権限が必要です |
| `sources` | いいえ | 5 | ソースの配列。8 個まで |
| `context` | いいえ | 6 | コンテキストの内訳の配列。8 個まで |
| `themes` | いいえ | 7 | テーマの配列。16 個まで |

`plugin.json` は 256 KB までです。表にないキーがあると読み込めません。

`id` と、`commands` の `name`、`context` の `agents` に書く名前は、小文字の英字、数字、ハイフンで 1〜64 文字です。ハイフンでは始められません。`providers`、`reports`、`sources`、`themes` の `id` も同じです。

パスは、プラグインのフォルダーから見た相対パスで書きます。`..`、絶対パス、フォルダーの外に出るシンボリックリンクは使えません。

### 配列の中のキー

`?` がついたものは省略できます。

| 配列 | キー |
| --- | --- |
| `commands[]` | `name`、`description?`、`hint?`、`prompt` |
| `providers[]` | `id`、`name`、`icon?`、`key?`、`endpoints`、`models?`、`usage?` |
| `providers[].key` | `prefix?`、`url?` |
| `providers[].endpoints` | `anthropic?`、`openai?`。どちらか 1 つは必要です |
| `providers[].models` | `url` と、`list`、`id`、`name?`、`efforts?`。または `url` と `transform` |
| `providers[].usage` | `url` と、`plan?`、`windows`（1〜8 個）。または `url` と `transform` |
| `providers[].usage.windows[]` | `minutes?`、`name?`、`used_percent`、`resets_at?` |
| `reports[]` | `id`、`name`、`commands`（1〜8 個）、`files?`（8 個まで）、`transform` |
| `hooks[]` | `on`、`script` |
| `secrets[]` | `name`、`label`、`url?` |
| `sources[]` | `id`、`name`、`script` |
| `context[]` | `agents`（1〜8 個）、`command`、`transform` |
| `themes[]` | `id`、`name`、`scheme`、`colors` |

`models` と `usage` の `transform` には schema 2 が必要です。`colors` に書ける色は[テーマ](/docs/plugins/themes)にあります。

## schema の版

| schema | 加わったもの | Plyfold |
| --- | --- | --- |
| 1 | `commands`、`providers` | 0.21 |
| 2 | `transform`、`reports` | 0.21.1 |
| 3 | `hooks`、`permissions` | 0.22 |
| 4 | `network:<host>`、`secrets`、`plyfold.fetch` | 0.22 |
| 5 | `sources`、`permission_request`、`pr_create`、`branch_status` | 0.25 |
| 6 | `context` | 0.27 |
| 7 | `themes` | 0.29 |

## ひな形の変数

コマンドの `prompt` のファイルで使えます。

| 変数 | 値 |
| --- | --- |
| `{{args}}` | コマンド名のあとに入力した文字 |
| `{{cwd}}` | セッションのフォルダー |
| `{{branch}}` | 今のブランチ |
| `{{profile}}` | プロファイルの名前 |

## 権限

| 権限 | 使える呼び出し |
| --- | --- |
| `git:read` | `git.changedFiles`、`git.diffStat` |
| `checks:run` | `checks.commands`、`checks.run` |
| `session:prompt` | `session.prompt` |
| `notify` | `notify` |
| `network:<host>` | `fetch`。ホストごとに 1 つ書きます |

## スクリプトの関数

| 書く場所 | 関数 | 受け取る値 | 返す値 |
| --- | --- | --- | --- |
| `models.transform` | `transform` | 応答の JSON | `[{ id, name?, efforts? }]` |
| `usage.transform` | `transform` | 応答の JSON | `{ plan?, windows: [{ minutes?, name?, used_percent, resets_at? }] }` |
| `reports[].transform` | `transform` | `{ command, exit_code, output, files }` | `{ passed, failed, skipped?, failures?: [{ name, message?, file?, line? }] }` |
| `context[].transform` | `transform` | `{ command, output }` | `{ used?, size?, rows: [{ id?, name, kind?, tokens }] }` |
| `hooks[].script` | `handle` | イベント | 下の表 |
| `sources[].script` | `handle` | `{ on: "source", source, query }` | `[{ id, title, url?, body? }]` |

`handle` は `async` にできます。`transform` は同期の関数です。

## フックのイベント

すべてに `on` と `session: { id, title, profile, agent, branch, repo }` があります。

| `on` | schema | 加わる値 | 返せる値 |
| --- | --- | --- | --- |
| `turn_end` | 3 | `stop_reason` | なし |
| `session_created` | 3 | なし | なし |
| `before_merge` | 3 | `target` | `{ block: "理由" }` |
| `compare_end` | 3 | `comparison: { title, taken, runs: [{ session, profile, branch, files, added, removed, checks: [{ command, status }] }] }` | なし |
| `permission_request` | 5 | `tool: { title, kind, subagent }` | なし |
| `pr_create` | 5 | `target` | `{ title?, body? }` |
| `branch_status` | 5 | なし | `{ state, label?, url? }` |

`state` は `pass`、`fail`、`pending`、`neutral` のどれかです。

## plyfold の API

フックで使えます。ソースで使えるのは `plyfold.fetch` だけです。`transform` には `plyfold` がありません。

| 呼び出し | 返る値 |
| --- | --- |
| `plyfold.git.changedFiles()` | `[{ path, added, removed, untracked, binary }]` |
| `plyfold.git.diffStat()` | `{ files, added, removed }` |
| `plyfold.checks.commands()` | 検証コマンドの配列 |
| `plyfold.checks.run(command)` | `{ command, status, exit_code, output, truncated, duration_ms }` |
| `plyfold.session.prompt(text)` | なし |
| `plyfold.notify(title, body)` | なし |
| `plyfold.fetch(url, { method?, headers?, body? })` | `{ status, ok, text, json }` |

`checks.run` の `status` は `passed`、`failed`、`timeout` のどれかです。

## 上限

### スクリプト

| 項目 | 変換、レポート、内訳 | フック | ソース |
| --- | --- | --- | --- |
| ファイル | 64 KB | 64 KB | 64 KB |
| 続けて計算できる時間 | 2 秒 | 2 秒 | 2 秒 |
| メモリ | 32 MB | 32 MB | 32 MB |
| 待ち時間を含む全体 | なし | 15 分 | 30 秒 |
| 入力 | 2 MB | なし | なし |
| 出力 | 512 KB | なし | 100 件 |

「内訳」は、コンテキストの内訳です。

### そのほか

| 対象 | 上限 |
| --- | --- |
| プラグインのフォルダー | 200 ファイル、合計 4 MB |
| コマンドのひな形 | 64 KB |
| プロバイダーのアイコン | SVG、64 KB |
| プロバイダーのリクエスト | 15 秒、応答 1 MB |
| モデルの一覧 | 500 件 |
| レポートの `commands` | 1 つ 200 バイト |
| レポートに渡すファイル | 1 つ 1 MB |
| レポートの `failures` | 200 件 |
| 内訳の `rows` | 32 件 |
| 内訳のコマンドの待ち時間 | 30 秒 |
| `checks.run` | 10 分、同時に 2 つ、出力は末尾の 32 KB |
| `session.prompt` | 32 KB |
| `notify` | `title` 120 文字、`body` 500 文字 |
| `fetch` | 1 回の実行で 20 件、1 件 15 秒、送信 256 KB、受信 1 MB、ヘッダー 32 個 |
| `before_merge` の理由 | 500 文字 |
| `pr_create` | `title` 256 文字、`body` 60 KB |
| `branch_status` | `label` 120 文字、返した値は 60 秒間使い回し |
| ソースの項目 | `title` 200 バイト、`body` 16 KB |
| ソースの `query` | 200 文字 |

## 関連ページ

- [最初のプラグインを作る](/docs/plugins/first)
- [フック](/docs/plugins/hooks)
- [テーマ](/docs/plugins/themes)
- [プラグインがうまくいかないとき](/docs/plugins/troubleshooting)
