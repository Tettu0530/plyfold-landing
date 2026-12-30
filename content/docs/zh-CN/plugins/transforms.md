---
title: 转换
description: 介绍如何用 JavaScript 函数转换提供商的响应，从中取出模型列表或用量，以及如何用 Node 测试。
---

转换是一个小函数，把响应改成 Plyfold 能读取的形式。需要根据金额计算比例，或只显示列表中的部分模型时使用。需要 schema 2。

如果只需指出值的位置，可以使用[提供商](/docs/plugins/providers)中的 JSON Pointer。

## 计算用量

把 `plugin.json` 的 `schema` 设为 `2`，在 `usage` 中写 `transform`。不需要 `windows`。

```json
"usage": { "url": "https://api.example.dev/usage", "transform": "usage.js" }
```

把 `usage.js` 放在插件的文件夹中。

```js
// usage.js
function transform(response) {
  return {
    plan: response.tier,
    windows: [{ minutes: 300, used_percent: (response.spent / response.cap) * 100, resets_at: response.reset }],
  };
}
```

请求由 Plyfold 发送。传给函数的只有按 JSON 解析后的响应，不包括密钥和请求头。

## 筛选模型列表

`models` 中也可以用同样的方式写 `transform`。不需要 `list` 和 `id`。

```json
"models": { "url": "https://api.example.dev/v1/models", "transform": "models.js" }
```

```js
// models.js：只列出可用于聊天的模型的示例
function transform(response) {
  return response.data
    .filter((m) => m.type === "chat")
    .map((m) => ({ id: m.id, name: m.display_name }));
}
```

这里的 `type` 和 `display_name` 是用于说明的名称，请按所用服务的响应修改。

## 返回的形式

| 使用位置 | 返回值 |
| --- | --- |
| `models` | `[{ id, name?, efforts? }]` |
| `usage` | `{ plan?, windows: [{ minutes?, name?, used_percent, resets_at? }] }` |

带 `?` 的项可以省略。

- `used_percent` 返回数值。超出 0～100 的值会变为 0 或 100。
- `resets_at` 是 epoch 秒、epoch 毫秒或 RFC 3339 的时间。
- 形式不符的单项会被跳过。
- 模型最多 500 个，`windows` 最多 8 个。

如果整体形式不对，则视为失败。`models` 请返回数组，`usage` 请返回带有 `windows` 数组的对象。

## 脚本的规则

- 函数名为 `transform`，写成同步函数。
- 所有内容写在一个文件中。不能使用 `import` 和 `require`。
- 没有 `console`、定时器、`fetch` 和 `plyfold`。
- 文件最大 64 KB，计算最长 2 秒，内存最多 32 MB。

[报告](/docs/plugins/reports)和[上下文明细](/docs/plugins/context)的函数也适用同样的规则。

## 测试

转换是普通的 JavaScript，可以先用 Node 尝试。在文件末尾临时加上一行，传入假设的响应。

```js
console.log(transform({ tier: "Pro", spent: 3, cap: 12, reset: 1790000000 }));
```

```sh
node usage.js
```

如果 `used_percent` 为 `25`，说明运行正确。Plyfold 中没有 `console`，请删除加上的这一行后再重新读取。

`models` 的转换失败时，配置文件的**模型**栏下方会显示**无法加载模型**和原因。`usage` 的转换失败时，用量处会显示**插件无法获取用量上限**和原因。

## 相关页面

- [提供商](/docs/plugins/providers)
- [报告](/docs/plugins/reports)
- [插件参考](/docs/plugins/reference)
