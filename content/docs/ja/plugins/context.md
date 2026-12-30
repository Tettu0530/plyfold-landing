---
title: コンテキストの内訳
description: エージェントのコマンドの応答を読んで、コンテキストを何が占めているかを表示するプラグインの作り方です。
---

Plyfold の画面には、セッションが使っているコンテキストの合計が出ます。コンテキストの内訳を読むプラグインを足すと、その中身を種類ごとに見られます。schema 6 が必要です。

## 動き方

1. 使う人が入力欄のコンテキストの使用量を押して「内訳を見る」を選びます。
2. Plyfold が `command` に書いたスラッシュコマンドをエージェントに送ります。
3. エージェントの応答を `transform` の関数が読んで、内訳の行にまとめます。
4. Plyfold がその行を表示します。

このやり取りは会話にも利用量の集計にも残りません。ターンの実行中は使えません。30 秒以内に応答がなければ中止されます。

## 宣言を書く

Claude Code の `/context` を読む例です。フォルダーは `claude-context` です。

```json
{
  "schema": 6,
  "id": "claude-context",
  "name": "Claude Code context",
  "version": "0.1.0",
  "description": "Read what fills a Claude Code session's context window from its /context command",
  "context": [
    {
      "agents": ["claude"],
      "command": "/context",
      "transform": "context.js"
    }
  ]
}
```

| キー | 内容 |
| --- | --- |
| `agents` | 対象のエージェントの ID。1〜8 個。`claude`、`codex` など |
| `command` | 送るスラッシュコマンド。1 行で 80 バイトまで |
| `transform` | 応答を読む `.js` ファイル |

`context` には 8 個まで書けます。

> [!WARNING]
> `command` には、エージェントがモデルを呼ばずに応答するコマンドを選んでください。普通のプロンプトとして扱われるコマンドだと、「内訳を見る」を押すたびに利用量を消費します。

## 関数を書く

関数は `{ command, output }` を受け取ります。`output` は、エージェントの応答全体の文字列です。返す形は次のとおりです。

```js
function transform(input) {
  // input: { command, output }。output はエージェントの答え全体の文字列
  return {
    used: 45000,
    size: 400000,
    rows: [
      { id: "system_prompt", name: "System prompt", kind: "used", tokens: 2700 },
      { id: "free_space", name: "Free space", kind: "free", tokens: 322000 },
    ],
  };
}
```

| キー | 内容 |
| --- | --- |
| `used` | 使っているトークン数。省略できます |
| `size` | コンテキストの大きさ。棒の長さの基準です。省略すると、エージェントから受け取った大きさを使います |
| `rows[].name` | 行の名前。必須で、80 文字まで |
| `rows[].tokens` | トークン数。必須で、0 以上の数値 |
| `rows[].kind` | `used`、`free`、`buffer` のどれか。省略すると `used` |
| `rows[].id` | 決まった種類の ID。省略できます |

`buffer` は、エージェントが圧縮のために空けておく分です。`used`、`free`、`buffer` 以外の `kind` を指定した行は表示されません。行は 32 件までで、1 件もないと失敗になります。

表示は `used`、`buffer`、`free` の順です。`used` の中は、多いものから並びます。

## 決まった ID

次の `id` を使うと、行の名前が画面の言語で出ます。ほかの行には `name` がそのまま出ます。

| `id` | 日本語での表示 |
| --- | --- |
| `system_prompt` | システムプロンプト |
| `system_tools` | 組み込みツール |
| `mcp_tools` | MCP ツール |
| `mcp_instructions` | MCP の指示 |
| `custom_agents` | カスタムエージェント |
| `memory_files` | メモリファイル |
| `skills` | スキル |
| `messages` | 会話 |
| `free_space` | 空き |
| `autocompact_buffer` | 自動圧縮の予約 |
| `compact_buffer` | 圧縮の予約 |

## Claude Code の応答を読む

`/context` の応答は、種類ごとのトークン数の表を含む Markdown です。`context.js` では、その表を 1 行ずつ読みます。

```js
// Claude Code の /context の答えを読む。種類ごとのトークン数の表がある Markdown のレポート。
// Plyfold が知っている行には id をつけて、画面の言語で名前が出るようにする
const IDS = {
  "System prompt": "system_prompt",
  "System tools": "system_tools",
  "MCP tools": "mcp_tools",
  "MCP server instructions": "mcp_instructions",
  "Custom agents": "custom_agents",
  "Memory files": "memory_files",
  "Skills": "skills",
  "Messages": "messages",
  "Free space": "free_space",
  "Autocompact buffer": "autocompact_buffer",
  "Compact buffer": "compact_buffer",
};

// "724"、"2.7k"、"1.2M" をトークン数に直す
function tokens(text) {
  const m = /^([\d.]+)\s*([kKmM]?)$/.exec(text.trim());
  if (!m) return null;
  const n = parseFloat(m[1]);
  return Math.round(n * (m[2].toLowerCase() === "k" ? 1e3 : m[2].toLowerCase() === "m" ? 1e6 : 1));
}

function transform(input) {
  const text = input.output;
  const rows = [];
  const total = /\*\*Tokens:\*\*\s*([\d.]+[kKmM]?)\s*\/\s*([\d.]+[kKmM]?)/.exec(text);
  // 種類ごとの表。見出しのあとの最初の表を、表でない行が来るまで読む
  const start = text.indexOf("usage by category");
  if (start >= 0) {
    const lines = text.slice(start).split("\n").slice(1);
    let seen = false;
    for (const line of lines) {
      if (!line.startsWith("|")) {
        if (seen) break;
        continue;
      }
      seen = true;
      const cells = line.split("|").slice(1, -1).map((c) => c.trim());
      const count = cells.length >= 2 ? tokens(cells[1]) : null;
      // 見出しと区切りの行には数がない。deferred のツールはコンテキストに入っていない
      if (count === null || /\(deferred\)/i.test(cells[0])) continue;
      const id = IDS[cells[0]];
      const kind = id === "free_space" ? "free" : /buffer/i.test(cells[0]) ? "buffer" : "used";
      rows.push({ id, name: cells[0], kind, tokens: count });
    }
  }
  return { rows, used: total ? tokens(total[1]) : undefined, size: total ? tokens(total[2]) : undefined };
}
```

## 確かめる

1. プラグイン画面で「読み直す」を押します。
2. 対象のエージェントのセッションを開いて、1 回メッセージを送ります。
3. 入力欄のコンテキストの使用量を押して、「内訳を見る」を選びます。

「内訳を見る」が出ないときは、`agents` の ID がそのセッションのエージェントと合っているか確かめます。すでに開いているセッションでは、使用量の表示を一度閉じて開き直してください。

「内訳を読み取れませんでした」と出たら、続く文が理由です。エージェントの更新で応答の形式が変わると、行が見つからずに失敗します。

同じエージェントを対象にしたプラグインが 2 つあるときは、先に読まれたほうが使われます。

## 関連ページ

- [変換](/docs/plugins/transforms)
- [入力欄](/docs/sessions/composer)
- [プラグインのリファレンス](/docs/plugins/reference)
