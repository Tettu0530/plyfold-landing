---
title: 更新和卸载
description: 说明如何在应用内更新、如何手动重新安装、分发文件的签名、恢复旧版本时的注意事项，以及如何卸载应用。
---

## 在应用内更新

Plyfold 会在启动后稍等片刻，以及之后每隔 6 小时，检查是否有新版本。不会自动下载。

1. 有新版本时，侧边栏会显示**下载**和版本号，例如**下载 0.34.0**。点击它。
2. 下载完成后，会询问是否重启（**要重启 Plyfold 吗？**）。
3. 点击**重启**，会应用更新并重新启动 Plyfold。

不想立即重启时，选择以下任意一项。

- **稍后**：不立即应用。可以随时从侧边栏的提示重新打开重启对话框。
- **下次启动时更新**：下次启动 Plyfold 时变为新版本。在 Windows 上，关闭窗口时应用。

有会话正在工作时重启，智能体会中途停止。请等轮次结束后再重启。

要自己检查更新，在设置 → **信息**的**更新**中点击**检查更新**。

## 可以在应用内更新的格式

用于应用内更新的文件以下列格式分发。

| 操作系统 | 格式 |
| --- | --- |
| macOS | `Plyfold.app` |
| Windows | `-setup.exe` |
| Linux | AppImage |

在 Linux 上用 `.deb` 安装时，不能在应用内更新。请按以下步骤更新。

[Plyfold Server](/docs/remote/server#更新和停止) 也不能在应用内更新。

## 手动更新

运行与最初安装时相同的命令。它会下载最新版本，确认校验和后重新安装。

在 macOS 和 Linux 上，在终端中运行。

```bash
curl -fsSL https://raw.githubusercontent.com/Tettu0530/plyfold/main/install.sh | sh
```

在 Windows 上，在 PowerShell 中运行。

```powershell
irm https://raw.githubusercontent.com/Tettu0530/plyfold/main/install.ps1 | iex
```

也可以从[发布页面](https://github.com/Tettu0530/plyfold/releases)下载文件并安装。

## 分发文件的签名

在应用内更新时，会先确认下载文件的签名，然后应用。签名不符的文件不会使用。

除此之外，还有供操作系统确认发布者的签名。目前分发的文件还没有这种签名。因此，操作系统的行为会因安装方式而异。

- 用安装命令安装时，可以直接打开，不会被操作系统阻止。
- 用浏览器下载的文件，在第一次打开时操作系统会发出警告。打开方法见该版本的发布说明。

要确认下载的文件是否正确，可以与发布页面上的 `SHA256SUMS.txt` 核对。

## 恢复旧版本

旧版本的文件在发布页面上。恢复之前，请确认以下几点。

- 在 0.x 期间，`config.toml`、`settings.json` 和数据库的格式可能因版本而异。
- 启动新版本时，数据库会转换为新格式。没有提供恢复为原格式的功能。

如果在更新之前复制了数据文件夹，恢复旧版本时就可以使用当时的数据。复制方法见[设置和数据的保存位置](/docs/reference/data)。

> [!WARNING]
> 换回复制的数据文件夹后，复制之后的会话和设置会丢失。

## 卸载

应用本身与设置、会话等数据位于不同的位置。如果要一并删除数据，请在删除应用之前完成[删除所有数据的步骤](/docs/reference/data)。

如果使用过 Remote，请在退出 Plyfold 之前，打开最左侧的 **Plyfold Remote**，在**这台电脑**中关闭**远程**。Plyfold 添加到 Tailscale 的设置也会在此时删除。

退出 Plyfold 后，用操作系统的常规方法删除应用。在 macOS 上，把“应用程序”文件夹中的 `Plyfold.app` 移到废纸篓。用 AppImage 安装时，删除该文件。

## 相关页面

- [安装](/docs/install)
- [设置和数据的保存位置](/docs/reference/data)
- [故障排除](/docs/reference/troubleshooting)
