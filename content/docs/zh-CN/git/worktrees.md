---
title: 每个会话一个 worktree
description: 说明会话的 worktree 创建在哪里、分支如何命名、起始分支如何确定，以及直接在原文件夹中工作有什么不同。
---

在 Git 仓库中新建会话时，Plyfold 会创建专用的 worktree，智能体在其中运行。worktree 是 Git 的功能，可以把同一仓库的另一个分支检出到另一个文件夹。多个会话同时运行时，也不会碰到彼此的文件。

## 选择工作区

在新建会话的界面上打开**工作区**一行，选择以下之一。

| 选项 | 行为 |
| --- | --- |
| **在 worktree 中工作** | 在新分支的 worktree 中工作。原文件夹保持不变 |
| **在原文件夹中工作** | 直接在所选的文件夹中工作。更改会立即生效 |

默认的选择可以在设置的**会话**中，通过**新建会话的工作区**更改。**并行比较**不受此设置影响，会为每个会话创建 worktree。

## 创建的位置

worktree 创建在仓库之外的 Plyfold 数据文件夹中。

| 操作系统 | 位置 |
| --- | --- |
| macOS | `~/Library/Application Support/plyfold/worktrees/` |
| Windows | `%APPDATA%\plyfold\worktrees\` |
| Linux | `~/.local/share/plyfold/worktrees/` |

文件夹在此位置下以 `<仓库名>-<8 位字母和数字>/<会话 ID>` 的形式创建。想知道具体位置时，查看 Git 窗格上方显示的路径，或在仓库中运行 `git worktree list`。

## 分支名称

分支名称为 `plyfold/<名称>-<6 个字符>`。名称部分取自会话标题或第一条指令中的英文字母和数字，最多 30 个字符。例如，指令为“Fix login redirect”时，名称是 `plyfold/fix-login-redirect-` 加上 6 个字符。

指令只有中文时没有英文字母和数字，因此名称为 `plyfold/<会话 ID>`。在推送之前，可以在 [Git 窗格](/docs/git/pane#重命名分支)中更改。

## 起始分支

worktree 从起始分支的最新提交开始。在**工作区**一行选择**在 worktree 中工作**后，可以在下方的**起始分支**中选择本地或远程的分支。

`origin/main` 始终指远程的分支。即使有同名的本地分支也不会改变。

从 GitHub 的 Issue、PR 或分支开始的方法，见[从 GitHub 开始](/docs/sessions/from-github)。

没有选择时，按以下顺序确定。

1. [`.plyfold.yaml`](/docs/git/repository-setup) 中的 `start_branch`
2. 远程的默认分支（如 `origin/main`）
3. 没有远程时，原文件夹中检出的分支

开始之前，Plyfold 会获取远程的新提交。离线时，或获取时间超过 8 秒时，会使用本地已有的信息开始。

起始分支也用作差异的比较目标、PR 的目标分支和合并目标。从 fork 的 PR 开始的会话，PR 的目标分支和合并目标是默认分支。

## 与原文件夹的关系

worktree 中只有已提交的文件。以下内容留在原文件夹中。

- 尚未提交的更改
- `.env`、`node_modules` 等未受 Git 管理的文件

复制需要的文件和安装依赖，可以通过[设置仓库](/docs/git/repository-setup)自动完成。

在 worktree 中创建的提交会进入同一个仓库。在原文件夹中也可以用 `git log <分支名>` 查看。

> [!NOTE]
> 分叉时选择同一工作区，两个会话会使用同一个 worktree。删除其中一个后，只要另一个还在，worktree 就会保留。

## 开发服务器的端口

每个会话会分配到 3101～3999 中的 1 个端口。端口号通过环境变量 `PORT` 和 `PLYFOLD_PORT` 传给智能体。会话存在期间，端口号不变。在多个 worktree 中运行开发服务器时的用法，见[浏览器窗格](/docs/tools/browser)。

## 在原文件夹中工作

选择了**在原文件夹中工作**的会话，也可以查看差异、提交、推送、拉取和同步。以下操作只能在 worktree 会话中使用。

- 创建 PR
- 合并到起始分支
- 重命名分支
- 放弃更改

同一文件夹中有其他会话的轮次正在进行时，不能提交、检出和同步。

在输入框中输入 `/cd <文件夹>`，可以换到另一个工作文件夹。在 worktree 会话中不能使用。

## 不是 Git 仓库的文件夹

也可以选择不是 Git 仓库的文件夹。这时不使用 worktree，直接在该文件夹中工作。不能使用 Git、审查、并行比较和 Ultra 工作流。

想使用这些功能时，打开**工作区**一行，点击**启用 git**。这会在运行 `git init` 后创建一个空的初始提交。文件夹中的文件仍处于未提交状态，想放进 worktree 的文件，请先自己提交。

## 找不到 worktree 时

- **用 `git worktree remove` 删除了**：会话会在原仓库中继续。对话中会显示相应的通知。
- **只删除了文件夹**：Git 中仍有登记，因此无法恢复会话。请在原仓库中运行 `git worktree prune`，再重新打开。
- **找不到起始分支**：分支已被删除或改名。请选择其他分支。

不再需要的 worktree，可以在[清理 worktree](/docs/git/cleanup)中一起删除。

## 相关页面

- [设置仓库](/docs/git/repository-setup)
- [Git 窗格](/docs/git/pane)
- [清理 worktree](/docs/git/cleanup)
- [开始会话](/docs/sessions/start)
