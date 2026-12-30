---
title: 支持的智能体
description: 介绍 Plyfold 可以使用的智能体，以及各自的启动方式、需要事先安装的内容和功能差异。
---

Plyfold 内置了 Claude Code、Codex、OpenCode 和 Google Antigravity 这 4 个智能体。其他智能体只要支持 ACP，也可以添加。

## 启动方式和所需环境

| 智能体 | Plyfold 的启动方式 | 需要事先安装 |
|---|---|---|
| [Claude Code](/docs/agents/claude-code) | 用 `npx` 启动 ACP 适配器 | [Node.js](https://nodejs.org)（自带 `npx`） |
| [Codex](/docs/agents/codex) | 用 `npx` 启动 ACP 适配器 | Node.js（自带 `npx`） |
| [OpenCode](/docs/agents/opencode) | 启动 `opencode acp` | `opencode`（需要在 `PATH` 中） |
| [Google Antigravity](/docs/agents/antigravity) | 启动从 ACP Registry 获取的程序 | `agy`（用 Google 账号登录时） |

用 `npx` 启动的智能体和 Antigravity 会在第一次使用时下载。第一次需要网络，启动也会花更长时间。

无论使用哪个智能体，都需要一个已登录的账号或一个 API 密钥。

## 登录

如果不做任何设置，Plyfold 会直接使用 CLI 中已登录的账号和设置。如果你平时就在终端里使用某个 CLI，在新会话界面选择对应的智能体就可以开始。

要使用 API 密钥，或者把工作账号和个人账号分开时，请添加[配置文件](/docs/agents/profiles)。

添加的配置文件能不能用，可以通过**连接测试**确认。

## 智能体的运行原理

Plyfold 通过 ACP（[Agent Client Protocol](https://agentclientprotocol.com)）运行智能体的 CLI。ACP 是编辑器等应用与编程智能体通信的通用协议。

- **智能体负责**：调用模型、运行工具、编辑文件
- **Plyfold 负责**：启动 CLI、显示运行过程、处理权限请求、操作 worktree 和 Git

智能体在 Plyfold 的界面里运行，实际工作的是各家的 CLI。模型列表、模式和斜杠命令显示的都是智能体提供的内容。

差异由 Git 生成。无论选择哪个智能体，改动的显示方式都一样。

## 功能差异

| | Claude Code | Codex | OpenCode | Antigravity |
|---|---|---|---|---|
| 使用 API 密钥的配置文件 | 支持 | 支持 | 支持 | 支持 |
| 自定义提供商 | 支持 | 支持 | 支持 | 支持 |
| 提供商插件 | 支持 | 支持 | 支持 | 不支持 |
| 在配置文件中指定模型 | 支持 | 支持 | 支持 | 不支持 |
| 侧边对话、分叉会话 | 支持 | 支持 | 支持 | 不支持 |
| 以 Plyfold 会话运行子智能体 | 支持 | 不支持 | 不支持 | 不支持 |
| 显示订阅用量 | 支持 | 支持 | 仅 OpenCode Go | 仅默认配置文件 |

拒绝权限请求后的行为也不同。在 Codex 中，拒绝会结束整个轮次，按钮也显示为**拒绝并结束本轮**。其他智能体的按钮是**拒绝**。

## 查看启动命令

在界面最左侧打开**配置文件**并选择智能体，`default` 页面的**启动方式**中会显示启动命令和版本。

在**启动方式**中还可以更改命令，或者更新到新版本。步骤见[添加智能体](/docs/agents/add)。

## 无法启动时

如果会话中显示**无法启动智能体**，请检查以下几点。

1. 命令是否存在。Claude Code 和 Codex 使用 `npx`，OpenCode 使用 `opencode`。在终端运行 `npx --version` 或 `opencode --version` 确认。
2. 登录或密钥是否有效。在终端打开 CLI，或者使用配置文件的**连接测试**。
3. 会话中是否显示了**stderr 的最后几行**。这是智能体输出的错误信息的最后部分。

## 相关页面

- [配置文件](/docs/agents/profiles)
- [添加智能体](/docs/agents/add)
- [用量和限额](/docs/agents/usage-limits)
- [第一个会话](/docs/first-session)
