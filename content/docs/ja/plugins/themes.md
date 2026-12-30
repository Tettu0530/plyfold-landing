---
title: テーマ
description: アプリ全体の配色をプラグインで足す方法です。必須の 5 色、残りの色の決まり方、読みやすさの条件を説明します。
---

テーマは色の一覧だけでできています。CSS もスクリプトも書きません。schema 7 が必要です。

足したテーマは、設定の「外観」にある「テーマ」に、最初からあるものと並んで出ます。使えるのは、自分で入れたプラグインのテーマだけです。リポジトリのプラグインは、アプリの見た目を変えられません。

## 5 色で作る

`vivid-themes` というフォルダーを作って、`plugin.json` を書きます。

```json
{
  "schema": 7,
  "id": "vivid-themes",
  "name": "Vivid themes",
  "version": "0.1.0",
  "themes": [
    {
      "id": "aubergine",
      "name": "Aubergine",
      "scheme": "dark",
      "colors": {
        "background": "#1c1024",
        "foreground": "#f6ecfb",
        "card": "#28182f",
        "muted": "#3b2547",
        "muted_foreground": "#bda6c9"
      }
    }
  ]
}
```

| キー | 内容 |
| --- | --- |
| `id` | 小文字の英字、数字、ハイフン。選んだテーマは、この値とプラグインの `id` で保存されます |
| `name` | 画面に出る名前。40 文字まで |
| `scheme` | `dark` か `light`。ウィンドウの枠と、省略した色の補い方が決まります |
| `colors` | 色の一覧。上の 5 色は必須です |

1 つのプラグインに 16 個まで入れられます。

## 色を足す

残りの色は書いた色か Plyfold の色から補われます。変えたいものだけ足してください。

```json
{
  "id": "tangerine",
  "name": "Tangerine",
  "scheme": "light",
  "colors": {
    "background": "#fff3e6",
    "foreground": "#33180a",
    "card": "#ffe3c7",
    "popover": "#fffaf4",
    "sidebar": "#ffd6ad",
    "muted": "#ffd0a1",
    "muted_foreground": "#6e4022",
    "border": "#b4500038",
    "input": "#b450005c",
    "primary": "#bf3d00",
    "primary_foreground": "#ffffff",
    "focus": "#bf3d00",
    "syntax_keyword": "#a02c00",
    "syntax_string": "#2f5a10",
    "syntax_constant": "#7a2f7a",
    "syntax_function": "#1a3fb8"
  }
}
```

色は `#rrggbb` で書きます。透明度をつけた `#rrggbbaa` は、`border` と `input` だけで使えます。`red` のような色の名前や `rgb()` は使えません。

## 色の一覧

| 色 | 使う場所 | 省略したとき |
| --- | --- | --- |
| `background` | ウィンドウの背景 | 必須 |
| `foreground` | 文字 | 必須 |
| `card` | カードなど、一段上の面 | 必須 |
| `muted` | 強調した面 | 必須 |
| `muted_foreground` | 補助の文字 | 必須 |
| `popover` | メニューとダイアログ | `card` |
| `sidebar` | サイドバー、タイトルバー、ステータスバー | `card` |
| `border` | 線 | `foreground` の 15% |
| `input` | 入力欄の枠 | `foreground` の 25% |
| `primary` | 主なボタン | `foreground` |
| `primary_foreground` | 主なボタンの文字 | `background` |
| `hover` | ポインターが乗った面 | `muted` |
| `focus` | フォーカスの枠 | `muted_foreground` |
| `terminal` | ターミナルの背景 | `background` |
| `command` | 入力欄のスラッシュコマンド | Plyfold の色 |
| `working` | 実行中などの状態、追加された行 | Plyfold の色 |
| `permission` | 許可待ちの状態 | Plyfold の色 |
| `stalled` | 応答が止まっている状態 | Plyfold の色 |
| `error` | エラーの状態、削除された行 | Plyfold の色 |
| `syntax_keyword`、`syntax_string`、`syntax_constant` | コードのキーワード、文字列、定数 | Plyfold の色 |
| `syntax_function`、`syntax_parameter` | コードの関数、引数 | `foreground` |
| `syntax_comment`、`syntax_punctuation` | コードのコメント、記号 | `muted_foreground` |

「Plyfold の色」は、`scheme` に合わせてダーク用かライト用が選ばれます。

`working` は緑、`permission` は黄、`stalled` はオレンジ、`error` は赤の系統にしてください。セッションの状態は、この色で見分けます。

## 読みやすさの条件

許可の確認やエラーが背景に埋もれないように、コントラスト比（WCAG）が足りないテーマは読み込まれません。

| 文字 | 重なる面 | 必要な比 |
| --- | --- | --- |
| `foreground` | `background`、`card`、`popover`、`sidebar`、`muted`、`hover` | 4.5 |
| `foreground` | `terminal` | 4.5 |
| `primary_foreground` | `primary` | 4.5 |
| `muted_foreground`、`command`、`working`、`permission`、`stalled`、`error` | `background`、`card`、`popover`、`sidebar`、`muted`、`hover` | 3 |
| `syntax_` で始まる色 | `background`、`card` | 3 |

省略して補われた色も調べます。`muted` を明るくしすぎると、書いていない `error` が理由で断られることもあります。エラーの理由には、比が足りない色の組み合わせと今の比が出ます。

1 つのテーマに問題があると、同じプラグインのほかのテーマやコマンドも読み込まれません。

## 色を試す

1. プラグイン画面で「読み直す」を押します。「インストール済み」で行を開くと、見本が出ます。
2. 設定の「外観」でテーマを選びます。
3. `plugin.json` の色を直して、もう一度「読み直す」を押します。使用中のテーマなら、色がすぐに変わります。

ボタンや差分、ターミナル、許可の確認など、色の違う場所をひととおり開いて見てください。

使用中のテーマのプラグインを削除したり、読み込めなくなったりすると、表示はダークになります。設定には「このテーマのプラグインを読み込めないため、ダークで表示しています」と出ます。

## 関連ページ

- [最初のプラグインを作る](/docs/plugins/first)
- [まとめて配る](/docs/plugins/share)
- [設定](/docs/reference/settings)
