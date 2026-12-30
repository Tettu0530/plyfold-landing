---
title: 来源
description: 介绍如何编写插件，从任务管理等服务读取项目列表，并显示在新建会话的“从 issue 开始”中。
---

来源从外部服务读取项目列表。新建会话的画面中会出现**从 issue 开始**，可以用选中的项目填写提示词。需要 schema 5。

## 列出 GitHub 的 Issue

如果只是从 GitHub 的 Issue 开始，不需要插件，参见[从 GitHub 开始](/docs/sessions/from-github)。这里把它用作来源写法的示例。文件夹是 `github-issues`。

`plugin.json`：

```json
{
  "schema": 5,
  "id": "github-issues",
  "name": "GitHub issues",
  "version": "0.1.0",
  "description": "Start a session or a comparison from an open issue in a GitHub repository",
  "permissions": ["network:api.github.com"],
  "secrets": [
    { "name": "repo", "label": "Repository (owner/name)" },
    { "name": "token", "label": "Token with read access to issues", "url": "https://github.com/settings/personal-access-tokens" }
  ],
  "sources": [{ "id": "issues", "name": "GitHub issues", "script": "issues.js" }]
}
```

`issues.js`：

```js
// 按从新到旧的顺序列出仓库中打开的 issue，并用输入的词筛选。仓库和令牌是机密值，
// 由 Plyfold 填入 {{secret:repo}} 和 {{secret:token}}。脚本看不到其内容
async function handle(event) {
  const words = (event.query || "").trim();
  // 机密值按原样书写，以便 Plyfold 填入。只对输入的词进行编码
  const q = `repo:{{secret:repo}}+is:issue+is:open${words ? `+${encodeURIComponent(words)}` : ""}`;
  const res = await plyfold.fetch(`https://api.github.com/search/issues?q=${q}&sort=created&order=desc&per_page=30`, {
    headers: { Accept: "application/vnd.github+json", Authorization: "Bearer {{secret:token}}", "User-Agent": "plyfold" },
  });
  if (!res.ok) throw new Error(`GitHub answered ${res.status}: ${res.text.slice(0, 200)}`);
  return (res.json?.items ?? []).map((i) => ({ id: `#${i.number}`, title: i.title, url: i.html_url, body: i.body ?? "" }));
}
```

## 尝试

1. 在插件页面点击**重新读取**。
2. 在**已安装**中展开该行，设置**密钥**中的两项。第一项是 `owner/name` 形式的仓库名称，第二项是可以读取 Issue 的令牌。
3. 在新建会话的画面中，点击**仓库**一行里的**从 issue 开始**。列表会出现。
4. 在上方的栏中输入文字，停止输入后会重新搜索。
5. 选择项目后，标题、正文和链接会填入提示词。

发送之前可以自由修改提示词。如果已经写了内容，会追加在其后。

**从 issue 开始**会在开始编程会话、并行比较或 Ultra 工作流时出现，在只有对话的会话中不会出现。有多个来源时，在栏的上方切换。

## 声明来源

`sources` 中最多可以写 8 个。

| 键 | 内容 |
| --- | --- |
| `id` | 小写字母、数字和连字符 |
| `name` | 画面上显示的名称。最多 80 个字符 |
| `script` | 声明了 `function handle(event)` 的 `.js` 文件 |

## 接收的值

```json
{ "on": "source", "source": "issues", "query": "" }
```

- `source` 是声明的 `id`。一个脚本用于多个来源时，用它来区分。
- `query` 是使用者输入的词。最初为空，最多 200 个字符。

## 返回的形式

返回 `[{ id, title, url?, body? }]` 数组。

| 键 | 内容 |
| --- | --- |
| `id` | 必填。字符串，或大于或等于 0 的整数 |
| `title` | 必填。在 200 字节处截断 |
| `url` | 以 `https://` 开头。其他值会被忽略 |
| `body` | 正文。在 16 KB 处截断 |

只读取前 100 项。只要有一项缺少 `id` 或 `title`，整个列表就会读取失败。如果服务可能返回缺少这些值的项目，请在返回之前去掉。

失败时，列表的位置会显示**无法读取**和原因。

## 不能做的事

来源不与会话关联，可用的调用只有 `plyfold.fetch`。即使声明了权限，`git`、`notify` 等也会抛出异常。也不会传递正在使用的仓库名称，因此上面的示例用 `secrets` 接收仓库名称。

包括等待时间在内，整体最长 30 秒。通信的规则与[连接外部服务](/docs/plugins/services)相同。

**运行钩子**开关不影响来源。

## 相关页面

- [连接外部服务](/docs/plugins/services)
- [从 Issue 到 PR](/docs/recipes/issue-to-pr)
- [开始会话](/docs/sessions/start)
