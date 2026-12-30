---
title: Verdicts and reviews
description: Ask another agent which candidate to take, or have candidates reviewed one by one and request fixes.
---

From the comparison pane, you can ask an agent that didn't work on the candidates for its opinion. **Ask for a verdict** has it compare all the candidates and choose one. **Candidate review** has it look for problems in one candidate.

> [!WARNING]
> Each verdict and review uses tokens and costs money on the profile that does it.

## Ask for a verdict

1. Wait until every candidate has finished.
2. Choose a profile in **Verdict by**. A profile not used by any candidate is preselected where possible.
3. Press **Ask for a verdict**.

The agent giving the verdict reads the first prompt and each candidate's diff, time, tokens and cost. If you have written **Review rules** on the **Repositories** screen, it reads those too. It is not given the results of the verification commands.

The verdict opens as a new session. When it ends, the comparison pane shows a line such as **Verdict: take work**. The chosen candidate is marked **Verdict: take this**.

Press **Open the verdict** to read why it was chosen. A verdict never merges anything by itself, so check the reason and the diff before you go on to [merge](/docs/compare/merge).

### Before you rely on the mark

The verdict is read from the candidate number at the end of the answer. The mark goes to the chosen candidate even when several use the same profile.

- If **The verdict does not name a run to take. Open it to read the answer** appears, read the answer with **Open the verdict**.

## Review a candidate

1. Open **Candidate review** in the candidate's row.
2. Choose a profile in **Reviewer**.
3. Press **Start review**.

When it ends, the findings are listed from the most serious down. Each finding gives the file and line, what the problem is and how to fix it. Press the file name link to open that place.

You can review the same candidate as many times as you like. A different reviewer can give you findings from another point of view. **Diff at the time of review** shows the diff that was given to the reviewer. If the diff is larger than 120,000 bytes, only part of it is given.

For a candidate with no changes, **There is no diff to review.** appears.

## Request a revision

When there are findings, press **Request revision**. The findings are sent to that candidate's session, and the agent that worked on the candidate fixes the ones it judges to be valid.

| Status | Meaning |
| --- | --- |
| **Revising** | The candidate's agent is making the fixes |
| **Revision finished** | The turn has ended. Check it with **Revised diff** |
| **Revision failed or was interrupted** | It stopped partway. You can request it again |

Not every finding is necessarily fixed. You can read which findings the agent passed over, and why, in the candidate's session.

To have only some of the findings fixed, open the candidate's session with **Open** and send what you want fixed yourself.

## Check after a revision

When a candidate changes, its earlier checks and reviews go out of date. The review shows **Review again to inspect the current changes.**

1. Read **Revised diff**.
2. Run the [verification commands](/docs/compare/verify) again.
3. If a lot has changed, review it again.

## If something goes wrong

- **You can't press Ask for a verdict**: While **Can be asked once every run has finished** is shown, a candidate is still working.
- **Request revision doesn't appear**: It isn't shown when the candidate has changed since the review or when there were no findings. If the candidate has changed, review it again.
- **The review failed**: You see **The review was interrupted or returned no findings to display.** Start it again or choose another reviewer.

## Related pages

- [Verification commands](/docs/compare/verify)
- [Combine changes](/docs/compare/combine)
- [Merge or open a PR](/docs/compare/merge)
- [Get a second opinion](/docs/recipes/second-opinion)
