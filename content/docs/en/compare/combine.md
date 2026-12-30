---
title: Combine changes
description: Choose the good parts of two candidates by file or hunk to make a new candidate, and deal with conflicts.
---

Sometimes candidate 1 has the better implementation and candidate 2 has the better tests. With **Combine changes** in the comparison pane, you can use one as the base and make a new candidate that adds the changes you choose from the other.

## When you can use it

- The base and source candidates started from the same commit.
- No candidate is running.
- No verification command is running.
- Nothing has been merged yet.

If no two candidates started from the same commit, **Choose candidates that started from the same commit.** appears. A candidate you ran again later starts from a different commit if the start branch has moved on in the meantime.

## Steps

1. Open **Combine changes** in the comparison pane.
2. Choose the **Base candidate**. All of its changes go into the new candidate.
3. Choose the **Source candidate**.
4. Press **Load changes**.
5. Under **Files to apply**, choose the files you want to add.
6. When every chosen file shows **Applies**, press **Create combined candidate**.

The new candidate is created in its own worktree and branch. The two original candidates don't change, so if you don't like the result, you can choose again and make another as many times as you like.

## Read the file labels

Each file shows how it relates to the base.

| Label | Meaning |
| --- | --- |
| **Same in both** | The two candidates have the same content. There is nothing to apply |
| **Base unchanged** | Only the source candidate changed it |
| **Changed in both** | Both candidates changed it. It may conflict |

## Choose by hunk

When a file has several separate changes, open them with **Show hunks**. A hunk is one block of changes in a diff. Check only the hunks you need, and only those parts are applied.

Images and other binary files, and changes larger than 256 KB, are shown as **Whole file only**, so you can't choose parts of them.

> [!TIP]
> If you apply only some hunks, you may get a function's definition without the code that calls it. Running the verification commands on the new candidate helps you find gaps like this.

## When changes conflict

Each time you choose something, Plyfold tests whether it can be added to the base. No candidate changes at this point.

| Status | Meaning |
| --- | --- |
| **Checking** | Testing whether it can be applied |
| **Applies** | Can be added as it is |
| **Conflicts** | Changes the same place as a change in the base |
| **Does not apply** | The chosen changes can't be applied |

You can't create the candidate while anything still shows **Conflicts**. **Clear the conflicting files to create the candidate** appears, so try one of these.

- Clear the checkboxes of the conflicting files or hunks.
- Swap the base and the source.
- Make a candidate from only what doesn't conflict, then ask the new candidate's agent to write the rest.

## Check the new candidate

When **The candidate is ready for diff review and checks.** appears, the comparison has one more candidate. It is named **Combined candidate**, and its profile is the same as the base candidate's.

Its agent isn't running when it is created. The changes are there uncommitted. As with any other candidate, you can read the diff, run checks and get a review before you merge it.

To collect changes from three or more candidates, use the new candidate as the base and combine again.

## If something goes wrong

- **A message says the changes were updated**: A candidate changed while you were choosing files. Press **Load changes** and choose again.
- **You see "No changes to apply."**: The two candidates have the same content, or the source has no changes.
- **The candidate can't be created**: This happens when a candidate's worktree has another branch checked out or still has unresolved conflicts. Put the candidate's worktree back as it was, then try again.

## Related pages

- [Verification commands](/docs/compare/verify)
- [Verdicts and reviews](/docs/compare/review)
- [Merge or open a PR](/docs/compare/merge)
