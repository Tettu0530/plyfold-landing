---
title: config.toml
description: プロファイル、エージェント、MCP サーバー、日次上限を保存する config.toml の節とキーを、型、既定値、例つきでまとめました。
---

プロファイルの画面と、設定 → 「MCP」で決めた内容は、`config.toml` に保存されます。画面から変えると、ほかの節とコメントを残したまま書き換わります。

ファイルは Plyfold のデータフォルダーの直下にあります。設定 → 「情報」の「プロファイルの設定」からも開けます。OS ごとの場所は[設定とデータの保存場所](/docs/reference/data)で確認してください。ファイルがないときは、組み込みのエージェントだけを使います。

> [!NOTE]
> 0.x の間は、Plyfold を更新するとファイルの形式も変わることがあります。手で書き換える前に、ファイルをコピーして残しておいてください。

## 全体の形

| 節 | 内容 |
| --- | --- |
| `[agents.<id>]` | エージェントの起動方法 |
| `[profiles.<name>]` | プロファイル |
| `[[profiles.<name>.mcp]]` | そのプロファイルだけで使う MCP サーバー |
| `[[mcp]]` | すべてのプロファイルで使う MCP サーバー |
| `[daily_limits.<name>]` | 1 日の使用量の上限 |

仕事用の Claude Code のプロファイルに、1 日の上限を設定する例です。

```toml
[profiles.work]
agent = "claude"
label = "仕事用"
isolate = true

[profiles.work.keys]
ANTHROPIC_API_KEY = "keychain"

[daily_limits.work]
tokens = 2000000
```

> [!NOTE]
> API キーの値をこのファイルに書かないでください。`keys` に書くのは、キーをどこから読むかだけです。値はプロファイルの画面で入れると、OS の資格情報ストアに保存されます。

## `[agents.<id>]`

| キー | 型 | 既定 | 内容 |
| --- | --- | --- | --- |
| `command` | 文字列 | 必須 | 起動するコマンド |
| `args` | 文字列の配列 | `[]` | コマンドの引数 |
| `env` | テーブル | `{}` | 渡す環境変数 |
| `name` | 文字列 | なし | 画面に出す名前 |
| `config_dir_env` | 文字列 | なし | 設定フォルダーの場所を渡す環境変数の名前。`isolate` を使うには必要です。 |
| `key_envs` | 文字列の配列 | `[]` | キーが入る環境変数の名前。独自のキーや設定フォルダーを使うプロファイルには、シェルに設定されているこれらの値を渡しません。 |
| `registry_version` | 文字列 | なし | ACP Registry から追加したエージェントのバージョン。Plyfold が書き込みます。 |

```toml
[agents.my-agent]
name = "My Agent"
command = "my-agent"
args = ["acp"]
config_dir_env = "MY_AGENT_HOME"
key_envs = ["MY_AGENT_API_KEY"]
```

組み込みのエージェントは次の 4 つです。

| id | 起動コマンド | `config_dir_env` |
| --- | --- | --- |
| `claude` | `npx -y @agentclientprotocol/claude-agent-acp@0.119.2` | `CLAUDE_CONFIG_DIR` |
| `codex` | `npx -y @agentclientprotocol/codex-acp@2.15.0` | `CODEX_HOME` |
| `opencode` | `opencode acp` | `XDG_CONFIG_HOME` |
| `antigravity-acp` | `agy_acp_server` | `GEMINI_HOME` |

同じ id の節を書くと、組み込みの設定が丸ごと置き換わります。`command` だけを変えたいときも、`args`、`config_dir_env`、`key_envs` を省略せずに書いておきます。画面から追加する方法は[エージェントの追加](/docs/agents/add)にあります。

## `[profiles.<name>]`

名前に使えるのは英数字、`-`、`_` で、40 文字までです。エージェントと同じ名前は使えません。

| キー | 型 | 既定 | 内容 |
| --- | --- | --- | --- |
| `agent` | 文字列 | 必須 | 使うエージェントの id |
| `label` | 文字列 | なし | 画面に出す名前 |
| `isolate` | 真偽値 | `false` | 専用の設定フォルダー `profiles/<name>/` を使います。 |
| `config_dir` | 文字列 | なし | 既存の設定フォルダーを使います。絶対パスか `~/` から始まるパスを指定します。`isolate` の代わりに指定します。 |
| `command` | 文字列 | エージェントの値 | このプロファイルだけの起動コマンド。`~/` も使えます。 |
| `args` | 文字列の配列 | エージェントの値 | このプロファイルだけの引数 |
| `keys` | テーブル | `{}` | 環境変数の名前と、キーを読む場所 |
| `env` | テーブル | `{}` | 渡す環境変数。`{profile_dir}` はプロファイルのフォルダーに置き換わります。 |
| `files` | テーブル | `{}` | プロファイルのフォルダーに置くファイル。相対パスと中身を書きます。起動のたびに上書きされます。 |
| `links` | テーブル | `{}` | プロファイルのフォルダーに作るリンク。相対パスとリンク先を書きます。リンク先には `~/` も使えます。 |
| `default_mode` | 文字列 | なし | セッションを始めるときのモード |
| `fallback` | 文字列 | なし | 上限に達したときに切り替えるプロファイル。同じエージェントで、キーを使うものに限ります。 |
| `provider` | 文字列 | なし | プラグインが追加したプロバイダー |
| `mcp` | テーブルの配列 | `[]` | このプロファイルだけの MCP サーバー |

`files` と `links` は `isolate = true` のときだけ使えます。ファイルやリンクを作れるのはプロファイルのフォルダーの中だけです。Windows でリンクを作れないときは、ファイルをコピーします。

`keys` の値は次の 3 つの形で書きます。

| 書き方 | 読む場所 |
| --- | --- |
| `"keychain"` | 資格情報ストアの `<プロファイル名>/<変数名>` |
| `"keychain:<名前>/<変数名>"` | 資格情報ストアにある指定した項目 |
| `"env:<変数名>"` | Plyfold が起動したときの環境変数 |

`keychain` という名前ですが、Windows では資格情報マネージャー、Linux では Secret Service を使います。

```toml
[profiles.gateway]
agent = "claude"
label = "社内ゲートウェイ"
isolate = true
fallback = "work"

[profiles.gateway.keys]
ANTHROPIC_AUTH_TOKEN = "env:GATEWAY_TOKEN"

[profiles.gateway.env]
ANTHROPIC_BASE_URL = "https://gateway.example.com"

[profiles.gateway.links]
"CLAUDE.md" = "~/.claude/CLAUDE.md"
```

`keys`、`isolate`、`config_dir`、`files`、`links` のどれかを指定したプロファイルには、エージェントの `key_envs` にある変数をシェルから渡しません。

## `[[mcp]]`

どの接続方法でも、次の 2 つを書きます。

| キー | 型 | 内容 |
| --- | --- | --- |
| `name` | 文字列 | サーバーの名前。英数字、`.`、`-`、`_` で 40 文字までです。 |
| `transport` | 文字列 | `"stdio"`、`"http"`、`"sse"` のどれか |

`stdio` では次のキーを使います。

| キー | 型 | 内容 |
| --- | --- | --- |
| `command` | 文字列 | 絶対パスか、`PATH` にあるコマンドの名前 |
| `args` | 文字列の配列 | 引数 |
| `env` | テーブル | 秘密でない環境変数。値はそのままファイルに残ります。 |
| `env_keys` | 文字列の配列 | 秘密の環境変数の名前。値は資格情報ストアから読みます。 |

`http` と `sse` では次のキーを使います。

| キー | 型 | 内容 |
| --- | --- | --- |
| `url` | 文字列 | `https` の URL。`http` はこのパソコン上のサーバーにだけ使えます。 |
| `auth` | テーブル | 認証の方法。`kind` は `"none"`、`"bearer"`、`"headers"` のどれかです。`"headers"` では `header_names` にヘッダーの名前を並べます。 |

```toml
[[mcp]]
name = "issues"
transport = "stdio"
command = "npx"
args = ["-y", "example-mcp-server"]
env_keys = ["ISSUES_TOKEN"]

[[mcp]]
name = "docs"
transport = "http"
url = "https://mcp.example.com/mcp"
auth = { kind = "bearer" }
```

秘密の値は画面から入れて資格情報ストアに保存します。`PATH` や `NODE_OPTIONS` のように、プログラムの動きを変える環境変数は指定できません。

同じ名前のサーバーがプロファイルにもあれば、プロファイル側を使います。エージェントに渡せないサーバーがあっても、そのサーバーを除いてセッションは始まります。

## `[daily_limits.<name>]`

`<name>` にはプロファイルの名前を書きます。エージェントの id を書くと、既定のプロファイルの上限になります。

| キー | 型 | 内容 |
| --- | --- | --- |
| `tokens` | 正の整数 | 1 日のトークン数 |
| `cost` | テーブル | 1 日の費用。`amount` に正の数、`currency` に大文字 3 文字の通貨コードを書きます。 |

```toml
[daily_limits.claude]
cost = { amount = 10, currency = "USD" }
```

1 日の区切りは、使っているパソコンのタイムゾーンの日付です。

## よくあるエラー

| 表示 | 直し方 |
| --- | --- |
| 「設定ファイルの形式が不正です」 | 続きに出る内容を見て、TOML の書き方を直します。 |
| 「プロファイル '…' のエージェント '…' が定義されていません」 | `agent` の値を、組み込みの id か `[agents.<id>]` の id に合わせます。 |
| 「キーの取得元 '…' は不明です」 | `keys` の値を `keychain` か `env:` の形に直します。 |
| 「エージェント '…' は config_dir_env がないので isolate できません」 | エージェントの節に `config_dir_env` を書きます。 |
| 「設定ディレクトリは絶対パスか ~/ で始めてください」 | `config_dir` を絶対パスか `~/` から始まるパスに書き直します。 |

## 関連ページ

- [プロファイル](/docs/agents/profiles)
- [カスタムプロバイダー](/docs/agents/custom-providers)
- [MCP サーバー](/docs/agents/mcp-servers)
- [設定とデータの保存場所](/docs/reference/data)
