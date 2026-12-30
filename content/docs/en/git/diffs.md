---
title: Read the diff
description: How to read a session's changes as a diff, comment on lines and send the comments to the agent together, and see what each turn changed.
---

## Open the diff

Press **Diff** in the session's header. The button shows the number of added and removed lines. The shortcut is <kbd>⌘</kbd><kbd>⇧</kbd><kbd>D</kbd> on macOS, and <kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>D</kbd> on Windows and Linux.

You can also click a changed file in [the Git pane](/docs/git/pane) to open its diff.

The changed files are listed on the left, and the diff of the selected file is on the right. It updates every 5 seconds, also while the agent is working.

## Choose the range

| Range | What it shows |
| --- | --- |
| **Uncommitted** | Changes not committed yet, including staged changes and new files |
| **All changes on this branch** | Changes committed since the branch split from the one it is compared with |

**All changes on this branch** does not include uncommitted changes. **Compare with** is first set to the session's start branch. You can choose another branch.

If the agent committed along the way, **Uncommitted** is empty. When you see **No changes**, check the other range too.

A diff opened from a candidate in a [comparison](/docs/compare/results) shows every change since the start, uncommitted ones included.

## Change the view

- **Unified**: Shows removed and added lines one above the other.
- **Split**: Shows the old version on the left and the new one on the right.
- **Ignore whitespace**: Hides changes that are only whitespace. Not available while you are writing comments.

In a narrow pane, only **Unified** is available, and you switch between the file list and the diff. Press **Files** to go back to the list.

For images and other binary files, you only see that they changed. Open their contents in [the Files pane](/docs/tools/files).

## Find changes

| Action | Key |
| --- | --- |
| Next change | <kbd>N</kbd> |
| Previous change | <kbd>P</kbd> |
| Next search match | <kbd>Enter</kbd> |
| Previous search match | <kbd>Shift</kbd><kbd>Enter</kbd> |
| Clear the search | <kbd>Esc</kbd> |

At the end or the start of a file, <kbd>N</kbd> and <kbd>P</kbd> move on to the neighboring file. The search field looks in both file names and changed lines. It ignores case.

## Comment on lines

Write what you want fixed line by line, and send it all to the agent at once.

1. Press **Diff comments**.
2. Click a line number. To select a range, click another line number on the same side.
3. Write in the **Describe what to change** field. Each comment can have up to 4,000 characters.
4. Press **Add comment**. Repeat steps 2 to 4 for other lines.
5. In the list, make sure the comments you want to send are checked.
6. Press the button with the number of comments, such as **Send 2 comments**.

The selected comments go to this session as one prompt, each with the file name, the line numbers and an excerpt of the lines. Once sent, they are marked **Sent**.

You cannot send while a turn is running. Collect your comments and send them when the turn ends. Comments are saved on this computer, so they stay when you close the pane.

## When the diff changes

If a file changes after you wrote comments, you see **The diff changed. Check the comments' line numbers and select the ones to send.** Comments on the earlier contents are marked **Earlier diff** and are no longer selected for sending.

If something still needs fixing, check the comment's box again to send it. The agent gets the earlier line numbers and the excerpt, along with an instruction to find the place in the current code.

## The diff of each turn

Point at the area below an agent's reply to see how many files and lines changed in that turn. Click it to open **Changes in this turn**.

- Changes committed during the turn are included.
- The contents stay the same even if a later turn changes the same file.
- Files ignored by `.gitignore` are not included.
- You cannot comment here. To ask for a fix, open **Uncommitted** or **All changes on this branch**.

Turns that changed no files show no numbers.

## Related pages

- [The Git pane](/docs/git/pane)
- [The Files pane](/docs/tools/files)
- [Review an agent's diff](/docs/recipes/review-a-diff)
- [Verdicts and reviews](/docs/compare/review)
