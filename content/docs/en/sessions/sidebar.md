---
title: The sidebar
description: Read the session list, with what each status and Git mark means, and learn how to pin, sort, rename and delete sessions.
---

The sidebar lists sessions by repository. Conversations without a repository are grouped under **Conversations**.

The sidebar is part of the **Home** screen. From other screens, such as settings or profiles, go back with the **Home** icon at the left edge of the window or with <kbd>Esc</kbd>.

Press <kbd>⌘</kbd><kbd>B</kbd> (<kbd>Ctrl</kbd><kbd>B</kbd> on Windows and Linux) to show or hide it. Drag its right edge to change the width. Double-click the right edge to go back to the default width.

## Read a row

The first line has the agent's logo, the session name, the number of subagents, the Git mark and the status icon. If a turn ends while you are not looking, an unread dot appears. The second line has the profile and the time elapsed.

To show each session on one line, set **Sidebar density** to **Compact** in the settings. The hidden profile and time appear when you hover over the row.

Sessions delegated by another session are not in the list. The row of the session that asked for them shows how many there are.

### Ultra Workflow rows

An [Ultra Workflow](/docs/workflows/ultra) started from the new session screen has a row of its own. One requested from within a session is listed below that session. The row shows its state, such as running or waiting for your answer, and how many tasks are done. Click it to open its own tab.

### Sessions on other computers

When you link another computer, the list is divided under the headings **This computer** and the name of the other one. You can open the other computer's sessions from here too. Press the + next to its heading to start a new session on that computer. See [Link your computers](/docs/remote/computers) for how to link them.

## What each status means

| Status | Meaning | What to do |
| --- | --- | --- |
| Starting | The agent is starting | Wait |
| Reopening | A stopped session is being reopened | Wait |
| Working | A turn is in progress. The conversation shows "Answering" | You can send a follow-up |
| Waiting for subagents | Waiting for subagents to finish their work | Wait |
| Waiting for permission | Waiting for you to permit an operation | Allow or deny it |
| Waiting for answer | The agent is asking a question | Answer it |
| Stalled | No data has arrived during a turn for longer than the time you set | Wait, or stop the turn |
| Error | Stopped with an error | Read the error in the conversation |
| Idle | Ready for the next message | Send a message |
| Stopped | The agent is not running | Send a message to start it |

A suspended session looks the same as **Idle**. It resumes when you send the next message.

To change how long it takes to become **Stalled**, go to Settings → **Sessions** → **Mark as stalled after**. The default is 2 minutes, and you can also choose 1, 5 or 10 minutes.

## Git marks

A session that works in a worktree has one Git mark. When several apply, the one highest in this table is shown.

| Order | What the mark means |
| --- | --- |
| 1 | Stopped on conflicts |
| 2 | The PR is merged |
| 3 | Checks are failing on an open PR |
| 4 | There are uncommitted changes |
| 5 | There are commits not pushed yet |
| 6 | The PR is open or a draft |

PR stands for pull request. Hover over the mark to see everything that applies.

Marks are not updated during a turn. They are updated after a turn ends or when you return to the window, for example.

## Pins and groups

- **Pin**: right-click a row and choose **Pin to top**. You can also drag it to **Pinned** at the top of the list.
- **Unpin**: right-click and choose **Unpin**. Dragging it back to its group also unpins it.
- **Collapse a group**: click its heading. Click again to expand it.
- **Rename a group**: double-click its heading. Leave the name empty to go back to the original one.
- **Reorder groups**: drag a heading.

You can't move a session to the group of another repository. To open the settings of a repository, use the gear on its heading.

## Sort and filter

Press **List options** above the list to open these settings.

- **Session order**: choose **Recent** or **Manual**. With **Manual**, drag rows to reorder them.
- **Hide suspended sessions**: leaves suspended sessions out of the list. Pinned ones and ones open in a view stay.

While they are hidden, the number is shown, such as "3 suspended sessions hidden".

## Right-click menu

While the menu is open, you can also choose an item with the letter shown on its right.

| Item | Key | Description |
| --- | --- | --- |
| Open in new view | <kbd>V</kbd> | [Views and panes](/docs/sessions/views-and-panes) |
| Rename | <kbd>R</kbd> | Edit the name in the row |
| Pin to top | <kbd>P</kbd> | Keep it at the top of the list |
| Stop | <kbd>S</kbd> | Quit the agent |
| Suspend | <kbd>Z</kbd> | [Stop, suspend and resume](/docs/sessions/pause-and-restore) |
| Restart agent | <kbd>E</kbd> | Start the agent again and keep the conversation |
| Fork… | <kbd>F</kbd> | [Rewind and fork](/docs/sessions/rewind-and-fork) |
| Hand over… | <kbd>H</kbd> | [Ask other agents](/docs/sessions/ask-agents) |
| Run again… | <kbd>A</kbd> | Try the same instruction with another profile |
| Rerun setup | None | Run the worktree's setup again |
| Clean up worktrees | <kbd>C</kbd> | [Clean up worktrees](/docs/git/cleanup) |
| Move to trash | <kbd>D</kbd> | Stop the agent and remove the session from the list |

**Rerun setup** and **Clean up worktrees** appear only for worktree sessions.

## Trash

When you choose **Move to trash**, the agent stops and the session leaves the list. The conversation record and the worktree are kept.

Open the trash from the icons at the left edge of the window. A session you restore comes back as **Stopped**. Send a message to continue where it left off.

When you delete a session for good, you can choose what to keep.

- **Delete worktree and branch too**: deletes the record, the worktree and the branch.
- **Delete session only (keep worktree)**: keeps the files you worked on.

> [!WARNING]
> A record deleted for good can't be restored. Records that have been in the trash for more than 30 days are also deleted automatically the next time you open the app. Their worktrees are kept.

A branch with commits that are not merged is kept even if you choose to delete it. If you don't need it, delete it with the `git branch -D` command shown at the bottom of the sidebar. When another session uses the same worktree, the worktree and the branch are not deleted.

## Related pages

- [Needs you and notifications](/docs/sessions/needs-you)
- [Views and panes](/docs/sessions/views-and-panes)
- [Stop, suspend and resume](/docs/sessions/pause-and-restore)
- [Clean up worktrees](/docs/git/cleanup)
