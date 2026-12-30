---
title: スラッシュコマンド
description: プロンプトのひな形をスラッシュコマンドとして足す方法です。使える変数と、名前が重なったときの動きも説明します。
---

コマンドは Markdown で書いたプロンプトのひな形です。schema 1 から使えます。スクリプトも権限も要りません。

## コマンドを書く

例として、リリースノートの下書きを頼む `/release-notes` を作ります。フォルダーは `release-notes` です。

`plugin.json`:

```json
{
  "schema": 1,
  "id": "release-notes",
  "name": "Release notes",
  "version": "0.1.0",
  "description": "Draft release notes from the commits since a tag",
  "permissions": [],
  "commands": [
    {
      "name": "release-notes",
      "description": "Draft release notes since a tag",
      "hint": "[tag]",
      "prompt": "prompts/release-notes.md"
    }
  ]
}
```

`prompts/release-notes.md`:

```markdown
Draft release notes for the work on branch {{branch}} in {{cwd}}.

Read the commits since {{args}} (or since the latest tag when none is given) and group the user-visible changes
under Added, Changed and Fixed. Leave out refactors and tests. Write one short line per change.
```

| キー | 内容 |
| --- | --- |
| `name` | `/` のあとに入力する名前。小文字の英字、数字、ハイフンで、64 文字まで |
| `description` | 一覧に出る説明。省略できます |
| `hint` | 名前の横に薄く出る、引数の目安。省略できます |
| `prompt` | ひな形のファイル。UTF-8 で 64 KB まで |

`commands` には、いくつでも並べられます。同じ `name` は 2 回使えません。

## 変数

| 変数 | 入る値 |
| --- | --- |
| `{{args}}` | コマンド名のあとに入力した文字すべて。前後の空白は除きます |
| `{{cwd}}` | セッションのフォルダー |
| `{{branch}}` | 今のブランチ。なければ空 |
| `{{profile}}` | セッションのプロファイルの名前 |

変数は文字をそのまま置き換えるだけです。条件分岐や計算は書けません。引数がないときのことは、例のように文で書いておきます。

表にない名前を `{{ }}` で囲むと、プラグイン全体が「読み込めません」の状態になります。`{{` という文字そのものをひな形に書く方法はありません。

## 使ってみる

1. プラグイン画面で「読み直す」を押します。
2. セッションの入力欄で `/` を入力します。エージェントのコマンドの後ろに、追加したコマンドがプラグインの名前つきで並びます。
3. `/release-notes v0.2.0` のように入力して送ります。

会話には、変数を埋めたあとの文が残ります。エージェントには普通のメッセージとして届くので、プラグインから来たことは伝わりません。入力欄に添付したものも一緒に送られます。

プラグインのコマンドが使えるのは、すでに始まっているセッションだけです。新しいセッションの最初のメッセージでは、一覧に出ません。

## 名前が重なるとき

- エージェントに同じ名前のコマンドがあると、エージェントのものが使われます。プラグインのコマンドは一覧に出ません。
- Plyfold にも `/clear`、`/handoff`、`/ultra-workflow`、`/cd` があります。これらが使えるセッションでは、同じ名前のプラグインのコマンドは一覧に出ません。
- 2 つのプラグインに同じ名前があると、先に読まれたほうが使われます。自分で入れたプラグインが先で、その中ではフォルダーの名前の順です。

エージェントの更新で同じ名前が増えることもあります。`review` のような一般的な語より、`team-review` のように用途がわかる名前が安全です。

## 関連ページ

- [最初のプラグインを作る](/docs/plugins/first)
- [入力欄](/docs/sessions/composer)
- [フック](/docs/plugins/hooks)
