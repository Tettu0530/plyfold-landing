---
title: 编写第一个插件
description: 准备文件夹和 plugin.json，加载一个最小的插件。同时说明修改后如何重新尝试，以及如何选择 schema。
---

插件是一个文件夹，里面有 `plugin.json` 和它指定的文件，不需要构建。这里编写只添加一个提示词的 `hello`。

## 准备文件夹

1. 点击窗口左侧边缘的**插件**。
2. 点击**手动安装**，再点击**打开文件夹**。存放你自己的插件的文件夹会打开。
3. 在其中创建名为 `hello` 的文件夹。

文件夹名称要与稍后填写的 `id` 相同，不一致时无法加载。

| 操作系统 | 存放插件的位置 |
| --- | --- |
| macOS | `~/Library/Application Support/plyfold/plugins/` |
| Windows | `%APPDATA%\plyfold\plugins\` |
| Linux | `~/.local/share/plyfold/plugins/` |

完成后的结构如下。

```text
plugins/
└── hello/
    ├── plugin.json
    └── prompts/
        └── summarize.md
```

## 编写 plugin.json

创建 `hello/plugin.json`。

```json
{
  "schema": 1,
  "id": "hello",
  "name": "Hello",
  "version": "0.1.0",
  "description": "Ask the agent to summarize the branch",
  "permissions": [],
  "commands": [
    {
      "name": "summarize",
      "description": "Summarize the work on this branch",
      "hint": "[focus]",
      "prompt": "prompts/summarize.md"
    }
  ]
}
```

- `schema` 是这个文件的格式版本。
- `id` 使用小写字母、数字和连字符。
- `name`、`version`、`description` 会显示在插件页面和安装前的确认画面中。
- `prompt` 是相对于插件文件夹的路径。

如果有 Plyfold 不支持的键，加载会失败。这个文件是 JSON，因此也不能写注释。

## 编写提示词

创建 `hello/prompts/summarize.md`。

```markdown
总结 {{cwd}} 中分支 {{branch}} 上的更改。重点关注：{{args}}
```

`{{branch}}` 等变量由 Plyfold 在发送时替换。可用的变量见[斜杠命令](/docs/plugins/commands)。

## 加载并尝试

1. 在插件页面点击**重新读取**。
2. 确认**已安装**中出现 `Hello`。如果显示**无法加载**，请根据该行下方的原因修改，然后再次重新读取。
3. 在 git 仓库中打开一个会话。如果是新建的会话，先发送第一条消息让它开始。
4. 在输入框中输入 `/summarize tests` 并发送。

填好变量的文本会作为普通消息送达智能体。

每次修改文件后都要点击**重新读取**，不需要重启 Plyfold。

> [!TIP]
> 如果开发用的文件夹放在别处，可以在插件文件夹中创建指向它的符号链接。链接的名称要与 `id` 一致。从插件页面删除时，只会删除链接。

## 放到仓库中

团队使用的插件可以放在仓库的 `.plyfold/plugins/<id>/` 中，内容的写法相同。

使用者需要先在插件页面批准一次。每次更改文件后，都需要再次批准。编写期间先放在自己的文件夹中，稳定后再移到仓库，可以减少这些操作。

提供商和主题即使放在仓库中也不会使用。

## 选择 schema

在 `schema` 中填写所用功能需要的版本。较高的版本也能使用之前版本的所有功能。

| schema | 新增的功能 | 需要的 Plyfold |
| --- | --- | --- |
| 1 | 命令、提供商 | 0.21 |
| 2 | 转换、报告 | 0.21.1 |
| 3 | 钩子和权限 | 0.22 |
| 4 | 与外部服务通信、密钥 | 0.22 |
| 5 | 来源，以及 `permission_request`、`pr_create`、`branch_status` 钩子 | 0.25 |
| 6 | 上下文明细 | 0.27 |
| 7 | 主题 | 0.29 |

如果填写的版本低于功能的要求，会显示“hooks need schema 3”这样的原因，并且无法加载。你使用的 Plyfold 不支持的新版本也无法加载。为了让较旧的 Plyfold 也能使用，请填写满足需要的最低版本。

## 相关页面

- [斜杠命令](/docs/plugins/commands)
- [钩子](/docs/plugins/hooks)
- [打包和分享](/docs/plugins/share)
- [插件参考](/docs/plugins/reference)
