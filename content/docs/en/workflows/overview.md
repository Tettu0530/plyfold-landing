---
title: Ways to hand off work
description: How the three ways to hand work to other sessions differ (one task, a workflow, an Ultra Workflow), and how to choose between them.
---

The agent in a coding session can hand parts of its work to other sessions. There are three ways to do it. Choose by how many pieces of work there are, and whether you can decide the steps in advance.

## The three ways compared

| | One task | Workflow | Ultra Workflow |
| --- | --- | --- | --- |
| Good for | One or two pieces of work you can split off | Many pieces of work of the same shape | A clear goal whose steps depend on what is found |
| What decides how it proceeds | The agent you asked | A script written in advance | An agent acting as the orchestrator |
| Decisions along the way | The agent in the original session | Branches in the script, and questions to you | The orchestrator, and questions to you |
| Permission request before it starts | Only when the task may also run commands | Yes | Only when an agent asks for it |
| Number of sessions | One per request | Up to 50 | Up to 50, not counting the orchestrator |
| Result | The answer arrives in the original session | The result the script put together arrives | A summary and a branch with the combined work arrive |

In all three, the work runs in ordinary sessions. They are not listed in the sidebar. The original session's row shows how many there are, and you can open them from its side panel to read their conversations and diffs. An Ultra Workflow has a row in the sidebar and a tab of its own.

## Hand off one task

Ask the agent, for example "Have Codex review this change". The agent starts a new session with the profile you named and receives the answer when it is done.

Use it when:

- You want another agent's opinion.
- You want a separate investigation to go on while the current work continues.
- You want part of the work to run on another account or model.

By default, the session can do no more than edit files in its own worktree. To let it run commands too, such as tests or builds, it needs **Full access**, and a permission request appears before it starts. The request does not appear when you chose a mode that runs commands without asking in the original session, or when the repository's settings allow commands.

[Ask other agents](/docs/sessions/ask-agents) explains how to ask.

## Workflow

Use a workflow when you can explain in advance how to divide the work. The agent writes a short script, and Plyfold starts sessions as the script says.

- Add tests to each of 30 files.
- Check every module, and fix only the ones with problems.
- Go through implementation, tests and review in a fixed order.

The agent writes the script, so you do not need to learn how. You can check what it does before it starts. See [Run a workflow](/docs/workflows/run).

## Ultra Workflow

Use an Ultra Workflow when you want to give only a large goal and hand over the planning too. The orchestrator looks through the repository and makes a plan, then hands tasks to other sessions and checks their results. It changes the plan as it learns more. After it ends, you can ask it for further work.

- Move everything that uses an old API to the new one, and get the tests to pass.
- Investigate a bug with an unknown cause, and carry on until it is fixed.

The orchestrator also uses tokens for planning and checking. When you know the steps, the usage of a workflow is easier to estimate. See [Ultra Workflow](/docs/workflows/ultra).

## How this differs from Parallel compare

[Parallel compare](/docs/compare/start) sends the same prompt to several profiles so that you can choose one result. A workflow divides different pieces of work and collects the results.

| What you want | Use |
| --- | --- |
| See which agent fixes the same bug best | Parallel compare |
| Divide 10 bugs between sessions and fix them all | Workflow |

## What applies to all of them

- The sessions cannot see the original conversation. Include the background they need in the work you hand over.
- A session that works in its own worktree starts from the commit the original session has checked out. Changes committed there are included, uncommitted ones are not, and nothing is fetched from the remote.
- Its work is merged into the same branch as the original session's.
- When the original session has made new commits, the [repository setup](/docs/git/repository-setup) runs only for a session that may run commands. If the commit is already in the default start branch, the setup runs as usual.
- The sessions do not ask you for tool permissions. They work within the sandbox chosen at the start, and anything outside it is declined.
- A session that was handed work cannot hand it on to another session.

> [!WARNING]
> Every session you hand work to uses tokens and costs money. For workflows and Ultra Workflows, you can limit the number of sessions and tokens before they start.

## Related pages

- [Ask other agents](/docs/sessions/ask-agents)
- [Run a workflow](/docs/workflows/run)
- [Ultra Workflow](/docs/workflows/ultra)
- [Limits and safety](/docs/workflows/limits)
