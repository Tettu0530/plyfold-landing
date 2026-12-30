---
title: Google Antigravity
description: 介绍在 Plyfold 中使用 Antigravity 的准备工作、用 agy 登录、密钥、模式，以及从 Gemini CLI 迁移的步骤。
---

## 准备

Antigravity 一开始就可以选择。程序本体会在第一次开始会话时从 ACP Registry 下载。下载期间，会话中会显示**正在下载 Google Antigravity**。

下载的内容会先与 ACP Registry 中的 SHA-256 核对，然后才使用。第一次需要网络。

如果使用 Google 账号，请同时安装 Antigravity 的 CLI（`agy`）。

## 登录和密钥

在终端打开 `agy`，用 Google 账号登录一次。

```sh
agy
```

智能体要求登录时，Plyfold 会使用已保存的登录信息。如果还没有登录，会打开浏览器。

要使用 API 密钥，请在**配置文件**中选择 **Google Antigravity**，然后点击**添加**。

| 认证 | 环境变量 |
|---|---|
| 官方 API | `GEMINI_API_KEY` |
| 自定义提供商 | `GEMINI_API_KEY` 和 `GOOGLE_GEMINI_BASE_URL` |

在设置了密钥的配置文件中，智能体要求登录时会使用密钥。使用密钥或单独设置文件夹的配置文件，不会继承 shell 中的 `GEMINI_API_KEY`。

## 模式和模型

在输入框中按 <kbd>⇧</kbd><kbd>Tab</kbd>（Windows / Linux 为 <kbd>Shift</kbd><kbd>Tab</kbd>）可以切换模式。编辑文件时不请求确认的模式显示为**接受编辑**，任何操作都不请求确认的模式显示为**跳过权限**。

> [!WARNING]
> 在**跳过权限**模式下，运行命令和更改文件都不会请求确认。

模型可以在新会话界面选择，也可以点击输入框中的模型名称选择。

使用 Antigravity 时，Plyfold 会先确认已切换到所选的模型和模式，再发送第一条提示词。如果无法切换，提示词会留在队列中。请重新选择模型或模式，然后发送队列中的提示词。

配置文件的**模型**一栏对 Antigravity 不起作用。

## 设置文件夹

要分开使用多个 Google 账号，请为每个配置文件分开设置文件夹。打开**为此配置文件使用单独的设置目录**后，专用文件夹会通过 `GEMINI_HOME` 传递。登录信息也保存在这个文件夹中。

用新建的配置文件第一次开始会话时会打开浏览器，请登录要使用的账号。

## 不支持的功能

- 不能使用侧边对话和会话分叉。
- 只有使用 `agy` 登录的默认配置文件可以显示用量。使用密钥或单独设置文件夹的配置文件不显示用量。

## 不显示在差异中的文件

Antigravity 启动时会在工作文件夹中写入 `skills/system/run-workflow/`。Plyfold 会把它加入仓库的 `.git/info/exclude`，从差异中排除。`.gitignore` 不会改变。

## 从 Gemini CLI 迁移

Gemini CLI 已不再是内置的智能体。Google 正在推进从 Gemini CLI 到 Antigravity CLI 的迁移。从 2026 年 6 月 18 日起，用免费、Google AI Pro 或 Google AI Ultra 账号登录时，不能使用 Gemini CLI。

如果现在开始使用，请选择 Antigravity。

1. 在终端打开 `agy` 并登录。
2. 在 Plyfold 的新会话中选择 **Google Antigravity**。
3. 如果之前使用 Gemini 的 API 密钥，请添加 Antigravity 的配置文件，并填写同一个密钥。

要重新使用 Gemini CLI 以前的配置文件和会话，请在**配置文件** → **添加智能体**中添加 Gemini CLI。添加后，以前的配置文件和会话就可以使用了。

## 遇到问题时

- **停在下载阶段**：检查网络，然后重新开始会话。
- **反复要求登录**：在终端打开 `agy`，确认是否已登录。
- **使用了另一个账号**：没有分开设置文件夹的配置文件都使用同一个登录。
- **不显示用量**：确认 `agy` 是否在 `PATH` 中。如果 shell 中有 `GEMINI_API_KEY`，也不会显示用量。

## 相关页面

- [配置文件](/docs/agents/profiles)
- [添加智能体](/docs/agents/add)
- [用量和限额](/docs/agents/usage-limits)
