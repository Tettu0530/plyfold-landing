---
title: Race agents on a bug fix
description: Have several agents investigate a bug with an unknown cause at the same time, then choose from the fixes that pass your tests.
---

When the cause of a bug isn't clear, different agents come to different conclusions. Having them investigate at the same time keeps you from being led by a single assumption.

## Before you start

Have a test that reproduces the bug ready first. If you don't have one, get it written in a normal session and commit it. Candidates' worktrees are made from a commit on the start branch, so a test you haven't committed is not included.

A `.plyfold.yaml` at the root of the repository saves you from entering the same things every time.

```yaml
setup:
  - npm ci

checks:
  - npm test
  - npx tsc --noEmit
```

`setup` runs when a new worktree is created. `checks` are used as the comparison's verification commands.

## Steps

1. In **New session**, choose **Parallel compare**.
2. Choose 2 or 3 profiles that use different agents.
3. Check that **Start branch** is the branch that contains the test.
4. Write the symptoms, how to reproduce the bug and when the task counts as done, then send it.

```text
In the order list, page 2 sometimes shows the same orders as page 1.
The test that reproduces it is in tests/orders-paging.test.ts.
Find the cause before you fix it.
At the end, explain the cause in 3 lines or fewer.
Don't change what the test expects.
```

5. When every candidate has finished, open **Compare** at the top of the pane and press **Run checks**.

## How to choose

If several candidates pass the tests, looking at them in this order gets you to a decision sooner.

1. **Read the explanation of the cause.** If the candidates disagree, use the diffs to check which one is right.
2. **Look at how much changed.** Check that no unrelated files were changed.
3. **Use Ask for a verdict.** Have a profile that isn't used by any candidate choose.

If none of them pass, open the conversation of the candidate closest to a solution and give it the output that failed. When it has made its fix, run the checks again.

## Finish

Press the merge button of the candidate you are taking and write down the reason.

```text
Added id to the cursor comparison. The other candidates only changed the sort order, so the bug would come back for orders with the same time.
```

To take the fix from this candidate and a missing test from another, use [Combine changes](/docs/compare/combine).

## Related pages

- [Your first comparison](/docs/first-comparison)
- [Verification commands](/docs/compare/verify)
- [Verdicts and reviews](/docs/compare/review)
