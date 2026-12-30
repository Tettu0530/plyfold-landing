---
title: OpenCode
description: 介绍在 Plyfold 中使用 OpenCode 的准备工作、登录和密钥、模式、模型的指定，以及如何分开设置文件夹。
---

## 准备

Plyfold 不会下载 OpenCode。请先安装 `opencode`，并确保它在 `PATH` 中。

```sh
opencode --version
```

终端显示版本后，准备就完成了。Plyfold 会为每个会话启动 `opencode acp`。

如果要使用不在 `PATH` 中的 `opencode`，请在配置文件的**启动命令**中填写 `~/.opencode/bin/opencode` 这样的路径。参数 `acp` 仍会自动附加。

## 登录和密钥

`default` 配置文件直接使用 OpenCode 的登录和设置。如果已经在 `opencode` 中设置了模型提供商，在 Plyfold 中也可以使用。

要使用密钥，请在**配置文件**中选择 **OpenCode**，然后点击**添加**。

| 认证 | 传递密钥的环境变量 | 连接目标 |
|---|---|---|
| 官方 API | `OPENAI_API_KEY` | OpenAI |
| 自定义提供商 | `OPENCODE_PROVIDER_KEY` | 专用文件夹的 `opencode.json` 中写入的 Base URL |

**官方 API** 只能填写 OpenAI 的密钥。其他提供商请在 `opencode` 中设置，或者使用**自定义提供商**。

使用密钥或单独设置文件夹的配置文件，不会继承 shell 中的 `ANTHROPIC_API_KEY`、`OPENAI_API_KEY` 和 `GEMINI_API_KEY`。

## 模式

在输入框中按 <kbd>⇧</kbd><kbd>Tab</kbd>（Windows / Linux 为 <kbd>Shift</kbd><kbd>Tab</kbd>）可以切换模式。OpenCode 的 `build` 显示为**构建**，`plan` 显示为**计划**。

侧边对话和审查以**计划**模式运行。

## 模型和推理强度

点击输入框中的模型名称进行选择。如果模型提供推理强度选项，可以在同一菜单中选择。

如果希望每次都用同一个模型开始，请在配置文件的**模型**中填写名称。写法因认证方式而异。

- **自定义提供商**：只填写提供商使用的模型名称。Plyfold 会将其注册为 `plyfold/<模型名称>`。
- **其他认证方式**：按 `<提供商>/<模型名称>` 的形式填写。指定模型不会改变所使用的设置文件夹。

## 设置文件夹

打开**为此配置文件使用单独的设置目录**后，Plyfold 会通过 `XDG_CONFIG_HOME` 传递专用文件夹。OpenCode 会读取其中的 `opencode/opencode.json`。

分开的是设置。平时在 `~/.config/opencode` 中设置的提供商，不会显示在这个配置文件中。对话记录和日志仍保存在平时的位置。

要使用已有的文件夹，请在**现有设置目录**中填写 `~/.config-work` 这样的路径。这里要指定的是 `opencode` 文件夹的上一级文件夹。

选择**自定义提供商**时，始终使用 Plyfold 的专用文件夹。`opencode.json` 每次启动时都会重写，直接编辑的内容不会保留。

## 版本和更新

Plyfold 没有固定 OpenCode 的版本，直接运行 `PATH` 中的 `opencode`。更新时，请照常按 OpenCode 的步骤操作。

**配置文件**的 `default` 页面有时会显示**更新到 {版本}**。点击后，会改为用 ACP Registry 中的版本启动。要改回 `PATH` 中的 `opencode`，请点击**恢复默认**。

## 遇到问题时

- **无法启动**：在终端确认 `opencode acp` 能否运行。如果能运行，但无法从 Plyfold 启动，请在**启动命令**中填写 `opencode` 的路径。
- **不显示已设置的提供商**：确认使用的是不是分开了设置文件夹的配置文件。
- **不显示用量**：只能显示 OpenCode Go 的限额。需要已登录 OpenCode Console，并且 `opencode` 的版本能够返回用量。

## 相关页面

- [配置文件](/docs/agents/profiles)
- [自定义提供商](/docs/agents/custom-providers)
- [用量和限额](/docs/agents/usage-limits)
