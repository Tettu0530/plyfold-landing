---
title: Slash commands
description: Add prompt templates as slash commands, with the variables you can use and what happens when two commands share a name.
---

A command is a prompt template written in Markdown. Commands are available from schema 1. They need no script and no permissions.

## Write a command

This example makes `/release-notes`, which asks for a draft of release notes. The folder is `release-notes`.

`plugin.json`:

```json
{
  "schema": 1,
  "id": "release-notes",
  "name": "Release notes",
  "version": "0.1.0",
  "description": "Draft release notes from the commits since a tag",
  "permissions": [],
  "commands": [
    {
      "name": "release-notes",
      "description": "Draft release notes since a tag",
      "hint": "[tag]",
      "prompt": "prompts/release-notes.md"
    }
  ]
}
```

`prompts/release-notes.md`:

```markdown
Draft release notes for the work on branch {{branch}} in {{cwd}}.

Read the commits since {{args}} (or since the latest tag when none is given) and group the user-visible changes
under Added, Changed and Fixed. Leave out refactors and tests. Write one short line per change.
```

| Key | Content |
| --- | --- |
| `name` | The name typed after `/`. Lowercase letters, digits and hyphens, up to 64 characters |
| `description` | The description shown in the list. Optional |
| `hint` | A hint for the arguments, shown dimmed beside the name. Optional |
| `prompt` | The template file. UTF-8, up to 64 KB |

`commands` can hold any number of commands. The same `name` cannot be used twice.

## Variables

| Variable | Value |
| --- | --- |
| `{{args}}` | Everything typed after the command name, without the spaces around it |
| `{{cwd}}` | The session's folder |
| `{{branch}}` | The current branch. Empty if there is none |
| `{{profile}}` | The session's profile name |

Variables are plain text substitutions. You cannot write conditions or calculations. Say in words what to do when there are no arguments, as the example does.

If you put a name that is not in the table inside `{{ }}`, the whole plugin shows **Cannot load**. There is no way to write the characters `{{` themselves in a template.

## Use it

1. Press **Reload** on the Plugins screen.
2. Type `/` in a session's message box. The command you added is listed after the agent's commands, with the plugin's name.
3. Type something like `/release-notes v0.2.0` and send it.

The conversation keeps the text with the variables filled in. The agent receives it as an ordinary message and is not told that it came from a plugin. Anything attached in the message box is sent along with it.

Plugin commands work only in a session that has already started. They are not listed for the first message of a new session.

## When names collide

- If the agent has a command with the same name, the agent's is used. The plugin's command is not listed.
- Plyfold has commands of its own: `/clear`, `/handoff`, `/ultra-workflow` and `/cd`. In sessions where these are available, a plugin's command with the same name is not listed.
- If two plugins have a command with the same name, the one read first is used. Plugins you installed come first, in the order of their folder names.

An update to an agent can also bring a command with the same name. A name that says what it is for, such as `team-review`, is safer than a general word such as `review`.

## Related pages

- [Write your first plugin](/docs/plugins/first)
- [The message box](/docs/sessions/composer)
- [Hooks](/docs/plugins/hooks)
