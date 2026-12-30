---
title: Merge or open a PR
description: Merge the candidate you chose into the original branch or turn it into a PR, then clear away the other candidates.
---

Once you have decided which candidate to take, bring it in from its row in the comparison pane. You can merge it into your local branch or create a pull request (PR).

## Merge

1. In the row of the candidate you are taking, press the button that reads, for example, **Merge into main**. If the target isn't known, it reads **Merge into the original branch**.
2. Fill in **Adoption reason (optional)** if you want to.
3. Press **Merge into main** again.

If the candidate has uncommitted changes, they are committed before the merge. One merge commit is added to the history. When it is done, **Merged into main** appears.

Only your local repository changes. Nothing is pushed.

## The branch it merges into

The target is the local branch that corresponds to the start branch. A candidate started from `origin/main` merges into `main`. A candidate started from a fork's PR merges into the repository's default branch.

That branch must be checked out in the original folder. If another branch is checked out, nothing is merged and a message appears. Switch branches in the original folder, then merge again.

## When you can't merge

| Situation | What to do |
| --- | --- |
| **Can be merged once it has finished** appears | Wait until the candidate finishes |
| **No changes to merge** appears | Check the diff. The candidate hasn't changed anything |
| There was a conflict | In the candidate's session, ask it to bring in the latest changes from the start branch and fix the conflict |
| The original folder has uncommitted changes that prevent the merge | Commit the changes in the original folder or set them aside |
| A plugin's hook stopped it | Fix the cause shown |

If a merge fails partway, the original branch goes back to how it was before the merge. The commit that holds the candidate's changes stays on the candidate's branch.

## Create a PR

Creating a PR requires the GitHub CLI (`gh`) and a remote named `origin`.

1. Press the merge button in the row of the candidate you are taking to open the confirmation.
2. Press **Create PR**.
3. Check the drafts in **Title** and **Description**, and edit them if needed.
4. Press **Push and create PR**. In the description field, you can also send with <kbd>⌘</kbd><kbd>Enter</kbd> on macOS or <kbd>Ctrl</kbd><kbd>Enter</kbd> on Windows and Linux.

The draft description contains the first prompt, the candidates compared, the adoption reason, the checks that passed and the size of the change. Before you send it, read it through to make sure the prompt has nothing in it you don't want to make public.

If a [plugin hook](/docs/plugins/hooks) may set the title or the description, the form names the plugin. What the plugin gives is used instead of what you wrote in the form.

When you send it, any uncommitted changes are committed, the candidate's branch is pushed to `origin` and the PR is created. After that, **Open PR** takes you to its GitHub page.

If `gh` isn't found or isn't logged in, Plyfold shows what you need to do. Do it in a terminal, then press **Check again**.

To follow the PR's checks and reviews, see [Open a PR](/docs/git/pull-requests).

## Keep the reason for your choice

In **Adoption reason (optional)**, you can write up to 2,000 characters about why you chose the candidate. When you merge, the reason is kept in [Past comparisons](/docs/compare/history), and when you create a PR, it also goes into the description. If you merge without one, you can add it later.

A record is kept in Past comparisons when you merge from the comparison pane. Creating a PR alone doesn't leave one.

If the merge succeeded but the record couldn't be saved, **Could not save comparison history.** appears. Press **Retry saving**.

## Clear away the other candidates

After a merge, a message such as **The other 2 can go to the trash if you no longer need them (restorable from there)** appears. Press **Trash the others** to move all the candidates you didn't take to the trash.

> [!WARNING]
> You can restore sessions that are only in the trash. Sessions permanently deleted with **Empty trash** can't be brought back.

This button doesn't appear if you created a PR. Right-click the candidate in the sidebar and choose **Move to trash**. To clean up the worktree and branch, see [Clean up worktrees](/docs/git/cleanup).

## Related pages

- [Past comparisons](/docs/compare/history)
- [Open a PR](/docs/git/pull-requests)
- [Clean up worktrees](/docs/git/cleanup)
