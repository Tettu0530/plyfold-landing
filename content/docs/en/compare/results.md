---
title: Read the results
description: How to open the comparison pane, read time, tokens, cost, changes and diffs, and use the candidate summary.
---

The comparison pane lists the candidates you started together, one per row. From this pane you can compare the results, run checks, ask for reviews and merge the candidate you choose.

## Open the comparison pane

Press the **Compare** button in any candidate's pane. The button shows the number of candidates, and pointing at it shows text such as **Compare the 3 started together**.

When you create a comparison with **Run again…**, the comparison pane opens by itself.

## What is in the pane

From top to bottom, the pane contains the following.

| Section | What you can do |
| --- | --- |
| **Candidate summary** | Have an agent summarize how the candidates differ |
| **Ask for a verdict** | Ask another agent which candidate to take |
| **Verification commands** | Run the same tests or build on every candidate |
| **Combine changes** | Make a new candidate from the changes of two candidates |
| List of candidates | See the numbers, check results and diffs, then go on to review or merge |
| **Past comparisons** | See the records of comparisons that ended in a merge |

## Read the numbers

Candidates are numbered, as in **Candidate 1 (work)**, with the profile name in parentheses. The numbers follow the order in which they were created.

| Item | Meaning |
| --- | --- |
| **Time** | Total time the agent was working, which is the sum of the time each turn took |
| **Tokens** | Totals, with ↑ for input and ↓ for output. Input includes cache reads and writes |
| **Cost** | Total cost reported by the agent |
| **Changes** | Lines added, lines removed and number of files changed |

A value that isn't available is shown as "—". For agents that don't report cost, **Cost** is always "—".

**Changes** is counted from the Git diff. It is updated every few seconds, also while a candidate is working.

After you run verification commands, their results also appear in the candidate's row.

## See the diff

Press **Diff** in a candidate's row to open its changes. This covers everything changed since it split from the start branch, including what the agent committed along the way. See [Read the diff](/docs/git/diffs) for how to use the diff screen.

Press **Open** to go to the candidate's session, where you can send more instructions or read how the work went.

## Summarize the diffs

When there are many candidates or the diffs are long, you can have the differences summarized.

1. Open **Candidate summary**.
2. Choose a profile in **Summary profile**. A profile not used by any candidate is preselected where possible.
3. Press **Generate summary**.

The summary is divided into **Common changes**, **Differences**, **Tests and checks** and **Trade-offs**. Each item has buttons that open the candidates' diffs, so you can check what it says against the code.

The summary agent reads the candidates' diffs and the check results recorded so far. Running the checks first gives it more material for **Tests and checks**. The summary doesn't say which candidate is better. If you want an opinion on which one to take, [ask for a verdict](/docs/compare/review).

> [!WARNING]
> Generating a summary also uses tokens and costs money on the summary profile.

### Evidence the summary could not use

Only part of a long diff is used. When something couldn't be used, the reason appears under **Missing or partial evidence**.

| Message | Meaning |
| --- | --- |
| **Only part of the diff was available for the summary.** | The diff was long, or a file couldn't be read as text |
| **The diff is unavailable.** | The candidate's diff couldn't be read |
| **This candidate stopped with an error.** | Its work may have ended partway |
| **No recorded check results.** | The verification commands haven't been run yet |

Diffs are used up to 120,000 bytes in total across all candidates, divided equally by the number of candidates.

## If something goes wrong

- **You can't start a summary**: While **Available once all runs and checks are finished** is shown, a candidate is still working or a check is still running. Wait for it to finish, or stop it.
- **No summary arrives**: If you see **No summary was returned. Generate it again to retry.**, press **Generate again**. You can also choose another summary profile.
- **No candidates are shown**: You see **No sessions to compare (moved to the trash or deleted)**. You can restore sessions in the trash from **Trash** at the left edge of the screen.

## Related pages

- [Verification commands](/docs/compare/verify)
- [Verdicts and reviews](/docs/compare/review)
- [Merge or open a PR](/docs/compare/merge)
- [Read the diff](/docs/git/diffs)
