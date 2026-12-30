---
title: Search and commands
description: Find sessions, messages and files. When to use the ⌘K search, the ⌘P file search and the search inside a conversation.
---

There are three searches. Choose by what you are looking for.

| What you are looking for | macOS | Windows / Linux |
| --- | --- | --- |
| Sessions, comparisons, messages, commands | <kbd>⌘</kbd><kbd>K</kbd> | <kbd>Ctrl</kbd><kbd>K</kbd> |
| File names in the working folder | <kbd>⌘</kbd><kbd>P</kbd> | <kbd>Ctrl</kbd><kbd>P</kbd> |
| Text in the current conversation | <kbd>⌘</kbd><kbd>F</kbd> | <kbd>Ctrl</kbd><kbd>F</kbd> |

## Search everything

Open it with <kbd>⌘</kbd><kbd>K</kbd> or with **Search** at the left edge of the window. Move with <kbd>↑</kbd> and <kbd>↓</kbd>, open with <kbd>Enter</kbd>, and close with <kbd>Esc</kbd>.

Before you type anything, it shows recent sessions, comparisons and files. When you type, it searches the following.

- **Recent sessions**: by name, profile, repository and branch.
- **Comparisons**: by the names of the sessions in them, for example.
- **Recent files**: files you recently opened in Plyfold, by path.
- **Messages**: the text of conversations. The search starts once you type 2 or more characters.
- **Commands**: Plyfold's actions, by name.

When you choose a message, its session opens at that place. The search inside the conversation opens with the same words, so you can go on to the matches before and after it.

Sessions in the trash are not shown. Look for them in **Trash** at the left edge.

## Run a command

You can choose these actions from the same search.

- New session, new view
- Stop the current turn
- View Git and changes (when a worktree session is selected)
- Split right, split down, even out panes
- Open Home, settings, profiles, plugins, repositories or Plyfold Remote

Actions on panes apply to the pane that is selected. If an action has a key assigned, its shortcut is shown on the right.

**Switch mode** moves the session to its next mode, the same as pressing <kbd>⇧</kbd><kbd>Tab</kbd> in the message box.

## Open a file by name

1. Select the pane of the session whose files you want to search.
2. Press <kbd>⌘</kbd><kbd>P</kbd> (<kbd>Ctrl</kbd><kbd>P</kbd>).
3. Type part of the name and press <kbd>Enter</kbd> to open the file.

It searches the working folder of that session. For a worktree session, that is the worktree. You can't open this search in a conversation without a repository.

See [The Files pane](/docs/tools/files) for how to search the contents of files.

## Find in a conversation

Press <kbd>⌘</kbd><kbd>F</kbd> (<kbd>Ctrl</kbd><kbd>F</kbd>) to search the open conversation. Move between matches with **Previous match** and **Next match**.

It searches your messages, the agent's replies and the commands that were run. Thoughts and tool output are not searched.

## Related pages

- [Read a conversation](/docs/sessions/conversation)
- [The Files pane](/docs/tools/files)
- [Keyboard shortcuts](/docs/reference/shortcuts)
