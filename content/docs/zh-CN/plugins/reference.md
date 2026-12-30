---
title: 插件参考
description: 汇总 plugin.json 的所有键、schema 的版本、钩子的事件、可用的 API 和各项上限，供编写时查阅。
---

编写步骤见各功能的页面。本页用于在编写过程中查询数值。

## plugin.json 的键

| 键 | 必填 | schema | 规则 |
| --- | --- | --- | --- |
| `schema` | 是 | 1 | 1～7 的整数 |
| `id` | 是 | 1 | 与文件夹名称相同的值 |
| `name` | 是 | 1 | 1～80 个字符 |
| `version` | 否 | 1 | `0.1.0` 这样的字符串 |
| `description` | 否 | 1 | 说明的字符串 |
| `permissions` | 否 | 3 | 权限的数组。schema 1 和 2 中留空。只有存在钩子或来源时才能填写 |
| `commands` | 否 | 1 | 斜杠命令的数组 |
| `providers` | 否 | 1 | 提供商的数组 |
| `reports` | 否 | 2 | 报告的数组 |
| `hooks` | 否 | 3 | 钩子的数组 |
| `secrets` | 否 | 4 | 密钥的数组。最多 16 个。需要 `network:` 权限 |
| `sources` | 否 | 5 | 来源的数组。最多 8 个 |
| `context` | 否 | 6 | 上下文明细的数组。最多 8 个 |
| `themes` | 否 | 7 | 主题的数组。最多 16 个 |

`plugin.json` 最大 256 KB。如果有表中没有的键，则无法加载。

`id`、`commands` 的 `name`，以及 `context` 的 `agents` 中填写的名称，使用小写字母、数字和连字符，长度为 1～64 个字符，不能以连字符开头。`providers`、`reports`、`sources`、`themes` 的 `id` 也一样。

路径写成相对于插件文件夹的路径。不能使用 `..`、绝对路径，以及指向文件夹之外的符号链接。

### 数组中的键

带 `?` 的键可以省略。

| 数组 | 键 |
| --- | --- |
| `commands[]` | `name`、`description?`、`hint?`、`prompt` |
| `providers[]` | `id`、`name`、`icon?`、`key?`、`endpoints`、`models?`、`usage?` |
| `providers[].key` | `prefix?`、`url?` |
| `providers[].endpoints` | `anthropic?`、`openai?`。至少需要其中一个 |
| `providers[].models` | `url` 加上 `list`、`id`、`name?`、`efforts?`。或者 `url` 加上 `transform` |
| `providers[].usage` | `url` 加上 `plan?`、`windows`（1～8 个）。或者 `url` 加上 `transform` |
| `providers[].usage.windows[]` | `minutes?`、`name?`、`used_percent`、`resets_at?` |
| `reports[]` | `id`、`name`、`commands`（1～8 个）、`files?`（最多 8 个）、`transform` |
| `hooks[]` | `on`、`script` |
| `secrets[]` | `name`、`label`、`url?` |
| `sources[]` | `id`、`name`、`script` |
| `context[]` | `agents`（1～8 个）、`command`、`transform` |
| `themes[]` | `id`、`name`、`scheme`、`colors` |

`models` 和 `usage` 的 `transform` 需要 schema 2。`colors` 中可以填写的颜色见[主题](/docs/plugins/themes)。

## schema 的版本

| schema | 新增内容 | Plyfold |
| --- | --- | --- |
| 1 | `commands`、`providers` | 0.21 |
| 2 | `transform`、`reports` | 0.21.1 |
| 3 | `hooks`、`permissions` | 0.22 |
| 4 | `network:<host>`、`secrets`、`plyfold.fetch` | 0.22 |
| 5 | `sources`、`permission_request`、`pr_create`、`branch_status` | 0.25 |
| 6 | `context` | 0.27 |
| 7 | `themes` | 0.29 |

## 模板的变量

可在命令的 `prompt` 文件中使用。

| 变量 | 值 |
| --- | --- |
| `{{args}}` | 命令名之后输入的文字 |
| `{{cwd}}` | 会话的文件夹 |
| `{{branch}}` | 当前分支 |
| `{{profile}}` | 配置文件的名称 |

## 权限

| 权限 | 可用的调用 |
| --- | --- |
| `git:read` | `git.changedFiles`、`git.diffStat` |
| `checks:run` | `checks.commands`、`checks.run` |
| `session:prompt` | `session.prompt` |
| `notify` | `notify` |
| `network:<host>` | `fetch`。每个主机写一个 |

## 脚本的函数

| 使用位置 | 函数 | 接收的值 | 返回的值 |
| --- | --- | --- | --- |
| `models.transform` | `transform` | 响应的 JSON | `[{ id, name?, efforts? }]` |
| `usage.transform` | `transform` | 响应的 JSON | `{ plan?, windows: [{ minutes?, name?, used_percent, resets_at? }] }` |
| `reports[].transform` | `transform` | `{ command, exit_code, output, files }` | `{ passed, failed, skipped?, failures?: [{ name, message?, file?, line? }] }` |
| `context[].transform` | `transform` | `{ command, output }` | `{ used?, size?, rows: [{ id?, name, kind?, tokens }] }` |
| `hooks[].script` | `handle` | 事件 | 见下表 |
| `sources[].script` | `handle` | `{ on: "source", source, query }` | `[{ id, title, url?, body? }]` |

`handle` 可以是 `async`。`transform` 是同步函数。

## 钩子的事件

所有事件都有 `on` 和 `session: { id, title, profile, agent, branch, repo }`。

| `on` | schema | 附加的值 | 可以返回的值 |
| --- | --- | --- | --- |
| `turn_end` | 3 | `stop_reason` | 无 |
| `session_created` | 3 | 无 | 无 |
| `before_merge` | 3 | `target` | `{ block: "理由" }` |
| `compare_end` | 3 | `comparison: { title, taken, runs: [{ session, profile, branch, files, added, removed, checks: [{ command, status }] }] }` | 无 |
| `permission_request` | 5 | `tool: { title, kind, subagent }` | 无 |
| `pr_create` | 5 | `target` | `{ title?, body? }` |
| `branch_status` | 5 | 无 | `{ state, label?, url? }` |

`state` 是 `pass`、`fail`、`pending`、`neutral` 之一。

## plyfold 的 API

可在钩子中使用。来源中只能使用 `plyfold.fetch`。`transform` 中没有 `plyfold`。

| 调用 | 返回值 |
| --- | --- |
| `plyfold.git.changedFiles()` | `[{ path, added, removed, untracked, binary }]` |
| `plyfold.git.diffStat()` | `{ files, added, removed }` |
| `plyfold.checks.commands()` | 验证命令的数组 |
| `plyfold.checks.run(command)` | `{ command, status, exit_code, output, truncated, duration_ms }` |
| `plyfold.session.prompt(text)` | 无 |
| `plyfold.notify(title, body)` | 无 |
| `plyfold.fetch(url, { method?, headers?, body? })` | `{ status, ok, text, json }` |

`checks.run` 的 `status` 是 `passed`、`failed`、`timeout` 之一。

## 上限

### 脚本

| 项目 | 转换、报告、明细 | 钩子 | 来源 |
| --- | --- | --- | --- |
| 文件 | 64 KB | 64 KB | 64 KB |
| 可连续计算的时间 | 2 秒 | 2 秒 | 2 秒 |
| 内存 | 32 MB | 32 MB | 32 MB |
| 包括等待时间的整体时间 | 无 | 15 分钟 | 30 秒 |
| 输入 | 2 MB | 无 | 无 |
| 输出 | 512 KB | 无 | 100 项 |

“明细”指上下文明细。

### 其他

| 对象 | 上限 |
| --- | --- |
| 插件的文件夹 | 200 个文件，共 4 MB |
| 命令的模板 | 64 KB |
| 提供商的图标 | SVG，64 KB |
| 提供商的请求 | 15 秒，响应 1 MB |
| 模型列表 | 500 个 |
| 报告的 `commands` | 每个 200 字节 |
| 传给报告的文件 | 每个 1 MB |
| 报告的 `failures` | 200 项 |
| 明细的 `rows` | 32 行 |
| 明细命令的等待时间 | 30 秒 |
| `checks.run` | 10 分钟，同时 2 个，输出为末尾的 32 KB |
| `session.prompt` | 32 KB |
| `notify` | `title` 120 个字符，`body` 500 个字符 |
| `fetch` | 一次运行 20 个，每个 15 秒，发送 256 KB，接收 1 MB，请求头 32 个 |
| `before_merge` 的理由 | 500 个字符 |
| `pr_create` | `title` 256 个字符，`body` 60 KB |
| `branch_status` | `label` 120 个字符，返回的值在 60 秒内重复使用 |
| 来源的项目 | `title` 200 字节，`body` 16 KB |
| 来源的 `query` | 200 个字符 |

## 相关页面

- [编写第一个插件](/docs/plugins/first)
- [钩子](/docs/plugins/hooks)
- [主题](/docs/plugins/themes)
- [插件不工作时](/docs/plugins/troubleshooting)
