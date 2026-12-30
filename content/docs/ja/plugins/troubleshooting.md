---
title: プラグインがうまくいかないとき
description: 読み込めない、コマンドが出ない、フックが動かない、通信に失敗するといった症状ごとに、原因と直し方を説明します。
---

最初に、プラグイン画面の「インストール済み」を見ます。「読み直す」を押してから、行の表示を確かめてください。理由の文は英語で出ます。

## 一覧に出ない

- フォルダーの場所を確かめます。`plugins/<id>/plugin.json` の形で、`plugins` のすぐ下にプラグインのフォルダーがある必要があります。
- リポジトリのプラグインは、サイドバーにそのリポジトリのセッションがないと一覧に出ません。セッションを 1 つ作ってください。
- 検索の欄に文字が残っていないか見ます。

## 「読み込めません」と出る

行の下に理由が出ます。1 つ直して読み直すと、次の理由が出ることもあります。

| 理由に含まれる文 | 直し方 |
| --- | --- |
| `plugin.json is missing` | `plugin.json` をフォルダーのすぐ下に置きます |
| `unknown field` | 表記の間違いか、使えないキーです。[リファレンス](/docs/plugins/reference)の表と比べます |
| `differs from the folder name` | `id` とフォルダーの名前を同じにします |
| `use lowercase letters, digits and hyphens` | 大文字、空白、アンダースコアを使わない名前にします |
| `needs a newer Plyfold` | Plyfold を更新します |
| `need schema` または `needs schema` | `schema` の数字を、書いてある版まで上げます |
| `unknown variable` | ひな形の `{{ }}` の中を `args`、`cwd`、`branch`、`profile` のどれかにします |
| `permissions are for hooks and sources` | フックもソースもないので、`permissions` を空にします |
| `secrets are sent to network hosts` | `network:<host>` の権限を足します |
| `name one public host` | `network:` のあとを、ホスト名だけにします |
| `is missing` | 指定したファイルがあるか、大文字と小文字まで確かめます |
| `has a contrast of` | テーマのコントラスト比を上げます。[読みやすさの条件](/docs/plugins/themes)を見てください |
| `more than 200 files`、`more than 4 MB` | `.git` や `node_modules` をフォルダーの外に出します |

## 「許可待ち」に戻る

リポジトリのプラグインは、ファイルが変わるたびに許可が必要です。`git pull` やブランチの切り替えでも変わります。内容を確かめて「許可」を押してください。

プラグインのフォルダーの中にファイルを書き出すツールがあると、何度も戻ります。書き出し先をフォルダーの外に変えてください。

## コマンドが出ない

- すでに始まっているセッションで試します。新しいセッションの最初のメッセージでは出ません。
- エージェントか Plyfold に同じ名前のコマンドがあると、プラグインのものは出ません。`name` を変えます。
- リポジトリのプラグインなら、許可してあるか確かめます。

## プロバイダーが選べない、モデルが出ない

- 「プロバイダー」の選択肢は、認証で「カスタムプロバイダー」を選ぶと出ます。
- エージェントに合う `endpoints` があるか確かめます。Claude Code は `anthropic`、Codex と OpenCode は `openai` です。
- リポジトリに置いたプラグインのプロバイダーは使われません。自分のプラグインのフォルダーに入れます。
- 「モデル」の欄の下に「モデル一覧を取得できません」と出たら、続く理由を見ます。`list` と `id` の場所も確かめてください。
- 利用状況が「取得できません」のままなら、一緒に出る理由を見て、キーと `usage` の書き方を見直します。変換は [Node で試せます](/docs/plugins/transforms)。

## フックが動かない

- 「フックを使う」がオンか見ます。
- `turn_end` は、エラーで終わったターン、利用上限に達したターン、フックが始めたターンでは動きません。
- `permission_request` は、自動で許可された操作では動きません。
- `compare_end` は、1 つを採用してマージしたときに動きます。
- `notify` の通知は、Plyfold のウィンドウがアクティブな間は出ません。ほかのアプリに切り替えて試します。

動いたかどうかを見るには、`handle` の先頭に `throw new Error("ran")` を一時的に足します。動いていれば、セッションに警告が出ます。`before_merge` で試すときは、マージがそのまま進むので注意してください。

### フックやソースがエラーになる

| 理由に含まれる文 | 直し方 |
| --- | --- |
| `needs the "…" permission` | その権限を `permissions` に足します。ソースでは、足しても `fetch` 以外は使えません |
| `needs a "network:<host>" permission` | 接続するホストの権限を足します |
| `is not one of the hosts this plugin declares` | 接続先と `network:` のホスト名を、サブドメインまで合わせます |
| `is not a plain https URL` | `https://` で始まる、ポートやユーザー名のない URL にします |
| `is not declared or not set on the Plugins screen` | プラグイン画面の「キー」で値を入れます。名前の間違いも確かめます |
| `is not one of the repository's checks` | 「リポジトリ」の画面の「検証コマンド」に、同じ文字列で登録します |
| `at most 20 requests` | 1 回の実行で送るリクエストを減らします |
| `computed for more than` | 重い計算や無限ループを直します |
| `ran longer than` | 待ち時間を短くします。フックは 15 分、ソースは 30 秒までです |
| `declares no function handle(event)` | 関数の名前を `handle` にします |
| `has no id`、`has no title` | ソースが返す項目すべてに `id` と `title` を入れます |

`fetch` の `status` が 301 や 302 のときは、移動先の URL を直接呼びます。リダイレクトは追いません。

## レポートの件数が出ない

- 検証コマンドが `commands` のどれかで始まっているか見ます。`npm test` で登録されていると、`cargo test` のレポートは作られません。
- 時間切れと中断では、レポートが動きません。
- プラグインを入れる前の結果には、件数がつきません。「検証を実行」をもう一度押します。
- 関数の失敗は画面に出ません。[Node で試して](/docs/plugins/reports)ください。

## 「パッケージを開けません」と出る

理由が画面に出ます。よくあるのは、`plugin.json` が zip の深いフォルダーに入っている、シンボリックリンクが混ざっている、のどちらかです。条件の一覧は[まとめて配る](/docs/plugins/share)にあります。

「手動インストール」で「.plyfold-plugin ファイルではありません」と出たら、拡張子を確かめます。`.zip` のままでは入れられません。

## 関連ページ

- [プラグインを使う](/docs/plugins/use)
- [プラグインのリファレンス](/docs/plugins/reference)
- [困ったとき](/docs/reference/troubleshooting)
