---
title: 上下文明细
description: 介绍如何编写插件，读取智能体命令的响应，显示会话的上下文被哪些内容占用。
---

Plyfold 的画面会显示会话使用的上下文总量。添加读取上下文明细的插件后，可以按类别查看其中的内容。需要 schema 6。

## 工作方式

1. 使用者点击输入框中的上下文用量，选择**查看明细**。
2. Plyfold 把 `command` 中的斜杠命令发送给智能体。
3. `transform` 函数读取智能体的响应，整理成明细的各行。
4. Plyfold 显示这些行。

这次交互不会留在对话中，也不计入用量统计。轮次运行期间无法使用。30 秒内没有响应时会中止。

## 编写声明

这是读取 Claude Code 的 `/context` 的示例。文件夹是 `claude-context`。

```json
{
  "schema": 6,
  "id": "claude-context",
  "name": "Claude Code context",
  "version": "0.1.0",
  "description": "Read what fills a Claude Code session's context window from its /context command",
  "context": [
    {
      "agents": ["claude"],
      "command": "/context",
      "transform": "context.js"
    }
  ]
}
```

| 键 | 内容 |
| --- | --- |
| `agents` | 目标智能体的 ID，例如 `claude`、`codex`。1～8 个 |
| `command` | 要发送的斜杠命令。一行，最多 80 字节 |
| `transform` | 读取响应的 `.js` 文件 |

`context` 中最多可以写 8 个。

> [!WARNING]
> `command` 请选择智能体不调用模型就能响应的命令。如果命令被当作普通提示词处理，每次点击**查看明细**都会消耗用量。

## 编写函数

函数接收 `{ command, output }`。`output` 是智能体完整响应的字符串。返回的形式如下。

```js
function transform(input) {
  // input: { command, output }。output 是智能体完整回答的字符串
  return {
    used: 45000,
    size: 400000,
    rows: [
      { id: "system_prompt", name: "System prompt", kind: "used", tokens: 2700 },
      { id: "free_space", name: "Free space", kind: "free", tokens: 322000 },
    ],
  };
}
```

| 键 | 内容 |
| --- | --- |
| `used` | 已使用的 token 数。可省略 |
| `size` | 上下文的大小，是条形长度的基准。省略时使用从智能体收到的大小 |
| `rows[].name` | 行的名称。必填，最多 80 个字符 |
| `rows[].tokens` | token 数。必填，大于或等于 0 的数值 |
| `rows[].kind` | `used`、`free`、`buffer` 之一。省略时为 `used` |
| `rows[].id` | 既定类别的 ID。可省略 |

`buffer` 是智能体为压缩预留的部分。`kind` 不是 `used`、`free`、`buffer` 的行不会显示。最多 32 行，一行都没有时视为失败。

显示顺序为 `used`、`buffer`、`free`。`used` 中按数量从多到少排列。

## 既定的 ID

使用以下 `id` 时，行的名称会以界面语言显示。其他行原样显示 `name`。

| `id` | 中文界面中的显示 |
| --- | --- |
| `system_prompt` | 系统提示词 |
| `system_tools` | 内置工具 |
| `mcp_tools` | MCP 工具 |
| `mcp_instructions` | MCP 说明 |
| `custom_agents` | 自定义智能体 |
| `memory_files` | 记忆文件 |
| `skills` | 技能 |
| `messages` | 对话 |
| `free_space` | 剩余 |
| `autocompact_buffer` | 自动压缩预留 |
| `compact_buffer` | 压缩预留 |

## 读取 Claude Code 的响应

`/context` 的响应是 Markdown，其中有按类别列出 token 数的表格。`context.js` 逐行读取该表格。

```js
// 读取 Claude Code 的 /context 回答：一份 Markdown 报告，其中有按类别列出 token 数的表格。
// 给 Plyfold 认识的行加上 id，使名称以界面语言显示
const IDS = {
  "System prompt": "system_prompt",
  "System tools": "system_tools",
  "MCP tools": "mcp_tools",
  "MCP server instructions": "mcp_instructions",
  "Custom agents": "custom_agents",
  "Memory files": "memory_files",
  "Skills": "skills",
  "Messages": "messages",
  "Free space": "free_space",
  "Autocompact buffer": "autocompact_buffer",
  "Compact buffer": "compact_buffer",
};

// 把 "724"、"2.7k"、"1.2M" 转为 token 数
function tokens(text) {
  const m = /^([\d.]+)\s*([kKmM]?)$/.exec(text.trim());
  if (!m) return null;
  const n = parseFloat(m[1]);
  return Math.round(n * (m[2].toLowerCase() === "k" ? 1e3 : m[2].toLowerCase() === "m" ? 1e6 : 1));
}

function transform(input) {
  const text = input.output;
  const rows = [];
  const total = /\*\*Tokens:\*\*\s*([\d.]+[kKmM]?)\s*\/\s*([\d.]+[kKmM]?)/.exec(text);
  // 按类别的表格。读取标题之后的第一个表格，直到出现不属于表格的行
  const start = text.indexOf("usage by category");
  if (start >= 0) {
    const lines = text.slice(start).split("\n").slice(1);
    let seen = false;
    for (const line of lines) {
      if (!line.startsWith("|")) {
        if (seen) break;
        continue;
      }
      seen = true;
      const cells = line.split("|").slice(1, -1).map((c) => c.trim());
      const count = cells.length >= 2 ? tokens(cells[1]) : null;
      // 表头和分隔行没有数字。deferred 的工具不在上下文中
      if (count === null || /\(deferred\)/i.test(cells[0])) continue;
      const id = IDS[cells[0]];
      const kind = id === "free_space" ? "free" : /buffer/i.test(cells[0]) ? "buffer" : "used";
      rows.push({ id, name: cells[0], kind, tokens: count });
    }
  }
  return { rows, used: total ? tokens(total[1]) : undefined, size: total ? tokens(total[2]) : undefined };
}
```

## 测试

1. 在插件页面点击**重新读取**。
2. 打开目标智能体的会话，发送一次消息。
3. 点击输入框中的上下文用量，选择**查看明细**。

如果没有出现**查看明细**，请确认 `agents` 中的 ID 与该会话的智能体一致。对于已经打开的会话，请先关闭用量的显示，再重新打开。

如果显示**无法读取明细**，后面的文字就是原因。智能体更新后如果改变了响应的格式，会因找不到行而失败。

有两个插件针对同一个智能体时，使用先读取的那个。

## 相关页面

- [转换](/docs/plugins/transforms)
- [输入框](/docs/sessions/composer)
- [插件参考](/docs/plugins/reference)
