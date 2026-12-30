---
title: What is Plyfold
description: Plyfold is a desktop app for running coding agents side by side, comparing their results and choosing the one you want.
---

Plyfold runs the agent CLIs you already use (Claude Code, Codex, OpenCode and Antigravity) over the [Agent Client Protocol](https://agentclientprotocol.com) (ACP). It supports macOS and Windows, and the Linux version is a preview.

Plyfold itself does not call models or write code. That is the agent CLI's job. Plyfold launches the CLI, shows what it does, passes its permission requests to you and handles the Git side.

## What you can do

- **Race agents on the same task.** Give the same prompt to 2 to 4 profiles, run your tests in each worktree, then merge the result you want. [Your first comparison](/docs/first-comparison)
- **Run many sessions side by side.** Each session has its own git worktree, so sessions running at the same time don't overwrite each other's files. [Views and panes](/docs/sessions/views-and-panes)
- **Use different keys.** Keep a work key, a personal subscription and a custom endpoint as separate profiles. [Profiles](/docs/agents/profiles)
- **Split up large work.** Run many sessions in parallel with a workflow, or give Ultra Workflow a goal and leave the planning to it as well. [Ways to hand off work](/docs/workflows/overview)
- **Start from GitHub.** Choose a repository, issue, PR or branch from a list, or paste a link. [Start from GitHub](/docs/sessions/from-github)
- **Read the diff and open a PR.** Comment on lines and send the comments together, then commit, push and create the PR, all in the app. [Read the diff](/docs/git/diffs)
- **Continue from your phone.** Follow and control your sessions within your own Tailscale network. [Set up your phone](/docs/remote/setup)
- **Link your computers (beta).** Link two computers and each shows the other's sessions in its sidebar. [Link your computers](/docs/remote/computers)
- **Run it without a window.** Install Plyfold on a Linux server and use it from your phone or another computer. [Run without a window](/docs/remote/server)
- **Add features.** Plugins can add commands, providers, hooks, issue lists and more. [Use plugins](/docs/plugins/use)

## What Plyfold does not do

- **It does not replace an agent.** You need an agent CLI, and either a login in that CLI or an API key.
- **It does not cover your usage costs.** You are charged under your contract with the agent or provider you use. A comparison costs as much as the number of candidates you choose.
- **It does not guarantee quality.** A passing verification command is one piece of evidence. Read the diff before you decide which result to take.

> [!NOTE]
> Plyfold is still at version 0.x, so the formats of `config.toml`, `settings.json` and the database may change between versions.

## What to read next

1. [Install](/docs/install)
2. [Your first session](/docs/first-session)
3. [Your first comparison](/docs/first-comparison)

To learn the terms first, read [Core ideas](/docs/concepts).
