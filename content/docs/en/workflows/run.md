---
title: Run a workflow
description: How to ask an agent for a workflow, what to check before you allow it, and how to follow it, answer its questions, stop it and get the result.
---

You start a workflow by asking the agent in a coding session. The agent writes a script, and the workflow runs once you have checked and allowed it.

## Before you start

- Use a coding session that works in a Git repository. You cannot start a workflow from a conversation or a side chat.
- The repository needs at least one commit.
- The sessions start from the commit that the session that asked has checked out. Uncommitted changes are not included, so commit the changes they should use first.

## Ask for a workflow

Write what to divide up and the conditions to keep to.

```text
Use a Plyfold workflow to add tests to each file in src/api.
One session per file, at most 3 at a time.
Use no more than 2 million tokens in all.
At the end, check with npm test and list the ones that failed.
```

If you mention any of these, the approval card reflects them:

- The profiles to use
- The number of sessions, and how many run at a time
- The token limit
- The commands it may run
- Whether it may change files

Plyfold checks the script once before it asks for your permission. The check starts no sessions and uses no tokens. If it finds a mistake, it returns it to the agent, and the agent fixes it.

## The approval card

When the workflow is ready, **Allow the workflow "Add API tests" to run?** appears above the message box. No session starts until you allow it.

| What to check | Meaning |
| --- | --- |
| **4 at a time** | How many sessions run at once |
| **At most 50** | How many sessions it may start in all |
| **Budget 2.0M tokens** | The tokens it may use. Not shown when there is no limit |
| **Allowed profiles** | The profiles the script can choose from |
| **Commands it may run** | The commands the script runs |
| **Sandbox** | What its sessions are allowed to do |
| **Script**, **Inputs** | The script that will run, and the values passed to it |

You can change **Sandbox** on this card. It is safer to lower it to **Read-only** for work that only investigates, or to **Workspace write** for work that only edits files.

An agent cannot ask for **Unrestricted**, the level above **Full access**. If you choose it yourself, the warning **Use unrestricted access?** appears. [Limits and safety](/docs/workflows/limits#sandbox) explains how the four levels differ.

Press **Allow** to run it, or **Deny** to refuse. To change the numbers or the commands, press **Deny**, then tell the agent what to change.

> [!WARNING]
> Once you allow it, every session uses tokens and costs money. If the card shows no **Budget … tokens**, the workflow runs without a token limit.

Every workflow needs your permission. If you are away and see it late, the card is still there, and the workflow starts when you allow it. You can also answer from [Needs you](/docs/sessions/needs-you) or [your phone](/docs/remote/use). To answer from a phone, the phone's access must be **Read and write** or **Full access**.

## Follow the progress

When you allow the workflow, the **Workflows** tab of the side panel opens. If you close it, press **Open in side panel** on the card in the conversation to get it back.

- Sessions are listed by phase, each with its profile, model, number of tool uses and time.
- **Waiting** means that the session waits for a free place among those that run at once.
- Expand a row to see the **Prompt** it was sent and how many files it read and changed.
- Open a session to read its conversation and diff.
- **Shared values**, **Record** and **Log** show what the script and its sessions left there.
- When there is a token limit, the usage is shown as "used / limit tokens".

**Record** also keeps the operations that were declined, as **Declined a tool**. Look here when a session does not get on as expected.

## Answer questions

The script can ask you questions while it runs. When it does, you get a notification, and **Asked by Add API tests** appears above the message box. Choose an option, or write your own answer if there is a field for it.

The script does not go past the question until you answer. The time it waits counts toward the overall limit of 4 hours.

## Stop a workflow

Press **Stop** in the side panel. While a question is shown, you can also use **Stop the workflow**.

The running sessions stop, and no new ones start. The worktrees, branches and changes made so far remain, so you can open the sessions you need and carry on.

## When it fails

There is no button to resume a workflow that stopped or failed. Find the cause, then ask the agent again. An [Ultra Workflow](/docs/workflows/ultra#continue-after-it-ends) can resume from where it stopped.

1. Read the reason for the failure and the **Record** in the side panel.
2. Check the diffs of the sessions that finished, and merge the ones you can use.
3. Ask for the remaining work only, as a new workflow.

Common causes:

- **It reached the token limit**: Raise the limit, or divide the work into smaller parts and ask again.
- **An operation was declined**: The sandbox does not allow enough. Change it on the next approval card.
- **Plyfold was closed**: Workflows that were running or waiting for permission become **Failed**. Keep Plyfold open while a workflow runs.

For work that is likely to stop at a usage limit or an agent error, you can ask in advance: "If one fails, retry up to 2 times". A retry continues in the same session from where it left off.

## Get the result

When the workflow ends, you get a notification, and **Workflow result** arrives in the session that asked for it. If the agent is in the middle of another turn, it arrives after that turn. The agent reads the result and continues.

The changes are in each session's worktree. They do not go into the original branch automatically.

- To check them yourself, open a session, read its diff, then merge it in [the Git pane](/docs/git/pane).
- When there are many sessions, ask at the start for the work to be "combined into one branch". Then you only merge once.

## Related pages

- [Ways to hand off work](/docs/workflows/overview)
- [Script API](/docs/workflows/script)
- [Limits and safety](/docs/workflows/limits)
- [The Git pane](/docs/git/pane)
