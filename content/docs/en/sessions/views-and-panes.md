---
title: Views and panes
description: See several sessions side by side. Switch views, split panes, move tabs, and learn which parts of the layout are saved.
---

The window has three levels: views, panes and tabs.

- **View**: one layout of panes. Switch views with the tabs in the title bar.
- **Pane**: a section of a view.
- **Tab**: something open in a pane, such as a session, an Ultra Workflow, a diff, a file, a terminal or a browser.

When you choose a session in the sidebar, it is added as a tab to the current pane. If the session is open in another view, Plyfold switches to that view.

## Views

Press **New view** (+) in the title bar to create an empty view. Right-click a session and choose **Open in new view** to open a view with only that session.

- To rename a view, double-click its tab.
- To reorder views, drag their tabs.
- To close a view, press ×. The middle mouse button works too.
- To move a session to another view, drop it on that view's tab.

With two or more views, you can choose one from a list in **All views**. A view's tab shows the status of its sessions, such as waiting for permission, and an unread dot.

## Split a pane

Press <kbd>⌘</kbd><kbd>\\</kbd> (<kbd>Ctrl</kbd><kbd>\\</kbd> on Windows and Linux) to split right, and <kbd>⌘</kbd><kbd>⇧</kbd><kbd>\\</kbd> (<kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>\\</kbd>) to split down.

To split up or left, right-click a pane or tab and choose **Split up** or **Split left**. If the pane has several tabs and you split from a tab, that tab moves to the new pane.

## Arrange by dragging

Drag a session from the sidebar or a tab from a pane. What happens depends on where you drop it.

| Where you drop it | What happens |
| --- | --- |
| Center of a pane | It opens in that pane. A tab moves to that pane |
| Edge of a pane | A new pane is created on that side |
| Row of tabs | It goes in at the position where you drop it |
| Tab of a view | It moves to that view |

Drag a whole pane onto the center of another to swap the two. Press <kbd>Esc</kbd> to cancel a drag.

If dropping on an edge does not split the pane, the pane is too small. A split is not possible if it would leave a pane less than 240 px wide or 160 px high. Make the window larger or close other panes.

## Resize panes

Drag the boundary between panes. Double-click it to make both sides equal. When the boundary has focus, you can move it with the arrow keys.

To make all panes the same size, right-click a pane and choose **Even out panes**.

## Work with tabs

Right-click a tab to rename it, split it, or choose **Open in new view**, **Close other tabs** or **Close all tabs**. You can also rename a session's tab by double-clicking it or pressing <kbd>F2</kbd>.

Closing a tab, pane or view does not end the session. The agent keeps running. Open the session again from the sidebar. To stop it, see [Stop, suspend and resume](/docs/sessions/pause-and-restore).

## Side panel

Press **Open side panel** at the top right of a session's pane to show a panel beside the conversation. In it you can switch between subagents, workflows, files, the plan, background tasks, side chat and review.

## Keyboard

| Action | macOS | Windows / Linux |
| --- | --- | --- |
| Split right | <kbd>⌘</kbd><kbd>\\</kbd> | <kbd>Ctrl</kbd><kbd>\\</kbd> |
| Split down | <kbd>⌘</kbd><kbd>⇧</kbd><kbd>\\</kbd> | <kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>\\</kbd> |
| Next pane, previous pane | <kbd>⌘</kbd><kbd>]</kbd>, <kbd>⌘</kbd><kbd>[</kbd> | <kbd>Ctrl</kbd><kbd>]</kbd>, <kbd>Ctrl</kbd><kbd>[</kbd> |
| Choose a tab by number | <kbd>⌘</kbd><kbd>1</kbd> to <kbd>9</kbd> | <kbd>Ctrl</kbd><kbd>1</kbd> to <kbd>9</kbd> |
| Close the tab | <kbd>⌘</kbd><kbd>W</kbd> | <kbd>Ctrl</kbd><kbd>W</kbd> |
| New view | <kbd>⌘</kbd><kbd>⇧</kbd><kbd>N</kbd> | <kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>N</kbd> |
| Next view, previous view | <kbd>⌘</kbd><kbd>⇧</kbd><kbd>]</kbd>, <kbd>⌘</kbd><kbd>⇧</kbd><kbd>[</kbd> | <kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>]</kbd>, <kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>[</kbd> |
| Choose a view by number | <kbd>⌃</kbd><kbd>⌘</kbd><kbd>1</kbd> to <kbd>9</kbd> | <kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>1</kbd> to <kbd>9</kbd> |
| Close the view | <kbd>⌘</kbd><kbd>⇧</kbd><kbd>W</kbd> | <kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>W</kbd> |

**Even out panes** and **Close pane** have no shortcut by default. Assign one in Settings → **Key bindings**.

Shortcuts for panes work only while the **Home** screen is open.

## What is saved

The layout of your views is saved automatically. When you open the app again, tabs with sessions, Ultra Workflows, Git, diffs and files come back where they were.

When you switch to another view, terminals in the hidden view keep running. Quitting the app ends them, so they are not restored when you open it again.

## Related pages

- [The sidebar](/docs/sessions/sidebar)
- [Read a conversation](/docs/sessions/conversation)
- [Keyboard shortcuts](/docs/reference/shortcuts)
- [Terminal](/docs/tools/terminal)
