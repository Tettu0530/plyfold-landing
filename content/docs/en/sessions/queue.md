---
title: Task queue
description: Line up tasks and run them in order. Add to the queue, set how many run at once, start one right away, and handle failures.
---

Queued tasks start from the top as fewer sessions are working. Each task gets a new session.

## Add a task

1. Press <kbd>⌘</kbd><kbd>N</kbd> (<kbd>Ctrl</kbd><kbd>N</kbd> on Windows and Linux) to open the new session screen.
2. In the tabs at the top, choose **Coding**.
3. Choose the profile, repository and workspace.
4. Write your instruction and press **Add to the queue**, to the left of **Start**.

The message box is cleared, so you can write the next task. If fewer sessions are working than the number allowed at once, the task you added starts right away.

**Add to the queue** is available only for **Coding**. It does not appear when another computer is selected. You can't queue a message addressed to a profile or session with `@`.

> [!NOTE]
> The queue keeps the profile, repository, workspace, start branch, model, mode, prompt and attachments.

To run tasks at the same time, choose **Work in a worktree** as the workspace. In the original folder, the changes of the tasks get mixed together.

## See waiting tasks

When tasks are waiting, **Queue** appears in the sidebar. The buttons on each row do the following.

- **Start now**: starts the task regardless of its place in the queue and the number allowed at once.
- **Remove from the queue**: cancels the task. You can't get back the instruction you wrote.

A task that has started leaves **Queue** and is listed in the group of its repository. Its pane does not open automatically.

Waiting tasks are kept when you quit the app. The next time you open it, they start automatically if there is room.

## Change how many run at once

Set this in Settings → **Sessions** → **Run at once**. The default is 2, and you can go up to 99.

Sessions that are starting, working, waiting for permission, waiting for an answer or stalled count toward this number. That includes sessions you started yourself as well as those from the queue. Idle and stopped sessions do not count.

A session you start yourself with **Start** begins regardless of this number.

The number is also used for how many verification commands of a comparison run at the same time.

## If the queue does not move

- **A session is waiting for you**: sessions with an open permission request or question also count toward the number that run at once. Answer them in [Needs you](/docs/sessions/needs-you) to move on.
- **"Could not start" is shown**: check the reason shown and fix the cause. A failed task is not tried again automatically, so press **Start now** after fixing it. The other tasks go ahead in the meantime.

## How it differs from the queue in the message box

Messages you send during a turn also go into a queue, but that one holds messages waiting their turn within one session. The number that run at once does not apply to it. See [The message box](/docs/sessions/composer).

## Related pages

- [Start a session](/docs/sessions/start)
- [Needs you and notifications](/docs/sessions/needs-you)
- [Settings](/docs/reference/settings)
