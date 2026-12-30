---
title: 変換
description: プロバイダーの応答を JavaScript の関数で変換して、モデルの一覧や利用状況として取り出す方法を説明します。
---

変換は応答を Plyfold が読める形に直す小さな関数です。割合を金額から計算したいときや、一覧から一部のモデルだけを出したいときに使います。schema 2 が必要です。

値の場所を指すだけで足りるなら、[プロバイダー](/docs/plugins/providers)の JSON Pointer で書けます。

## 利用状況を計算する

`plugin.json` の `schema` を `2` にして、`usage` に `transform` を書きます。`windows` は要りません。

```json
"usage": { "url": "https://api.example.dev/usage", "transform": "usage.js" }
```

`usage.js` をプラグインのフォルダーに置きます。

```js
// usage.js
function transform(response) {
  return {
    plan: response.tier,
    windows: [{ minutes: 300, used_percent: (response.spent / response.cap) * 100, resets_at: response.reset }],
  };
}
```

リクエストは Plyfold が送ります。関数に渡るのは、応答を JSON として読んだ値だけです。キーやヘッダーは渡りません。

## モデルの一覧を選り分ける

`models` にも同じように `transform` を書けます。`list` と `id` は要りません。

```json
"models": { "url": "https://api.example.dev/v1/models", "transform": "models.js" }
```

```js
// models.js: チャットに使えるモデルだけを出す例
function transform(response) {
  return response.data
    .filter((m) => m.type === "chat")
    .map((m) => ({ id: m.id, name: m.display_name }));
}
```

この `type` と `display_name` は説明用の名前です。使うサービスの応答に合わせてください。

## 返す形

| 書く場所 | 返す値 |
| --- | --- |
| `models` | `[{ id, name?, efforts? }]` |
| `usage` | `{ plan?, windows: [{ minutes?, name?, used_percent, resets_at? }] }` |

`?` がついたものは省略できます。

- `used_percent` は数値で返します。0〜100 の外の値は、0 か 100 に丸められます。
- `resets_at` は、エポック秒、エポックミリ秒、RFC 3339 の時刻です。
- 形の合わない 1 件は飛ばされます。
- モデルは 500 件、`windows` は 8 件までです。

全体の形が違うときは失敗です。`models` なら配列、`usage` なら `windows` という配列を持つオブジェクトを返してください。

## スクリプトの決まり

- 関数の名前は `transform` です。同期の関数として書きます。
- 1 つのファイルで完結させます。`import` と `require` は使えません。
- `console`、タイマー、`fetch`、`plyfold` はありません。
- ファイルは 64 KB まで、計算は 2 秒まで、メモリは 32 MB までです。

同じ決まりが[レポート](/docs/plugins/reports)と[コンテキストの内訳](/docs/plugins/context)の関数にもあてはまります。

## 確かめる

変換は普通の JavaScript なので、Node で先に試せます。ファイルの末尾に、仮の応答を渡す行を一時的に足します。

```js
console.log(transform({ tier: "Pro", spent: 3, cap: 12, reset: 1790000000 }));
```

```sh
node usage.js
```

`used_percent` が `25` になれば正しく動いています。Plyfold には `console` がないので、足した行は消してから読み直してください。

`models` の変換が失敗すると、プロファイルの「モデル」の欄の下に「モデル一覧を取得できません」と理由が出ます。`usage` の変換が失敗すると、利用状況に「プラグインで利用上限を取得できませんでした」と理由が出ます。

## 関連ページ

- [プロバイダー](/docs/plugins/providers)
- [レポート](/docs/plugins/reports)
- [プラグインのリファレンス](/docs/plugins/reference)
