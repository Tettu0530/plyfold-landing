---
title: 钩子
description: 介绍如何编写在轮次结束、合并之前等时机运行的处理，包括所有事件接收和可以返回的值，以及可用的调用。
---

钩子是会话中发生某件事时运行的 JavaScript 函数，从 schema 3 起可用。`permission_request`、`pr_create`、`branch_status` 需要 schema 5。

## 编写钩子

这个示例在每个轮次结束时运行 lint，如果有问题就让智能体修复。文件夹是 `lint-after-turn`。

`plugin.json`：

```json
{
  "schema": 3,
  "id": "lint-after-turn",
  "name": "Lint after a turn",
  "version": "0.1.0",
  "description": "After a turn that changed files, run the repository's lint check and send any problems to the agent",
  "permissions": ["git:read", "checks:run", "session:prompt"],
  "hooks": [{ "on": "turn_end", "script": "turn-end.js" }]
}
```

`turn-end.js`：

```js
// 在更改了文件的轮次之后，运行仓库的 lint（“仓库”页面的“验证命令”中第一个包含 "lint" 的命令），
// 并把发现的问题发送给智能体。由这个钩子启动的轮次不会运行钩子，因此不会循环
async function handle(event) {
  const files = await plyfold.git.changedFiles();
  if (files.length === 0) return;
  const lint = (await plyfold.checks.commands()).find((c) => c.includes("lint"));
  if (!lint) return;
  const result = await plyfold.checks.run(lint);
  if (result.status === "passed") return;
  await plyfold.session.prompt(`\`${lint}\` reports problems after your changes in ${event.session.branch ?? "this session"}. Fix them:\n\n${result.output.slice(-6000)}`);
}
```

尝试之前，先打开窗口左侧边缘的**仓库**，选择目标仓库，在**验证命令**中填写 `npm run lint` 等命令。

`changedFiles()` 返回的内容也包括之前轮次的更改。在 worktree 的会话中，是从会话开始时起的更改；在原文件夹中工作的会话中，是未提交的更改。

> [!WARNING]
> `plyfold.session.prompt` 会启动新的轮次，并消耗相应的用量。

## 脚本的规则

- 声明 `function handle(event)`，可以是 `async`。
- 所有内容写在一个文件中。不能使用 `import`、`require`、定时器和 `console`。
- 同一个文件可以用于多个事件，用 `event.on` 区分是哪个事件。
- 在 `permissions` 中写上所用操作的权限。调用没有写明的操作会抛出异常。
- 每次连续计算最长 2 秒，包括等待时间在内，整体最长 15 分钟。

`hooks` 中列出事件和脚本的组合。

```json
"hooks": [
  { "on": "turn_end", "script": "hook.js" },
  { "on": "session_created", "script": "hook.js" }
]
```

## 事件列表

| `on` | 运行时机 | 附加的值 | 可以返回的值 |
| --- | --- | --- | --- |
| `turn_end` | 轮次没有出错地结束 | `stop_reason` | 无 |
| `session_created` | 会话已创建 | 无 | 无 |
| `before_merge` | Plyfold 即将合并会话的分支 | `target` | `{ block }` |
| `compare_end` | 并行比较因采用了其中一个而结束 | `comparison` | 无 |
| `permission_request` | 智能体正在等待使用工具的许可 | `tool` | 无 |
| `pr_create` | Plyfold 即将创建 PR | `target` | `{ title?, body? }` |
| `branch_status` | Git 窗格读取分支的状态 | 无 | `{ state, label?, url? }` |

对于可以返回的值为“无”的事件，无论返回什么都会被忽略。

## 接收的值

所有事件都有 `on` 和 `session`。

```json
{
  "on": "turn_end",
  "session": { "id": "s1a2…", "title": "Fix the parser", "profile": "claude", "agent": "claude",
               "branch": "plyfold/s1a2…", "repo": "plyfold" },
  "stop_reason": "end_turn"
}
```

`repo` 是仓库文件夹的名称，不会传递路径。在不使用仓库的会话中，`repo` 和 `branch` 为 `null`。在原文件夹中工作的会话中，`branch` 也可能为 `null`。

### turn_end

`stop_reason` 是智能体返回的结束原因，正常结束时为 `end_turn`。中途停止的轮次也可能触发钩子，如果只想在完成时处理，请检查 `event.stop_reason === "end_turn"`。

以下轮次不会触发。

- 因错误而结束
- 达到用量上限
- 由钩子通过 `plyfold.session.prompt` 启动

### compare_end

针对被采用的会话运行。

```text
comparison: {
  title,
  taken,        // 被采用的会话的 ID
  runs: [{ session, profile, branch, files, added, removed, checks: [{ command, status }] }]
}
```

### permission_request

`tool` 是 `{ title, kind, subagent }`。子智能体请求许可时，`subagent` 为 `true`。钩子不能允许或拒绝请求。自动允许的操作不会触发。

## 返回值

### 阻止合并

`before_merge` 的 `target` 是仓库中当前检出的分支。返回 `{ block: "理由" }` 会中止合并，画面上会显示插件名称和理由。

```js
// 不允许直接合并到 main 的示例
function handle(event) {
  if (event.target === "main") return { block: "请通过 PR 合并到 main" };
}
```

- 理由最多 500 个字符。空字符串不会阻止合并。
- 钩子抛出异常或超时时，合并会继续进行。对于必须阻止的条件，请自行处理错误并返回 `block`。
- 能阻止的是从 Plyfold 进行的合并，不能阻止在 GitHub 或终端中进行的合并。

### 设置 PR 的标题和正文

`pr_create` 可以返回 `{ title, body }`，也可以只返回其中一个。`target` 与 `before_merge` 相同。

```js
// 在标题开头加上仓库名称的示例
function handle(event) {
  return { title: `[${event.session.repo}] ${event.session.title}` };
}
```

标题会在 256 个字符处截断，正文会在 60 KB 处截断。

多个插件都有返回值时，标题和正文分别使用最先返回的值。在并行比较画面中填写标题或正文后再创建 PR 时，也以钩子的值为准。

### 在 Git 窗格中显示状态

`branch_status` 用于在 Git 窗格中显示一行信息，例如 CI 的结果。

| 键 | 内容 |
| --- | --- |
| `state` | `pass`、`fail`、`pending`、`neutral` 之一。其他值不会显示该行 |
| `label` | 行中显示的短文本。最多 120 个字符 |
| `url` | 点击后打开的页面。以 `https://` 开头 |

返回的值会在 60 秒内重复使用。失败时，该行会显示原因。

## 可用的调用

| 调用 | 权限 | 返回值 |
| --- | --- | --- |
| `plyfold.git.changedFiles()` | `git:read` | `[{ path, added, removed, untracked, binary }]` |
| `plyfold.git.diffStat()` | `git:read` | `{ files, added, removed }` |
| `plyfold.checks.commands()` | `checks:run` | 仓库中登记的验证命令的数组 |
| `plyfold.checks.run(command)` | `checks:run` | `{ command, status, exit_code, output, truncated, duration_ms }` |
| `plyfold.session.prompt(text)` | `session:prompt` | 无。向会话发送消息 |
| `plyfold.notify(title, body)` | `notify` | 无。发送操作系统的通知 |
| `plyfold.fetch(url, options)` | `network:<host>` | 见[连接外部服务](/docs/plugins/services) |

它们都返回 Promise，调用时要加 `await`。

- 传给 `checks.run` 的命令要与 `checks.commands()` 中的完全一致。`status` 是 `passed`、`failed`、`timeout` 之一。10 分钟后会被停止。`output` 中是末尾的 32 KB。所有钩子合计，最多同时运行 2 个。
- `session.prompt` 的文本最大 32 KB。不能发送空字符串。
- `notify` 的 `title` 最多 120 个字符，`body` 最多 500 个字符。`title` 必填。Plyfold 的窗口处于活动状态时，不会显示通知。

在不使用仓库的会话中，`git` 的调用和 `checks.run` 会抛出异常。

## 运行顺序和失败

一个事件有多个钩子时，会逐个依次运行。你自己安装的插件在前，已批准的仓库插件在后。

钩子失败时，会话中会出现警告。钩子失败不会使会话或合并停止。想查看中间的值时，可以像 `throw new Error(JSON.stringify(event))` 这样抛出异常，内容会显示在警告中。

## 相关页面

- [连接外部服务](/docs/plugins/services)
- [插件的权限和安全](/docs/plugins/permissions)
- [插件参考](/docs/plugins/reference)
- [设置仓库](/docs/git/repository-setup)
