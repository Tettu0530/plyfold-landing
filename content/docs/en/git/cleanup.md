---
title: Clean up worktrees
description: How to delete worktrees you no longer need, what stays when you move a session to the trash, and what to check before you delete.
---

## Delete several at once

Open **Repositories** at the left edge of the window and choose **All repositories**. **Worktrees** lists the sessions that have a worktree. You can also get there with **Clean up worktrees** in the sidebar's right-click menu. The sessions you have not used for the longest time are at the top.

1. Check the boxes of the sessions to delete. **Select merged** selects all the merged ones.
2. Press the button with the number, such as **Delete 3 worktrees**.
3. Read the confirmation and press **Delete sessions and worktrees**.

> [!WARNING]
> This deletes the sessions' records, worktrees and branches. They do not go to the trash, and this cannot be undone.

You cannot select a session while its agent is running a turn.

## Read the list

| Label | Meaning |
| --- | --- |
| **Merged into main** | All commits on the branch are in `main` |
| **2 commits not in main** | Some commits are not in `main` yet |
| **3 files uncommitted** | There are changes you have not committed |
| **In the trash** | The worktree of a session you moved to the trash |

The list also shows the branch name and the time since the session was last used. The size appears only where it could be read quickly.

## Check before you delete

Uncommitted changes are deleted along with the worktree. The confirmation says how many files or worktrees have them, and tells you when something could not be checked. **Select merged** leaves out worktrees with uncommitted changes.

If you are not sure whether there are changes to keep, open the session and look at **Uncommitted** in the [diff](/docs/git/diffs).

Files that Git does not track, such as `.env`, are deleted along with the worktree.

## Move a session to the trash

Right-click a session and choose **Move to trash**. The agent stops, and the session disappears from the sidebar. At this point, the conversation, the worktree and the branch all still exist. To bring the session back, open **Trash** at the left edge and press **Restore**.

You can delete from the trash in two ways:

- To delete one session, press **Delete for good**. Then choose **Delete worktree and branch too** or **Delete session only (keep worktree)**.
- To delete everything, press **Empty trash**. Then choose **Delete worktrees and branches too** or **Delete sessions and keep worktrees**.

Neither can be undone.

Records in the trash are deleted automatically after 30 days. Their worktrees are kept, but as the sessions are gone, they no longer appear in the list for cleaning up. To free disk space, delete the sessions with their worktrees before the 30 days are over.

## Branches that are kept

If a branch you delete has commits that are neither on the remote nor on a branch in the original folder, only the worktree is removed and the branch is kept. You see the name of the branch and the command to delete it by hand.

To get the commits back, check out that branch in the original repository. If you do not need them, delete the branch with this command:

```sh
git branch -D <branch name>
```

After a squash merge or a rebase merge on GitHub, the commits are different ones, so the branch may be kept in that case too.

## When only a worktree is left

Worktrees whose session record alone was deleted, and those of sessions past the 30 days, do not appear in the app's list. Find and remove them in the original repository.

```sh
git worktree list
git worktree remove <path of the worktree>
```

`git worktree remove` fails when there are uncommitted changes. Check the contents, and add `--force` if you do not need them.

## Delete automatically after a merge

On the **Repositories** screen, turn on **Clean up worktree after merge** under **All repositories**. The worktree and the branch are then removed when you [merge into the start branch](/docs/git/pane#merge-into-the-start-branch) in the Git pane. This is off by default.

The conversation is kept. If you open the session again, it works in the original repository.

A merge on GitHub does not remove them automatically. Use [**Clean up** in the Git pane](/docs/git/pull-requests#clean-up-after-the-merge).

## Related pages

- [A worktree for each session](/docs/git/worktrees)
- [Open a PR](/docs/git/pull-requests)
- [The sidebar](/docs/sessions/sidebar)
- [Where settings and data are kept](/docs/reference/data)
