---
title: Permissions
description: How you allow what an agent does, with the modes, the choices on a permission request, rules for each repository and answering questions.
---

Before an agent edits a file or runs a command, a permission request may appear below the conversation. The agent waits to do that operation until you answer.

What you are asked about depends mainly on the mode. Switch modes below the message box or with <kbd>⇧</kbd><kbd>Tab</kbd>.

## Permission requests

| Button | What it does |
| --- | --- |
| Allow | Allows this operation. You can also press <kbd>Enter</kbd> |
| Deny | Refuses this operation. With Codex, it may read "Deny and end turn" |
| Stop | Stops the whole turn. For a request from a subagent, only that subagent is stopped when it can be stopped by itself |

If you check **Always allow this** and press **Allow**, you are no longer asked about the same kind of operation. The checkbox appears only when the agent offers it. What counts as the same operation, and how long the permission is remembered, depends on the agent.

The card shows what the operation does, such as the command to run or the file to write. A request from a subagent is marked "From subagent:" with its name.

When there are several requests, they appear one at a time. To see those of other sessions together, use [Needs you](/docs/sessions/needs-you).

## Modes

The modes you can choose depend on the agent.

| Agent | Modes |
| --- | --- |
| Claude Code | Default, Accept edits, Plan, Auto, Bypass permissions |
| Codex | Read only, Workspace write, Auto, Full access |
| OpenCode | Build, Plan |
| Antigravity | Accept edits, Bypass permissions and others |

The list may change with the version of the agent.

> [!WARNING]
> In **Bypass permissions** and **Full access**, which are shown in red, the agent runs commands and deletes files without asking.

If you switch Claude Code to **Accept edits** or **Bypass permissions**, or Codex to **Full access**, while requests are waiting, the operations that need no permission in the new mode are allowed right away. The conversation shows how many were allowed.

Set the mode for new sessions in Settings → **Sessions** → **Permission mode for new sessions**.

## Always allow for a repository

You can always allow certain kinds of operations, whichever agent you use.

1. Open **Repositories** from the icons at the left edge of the window and choose a repository.
2. Under **Always allow**, choose the kinds of operations to allow.

The choices are **Reading and searching**, **Editing files**, **Running commands** and **Fetching from the web**.

This setting applies to coding sessions. Reading and editing are covered only inside the repository or the session's worktree. You are still asked about files outside them. You are also always asked about edits inside `.git`, because Git hooks and settings can run programs.

> [!WARNING]
> If you choose **Running commands**, every command in that repository runs without asking.

## Answer questions

An agent may ask a question with choices or fields to fill in. Choose or type your answers and press **Send answers**. If you don't want to answer, press **Skip**.

If you see "Complete the required fields and check the answer formats", look for empty fields and check the format of numbers.

Messages you write while a request or question is open are sent after you answer it.

## Conversations and side chats

Conversations without a repository and side chats have two modes of their own.

| Where | Default | Auto |
| --- | --- | --- |
| Conversation | Asks about every operation | Does not ask about web searches, operations in the conversation's folder or artifacts. Asks about commands and operations outside the folder |
| Side chat | Asks every time, also for reads and commands | Does not ask about reads or artifacts. Asks about commands |

In a side chat, changes to the working folder are refused in both modes.

## Sessions that don't ask

An agent that reviews each turn is read-only. If it asks for permission to do something, it is refused automatically.

Sessions delegated by another session and sessions of a workflow show no permission requests. Plyfold allows or refuses each operation automatically, within the access set at the start. Anything beyond it is refused.

| Access | What it allows |
| --- | --- |
| Read-only | Reads inside the worktree and the repository |
| Workspace write | Also edits files inside the worktree. Can't run commands |
| Full access | Also runs commands, and can read outside the worktree and the repository |
| Unrestricted | Also edits files outside the worktree |

The default is **Workspace write** for delegated sessions and **Full access** for workflows. Only you can choose **Unrestricted**. An agent can't ask for it. See [Limits and safety](/docs/workflows/limits).

When an agent asks to delegate with **Full access**, a permission request appears in the session that asked before the work starts. Your answer covers that one request. If you refuse or don't answer in time, the delegated session does not start. It starts without asking in either of these cases.

- In the session that asked, you chose a mode that runs commands without asking. After you reopen the session, you may be asked again
- **Running commands** is selected under **Always allow** for the repository

## Related pages

- [Needs you and notifications](/docs/sessions/needs-you)
- [The message box](/docs/sessions/composer)
- [Security and privacy](/docs/reference/security)
- [Limits and safety](/docs/workflows/limits)
