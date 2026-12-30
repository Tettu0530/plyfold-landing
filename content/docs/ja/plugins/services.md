---
title: 外部サービスと通信する
description: フックから Slack などのサービスにリクエストを送る方法です。接続先の宣言、キーの扱い、fetch の決まりを説明します。
---

フックとソースは、宣言したホストに HTTPS でリクエストを送れます。フックでは schema 4、ソースでは schema 5 が必要です。変換、レポート、コンテキストの内訳からは通信できません。

## Slack に知らせる

ターンが終わったら Slack のチャンネルに投稿する例です。フォルダーは `slack-on-turn-end` です。

`plugin.json`:

```json
{
  "schema": 4,
  "id": "slack-on-turn-end",
  "name": "Slack on turn end",
  "version": "0.1.0",
  "description": "Post to a Slack channel when a session's turn ends, with the files it changed",
  "permissions": ["git:read", "network:hooks.slack.com"],
  "secrets": [{ "name": "webhook_url", "label": "Incoming webhook URL", "url": "https://api.slack.com/messaging/webhooks" }],
  "hooks": [{ "on": "turn_end", "script": "turn-end.js" }]
}
```

`turn-end.js`:

```js
// ターンが終わったことを Slack に投稿する。Webhook の URL は秘密の値で、{{secret:webhook_url}} を Plyfold が埋める。
// 送られるのは、このプラグインが宣言したホスト hooks.slack.com を指すときだけ。スクリプトから URL は見えない
async function handle(event) {
  const files = await plyfold.git.changedFiles();
  const s = event.session ?? {};
  const where = [s.repo, s.branch].filter(Boolean).join(" ");
  const lines = [`*${s.title || "A session"}* finished a turn${where ? ` (${where})` : ""}.`];
  if (files.length > 0) {
    const added = files.reduce((n, f) => n + (f.added || 0), 0);
    const removed = files.reduce((n, f) => n + (f.removed || 0), 0);
    lines.push(`${files.length} files changed, +${added} -${removed}`);
  }
  const res = await plyfold.fetch("{{secret:webhook_url}}", { method: "POST", body: { text: lines.join("\n") } });
  if (!res.ok) throw new Error(`Slack answered ${res.status}: ${res.text.slice(0, 200)}`);
}
```

試す手順は次のとおりです。

1. プラグイン画面で「読み直す」を押します。
2. 「インストール済み」で行を開きます。「できること」に「hooks.slack.com に接続する」と出ます。
3. 「キー」の「設定」を押して、Webhook の URL を保存します。
4. git リポジトリのセッションでメッセージを送ります。ターンが終わると投稿されます。

この例は `git.changedFiles()` を呼ぶので、リポジトリを使わない会話では失敗して警告が出ます。

## 接続先を宣言する

`permissions` に `network:<host>` を書きます。ホストが 2 つあれば、2 つ書きます。

```json
"permissions": ["network:api.example.dev", "network:hooks.slack.com"]
```

書けるのは、小文字の公開 DNS 名です。次のものは断られます。

- `https://` やパス、ポートをつけたもの
- `*.example.com` のようなワイルドカード
- IP アドレス
- `localhost`、`.local`、`.internal`、`.lan`、`.home` などのローカルなホスト名

`api.example.dev` を宣言しても、`example.dev` やほかのサブドメインには接続できません。

宣言したホストは、インストール前の確認画面とプラグイン画面に「（ホスト名）に接続する」と出ます。

## キーを使う

トークンや Webhook の URL は、`secrets` に宣言して、使う人に入力してもらいます。スクリプトや `plugin.json` に直接書かないでください。

| キー | 内容 |
| --- | --- |
| `name` | 小文字の英字、数字、アンダースコアで 40 文字まで。アンダースコアでは始められません |
| `label` | 画面に出る名前。80 文字まで |
| `url` | 「取得先」で開くページ。`https://` のみ。省略できます |

16 個まで宣言できます。`secrets` を書くときは、`network:` の権限が 1 つ以上必要です。

スクリプトでは `{{secret:名前}}` と書きます。使える場所は、URL、ヘッダーの値、本文です。

```js
await plyfold.fetch("https://api.example.dev/items", {
  headers: { Authorization: "Bearer {{secret:token}}" },
});
```

- 値は、スクリプトがリクエストを渡したあとで Plyfold が埋めます。スクリプトからは読めません。
- 応答に値が含まれていたら `[secret]` に置き換わります。4 バイト未満の短い値は置き換わりません。
- 値が未設定のまま使うと、`fetch` は例外になります。
- 値は OS の資格情報ストアに、プラグインのフォルダーごとに保存されます。ID を真似た別のプラグインからは使えません。

パスワード以外の設定値も `secrets` で受け取れます。[ソース](/docs/plugins/sources)の例では、リポジトリの名前に使っています。

## fetch の使い方

```text
await plyfold.fetch(url, { method?, headers?, body? })
  → { status, ok, text, json }
```

- `method` は `GET`（既定）、`POST`、`PUT`、`PATCH`、`DELETE` です。
- `body` にオブジェクトを渡すと、JSON にして送ります。`Content-Type: application/json` もつきます。自分で書いた `Content-Type` があれば、そちらを使います。
- `ok` は、`status` が 200〜299 のとき `true` です。
- `json` は、応答を JSON として読んだ値です。読めなければ `null` です。

404 や 500 では例外になりません。`res.ok` を確かめてください。接続できないときや、時間切れ、宣言していないホストへのリクエストのときは例外になります。

## 上限

| 項目 | 上限 |
| --- | --- |
| 1 回の実行で送れるリクエスト | 20 件 |
| 1 件の待ち時間 | 15 秒 |
| 送る本文 | 256 KB |
| 受け取る応答 | 1 MB |
| ヘッダー | 32 個 |

リダイレクトは追いません。301 や 302 がそのまま `status` に入ります。移動先のホストを宣言して、最終的な URL を直接呼んでください。

`Host`、`Content-Length`、`Transfer-Encoding`、`Connection` のヘッダーは指定できません。

## 関連ページ

- [フック](/docs/plugins/hooks)
- [ソース](/docs/plugins/sources)
- [プラグインの権限と安全](/docs/plugins/permissions)
