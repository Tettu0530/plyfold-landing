---
title: A worktree for each session
description: Where a session's worktree is created, how its branch is named, how the start branch is chosen, and what differs when you work in the original folder.
---

When you start a new session in a Git repository, Plyfold creates a worktree for it, and the agent works there. A worktree is a Git feature that checks out another branch of the same repository into a separate folder. Several sessions can run at once without touching each other's files.

## Choose the workspace

On the new session screen, open the **Workspace** row and choose one of these:

| Choice | What it does |
| --- | --- |
| **Work in a worktree** | Works in a worktree on a new branch. The original folder stays as it is |
| **Work in the original folder** | Works in the folder you chose directly. Changes land there as they are made |

You can change the default under **Workspace for new sessions** in **Sessions** in Settings. **Parallel compare** creates a worktree for each session regardless of this setting.

## Where worktrees are created

Worktrees are created in Plyfold's data folder, outside the repository.

| OS | Location |
| --- | --- |
| macOS | `~/Library/Application Support/plyfold/worktrees/` |
| Windows | `%APPDATA%\plyfold\worktrees\` |
| Linux | `~/.local/share/plyfold/worktrees/` |

Below it, each folder has the form `<repository name>-<8 letters and digits>/<session ID>`. To find a worktree, look at the path at the top of the Git pane, or run `git worktree list` in the repository.

## Branch name

The branch is named `plyfold/<name>-<6 characters>`. The name part uses up to 30 letters and digits from the session's title or the first prompt. For example, "Fix login redirect" gives `plyfold/fix-login-redirect-` followed by 6 characters.

A prompt written only in Japanese has no such letters or digits, so the branch becomes `plyfold/<session ID>`. You can change the name in [the Git pane](/docs/git/pane#rename-the-branch) until you push.

## Start branch

The worktree starts from the latest commit of the start branch. When you choose **Work in a worktree** in the **Workspace** row, you can pick a local or remote branch under **Start branch** below it.

`origin/main` always means the remote's branch, even when there is a local branch of the same name.

To start from an issue, a pull request (PR) or a branch on GitHub, see [Start from GitHub](/docs/sessions/from-github).

If you do not pick one, it is decided in this order:

1. `start_branch` in [`.plyfold.yaml`](/docs/git/repository-setup)
2. The remote's default branch, such as `origin/main`
3. Without a remote, the branch checked out in the original folder

Before the session starts, Plyfold fetches new commits from the remote. If you are offline, or the fetch takes longer than 8 seconds, it starts with what is already on your computer.

The start branch is also what diffs are compared with, what PRs are opened against and what the session merges into. In a session started from a fork's PR, new PRs and merges go to the default branch.

## The worktree and the original folder

Only committed files are in the worktree. These stay in the original folder:

- Changes you have not committed
- Files that Git does not track, such as `.env` and `node_modules`

[Set up a repository](/docs/git/repository-setup) explains how to copy the files you need and install dependencies automatically.

Commits made in the worktree go into the same repository. You can see them from the original folder with `git log <branch name>`.

> [!NOTE]
> If you fork a session into the same workspace, two sessions use one worktree. When you delete one of them, the worktree stays as long as the other exists.

## Dev server ports

Each session is given one port from 3101 to 3999. The agent gets the number in the environment variables `PORT` and `PLYFOLD_PORT`. It stays the same as long as the session exists. [The browser pane](/docs/tools/browser) explains how to use it to run dev servers in several worktrees.

## Work in the original folder

In a session with **Work in the original folder**, you can still read diffs, commit, push, pull and sync. These work only in worktree sessions:

- Open a PR
- Merge into the start branch
- Rename the branch
- Discard changes

While a turn of another session runs in the same folder, you cannot commit, check out or sync.

Type `/cd <folder>` in the message box to move the session to another folder. This is not available in worktree sessions.

## Folders without Git

You can also choose a folder that is not a Git repository. The agent then works in that folder directly, without a worktree. Git, review, Parallel compare and Ultra Workflow are not available.

To use them, open the **Workspace** row and press **Enable git**. This runs `git init` and makes an empty first commit. The files in the folder stay uncommitted, so commit the ones you want in worktrees yourself first.

## When a worktree is missing

- **You removed it with `git worktree remove`**: The session continues in the original repository. A notice in the conversation says so.
- **You deleted only the folder**: Git still lists the worktree, so the session cannot be resumed. Run `git worktree prune` in the original repository, then open the session again.
- **The start branch is not found**: The branch was deleted or renamed. Choose another one.

You can delete worktrees you no longer need together. See [Clean up worktrees](/docs/git/cleanup).

## Related pages

- [Set up a repository](/docs/git/repository-setup)
- [The Git pane](/docs/git/pane)
- [Clean up worktrees](/docs/git/cleanup)
- [Start a session](/docs/sessions/start)
