---
title: 在没有界面的机器上运行
description: 介绍如何在 Linux 上安装 Plyfold Server，并从手机或其他电脑使用，包括自动启动、批准设备、密钥的保存位置和不支持的功能。
---

Plyfold Server 是不带界面的 Plyfold。把它安装在自己的 Linux 机器上，就可以从[手机](/docs/remote/use)或[已连接的电脑](/docs/remote/computers)在那台机器上运行会话。它不是由 Plyfold 开发者运营的服务。连接使用 [Plyfold Remote](/docs/remote/setup)（测试版）。

在 Mac 上，照常使用应用即可。

## 需要准备的东西

- x64 或 ARM64 的 Linux，需要 glibc 2.35 或更高版本（如 Ubuntu 22.04、Debian 12、Fedora 36）。不需要桌面环境和 root。
- `git`，以及想使用的智能体。请用运行服务器的用户完成登录。
- [Tailscale](https://tailscale.com)。使用与手机或电脑相同的账号登录，并在 tailnet 的设置中启用 MagicDNS 和 HTTPS 证书。

运行服务器的用户需要有权更改 Tailscale 的共享设置（`tailscale serve`）。请先运行一次以下命令。

```sh
sudo tailscale set --operator=$USER
```

## 安装并启动

通过 SSH 等方式，以运行服务器的用户直接登录。用 `su` 或 `sudo` 切换的用户无法设置自动启动。

```sh
curl -fsSL https://raw.githubusercontent.com/Tettu0530/plyfold/main/install.sh | sh -s -- server
plyfold server install
```

第一行会将下载的文件与 `SHA256SUMS.txt` 核对，然后安装到 `~/.local/share/plyfold-server`，并在 `~/.local/bin` 中创建链接。

第二行会把服务器注册为 systemd 的用户服务。它随机器一起启动，异常退出后也会重新启动。如果需要另外运行命令才能在注销后继续运行，会显示该命令。

不注册服务而直接运行时，使用 `plyfold server run`。按 <kbd>Ctrl</kbd><kbd>C</kbd> 停止。

## 添加设备

1. 在服务器的终端中运行 `plyfold server pair`。会显示地址、二维码和 6 位代码。
2. 在手机上扫描二维码，并添加到主屏幕。从新图标打开后输入代码。在电脑上，选择**添加设备**中的**电脑**，然后输入地址和代码。
3. 服务器的终端会询问是否批准。确认是自己的设备后再回答。

仅输入代码还不能使用。在你批准之前，设备会一直等待。对于手机，可以从三种权限中选择。选择完全访问时会再确认一次。

| 命令 | 作用 |
| --- | --- |
| `plyfold server status` | 显示连接方式和密钥的保存位置 |
| `plyfold server devices` | 显示设备列表 |
| `plyfold server approve <id>` | 批准等待中的设备，也用于更改手机的权限 |
| `plyfold server remove <id>` | 取消设备的配对 |

各种权限的说明见[设置手机](/docs/remote/setup#选择权限)。

## 添加手机上可选的文件夹

在手机上新建会话时，会列出以前的会话使用过的文件夹。第一次使用的文件夹，请先在服务器上添加。

```sh
plyfold server repo add <文件夹>
plyfold server repo list
plyfold server repo remove <文件夹>
```

如果仓库的 Git 设置会运行程序，添加之前会询问是否信任。`remove` 只是从列表中移除，不会删除文件夹。

## 设置配置文件和密钥

配置文件和智能体写在数据文件夹的 [`config.toml`](/docs/reference/config) 中。默认位置是 `~/.local/share/plyfold/`。修改后请重新启动服务器。

用以下命令保存密钥。它会在终端中询问值，输入的内容不会显示。

```sh
plyfold keys set work/ANTHROPIC_API_KEY
```

已连接的电脑不能更改服务器的配置文件和密钥。

> [!WARNING]
> 如果服务器启动时无法使用 Secret Service，密钥会保存在数据文件夹的 `keys/keys.json` 中。这个文件**未加密**。其他用户无法读取，但 root、备份以及以同一用户运行的程序可以读取。

用 `plyfold server status` 可以确认当前的保存位置。`keys.json` 一旦创建就会一直使用。要改回 Secret Service，请删除其中的密钥。

## 服务器不支持的功能

- **[任务队列](/docs/sessions/queue)**：任务由应用的窗口运行。服务器不会启动等待中的任务。
- **共用数据文件夹**：同一个数据文件夹同时只能由一个 Plyfold 使用，应用和服务器都算在内。要在同一台机器上同时运行两者，请用 `--state-dir` 为服务器指定另一个文件夹。

以下操作不能在手机上进行。请使用已连接的电脑，或在服务器上操作。

- 信任仓库。也可以用 `plyfold server repo add` 完成。
- 允许过长、无法在手机上完整显示的命令。在手机上只能拒绝。
- 将工作流的权限提高到**无限制**，以及使用侧边对话和审查者。

## 更新和停止

不能在应用内更新服务器。请再次运行安装命令的第一行，然后重新启动服务器。重新启动之前，仍会运行之前的版本。

```sh
systemctl --user restart plyfold-server
```

> [!WARNING]
> 重新启动会停止正在运行的智能体、终端和命令。请在工作结束后再执行。

不再需要自动启动时，运行 `plyfold server uninstall`。服务器会停止，服务的注册也会删除。会话和设置会保留。

## 安全机制

- 服务器只在 `127.0.0.1` 监听。来自外部的连接只能通过 `tailscale serve`，并且仅限自己 tailnet 中的设备。不使用 `tailscale funnel`。
- 智能体以与服务器相同的用户运行。可以运行任意命令的智能体也能读取密钥文件。如果在意这一点，请为服务器创建专用的用户。
- 机器在 Tailscale 中的名称会记录在 HTTPS 证书的公开日志中。

Remote 整体的机制见 [Remote 与安全](/docs/remote/security)。

## 遇到问题时

运行日志可以用 `journalctl --user -u plyfold-server -f` 查看。

| 现象 | 需要确认的内容 |
| --- | --- |
| 显示**无法连接此用户的 systemd** | 通过 SSH 等方式，以运行服务器的用户重新直接登录。没有 systemd 的环境请使用 `plyfold server run`。 |
| 提示未连接 Tailscale | 在服务器上启动 Tailscale 并登录。 |
| 提示 Tailscale 拒绝了连接设置 | 确认已运行 `sudo tailscale set --operator=$USER`。服务器会自动重试。 |
| 显示**另一个正在运行的 Plyfold 正在使用此文件夹** | 退出另一个 Plyfold，或用 `--state-dir` 指定其他文件夹。 |
| 显示**代码已过期** | 再次运行 `plyfold server pair`。代码在 10 分钟内有效。 |
| 手机上没有显示想用的文件夹 | 在服务器上运行 `plyfold server repo add`。 |
| `config.toml` 的更改没有生效 | 重新启动服务器。 |

## 相关页面

- [设置手机](/docs/remote/setup)
- [连接多台电脑](/docs/remote/computers)
- [Remote 与安全](/docs/remote/security)
- [config.toml](/docs/reference/config)
