---
title: Ask other agents
description: Pass work to another agent. When to use @, a handover, running a prompt again, or a review after each turn.
---

Choose by what you want to do.

| What you want | What to use |
| --- | --- |
| Hand part of the work to another agent | Choose a profile with `@` |
| Have the work done on another computer | Choose a computer with `@` |
| Tell or ask an open session something | Choose a session with `@` |
| Have another agent carry on | **Hand over…** |
| Try the same instruction with another agent | **Run again…** |
| Have changes checked every time | **Review** |

## Ask a profile

Type `@` in the message box and choose a profile. Then write what you want it to do. You can choose several profiles.

```text
@codex Write tests for this change
```

The agent you ask works in a session of its own. When it finishes, the result comes back to the session that asked. To follow the work, open it from the list of subagents in the session that asked.

Keep these points in mind.

- This works only in coding sessions that work in a repository.
- The other agent uses a worktree of its own. It starts from the commit the current session has checked out. Uncommitted changes are not in it, so commit what it should see first, or describe it in your request.
- If the repository has no commits, it runs read-only.
- By default, the other agent only edits files in its worktree and runs no commands. Tests and builds need **Full access**. When an agent asks for **Full access**, a permission request appears before the work starts. If you refuse, it does not start. [Permissions](/docs/sessions/permissions) lists when you are not asked.
- One session can have up to 8 requests running at the same time.
- A session that was asked can't ask another profile in turn.

Each agent uses up the usage of its own profile.

## Ask another computer

When you have linked other computers, their names appear under **Computers** in the `@` suggestions.

```text
@mac-studio Run the tests for this change
```

On the other computer, the profile with the same name does the work. If there is none, a profile with the same agent is used. You can also name the profile, as in `@mac-studio-Codex`.

Work goes to another computer only when you name it with `@`. Each mention covers one request, and the answer comes back to the session that asked. See [Link your computers](/docs/remote/computers) for the setup and what to watch out for.

## Send to another session

When you choose a session with `@`, the agent puts the content together and sends that session a message. The other session can reply.

If the other session is in a turn, the message waits for a break in the work or the end of the turn. Waiting messages appear in the other session's pane under **Messages for when this session finishes**.

- **Send now**: stops the other session's turn and delivers the message.
- **Don't deliver**: cancels the message.

If a message can't be delivered within 24 hours, the sender is told.

An agent may also decide by itself to send a message to another session. You are not asked for permission in this case either. However, a delegated or workflow session that can't run commands can write only to certain sessions, such as the one that asked it and one that has written to it. Messages that arrive are folded in the conversation as **Message received**, and replies as **Reply received**.

## Hand over

Use this when you are close to a usage limit, or when another agent seems better suited.

1. Right-click the session in the sidebar and choose **Hand over…**.
2. Choose the profile to hand over to.
3. Press **Hand over**.

The current agent writes a handover note and stops. A new session then starts in the same workspace. The new agent gets your recent messages, the note and the diff so far.

Plyfold waits up to 3 minutes for the note. If it is not ready in time, the handover goes ahead without it. The record of the original session is kept.

This is not available during a turn or in conversations without a repository.

## Run again

**Run again…** in the right-click menu runs the session's first instruction once more with another profile. You can choose the model too.

The changes of the original session are not carried over. The new session starts in a new worktree, so you can compare the two side by side. This is available only for worktree sessions, and not during a turn.

See [Read the results](/docs/compare/results) for how to read the outcome.

## Review each turn

1. Open the session's side panel and choose **Review**.
2. Choose a profile in **Choose a reviewer**.

When a turn ends with a diff, the agent you chose reviews it read-only. The result appears in the side panel.

- **Send to the session as an instruction**: passes the findings to the original agent to fix.
- **Add to the main chat input**: lets you edit the text and send it yourself.
- **Review the current diff again**: reviews the diff as it is now.

Ask about the review in the field at the bottom of the side panel. To stop reviewing, choose **No review**.

> [!NOTE]
> The reviewer runs each time a turn with a diff ends. This adds to the usage of the reviewer's profile.

On the **Repositories** screen, which you open from the left edge of the window, you can set the **Reviewer from the start** and the **Review rules**. The reviewer applies to sessions you start after setting it.

## Related pages

- [Get a second opinion](/docs/recipes/second-opinion)
- [Start a comparison](/docs/compare/start)
- [Ways to hand off work](/docs/workflows/overview)
- [Rewind and fork](/docs/sessions/rewind-and-fork)
