---
title: フック
description: ターンの終わりやマージの前などに動く処理の書き方です。全イベントで受け取る値と返せる値、使える呼び出しを説明します。
---

フックはセッションで何かが起きたときに動く JavaScript の関数です。schema 3 から使えます。`permission_request`、`pr_create`、`branch_status` には schema 5 が必要です。

## フックを書く

ターンが終わるたびに lint を実行して、問題があればエージェントに直してもらう例です。フォルダーは `lint-after-turn` です。

`plugin.json`:

```json
{
  "schema": 3,
  "id": "lint-after-turn",
  "name": "Lint after a turn",
  "version": "0.1.0",
  "description": "After a turn that changed files, run the repository's lint check and send any problems to the agent",
  "permissions": ["git:read", "checks:run", "session:prompt"],
  "hooks": [{ "on": "turn_end", "script": "turn-end.js" }]
}
```

`turn-end.js`:

```js
// ファイルが変わったターンのあとに、リポジトリの lint を実行する（「リポジトリ」の画面の「検証コマンド」のうち、
// "lint" を含む最初のもの）。出た問題はエージェントに送る。このフックが始めたターンではフックが動かないので、
// 繰り返しにはならない
async function handle(event) {
  const files = await plyfold.git.changedFiles();
  if (files.length === 0) return;
  const lint = (await plyfold.checks.commands()).find((c) => c.includes("lint"));
  if (!lint) return;
  const result = await plyfold.checks.run(lint);
  if (result.status === "passed") return;
  await plyfold.session.prompt(`\`${lint}\` reports problems after your changes in ${event.session.branch ?? "this session"}. Fix them:\n\n${result.output.slice(-6000)}`);
}
```

試すときは先に、ウィンドウの左端の「リポジトリ」を開きます。対象のリポジトリを選んで、「検証コマンド」に `npm run lint` などを入れておきます。

`changedFiles()` は、前のターンまでの変更も含めて返します。worktree のセッションでは始めた時点からの変更、元のフォルダーで作業するセッションでは未コミットの変更です。

> [!WARNING]
> `plyfold.session.prompt` は新しいターンを始めます。その分の利用量を消費します。

## スクリプトの決まり

- `function handle(event)` を宣言します。`async` にできます。
- 1 つのファイルで完結させます。`import`、`require`、タイマー、`console` は使えません。
- 同じファイルを複数のイベントに使えます。どのイベントかは `event.on` で見分けます。
- 使う操作の権限を `permissions` に書きます。書いていない操作を呼ぶと例外になります。
- 計算は一度に 2 秒まで、待ち時間を含めた全体は 15 分までです。

`hooks` には、イベントとスクリプトの組を並べます。

```json
"hooks": [
  { "on": "turn_end", "script": "hook.js" },
  { "on": "session_created", "script": "hook.js" }
]
```

## イベントの一覧

| `on` | 動くとき | 加わる値 | 返せる値 |
| --- | --- | --- | --- |
| `turn_end` | ターンがエラーなしで終わった | `stop_reason` | なし |
| `session_created` | セッションが作られた | なし | なし |
| `before_merge` | Plyfold がセッションのブランチをマージする直前 | `target` | `{ block }` |
| `compare_end` | 並列比較で 1 つを採用して終わった | `comparison` | なし |
| `permission_request` | エージェントがツールの許可を求めて待っている | `tool` | なし |
| `pr_create` | Plyfold が PR を作る直前 | `target` | `{ title?, body? }` |
| `branch_status` | Git ペインでブランチの状態を読み込む | なし | `{ state, label?, url? }` |

返せる値が「なし」のイベントでは、何を返しても無視されます。

## 受け取る値

すべてのイベントに `on` と `session` があります。

```json
{
  "on": "turn_end",
  "session": { "id": "s1a2…", "title": "Fix the parser", "profile": "claude", "agent": "claude",
               "branch": "plyfold/s1a2…", "repo": "plyfold" },
  "stop_reason": "end_turn"
}
```

`repo` はリポジトリのフォルダーの名前です。パスは渡りません。リポジトリを使わないセッションでは、`repo` と `branch` が `null` になります。元のフォルダーで作業するセッションでも、`branch` は `null` のことがあります。

### turn_end

`stop_reason` は、エージェントが返した終了理由です。普通に終わると `end_turn` です。途中で止めたターンでも動くことがあるので、完了したときだけ処理したいなら `event.stop_reason === "end_turn"` を確かめます。

次のターンでは動きません。

- エラーで終わった
- 利用上限に達した
- フックが `plyfold.session.prompt` で始めた

### compare_end

採用したセッションに対して動きます。

```text
comparison: {
  title,
  taken,        // 採用したセッションの ID
  runs: [{ session, profile, branch, files, added, removed, checks: [{ command, status }] }]
}
```

### permission_request

`tool` は `{ title, kind, subagent }` です。サブエージェントが許可を求めたときは `subagent` が `true` です。フックから許可や拒否はできません。自動で許可された操作では動きません。

## 値を返す

### マージを止める

`before_merge` の `target` は、リポジトリで今チェックアウトされているブランチです。`{ block: "理由" }` を返すと、マージが中止されます。画面にはプラグインの名前と理由が出ます。

```js
// main へは直接マージさせない例
function handle(event) {
  if (event.target === "main") return { block: "main には PR で入れてください" };
}
```

- 理由は 500 文字までです。空の文字列では止まりません。
- フックが例外を投げたり、時間切れになったりしたときは、マージが進みます。必ず止めたい条件では、エラーを自分で処理して `block` を返してください。
- 止められるのは Plyfold からのマージです。GitHub やターミナルでのマージは止められません。

### PR のタイトルと本文を決める

`pr_create` は `{ title, body }` を返せます。片方だけでもかまいません。`target` は `before_merge` と同じです。

```js
// タイトルの先頭にリポジトリの名前をつける例
function handle(event) {
  return { title: `[${event.session.repo}] ${event.session.title}` };
}
```

タイトルは 256 文字、本文は 60 KB で切られます。

複数のプラグインが返したときは、タイトルと本文のそれぞれについて、最初に返されたものを使います。並列比較の画面でタイトルや本文を書いてから PR を作るときも、フックの値が優先されます。

### Git ペインに状態を出す

`branch_status` は、CI の結果などを Git ペインに 1 行出すためのイベントです。

| キー | 内容 |
| --- | --- |
| `state` | `pass`、`fail`、`pending`、`neutral` のどれか。ほかの値だと行が出ません |
| `label` | 行に出す短い文。120 文字まで |
| `url` | 押すと開くページ。`https://` で始めます |

返した値は 60 秒間使い回されます。失敗したときは、行に理由が出ます。

## 使える呼び出し

| 呼び出し | 権限 | 返る値 |
| --- | --- | --- |
| `plyfold.git.changedFiles()` | `git:read` | `[{ path, added, removed, untracked, binary }]` |
| `plyfold.git.diffStat()` | `git:read` | `{ files, added, removed }` |
| `plyfold.checks.commands()` | `checks:run` | リポジトリに登録された検証コマンドの配列 |
| `plyfold.checks.run(command)` | `checks:run` | `{ command, status, exit_code, output, truncated, duration_ms }` |
| `plyfold.session.prompt(text)` | `session:prompt` | なし。セッションにメッセージを送ります |
| `plyfold.notify(title, body)` | `notify` | なし。OS の通知を出します |
| `plyfold.fetch(url, options)` | `network:<host>` | [外部サービスとの通信](/docs/plugins/services)で説明します |

どれも Promise を返すので、`await` をつけて呼びます。

- `checks.run` には、`checks.commands()` にあるコマンドをそのまま渡します。`status` は `passed`、`failed`、`timeout` のどれかです。10 分で打ち切られます。`output` には末尾の 32 KB が入ります。すべてのフックを合わせて、同時に実行できるのは 2 つまでです。
- `session.prompt` の文は 32 KB までです。空の文字列は送れません。
- `notify` の `title` は 120 文字、`body` は 500 文字までです。`title` は必須です。Plyfold のウィンドウがアクティブな間は、通知が出ません。

リポジトリを使わないセッションでは、`git` の呼び出しと `checks.run` が例外になります。

## 動く順番と失敗

1 つのイベントに複数のフックがあると、1 つずつ順に動きます。自分で入れたプラグインが先で、許可したリポジトリのプラグインがあとです。

フックが失敗すると、セッションに警告が出ます。フックの失敗でセッションやマージが止まることはありません。途中の値を見たいときは、`throw new Error(JSON.stringify(event))` のように例外を投げると、警告に内容が出ます。

## 関連ページ

- [外部サービスと通信する](/docs/plugins/services)
- [プラグインの権限と安全](/docs/plugins/permissions)
- [プラグインのリファレンス](/docs/plugins/reference)
- [リポジトリの設定](/docs/git/repository-setup)
