---
title: Codex
description: 介绍在 Plyfold 中使用 Codex 的准备工作、登录和密钥、模式、模型的选择，以及设置文件夹的注意事项。
---

## 准备

安装 [Node.js](https://nodejs.org)。Plyfold 用它自带的 `npx` 启动 Codex 的 ACP 适配器。

```sh
npx -y @agentclientprotocol/codex-acp@2.15.0
```

第一次开始会话时，Plyfold 会完成下载和启动。你不需要自己运行这条命令。

从终端登录和显示用量时，会使用 `codex` 命令。如果需要其中任何一项，请同时安装 `codex`，并确保它在 `PATH` 中。

## 登录和密钥

`default` 配置文件直接使用 Codex 中已登录的账号和设置。如果还没有登录，请在终端打开 `codex` 登录。

要使用密钥，请在**配置文件**中选择 **Codex**，然后点击**添加**。

| 认证 | 传递密钥的环境变量 | 连接目标 |
|---|---|---|
| 官方 API | `OPENAI_API_KEY` | Codex 的默认地址 |
| 自定义提供商 | `PLYFOLD_PROVIDER_KEY` | 专用文件夹的 `config.toml` 中写入的 Base URL |

使用密钥或单独设置文件夹的配置文件，不会继承 shell 中的 `OPENAI_API_KEY` 和 `CODEX_API_KEY`。

## 模式

在输入框中每按一次 <kbd>⇧</kbd><kbd>Tab</kbd>（Windows / Linux 为 <kbd>Shift</kbd><kbd>Tab</kbd>），就会切换到下一个模式。

| 界面显示 | Codex 的模式 |
|---|---|
| 只读 | `read-only` |
| 可写工作区 | `workspace-write` |
| 自动 | `agent` |
| 完全访问 | `agent-full-access` |

只能选择 Codex 提供的模式。侧边对话和审查以**只读**模式运行，不能更改模式。

在等待确认时切换到**完全访问**，所有正在等待的请求也会被允许。

在权限请求中点击**拒绝并结束本轮**，会结束整个轮次。要继续，请发送下一条指示。

## 模型和推理强度

点击输入框中的模型名称进行选择。推理强度也在同一菜单中。也可以输入列表中没有的 ID 来使用。

如果希望每次都用同一个模型开始，请在配置文件的**模型**中填写名称。指定模型不会改变所使用的设置文件夹。

> [!NOTE]
> 新建的配置文件默认打开**为此配置文件使用单独的设置目录**。如果想继续使用平时的 Codex 登录，只更换模型，请将其关闭。

## 设置文件夹

Codex 的设置文件夹通过 `CODEX_HOME` 传递。如果已经有要分开使用的文件夹，请在配置文件的**现有设置目录**中填写 `~/.codex-work` 这样的路径。

如果使用 CLI 登录，请先用该文件夹登录一次。在 macOS 和 Linux 上，这样打开：

```sh
CODEX_HOME=~/.codex-work codex
```

选择**自定义提供商**时，Plyfold 会把 `config.toml` 写入专用文件夹。因此不能与现有的设置文件夹一起使用。

这个 `config.toml` 每次启动时都会重写。直接编辑的内容不会保留。

## 适配器版本

Plyfold v0.34.0 使用的适配器固定为 `2.15.0`。

如果 ACP Registry 中有其他版本，**配置文件**的 `default` 页面会显示**更新到 {版本}**。Plyfold 不会自动更新它。点击**恢复默认**，会回到 Plyfold 验证过的版本。

## 遇到问题时

- **无法启动**：在终端确认 `npx --version` 能否运行。第一次还需要网络。
- **没有响应，或很快结束**：`default` 配置文件直接使用平时的 Codex 设置。如果设置中包含自定义提供商，请确认对应密钥的环境变量已设置。
- **保存时提示“不能与现有设置目录一起使用”**：清空**现有设置目录**，或者选择**自定义提供商**以外的认证方式。
- **不显示用量**：确认 `codex` 在 `PATH` 中，并且已用 ChatGPT 账号登录。使用 API 密钥时，没有可以显示的限额。

## 相关页面

- [配置文件](/docs/agents/profiles)
- [自定义提供商](/docs/agents/custom-providers)
- [用量和限额](/docs/agents/usage-limits)
- [权限](/docs/sessions/permissions)
