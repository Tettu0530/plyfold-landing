---
title: インストール
description: macOS、Windows、Linux に Plyfold を入れる方法と、先に用意しておくものをまとめています。
---

コマンド 1 つで入れる方法と、ファイルをダウンロードして入れる方法があります。迷ったらコマンドのほうをどうぞ。入れたあとは[アプリの中で更新](/docs/reference/updates)できます。

## 用意するもの

- **エージェント CLI。** 使いたいものだけでかまいません。ログインするか、API キーを用意しておきます。
- **[Node.js](https://nodejs.org)。** Claude Code と Codex は Node.js に付いてくる `npx` で起動します。
- **Git。** worktree、差分、並列比較に使います。
- **[GitHub CLI](https://cli.github.com)（`gh`）。** アプリの中から PR を作るときと、GitHub にある自分のリポジトリを一覧から選ぶときに使います。

エージェントごとに先に用意するものは、[対応エージェント](/docs/agents/overview)にまとめています。

## macOS

ターミナルで次を実行します。Apple シリコンと Intel の両方で使えます。

```sh
curl -fsSL https://raw.githubusercontent.com/Tettu0530/plyfold/main/install.sh | sh
```

`Plyfold.app` が「アプリケーション」に入ります。そこに書き込めないときは、ホームフォルダーの `Applications` に入ります。

## Windows

Windows 10 と 11（x64）に対応しています。PowerShell で次を実行します。

```powershell
irm https://raw.githubusercontent.com/Tettu0530/plyfold/main/install.ps1 | iex
```

現在のユーザー向けにインストールされるので、管理者権限は要りません。スタートメニューから起動します。

## Linux（プレビュー）

x64（x86_64）に対応しています。コマンドは macOS と同じです。

```sh
curl -fsSL https://raw.githubusercontent.com/Tettu0530/plyfold/main/install.sh | sh
```

`apt` があれば `.deb` を、なければ AppImage を入れます。`.deb` のときは `sudo` のパスワードを聞かれます。

API キーの保存には、GNOME キーリングや KWallet などの Secret Service を使います。

ARM64 のマシンや、デスクトップ環境のないサーバーには、画面なしで動く [Plyfold Server](/docs/remote/server) を入れます。

## ファイルをダウンロードして入れる

[リリースのページ](https://github.com/Tettu0530/plyfold/releases)から、お使いの OS のファイルを選びます。

| OS | ファイル |
|---|---|
| macOS（Apple シリコンと Intel） | `Plyfold_<版>_universal.dmg` |
| Windows 10/11（x64） | `Plyfold_<版>_x64-setup.exe` か `.msi` |
| Linux（x64） | `Plyfold_<版>_amd64.deb` か `.AppImage` |

配布しているアプリには、まだ署名がありません。ブラウザでダウンロードすると、最初に開くときに OS の警告が出ます。

- **macOS**: 警告が出たら「完了」を押します。次に「システム設定」の「プライバシーとセキュリティ」を開いて、「このまま開く」を選びます。
- **Windows**: SmartScreen が出たら「詳細情報」を押して、「実行」を選びます。
- **Linux**: `.deb` は `sudo apt install ./Plyfold_*.deb` で入れます。AppImage は `chmod +x` で実行できるようにしてから開きます。

コマンドで入れた場合は、この警告は出ません。また、スクリプトがダウンロードしたファイルをリリースの `SHA256SUMS.txt` と照合するため、一致しなければそこで止まります。

## 版や場所を選ぶ

スクリプトは次の環境変数を読み込みます。

| 変数 | 使える OS | 内容 |
|---|---|---|
| `PLYFOLD_VERSION` | すべて | 最新版の代わりに入れる版（例: `0.34.0`） |
| `PLYFOLD_INSTALL_DIR` | macOS、Linux（AppImage、Plyfold Server） | 入れる場所 |
| `PLYFOLD_LINUX_FORMAT` | Linux | `deb` か `appimage` |

```sh
curl -fsSL https://raw.githubusercontent.com/Tettu0530/plyfold/main/install.sh | PLYFOLD_VERSION=0.34.0 sh
```

> [!WARNING]
> 新しい版で使ったあとに古い版へ戻すと、設定やデータベースの形式が合わなくなることがあります。先に[データの保存場所](/docs/reference/data)のフォルダーをバックアップしておいてください。

## うまくいかないとき

- **「Plyfold is running」と出る。** 起動中は入れ替えられません。Plyfold を終了してから、もう一度実行します。
- **「cannot reach GitHub」や「download failed」と出る。** ネットワークかプロキシの設定を確かめます。
- **「checksum mismatch」と出る。** ダウンロードが途中で壊れた可能性があります。もう一度実行しても続くなら、インストールせずに[報告](https://github.com/Tettu0530/plyfold/issues)してください。

ほかの症状は、[困ったとき](/docs/reference/troubleshooting)にまとめています。

## 関連ページ

- [最初のセッション](/docs/first-session)
- [対応エージェント](/docs/agents/overview)
- [更新とアンインストール](/docs/reference/updates)
