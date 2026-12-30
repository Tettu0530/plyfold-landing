---
title: The Files pane
description: How to find and read the files in a session's working folder, and how to select lines and ask the agent to explain or fix them.
---

## Open a file

Choose **Files** in a session's side panel to see the tree of its working folder. In a worktree session, these are the files in the worktree.

When you know the name of a file, **Quick open** is the shortest way: <kbd>⌘</kbd><kbd>P</kbd> (<kbd>Ctrl</kbd><kbd>P</kbd> on Windows and Linux).

1. Type part of the name.
2. Select a file with <kbd>↑</kbd> <kbd>↓</kbd>.
3. Press <kbd>Enter</kbd> to open it, or <kbd>Esc</kbd> to close the list.

Links on file names in the conversation open files too. For images, PDFs and other formats, see [File formats you can open](/docs/tools/viewers).

## Read the tree

Folders come first, then files, each sorted by name. Anything ignored by `.gitignore` is shown in a fainter color, and the `.git` folder is not shown. A folder lists up to 5,000 entries.

Changed files carry one of these marks. Folders that contain changes have a dot.

| Mark | Meaning |
| --- | --- |
| M | Modified |
| A | Added |
| U | Untracked (a newly created file) |
| D | Deleted |
| R | Renamed |
| C | Conflict |

Turn on **Changes only** to show only the files that changed.

Right-click a file for **Open in editor**, **Copy path**, **Copy relative path** and more. Drag a file to the message box to attach it to your message.

## Search by name or contents

When you type in the field above the tree, you can switch what is searched between **Name** and **Contents**.

**Contents** lists the matching lines by file. Click a line to open the file at that place. You can also turn on **Match case** and **Regular expression**.

These files are left out when you search contents:

- Files ignored by `.gitignore`
- Files over 4 MB

When there are many matches, you see part of the results and "Showing the first … matches". Add words to narrow the search.

To search within the open file, press <kbd>⌘</kbd><kbd>F</kbd> (<kbd>Ctrl</kbd><kbd>F</kbd> on Windows and Linux). <kbd>Enter</kbd> goes to the next match and <kbd>Shift</kbd><kbd>Enter</kbd> to the previous one.

## See a changed file

A changed file opens on **Change** first, which shows what changed since the last commit. Switch to **Contents** to read the whole file as it is now.

To read the changes of several files in a row, or to comment on changed lines, use the [diff pane](/docs/git/diffs).

## Select lines and ask

Select the lines you want to know about, and ask the agent to explain or fix them.

1. Click a line number. For a range, drag, or hold <kbd>Shift</kbd> and click another line number.
2. Choose one of the actions that appear.

| Action | What it asks for |
| --- | --- |
| **Explain** | An explanation of what the lines do |
| **Review** | Problems and possible improvements |
| **Ask to fix** | A fix for that place |
| **Quote in message** | Puts the selected lines in the message box. You write the request yourself |

The first three are not sent right away. They collect, shown as **2 requests** for example, and you can add requests about other places and files. Use the **Add a note (optional)** field to give details for each one.

3. Press the button that shows the count, such as **Send 2**. The collected requests arrive as one message.

**Explain** and **Review** tell the agent not to change any files. Requests sent while a turn is running are handled like any other message. See [Task queue](/docs/sessions/queue) for details.

## Edit and save

Markdown is the only format you can edit in the app. Changes are saved automatically. See [Markdown editor](/docs/tools/markdown) for how to use it.

For other files, press **Open in editor** and edit them in your usual editor. Choose which editor opens in Settings → **General** → **Open in editor**. On auto, Plyfold looks for Zed, Cursor and VS Code in that order, and uses the file manager if it finds none of them.

## Large files

Text is shown up to the first 1 MB and 5,000 lines. The screen tells you when there is more. Use **Open in editor** to see the whole file.

## Related pages

- [File formats you can open](/docs/tools/viewers)
- [Markdown editor](/docs/tools/markdown)
- [Read the diff](/docs/git/diffs)
- [The message box](/docs/sessions/composer)
