---
title: 报告
description: 介绍如何编写插件，读取测试或 lint 的输出，在并行比较的验证结果中显示通过和失败的数量。
---

报告从验证命令的输出中取出数量和失败列表，结果显示在并行比较中该命令的旁边。需要 schema 2。

验证命令本身由使用者在**仓库**页面登记，参见[验证命令](/docs/compare/verify)。

## 编写报告

这是读取 `cargo test` 输出的示例。文件夹是 `cargo-test-report`。

`plugin.json`：

```json
{
  "schema": 2,
  "id": "cargo-test-report",
  "name": "cargo test report",
  "version": "0.1.0",
  "description": "Count passed, failed and ignored tests from cargo test output, with each failure",
  "permissions": [],
  "reports": [
    {
      "id": "cargo-test",
      "name": "cargo test",
      "commands": ["cargo test", "cargo nextest run"],
      "transform": "cargo-test.js"
    }
  ]
}
```

`cargo-test.js`：

```js
// 读取 `cargo test` 输出的末尾，取出每个测试二进制文件的 "test result" 行，以及失败测试的 panic
function transform(input) {
  let passed = 0, failed = 0, skipped = 0;
  for (const m of input.output.matchAll(/test result: \w+\. (\d+) passed; (\d+) failed; (\d+) ignored/g)) {
    passed += Number(m[1]);
    failed += Number(m[2]);
    skipped += Number(m[3]);
  }
  const failures = [];
  for (const m of input.output.matchAll(/---- (\S+) stdout ----\n[\s\S]*?panicked at ([^:\n]+):(\d+):\d+:\n([^\n]*)/g)) {
    failures.push({ name: m[1], file: m[2], line: Number(m[3]), message: m[4] });
  }
  return { passed, failed, skipped, failures };
}
```

## 读取哪些命令的输出

在 `commands` 中写 1～8 个目标命令，每个最多 200 字节。如果登记的验证命令与其中之一相同，或以其中之一开头，就会读取它的输出。

| 验证命令 | 是否与 `cargo test` 匹配 |
| --- | --- |
| `cargo test` | 匹配 |
| `cargo test -p core` | 匹配 |
| `cd crates && cargo test` | 匹配。开头的 `cd <文件夹> &&` 会被跳过 |
| `cargo tests` | 不匹配 |

如果登记的是 `npm test` 这样的脚本名，即使其中运行了 `cargo test` 也不会匹配。请把该名称也加到 `commands` 中。

多个报告都匹配时，只使用最先找到的一个。你自己安装的插件优先。

## 接收的值

| 键 | 内容 |
| --- | --- |
| `command` | 运行的命令 |
| `exit_code` | 退出码。没有时为 `null` |
| `output` | 输出的末尾 |
| `files` | `files` 中所写文件的内容。键就是你所写的路径 |

输出较长时，只会收到末尾。在最后输出汇总行的格式更容易读取。

## 读取结果文件

有些工具会把结果写入文件，例如 JUnit XML。这时在 `files` 中写上路径。

```json
"files": ["target/junit.xml"]
```

```js
const xml = input.files["target/junit.xml"];
```

- 路径相对于会话的文件夹，最多可写 8 个。
- 值是字符串。如果文件不存在、超过 1 MB 或位于文件夹之外，则为 `null`。

上次运行留下的文件也会被读取。请让验证命令每次都重新生成文件。

## 返回的形式

```text
{ passed, failed, skipped?, failures?: [{ name, message?, file?, line? }] }
```

`passed` 和 `failed` 是大于或等于 0 的整数，必须返回。`failures` 最多 200 项，没有 `name` 的项会被跳过。

报告不会改变验证通过或失败的结果，该结果由命令的结束状态决定。超时或中断时，报告不会运行。

## 测试

报告的函数失败时，画面上不会显示任何内容，验证结果与没有报告时相同。请先用 Node 尝试。

1. 把命令的输出保存到文件。

   ```sh
   cargo test > out.txt 2>&1
   ```

2. 在 `cargo-test.js` 末尾临时加上以下一行。

   ```js
   console.log(transform({ command: "cargo test", exit_code: 0, output: require("fs").readFileSync("out.txt", "utf8"), files: {} }));
   ```

3. 运行 `node cargo-test.js`，确认数量。
4. 删除加上的那一行和 `out.txt`，在插件页面点击**重新读取**。
5. 在并行比较中点击**运行验证**。

## 相关页面

- [验证命令](/docs/compare/verify)
- [转换](/docs/plugins/transforms)
- [设置仓库](/docs/git/repository-setup)
