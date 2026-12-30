---
title: Verification commands
description: Run the same tests, builds and other commands on every candidate, compare the results, and set up the commands.
---

**Verification commands** in the comparison pane runs the same commands in each candidate's worktree. Add commands whose exit code tells you whether they succeeded, such as tests, type checks and builds.

## Add commands

1. Type a command such as `npm test` in the field under **Verification commands** in the comparison pane.
2. Press **Add**.

Commands are saved per repository, so you can use them in the next comparison too. The same list appears under **Verification commands** when you open the **Repositories** screen from the icon at the left edge and choose the repository. You can also write them there, one per line.

To remove a command you no longer need, use its **Remove this command** button. To leave one out this time only, clear its checkbox.

## Run the checks

Press **Run checks** to run the commands whose checkboxes are selected on every candidate. Within one candidate, commands run in order from top to bottom. Candidates run in parallel with each other.

You can't start while a candidate is working. If **Can be run once every run has finished** is shown, wait until every candidate has finished.

The number that run at the same time is set by **Run at once** in Settings. The default is 2. The rest are **Queued** and start when there is room.

Press **Stop** to stop partway. The checks go on even if you close the comparison pane.

## Run one at a time

Check **Run one at a time (compare timings)** to run the commands one by one. If another comparison's checks are running, these wait for them to finish. While they run, no other checks start.

Use this when you want to compare how long the commands take on each candidate. Commands that run in parallel compete for the CPU and other resources, which makes it hard to tell whether a difference in time comes from the candidates.

## Read the results

| Status | Meaning |
| --- | --- |
| **Passed** | Ended with exit code 0 |
| **Failed** | Ended with an exit code other than 0 |
| **Timed out** | Stopped because one command took more than 10 minutes |
| **Interrupted** | Stopped partway, or Plyfold quit while it was running |
| **Not run** | Hasn't run yet |
| **Queued** | Waiting for room |
| **Canceled** | Canceled before it started |

Open a result's row to read the exit code and output. For long output, only the last 32 KB is kept, and **(the end only: it was long)** is shown.

Results are saved, so they are still there after you reopen Plyfold. Failed checks also appear in [Needs you](/docs/sessions/needs-you).

> [!NOTE]
> **Passed** only means that the commands you added succeeded. It doesn't reveal problems in changes that have no tests. Check the diff as well.

## When results go out of date

If a candidate's files change after the checks, **Run checks again to verify the current changes.** appears. This happens when you send more instructions or [request a revision](/docs/compare/review).

Press **Run checks** again to replace the old results with new ones.

Also run them again if you see **Could not confirm that this evidence matches the current changes.**

## Keep the commands in the repository

Write `checks` in a `.plyfold.yaml` at the root of the repository, and your team can use the same commands.

```yaml
checks:
  - npm test
  - npm run typecheck
```

`checks` is used when the **Repositories** screen has no verification commands for the repository. If there is even one there, those are used instead. Adding or removing a command in the comparison pane also saves to that screen, so changes to `.plyfold.yaml` no longer take effect after that.

A new worktree doesn't have files that Git doesn't track, such as `node_modules`. If a command needs dependencies, prepare them in the setup. See [Set up a repository](/docs/git/repository-setup) for how to write it.

## Show test counts

With a report plugin, Plyfold reads counts such as **12 passed** and **1 failed** from a command's output. The name, location and message of each failed test are also listed under **Failed tests**.

For example, `examples/plugins/cargo-test-report` in the Plyfold repository reads the results of `cargo test` and `cargo nextest run`. To support another test tool, see [Reports](/docs/plugins/reports).

Even with a report, **Passed** and **Failed** are decided by the exit code.

## Related pages

- [Read the results](/docs/compare/results)
- [Verdicts and reviews](/docs/compare/review)
- [Set up a repository](/docs/git/repository-setup)
- [Reports](/docs/plugins/reports)
