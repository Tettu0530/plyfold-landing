---
title: 自定义提供商
description: 介绍如何用 Base URL 和密钥让智能体连接网关或其他提供方的模型，以及如何指定模型名称。
---

要连接官方 API 以外的服务，请创建使用**自定义提供商**的配置文件。它适用于公司内部的网关，以及提供兼容 API 的服务。

## 连接步骤

1. 在**配置文件**中选择智能体，点击**添加**。
2. 填写**名称**。
3. 在**认证**中选择**自定义提供商**。
4. 在 **Base URL** 中填写提供商的 API 地址。
5. 在 **API 密钥**中粘贴提供商的密钥。
6. 如有需要，在**模型**中填写提供商使用的模型名称。
7. 点击**保存**。
8. 点击**连接测试**的**测试**，确认能否连接。

Base URL 以 `https://` 或 `http://` 开头。密钥保存在操作系统的凭据存储中。

> [!WARNING]
> 对话内容和代码会发送到 Base URL 指向的服务。请只指定可以信任的服务。`http://` 的通信不加密。

## 各智能体的 API 格式

提供商需要支持各智能体所用的 API 格式。

| 智能体 | 需要的 API | Base URL 示例 |
|---|---|---|
| Claude Code | Anthropic 的 Messages API | `https://gateway.example.com` |
| Codex | OpenAI 的 Responses API | `https://gateway.example.com/v1` |
| OpenCode | OpenAI 兼容的 Chat Completions | `https://gateway.example.com/v1` |
| OpenCode | Anthropic 的 Messages API | `https://gateway.example.com/v1/messages` |
| Google Antigravity | Gemini API | 按提供商的说明填写 |

在 OpenCode 中，如果 Base URL 以 `/messages` 结尾，就按 Anthropic 格式发送，否则按 OpenAI 兼容格式发送。

正确的地址因提供商而异。上面的示例仅供参考。

## 指定模型

如果**模型**留空，会直接发送智能体默认的模型名称。如果提供商只接受自有名称，请填写该名称。不能使用空格和引号。

- **Claude Code**：无论在菜单中选择哪个模型，都会以指定的名称发送。辅助智能体也是如此。
- **Codex**：模型名称会写入专用文件夹的 `config.toml`。
- **OpenCode**：在专用文件夹的 `opencode.json` 中，注册为名为 `plyfold` 的提供商的模型。只会注册指定的这一个模型。
- **Google Antigravity**：这一栏不起作用。请在输入框的菜单中选择。

## 设置的写入位置

对于 Claude Code 和 Antigravity，Base URL 通过环境变量传递。

Codex 和 OpenCode 从设置文件读取 Base URL。设置文件写入 Plyfold 为配置文件创建的专用文件夹，因此不能与**现有设置目录**一起使用。设置文件中只写入接收密钥的环境变量名称，不包含密钥本身。

设置文件每次启动时都会重写。请在配置文件的界面中更改。

## 提供商插件

安装提供商插件后，**自定义提供商**中会出现**提供商**选项。

1. 安装插件。步骤见[使用插件](/docs/plugins/use)。
2. 在配置文件的**提供商**中选择添加的提供商。Base URL 会自动填写，并且不能再手动更改。
3. 如果显示**获取密钥**，点击它打开密钥页面。
4. 将获取的密钥粘贴到 **API 密钥**一栏。如果插件支持模型列表，在**模型**中输入时会显示候选项。
5. 点击**保存**。

要改回自己填写 Base URL 的方式，请选择**手动**。

如果插件支持用量，配置文件界面和用量列表中也会显示该提供商的限额。

可以使用提供商插件的是 Claude Code、Codex 和 OpenCode。如果插件没有适用于该智能体的 Base URL，就不会出现在列表中。

## 遇到问题时

- **提示“请输入 Base URL”**：使用**自定义提供商**时，必须填写 Base URL。
- **连接测试报错**：查看**错误**中显示的内容，检查 Base URL 和密钥。
- **提示找不到模型**：在**模型**中填写提供商使用的模型名称。
- **响应的模型不同**：可能是网关替换了模型。请检查提供商的设置。
- **提示“无法加载模型”**：检查密钥和网络。即使没有列表，手动填写模型名称也可以使用。

## 相关页面

- [配置文件](/docs/agents/profiles)
- [使用插件](/docs/plugins/use)
- [提供商](/docs/plugins/providers)
