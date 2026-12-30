---
title: Review an agent's diff
description: Check an agent's changes line by line, send your comments back together and see whether they were fixed.
---

If you raise each point in the conversation one at a time, every one adds a turn. Collect your comments and send them together, and the agent can fix them in one go.

## 1. Look at the whole change

Open the Git pane with <kbd>⌘</kbd><kbd>⇧</kbd><kbd>D</kbd> (<kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>D</kbd>) and switch to **All changes on this branch**. Look at just the list of files first and check the following.

- Whether files you didn't ask about have changed
- Whether lockfiles or settings have changed for no reason
- Whether tests have been removed or their expected values rewritten

If many of the changes are only whitespace, use **Ignore whitespace**.

## 2. Comment on lines

1. Select the line number of a line you want fixed. Select another line number on the same side to set a range of lines.
2. Write what you want changed and press **Add comment**.
3. Repeat for other lines.

A comment doesn't have to say how to fix the problem. Saying what goes wrong is enough to get the point across.

```text
If the exception is swallowed here, the screen shows success even when saving fails.
```

If you don't understand a part, select its lines in the file view and ask for **Explain**. [The Files pane](/docs/tools/files)

## 3. Send them together

Check the comments you want to send and press the **Send comments** button. You can send them when the agent's turn has ended.

If the diff changes while you are writing, comments on the earlier line numbers are marked **Earlier diff**. Check that they still apply before you send them.

## 4. See whether it was fixed

When the next turn ends, use **Changes in this turn** to read only what was fixed this time.

If you keep writing the same kind of comment, put it in **Review rules** on the **Repositories** screen, which you open from the icon at the left edge. It is then added automatically each time you ask for a review.

## 5. Commit

When everything is fixed, choose the files in the Git pane and commit them. You can also draft the commit message with **Generate**.

## Related pages

- [Read the diff](/docs/git/diffs)
- [The Git pane](/docs/git/pane)
- [Get a second opinion](/docs/recipes/second-opinion)
