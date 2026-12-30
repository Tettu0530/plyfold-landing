---
title: Your first session
description: Choose a repository, give an agent one task, check the diff and bring the change in, from start to finish.
---

On this page you give an agent one small task in a Git repository on your computer. The agent works in its own worktree, so the files in your original folder don't change.

## 1. Open a new session

Start Plyfold and press **New session** in the empty pane. You can also open one with the **+** next to the pane's tabs. The shortcut is <kbd>⌘</kbd><kbd>N</kbd> (<kbd>Ctrl</kbd><kbd>N</kbd> on Windows and Linux).

## 2. Choose a profile

Press the **Profile** row below the message box to see the list. A profile is an agent combined with a login or an API key.

Each agent has a default profile from the start. If you have already logged in with the CLI, choose it and it is ready to use. When you want to use a different key, add a [profile](/docs/agents/profiles).

## 3. Set the repository and workspace

Choose **Coding** in the tabs at the top of the screen. Then check the two rows below the message box.

- **Repository**: Press it and choose the folder to work in. If you don't have the repository on your computer, you can [choose it from GitHub](/docs/sessions/from-github).
- **Workspace**: Press it and choose where the agent edits files.

| Workspace | What happens |
|---|---|
| **Work in a worktree** | The agent works in a worktree on a new branch. The original folder doesn't change |
| **Work in the original folder** | The agent edits the files in the chosen folder directly |

For now, leave it at **Work in a worktree**. Opening the **Workspace** row also shows **Start branch**, where you can choose which branch to start from.

> [!NOTE]
> The worktree is made from a commit on the start branch. Local changes you have not committed are not included.

## 4. Give it a task

Write what you want done in the message box. Start with a small task whose result you can check yourself.

```text
Add a test to formatDate in src/utils/date.ts for when the date is empty.
If the test fails, fix the implementation too.
```

By default, <kbd>Enter</kbd> sends and <kbd>Shift</kbd><kbd>Enter</kbd> adds a new line. You can change the send key in [Settings](/docs/reference/settings).

If the repository has a `.plyfold.yaml`, you are asked about its setup commands before the session starts. Read them and choose **Run and remember** or **Skip**. See [Set up a repository](/docs/git/repository-setup) for details.

## 5. Watch the progress

The conversation shows the agent's messages, the tools it used and the diffs of the files it edited, in order.

- **When it asks for permission**, read the request and choose **Allow** or **Deny**. The agent waits until you answer. [Permissions](/docs/sessions/permissions)
- **To add something partway through**, write it in the message box and send it.
- **To stop it**, press <kbd>Esc</kbd>.

You can do other work in the meantime. The sidebar shows states such as **Working**, **Waiting for permission** and **Idle**.

## 6. Check the diff

When the turn ends, open the Git pane with <kbd>⌘</kbd><kbd>⇧</kbd><kbd>D</kbd> (<kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>D</kbd>).

If a line needs attention, select its line number and write a comment. After you have written a few, you can send them to the agent together. [Read the diff](/docs/git/diffs)

## 7. Bring the change in

If you are happy with it, commit in the Git pane. There are two ways to go on from there.

- **Bring it in locally**: Merge it into the original branch.
- **Send it for review**: Push and create a PR. This needs a `gh` login. [Open a PR](/docs/git/pull-requests)

If you don't like the result, you can move the session to the trash without merging. Nothing is left in the original folder.

## Related pages

- [Your first comparison](/docs/first-comparison)
- [Start a session](/docs/sessions/start)
- [The Git pane](/docs/git/pane)
