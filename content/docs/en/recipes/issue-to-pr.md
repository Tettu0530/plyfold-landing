---
title: From an issue to a PR
description: Start a session from a GitHub issue, then test, commit, create the PR and fix failing checks.
---

You can choose a GitHub issue on the new session screen. You don't need a plugin.

## Before you start

Run `gh auth login` in a terminal. It is used when you choose your own repositories from a list and when you create a PR.

## 1. Start from an issue

1. On the new session screen, choose the **Coding** tab and open the **Repository** row.
2. Press the GitHub icon (**Choose from GitHub**).
3. Choose from the **Issues** list. For issues in another repository, use **Choose another repository**.
4. If you don't have the repository on your computer, check where it will be cloned and press **Clone**.
5. The title, body and link are placed in the message box. Before you send them, add when the task counts as done.

```text
Make sure npm test passes.
Don't make changes that the issue doesn't mention.
```

> [!WARNING]
> The body of an issue becomes an instruction to the agent exactly as its author wrote it. If you don't know who wrote the issue, read it to the end before you send it.

If you aren't sure how the issue should be solved, you can also start with **Parallel compare**.

To start by pasting a link to an issue, see [Start from GitHub](/docs/sessions/from-github). For issues outside GitHub, install a plugin that supports the service and choose them in **From an issue**. [Sources](/docs/plugins/sources)

## 2. Check and commit

When the turn ends, [review the diff](/docs/recipes/review-a-diff). If you are happy with it, commit in the Git pane.

## 3. Create the PR

Press **Push and create PR** in the Git pane. If you started from a comparison, you can choose **Create PR** at the candidate you are taking.

## 4. Get the checks to pass

You can see the results of the PR's checks in the Git pane and from the marks in the sidebar. If one fails, press **Have the agent fix failing checks**. The agent looks into the failure, fixes it and commits, so push again and wait for the results.

To choose which logs and review comments to hand over, tick them under **Failures and comments** and press **Put in message box**. See [Open a PR](/docs/git/pull-requests#choose-failures-and-comments-to-hand-over).

If your changes conflict with someone else's, you can use **Have the agent resolve**.

## 5. Clean up

Once the PR is merged, **Clean up** deletes the session, worktree and branch. This can't be undone, so if you want to keep the conversation, leave them as they are.

## Related pages

- [Open a PR](/docs/git/pull-requests)
- [Start from GitHub](/docs/sessions/from-github)
- [Set up a repository](/docs/git/repository-setup)
