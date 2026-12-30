---
title: 主题
description: 介绍如何用插件添加整个应用的配色，包括必填的 5 种颜色、其余颜色的确定方式和可读性条件。
---

主题只由一组颜色构成，不需要编写 CSS 或脚本。需要 schema 7。

添加的主题会与内置主题一起出现在设置的**外观**中的**主题**里。只能使用你自己安装的插件中的主题。仓库的插件不能改变应用的外观。

## 用 5 种颜色创建

创建名为 `vivid-themes` 的文件夹，编写 `plugin.json`。

```json
{
  "schema": 7,
  "id": "vivid-themes",
  "name": "Vivid themes",
  "version": "0.1.0",
  "themes": [
    {
      "id": "aubergine",
      "name": "Aubergine",
      "scheme": "dark",
      "colors": {
        "background": "#1c1024",
        "foreground": "#f6ecfb",
        "card": "#28182f",
        "muted": "#3b2547",
        "muted_foreground": "#bda6c9"
      }
    }
  ]
}
```

| 键 | 内容 |
| --- | --- |
| `id` | 小写字母、数字和连字符。所选主题以这个值和插件的 `id` 保存 |
| `name` | 画面上显示的名称。最多 40 个字符 |
| `scheme` | `dark` 或 `light`。决定窗口的边框，以及省略的颜色如何补齐 |
| `colors` | 颜色列表。上面的 5 种颜色必填 |

一个插件最多可以包含 16 个主题。

## 添加颜色

其余颜色会根据你写的颜色或 Plyfold 的颜色补齐。只需添加想改变的颜色。

```json
{
  "id": "tangerine",
  "name": "Tangerine",
  "scheme": "light",
  "colors": {
    "background": "#fff3e6",
    "foreground": "#33180a",
    "card": "#ffe3c7",
    "popover": "#fffaf4",
    "sidebar": "#ffd6ad",
    "muted": "#ffd0a1",
    "muted_foreground": "#6e4022",
    "border": "#b4500038",
    "input": "#b450005c",
    "primary": "#bf3d00",
    "primary_foreground": "#ffffff",
    "focus": "#bf3d00",
    "syntax_keyword": "#a02c00",
    "syntax_string": "#2f5a10",
    "syntax_constant": "#7a2f7a",
    "syntax_function": "#1a3fb8"
  }
}
```

颜色写作 `#rrggbb`。带透明度的 `#rrggbbaa` 只能用于 `border` 和 `input`。不能使用 `red` 这样的颜色名称或 `rgb()`。

## 颜色列表

| 颜色 | 使用位置 | 省略时 |
| --- | --- | --- |
| `background` | 窗口的背景 | 必填 |
| `foreground` | 文字 | 必填 |
| `card` | 卡片等高一层的表面 | 必填 |
| `muted` | 强调的表面 | 必填 |
| `muted_foreground` | 辅助文字 | 必填 |
| `popover` | 菜单和对话框 | `card` |
| `sidebar` | 侧边栏、标题栏、状态栏 | `card` |
| `border` | 线条 | `foreground` 的 15% |
| `input` | 输入栏的边框 | `foreground` 的 25% |
| `primary` | 主要按钮 | `foreground` |
| `primary_foreground` | 主要按钮的文字 | `background` |
| `hover` | 指针所在的表面 | `muted` |
| `focus` | 焦点边框 | `muted_foreground` |
| `terminal` | 终端的背景 | `background` |
| `command` | 输入框中的斜杠命令 | Plyfold 的颜色 |
| `working` | 运行中等状态、新增的行 | Plyfold 的颜色 |
| `permission` | 等待许可的状态 | Plyfold 的颜色 |
| `stalled` | 停止响应的状态 | Plyfold 的颜色 |
| `error` | 错误状态、删除的行 | Plyfold 的颜色 |
| `syntax_keyword`、`syntax_string`、`syntax_constant` | 代码的关键字、字符串、常量 | Plyfold 的颜色 |
| `syntax_function`、`syntax_parameter` | 代码的函数、参数 | `foreground` |
| `syntax_comment`、`syntax_punctuation` | 代码的注释、标点 | `muted_foreground` |

“Plyfold 的颜色”会根据 `scheme` 选用深色或浅色的颜色。

`working` 请使用绿色系，`permission` 使用黄色系，`stalled` 使用橙色系，`error` 使用红色系。会话的状态就是靠这些颜色区分的。

## 可读性条件

为了避免权限请求和错误淹没在背景中，对比度（WCAG）不足的主题不会加载。

| 文字 | 所在的表面 | 需要的对比度 |
| --- | --- | --- |
| `foreground` | `background`、`card`、`popover`、`sidebar`、`muted`、`hover` | 4.5 |
| `foreground` | `terminal` | 4.5 |
| `primary_foreground` | `primary` | 4.5 |
| `muted_foreground`、`command`、`working`、`permission`、`stalled`、`error` | `background`、`card`、`popover`、`sidebar`、`muted`、`hover` | 3 |
| 以 `syntax_` 开头的颜色 | `background`、`card` | 3 |

省略后补齐的颜色也会检查。如果 `muted` 过亮，可能会因为你没有写的 `error` 而被拒绝。错误原因中会写明对比度不足的颜色组合和当前的对比度。

只要一个主题有问题，同一插件中的其他主题和命令也不会加载。

## 尝试颜色

1. 在插件页面点击**重新读取**。在**已安装**中展开该行，会显示示例。
2. 在设置的**外观**中选择主题。
3. 修改 `plugin.json` 中的颜色，再次点击**重新读取**。如果是正在使用的主题，颜色会立即改变。

请把按钮、差异、终端、权限请求等颜色不同的地方都打开看一遍。

如果删除了正在使用的主题所在的插件，或该插件无法加载，显示会变为**深色**。设置中会显示**提供此主题的插件未加载，当前显示深色主题**。

## 相关页面

- [编写第一个插件](/docs/plugins/first)
- [打包和分享](/docs/plugins/share)
- [设置](/docs/reference/settings)
