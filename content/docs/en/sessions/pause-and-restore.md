---
title: Stop, suspend and resume
description: Stop an agent and pick up where it left off. How suspending and restarting work, and what happens when you quit the app.
---

There are three ways to stop. All of them keep the conversation record and the files you worked on.

| Action | What stops | How to continue |
| --- | --- | --- |
| Stop the turn | The current work | Send the next message |
| Suspend | An idle agent | Send the next message or choose **Resume** |
| Stop | The agent | Send the next message |

## Stop a turn

Press <kbd>Esc</kbd> in the message box, or press the stop button. <kbd>⌘</kbd><kbd>.</kbd> (<kbd>Ctrl</kbd><kbd>.</kbd> on Windows and Linux) stops it too.

Files changed up to that point do not go back. To start again from an earlier state, use [rewind](/docs/sessions/rewind-and-fork).

## Stop a session

Right-click a session in the sidebar and choose **Stop**. The agent quits and the status becomes **Stopped**. A turn that was running stops too.

When you send the next message, the agent starts and continues where it left off. If the agent supports loading a conversation, it also remembers what came before.

If the session was scheduled to resume automatically once a usage limit lifts, stopping it cancels that too.

## Suspend and resume

A session you have not used for a while is suspended automatically. This stops the agent to free memory. The sidebar still shows **Idle**.

Set how long this takes in Settings → **Sessions** → **Suspend idle sessions**. The default is 15 minutes, and you can also choose 5, 30 or 60 minutes, or **Off**.

To suspend a session right away, right-click it and choose **Suspend**. To resume it, choose **Resume**. Sending a message resumes it too.

A session is not suspended, by you or automatically, in any of these cases.

- A turn is running
- A permission request or question is not answered
- A subagent, background task, delegated session or workflow is running
- It is waiting for a usage limit to lift
- The agent does not support loading a conversation

## Restart an agent

Do this after adding an MCP server or changing the agent's configuration files. Right-click the session and choose **Restart agent**. The agent starts again with the same conversation and loads the settings.

It can't be restarted in the same cases in which a session can't be suspended. Let the turn end or answer the request first.

## Quit the app

If sessions are working, Plyfold asks you to confirm with **Sessions are still working**.

- **Cancel**: goes back without quitting.
- **Quit**: closes the app. The agents stop midway.

Files written before that are kept. Messages waiting to be sent in the message box are lost.

## Open the app again

The layout of views and panes is restored. Sessions that were running when you quit are **Stopped**. A turn that was cut off does not resume automatically.

1. Open the session and check in the conversation and the diff how far it got.
2. Send a message such as "Please continue".

Tasks left in the [Task queue](/docs/sessions/queue) start automatically if there is room.

## When a usage limit stops a session

If **Resume when a limit lifts** is on in the settings, the same message is sent again automatically at the time the limit lifts. To try without waiting, press **Resume now** in the conversation. To cancel the scheduled resume, press **Cancel the automatic resume**.

See [Usage and limits](/docs/agents/usage-limits) for other things you can do.

## Related pages

- [The sidebar](/docs/sessions/sidebar)
- [Rewind and fork](/docs/sessions/rewind-and-fork)
- [Usage and limits](/docs/agents/usage-limits)
- [MCP servers](/docs/agents/mcp-servers)
