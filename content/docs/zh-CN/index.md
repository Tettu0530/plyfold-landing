---
title: 什么是 Plyfold
description: Plyfold 是一款桌面应用，用来并排运行多个编码智能体、比较它们的结果，并选出合适的一个。
---

Plyfold 通过 [Agent Client Protocol](https://agentclientprotocol.com)（ACP）运行你已经在用的智能体 CLI（Claude Code、Codex、OpenCode、Antigravity）。支持 macOS 和 Windows，Linux 版为预览版。

Plyfold 本身不调用模型，也不写代码，这些由智能体 CLI 完成。Plyfold 负责启动 CLI、显示工作过程、转达权限请求，以及处理 Git 相关的操作。

## 可以做什么

- **让多个智能体做同一个任务。** 把同一条提示词交给 2～4 个配置文件，在各自的 worktree 中运行测试，再合并满意的结果。[第一次比较](/docs/first-comparison)
- **并排运行许多会话。** 每个会话都有专用的 git worktree，同时运行也不会改写彼此的文件。[视图和窗格](/docs/sessions/views-and-panes)
- **分开使用不同的密钥。** 工作用的密钥、个人订阅和自定义端点可以分别存为配置文件。[配置文件](/docs/agents/profiles)
- **拆分大型工作。** 用工作流并行运行大量会话，或者用 Ultra 工作流，只给出目标，连计划也交给它。[委派工作的方式](/docs/workflows/overview)
- **从 GitHub 开始。** 从列表中选择仓库、Issue、PR 或分支，也可以粘贴链接。[从 GitHub 开始](/docs/sessions/from-github)
- **阅读差异，直到提交 PR。** 在行上写评论并一起发送，然后提交、推送、创建 PR，都在应用内完成。[阅读差异](/docs/git/diffs)
- **在手机上继续。** 在自己的 Tailscale 网络内查看和操作会话。[设置手机](/docs/remote/setup)
- **连接多台电脑（测试版）。** 连接两台电脑后，彼此的会话会显示在侧边栏中。[连接多台电脑](/docs/remote/computers)
- **在没有界面的机器上运行。** 在 Linux 服务器上安装 Plyfold，从手机或其他电脑使用。[在没有界面的机器上运行](/docs/remote/server)
- **添加功能。** 用插件添加命令、提供商、钩子、Issue 列表等。[使用插件](/docs/plugins/use)

## Plyfold 不做什么

- **不能代替智能体。** 你需要智能体 CLI，并且在 CLI 中登录或准备好 API 密钥。
- **不承担费用。** 费用按你与智能体或提供商的约定收取。进行比较时，选了几个候选，就产生几份费用。
- **不保证质量。** 验证命令通过只是判断依据之一。采用哪个结果，请阅读差异后再决定。

> [!NOTE]
> Plyfold 仍处于 0.x 版本，升级时 `config.toml`、`settings.json` 和数据库的格式可能会改变。

## 接下来阅读

1. [安装](/docs/install)
2. [第一个会话](/docs/first-session)
3. [第一次比较](/docs/first-comparison)

想先了解术语的含义，请看[基本概念](/docs/concepts)。
