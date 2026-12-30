---
title: 连接外部服务
description: 介绍如何从钩子向 Slack 等服务发送请求，包括声明要连接的主机、使用密钥，以及 fetch 的规则。
---

钩子和来源可以通过 HTTPS 向已声明的主机发送请求。钩子需要 schema 4，来源需要 schema 5。转换、报告和上下文明细不能进行通信。

## 通知到 Slack

这个示例在轮次结束时向 Slack 频道发送消息。文件夹是 `slack-on-turn-end`。

`plugin.json`：

```json
{
  "schema": 4,
  "id": "slack-on-turn-end",
  "name": "Slack on turn end",
  "version": "0.1.0",
  "description": "Post to a Slack channel when a session's turn ends, with the files it changed",
  "permissions": ["git:read", "network:hooks.slack.com"],
  "secrets": [{ "name": "webhook_url", "label": "Incoming webhook URL", "url": "https://api.slack.com/messaging/webhooks" }],
  "hooks": [{ "on": "turn_end", "script": "turn-end.js" }]
}
```

`turn-end.js`：

```js
// 把轮次结束的消息发送到 Slack。Webhook URL 是机密值，由 Plyfold 填入 {{secret:webhook_url}}。
// 只有当它指向这个插件声明的主机 hooks.slack.com 时才会发送。脚本看不到 URL
async function handle(event) {
  const files = await plyfold.git.changedFiles();
  const s = event.session ?? {};
  const where = [s.repo, s.branch].filter(Boolean).join(" ");
  const lines = [`*${s.title || "A session"}* finished a turn${where ? ` (${where})` : ""}.`];
  if (files.length > 0) {
    const added = files.reduce((n, f) => n + (f.added || 0), 0);
    const removed = files.reduce((n, f) => n + (f.removed || 0), 0);
    lines.push(`${files.length} files changed, +${added} -${removed}`);
  }
  const res = await plyfold.fetch("{{secret:webhook_url}}", { method: "POST", body: { text: lines.join("\n") } });
  if (!res.ok) throw new Error(`Slack answered ${res.status}: ${res.text.slice(0, 200)}`);
}
```

按以下步骤尝试。

1. 在插件页面点击**重新读取**。
2. 在**已安装**中展开该行。**可以做的事**中会显示**连接到 hooks.slack.com**。
3. 点击**密钥**中的**设置**，保存 Webhook URL。
4. 在 git 仓库的会话中发送消息。轮次结束后，消息会发送到 Slack。

这个示例调用了 `git.changedFiles()`，因此在不使用仓库的对话中会失败并显示警告。

## 声明要连接的主机

在 `permissions` 中写 `network:<host>`。有两个主机时，就写两个。

```json
"permissions": ["network:api.example.dev", "network:hooks.slack.com"]
```

可以写的是小写的公共 DNS 名称。以下写法会被拒绝。

- 带有 `https://`、路径或端口
- `*.example.com` 这样的通配符
- IP 地址
- `localhost`、`.local`、`.internal`、`.lan`、`.home` 等本地主机名

即使声明了 `api.example.dev`，也不能连接到 `example.dev` 或其他子域名。

声明的主机会在安装前的确认画面和插件页面中显示为**连接到（主机名）**。

## 使用密钥

令牌和 Webhook URL 请在 `secrets` 中声明，由使用者填写。不要直接写在脚本或 `plugin.json` 中。

| 键 | 内容 |
| --- | --- |
| `name` | 小写字母、数字和下划线，最多 40 个字符。不能以下划线开头 |
| `label` | 画面上显示的名称。最多 80 个字符 |
| `url` | 点击**获取**时打开的页面。仅限 `https://`。可省略 |

最多可以声明 16 个。使用 `secrets` 时，至少需要一个 `network:` 权限。

在脚本中写作 `{{secret:名称}}`，可用于 URL、请求头的值和正文。

```js
await plyfold.fetch("https://api.example.dev/items", {
  headers: { Authorization: "Bearer {{secret:token}}" },
});
```

- 脚本交出请求之后，由 Plyfold 填入值。脚本无法读取该值。
- 如果响应中包含该值，会替换为 `[secret]`。不足 4 字节的短值不会被替换。
- 使用尚未设置的值时，`fetch` 会抛出异常。
- 值按插件的文件夹分别保存在操作系统的凭据存储中。仿冒 ID 的其他插件无法使用。

`secrets` 也可以接收密码以外的设置值。[来源](/docs/plugins/sources)的示例就用它接收仓库名称。

## fetch 的用法

```text
await plyfold.fetch(url, { method?, headers?, body? })
  → { status, ok, text, json }
```

- `method` 是 `GET`（默认）、`POST`、`PUT`、`PATCH` 或 `DELETE`。
- `body` 传入对象时，会转为 JSON 发送，并加上 `Content-Type: application/json`。如果你自己写了 `Content-Type`，则使用你写的。
- `status` 为 200～299 时，`ok` 为 `true`。
- `json` 是按 JSON 解析后的响应。无法解析时为 `null`。

404 或 500 不会抛出异常，请检查 `res.ok`。无法连接、超时，或向未声明的主机发送请求时，会抛出异常。

## 上限

| 项目 | 上限 |
| --- | --- |
| 一次运行可发送的请求 | 20 个 |
| 每个请求的等待时间 | 15 秒 |
| 发送的正文 | 256 KB |
| 接收的响应 | 1 MB |
| 请求头 | 32 个 |

不会跟随重定向，301 或 302 会原样出现在 `status` 中。请声明重定向目标的主机，直接调用最终的 URL。

不能指定 `Host`、`Content-Length`、`Transfer-Encoding`、`Connection` 请求头。

## 相关页面

- [钩子](/docs/plugins/hooks)
- [来源](/docs/plugins/sources)
- [插件的权限和安全](/docs/plugins/permissions)
