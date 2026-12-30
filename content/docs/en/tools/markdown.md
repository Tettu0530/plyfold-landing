---
title: Markdown editor
description: How to edit Markdown files in the app, use slash commands and move blocks, and what happens when your edits overlap with the agent's changes.
---

## Switch the view

When you open a Markdown file in the [Files pane](/docs/tools/files), you can switch between three views at the top of the pane.

| View | Use it to |
| --- | --- |
| **Preview** | Read the finished page |
| **Edit** | Write in the formatted page |
| **Source** | Write the original text with its symbols and line numbers |

<kbd>⌘</kbd><kbd>⇧</kbd><kbd>M</kbd> (<kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>M</kbd> on Windows and Linux) switches between **Edit** and **Source**. The next Markdown file opens in the view you used last.

You can edit files that are inside the session's working folder.

## Saving

There is no save button. Your changes are saved automatically:

- When you stop typing for 1 second
- When you leave the editing area
- When you switch the view or close the file

Blocks you did not touch keep the way they were written. List markers and line breaks are not rewritten across the file, so the diff shows only what you changed.

YAML front matter at the top of a file is shown separately under **Front matter**. You edit it as YAML.

## Slash commands

In **Edit**, type `/` at the start of a line or after a space to list the blocks you can insert. The full-width `／` works too.

| Item | What it inserts |
| --- | --- |
| **Heading 1** to **Heading 3** | A heading |
| **Bulleted list**, **Numbered list** | A list |
| **To-do list** | A list with checkboxes |
| **Code** | A code block |
| **Table** | A table |
| **Quote** | A quote |
| **Callout** | A box in the `> [!NOTE]` format |
| **Divider** | A divider |
| **Image** | An image. Enter its path or URL |

Keep typing to filter the list. Select with <kbd>↑</kbd> <kbd>↓</kbd> and insert with <kbd>Enter</kbd>. Press <kbd>Esc</kbd> to cancel.

After you insert a **Callout**, you can set its type to NOTE, TIP, IMPORTANT, WARNING or CAUTION.

## Move blocks

Point at a paragraph or a heading, and a handle appears on its left.

- Drag it to move the block where you want it.
- Click it for a menu with **Move up**, **Move down**, **Duplicate** and **Delete**.

On the keyboard, <kbd>⌘</kbd><kbd>⇧</kbd><kbd>↑</kbd> and <kbd>⌘</kbd><kbd>⇧</kbd><kbd>↓</kbd> (<kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>↑</kbd> and <kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>↓</kbd> on Windows and Linux) move the block that has the cursor up and down.

## When the agent changes the same file

While the agent is working on the same file in its turn, "Agent is editing" is shown and you cannot write. You can edit again when the turn ends.

If the file changes while you have unsaved edits, what happens depends on where it changed.

- **In another place**: both changes are merged automatically, and you see "Merged the agent's changes".
- **On the same line or the line next to it**: nothing is merged automatically, and you see "The agent changed this file, and its changes overlap your unsaved edits".

When they overlap, choose one of these.

| Action | Result |
| --- | --- |
| **Show diff** | Shows how the two versions differ. Nothing changes yet |
| **Use disk version** | Keeps the agent's changes. Your unsaved edits are lost |
| **Overwrite with mine** | Keeps your edits. The agent's changes are removed from the file |

If you are unsure which one to keep, check **Show diff** first.

## Large files

Files over 600 KB are edited in **Source**. For files over 1 MB, only the beginning is shown and you cannot edit them. Use **Open in editor** instead.

## Related pages

- [The Files pane](/docs/tools/files)
- [File formats you can open](/docs/tools/viewers)
- [Read the diff](/docs/git/diffs)
- [Keyboard shortcuts](/docs/reference/shortcuts)
