---
title: Terminal
description: The two ways to run commands in a session's folder, the terminal and shell mode, when to use each, and what happens when they end.
---

## Two ways

| | Terminal | Shell mode |
| --- | --- | --- |
| How to open | The **Open terminal** button | `!` in an empty message box |
| Good for | Development servers, interactive commands, a series of steps | Commands that run once and end, such as tests or `git status` |
| Where the output goes | The terminal's tab | The conversation |
| Show it to the agent | Copy the output and paste it | Press **Send to the agent** |

Whichever you use, the agent does not learn about the command unless you send it.

## Open a terminal

Press **Open terminal** at the top of the window. You can also choose **New shell** from the menu next to <kbd>＋</kbd> in the tab bar.

The selected pane decides where it opens.

- With a session selected, it opens in that session's working folder. For a worktree session, that is inside the worktree.
- With the new session screen or a browser selected, or in a session without a folder, it opens in your home folder. The button's tooltip changes to **Open terminal (home folder)**.

Each time you open one, a tab is added: **Terminal 1**, **Terminal 2** and so on. Every tab runs its own shell. You can scroll back up to 2,000 lines of output.

## Close a terminal

- **You ended it with `exit`**: "Shell exited" is shown. Close the tab, and open a new one if you need it.
- **You closed the tab**: the shell stops too, along with any development server running in it.
- **You opened another session**: the shell keeps running in the background. Go back to the session to pick up where it is.
- **You quit Plyfold**: all shells stop. Terminal tabs are not restored the next time you start it.

## Use shell mode

1. Empty the message box and type `!`. **Shell mode** is shown.
2. Type a command and send it.
3. The output appears in the conversation.

The command runs in the session's working folder. To stop it partway, press **Stop the command**. When it fails, you see something like **exit 1**.

To go back to normal input, press <kbd>Esc</kbd>, or press <kbd>⌫</kbd> (<kbd>Backspace</kbd> on Windows and Linux) while the box is empty.

Very long output is cut off, with the message "The output was long, so the rest is left out". To see all of it, run the command in a terminal.

## Send output to the agent

Press **Send to the agent** on shell mode output to send the command, its exit code and its output as your next message. You can use this to show the agent a failing test and have it fixed.

If you press it while a turn is running, it is handled like any other message. See [Task queue](/docs/sessions/queue) for details.

> [!NOTE]
> The output is sent as it is. Check it for tokens and passwords before you send it.

## Related pages

- [The browser pane](/docs/tools/browser)
- [The message box](/docs/sessions/composer)
- [Views and panes](/docs/sessions/views-and-panes)
