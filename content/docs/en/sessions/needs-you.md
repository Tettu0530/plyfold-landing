---
title: Needs you and notifications
description: Answer the sessions that wait for you from one list, and see how Needs you, the bell and system notifications differ.
---

At the bottom right of the window are the **Needs you** and **Notifications** buttons. **Needs you** holds what is waiting for your reply. **Notifications** also includes news such as finished work.

## Open Needs you

Open it with the **Needs you** button or <kbd>⌘</kbd><kbd>⇧</kbd><kbd>I</kbd> (<kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>I</kbd> on Windows and Linux). The button shows how many items are waiting. On macOS, the Dock icon shows it too.

The list has the following.

- Permission requests
- Questions from an agent
- Workflows waiting to be allowed, and questions from a workflow
- Sessions stopped by an error
- Failed checks in a comparison
- Failed workflows and failed tasks of an Ultra Workflow

Items from the same comparison or workflow are grouped into one.

## Answer in the list

You can answer in the list without opening the session.

| What is waiting | What you can do |
| --- | --- |
| Permission request | **Allow once**, **Always allow**, **Deny** |
| Question with one choice to pick | Press a choice to answer |
| Workflow waiting to be allowed | **Allow**, **Deny** |
| Error or failure | **Mark as read** |

**Always allow** appears only when the agent offers it.

For others, such as questions with fields to fill in, click the row to open the session and answer there. Clicking the row of an Ultra Workflow opens its own tab. You can also choose a row with <kbd>↑</kbd> and <kbd>↓</kbd> and open it with <kbd>Enter</kbd>.

If you allow a workflow here, it starts with the access it asked for. To give it less, open the session and change it on the card there.

## Allow several at once

When two or more requests of the same kind are waiting, an **Allow all** button appears.

1. Press **Allow all**.
2. Check the list of operations to allow.
3. Press the button with the number, such as **Allow 3**.

Each is allowed only this once. You are asked again the next time the same operation comes up.

## Notifications

**Notifications**, the bell icon, holds the following.

- Sessions waiting for permission or for an answer
- Stalled sessions and errors
- Turns that ended
- Background tasks and monitors that completed, failed or stopped
- [Check results and reviews of a PR](/docs/git/pull-requests#get-notified-of-checks-and-reviews)
- Phones and other computers waiting for you to approve their connection, and replies from computers you added

For a connection waiting for approval, you can choose **Approve** or **Refuse** right there. See [Set up your phone](/docs/remote/setup) and [Link your computers](/docs/remote/computers) for how to connect them.

Click a notification to open its session. One about a PR opens the Git pane. Clear notifications with **Mark as read** or **Mark all as read**. Those of a session on screen are marked as read when you return to the window.

Marking a notification as read does not answer the request or question. Anything unanswered stays in **Needs you**.

## System notifications

When Plyfold is not in front, it also notifies you through your operating system. Notifications that come close together are combined into one. On macOS, clicking a notification opens its session.

Turn each kind on or off in Settings → **General** → **Notifications**.

- **When something needs you**: permission requests, questions, usage limits and stalled sessions.
- **When something finishes**: when a turn, a delegated session, a workflow or a PR's checks end, and when a PR gets a review.

Notifications for work that ended normally make no sound.

If you get no notifications, check these two settings, and check that your operating system allows notifications from Plyfold.

## Related pages

- [Permissions](/docs/sessions/permissions)
- [The sidebar](/docs/sessions/sidebar)
- [Use Plyfold from your phone](/docs/remote/use)
