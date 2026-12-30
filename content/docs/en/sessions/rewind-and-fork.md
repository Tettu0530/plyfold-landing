---
title: Rewind and fork
description: Start again from the middle of a conversation. See how rewinding and the two kinds of fork differ, and how far files go back.
---

Each of these creates a new session. The original session keeps its conversation and files as they are.

| Action | Where it continues | When to use it |
| --- | --- | --- |
| Rewind to here | Just before your message | You want to rewrite an instruction |
| Fork from here | Just after the agent's reply | You want to try another approach from the same point |
| Fork… | The end of the current conversation | You want a copy of the whole conversation |

## Rewind to here

1. Hover over your message and press **Rewind to here**.
2. Choose **Conversation only** or **Conversation and files**.
3. A new session opens with the message you chose in the message box.
4. Edit the text and send it.

The message is not sent automatically. The new session is named "Rewind of" followed by the original name, and has a link to the original session.

## What goes back and what doesn't

| Choice | Conversation | Files |
| --- | --- | --- |
| Conversation only | Up to just before the message | As they are now |
| Conversation and files | Up to just before the message | As they were before the message was sent |

**Conversation and files** is available only for worktree sessions. The restored files go into a new worktree. The original worktree does not change.

With **Conversation only**, where the new session works depends on the original one.

- For a worktree session, a new worktree gets the files as they are now.
- For a session that works in the original folder, the new one continues in the same folder. It can't start while an agent is running in that folder. Stop that agent first.

> [!WARNING]
> Only files in the working folder go back. Commits you have pushed, PRs you have opened, and changes to outside services such as databases are not undone.

The agent in the new session gets a summary of the exchanges so far. In a very long conversation, the oldest exchanges are left out first. To be sure of important conditions, write them again.

## Fork from here

1. Hover over the agent's reply and press **Fork from here**.
2. Choose a profile. The one in use is marked **Current**.
3. Write the message to send next.
4. Press **Fork**.

The files are as they were when that reply's turn ended. The fork gets a new worktree even if the original session works directly in the original folder.

If you choose 2 to 4 profiles, the button changes to **Start comparison**. A message is then required. With only one profile, you can leave it out. In a conversation without a repository, you can choose only one profile.

With the same profile, the model and effort carry over. With another profile, the fork starts with that profile's defaults.

## Fork a session

Right-click a session in the sidebar and choose **Fork…**. Unlike **Fork from here**, which passes on a summary, this copies the conversation the agent holds.

- **Fork into a new worktree**: starts from the latest commit of the original session. Uncommitted changes are not included.
- **Fork in this workspace**: continues in the same folder. Stop the original session first.

This is not available with agents that can't copy a conversation, such as Antigravity. Use **Fork from here** with those.

## If a button is not available

- **A turn is running**: wait for it to end, or stop it.
- **Conversation and files can't be selected**: the session has no worktree. Choose **Conversation only**.
- **There is no rewind button**: messages you addressed to another session or profile with `@` don't have one. Choose a message before or after it.

## Related pages

- [Read a conversation](/docs/sessions/conversation)
- [A worktree for each session](/docs/git/worktrees)
- [Read the results](/docs/compare/results)
- [Side chat](/docs/sessions/side-chat)
