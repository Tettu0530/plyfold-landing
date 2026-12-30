---
title: Your first comparison
description: Have several agents solve the same task at the same time, then look at the test results and diffs and choose one.
---

A parallel comparison gives the same prompt to 2 to 4 profiles. Each candidate works in its own worktree, so their changes never mix along the way.

> [!WARNING]
> Cost and usage grow with the number of candidates. Start with two.

## Choose a task

These tasks are good to compare.

- Tests can show whether the result is correct
- There are several ways to do it (refactoring, performance work, a bug with an unknown cause)
- It is small enough to finish in one turn

A task such as fixing the wording in one place shows no difference between candidates. One session is enough for that.

## 1. Choose the candidates

1. Open the new session screen and choose **Parallel compare** in the tabs at the top.
2. Press **Add a profile** in the **Profile** row and choose profiles until you have 2 to 4 in total.
3. Check the repository. A comparison always creates a worktree for each candidate.
4. If you need to, change the model or mode for each candidate.

## 2. Give them the task

Every candidate receives the same prompt. Stating when the task counts as done makes the results easier to compare.

```text
The search box sends a request for every character typed.
Change it to send only after typing stops.
The task is done when npm test passes.
```

When you send it, the candidates' panes open side by side. Each candidate asks for permission separately, and the requests are also collected in [Needs you](/docs/sessions/needs-you) while you look at another screen.

## 3. Run the tests

When the candidates finish, press **Compare** at the top of a candidate's pane to open the comparison pane. Add your test and build commands under **Verification commands** and press **Run checks**.

```sh
npm test
npx tsc --noEmit
```

The same commands run in every candidate's worktree. Each candidate shows **Passed** or **Failed**, and you can read the output.

If a candidate changes after that, its results are shown as out of date. Run the checks again when that happens.

## 4. Read and compare

Each candidate shows its time, tokens, cost and number of changed lines. Numbers alone don't settle the choice, so open **Diff** and read the changes.

If you can't decide, you have these options.

- **Read a summary**: **Generate summary** lists what the candidates share and where they differ.
- **Ask another agent**: **Ask for a verdict** has it choose the candidate to take.
- **Take the best parts**: **Combine changes** puts changes from the candidates into one. [Combine changes](/docs/compare/combine)

## 5. Choose one

Press the merge button of the candidate you are taking. If you fill in **Adoption reason (optional)**, you can read it again later in [Past comparisons](/docs/compare/history).

Press the button again to commit any uncommitted changes and merge into the original branch. You can also choose **Create PR** instead of merging.

Clear away the remaining candidates with **Trash the others**. You can restore them from the trash.

## Related pages

- [Start a comparison](/docs/compare/start)
- [Verification commands](/docs/compare/verify)
- [Race agents on a bug fix](/docs/recipes/race-a-bug-fix)
