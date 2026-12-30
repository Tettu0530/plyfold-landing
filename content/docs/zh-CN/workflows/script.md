---
title: 脚本 API
description: 工作流脚本的参考，列出可用的函数、参数和返回值，以及带类型的结果、重试和时间限制的用法。
---

工作流的脚本通常由智能体编写。想在允许之前阅读内容，或想指定具体行为时，可以参考本页。

## 脚本的形式

脚本是 JavaScript，作为 async 函数的函数体运行。可以在最外层使用 `await` 和 `return`。

```js
plyfold.phase("Tests");
const results = await Promise.all(
  inputs.files.map((file) => plyfold.agent({ prompt: `为 ${file} 添加测试` })),
);
return { done: results.filter((r) => r.status === "done").length };
```

- `inputs` 中是运行时传入的值。
- `return` 的值就是结果。请返回可以转换为 JSON 的值。
- 用 `Promise.all` 并列时，会一次开始到同时运行数的上限，其余的排队等待。
- 不能使用文件、网络、计时器和 `require`。读写文件和运行命令要交给会话或 `plyfold.run`。
- 一次都不调用 `plyfold.agent` 的脚本不会被接受。
- 脚本结束时，没有 `await` 的会话也会停止。

## 运行时的参数

智能体通过名为 `run_workflow` 的工具，传入脚本和以下的值。

| 参数 | 内容 | 默认 |
| --- | --- | --- |
| `script` | 脚本。必填 | |
| `title` | 显示在允许界面等处的标题 | |
| `inputs` | 传给脚本的 JSON | |
| `profile` | 没有为会话单独指定时使用的配置文件 | 与发起请求的会话相同 |
| `profiles` | 可以使用的配置文件列表 | 无限制 |
| `concurrency` | 同时运行的数量。最多 8 | 4 |
| `max_sessions` | 会话总数。最多 50 | 50 |
| `access` | `read_only`、`workspace_write`、`full_access` 之一 | `full_access` |
| `budget_tokens` | 所有会话合计可以使用的 token | 无限制 |
| `commands` | 用 `plyfold.run` 运行的命令列表 | 无 |

`access` 对应允许界面上的**沙盒**。**无限制**只能由人选择，因此给 `access` 传入 `unrestricted` 不会被接受。

## 运行会话

### plyfold.agent

开始一个新会话，并等待轮次结束。

```js
const result = await plyfold.agent({
  prompt: "为 src/date.ts 添加测试",
  title: "date.ts",
  retries: 1,
  timeout_minutes: 30,
});
```

| 参数 | 内容 |
| --- | --- |
| `prompt` | 指令。必填。会话看不到原来的对话，因此前提也要写上 |
| `profile` | 使用的配置文件 |
| `title` | 会话的标题 |
| `model`、`effort` | 该配置文件可选的模型和推理强度 |
| `workspace` | 工作的位置。见下一张表 |
| `from` | 从指定会话的工作接着开始 |
| `schema` | 回答的形式。见[带类型的结果](#带类型的结果) |
| `retries` | 失败时重试的次数。0～3，默认 0 |
| `timeout_minutes` | 时间限制（分钟）。最多 240 |

### 工作的位置

| `workspace` | 位置 | 编辑 |
| --- | --- | --- |
| `"worktree"`（默认） | 专用的 worktree。从请求运行工作流的会话当前检出的提交开始 | 可以 |
| `"shared"` | 发起请求的会话的文件夹 | 不可以 |
| `"none"` | 空文件夹 | 不可以 |

`from` 要传入在同一个工作流中开始、且轮次已结束的会话的 `session`。该会话未提交的更改也会一并带入。`from` 只能与 `"worktree"` 一起使用。

在用 `from` 开始的 worktree 中，只有接续的会话和被接续的会话之中有一方可以运行命令时，才会运行[仓库的准备](/docs/git/repository-setup)。

```js
const draft = await plyfold.agent({ prompt: "实现 docs/export.md 中描述的 CSV 导出" });
const tested = await plyfold.agent({ prompt: "为 CSV 导出添加测试", from: draft.session });
return { branch: tested.branch };
```

### 返回值

| 字段 | 内容 |
| --- | --- |
| `session` | 会话的 ID。传给 `from` 或 `plyfold.reply` |
| `title`、`profile` | 标题和配置文件 |
| `status` | `"done"`、`"failed"`、`"stopped"` 之一 |
| `text` | 最后的回答 |
| `data` | 传入 `schema` 时的值。不符合形式时为 `null` |
| `branch` | 工作所在的分支 |
| `changes` | 更改量。`files`、`added`、`removed` |
| `error` | 失败的原因 |
| `notes` | 没有妨碍继续、但确实发生了的问题，例如无法选择指定的模型 |

会话失败时不会抛出异常，请检查 `status` 来分支处理。以下情况会抛出异常：参数有误、达到会话数或 token 的上限、工作流已停止。

### plyfold.reply

向工作流开始的会话发送后续指令。对话和 worktree 原样延续。返回值的形式与 `plyfold.agent` 相同。

```js
const first = await plyfold.agent({ prompt: "重构 src/date.ts" });
const second = await plyfold.reply(first.session, "接下来把调用方也改好");
return second.text;
```

第三个参数可以传入 `{ schema }`。不能传入 `retries` 和 `timeout_minutes`。

## 带类型的结果

传入 `schema` 后，可以用固定形式的值接收回答。Plyfold 会指示会话用 JSON 回答，确认形式后再放入 `data`。

```js
const survey = await plyfold.agent({
  prompt: "列出缺少测试的模块",
  workspace: "shared",
  schema: {
    type: "object",
    required: ["modules"],
    additionalProperties: false,
    properties: {
      modules: {
        type: "array",
        items: {
          type: "object",
          required: ["path"],
          properties: {
            path: { type: "string" },
            risk: { enum: ["low", "high"] },
          },
        },
      },
    },
  },
});
if (!survey.data) return { error: survey.error };

const results = await Promise.all(
  survey.data.modules.map((m) => plyfold.agent({ prompt: `为 ${m.path} 添加测试` })),
);
return results.map((r) => ({ title: r.title, status: r.status, branch: r.branch }));
```

可以使用 JSON Schema 的一部分。

| 关键字 | 内容 |
| --- | --- |
| `type` | `object`、`array`、`string`、`number`、`integer`、`boolean`、`null`。可以用数组写多个 |
| `properties`、`required` | 对象的字段，以及必填的字段 |
| `additionalProperties` | 设为 `false` 时，不允许出现没有写明的字段 |
| `items` | 数组的元素 |
| `enum` | 可选的值 |
| `description` | 给智能体的说明 |

回答不符合形式时，最多重新询问 2 次。仍不符合时，`status` 为 `"failed"`，`data` 为 `null`，`error` 中是不符合的地方。

## 重试和时间限制

`retries` 对 `status` 为 `"failed"` 的轮次有效，例如智能体出错、异常退出、达到用量上限等。Plyfold 会在同一个会话和 worktree 中，告知错误内容并要求继续。被停止而变为 `"stopped"` 的轮次不会重试。

`timeout_minutes` 是第一个轮次加上重新询问和重试的总时间。超过后轮次会停止，`status` 变为 `"stopped"`。

想换一个配置文件重做时，在脚本中分支处理。请把配置文件的名称换成你自己环境中的名称。

```js
let result = await plyfold.agent({ prompt: inputs.task, profile: "claude", retries: 1 });
if (result.status === "failed") {
  result = await plyfold.agent({ prompt: inputs.task, profile: "codex" });
}
return { status: result.status, branch: result.branch };
```

## 其他函数

`plyfold.ask` 和 `plyfold.state` 的示例只是展示写法的片段。在实际的脚本中，要与 `plyfold.agent` 组合使用。

### plyfold.run

运行 `commands` 中写明的命令，并接收结果。传入的字符串要与 `commands` 中的完全相同。

```js
const fix = await plyfold.agent({ prompt: "修复失败的日期测试" });
let check = await plyfold.run("npm test", { session: fix.session });
if (check.status !== "passed") {
  await plyfold.reply(fix.session, `npm test 失败了：\n${check.output}`);
  check = await plyfold.run("npm test", { session: fix.session });
}
return { branch: fix.branch, tests: check.status };
```

要运行这个示例，给 `commands` 传入 `["npm test"]`。

传入 `session` 时，命令在该会话的 worktree 中运行（该会话的轮次必须已经结束）。省略 `session` 时，在发起请求的会话的文件夹中运行。

| 返回值的字段 | 内容 |
| --- | --- |
| `command` | 运行的命令 |
| `status` | `"passed"`、`"failed"`、`"timeout"` 之一 |
| `exit_code` | 退出码 |
| `output` | 输出的末尾部分 |
| `truncated` | 输出是否被截断 |
| `duration_ms` | 耗时（毫秒） |

### plyfold.ask

向人提问，并等待回答。一次只能有 1 个问题。

```js
const target = await plyfold.ask({
  question: "客户端应该迁移到哪个 API 版本？",
  options: ["v2", { label: "v3", description: "需要 Node 20" }],
  other: true,
});
```

| 参数 | 内容 |
| --- | --- |
| `question` | 问题的文字 |
| `options` | 选项。字符串或 `{ label, description }`。省略时由人自由填写回答 |
| `multiple` | 设为 `true` 时可以多选 |
| `other` | 设为 `true` 时，除了选项还可以自由填写 |

返回值是所选的标签或填写的文字。使用 `multiple` 时为数组。只有问题时，也可以写成 `plyfold.ask("...")`。

### plyfold.state

在脚本和会话之间共享值。

```js
await plyfold.state.set("api_version", "v3");
const version = await plyfold.state.get("api_version");
const all = await plyfold.state.get();
```

`get` 省略键时返回所有值。给 `set` 传入 `null`，该键会被删除。多次写入同一个键时，保留最后的值。

工作流的会话通过 `workflow_state_get` 和 `workflow_state_set` 这两个工具读写同样的值。

### plyfold.phase 和 plyfold.log

- `plyfold.phase("Tests")`：为阶段命名。之后开始的会话会在侧边面板中归入该阶段。
- `plyfold.log("checked", 3)`：在**日志**中写入 1 行。可以传入任意多个值。

## 允许之前的检查

在请求允许之前，Plyfold 会用临时的值运行一次脚本。会话和命令都不会开始。

检查时，`plyfold.agent` 返回 `"done"` 和空的 `text`。有 `schema` 时，`data` 中是符合形式的临时值。`plyfold.run` 返回 `"passed"`，`plyfold.ask` 返回第一个选项。

以 `text` 的内容为前提的处理，如果遇到空字符串会抛出异常，就无法通过检查。需要值时，请使用 `schema`。

## 相关页面

- [运行工作流](/docs/workflows/run)
- [限制和安全](/docs/workflows/limits)
- [Ultra 工作流](/docs/workflows/ultra)
