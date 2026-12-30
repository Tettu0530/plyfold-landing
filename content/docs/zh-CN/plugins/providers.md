---
title: 提供商
description: 介绍如何把 API 服务添加为提供商，包括端点、模型列表的读取方式和用量的读取方式。
---

添加提供商后，创建配置文件时就可以选择该 API 服务，使用者不必自己查找 Base URL。从 schema 1 起可用。

只会使用你自己安装的插件中的提供商。放在仓库中的插件不会添加提供商。

## 编写提供商

```json
{
  "schema": 1,
  "id": "example-api",
  "name": "Example API",
  "version": "0.1.0",
  "permissions": [],
  "providers": [
    {
      "id": "example-api",
      "name": "Example API",
      "icon": "icon.svg",
      "key": { "prefix": "ex_", "url": "https://example.dev/keys" },
      "endpoints": {
        "anthropic": "https://api.example.dev",
        "openai": "https://api.example.dev/v1"
      },
      "models": { "url": "https://api.example.dev/v1/models", "list": "/data", "id": "/id" },
      "usage": {
        "url": "https://api.example.dev/usage",
        "plan": "/plan",
        "windows": [{ "minutes": 300, "used_percent": "/used_5h", "resets_at": "/resets_5h" }]
      }
    }
  ]
}
```

尝试这个示例时，请把 `icon.svg` 也放在同一个文件夹中。`icon` 指定的文件不存在时无法加载。如果不需要图标，请删除 `icon` 这一行。

| 键 | 内容 |
| --- | --- |
| `id` | 小写字母、数字和连字符。配置文件会把这个值保存为所选的提供商，发布后请不要更改 |
| `name` | 画面上显示的名称。最多 80 个字符 |
| `icon` | SVG 文件，最大 64 KB。可省略 |
| `key.prefix` | 密钥开头的字符，在密钥的输入栏中作为提示显示 |
| `key.url` | 点击**获取密钥**时打开的页面 |
| `endpoints` | 每种 API 的 Base URL。至少需要一个 |
| `models` | 模型列表的读取方式。可省略 |
| `usage` | 用量的读取方式。可省略 |

所有 URL 都要以 `https://` 开头。

## 端点

| 种类 | 使用它的智能体 | 需要的 API |
| --- | --- | --- |
| `anthropic` | Claude Code | Messages API |
| `openai` | Codex | Responses API |
| `openai` | OpenCode | Chat Completions |

如果智能体使用的种类没有写在 `endpoints` 中，该智能体的提供商选项里不会出现这个提供商。

只写一个 `openai`，它就会同时出现在 Codex 和 OpenCode 的选项中。发布前请确认服务是否支持这两种 API。

## 模型列表

写了 `models` 后，配置文件的**模型**栏会出现候选。Plyfold 从 `url` 获取响应，并从以下位置取出值。位置用 JSON Pointer（像 `/data` 这样以 `/` 开头的写法）指定。

| 键 | 指向的内容 |
| --- | --- |
| `list` | 响应中的模型数组。必填 |
| `id` | 数组每一项中的模型 ID。必填 |
| `name` | 每一项中的显示名称。可省略 |
| `efforts` | 每一项中的推理强度数组。可省略 |

例如，对于以下响应，`list` 是 `/data`，`id` 是 `/id`。

```json
{ "data": [{ "id": "example-large" }, { "id": "example-small" }] }
```

最多读取 500 个模型。列表中没有的模型名称也可以手动输入。

## 用量

写了 `usage` 后，配置文件的用量会显示已用比例和重置时间。

| 键 | 内容 |
| --- | --- |
| `plan` | 套餐名称的位置。可省略 |
| `windows` | 限额的周期。1～8 个 |
| `windows[].minutes` | 周期的长度（分钟）。5 小时为 `300`。可省略 |
| `windows[].name` | 周期的名称。可省略 |
| `windows[].used_percent` | 已用比例的位置。值为 0～100 |
| `windows[].resets_at` | 重置时间的位置。可省略 |

`minutes` 和 `name` 中直接写值，`plan`、`used_percent`、`resets_at` 中写 JSON Pointer。

时间可以是 epoch 秒、epoch 毫秒或 RFC 3339。如果响应中没有现成的比例，请用[转换](/docs/plugins/transforms)计算。

## 请求的发送方式

- 带上 `Authorization: Bearer <密钥>`，用 GET 获取。
- 15 秒后超时。
- 响应为 JSON，最大 1 MB。

密钥是使用者在配置文件中填写的。即使无法读取模型列表或用量，会话仍可使用。

## 在配置文件中选择

1. 在插件页面点击**重新读取**。
2. 打开**配置文件**，为支持的智能体添加配置文件。
3. 在**认证**中选择**自定义提供商**。
4. 在**提供商**中选择添加的提供商。**Base URL** 会自动填入，并且不能再修改。
5. 填写密钥。如果**模型**栏下方显示了数量，说明已读到列表。
6. 保存后，点击连接测试的**测试**。会发送一次简短请求。

实际发布的提供商示例见 [OpenKodo 插件](https://github.com/Tettu0530/plyfold-plugins/tree/main/plugins/openkodo)。

## 相关页面

- [转换](/docs/plugins/transforms)
- [自定义提供商](/docs/agents/custom-providers)
- [用量和限额](/docs/agents/usage-limits)
