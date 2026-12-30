---
title: Open a PR
description: Set up the GitHub CLI, open a pull request from a session, hand failed checks and comments to the agent, and clean up after the merge.
---

You can turn a session's changes into a pull request (PR) from [the Git pane](/docs/git/pane).

## Get ready

Plyfold uses the GitHub CLI (`gh`) to open PRs and show their status.

1. Install the GitHub CLI. With Homebrew on macOS, run `brew install gh`. For other systems, see [the GitHub CLI site](https://cli.github.com/).
2. Sign in from a terminal.

   ```sh
   gh auth login
   ```

3. Check that the repository has a remote named `origin`.

   ```sh
   git remote -v
   ```

For another host, such as GitHub Enterprise, sign in with `gh auth login --hostname <host name>`.

If something is missing when you try to open a PR, Plyfold stops before it pushes and tells you what is missing.

## Create the PR

1. Open the Git pane and commit your changes.
2. Press **Push and create PR**. If you have already pushed, the button says **Create PR**.

The PR is filled in like this:

| Field | Content |
| --- | --- |
| Title | The session's name |
| Description | "Changes made in a Plyfold session." |
| Base branch | The session's start branch, or the default branch for a session started from a fork's PR |

There is no screen for editing it before it is created. To set the title, rename the session first. Edit the description on GitHub afterwards. A [plugin hook](/docs/plugins/hooks) can also set the title and the description.

When you open a PR from the candidate you chose in a comparison, you get a draft of the title and description that you can edit there. See [Merge or open a PR](/docs/compare/merge).

## When you cannot create one

If the button does not appear, check the following:

- The session was started with **Work in a worktree**. You cannot open a PR from a session that works in the original folder.
- No uncommitted changes remain.
- There is at least one commit that the start branch does not have.
- The remote has no new commits. If it does, press **Sync** or **Pull** first.

Sometimes the push succeeds and only creating the PR fails. The branch is then already on GitHub, so fix the cause and press **Create PR**.

If the start branch exists only on your computer, creating the PR fails because GitHub has no branch to open it against. Push that branch first.

## Check its status

Once there is a PR, the Git pane shows:

- The PR's number
- **Open**, **Draft**, **Merged** or **Closed**
- **Approved**, **Changes requested** or **Review required**
- How many checks passed, failed and are running

Click the PR's row to open its page on GitHub in your browser.

The status updates when you open the Git pane, when you return to the Plyfold window, when the state of a turn changes, and at similar moments. If a change you made on GitHub does not show yet, press **Refresh**.

When the PR could not be looked up, for example because `gh` is not signed in, you see the reason instead of **No PR yet**. Fix it, then press **Check again**.

## Fix failed checks

When a check fails, **Have the agent fix failing checks** appears. Press it to send the names and links of the failed checks to the agent. The agent is also told to find the cause in the logs, fix it and commit.

It is not asked to push. Check the [diff](/docs/git/diffs), then press **Push**, and the checks run again on GitHub.

## Choose failures and comments to hand over

While the PR is open, the Git pane shows **Failures and comments**. You can choose what to fix and hand it to the agent without opening GitHub.

| What is listed | Details |
| --- | --- |
| Failed checks | Unfold a GitHub Actions job to read the **End of the log** of the failed step. A check of another service has a link to its page. |
| Unresolved review comments | Shown with the file and line. **Outdated** means that the lines have changed since. |
| **Conversation** | Comments on the PR, and what was written with a review. |
| Resolved comments | Folded. |

1. Tick what you want to hand over.
2. Press **Put in message box**.
3. Read the text, edit it if you need to, then send it. The agent gets nothing until you send it.

Logs are cut to their last 150 lines or 12 KB, and comments to 4,000 characters.

> [!WARNING]
> Comments and logs go in as quotes under their author's name, and the agent is told that they are not your instructions. The agent may still follow what a quote says, so read the text before you send it.

This only reads from GitHub. It does not comment, resolve, merge or push.

## Get notified of checks and reviews

Plyfold [notifies you](/docs/sessions/needs-you#notifications) in these cases. Click the notification to open the Git pane.

- All checks of the PR passed, or one failed
- Someone other than the PR's author reviewed it

This covers the PRs of sessions that have a tab open. Plyfold checks once a minute at first, then less often while nothing changes: at least every 3 minutes while checks run, and every 15 minutes otherwise. It stops when the PR is merged or closed.

## Link a PR of another branch

When a session works on a PR whose branch is not the session's own, link it by hand.

1. In the Git pane, choose **Link a PR** under **Git actions** (⋯).
2. Enter the **Number or URL of a PR in this repository** and press **Link**.

A linked PR is marked **Linked by hand**. The link stays until you do one of these:

- Choose **Unlink PR**
- Create a PR from the session's own branch
- Move the session to another folder

When a linked PR is merged, Plyfold does not offer to delete the worktree, because the session's own changes may not be merged.

## Clean up after the merge

Merge the PR on GitHub. Once it is merged, the Git pane shows **Merged. Remove the worktree?**

- **Clean up**: After you confirm, deletes the session, the worktree and the branch.
- **Not now**: Deletes nothing. You are not asked again in this session. To clean up later, choose **Clean up** under **Git actions** (⋯).

> [!WARNING]
> **Clean up** does not go through the trash. The conversation and any uncommitted changes left in the worktree are deleted too, and this cannot be undone. The confirmation says how many files have uncommitted changes.

With a squash merge on GitHub, the original commits do not go into the target branch. To Plyfold they look unmerged, so the branch alone may be kept. See [Branches that are kept](/docs/git/cleanup#branches-that-are-kept) for how to delete it.

## Related pages

- [The Git pane](/docs/git/pane)
- [Clean up worktrees](/docs/git/cleanup)
- [From an issue to a PR](/docs/recipes/issue-to-pr)
- [Merge or open a PR](/docs/compare/merge)
