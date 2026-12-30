---
title: Past comparisons
description: Find the records of merged comparisons, see which candidate you chose and why, and edit or delete a record.
---

When you merge a candidate from the comparison pane, a record of that comparison is kept. You can look back at earlier results when you aren't sure which profile to use for similar work.

## Open the records

- Press **Past comparisons** at the left edge of the screen to open the records of all repositories.
- Open **Past comparisons** at the bottom of the comparison pane to list only the records of that repository.

You can also find past comparisons with [search](/docs/sessions/search).

## What is recorded

- **Original prompt** (the first prompt), repository, date and time
- Time, tokens, cost, changes and branch of each candidate
- Verification command results of each candidate
- A **Merged** mark on the candidate you merged
- **Adoption reason**
- The verdict, if it chose a different candidate from the one you merged

Records stay even if you delete the candidates' sessions. Changes are recorded only as numbers, so to look at the diff again, see the Git history of the branch you merged into.

A record is made when you merge from the comparison pane. Comparisons you didn't merge, and those where you only created a PR, are not recorded.

If a candidate changed after its checks and the results went out of date, those results are not included in the record. If you want to keep them, [run the checks again](/docs/compare/verify) before you merge.

## Filter

Records are listed from newest to oldest, 25 at a time. Press **Next** to see more. You can filter by these three.

- **Repository**: The repository you compared in
- **Profile**: A profile used in the comparison
- **Adopted run’s checks**: The verification command results of the candidate you merged

The options of **Adopted run’s checks** mean the following.

| Option | Meaning |
| --- | --- |
| **All** | No filter |
| **All passed** | Every command that was run passed |
| **Has failures** | One or more commands failed |
| **Incomplete** | Nothing failed, but something didn't finish, for example because it timed out or was interrupted |
| **Unverified** | There are no check results |

If **No comparisons match these filters** appears, try setting the filters back to **All**.

## Add a reason later

If you didn't write a reason when you merged, you can add it later with **Add reason**. To change an existing reason, use **Edit reason**. Write up to 2,000 characters and press **Save**.

Noting what decided it, such as "The diff was small and it used existing functions", helps the next time you choose a profile.

## Delete a record

Press the **Delete this record** button on a record to delete it.

> [!WARNING]
> There is no confirmation. The record is deleted as soon as you press the button, and you can't undo it.

Only the comparison record is deleted. The candidates' sessions, their worktrees and the changes you merged stay as they are.

## Related pages

- [Merge or open a PR](/docs/compare/merge)
- [Read the results](/docs/compare/results)
- [Search and commands](/docs/sessions/search)
