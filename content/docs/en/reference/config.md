---
title: config.toml
description: The sections and keys of config.toml, which stores profiles, agents, MCP servers and daily limits, with types, defaults and examples.
---

What you set on the profile screen and in Settings → **MCP** is saved in `config.toml`. Changes made on screen keep the other sections and the comments as they are.

The file is directly inside Plyfold's data folder. You can also open it from **Profile settings** in Settings → **Info**. For the location on each operating system, see [Where settings and data are kept](/docs/reference/data). Without the file, only the built-in agents are used.

> [!NOTE]
> During 0.x, the format of the file may change when you update Plyfold. Keep a copy of the file before you edit it by hand.

## Overall structure

| Section | Contents |
| --- | --- |
| `[agents.<id>]` | How to start an agent |
| `[profiles.<name>]` | A profile |
| `[[profiles.<name>.mcp]]` | An MCP server used only by that profile |
| `[[mcp]]` | An MCP server used by all profiles |
| `[daily_limits.<name>]` | A limit on usage per day |

This example sets a daily limit on a Claude Code profile for work.

```toml
[profiles.work]
agent = "claude"
label = "Work"
isolate = true

[profiles.work.keys]
ANTHROPIC_API_KEY = "keychain"

[daily_limits.work]
tokens = 2000000
```

> [!NOTE]
> Do not write the value of an API key in this file. `keys` only says where to read the key from. Enter the value on the profile screen, and it is saved in the credential store of your operating system.

## `[agents.<id>]`

| Key | Type | Default | Contents |
| --- | --- | --- | --- |
| `command` | String | Required | The command to start |
| `args` | Array of strings | `[]` | The arguments of the command |
| `env` | Table | `{}` | Environment variables to pass |
| `name` | String | None | The name shown on screen |
| `config_dir_env` | String | None | The name of the environment variable that passes the location of the configuration folder. Needed to use `isolate`. |
| `key_envs` | Array of strings | `[]` | The names of the environment variables that hold keys. Profiles with their own key or configuration folder are not given the values of these set in your shell. |
| `registry_version` | String | None | The version of an agent added from the ACP Registry. Plyfold writes it. |

```toml
[agents.my-agent]
name = "My Agent"
command = "my-agent"
args = ["acp"]
config_dir_env = "MY_AGENT_HOME"
key_envs = ["MY_AGENT_API_KEY"]
```

There are four built-in agents.

| id | Start command | `config_dir_env` |
| --- | --- | --- |
| `claude` | `npx -y @agentclientprotocol/claude-agent-acp@0.119.2` | `CLAUDE_CONFIG_DIR` |
| `codex` | `npx -y @agentclientprotocol/codex-acp@2.15.0` | `CODEX_HOME` |
| `opencode` | `opencode acp` | `XDG_CONFIG_HOME` |
| `antigravity-acp` | `agy_acp_server` | `GEMINI_HOME` |

A section with the same id replaces the whole built-in configuration. Even if you only want to change `command`, write `args`, `config_dir_env` and `key_envs` as well. To add an agent on screen, see [Add an agent](/docs/agents/add).

## `[profiles.<name>]`

A name can have letters, digits, `-` and `_`, up to 40 characters. It cannot be the same as the name of an agent.

| Key | Type | Default | Contents |
| --- | --- | --- | --- |
| `agent` | String | Required | The id of the agent to use |
| `label` | String | None | The name shown on screen |
| `isolate` | Boolean | `false` | Uses a separate configuration folder, `profiles/<name>/`. |
| `config_dir` | String | None | Uses an existing configuration folder. Give an absolute path or one that starts with `~/`. Set this instead of `isolate`. |
| `command` | String | The agent's value | The start command for this profile only. `~/` works too. |
| `args` | Array of strings | The agent's value | The arguments for this profile only |
| `keys` | Table | `{}` | Names of environment variables, and where to read their keys |
| `env` | Table | `{}` | Environment variables to pass. `{profile_dir}` is replaced with the profile's folder. |
| `files` | Table | `{}` | Files to put in the profile's folder, as relative paths and contents. They are overwritten at every start. |
| `links` | Table | `{}` | Links to make in the profile's folder, as relative paths and targets. Targets can use `~/`. |
| `default_mode` | String | None | The mode sessions start in |
| `fallback` | String | None | The profile to switch to when a limit is reached. It must use the same agent and a key. |
| `provider` | String | None | A provider added by a plugin |
| `mcp` | Array of tables | `[]` | MCP servers for this profile only |

`files` and `links` work only with `isolate = true`. Files and links can be made only inside the profile's folder. When Windows cannot make a link, the file is copied.

A value in `keys` has one of these three forms.

| Form | Where it is read from |
| --- | --- |
| `"keychain"` | `<profile name>/<variable>` in the credential store |
| `"keychain:<name>/<variable>"` | The given entry in the credential store |
| `"env:<variable>"` | The environment variable as it was when Plyfold started |

Despite the name `keychain`, Windows uses Credential Manager and Linux uses the Secret Service.

```toml
[profiles.gateway]
agent = "claude"
label = "Company gateway"
isolate = true
fallback = "work"

[profiles.gateway.keys]
ANTHROPIC_AUTH_TOKEN = "env:GATEWAY_TOKEN"

[profiles.gateway.env]
ANTHROPIC_BASE_URL = "https://gateway.example.com"

[profiles.gateway.links]
"CLAUDE.md" = "~/.claude/CLAUDE.md"
```

Profiles that set any of `keys`, `isolate`, `config_dir`, `files` or `links` are not given the variables in the agent's `key_envs` from your shell.

## `[[mcp]]`

Every transport needs these two.

| Key | Type | Contents |
| --- | --- | --- |
| `name` | String | The name of the server. Letters, digits, `.`, `-` and `_`, up to 40 characters. |
| `transport` | String | One of `"stdio"`, `"http"` or `"sse"` |

`stdio` uses these keys.

| Key | Type | Contents |
| --- | --- | --- |
| `command` | String | An absolute path, or the name of a command on `PATH` |
| `args` | Array of strings | The arguments |
| `env` | Table | Environment variables that are not secret. The values stay in the file as they are. |
| `env_keys` | Array of strings | The names of secret environment variables. The values are read from the credential store. |

`http` and `sse` use these keys.

| Key | Type | Contents |
| --- | --- | --- |
| `url` | String | An `https` URL. `http` works only for servers on this computer. |
| `auth` | Table | How to authenticate. `kind` is one of `"none"`, `"bearer"` or `"headers"`. With `"headers"`, list the names of the headers in `header_names`. |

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

Enter secret values on screen, and they are saved in the credential store. Environment variables that change how programs behave, such as `PATH` and `NODE_OPTIONS`, cannot be set.

If a profile has a server with the same name, the profile's server is used. When a server cannot be passed to the agent, the session starts without that server.

## `[daily_limits.<name>]`

`<name>` is the name of a profile. The id of an agent sets the limit of its default profile.

| Key | Type | Contents |
| --- | --- | --- |
| `tokens` | Positive integer | Tokens per day |
| `cost` | Table | Cost per day. `amount` is a positive number, and `currency` a currency code of three capital letters. |

```toml
[daily_limits.claude]
cost = { amount = 10, currency = "USD" }
```

A day follows the date in your computer's time zone.

## Common errors

| Message | How to fix it |
| --- | --- |
| "The config file is malformed" | Read the details that follow, and correct the TOML. |
| "Agent '…' for profile '…' is not defined" | Set `agent` to a built-in id or the id of an `[agents.<id>]` section. |
| "Unknown key source '…'" | Change the value in `keys` to the `keychain` or `env:` form. |
| "Agent '…' has no config_dir_env, so it cannot be isolated" | Add `config_dir_env` to the agent's section. |
| "The config directory must be an absolute path or start with ~/" | Change `config_dir` to an absolute path or one that starts with `~/`. |

## Related pages

- [Profiles](/docs/agents/profiles)
- [Custom providers](/docs/agents/custom-providers)
- [MCP servers](/docs/agents/mcp-servers)
- [Where settings and data are kept](/docs/reference/data)
