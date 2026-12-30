---
title: 画面のないマシンで動かす
description: Plyfold Server を Linux に入れて、スマホやほかのパソコンから使う方法です。自動起動、端末の承認、キーの保存先、できないことを説明します。
---

Plyfold Server は画面なしで動く Plyfold です。自分の Linux マシンに入れておくと、[スマホ](/docs/remote/use)や[つないだパソコン](/docs/remote/computers)から、そこでセッションを動かせます。Plyfold の開発元が運用するサービスではありません。通信には [Plyfold Remote](/docs/remote/setup)（ベータ版）を使います。

Mac ではふだんのアプリをそのまま使えます。

## 必要なもの

- x64 か ARM64 の Linux。glibc 2.35 以降が必要です（Ubuntu 22.04、Debian 12、Fedora 36 など）。デスクトップ環境と root は要りません。
- `git` と、使いたいエージェント。サーバーを動かすユーザーでログインを済ませます。
- [Tailscale](https://tailscale.com)。スマホやパソコンと同じアカウントでログインします。MagicDNS と HTTPS 証明書も tailnet の設定で有効にしておきます。

サーバーを動かすユーザーには Tailscale の共有の設定（`tailscale serve`）を変える許可が必要です。次を 1 度実行しておきます。

```sh
sudo tailscale set --operator=$USER
```

## インストールして動かす

SSH などで、サーバーを動かすユーザーとして直接ログインします。`su` や `sudo` で切り替えたユーザーでは自動起動を登録できません。

```sh
curl -fsSL https://raw.githubusercontent.com/Tettu0530/plyfold/main/install.sh | sh -s -- server
plyfold server install
```

1 行目はダウンロードしたファイルを `SHA256SUMS.txt` と照合してから、`~/.local/share/plyfold-server` に入れます。`~/.local/bin` にはリンクが作られます。

2 行目はサーバーを systemd のユーザーサービスとして登録します。サーバーはマシンと一緒に起動して、異常終了したときも起動し直します。ログアウト後も動かすのに別のコマンドが必要なときは、そのコマンドが表示されます。

登録せずに動かすなら、`plyfold server run` を使います。<kbd>Ctrl</kbd><kbd>C</kbd> で止まります。

## 端末を追加する

1. サーバーのターミナルで `plyfold server pair` を実行します。アドレス、QR コード、6 桁のコードが出ます。
2. スマホなら、QR コードを読み取ってホーム画面に追加します。追加したアイコンから開いて、コードを入れます。パソコンなら、「端末を追加」の「パソコン」でアドレスとコードを入れます。
3. サーバーのターミナルに承認の確認が出ます。自分の端末だと確かめてから答えます。

コードを入れただけでは使えません。承認するまで、端末は待ったままです。スマホにはできることを 3 段階から選びます。フルアクセスを選ぶと、もう一度確認が出ます。

| コマンド | 内容 |
| --- | --- |
| `plyfold server status` | つながり方とキーの保存先を表示する |
| `plyfold server devices` | 端末の一覧を表示する |
| `plyfold server approve <id>` | 待っている端末を承認する。スマホの権限を変えるときにも使う |
| `plyfold server remove <id>` | 端末の登録を解除する |

端末ごとの権限は[スマホの準備](/docs/remote/setup#権限を選ぶ)で説明しています。

## スマホで選べるフォルダーを足す

スマホの新しいセッションには、これまでにセッションで使ったフォルダーが出ます。初めて使うフォルダーはサーバーで追加しておきます。

```sh
plyfold server repo add <フォルダー>
plyfold server repo list
plyfold server repo remove <フォルダー>
```

Git の設定がプログラムを実行するリポジトリでは、追加する前に信頼するかを聞かれます。`remove` は一覧から外すだけで、フォルダーは消しません。

## プロファイルとキーを設定する

プロファイルとエージェントは、データフォルダーの [`config.toml`](/docs/reference/config) に書きます。既定の場所は `~/.local/share/plyfold/` です。書き換えたら、サーバーを再起動します。

キーは次のコマンドで保存します。値はターミナルで聞かれて、入力しても画面には出ません。

```sh
plyfold keys set work/ANTHROPIC_API_KEY
```

つないだパソコンからは、サーバーのプロファイルとキーを変えられません。

> [!WARNING]
> サーバーの起動時に Secret Service を使えないと、キーはデータフォルダーの `keys/keys.json` に保存されます。このファイルは**暗号化されません**。ほかのユーザーには読めませんが、root、バックアップ、同じユーザーで動くプログラムからは読めます。

いまの保存先は `plyfold server status` で確かめられます。`keys.json` は 1 度できると使われ続けます。Secret Service に戻すときは、中のキーを削除します。

## サーバーでは使えないもの

- **[タスクのキュー](/docs/sessions/queue):** 動かすのはアプリのウィンドウです。サーバーは、待っているタスクを始めません。
- **データフォルダーの共有:** 1 つのデータフォルダーを使える Plyfold は、アプリとサーバーを合わせて 1 つだけです。同じマシンで両方を動かすときは、サーバーの `--state-dir` で別のフォルダーを指定します。

次の操作はスマホではできません。つないだパソコンか、サーバーで行います。

- リポジトリを信頼する。`plyfold server repo add` でも信頼できます。
- 長くてスマホに全文が出ないコマンドを許可する。スマホでは拒否だけができます。
- ワークフローの権限を「無制限」に上げる、サイドチャットとレビュアーを使う。

## 更新する、止める

アプリの中からは更新できません。インストールの 1 行目をもう一度実行してから、サーバーを再起動します。再起動するまでは、前のバージョンが動き続けます。

```sh
systemctl --user restart plyfold-server
```

> [!WARNING]
> 再起動すると、実行中のエージェント、ターミナル、コマンドは止まります。作業が終わってから実行してください。

自動起動をやめるときは `plyfold server uninstall` を実行します。サーバーが止まって、サービスの登録が消えます。セッションと設定は残ります。

## 安全の仕組み

- サーバーは `127.0.0.1` だけで待ち受けます。外からの接続は `tailscale serve` を通る、自分の tailnet の端末だけです。`tailscale funnel` は使いません。
- エージェントはサーバーと同じユーザーで動きます。どんなコマンドも実行できるエージェントなら、キーのファイルも読めます。気になるときは、サーバー専用のユーザーを作って動かしてください。
- マシンの Tailscale での名前は、HTTPS 証明書の公開ログに記録されます。

Remote 全体の仕組みは[Remote の安全性](/docs/remote/security)にあります。

## うまくいかないとき

動作の記録は `journalctl --user -u plyfold-server -f` で見られます。

| 症状 | 確かめること |
| --- | --- |
| 「このユーザーの systemd に接続できません。」と出る | サーバーを動かすユーザーで、SSH などから直接ログインし直します。systemd のない環境では `plyfold server run` を使います。 |
| 「Tailscale に接続していません。」と出る | サーバーで Tailscale を起動してログインします。 |
| 「Tailscale が接続の設定を拒否しました。」と出る | `sudo tailscale set --operator=$USER` を実行したか確かめます。サーバーは自動で再試行します。 |
| 「このフォルダーは、起動中の別の Plyfold が使っています」と出る | もう一方の Plyfold を終了するか、`--state-dir` で別のフォルダーを指定します。 |
| 「コードの期限が切れました。」と出る | `plyfold server pair` をもう一度実行します。コードは 10 分間有効です。 |
| スマホで使いたいフォルダーが出ない | サーバーで `plyfold server repo add` を実行します。 |
| `config.toml` の変更が反映されない | サーバーを再起動します。 |

## 関連ページ

- [スマホの準備](/docs/remote/setup)
- [パソコン同士をつなぐ](/docs/remote/computers)
- [Remote の安全性](/docs/remote/security)
- [config.toml](/docs/reference/config)
