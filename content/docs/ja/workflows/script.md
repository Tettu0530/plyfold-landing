---
title: スクリプト API
description: ワークフローのスクリプトで使える関数、引数、戻り値と、型付きの結果、再試行、制限時間の使い方をまとめたリファレンスです。
---

ワークフローのスクリプトは、ふつうエージェントが書きます。許可の前に内容を読みたいときや、細かい動きを指定して頼みたいときに参照してください。

## スクリプトの形

スクリプトは JavaScript で、async 関数の中身として動きます。一番外側で `await` と `return` を使えます。

```js
plyfold.phase("Tests");
const results = await Promise.all(
  inputs.files.map((file) => plyfold.agent({ prompt: `Add tests for ${file}` })),
);
return { done: results.filter((r) => r.status === "done").length };
```

- `inputs` には、実行時に渡された値が入ります。
- `return` した値が結果になります。JSON に変換できる値を返します。
- `Promise.all` で並べると、同時に動かせる数まで一度に始まります。残りは順番を待ちます。
- ファイル、ネットワーク、タイマー、`require` は使えません。ファイルの読み書きやコマンドは、セッションか `plyfold.run` に任せます。
- `plyfold.agent` を一度も呼ばないスクリプトは受け付けられません。
- スクリプトが終わると、`await` していないセッションも止まります。

## 実行時の引数

エージェントは `run_workflow` というツールで、スクリプトと次の値を渡します。

| 引数 | 内容 | 既定 |
| --- | --- | --- |
| `script` | スクリプト。必須 | |
| `title` | 許可の画面などに出るタイトル | |
| `inputs` | スクリプトに渡す JSON | |
| `profile` | セッションごとに指定がないときに使うプロファイル | 頼んだセッションと同じ |
| `profiles` | 使ってよいプロファイルの一覧 | 制限なし |
| `concurrency` | 同時に動かす数。8 まで | 4 |
| `max_sessions` | セッションの総数。50 まで | 50 |
| `access` | `read_only`、`workspace_write`、`full_access` のどれか | `full_access` |
| `budget_tokens` | 全セッションで使ってよいトークン | 制限なし |
| `commands` | `plyfold.run` で走らせるコマンドの一覧 | なし |

`access` は、許可の画面の「サンドボックス」にあたります。「無制限」は人だけが選べるので、`access` に `unrestricted` を渡すと受け付けられません。

## セッションを動かす

### plyfold.agent

新しいセッションを始めて、ターンが終わるまで待ちます。

```js
const result = await plyfold.agent({
  prompt: "Add tests for src/date.ts",
  title: "date.ts",
  retries: 1,
  timeout_minutes: 30,
});
```

| 引数 | 内容 |
| --- | --- |
| `prompt` | 指示。必須。元の会話は見えないので、前提も書く |
| `profile` | 使うプロファイル |
| `title` | セッションのタイトル |
| `model`、`effort` | プロファイルで選べるモデルとエフォート |
| `workspace` | 作業する場所。次の表を参照 |
| `from` | 指定したセッションの作業の続きから始める |
| `schema` | 答えの形。[型付きの結果](#型付きの結果)を参照 |
| `retries` | 失敗したときに再試行する回数。0〜3、既定は 0 |
| `timeout_minutes` | 制限時間（分）。240 まで |

### 作業する場所

| `workspace` | 場所 | 編集 |
| --- | --- | --- |
| `"worktree"`（既定） | 専用の worktree。ワークフローを頼んだセッションがいまチェックアウトしているコミットから始まる | できる |
| `"shared"` | 頼んだセッションのフォルダー | できない |
| `"none"` | 空のフォルダー | できない |

`from` には、同じワークフローで始めて、ターンが終わったセッションの `session` を渡します。そのセッションのコミットしていない変更も引き継ぎます。`from` は `"worktree"` でだけ使えます。

`from` で始めた worktree では、引き継ぐ側と引き継がれる側のどちらかがコマンドを実行できるときだけ、[リポジトリの準備](/docs/git/repository-setup)が走ります。

```js
const draft = await plyfold.agent({ prompt: "Implement the CSV export described in docs/export.md" });
const tested = await plyfold.agent({ prompt: "Add tests for the CSV export", from: draft.session });
return { branch: tested.branch };
```

### 戻り値

| 項目 | 内容 |
| --- | --- |
| `session` | セッションの ID。`from` や `plyfold.reply` に渡す |
| `title`、`profile` | タイトルとプロファイル |
| `status` | `"done"`、`"failed"`、`"stopped"` のどれか |
| `text` | 最後の回答 |
| `data` | `schema` を渡したときの値。形式に合わなければ `null` |
| `branch` | 作業したブランチ |
| `changes` | 変更量。`files`、`added`、`removed` |
| `error` | 失敗した理由 |
| `notes` | 続行できたが起きていた問題。指定したモデルを選べなかった場合など |

セッションが失敗しても例外にはなりません。`status` を見て分岐します。例外になるのは、引数が誤っているとき、セッション数やトークンの上限に達したとき、ワークフローが止まったときです。

### plyfold.reply

ワークフローで始めたセッションに、続きの指示を送ります。会話と worktree はそのまま引き継がれます。戻り値は `plyfold.agent` と同じ形です。

```js
const first = await plyfold.agent({ prompt: "Refactor src/date.ts" });
const second = await plyfold.reply(first.session, "Now update the callers too");
return second.text;
```

3 つ目の引数に `{ schema }` を渡せます。`retries` と `timeout_minutes` は渡せません。

## 型付きの結果

`schema` を渡すと、答えを決まった形の値で受け取れます。Plyfold がセッションに JSON で答えるよう指示して、形を確かめてから `data` に入れます。

```js
const survey = await plyfold.agent({
  prompt: "List the modules that lack tests",
  workspace: "shared",
  schema: {
    type: "object",
    required: ["modules"],
    additionalProperties: false,
    properties: {
      modules: {
        type: "array",
        items: {
          type: "object",
          required: ["path"],
          properties: {
            path: { type: "string" },
            risk: { enum: ["low", "high"] },
          },
        },
      },
    },
  },
});
if (!survey.data) return { error: survey.error };

const results = await Promise.all(
  survey.data.modules.map((m) => plyfold.agent({ prompt: `Add tests for ${m.path}` })),
);
return results.map((r) => ({ title: r.title, status: r.status, branch: r.branch }));
```

使えるのは JSON Schema の一部です。

| キーワード | 内容 |
| --- | --- |
| `type` | `object`、`array`、`string`、`number`、`integer`、`boolean`、`null`。配列で複数も書ける |
| `properties`、`required` | オブジェクトの項目と、必須の項目 |
| `additionalProperties` | `false` にすると、書いていない項目を認めない |
| `items` | 配列の要素 |
| `enum` | 選べる値 |
| `description` | エージェントへの説明 |

答えが形に合わないときは、2 回まで聞き直します。それでも合わなければ、`status` が `"failed"`、`data` が `null` になって、`error` に合わなかった所が入ります。

## 再試行と制限時間

`retries` は、`status` が `"failed"` になるターンに効きます。たとえば、エージェントのエラー、異常終了、使用量の上限に達したときなどです。同じセッションと worktree で、エラーの内容を伝えて続きを頼みます。止められて `"stopped"` になったターンは再試行しません。

`timeout_minutes` は、最初のターンに、聞き直しと再試行を合わせた時間です。過ぎるとターンを止めて、`status` が `"stopped"` になります。

別のプロファイルでやり直したいときは、スクリプトで分岐します。プロファイル名は、自分の環境のものに置き換えてください。

```js
let result = await plyfold.agent({ prompt: inputs.task, profile: "claude", retries: 1 });
if (result.status === "failed") {
  result = await plyfold.agent({ prompt: inputs.task, profile: "codex" });
}
return { status: result.status, branch: result.branch };
```

## そのほかの関数

`plyfold.ask` と `plyfold.state` の例は、書き方を示すための一部分です。実際のスクリプトでは、`plyfold.agent` と組み合わせます。

### plyfold.run

`commands` に書いたコマンドを走らせて、結果を受け取ります。`commands` にあるものと同じ文字列を渡します。

```js
const fix = await plyfold.agent({ prompt: "Fix the failing date tests" });
let check = await plyfold.run("npm test", { session: fix.session });
if (check.status !== "passed") {
  await plyfold.reply(fix.session, `npm test failed:\n${check.output}`);
  check = await plyfold.run("npm test", { session: fix.session });
}
return { branch: fix.branch, tests: check.status };
```

この例を動かすには、`commands` に `["npm test"]` を渡します。

`session` を渡すと、そのセッションの worktree で走ります（対象セッションのターンが終わっている必要があります）。`session` を省くと、頼んだセッションのフォルダーで走ります。

| 戻り値の項目 | 内容 |
| --- | --- |
| `command` | 走らせたコマンド |
| `status` | `"passed"`、`"failed"`、`"timeout"` のどれか |
| `exit_code` | 終了コード |
| `output` | 出力の末尾 |
| `truncated` | 出力を切り詰めたかどうか |
| `duration_ms` | かかった時間（ミリ秒） |

### plyfold.ask

人に質問して、答えを待ちます。質問は一度に 1 つです。

```js
const target = await plyfold.ask({
  question: "Which API version should the clients move to?",
  options: ["v2", { label: "v3", description: "Needs Node 20" }],
  other: true,
});
```

| 引数 | 内容 |
| --- | --- |
| `question` | 質問の文 |
| `options` | 選択肢。文字列か `{ label, description }`。省くと自由に書いて答える |
| `multiple` | `true` にすると複数選べる |
| `other` | `true` にすると、選択肢のほかに自由に書ける |

戻り値は、選ばれたラベルか、書かれた文章です。`multiple` のときは配列になります。質問だけなら `plyfold.ask("...")` とも書けます。

### plyfold.state

スクリプトとセッションで値を共有します。

```js
await plyfold.state.set("api_version", "v3");
const version = await plyfold.state.get("api_version");
const all = await plyfold.state.get();
```

`get` は、キーを省くとすべての値を返します。`set` に `null` を渡すと、そのキーが消えます。同じキーに何度も書くと、最後の値が残ります。

ワークフローのセッションは、`workflow_state_get` と `workflow_state_set` というツールで同じ値を読み書きします。

### plyfold.phase と plyfold.log

- `plyfold.phase("Tests")`: 段階の名前をつけます。このあとに始めたセッションが、サイドパネルでその段階にまとまります。
- `plyfold.log("checked", 3)`: 「ログ」に 1 行書きます。値はいくつでも渡せます。

## 許可の前の検査

許可を求める前に、Plyfold がスクリプトを一度、仮の値で動かします。セッションもコマンドも始まりません。

検査では、`plyfold.agent` は `"done"` と空の `text` を返します。`schema` があれば、形に合う仮の値が `data` に入ります。`plyfold.run` は `"passed"`、`plyfold.ask` は最初の選択肢を返します。

`text` の中身を前提にした処理は、空の文字列で例外になると検査を通りません。値が必要なときは `schema` を使います。

## 関連ページ

- [ワークフローを動かす](/docs/workflows/run)
- [上限と安全の仕組み](/docs/workflows/limits)
- [Ultra ワークフロー](/docs/workflows/ultra)
