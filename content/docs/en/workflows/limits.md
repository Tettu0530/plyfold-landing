---
title: Limits and safety
description: The limits of workflows and Ultra Workflows, what each sandbox level allows, and how to read the record of what happened.
---

The limits on this page apply to both workflows and Ultra Workflows. Where one applies to only one of them, the text says which.

## Limits on sessions and time

| Item | Default | Range |
| --- | --- | --- |
| Sessions running at once | 4 | Up to 8 |
| Sessions in all | 50 | Up to 50 |
| Tokens | No limit | 1 or more |
| Overall time | 4 hours | Fixed |
| Time for one call (`timeout_minutes`) | No limit | Up to 240 minutes |
| Retries after a failure (`retries`) | 0 | Up to 3 |
| Allowed profiles you can name | All allowed | Up to 20 |
| Tasks in an Ultra Workflow's plan | 100 | Fixed |
| Times an Ultra Workflow can be continued | 50 | Fixed |
| Workflows waiting to be allowed | 1 per session | Fixed |

The overall time includes the time spent waiting for answers to questions. The orchestrator does not count toward the number of sessions of an Ultra Workflow.

When you [continue an Ultra Workflow](/docs/workflows/ultra#continue-after-it-ends), the number of sessions, the tokens and the overall time count anew from there.

## How the token limit is counted

Tokens are added up each time a session's turn ends. When the total reaches the limit, the running sessions stop, and the workflow ends as **Failed**.

> [!WARNING]
> A turn that is still running does not count until it ends. With many sessions running at once, the total can be over the limit by the time the workflow stops. Leave some margin when you set the limit.

In an Ultra Workflow, the tokens the orchestrator uses count too.

## Sandbox

The sessions do not wait for your permission when they use tools. Plyfold allows or declines each request according to the sandbox chosen at the start.

| Operation | **Read-only** | **Workspace write** | **Full access** | **Unrestricted** |
| --- | --- | --- | --- | --- |
| Read and search inside the worktree and the repository | Yes | Yes | Yes | Yes |
| Read and search outside them | No | No | Yes | Yes |
| Fetch from the web | Yes | Yes | Yes | Yes |
| Edit inside its own worktree | No | Yes | Yes | Yes |
| Edit the worktree's `.git` | No | No | Yes | Yes |
| Run commands | No | No | Yes | Yes |
| Edit outside the worktree with the edit tools | No | No | No | Yes |

The default is **Full access**. Only a person can choose **Unrestricted**, and an agent that asks for it is refused. When you choose it, the warning **Use unrestricted access?** appears. Read it, then press **Use unrestricted**.

A session is told when an operation is declined, so it looks for another way or reports that it could not do it. Sessions that work in the original session's folder (`"shared"`) or in an empty folder (`"none"`) can neither edit nor run commands, whichever sandbox you choose.

While the workflow runs, you cannot change the mode of its sessions.

A session that may not run commands can send messages only to:

- The session that asked for it
- Sessions started for the same session that may not run commands either
- A session that sent it a message first
- A session you name with `@`

> [!WARNING]
> **Full access** does not restrict what a command does. Commands can change files outside the worktree too. For work that handles content you do not trust, or that only investigates, choose a sandbox that allows less.

> [!WARNING]
> With **Unrestricted**, personal files and other repositories can be changed or deleted without asking you. Changes outside a worktree do not appear in the diff, and Rewind cannot undo them.

## Limits on commands

These apply to `plyfold.run` and to an Ultra Workflow's **Commands its checks may run**.

| Item | Limit |
| --- | --- |
| Commands you can list | 10 |
| Length of one | 500 bytes, one line |
| Time for one run | 10 minutes |
| Output kept | The last 32 KB |

The commands an agent lists are shown on the approval card. A command that is not listed does not run.

Plyfold runs the listed commands itself, so they run even when the sandbox is **Read-only**. Check the list of commands too before you allow the workflow.

## Limits on scripts

| Item | Limit |
| --- | --- |
| Size of the script | 100,000 bytes |
| Size of `inputs` | 100,000 bytes |
| Memory | 64 MB |
| Computing without waiting | 5 seconds |
| `phase` and `log` | 2,000 characters per call, 10,000 calls together |
| `schema` | 20,000 bytes, 16 levels deep, at most 2 re-asks |

A script cannot use files, the network or timers. It can only start sessions and do what is listed in the [Script API](/docs/workflows/script).

## Size of prompts and results

| Item | Limit |
| --- | --- |
| One prompt | Sent as it is up to 60,000 bytes. Passed as a file up to 4 MiB |
| An Ultra Workflow's goal, and a request to continue it | 20,000 bytes each |
| Attachments of an Ultra Workflow | 20 at once, 32 MB each |
| Shared values | 100, 256 KB in all. Keys up to 100 characters |
| A question | 2,000 bytes, 10 options |
| The answer to a question | 4,000 bytes |
| Result kept | 1 MB |

A session whose long prompt is passed as a file gets the location of the file and the first 2,000 characters. The file does not appear in Git diffs.

When a result is long, the agent that asked gets the first 20 KB. It can go on to read the rest. The window shows up to 64 KB.

## Check the record

**Record** in the side panel lists, with times, the sessions that started, the operations that were declined, the commands that ran, questions and answers, retries and more. For an Ultra Workflow, **Record** is in the **Overview** of its tab. Each workflow keeps up to 1,000 lines. Beyond that, the oldest are removed.

When something unexpected happens, look for these:

- Many **Declined a tool** entries: the sandbox does not allow enough for the work.
- **Budget reached**: the workflow stopped at the token limit.
- Many **Retried** entries: the agent may be running into errors or a usage limit.

## What you decide

- A workflow or Ultra Workflow that an agent asks for does not start until you press **Allow**. This request is not skipped even when the agent's permissions are set to automatic.
- An Ultra Workflow you start yourself runs at once, with the limits you set.
- You can **Stop** it at any time after it starts.
- When it ends, nothing is merged into the original branch automatically.
- The sessions it starts cannot start another workflow.

### What you can do from a phone

You can follow the progress from a phone with any access level. If the phone's access is **Read and write** or **Full access**, you can also allow, deny, answer questions and stop.

- You cannot raise the sandbox to **Unrestricted** from a phone.
- A request that is too long to show in full can only be denied on a phone. To allow it, read all of it on the computer.

[Remote and security](/docs/remote/security) explains how devices are protected.

## Related pages

- [Run a workflow](/docs/workflows/run)
- [Script API](/docs/workflows/script)
- [Permissions](/docs/sessions/permissions)
- [Security and privacy](/docs/reference/security)
