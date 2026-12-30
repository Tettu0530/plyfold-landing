---
title: Core ideas
description: The terms used in these docs, explained in one place, including session, turn, worktree, profile and view.
---

## How it fits together

1. Choosing a **profile** decides which agent and key are used.
2. Choosing a repository and starting creates a **session** with its own **worktree**.
3. Each time you send a message, the agent does one **turn** of work.
4. You read the resulting **diff**, then merge it or create a PR.

## Agents and profiles

An **agent** is a CLI that calls a model and writes code, such as Claude Code or Codex.

A **profile** combines an agent with a login or key and, if you need one, its own config folder. You can keep separate work and personal profiles for the same Claude Code. You choose which one to use when you start a session. [Profiles](/docs/agents/profiles)

A **provider** is an API service that offers models. Besides the official APIs, you can use a custom provider by giving its base URL.

## Sessions and turns

A **session** is a conversation with one agent together with the place it works in. Its record stays after you close it, so you can open it again later.

A **turn** runs from when you send a message until the agent finishes responding. You can also look at diffs and reviews turn by turn.

There are two kinds of session: **Coding**, which works in a repository, and **Conversation**, which doesn't use one. [Start a session](/docs/sessions/start)

## Worktrees

A **worktree** is a Git feature that gives one repository another folder on another branch. Plyfold creates one worktree for each session.

- Several sessions can run at the same time without overwriting each other's files.
- The original folder doesn't change until you bring the changes in.
- Diffs are made from Git, so they read the same for every agent.

A worktree is a separate folder, so it doesn't contain things Git doesn't track, such as `node_modules` or `.env`. You can have them prepared automatically. See [Set up a repository](/docs/git/repository-setup).

## Views, panes and tabs

| Term | Meaning |
|---|---|
| View | The layout of the whole screen. Switch between views with the tabs in the title bar |
| Pane | One section of a view. You can split panes side by side or one above the other |
| Tab | Something open in a pane, such as a session, diff, file or terminal |

Closing a pane doesn't delete its session. You can open it again from the sidebar. [Views and panes](/docs/sessions/views-and-panes)

## Comparisons and candidates

A **parallel comparison** starts 2 to 4 sessions at the same time with the same prompt. Each of them is called a **candidate**.

A **verification command** is a test or build command that runs in every candidate's worktree. [Start a comparison](/docs/compare/start)

## Ways to hand off work

| What you want to do | What to use |
|---|---|
| Give one task to an agent | A session |
| Have several agents solve the same task and choose one | Parallel comparison |
| Give one task to another agent in the middle of a conversation | Mention a profile with `@` |
| Give one task to another computer you have linked | Mention a computer with `@` |
| Split work with fixed steps across many sessions | A workflow |
| Give only a goal and leave the planning too | Ultra Workflow |

An Ultra Workflow you start yourself runs right away. One requested by an agent doesn't run until you allow it. Its progress appears in its own tab. You can also ask it to continue after it ends.

[Ways to hand off work](/docs/workflows/overview) explains how to choose between workflows.

## Permissions and requests

When an agent tries to do something that needs permission, Plyfold asks you. How far it can go without asking depends on the agent's **mode**. [Permissions](/docs/sessions/permissions)

To **delegate** is to hand work to another agent. By default, a delegated session only edits files in its own worktree and doesn't run commands. To have it run tests or builds as well, it needs full access. [Ask other agents](/docs/sessions/ask-agents)

A workflow's sessions run within the access set when the workflow starts. There are four levels: **Read-only**, **Workspace write**, **Full access** and **Unrestricted**. An agent can't request **Unrestricted**. [Limits and safety](/docs/workflows/limits)

Everything that needs an answer from you, across all sessions, is collected in **Needs you**. [Needs you and notifications](/docs/sessions/needs-you)

## Related pages

- [Your first session](/docs/first-session)
- [A worktree for each session](/docs/git/worktrees)
- [Where settings and data are kept](/docs/reference/data)
