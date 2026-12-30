---
title: Ultra Workflow
description: How to hand over a goal, planning included. Start an Ultra Workflow, set its limits, read its tab, bring in the result and carry it on.
---

In an Ultra Workflow, you give a goal to an agent that acts as the orchestrator. The orchestrator divides the work into tasks and hands each one to a separate session. It checks the results and finally brings them together in one branch.

For work whose steps you can write down in advance, use a [workflow](/docs/workflows/run).

## Start one

There are three ways to start. One you start yourself runs at once, with the limits you set. One you ask an agent for does not run until you allow it.

When you start one on the new session screen, the work starts from the [start branch](/docs/git/worktrees#start-branch) you choose there. When you start one in a conversation or ask an agent for it, the work starts from the commit that session has checked out. Uncommitted changes are not included, so commit the changes it should use first.

### From a new session

1. On the new session screen, choose the folder of a Git repository under **Repository**.
2. Choose **Ultra Workflow** from the tabs at the top. You cannot choose it for a folder that is not a Git repository.
3. Write the goal in the message box.
4. In the **Orchestrator** row, choose the profile that does the planning.
5. In the **Tasks** and **Checks** rows, [set the limits](#set-the-limits).
6. Press the **Start** button in the message box.

Choosing `/ultra-workflow` in the message box of this screen also switches to the **Ultra Workflow** tab.

### From an ongoing session

1. Type `/ultra-workflow` in the message box of a coding session. You can write the goal right after it.
2. In the form that opens, set **Goal**, **Orchestrator**, **Tasks** and **Checks**.
3. Press **Start**. You can also press <kbd>⌘</kbd><kbd>Enter</kbd> on macOS, or <kbd>Ctrl</kbd><kbd>Enter</kbd> on Windows and Linux.

### Ask an agent

Tell the agent, for example "Do this with an Ultra Workflow". The agent writes the goal and the limits, so check them on the [approval card](#allow-an-agents-request).

## Write the goal

The orchestrator cannot see the original conversation. Write the goal so that it can be understood on its own.

- When the work counts as done
- What may be changed, and what must not be
- How to check it
- Documents to read first

```text
Replace all date handling in src/legacy with the functions in src/date.ts.
Do not change the names or arguments of public functions.
Done when npm test and npm run typecheck pass and src/legacy/date.js is deleted.
The approach is described in docs/date-migration.md.
```

## Attach files and images

When you start one yourself, you can pass a specification or screenshots along with the goal. Choose **Attach files or images** under +, or drop the files. You can also paste images and name files with `@`.

- You can attach up to 20 at once, 32 MB each. Folders cannot be attached.
- Plyfold copies the files as they are when you start. Later changes to the originals have no effect.
- You can pass files that are not committed.
- The attachments go to the orchestrator. It passes on to the tasks what they need.
- Deleting the session that asked for the workflow also deletes the copies.

You cannot attach files when an agent starts it for you.

## Set the limits

The **Tasks** and **Checks** rows show the current settings. Click a row to change them.

| Row | Setting | What it is | Default |
| --- | --- | --- | --- |
| **Tasks** | **Profiles its tasks may use** | The profiles that may be used for tasks | **All profiles** |
| **Tasks** | **Sandbox** | The most the orchestrator and the tasks may do | **Full access** |
| **Tasks** | **Sessions (up to 50)** | The number of task sessions in all | 50 |
| **Tasks** | **At a time (up to 8)** | How many tasks run at once | 4 |
| **Tasks** | **Token budget** | Tokens all the sessions may use | **No limit** |
| **Checks** | **Commands its checks may run (one per line)** | Commands the orchestrator runs to check the work | **No commands** |

If the orchestrator asks for more than a limit allows, Plyfold stops it or lowers the request to the limit.

> [!WARNING]
> Without a **Token budget**, there is no limit on tokens. What the orchestrator uses is charged too. The first time, set a small budget and a low number of sessions to avoid using too much.

Under **Commands its checks may run**, enter the tests and type checks you mentioned in the goal. The orchestrator can then run them in each task's worktree and judge the task by the result.

### When to choose Unrestricted

**Sandbox** has a level above **Full access**: **Unrestricted**. Choose it only when the work needs something that **Full access** declines, such as editing files outside the worktree. The warning **Use unrestricted access?** appears, and **Use unrestricted** confirms the choice.

> [!WARNING]
> With **Unrestricted**, the agents do everything without asking you, outside their worktrees too. They can change or delete personal files and other repositories. Changes outside a worktree do not appear in the diff, and Rewind cannot undo them.

[Limits and safety](/docs/workflows/limits#sandbox) explains how the four levels differ.

## Allow an agent's request

When an agent asks for an Ultra Workflow, the approval card appears above the message box of the session that asked, and in the Ultra Workflow's own tab. Nothing runs until you press **Allow**, the orchestrator included.

1. Check the goal, the orchestrator, the limits and **Commands it may run**.
2. Change **Sandbox** if needed. An agent cannot ask for **Unrestricted**.
3. Press **Allow**, or **Deny** to refuse.

To change the other limits, press **Deny**, then tell the agent what to change.

## What the orchestrator does

Once started, the orchestrator works in a worktree of its own.

1. It looks through the repository and plans the tasks and their order.
2. It starts sessions for the tasks whose earlier tasks are done.
3. It reads the answer and the changes of each finished task, and checks them with the allowed commands.
4. If something is missing, it sends a follow-up or starts the task again. If all is well, it marks the task as done.
5. It adds or skips tasks as it learns more.
6. In a last task, it brings the changes together in one branch.

When it needs a decision from you, you get a question. You answer it [as in a workflow](/docs/workflows/run#answer-questions), or in the Ultra Workflow's own tab.

## Follow the progress in its tab

The Ultra Workflow's tab opens when you start one yourself and when you allow one. If you close it, get it back from its row in the sidebar or with **Open Ultra Workflow** on the card in the conversation.

The tab shows, from the top:

- **The question**: Shown while a question waits for your answer.
- **Result**: After it ends, the summary, the reason if it failed, and **Branches**.
- **Goal**: Press **Show all** to read a long goal in full.
- **Orchestrator**: The profile in use. Click it to read the conversation.
- **The plan as a map**: The tasks, from the top in the order they can start. A line connects each task to the ones that must finish first, and stays dashed until those are done.

Right after the start, **The orchestrator is planning** appears in place of the map. An icon shows the state of each task. Point at it to see the name of the state.

| State | Meaning |
| --- | --- |
| **Waiting on dependencies** | Tasks that must finish first remain |
| **Ready** | It can start at any time |
| **Queued** | It waits for a free place among the tasks that run at once |
| **Working** | Its session is running |
| **Waiting for review** | The work has ended and waits for the orchestrator to check it |
| **Done** | The orchestrator marked it as done |
| **Skipped** | It was decided not to run it |
| **Failed**, **Stopped** | Its session failed or was stopped |

### The side column

It first shows the **Overview**: the elapsed time, the number of sessions started and the tokens used, next to the limits you set. The list of sessions it started, **Shared values** and **Record** are here too.

Click a task in the map, and the side column changes to the conversation of that task's session. Expand **About this task** to read **Depends on**, **Orchestrator's note** and more. Click **Orchestrator** to see how it came to its decisions. Click the same item again to go back to the **Overview**.

You can close the side column with the button at the top right of the tab.

### Its row in the sidebar

An Ultra Workflow you start from the new session screen is listed in the sidebar in place of its original session. One started from an ongoing session is listed below that session. The row shows its state and how many tasks are done.

Right-click the row for **Rename** and **Stop**. For one started from the new session screen, you can also use:

- **Pin to top**: Keeps it at the top of the list.
- **Open the conversation**: Opens the conversation of the session the Ultra Workflow came from.
- **Move to trash**: If it is running, it is stopped first, then moved.

## When something stops

When a task fails, the orchestrator decides what to do: start it again, try another way, or skip it.

If a turn of the orchestrator itself fails, Plyfold restarts it once. If it fails again, the whole workflow becomes **Failed**.

To stop it yourself, press **Stop** at the top of its tab. The worktrees and branches made so far remain.

Whether it failed or you stopped it, you can [resume from where it stopped](#continue-after-it-ends).

## Bring in the result

When it ends, its tab shows a summary and the names of the branches with the changes. **Workflow result** also arrives in the original session. Nothing is merged into the original branch automatically.

1. Read the summary, and check for skipped tasks and remaining problems.
2. Click a name under **Branches**. [The Git pane](/docs/git/pane) of the session that worked on that branch opens.
3. Read the diff, and run tests if needed.
4. Merge from the Git pane, or open a pull request (PR).

## Continue after it ends

Below an Ultra Workflow that has ended, its tab has a message box for asking for more. The same orchestrator carries on with the plan and what was built so far. You can attach files and images here too.

| How it ended | How to continue |
| --- | --- |
| **Done** | Write a change or what to do next, and press **Continue** |
| **Failed**, **Stopped** | Leave it empty and press **Resume** to go on from where it stopped. If you wrote an instruction, press **Continue** |

- The number of sessions, the token budget and the limit of 4 hours count anew each time you continue.
- The values of the limits, the profiles, the sandbox and the commands for checks stay as they were at the start. To change them, start a new Ultra Workflow.
- The earlier summary stays under **Earlier results** in the **Overview**.
- One that was never allowed cannot be continued.

> [!WARNING]
> The limits count anew each time you continue, so the tokens used in all can go over the **Token budget** you first set.

## Related pages

- [Ways to hand off work](/docs/workflows/overview)
- [Run a workflow](/docs/workflows/run)
- [Limits and safety](/docs/workflows/limits)
- [The Git pane](/docs/git/pane)
