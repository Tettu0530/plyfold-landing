---
title: The message box
description: How to send messages, switch the model and mode, attach files, add follow-ups during a turn, and compact or reset the context.
---

Press <kbd>Enter</kbd> to send and <kbd>Shift</kbd><kbd>Enter</kbd> for a new line. If you often write several lines, change **Send key** in Settings → **Key bindings** to <kbd>⌘</kbd><kbd>Enter</kbd> (<kbd>Ctrl</kbd><kbd>Enter</kbd> on Windows and Linux). <kbd>Enter</kbd> then adds a new line.

If you send a message to a stopped session, the agent starts and continues.

## Model, effort and mode

Choose the model and effort in the same menu below the message box. To use a model that is not in the list, type its ID in the search field and choose **Use** followed by the ID.

The mode sets which operations the agent may do without asking. Press <kbd>⇧</kbd><kbd>Tab</kbd> to switch to the next mode. Modes that skip the questions are shown in red. See [Permissions](/docs/sessions/permissions) for the differences.

## @ and /

Type `@` to see these suggestions. Move with <kbd>↑</kbd> and <kbd>↓</kbd>, and choose with <kbd>Enter</kbd> or <kbd>Tab</kbd>.

- **Files**: attaches a file from the working folder.
- **Profiles**: hands work to another agent.
- **Computers**: hands work to another computer you have linked.
- **Sessions**: sends a message to another open session.

See [Ask other agents](/docs/sessions/ask-agents) for how to use profiles, computers and sessions.

Type `/` to see commands. The list has Plyfold's own commands along with those of the agent and your plugins.

| Command | What it does | Where it works |
| --- | --- | --- |
| `/cd <folder>` | Moves the session to another working folder and keeps the conversation | Sessions that work in the original folder |
| `/clear` | [Resets the context](#reset-the-context) | Sessions other than side chats |
| `/handoff` | Has the agent write a handoff note, then resets | Sessions other than side chats |
| `/ultra-workflow [goal]` | Requests an Ultra Workflow | Coding sessions in a repository |

`/cd` also takes a path relative to the current folder. Without a folder, it moves to your home folder. It does not work in worktree sessions or in conversations without a repository.

## Attach files and images

- Press + and choose **Attach files or images**.
- Press <kbd>⌘</kbd><kbd>U</kbd> (<kbd>Ctrl</kbd><kbd>U</kbd> on Windows and Linux).
- Paste a copied image with <kbd>⌘</kbd><kbd>V</kbd> (<kbd>Ctrl</kbd><kbd>V</kbd>).
- Drop files on the pane.

For an image file over 8 MB, the agent gets a link to the file instead of the image data.

To quote part of the conversation in your message, use **Reply** on a message. See [Read a conversation](/docs/sessions/conversation).

## Shell mode

Type `!` in the empty message box to enter **Shell mode**. The command you write runs in the session's working folder.

The result appears in the conversation, but it does not go to the agent. To show it to the agent, press **Send to the agent**. If a command takes too long, stop it with **Stop the command**.

Press <kbd>Esc</kbd> to leave shell mode. Pressing <kbd>⌫</kbd> while the message box is empty also leaves it.

## Send during a turn

You can write and send more while the agent is working. What you send goes into a queue above the message box.

When it arrives depends on Settings → **Sessions** → **Send while working**.

- **During turn**: the default. For agents that support it, the message joins the running turn at a break in the work. For others, it is sent after the turn ends.
- **After turn**: always waits until the turn ends.

You can do the following with a row in the queue.

- **Edit**: the message is not sent while you edit it.
- **Stop and send now**: stops the running turn and sends the message.
- **Remove from queue**

Slash commands are sent one at a time after the turn ends. When several ordinary messages are waiting, they are combined into one.

> [!WARNING]
> Messages waiting to be sent are lost when you quit the app.

If you see **Delivery unconfirmed**, the message may already have arrived. Check the conversation, and send it again only if needed.

Press <kbd>Esc</kbd> to stop the turn. <kbd>⌘</kbd><kbd>.</kbd> (<kbd>Ctrl</kbd><kbd>.</kbd>) stops it too.

## Context

The ring and % below the message box show how much of the context is used. Click it to see the usage, the total tokens and cost, and the **Reported model**. It is not shown when the agent does not report its usage.

When little is left, press **Compact context**. The agent summarizes the conversation to free up space. It is available with agents that have `/compact`, while no turn is running.

When **Show breakdown** appears, you can also see how much the conversation, the tools and other parts each use.

## Reset the context

When you move to another topic or the conversation gets long, you can clear the agent's memory and stay in the same session. The folder, branch, model and mode do not change. This works with every agent.

| Method | What the agent keeps |
| --- | --- |
| **Compact context** | A summary of the conversation |
| `/handoff` | A handoff note you have checked and edited |
| `/clear` | Nothing |

`/clear` resets as soon as you send it. A divider that says **Context reset** is added to the conversation, but what came before is not deleted. Read it with **Show earlier conversation** next to the divider.

To reset in the middle of a task, use `/handoff`.

1. Send `/handoff` in the message box. You can also click the ring below the message box and choose **Hand off and reset**.
2. The agent writes a **Handoff note**. It is told not to change any files while doing so.
3. Read the note, add what is missing and correct what is wrong.
4. Press **Reset**.
5. Send your next message. The note goes to the agent with it.

Press **Cancel** to continue the current conversation without a reset. The conversation also stays as it is if the note is not ready within 3 minutes.

You can't reset while the agent is working, while it is waiting for your answer, or while work is running in the background. Wait until it finishes or stop it, then try again.

> [!NOTE]
> If you [fork](/docs/sessions/rewind-and-fork) after a reset, only the conversation after the reset is copied.

## Drafts

Unsent text is saved for each session, together with its recipients, quote and attachments. It comes back when you switch tabs or open the app again. Large image attachments may be dropped when you quit the app.

Unsent text for a new session you have not started yet is lost when you quit the app.

## Related pages

- [Permissions](/docs/sessions/permissions)
- [Ask other agents](/docs/sessions/ask-agents)
- [Read a conversation](/docs/sessions/conversation)
- [Keyboard shortcuts](/docs/reference/shortcuts)
