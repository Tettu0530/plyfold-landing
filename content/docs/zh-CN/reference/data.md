---
title: 设置和数据的保存位置
description: 汇总 Plyfold 存放设置、记录和 worktree 的位置、保留期限，以及备份、迁移时的注意事项和删除方法。
---

## 数据文件夹的位置

| 操作系统 | 位置 |
| --- | --- |
| macOS | `~/Library/Application Support/plyfold/` |
| Windows | `%APPDATA%\plyfold\` |
| Linux | `~/.local/share/plyfold/` |

可以从设置 → **信息**的**存储位置**，在文件管理器中打开。

同一个数据文件夹同时只能由一个 Plyfold 使用。第二个会提示这一点并退出。[Plyfold Server](/docs/remote/server) 也算一个。

## 文件夹的内容

| 名称 | 内容 |
| --- | --- |
| `config.toml` | 配置文件、智能体、MCP 服务器、每日上限。写法见 [config.toml](/docs/reference/config)。 |
| `settings.json` | 在设置页面中更改的内容和快捷键 |
| `repos.json` | 各仓库的设置 |
| `plyfold.db` | 会话、对话的事件日志、比较、工作流。使用期间还会生成 `plyfold.db-wal` 和 `plyfold.db-shm`。 |
| `worktrees/` | 会话的 worktree |
| `chats/` | 不使用仓库的对话的文件夹 |
| `attachments/` | 传给无法直接接收图片的智能体的图片 |
| `prompts/` | 很长的指令的全文 |
| `setup-logs/` | 仓库准备脚本的输出 |
| `profiles/<name>/` | 使用专用设置文件夹的配置文件的内容。也包含智能体 CLI 的登录信息和对话。 |
| `agents/` | Plyfold 下载的智能体 |
| `plugins/` | 自己安装的插件 |
| `setup-approvals.json`、`plugin-approvals.json` | 允许准备命令和仓库插件的记录 |
| `remote.json` | 在 Remote 中登记的手机和电脑。令牌只保存哈希值。 |
| `links.json` | 已连接的其他电脑及其地址 |
| `keys/keys.json` | Plyfold Server 无法使用 Secret Service 时的 API 密钥。未加密。 |
| `ultra-files/` | 附加到 Ultra 工作流的文件的副本。彻底删除发起请求的会话后会一并删除。 |

## 文件夹之外的内容

- API 密钥和 MCP 的机密值保存在操作系统的凭据存储中。服务名称为 `plyfold`。macOS 使用钥匙串，Windows 使用凭据管理器，Linux 使用 Secret Service。
- 用来访问已连接电脑的令牌也保存在操作系统的凭据存储中。
- 从 GitHub 开始时，克隆的仓库放在 `~/Plyfold/<owner>/<repository>`。位置可以在最左侧的**仓库** → **所有仓库**的**克隆目标文件夹**中更改。
- 界面布局和未写完的文字保存在应用界面的存储区域中。
- 与智能体的对话也会记录在智能体 CLI 自身的设置文件夹中。使用默认配置文件时，与在终端中使用 CLI 时的位置相同。
- 原仓库的 `.git` 中会保留 worktree 的登记信息和会话的分支。

## 保留期限

| 数据 | 保留期限 |
| --- | --- |
| 会话和对话 | 直到删除为止 |
| 废纸篓中的会话 | 30 天。过期后，记录会在下次启动时删除。worktree 会保留。 |
| 已彻底删除的会话的用量 | 48 小时。仅限用来计算每日上限的数值。不保留对话内容。 |
| 不使用仓库的对话的文件夹 | 直到彻底删除该会话为止 |

## 备份和迁移

1. 退出 Plyfold。运行期间，数据库的新内容可能位于其他文件中。
2. 复制整个数据文件夹。如果还有 `plyfold.db-wal` 和 `plyfold.db-shm`，也要一并复制。

只想保留设置时，复制 `config.toml`、`settings.json`、`repos.json` 和 `plugins/`。

迁移到其他电脑时，请注意以下几点。

- API 密钥和 MCP 的机密值不在文件夹中。请在新电脑上重新输入。
- 会话数据中以绝对路径保存仓库和 worktree 的位置。新电脑上的路径不同时将无法打开，因此请在迁移之前提交并推送需要的更改。
- `profiles/` 中可能包含智能体 CLI 的登录信息。请不要把副本交给他人。

## 删除会话

1. 在侧边栏中把会话移到废纸篓。
2. 打开废纸篓，点击**清空废纸篓**。
3. 选择**删除会话并保留 worktree** 或**同时删除 worktree 和分支**。

> [!WARNING]
> 清空废纸篓后，会话记录无法恢复。选择**同时删除 worktree 和分支**时，未提交的更改也会丢失。

含有未合并提交的分支，即使选择**同时删除 worktree 和分支**也会保留。只批量清理 worktree 的方法见[清理 worktree](/docs/git/cleanup)。

## 删除所有数据

1. 提交并推送要保留的更改。
2. 在 Plyfold 中把会话移到废纸篓。然后从**清空废纸篓**中选择**同时删除 worktree 和分支**。先在这里删除，仓库中就不会留下 worktree 的登记信息。
3. 退出 Plyfold。
4. 删除数据文件夹。
5. 在操作系统的凭据存储中搜索 `plyfold`，删除找到的项目。其中保存着 API 密钥和 MCP 的机密值。

> [!WARNING]
> 删除数据文件夹后，对话记录、配置文件以及 worktree 中未提交的更改都会丢失。

智能体 CLI 自身的设置文件夹和其中的对话会保留。删除方法请查看各 CLI 的说明。从 GitHub 克隆的仓库也会保留。不需要时，请从克隆目标文件夹中删除。

## 相关页面

- [设置](/docs/reference/settings)
- [config.toml](/docs/reference/config)
- [更新和卸载](/docs/reference/updates)
- [安全和隐私](/docs/reference/security)
