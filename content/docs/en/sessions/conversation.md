---
title: Read a conversation
description: What appears in a conversation, including tool rows, diffs, plans and subagents, and what you can do with each message.
---

A conversation shows your messages, the agent's replies and the tools used in between, in the order they happened.

When new output arrives, the view scrolls down by itself. Scroll up to stop it. Press **Jump to latest** below the conversation to go back to the end and follow new output again.

## Messages and replies

Long messages you sent are folded. Press **Show full prompt** to open one.

When a turn ends, this information appears below the reply.

- The time it ended and how long it took
- Output speed (tok/s). This is the average over the whole turn, including waits and tool calls. A value with `~` is an estimate
- Input tokens and output tokens
- Cost, only when the agent reports it

If you stop a turn, it shows **Stopped**. If it was cut off, it shows **Interrupted**.

**Thoughts** holds what the agent thought before answering. It is folded at first, and opens when you click it. To keep it open every time, change **Thinking** in the settings.

## Tool rows

Tools used one after another are grouped into one row.

```text
Edited src/app.ts, Ran 3 commands, Read 2 files   +24 -6
```

Click the row to list each tool. Click a tool to see the command it ran and the result. Only the start of a long result is shown. Open the rest with a button such as **Show 40 more lines**.

The right end of the row shows the state.

| Shown | Meaning |
| --- | --- |
| Running | It is running |
| Pending | It has not started yet |
| Awaiting permission | It is waiting for you to allow or deny it |
| Failed | It ended with an error. For a command, the exit code is shown too |

## Diffs

When a file changes, its diff appears inside the tool row. A very large diff is not shown in the conversation. Open it in the Git pane.

Hover over the information below a reply to see how many files and lines changed. Click it to open only the changes from that turn. For the changes of the whole session, see [Read the diff](/docs/git/diffs).

## Plan

When the agent makes a plan, it appears as a card in the conversation. **Plan** in the side panel shows the current plan and how many items are done.

## Subagents

When the agent splits up its work, subagent cards appear in the conversation. Open a card to read the conversation inside. **Subagents** in the side panel lists the ones that are running. Finished ones are folded below them.

A subagent's conversation is **Read-only**. You can stop it and answer its permission requests.

With Claude Code, subagents run as Plyfold sessions. Each has a worktree of its own and starts from the commit the parent session has checked out, so it does not see changes the parent has not committed. If you turn off **Run subagents as Plyfold sessions** in the settings, Claude Code's own behavior returns from the next session you open.

## Background tasks

Commands that keep running in the background, such as a dev server or a watcher, are listed under **Background tasks** in the side panel. You can see their state and the last 3 lines of output.

If the output has a `localhost` address, **Preview** appears. Press it to open the address in the browser pane.

## Message actions

The buttons appear when you hover over a message.

On your own messages, you can use these actions.

- **Copy**
- **Reply**: quotes the message and lets you write the next one.
- **Rewind to here**: continues in a new session from just before the message.
- **Edit and send**: lets you edit the text and sends it as a new turn.
- **Send again**: sends the same text as a new turn.

**Edit and send** and **Send again** do not remove the earlier exchange. The agent still remembers it when it answers.

On the agent's replies, you can use these actions.

- **Copy**
- **Reply**: quotes the reply and lets you write the next message.
- **Ask in side chat**: quotes the reply and lets you ask about it on the side.
- **Fork from here**: tries what comes after the reply in a new session.

You can rewind and fork once the turn has ended. [Rewind and fork](/docs/sessions/rewind-and-fork) explains the difference.

### Reply with a quote

Press **Reply** to put the quote in the message box. If you select part of a message, the **Reply** that appears quotes only the selected part.

Write your message and send it, and the quote goes to the agent with it. To remove the quote, press its ×. After sending, click the quote to go to where it came from.

- You can quote only one thing at a time. Anything past 1,500 characters is left out.
- When you send a slash command, the quote is not attached and stays for your next message. It is attached to commands from plugins.

## Find in a conversation

Press <kbd>⌘</kbd><kbd>F</kbd> (<kbd>Ctrl</kbd><kbd>F</kbd> on Windows and Linux) and type 2 or more characters. This searches your messages, the replies and the commands that were run. Thoughts and tool output are not searched.

## Related pages

- [The message box](/docs/sessions/composer)
- [Permissions](/docs/sessions/permissions)
- [Rewind and fork](/docs/sessions/rewind-and-fork)
- [Read the diff](/docs/git/diffs)
