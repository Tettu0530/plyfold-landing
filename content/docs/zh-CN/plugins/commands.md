---
title: 斜杠命令
description: 介绍如何把提示词模板添加为斜杠命令，以及可以使用的变量和名称重复时的处理方式。
---

命令是用 Markdown 编写的提示词模板，从 schema 1 起可用，不需要脚本，也不需要权限。

## 编写命令

这里以 `/release-notes` 为例，让智能体起草发布说明。文件夹是 `release-notes`。

`plugin.json`：

```json
{
  "schema": 1,
  "id": "release-notes",
  "name": "Release notes",
  "version": "0.1.0",
  "description": "Draft release notes from the commits since a tag",
  "permissions": [],
  "commands": [
    {
      "name": "release-notes",
      "description": "Draft release notes since a tag",
      "hint": "[tag]",
      "prompt": "prompts/release-notes.md"
    }
  ]
}
```

`prompts/release-notes.md`：

```markdown
为 {{cwd}} 中分支 {{branch}} 上的工作起草发布说明。

阅读 {{args}} 之后的提交（没有指定时，从最新的标签开始），把用户能看到的更改
归入 Added、Changed 和 Fixed。不要写重构和测试。每项更改写成简短的一行。
```

| 键 | 内容 |
| --- | --- |
| `name` | 在 `/` 之后输入的名称。使用小写字母、数字和连字符，最多 64 个字符 |
| `description` | 列表中显示的说明。可省略 |
| `hint` | 在名称旁以浅色显示的参数提示。可省略 |
| `prompt` | 模板文件。UTF-8，最大 64 KB |

`commands` 中可以列出任意数量的命令。同一个 `name` 不能使用两次。

## 变量

| 变量 | 填入的值 |
| --- | --- |
| `{{args}}` | 命令名之后输入的全部文字，去掉前后的空白 |
| `{{cwd}}` | 会话的文件夹 |
| `{{branch}}` | 当前分支。没有时为空 |
| `{{profile}}` | 会话的配置文件名称 |

变量只是原样替换文字，不能编写条件分支或计算。没有参数时该怎么做，请像示例那样用文字写明。

如果在 `{{ }}` 中写了表中没有的名称，整个插件会变成**无法加载**状态。模板中无法写出 `{{` 这两个字符本身。

## 使用命令

1. 在插件页面点击**重新读取**。
2. 在会话的输入框中输入 `/`。添加的命令排在智能体的命令之后，并带有插件名称。
3. 输入 `/release-notes v0.2.0` 这样的内容并发送。

对话中保留的是填好变量后的文本。它作为普通消息送达智能体，智能体不会知道它来自插件。输入框中的附件也会一起发送。

插件的命令只能在已经开始的会话中使用。在新会话的第一条消息中，列表里不会出现这些命令。

## 名称重复时

- 如果智能体有同名命令，会使用智能体的命令。插件的命令不会出现在列表中。
- Plyfold 也有 `/clear`、`/handoff`、`/ultra-workflow` 和 `/cd`。在可以使用这些命令的会话中，同名的插件命令不会出现在列表中。
- 如果两个插件有同名命令，会使用先读取的那个。你自己安装的插件优先，其中按文件夹名称的顺序读取。

智能体更新后也可能增加同名命令。与 `review` 这样的通用词相比，`team-review` 这样能看出用途的名称更稳妥。

## 相关页面

- [编写第一个插件](/docs/plugins/first)
- [输入框](/docs/sessions/composer)
- [钩子](/docs/plugins/hooks)
