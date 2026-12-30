---
title: config.toml
description: 介绍保存配置文件、智能体、MCP 服务器和每日上限的 config.toml，列出各节和键的类型、默认值与示例。
---

在配置文件页面和设置 → **MCP** 中设定的内容，保存在 `config.toml` 中。从界面更改时，会保留其他节和注释。

该文件直接放在 Plyfold 的数据文件夹下。也可以从设置 → **信息**的**配置文件的设置**中打开。各操作系统的位置见[设置和数据的保存位置](/docs/reference/data)。没有该文件时，只使用内置的智能体。

> [!NOTE]
> 在 0.x 期间，更新 Plyfold 后文件格式可能会改变。手动修改之前，请先复制一份文件保留下来。

## 整体结构

| 节 | 内容 |
| --- | --- |
| `[agents.<id>]` | 智能体的启动方式 |
| `[profiles.<name>]` | 配置文件 |
| `[[profiles.<name>.mcp]]` | 只在该配置文件中使用的 MCP 服务器 |
| `[[mcp]]` | 所有配置文件共用的 MCP 服务器 |
| `[daily_limits.<name>]` | 每日用量上限 |

以下示例为工作用的 Claude Code 配置文件设置每日上限。

```toml
[profiles.work]
agent = "claude"
label = "工作"
isolate = true

[profiles.work.keys]
ANTHROPIC_API_KEY = "keychain"

[daily_limits.work]
tokens = 2000000
```

> [!NOTE]
> 请不要把 API 密钥的值写在此文件中。`keys` 中只写从哪里读取密钥。在配置文件页面中输入的值，会保存在操作系统的凭据存储中。

## `[agents.<id>]`

| 键 | 类型 | 默认 | 内容 |
| --- | --- | --- | --- |
| `command` | 字符串 | 必填 | 启动的命令 |
| `args` | 字符串数组 | `[]` | 命令的参数 |
| `env` | 表 | `{}` | 传递的环境变量 |
| `name` | 字符串 | 无 | 显示在界面上的名称 |
| `config_dir_env` | 字符串 | 无 | 用来传递设置文件夹位置的环境变量名称。使用 `isolate` 时需要。 |
| `key_envs` | 字符串数组 | `[]` | 存放密钥的环境变量名称。对于使用独立密钥或设置文件夹的配置文件，不会传递 Shell 中设置的这些值。 |
| `registry_version` | 字符串 | 无 | 从 ACP Registry 添加的智能体的版本。由 Plyfold 写入。 |

```toml
[agents.my-agent]
name = "My Agent"
command = "my-agent"
args = ["acp"]
config_dir_env = "MY_AGENT_HOME"
key_envs = ["MY_AGENT_API_KEY"]
```

内置的智能体有以下 4 个。

| id | 启动命令 | `config_dir_env` |
| --- | --- | --- |
| `claude` | `npx -y @agentclientprotocol/claude-agent-acp@0.119.2` | `CLAUDE_CONFIG_DIR` |
| `codex` | `npx -y @agentclientprotocol/codex-acp@2.15.0` | `CODEX_HOME` |
| `opencode` | `opencode acp` | `XDG_CONFIG_HOME` |
| `antigravity-acp` | `agy_acp_server` | `GEMINI_HOME` |

写入相同 id 的节，会整个替换内置的设置。即使只想更改 `command`，也要写上 `args`、`config_dir_env` 和 `key_envs`，不要省略。从界面添加的方法见[添加智能体](/docs/agents/add)。

## `[profiles.<name>]`

名称可以使用英文字母、数字、`-` 和 `_`，最多 40 个字符。不能与智能体同名。

| 键 | 类型 | 默认 | 内容 |
| --- | --- | --- | --- |
| `agent` | 字符串 | 必填 | 使用的智能体的 id |
| `label` | 字符串 | 无 | 显示在界面上的名称 |
| `isolate` | 布尔值 | `false` | 使用专用的设置文件夹 `profiles/<name>/`。 |
| `config_dir` | 字符串 | 无 | 使用已有的设置文件夹。指定绝对路径或以 `~/` 开头的路径。用来代替 `isolate`。 |
| `command` | 字符串 | 智能体的值 | 仅用于该配置文件的启动命令。也可以使用 `~/`。 |
| `args` | 字符串数组 | 智能体的值 | 仅用于该配置文件的参数 |
| `keys` | 表 | `{}` | 环境变量的名称和读取密钥的位置 |
| `env` | 表 | `{}` | 传递的环境变量。`{profile_dir}` 会替换为配置文件的文件夹。 |
| `files` | 表 | `{}` | 放在配置文件的文件夹中的文件。写相对路径和内容。每次启动时覆盖。 |
| `links` | 表 | `{}` | 在配置文件的文件夹中创建的链接。写相对路径和链接目标。链接目标也可以使用 `~/`。 |
| `default_mode` | 字符串 | 无 | 开始会话时的模式 |
| `fallback` | 字符串 | 无 | 达到上限时切换到的配置文件。仅限使用同一智能体并使用密钥的配置文件。 |
| `provider` | 字符串 | 无 | 插件添加的提供商 |
| `mcp` | 表的数组 | `[]` | 仅用于该配置文件的 MCP 服务器 |

`files` 和 `links` 只能在 `isolate = true` 时使用。文件和链接只能创建在配置文件的文件夹中。在 Windows 上无法创建链接时，会复制文件。

`keys` 的值有以下 3 种写法。

| 写法 | 读取位置 |
| --- | --- |
| `"keychain"` | 凭据存储中的 `<配置文件名>/<变量名>` |
| `"keychain:<名称>/<变量名>"` | 凭据存储中指定的项目 |
| `"env:<变量名>"` | Plyfold 启动时的环境变量 |

虽然名称是 `keychain`，但在 Windows 上使用凭据管理器，在 Linux 上使用 Secret Service。

```toml
[profiles.gateway]
agent = "claude"
label = "公司网关"
isolate = true
fallback = "work"

[profiles.gateway.keys]
ANTHROPIC_AUTH_TOKEN = "env:GATEWAY_TOKEN"

[profiles.gateway.env]
ANTHROPIC_BASE_URL = "https://gateway.example.com"

[profiles.gateway.links]
"CLAUDE.md" = "~/.claude/CLAUDE.md"
```

对于指定了 `keys`、`isolate`、`config_dir`、`files`、`links` 中任意一项的配置文件，不会从 Shell 传递智能体的 `key_envs` 中列出的变量。

## `[[mcp]]`

无论使用哪种连接方式，都要写以下两项。

| 键 | 类型 | 内容 |
| --- | --- | --- |
| `name` | 字符串 | 服务器的名称。使用英文字母、数字、`.`、`-`、`_`，最多 40 个字符。 |
| `transport` | 字符串 | `"stdio"`、`"http"`、`"sse"` 之一 |

`stdio` 使用以下键。

| 键 | 类型 | 内容 |
| --- | --- | --- |
| `command` | 字符串 | 绝对路径，或 `PATH` 中的命令名称 |
| `args` | 字符串数组 | 参数 |
| `env` | 表 | 非机密的环境变量。值会原样保留在文件中。 |
| `env_keys` | 字符串数组 | 机密环境变量的名称。值从凭据存储中读取。 |

`http` 和 `sse` 使用以下键。

| 键 | 类型 | 内容 |
| --- | --- | --- |
| `url` | 字符串 | `https` 的 URL。`http` 只能用于这台电脑上的服务器。 |
| `auth` | 表 | 认证方式。`kind` 为 `"none"`、`"bearer"`、`"headers"` 之一。使用 `"headers"` 时，在 `header_names` 中列出请求头的名称。 |

```toml
[[mcp]]
name = "issues"
transport = "stdio"
command = "npx"
args = ["-y", "example-mcp-server"]
env_keys = ["ISSUES_TOKEN"]

[[mcp]]
name = "docs"
transport = "http"
url = "https://mcp.example.com/mcp"
auth = { kind = "bearer" }
```

机密的值从界面输入，保存在凭据存储中。不能指定 `PATH`、`NODE_OPTIONS` 这类会改变程序行为的环境变量。

配置文件中有同名服务器时，使用配置文件中的服务器。即使有无法传给智能体的服务器，会话也会在排除该服务器后开始。

## `[daily_limits.<name>]`

`<name>` 写配置文件的名称。写智能体的 id 时，作为默认配置文件的上限。

| 键 | 类型 | 内容 |
| --- | --- | --- |
| `tokens` | 正整数 | 每日的令牌数 |
| `cost` | 表 | 每日的费用。`amount` 写正数，`currency` 写 3 个大写字母的货币代码。 |

```toml
[daily_limits.claude]
cost = { amount = 10, currency = "USD" }
```

每日以所用电脑的时区日期为界。

## 常见错误

| 显示 | 解决方法 |
| --- | --- |
| **设置文件格式无效** | 查看后面显示的内容，修正 TOML 的写法。 |
| **配置 '…' 的智能体 '…' 未定义** | 让 `agent` 的值与内置的 id 或 `[agents.<id>]` 的 id 一致。 |
| **未知的密钥来源 '…'** | 把 `keys` 的值改为 `keychain` 或 `env:` 的形式。 |
| **智能体 '…' 没有 config_dir_env，无法 isolate** | 在智能体的节中写上 `config_dir_env`。 |
| **设置目录必须是绝对路径或以 ~/ 开头** | 把 `config_dir` 改为绝对路径或以 `~/` 开头的路径。 |

## 相关页面

- [配置文件](/docs/agents/profiles)
- [自定义提供商](/docs/agents/custom-providers)
- [MCP 服务器](/docs/agents/mcp-servers)
- [设置和数据的保存位置](/docs/reference/data)
