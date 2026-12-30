---
title: 插件不工作时
description: 按症状说明原因和解决方法，包括无法加载、命令不出现、钩子不运行和通信失败等情况。
---

首先查看插件页面的**已安装**。点击**重新读取**后，确认该行的显示。原因以英文显示。

## 列表中没有

- 确认文件夹的位置。路径应为 `plugins/<id>/plugin.json` 的形式，插件的文件夹要直接放在 `plugins` 之下。
- 仓库的插件，只有侧边栏中有该仓库的会话时才会出现在列表中。请创建一个会话。
- 检查搜索栏中是否还留有文字。

## 显示“无法加载”

原因显示在该行下方。修改一处并重新读取后，可能会出现下一个原因。

| 原因中包含的文字 | 解决方法 |
| --- | --- |
| `plugin.json is missing` | 把 `plugin.json` 直接放在文件夹下 |
| `unknown field` | 拼写错误，或是不能使用的键。与[插件参考](/docs/plugins/reference)的表对照 |
| `differs from the folder name` | 让 `id` 与文件夹名称相同 |
| `use lowercase letters, digits and hyphens` | 使用不含大写字母、空格和下划线的名称 |
| `needs a newer Plyfold` | 更新 Plyfold |
| `need schema` 或 `needs schema` | 把 `schema` 的数字提高到所写的版本 |
| `unknown variable` | 模板的 `{{ }}` 中使用 `args`、`cwd`、`branch`、`profile` 之一 |
| `permissions are for hooks and sources` | 没有钩子也没有来源，因此将 `permissions` 留空 |
| `secrets are sent to network hosts` | 添加 `network:<host>` 权限 |
| `name one public host` | `network:` 之后只写主机名 |
| `is missing` | 确认指定的文件是否存在，包括大小写是否一致 |
| `has a contrast of` | 提高主题的对比度。参见[主题](/docs/plugins/themes)的“可读性条件” |
| `more than 200 files`、`more than 4 MB` | 把 `.git` 和 `node_modules` 移到文件夹之外 |

## 回到“待批准”

仓库的插件在每次文件更改后都需要批准。`git pull` 和切换分支也会使文件更改。请确认内容后点击**批准**。

如果有工具向插件的文件夹中写入文件，就会反复回到这个状态。请把写入位置改到文件夹之外。

## 命令不出现

- 在已经开始的会话中尝试。新会话的第一条消息中不会出现。
- 如果智能体或 Plyfold 有同名命令，插件的命令不会出现。请更改 `name`。
- 如果是仓库的插件，确认是否已经批准。

## 无法选择提供商，或模型不出现

- 在认证中选择**自定义提供商**后，才会出现**提供商**的选项。
- 确认是否有适合智能体的 `endpoints`。Claude Code 使用 `anthropic`，Codex 和 OpenCode 使用 `openai`。
- 放在仓库中的插件的提供商不会使用。请放到你自己的插件文件夹中。
- 如果**模型**栏下方显示**无法加载模型**，请查看后面的原因。也请确认 `list` 和 `id` 的位置。
- 如果用量一直显示**无法获取**，请查看一起显示的原因，再检查密钥和 `usage` 的写法。转换可以[用 Node 尝试](/docs/plugins/transforms)。

## 钩子不运行

- 检查**运行钩子**是否已开启。
- `turn_end` 在因错误结束的轮次、达到用量上限的轮次和由钩子启动的轮次中不会运行。
- `permission_request` 在自动允许的操作中不会运行。
- `compare_end` 在采用其中一个并合并时运行。
- `notify` 的通知在 Plyfold 的窗口处于活动状态时不会显示。请切换到其他应用后尝试。

要查看钩子是否运行过，可以在 `handle` 的开头临时加上 `throw new Error("ran")`。如果运行了，会话中会出现警告。用 `before_merge` 尝试时请注意，合并会照常进行。

### 钩子或来源出错

| 原因中包含的文字 | 解决方法 |
| --- | --- |
| `needs the "…" permission` | 把该权限添加到 `permissions`。在来源中，即使添加也只能使用 `fetch` |
| `needs a "network:<host>" permission` | 添加所连接主机的权限 |
| `is not one of the hosts this plugin declares` | 让连接的主机与 `network:` 中的主机名一致，包括子域名 |
| `is not a plain https URL` | 使用以 `https://` 开头，不含端口和用户名的 URL |
| `is not declared or not set on the Plugins screen` | 在插件页面的**密钥**中填写值。也请确认名称是否有误 |
| `is not one of the repository's checks` | 在**仓库**页面的**验证命令**中登记相同的字符串 |
| `at most 20 requests` | 减少一次运行中发送的请求 |
| `computed for more than` | 修改繁重的计算或无限循环 |
| `ran longer than` | 缩短等待时间。钩子最长 15 分钟，来源最长 30 秒 |
| `declares no function handle(event)` | 把函数名改为 `handle` |
| `has no id`、`has no title` | 让来源返回的所有项目都带有 `id` 和 `title` |

`fetch` 的 `status` 为 301 或 302 时，请直接调用重定向目标的 URL。不会跟随重定向。

## 报告的数量不显示

- 检查验证命令是否以 `commands` 中的某一项开头。如果登记的是 `npm test`，就不会生成 `cargo test` 的报告。
- 超时和中断时，报告不会运行。
- 安装插件之前的结果不会带有数量。请再次点击**运行验证**。
- 函数的失败不会显示在画面上。请[用 Node 尝试](/docs/plugins/reports)。

## 显示“无法打开插件包”

原因会显示在画面上。常见的原因有两种：`plugin.json` 位于 zip 中较深的文件夹里，或混入了符号链接。所有情况见[打包和分享](/docs/plugins/share)。

如果在**手动安装**中显示**这不是 .plyfold-plugin 文件**，请确认扩展名。扩展名仍为 `.zip` 时无法安装。

## 相关页面

- [使用插件](/docs/plugins/use)
- [插件参考](/docs/plugins/reference)
- [故障排除](/docs/reference/troubleshooting)
