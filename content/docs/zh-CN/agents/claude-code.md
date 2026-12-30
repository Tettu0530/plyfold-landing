---
title: Claude Code
description: 介绍在 Plyfold 中使用 Claude Code 的准备工作、登录和密钥、模式、模型的选择，以及如何分开设置文件夹。
---

## 准备

安装 [Node.js](https://nodejs.org)。Plyfold 用它自带的 `npx` 启动 Claude Code 的 ACP 适配器。

```sh
npx -y @agentclientprotocol/claude-agent-acp@0.119.2
```

你不需要自己运行这条命令。第一次开始会话时，Plyfold 会完成下载和启动。

`claude` 命令用于从终端登录，以及显示订阅用量。如果需要其中任何一项，请同时安装 `claude`，并确保它在 `PATH` 中。

## 登录和密钥

`default` 配置文件直接使用 Claude Code 中已登录的账号和设置。如果还没有登录，请在终端打开 `claude` 登录。

要使用密钥，请在**配置文件**中选择 **Claude Code**，然后点击**添加**。根据在**认证**中选择的类型，密钥通过以下环境变量传递。

| 认证 | 环境变量 |
|---|---|
| 官方 API | `ANTHROPIC_API_KEY` |
| 自定义提供商 | `ANTHROPIC_AUTH_TOKEN` 和 `ANTHROPIC_BASE_URL` |

使用密钥或单独设置文件夹的配置文件，不会继承 shell 中的 `ANTHROPIC_API_KEY`、`ANTHROPIC_AUTH_TOKEN`、`ANTHROPIC_BASE_URL` 和 `CLAUDE_CODE_OAUTH_TOKEN`。

## 模式

在输入框中每按一次 <kbd>⇧</kbd><kbd>Tab</kbd>（Windows / Linux 为 <kbd>Shift</kbd><kbd>Tab</kbd>），就会切换到下一个模式。

| 界面显示 | Claude Code 的模式 |
|---|---|
| 默认 | `default` |
| 接受编辑 | `acceptEdits` |
| 计划 | `plan` |
| 自动 | `auto` |
| 跳过权限 | `bypassPermissions` |

只能选择 Claude Code 提供的模式。

在等待确认时切换到**接受编辑**，正在等待的文件编辑请求也会被允许。切换到**跳过权限**时，所有正在等待的请求都会被允许。

> [!WARNING]
> 在**跳过权限**模式下，运行命令和更改文件都不会请求确认。

新会话使用的模式，可以在设置 → **会话**的**新会话的权限模式**中指定。

## 模型和推理强度

点击输入框中的模型名称，会打开模型列表。推理强度在同一菜单的**推理强度**中选择。

要使用列表中还没有的模型，请在**搜索模型或输入 ID** 中输入 ID，然后选择**使用 {ID}**。该模型能否运行由 Claude Code 判断。如果不能运行，会话中会显示原因。

在配置文件的**模型**中填写名称后，无论在菜单中选择哪个模型，都会使用指定的模型。辅助智能体也是如此。这项设置用于只接受自有模型名称的提供商。

## 子智能体

在编程会话中，Plyfold 的子会话会代替 Claude Code 的子智能体运行。子会话使用相同的配置文件，在专用的 worktree 中工作。

子会话从原会话当前检出的提交开始。子会话看不到未提交的更改，因此请告诉智能体先提交，或者把必要的内容写进委派的任务中。

要恢复使用原来的子智能体，请在设置 → **会话**中关闭**以 Plyfold 会话运行子智能体**。这项更改从新打开的会话开始生效。

## 设置文件夹

要使用与平时不同的设置文件夹，请在配置文件的**现有设置目录**中填写 `~/.claude-work` 这样的路径。Plyfold 通过 `CLAUDE_CONFIG_DIR` 传递这个路径。

如果使用 CLI 登录，请先用该文件夹登录一次。在 macOS 和 Linux 上，这样打开：

```sh
CLAUDE_CONFIG_DIR=~/.claude-work claude
```

让 Plyfold 创建专用文件夹的方法见[配置文件](/docs/agents/profiles)。

## 适配器版本

Plyfold v0.34.0 使用的适配器固定为 `0.119.2`，对应 Claude Code `2.1.355`。

如果 ACP Registry 中有其他版本，**配置文件**的 `default` 页面会显示**更新到 {版本}**。点击按钮之前不会更新。更新之后，可以用**恢复默认**回到 Plyfold 验证过的版本。

## 遇到问题时

- **无法启动**：在终端确认 `npx --version` 能否运行。第一次需要下载适配器，因此还需要网络。
- **添加的 MCP 服务器或设置不生效**：在侧边栏右键点击会话，选择**重启智能体**。对话会保留。
- **无法打开已有的对话**：Claude Code 正在后台运行的对话无法接管。请先用界面上显示的 `claude attach` 或 `claude stop` 命令打开或停止它。
- **不显示用量**：确认 `claude` 在 `PATH` 中，并且已用订阅账号登录。

## 相关页面

- [配置文件](/docs/agents/profiles)
- [自定义提供商](/docs/agents/custom-providers)
- [用量和限额](/docs/agents/usage-limits)
- [权限](/docs/sessions/permissions)
