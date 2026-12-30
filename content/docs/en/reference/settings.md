---
title: Settings
description: Every item in Settings and on the Repositories screen, with its choices, default and effect. Use it to find the one you want to change.
---

Open Settings with <kbd>⌘</kbd><kbd>,</kbd> (<kbd>Ctrl</kbd><kbd>,</kbd> on Windows and Linux) or from the icons at the left edge. Press <kbd>Esc</kbd> to go back to the home screen.

Changes are saved right away. The exception is **MCP**, where nothing applies until you press **Save**.

## General

| Item | Choices | Default | Effect |
| --- | --- | --- | --- |
| Language | Auto, Japanese, English, Simplified Chinese, Spanish, Portuguese, French, Korean, Russian | Auto | The language of the screen. Auto follows the system language, and uses English when that language is not supported. |
| Open in editor | Auto, Zed, Cursor, VS Code, file manager | Auto | The app that opens files and folders. Auto looks for Zed, Cursor and VS Code in that order, and uses the file manager if it finds none. |
| When something needs you | On, off | On | Notifies you of permission requests, questions, usage limits and stalled agents. |
| When something finishes | On, off | On | Notifies you when a turn, a delegated session, a workflow or a PR's checks end, and when a PR gets a review. |

Notifications appear only while Plyfold is behind other apps. Several in a short time are combined into one.

## Appearance

| Item | Choices | Default | Effect |
| --- | --- | --- | --- |
| Theme | System, Dark, Black, Midnight, Espresso, Neon, Retro, Lagoon, Light, Paper, Bubblegum, Citrus | Dark | The colors of the screen. System switches between light and dark with your operating system. Themes added by plugins you installed are listed too. |
| Display size | 80%, 90%, 100%, 110%, 125%, 150% | 100% | The size of the whole screen. |
| Sidebar density | Comfortable, Compact | Comfortable | The spacing of the rows in the sidebar. |
| Thinking | Collapsed, Expanded | Collapsed | Whether the agent's thinking in the conversation starts out open. |
| Usage limit window | 5-hour, Weekly, Lower, Both | Lower | The period used to show usage. Lower shows the one with less left. |

To make your own theme, see [Themes](/docs/plugins/themes).

## Sessions

| Item | Choices | Default | Effect |
| --- | --- | --- | --- |
| Profile for new sessions | Last used, any profile | Last used | The profile selected first in a new session. |
| Permission mode for new sessions | Agent default, Default, Accept edits, Plan, Read only, Workspace write | Agent default | The mode a new session starts in. If the agent does not have that mode, the session starts in the agent's default. Conversations without a folder always start in a mode that asks. |
| Workspace for new sessions | worktree, In place | worktree | Whether to work in a separate worktree or directly in the original folder. |
| Send while working | During turn, After turn | During turn | When a message you send while the agent is working is passed on. |
| Run subagents as Plyfold sessions | On, off | On | Runs Claude Code's subagents as separate sessions. The child sessions start from the commit the original session has checked out. A change to this setting applies to sessions opened after it. |
| Resume when a limit lifts | On, off | On | Sends a message stopped by a usage limit again with the same key after the limit lifts. If the time is not known, it tries after 30 minutes. If there is a fallback, that is used first. |
| Run at once | 1 to 99 | 2 | How many queued sessions and comparison verification commands run at the same time. |
| Mark as stalled after | 1, 2, 5 or 10 minutes | 2 minutes | Shows **Stalled** when nothing has arrived from the agent for longer than this. The agent is not stopped. |
| Suspend idle sessions | Off, 5, 15, 30 or 60 minutes | 15 minutes | Ends agents that have done nothing for this long. Your next message resumes the conversation where it was. |

If the same message is stopped by a limit 6 times in a row, automatic resuming ends. For details, see [Usage and limits](/docs/agents/usage-limits) and [Stop, suspend and resume](/docs/sessions/pause-and-restore).

## Key bindings

| Item | Choices | Default | Effect |
| --- | --- | --- | --- |
| Send key | Enter, <kbd>⌘</kbd> (<kbd>Ctrl</kbd>) + Enter | Enter | The key that sends a message. With Enter, Shift + Enter starts a new line. With the other choice, Enter starts a new line. |
| Shortcuts | A key for each action | Depends on the action | The key bindings. |

For the list of bindings and how to change them, see [Keyboard shortcuts](/docs/reference/shortcuts).

## MCP

Add, edit and delete the MCP servers used by all profiles. None are registered at first. If a profile has a server with the same name, the profile's server is used.

Changes apply to new sessions and to sessions you open again. For the steps, see [MCP servers](/docs/agents/mcp-servers).

## Info

| Item | Contents |
| --- | --- |
| Version | The versions of Plyfold and Tauri, the license and the operating system. |
| Updates | **Check for updates** looks for a new version. |
| Links | Opens **Source code** and **Report an issue**. |
| Storage | Opens the locations of **Profile settings** and **Session history and worktrees** in the file manager. |

To check the command that starts an agent, see **Launch** on the profile's screen.

## The Repositories screen

Repository settings have a screen of their own. Open **Repositories** from the icons at the left edge.

It lists the repositories you have used in Plyfold, most recent first. Choose one to set these items.

| Item | Choices | Default | Effect |
| --- | --- | --- | --- |
| Name in the sidebar | Up to 80 characters | None | The name shown in the sidebar. The folder's name does not change. |
| Setup script | Shell commands | None | Runs in a new worktree before the agent starts. It is stopped if it has not finished in 15 minutes. |
| Files to copy | One relative path per line | None | Files copied from the original folder to a new worktree. |
| Verification commands | One command per line | None | Commands that check the results of a comparison. |
| Review rules | Text | None | What to look for, passed along when you ask for a review. |
| Reviewer from the start | None, any profile | None | The reviewer that new sessions have from the start. When a turn ends, this profile reviews the diff. |
| Always allow | Reading and searching, Editing files, Running commands, Fetching from the web | All off | When a request of a chosen kind comes, Plyfold answers it with **Allow once** for you. |

Text fields are saved when they lose focus. For how to write the script, see [Set up a repository](/docs/git/repository-setup). For what **Always allow** covers, see [Security and privacy](/docs/reference/security).

**All repositories**, above the list, has the items shared by all of them.

| Item | Choices | Default | Effect |
| --- | --- | --- | --- |
| Folder for clones | A folder | `~/Plyfold` | Where repositories are cloned when you start from GitHub. Each goes in `<owner>/<repository>` inside it. **Use default** brings back the default. |
| Clean up worktree after merge | On, off | Off | Removes the worktree and branch automatically once they are merged. The conversation stays. |
| Worktrees | Select the worktrees to delete | None selected | Deletes the selected sessions and worktrees together. You can also use **Select merged**. |

> [!WARNING]
> Sessions and worktrees deleted from the list cannot be restored. Branches with unmerged commits are kept.

## Items outside Settings

**Remote** (beta, off by default), for using Plyfold from your phone or another computer, is in **Plyfold Remote**, which you open from the icons at the left edge. The steps are in [Set up your phone](/docs/remote/setup) and [Link your computers](/docs/remote/computers).

Change the order of the sidebar (Recent, Manual) and **Hide suspended sessions** in the sidebar's **List options** menu. Settings for each profile are on the profile's screen.

## Related pages

- [Keyboard shortcuts](/docs/reference/shortcuts)
- [config.toml](/docs/reference/config)
- [Profiles](/docs/agents/profiles)
- [Where settings and data are kept](/docs/reference/data)
