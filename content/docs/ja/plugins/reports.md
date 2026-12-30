---
title: レポート
description: テストや lint の出力を読んで、成功と失敗の件数を並列比較の検証結果に出すプラグインの作り方を説明します。
---

レポートは検証コマンドの出力から件数と失敗の一覧を取り出します。結果は並列比較でコマンドの横に出ます。schema 2 が必要です。

検証コマンドそのものは、使う人が「リポジトリ」の画面で登録します。[比較結果の検証](/docs/compare/verify)を見てください。

## レポートを書く

`cargo test` の出力を読む例です。フォルダーは `cargo-test-report` です。

`plugin.json`:

```json
{
  "schema": 2,
  "id": "cargo-test-report",
  "name": "cargo test report",
  "version": "0.1.0",
  "description": "Count passed, failed and ignored tests from cargo test output, with each failure",
  "permissions": [],
  "reports": [
    {
      "id": "cargo-test",
      "name": "cargo test",
      "commands": ["cargo test", "cargo nextest run"],
      "transform": "cargo-test.js"
    }
  ]
}
```

`cargo-test.js`:

```js
// `cargo test` の出力の末尾を読む。テストのバイナリごとの "test result" の行と、失敗したテストの panic を拾う
function transform(input) {
  let passed = 0, failed = 0, skipped = 0;
  for (const m of input.output.matchAll(/test result: \w+\. (\d+) passed; (\d+) failed; (\d+) ignored/g)) {
    passed += Number(m[1]);
    failed += Number(m[2]);
    skipped += Number(m[3]);
  }
  const failures = [];
  for (const m of input.output.matchAll(/---- (\S+) stdout ----\n[\s\S]*?panicked at ([^:\n]+):(\d+):\d+:\n([^\n]*)/g)) {
    failures.push({ name: m[1], file: m[2], line: Number(m[3]), message: m[4] });
  }
  return { passed, failed, skipped, failures };
}
```

## どのコマンドの出力を読むか

`commands` には、対象にしたいコマンドを 1〜8 個書きます。1 つは 200 バイトまでです。登録された検証コマンドと同じか、その先頭と一致すれば出力を読みます。

| 検証コマンド | `cargo test` と一致するか |
| --- | --- |
| `cargo test` | する |
| `cargo test -p core` | する |
| `cd crates && cargo test` | する。先頭の `cd <フォルダー> &&` は飛ばします |
| `cargo tests` | しない |

`npm test` のようなスクリプト名で登録されていると、中で `cargo test` が動いていても一致しません。その名前も `commands` に足してください。

複数のレポートが一致するときは、最初に見つかった 1 つだけが使われます。自分で入れたプラグインが先です。

## 受け取る値

| キー | 内容 |
| --- | --- |
| `command` | 実行したコマンド |
| `exit_code` | 終了コード。ないときは `null` |
| `output` | 出力の末尾 |
| `files` | `files` に書いたファイルの中身。キーは書いたとおりのパス |

長い出力は末尾だけが届きます。まとめの行が最後に出る形式だと読みやすくなります。

## 結果のファイルを読む

JUnit XML のように、結果をファイルに書くツールもあります。そのときは `files` にパスを書きます。

```json
"files": ["target/junit.xml"]
```

```js
const xml = input.files["target/junit.xml"];
```

- セッションのフォルダーから見たパスで、8 個まで書けます。
- 値は文字列です。ファイルがない、1 MB を超える、フォルダーの外にある、のどれかなら `null` です。

前回の実行で残ったファイルも読まれます。検証コマンドのほうで、毎回作り直すようにしてください。

## 返す形

```text
{ passed, failed, skipped?, failures?: [{ name, message?, file?, line? }] }
```

`passed` と `failed` は 0 以上の整数で、必ず返します。`failures` は 200 件までです。`name` がないものは飛ばされます。

レポートは検証の成功と失敗の判定を変えません。判定はコマンドの終了状態で決まります。時間切れや中断のときは、レポートは動きません。

## 確かめる

レポートの関数が失敗しても、画面には何も出ません。検証結果は、レポートがないときと同じ表示になります。先に Node で試してください。

1. コマンドの出力をファイルに保存します。

   ```sh
   cargo test > out.txt 2>&1
   ```

2. `cargo-test.js` の末尾に、次の行を一時的に足します。

   ```js
   console.log(transform({ command: "cargo test", exit_code: 0, output: require("fs").readFileSync("out.txt", "utf8"), files: {} }));
   ```

3. `node cargo-test.js` を実行して、件数を確かめます。
4. 足した行と `out.txt` を消して、プラグイン画面で「読み直す」を押します。
5. 並列比較で「検証を実行」を押します。

## 関連ページ

- [検証コマンド](/docs/compare/verify)
- [変換](/docs/plugins/transforms)
- [リポジトリの設定](/docs/git/repository-setup)
