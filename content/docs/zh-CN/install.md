---
title: 安装
description: 介绍在 macOS、Windows 和 Linux 上安装 Plyfold 的方法，以及需要事先准备的东西。
---

可以用一条命令安装，也可以下载文件后安装。拿不准时，请用命令安装。安装之后可以[在应用内更新](/docs/reference/updates)。

## 需要准备什么

- **智能体 CLI。** 只需准备想用的。请先登录，或准备好 API 密钥。
- **[Node.js](https://nodejs.org)。** Claude Code 和 Codex 通过 Node.js 附带的 `npx` 启动。
- **Git。** 用于 worktree、差异和并行比较。
- **[GitHub CLI](https://cli.github.com)（`gh`）。** 在应用内创建 PR，以及从列表中选择自己在 GitHub 上的仓库时使用。

各智能体需要事先准备的东西，见[支持的智能体](/docs/agents/overview)。

## macOS

在终端中运行以下命令。Apple 芯片和 Intel 均可使用。

```sh
curl -fsSL https://raw.githubusercontent.com/Tettu0530/plyfold/main/install.sh | sh
```

`Plyfold.app` 会安装到“应用程序”文件夹。如果无法写入该文件夹，则安装到主文件夹下的 `Applications`。

## Windows

支持 Windows 10 和 11（x64）。在 PowerShell 中运行以下命令。

```powershell
irm https://raw.githubusercontent.com/Tettu0530/plyfold/main/install.ps1 | iex
```

Plyfold 只为当前用户安装，因此不需要管理员权限。安装后从开始菜单启动。

## Linux（预览版）

支持 x64（x86_64）。命令与 macOS 相同。

```sh
curl -fsSL https://raw.githubusercontent.com/Tettu0530/plyfold/main/install.sh | sh
```

有 `apt` 时安装 `.deb`，没有时安装 AppImage。安装 `.deb` 时会要求输入 `sudo` 密码。

API 密钥保存在 GNOME 密钥环、KWallet 等 Secret Service 中。

在 ARM64 的机器或没有桌面环境的服务器上，请安装不带界面的 [Plyfold Server](/docs/remote/server)。

## 下载文件安装

从[发布页面](https://github.com/Tettu0530/plyfold/releases)选择适合你的操作系统的文件。

| 操作系统 | 文件 |
|---|---|
| macOS（Apple 芯片和 Intel） | `Plyfold_<版本>_universal.dmg` |
| Windows 10/11（x64） | `Plyfold_<版本>_x64-setup.exe` 或 `.msi` |
| Linux（x64） | `Plyfold_<版本>_amd64.deb` 或 `.AppImage` |

目前发布的应用还没有签名。用浏览器下载时，第一次打开会出现操作系统的警告。

- **macOS**：出现警告时点击**完成**。然后打开**系统设置**中的**隐私与安全性**，选择**仍要打开**。
- **Windows**：出现 SmartScreen 时点击**更多信息**，再选择**仍要运行**。
- **Linux**：用 `sudo apt install ./Plyfold_*.deb` 安装 `.deb`。AppImage 需要先用 `chmod +x` 设为可执行，再打开。

用命令安装时不会出现这个警告。脚本还会将下载的文件与发布中的 `SHA256SUMS.txt` 核对，不一致时会停止安装。

## 选择版本和位置

脚本会读取以下环境变量。

| 变量 | 适用的操作系统 | 内容 |
|---|---|---|
| `PLYFOLD_VERSION` | 全部 | 要安装的版本，用来代替最新版（例如 `0.34.0`） |
| `PLYFOLD_INSTALL_DIR` | macOS、Linux（AppImage、Plyfold Server） | 安装位置 |
| `PLYFOLD_LINUX_FORMAT` | Linux | `deb` 或 `appimage` |

```sh
curl -fsSL https://raw.githubusercontent.com/Tettu0530/plyfold/main/install.sh | PLYFOLD_VERSION=0.34.0 sh
```

> [!WARNING]
> 使用过新版本后再退回旧版本，设置和数据库的格式可能不兼容。请先备份[设置和数据的保存位置](/docs/reference/data)中所说的文件夹。

## 遇到问题时

- **出现“Plyfold is running”**：应用运行时无法替换。请退出 Plyfold，再运行一次命令。
- **出现“cannot reach GitHub”或“download failed”**：检查网络或代理设置。
- **出现“checksum mismatch”**：文件可能在下载过程中损坏。如果重新运行后仍然出现，请不要安装，并[报告问题](https://github.com/Tettu0530/plyfold/issues)。

其他问题见[故障排除](/docs/reference/troubleshooting)。

## 相关页面

- [第一个会话](/docs/first-session)
- [支持的智能体](/docs/agents/overview)
- [更新和卸载](/docs/reference/updates)
