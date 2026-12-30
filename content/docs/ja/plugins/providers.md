---
title: プロバイダー
description: API サービスをプロバイダーとして足す方法です。エンドポイント、モデルの一覧、利用状況の読み取り方を説明します。
---

プロバイダーを足すと、プロファイルを作る画面で API サービスを選べるようになります。使う人はベース URL を自分で調べずに済みます。schema 1 から使えます。

使われるのは、自分で入れたプラグインのプロバイダーだけです。リポジトリに置いたプラグインでは増えません。

## プロバイダーを書く

```json
{
  "schema": 1,
  "id": "example-api",
  "name": "Example API",
  "version": "0.1.0",
  "permissions": [],
  "providers": [
    {
      "id": "example-api",
      "name": "Example API",
      "icon": "icon.svg",
      "key": { "prefix": "ex_", "url": "https://example.dev/keys" },
      "endpoints": {
        "anthropic": "https://api.example.dev",
        "openai": "https://api.example.dev/v1"
      },
      "models": { "url": "https://api.example.dev/v1/models", "list": "/data", "id": "/id" },
      "usage": {
        "url": "https://api.example.dev/usage",
        "plan": "/plan",
        "windows": [{ "minutes": 300, "used_percent": "/used_5h", "resets_at": "/resets_5h" }]
      }
    }
  ]
}
```

この例を試すときは、`icon.svg` も同じフォルダーに置いてください。`icon` に書いたファイルがないと読み込めません。アイコンが要らなければ、`icon` の行を消します。

| キー | 内容 |
| --- | --- |
| `id` | 小文字の英字、数字、ハイフン。選んだプロバイダーとして、プロファイルにこの値が保存されます。公開したあとは変えないでください |
| `name` | 画面に出る名前。80 文字まで |
| `icon` | SVG ファイル。64 KB まで。省略できます |
| `key.prefix` | キーの先頭の文字。入力欄に目安として出ます |
| `key.url` | 「キーを取得」で開くページ |
| `endpoints` | API の種類ごとのベース URL。1 つ以上が必要です |
| `models` | モデルの一覧の読み方。省略できます |
| `usage` | 利用状況の読み方。省略できます |

URL はすべて `https://` で始めます。

## エンドポイント

| 種類 | 使うエージェント | 必要な API |
| --- | --- | --- |
| `anthropic` | Claude Code | Messages API |
| `openai` | Codex | Responses API |
| `openai` | OpenCode | Chat Completions |

`endpoints` に書いていない種類を使うエージェントでは、プロバイダーの選択肢に出ません。

`openai` を 1 つ書くと、Codex と OpenCode の両方の選択肢に出ます。両方の API に対応しているか、公開する前に確かめてください。

## モデルの一覧

`models` を書くと、プロファイルの「モデル」の欄に候補が出ます。Plyfold は `url` から応答を取得して、次の場所から値を取り出します。場所は JSON Pointer（`/data` のように `/` で始まる書き方）で指定します。

| キー | 指すもの |
| --- | --- |
| `list` | 応答の中の、モデルの配列。必須 |
| `id` | 配列の 1 件の中の、モデルの ID。必須 |
| `name` | 1 件の中の、表示名。省略できます |
| `efforts` | 1 件の中の、推論の強さの配列。省略できます |

たとえば次の応答なら、`list` は `/data`、`id` は `/id` です。

```json
{ "data": [{ "id": "example-large" }, { "id": "example-small" }] }
```

読むのは 500 件までです。一覧にないモデルの名前も、手で入力できます。

## 利用状況

`usage` を書くと、プロファイルの利用状況に、使った割合とリセットの時刻が出ます。

| キー | 内容 |
| --- | --- |
| `plan` | プラン名の場所。省略できます |
| `windows` | 上限の期間。1〜8 個 |
| `windows[].minutes` | 期間の長さ（分）。5 時間なら `300`。省略できます |
| `windows[].name` | 期間の名前。省略できます |
| `windows[].used_percent` | 使った割合の場所。値は 0〜100 |
| `windows[].resets_at` | リセットの時刻の場所。省略できます |

`minutes` と `name` には値を直接書きます。`plan`、`used_percent`、`resets_at` には JSON Pointer を書きます。

時刻は、エポック秒、エポックミリ秒、RFC 3339 のどれでも読めます。割合が応答にそのまま入っていないときは、[変換](/docs/plugins/transforms)で計算します。

## リクエストの送り方

- `Authorization: Bearer <キー>` をつけて GET で取得します。
- 15 秒で打ち切ります。
- 応答は 1 MB までの JSON です。

キーは、使う人がプロファイルに入力したものです。モデルの一覧や利用状況を読めなくても、セッションは使えます。

## プロファイルで選ぶ

1. プラグイン画面で「読み直す」を押します。
2. 「プロファイル」を開いて、対応するエージェントのプロファイルを追加します。
3. 「認証」で「カスタムプロバイダー」を選びます。
4. 「プロバイダー」で、足したプロバイダーを選びます。「ベース URL」が自動で入力されて、書き換えられなくなります。
5. キーを入れます。「モデル」の欄の下に件数が出れば、一覧を読めています。
6. 保存して、接続テストの「テスト」を押します。短いリクエストが 1 回送られます。

実際に公開しているプロバイダーの例は、[OpenKodo のプラグイン](https://github.com/Tettu0530/plyfold-plugins/tree/main/plugins/openkodo)にあります。

## 関連ページ

- [変換](/docs/plugins/transforms)
- [カスタムプロバイダー](/docs/agents/custom-providers)
- [使用量と上限](/docs/agents/usage-limits)
