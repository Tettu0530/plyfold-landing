---
title: Start a session
description: How to use the new session screen, from what to start and which profile to use to the repository, the workspace and the start branch.
---

Press <kbd>⌘</kbd><kbd>N</kbd> (<kbd>Ctrl</kbd><kbd>N</kbd> on Windows and Linux) to open the new session screen. You can also open it with **New session** in an empty pane, or with the + next to a pane's tabs.

## Steps

1. In the row of tabs at the top, choose what to start. **Coding** is selected at first.
2. In the **Profile** row below the message box, choose a profile.
3. In the **Repository** row, choose the folder to work in.
4. If needed, change where the agent works and the start branch in the **Workspace** row.
5. Write your first message in the message box and press **Start**, the arrow icon.

Each row shows the current setting. Click it to change it. When other computers are linked, there is also a **Computer** row. See [Link your computers](/docs/remote/computers).

If the session can't start, you return to the same screen with the error shown. Fix the settings and press **Start** again.

What you enter on the new session screen stays when you switch tabs, but it is lost when you quit the app.

## Profile

A profile sets which agent runs and how it signs in. Click the **Profile** row to open the list. Each profile is marked **CLI sign-in**, **Official API** or **Custom provider**. On the right are its turns, tokens and cost for the last 30 days.

Type a name in **Search profiles** and press <kbd>Enter</kbd> to choose the first match. You can also choose with <kbd>↑</kbd> and <kbd>↓</kbd>.

If the list is empty, add a profile first. See [Profiles](/docs/agents/profiles) for the steps.

Choose the model, effort and mode below the message box. For a profile that has never run, you see "Choose model and effort after the agent starts".

> [!TIP]
> To start from the same profile every time, set it in Settings → **Sessions** → **Profile for new sessions**.

## Choose what to start

| Tab | What starts |
| --- | --- |
| Coding | A session that works in a repository or folder |
| Conversation | A conversation without a repository. It runs in a folder of its own |
| Parallel compare | A comparison that gives the same prompt to 2 to 4 profiles |
| Ultra Workflow | A workflow that takes a goal and handles the planning and the work |
| Continue session | A conversation you started in the CLI, continued |

In a narrow pane, only the selected tab shows its name.

**Parallel compare** and **Ultra Workflow** are available only when you choose a Git repository.

- With **Parallel compare**, you can choose the model, effort and mode for each profile. See [Start a comparison](/docs/compare/start).
- With **Ultra Workflow**, the profile you choose becomes the orchestrator, and what you write in the message box is the goal. It runs as soon as you press **Start**, so set its access and limits below the message box first. See [Ultra Workflow](/docs/workflows/ultra).

## Repository

Click the **Repository** row to open a path field and suggestions, which are grouped into **Recent** and **Folders**. Press **Choose in Finder** (**Choose in File Explorer** on Windows, **Choose a folder** on Linux) to use the folder picker of your operating system.

You can also start from a GitHub issue, pull request (PR) or branch. A repository you don't have yet is cloned. See [Start from GitHub](/docs/sessions/from-github) for the steps.

If the repository's Git settings or hooks run programs, Plyfold asks **Trust this repository?** Check the programs it found, and press **Trust repository** if you trust them. You are normally asked once per repository ([when you are asked again](/docs/git/repository-setup#trust-a-repository)).

You can also choose a folder that is not a Git repository. The agent then works directly in that folder, without a worktree. Git, review and parallel compare are not available.

To use the Git features, open the **Workspace** row and press **Enable git**. This runs `git init` and makes an empty first commit. The files already in the folder stay as they are, uncommitted.

## Workspace and start branch

In the **Workspace** row, choose where the agent changes files.

- **Work in a worktree**: creates a worktree on a new branch and works in it. The original folder does not change.
- **Work in the original folder**: works directly in the folder you chose. Changes land there as they are made.

Change the default in Settings → **Sessions** → **Workspace for new sessions**. It is set to a worktree at first.

When you work in a worktree, you can also choose the **Start branch** in the same row. The list has local and remote branches. The remote's default branch is marked **Default**. Without a remote, the branch currently checked out in the folder is the **Default**.

The branch you choose is also the one you merge into later. Before creating the worktree, Plyfold fetches updates from the remote. If it can't reach the remote, the session starts from what is on your computer.

> [!NOTE]
> A new worktree does not include uncommitted changes from the original folder. [Set up a repository](/docs/git/repository-setup) explains how to have files such as `.env` copied.

## Start from an issue

You can choose GitHub issues without a plugin. See [Start from GitHub](/docs/sessions/from-github) for the steps.

If you have installed a plugin that reads a list of issues, the **Repository** row shows **From an issue**. It is available for Coding, Parallel compare and Ultra Workflow.

When you choose an issue, its title, text and link go into the message box. The session has not started yet. Add your instructions, then press **Start**.

If you don't see **From an issue**, see [Use plugins](/docs/plugins/use).

## Continue a CLI session

1. In the tabs at the top, choose **Continue session**.
2. In the **Profile** and **Repository** rows, choose the agent and the folder you used in the CLI.
3. From the conversations listed on the screen, choose the one to continue. It opens right away.

By default it opens in a new worktree, so uncommitted changes stay in the original folder. To continue with those changes, set **Workspace** to **Work in the original folder** before you choose the conversation.

Sessions that are already in Plyfold are not in this list. Open them from the sidebar. This does not work with agents that can't list their conversations.

## Related pages

- [A worktree for each session](/docs/git/worktrees)
- [The message box](/docs/sessions/composer)
- [Task queue](/docs/sessions/queue)
- [Start from GitHub](/docs/sessions/from-github)
