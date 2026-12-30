---
title: The Git pane
description: Commit, push, sync, merge and resolve conflicts in the Git pane, and learn which of its actions cannot be undone.
---

## Open the Git pane

In the session's pane, choose **Git (branch name)** from **More actions** (⋯).

At the top are the current branch, the branch it merges into, how many commits each is ahead of the other, and the path of the working folder. Below are two tabs, **Overview** and **History graph**.

In a worktree session, you can switch the folder to show between **This session** and **Original folder (read-only)**. The original folder is only for viewing. Git actions are under **This session**.

## The next step

**Overview** shows one large button with the action to take next.

| State | Action shown |
| --- | --- |
| Stopped on conflicts | Resolve the conflicts |
| There are uncommitted changes | **Commit** |
| The pull request (PR) is merged | **Clean up** |
| Both your computer and the remote have new commits | **Sync** |
| Only the remote has new commits | **Pull** |
| There are commits and no PR | **Push and create PR** or **Create PR** |
| There are commits you have not pushed | **Push** |
| A check of the PR failed | **Have the agent fix failing checks** |

When there is no next action, one line gives the reason, such as **Waiting for the PR's checks to finish**. The other actions are under **Git actions** (⋯).

While a PR is open, its failed checks and review comments are listed here too. See [Choose failures and comments to hand over](/docs/git/pull-requests#choose-failures-and-comments-to-hand-over).

## Commit

1. Under **Files to commit**, clear the files you want to leave out. At first, all are selected.
2. Write the commit message. At first, it holds the session's name.
3. Press **Commit**. You can also press <kbd>⌘</kbd><kbd>Enter</kbd> on macOS, or <kbd>Ctrl</kbd><kbd>Enter</kbd> on Windows and Linux.

Changes to the files you left out stay uncommitted. Click a file name to open its diff. The commit holds the files selected here, even if you staged others with `git add` before.

Press **Generate** to have the session's agent read the uncommitted diff and recent commits and write the message. This does not appear in the conversation, but it counts toward the agent's usage. It is not available while a turn is running. You can edit the message before you commit.

## Push, pull and sync

| Action | What it does |
| --- | --- |
| **Fetch from remote** | Downloads information on new commits and branches. Your files stay as they are |
| **Push** | Sends the branch's commits to `origin` |
| **Pull** | Brings in the remote's new commits. If you have other commits of your own too, use **Sync** |
| **Sync** | Replays your commits on top of the remote's new commits (rebase), then pushes |

**Pull** is not available while the agent is working. Commit your changes before you use **Sync**.

Plyfold does not ask for passwords. If authentication fails, set up Git so that `git push` works in a terminal, then try again. Network operations are cut off after 60 seconds.

## Resolve conflicts

When **Sync** runs into conflicts in a worktree session, you see the number of files, such as **In conflict (2 files)**, and a list of them.

- **Have the agent resolve**: Sends the names of the conflicted files and Git's output to the agent. The agent is asked to keep the intent of both sides and to finish the rebase. It is not asked to push, so check the diff, then press **Push**.
- **Abort and restore**: Goes back to the state before the sync.

You can also fix the files yourself. Once they are resolved, run `git add` and `git rebase --continue` in a terminal.

In a session that works in the original folder, a sync with conflicts is aborted automatically. The folder goes back to how it was before.

## History graph

Shows the latest 150 commits with their branches and tags. From here you can:

- **Check out** another branch
- Create a **New branch**
- Check out the selected commit (detached HEAD)
- **Copy commit ID**

If you move from the session's branch to another one, you see **The session's original branch is not checked out.** and can no longer commit or use similar actions. Check out the original branch to use them again.

## Rename the branch

Choose **Rename branch** under **Git actions**. You can rename a branch only before you push it. After that, you see **A branch that has been pushed cannot be renamed**.

## Merge into the start branch

To merge on your computer without a PR, choose the item with the name of the target branch under **Git actions**, such as **Merge into main**. The merge is made in the original folder, with a merge commit.

Check three things first:

- All of the session's changes are committed
- There is at least one commit that the target does not have
- The original folder has the target branch checked out

If the original folder is on another branch, nothing is merged, and you see the names of both branches. If the merge runs into conflicts, or uncommitted changes in the original folder prevent it, it is undone automatically, and the original folder goes back to its state before the merge.

The worktree and the branch stay after the merge. To remove them automatically, open **Repositories** at the left edge of the window and turn on **Clean up worktree after merge** under **All repositories**. The conversation is kept.

To merge a candidate of a comparison, see [Merge or open a PR](/docs/compare/merge).

## Discard changes

**Discard changes…** under **Git actions** puts the worktree back to where the session started.

> [!WARNING]
> All uncommitted changes, new files and commits on this branch are deleted. This cannot be undone.

Files ignored by `.gitignore` stay. The action is not available while a forked session shares the worktree.

If you only want to go back to an earlier message, use [Rewind](/docs/sessions/rewind-and-fork).

## Related pages

- [Read the diff](/docs/git/diffs)
- [Open a PR](/docs/git/pull-requests)
- [A worktree for each session](/docs/git/worktrees)
- [Clean up worktrees](/docs/git/cleanup)
