---
title: Write your first plugin
description: Make a folder and a plugin.json, and load the smallest plugin that works. Also covers editing and reloading, and choosing a schema.
---

A plugin is a folder with a `plugin.json` and the files it names. There is no build step. This page makes `hello`, a plugin that adds a single prompt.

## Prepare the folder

1. Press **Plugins** at the left edge of the window.
2. Press **Manual install**, then **Open folder**. The folder that holds your own plugins opens.
3. Make a folder named `hello` inside it.

The folder's name must be the same as the `id` you write later. If they differ, the plugin does not load.

| OS | Where plugins go |
| --- | --- |
| macOS | `~/Library/Application Support/plyfold/plugins/` |
| Windows | `%APPDATA%\plyfold\plugins\` |
| Linux | `~/.local/share/plyfold/plugins/` |

The finished plugin looks like this:

```text
plugins/
└── hello/
    ├── plugin.json
    └── prompts/
        └── summarize.md
```

## Write plugin.json

Create `hello/plugin.json`.

```json
{
  "schema": 1,
  "id": "hello",
  "name": "Hello",
  "version": "0.1.0",
  "description": "Ask the agent to summarize the branch",
  "permissions": [],
  "commands": [
    {
      "name": "summarize",
      "description": "Summarize the work on this branch",
      "hint": "[focus]",
      "prompt": "prompts/summarize.md"
    }
  ]
}
```

- `schema` is the version of the format this file is written in.
- `id` uses lowercase letters, digits and hyphens.
- `name`, `version` and `description` are shown on the Plugins screen and on the screen before an install.
- `prompt` is a path relative to the plugin folder.

If the file has a key that Plyfold does not support, the plugin does not load. The file is JSON, so it cannot have comments either.

## Write the prompt

Create `hello/prompts/summarize.md`.

```markdown
Summarize the changes on branch {{branch}} in {{cwd}}. Focus on: {{args}}
```

Plyfold replaces `{{branch}}` and the other variables when the prompt is sent. [Slash commands](/docs/plugins/commands) lists the variables you can use.

## Load it and try it

1. Press **Reload** on the Plugins screen.
2. Check that `Hello` appears in **Installed**. If it shows **Cannot load**, fix the reason given under the row and reload again.
3. Open a session in a git repository. If it is a new session, send a first message to start it.
4. Type `/summarize tests` in the message box and send it.

The text with the variables filled in reaches the agent as an ordinary message.

Press **Reload** every time you edit a file. You do not need to restart Plyfold.

> [!TIP]
> If you keep the folder you develop in somewhere else, you can put a symbolic link to it in the plugin folder. Give the link the same name as the `id`. Removing the plugin on the Plugins screen deletes only the link.

## Put it in a repository

A plugin for your team can live in the repository, at `.plyfold/plugins/<id>/`. Its files are written the same way.

Each person has to approve it once on the Plugins screen, and again every time its files change. To save that work, keep the plugin in your own folder while you write it, and move it to the repository once it has settled.

Providers and themes are not used when they are in a repository.

## Choose a schema

Set `schema` to the version that the features you use need. A higher version still supports everything from the earlier ones.

| schema | What it adds | Plyfold needed |
| --- | --- | --- |
| 1 | Commands, providers | 0.21 |
| 2 | Transforms, reports | 0.21.1 |
| 3 | Hooks and permissions | 0.22 |
| 4 | Requests to outside services, keys | 0.22 |
| 5 | Sources, and the `permission_request`, `pr_create` and `branch_status` hooks | 0.25 |
| 6 | Context breakdown | 0.27 |
| 7 | Themes | 0.29 |

If you use a feature with a number lower than it needs, the plugin does not load and shows a reason such as "hooks need schema 3". A version newer than your Plyfold supports does not load either. Use the lowest version that covers what you need, so that the plugin also works in older versions of Plyfold.

## Related pages

- [Slash commands](/docs/plugins/commands)
- [Hooks](/docs/plugins/hooks)
- [Package and share](/docs/plugins/share)
- [Plugin reference](/docs/plugins/reference)
