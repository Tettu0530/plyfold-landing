---
title: Side chat
description: Ask questions beside a working session. How to open a side chat, what it can do, and how to bring an answer back to the main chat.
---

A side chat is a copy of the current conversation that opens beside it. It carries over what has been said so far, so you can ask a question without explaining everything again.

What you say here does not go into the original conversation. You can open a side chat while the agent is working.

## Open it and ask

1. Select a session's pane.
2. Press <kbd>⌘</kbd><kbd>J</kbd> (<kbd>Ctrl</kbd><kbd>J</kbd> on Windows and Linux).
3. Type in the field that says **Ask about the main chat**, and send.

To ask about a certain reply, press **Ask in side chat** on it. The reply is attached as a quote. If you don't need the quote, press **Remove quote**.

A side chat uses the same model and effort as the original session, so you can't change them there. You can't attach files either.

## What it can do

A side chat can read files, and run commands after asking you. It does not change files in the working folder.

You can choose when it asks.

- **Default**: asks every time, also for reads.
- **Auto**: does not ask about reading files or working with artifacts. Asks about commands.

## Use an answer in the main chat

Press **Add to the main chat input** on a reply to put it in the message box of the original session. It is not sent yet, so you can add to it first.

## Catch up with the main chat

A side chat has the conversation up to the moment you opened it. The top shows when that was, such as "Forked 5 min ago". What happens in the original session after that is not included.

To ask again with the current state, press **Clear history**. The side chat's conversation is removed, and it is forked again from the latest state of the original session.

> [!WARNING]
> You can't get back what is removed with **Clear history** or **Close**. First add the answers you want to keep to the main chat's message box, or copy them.

## If it can't be opened

- **There is no conversation yet**: send the first message, then open it.
- **The agent does not support it**: side chat is not available with agents that can't copy a conversation. Antigravity does not support it.

To try another approach that makes changes, use [Rewind and fork](/docs/sessions/rewind-and-fork).

## Related pages

- [Read a conversation](/docs/sessions/conversation)
- [Permissions](/docs/sessions/permissions)
- [Ask other agents](/docs/sessions/ask-agents)
