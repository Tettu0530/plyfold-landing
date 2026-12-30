---
title: Use Plyfold from your phone
description: Read conversations, send messages, answer permission requests, comment on diffs and use Git from your phone, and what still needs the computer.
---

Before you start, finish [Set up your phone](/docs/remote/setup) and approve the device on the computer.

## What you can and cannot do

What you can use depends on the device's access. Change it in **Plyfold Remote** on the computer.

| Action | Read-only | Read and write | Full access |
| --- | --- | --- | --- |
| Read sessions, conversations and photos | Yes | Yes | Yes |
| See changed files and diffs | Yes | Yes | Yes |
| See the progress of workflows | Yes | Yes | Yes |
| Get notifications | Yes | Yes | Yes |
| Start a session and choose its start branch | No | Yes | Yes |
| Rename and pin sessions, move them to the trash and restore them | No | Yes | Yes |
| Comment on lines of a diff and send the comments | No | Yes | Yes |
| See your plan's usage | No | Yes | Yes |
| Send messages and photos | No | Yes | Yes |
| Change the mode, model and effort | No | Yes | Yes |
| Stop the agent | No | Yes | Yes |
| Answer permission requests and questions | No | Yes | Yes |
| Allow, refuse, answer and stop workflows | No | Yes | Yes |
| Commit, push, pull, create a PR and merge | No | No | Yes |

Whatever its access, a phone cannot do the following. Do these on the computer.

- Use a terminal or edit files directly
- Change settings, profiles or keys
- Install plugins
- Delete sessions for good
- Trust a repository
- Raise a workflow's access to **Unrestricted**

A **Read and write** device cannot use Git directly, but it can ask the agent to push. The agent does so within the permissions it is given.

## Getting around

There are three tabs at the bottom of the screen.

- **Home:** Answer the permission requests and questions under **Needs you** from here. It also lists sessions under **Stopped sessions**, **Working** and **Recent**.
- **Sessions:** All sessions, grouped by repository. Search by title, folder or branch. Open **Usage** at the top right and **Trash** at the bottom.
- **Settings:** The computers you are connected to, notifications, theme and language. The theme and language apply only to the phone and do not affect the computer.

Press the open tab again to go back to the top. On iPhone, the text size follows the iOS setting.

### With several computers

**Home** shows the requests and questions from all your computers in one list. Notifications come from each computer too. In **Sessions**, press the title at the top to switch computers.

The phone connects to each computer directly. If one is asleep, you can still use the others. Under **Computers** in **Settings**, you can see the state of each, such as **Full access**, **Read and write**, **Read-only** or **Offline**. To add one, see [Set up your phone](/docs/remote/setup#add-more-computers).

### The conversation screen

**Changes** at the top right of a conversation shows the diff of each file. **Details** shows the profile, folder, branch, context and workflows.

In a long conversation, press **Show earlier messages** to go back. If "Earlier messages are on the computer" appears, read anything before that on the computer. If a diff is too large, you are also asked to look at it on the computer.

Press a photo to open it full screen. Pinch or tap twice to zoom, and pull down to close.

## Start a session

1. Press + at the bottom right to open **New session**.
2. Choose a **Folder**. You can choose a folder you have worked in on the computer, or **No folder**. With **No folder**, you talk without a repository.
3. Under **Work in**, choose **Work in a worktree** or **Work in the original folder**.
4. If you work in a worktree, change the **Start branch** if you need to.
5. Choose a profile, write what you want done, and start.

In a folder that is not a Git repository, the agent works in the folder itself. If the folder you want is not listed, start its first session on the computer. On a machine without a window, add it with [`plyfold server repo add`](/docs/remote/server#add-folders-for-the-phone).

If you are asked to trust the repository, choose its folder in Plyfold on the computer and trust it there first.

## Organize sessions

In the **Sessions** list, pull a row to the left to pin the session or move it to the trash. Hold a row to open its menu, where you can also rename it. The menu of an open session has the same actions.

Right after you move a session to the trash, **Undo** brings it back. Later, open **Trash** at the bottom of **Sessions** and press **Restore**. Sessions in the trash are deleted automatically after 30 days. To delete one right away, use the computer.

Moving a session to the trash while its agent is working stops the work. You are asked to confirm first.

## Send messages

Press + in the message box to add photos, mentions or commands. You can also type `@` to name a file, session or profile, and `/` for a slash command.

You can send up to four photos at a time. They are scaled down to at most 1600px on the long side and sent as JPEG. Unsent text stays on the phone.

While the agent is working, the **Stop** button appears when the message box is empty.

To reply to part of an answer, select the text and press **Reply to selection**. **Reply** below an answer quotes all of it. Hold one of your own messages to choose **Reply**, **Copy**, **Put in the message box** or **Share**.

If "The computer did not reply" appears, you can safely send again. The same message is never sent twice.

## Comment on diffs and use Git

Open **Changes** in a conversation and press a line of the diff to write a comment. Comments stay on the phone until you send them. When you are done, send them to the agent together.

On a **Full access** device, the same screen shows the state of the branch and the next step, such as **Commit** or **Push and create PR**. Other actions are behind the button beside it.

Commit, push, pull, sync, creating a PR and merge each ask you to confirm first. You cannot run them while the agent is working. They also do not run if the branch has changed since the phone showed it.

**Commit** includes every uncommitted change. Write the message yourself, or press **Generate** to have the agent write it.

If "It may have been done anyway: check how the branch stands before you try again." appears, look at the state of the branch before you retry.

## Answer permission requests

On the phone you can choose **Allow** or **Deny**. **Allow** applies only this once. In Codex, denying also ends the turn.

You can also answer when a repository asks to run its [setup commands](/docs/git/repository-setup#allow-the-commands). Allowing runs them that one time only.

If a request is too long to show in full, you can only deny it on the phone. To allow it, read all of it on the computer and answer there.

A request already answered on the computer or another device shows "Already answered". The first answer sent counts.

## Get notifications

On the phone, open **Settings** and turn on **Notify this device**. On iPhone and iPad, you can do this only when Plyfold is opened from the Home Screen icon.

The kinds of notifications are the same as the notification settings on the computer, under Settings → **General**. None come while you are using the computer or have the page open on the phone.

If "This phone does not allow notifications from Plyfold." appears, allow them in the phone's Settings app.

## Related pages

- [Set up your phone](/docs/remote/setup)
- [Remote and security](/docs/remote/security)
- [Permissions](/docs/sessions/permissions)
- [Needs you and notifications](/docs/sessions/needs-you)
