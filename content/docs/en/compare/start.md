---
title: Start a comparison
description: How to send the same prompt to 2 to 4 profiles at once, and how to choose the profiles, models and start branch.
---

A parallel comparison sends one prompt to several profiles. Each candidate gets its own worktree and branch, so their changes don't mix. The original folder also stays as it is.

## Steps

1. On the new session screen, choose the folder to work in from the **Repository** row.
2. Choose **Parallel compare** in the tabs at the top.
3. Press **Add a profile** in the **Profile** row and click the profiles you want to compare, 2 to 4 in total. Click one again to remove it.
4. Set the model and other options for each candidate in the **Profile** row.
5. Write the prompt and start.

The candidates' sessions open side by side in one view. If you are asked to allow setup commands, allowing them in any one candidate lets the others go on too. When you start from a fork's PR, each candidate asks separately. Images and other attachments are sent to every candidate.

If you can't choose **Parallel compare**, check that the folder is a Git repository. It isn't available in folders that are not.

## Choose profiles

You can choose up to 4 profiles, and you can't start until you have chosen at least 2. The number chosen appears above the list, as in **Profiles to compare (2 / 4)**. The profile that was selected when you opened the screen is included from the start.

The list shows each profile's turns, tokens and cost for the last 30 days. If you have many profiles, narrow them down with **Search profiles**.

You can't choose the same profile twice when you start a new comparison. To compare two models on one profile, do one of these.

- Run it as a single session first, then [run it again with another model](#compare-later) when it finishes.
- Create another profile for the same agent. See [Profiles](/docs/agents/profiles).

## Choose models and modes

In the **Profile** row, you can choose the model, effort and mode for each candidate. The options depend on the agent.

If a profile shows **Choose model and effort after the agent starts**, Plyfold hasn't been able to get its options yet. You can choose them once the agent has been started one time.

## Choose the start branch

Open the **Workspace** row to choose the **Start branch**. It lists **Local** and **Remote** branches, and you can find one with **Search branches**. All candidates start from the same branch.

If you don't choose one, the start branch is decided in this order.

1. The branch written in `start_branch` in `.plyfold.yaml`
2. The remote's default branch (such as `origin/main`)
3. The branch checked out in the folder

When starting from a remote branch, Plyfold fetches its latest state first. If it can't, for example because you are offline, it starts from what is already on your computer.

> [!NOTE]
> Candidates start from a commit on the start branch. They can't see uncommitted changes in the original folder.

## What it costs

> [!WARNING]
> Each candidate runs as a separate session. Comparing 3 candidates uses the tokens and cost of 3 sessions. Verdicts, reviews and summaries add to that.

If you are concerned about your remaining usage, check [Usage and limits](/docs/agents/usage-limits) before you start.

## If it can't start

If only some of the candidates fail to start, the others go on. The first candidate's pane shows **One of the sessions started side by side could not start** and the reason.

If all of them fail, you return to the new session screen with your prompt still there. Fix the cause shown and start again.

## Compare later

You can also turn a session you ran with one profile into a comparison afterwards.

1. Right-click the session in the sidebar.
2. Choose **Run again…**.
3. Choose the profile to compare with. If the profile lets you choose a model, then choose **Default model** or a specific model.
4. Press **Run again** on the confirmation screen.

The first prompt sent to the original session runs in a new worktree from the same start branch. You can choose the same profile. The original session doesn't change, and the two are placed in the same comparison.

Only the text of the first prompt is sent again. Attachments and later messages are not included.

**Run again…** is available for sessions that work in a worktree, while no turn is running. If the session is already in a comparison, running it again adds a candidate to that comparison.

To split into several profiles from the middle of a conversation, see [Rewind and fork](/docs/sessions/rewind-and-fork).

## Related pages

- [Read the results](/docs/compare/results)
- [Verification commands](/docs/compare/verify)
- [Your first comparison](/docs/first-comparison)
- [Set up a repository](/docs/git/repository-setup)
