---
title: Get a second opinion
description: Three ways to have another agent look at your design or code while you carry on with the current conversation.
---

In a long conversation with one agent, you tend to keep working from the same assumptions. Showing the work to another agent makes it easier to notice what was missed.

## Which one to use

| Situation | What to use | Effect on the files you are working on |
|---|---|---|
| You want to hand off one piece of research or implementation | Mention a profile with `@` | The other agent works in a separate worktree |
| You want to check something about the current conversation | Side chat | It doesn't change the working folder |
| You want the code reviewed every time | A review after each turn | It reviews read-only |

## Hand off one task

1. Type `@` in the message box and choose who to ask from **Profiles**.
2. Write what you want done after it, then send.

```text
@codex Check whether this migration procedure says enough about how to roll back if it fails partway.
The file is docs/migration.md. Don't change any files.
```

The other agent works in a separate session. Its answer comes back to the current conversation.

By default, the other agent can only edit files. If you also want it to run commands such as tests, say so in your request. When your agent asks for full access for the other one, you are asked to confirm before it starts. If your session is already in a mode that runs commands without asking, you are not asked.

> [!NOTE]
> The other agent doesn't see the current conversation. Put the file locations and conditions it needs in your request. Changes you haven't committed are not in its worktree either.

## Ask about the current conversation

Open a side chat with <kbd>⌘</kbd><kbd>J</kbd> (<kbd>Ctrl</kbd><kbd>J</kbd>). It is a fork of the current conversation, so you don't need to explain the background again.

```text
Which part of the approach so far is most likely to break?
```

You can ask even while the original session is working. When you get a useful answer, quote it in the original conversation with **Add to the main chat input**.

## Get a review every turn

Switch the side chat panel to **Review** and choose the profile that reviews. At the end of each turn that made changes, that profile reviews the diff.

If you want the points it raises fixed, press **Send to the session as an instruction**.

Each review uses up some of your usage too. To avoid waste, leave it off while you are still drafting and turn it on once the work has taken shape.

## Related pages

- [Ask other agents](/docs/sessions/ask-agents)
- [Side chat](/docs/sessions/side-chat)
- [Verdicts and reviews](/docs/compare/review)
