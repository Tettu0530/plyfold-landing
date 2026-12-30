---
title: Plugin reference
description: Every key of plugin.json, the schema versions, the hook events, the API scripts can call, and the limits.
---

The page for each feature explains how to write it. This page is for looking up values while you write.

## Keys of plugin.json

| Key | Required | schema | Rule |
| --- | --- | --- | --- |
| `schema` | Yes | 1 | An integer from 1 to 7 |
| `id` | Yes | 1 | The same as the folder's name |
| `name` | Yes | 1 | 1 to 80 characters |
| `version` | No | 1 | A string such as `0.1.0` |
| `description` | No | 1 | A string that describes the plugin |
| `permissions` | No | 3 | An array of permissions. Empty in schema 1 and 2. Allowed only when there is a hook or a source |
| `commands` | No | 1 | An array of slash commands |
| `providers` | No | 1 | An array of providers |
| `reports` | No | 2 | An array of reports |
| `hooks` | No | 3 | An array of hooks |
| `secrets` | No | 4 | An array of keys. Up to 16. Needs a `network:` permission |
| `sources` | No | 5 | An array of sources. Up to 8 |
| `context` | No | 6 | An array of context breakdowns. Up to 8 |
| `themes` | No | 7 | An array of themes. Up to 16 |

`plugin.json` can be up to 256 KB. A key that is not in the table keeps the plugin from loading.

`id`, the `name` of an entry in `commands` and the names in `agents` of `context` use lowercase letters, digits and hyphens, 1 to 64 characters. They cannot start with a hyphen. The same goes for the `id` in `providers`, `reports`, `sources` and `themes`.

Write paths relative to the plugin folder. `..`, absolute paths and symbolic links that lead out of the folder are not allowed.

### Keys inside the arrays

Keys marked `?` are optional.

| Array | Keys |
| --- | --- |
| `commands[]` | `name`, `description?`, `hint?`, `prompt` |
| `providers[]` | `id`, `name`, `icon?`, `key?`, `endpoints`, `models?`, `usage?` |
| `providers[].key` | `prefix?`, `url?` |
| `providers[].endpoints` | `anthropic?`, `openai?`. At least one is required |
| `providers[].models` | `url` with `list`, `id`, `name?` and `efforts?`. Or `url` with `transform` |
| `providers[].usage` | `url` with `plan?` and `windows` (1 to 8). Or `url` with `transform` |
| `providers[].usage.windows[]` | `minutes?`, `name?`, `used_percent`, `resets_at?` |
| `reports[]` | `id`, `name`, `commands` (1 to 8), `files?` (up to 8), `transform` |
| `hooks[]` | `on`, `script` |
| `secrets[]` | `name`, `label`, `url?` |
| `sources[]` | `id`, `name`, `script` |
| `context[]` | `agents` (1 to 8), `command`, `transform` |
| `themes[]` | `id`, `name`, `scheme`, `colors` |

`transform` in `models` and `usage` needs schema 2. The colors you can write in `colors` are listed in [Themes](/docs/plugins/themes).

## Schema versions

| schema | What it added | Plyfold |
| --- | --- | --- |
| 1 | `commands`, `providers` | 0.21 |
| 2 | `transform`, `reports` | 0.21.1 |
| 3 | `hooks`, `permissions` | 0.22 |
| 4 | `network:<host>`, `secrets`, `plyfold.fetch` | 0.22 |
| 5 | `sources`, `permission_request`, `pr_create`, `branch_status` | 0.25 |
| 6 | `context` | 0.27 |
| 7 | `themes` | 0.29 |

## Template variables

You can use these in the `prompt` file of a command.

| Variable | Value |
| --- | --- |
| `{{args}}` | What was typed after the command name |
| `{{cwd}}` | The session's folder |
| `{{branch}}` | The current branch |
| `{{profile}}` | The profile's name |

## Permissions

| Permission | Calls |
| --- | --- |
| `git:read` | `git.changedFiles`, `git.diffStat` |
| `checks:run` | `checks.commands`, `checks.run` |
| `session:prompt` | `session.prompt` |
| `notify` | `notify` |
| `network:<host>` | `fetch`. Write one per host |

## Script functions

| Used in | Function | Receives | Returns |
| --- | --- | --- | --- |
| `models.transform` | `transform` | The response as JSON | `[{ id, name?, efforts? }]` |
| `usage.transform` | `transform` | The response as JSON | `{ plan?, windows: [{ minutes?, name?, used_percent, resets_at? }] }` |
| `reports[].transform` | `transform` | `{ command, exit_code, output, files }` | `{ passed, failed, skipped?, failures?: [{ name, message?, file?, line? }] }` |
| `context[].transform` | `transform` | `{ command, output }` | `{ used?, size?, rows: [{ id?, name, kind?, tokens }] }` |
| `hooks[].script` | `handle` | The event | See the table below |
| `sources[].script` | `handle` | `{ on: "source", source, query }` | `[{ id, title, url?, body? }]` |

`handle` may be `async`. `transform` is synchronous.

## Hook events

Every event has `on` and `session: { id, title, profile, agent, branch, repo }`.

| `on` | schema | Adds | May return |
| --- | --- | --- | --- |
| `turn_end` | 3 | `stop_reason` | Nothing |
| `session_created` | 3 | Nothing | Nothing |
| `before_merge` | 3 | `target` | `{ block: "reason" }` |
| `compare_end` | 3 | `comparison: { title, taken, runs: [{ session, profile, branch, files, added, removed, checks: [{ command, status }] }] }` | Nothing |
| `permission_request` | 5 | `tool: { title, kind, subagent }` | Nothing |
| `pr_create` | 5 | `target` | `{ title?, body? }` |
| `branch_status` | 5 | Nothing | `{ state, label?, url? }` |

`state` is `pass`, `fail`, `pending` or `neutral`.

## The plyfold API

Hooks can use all of these. Sources can use only `plyfold.fetch`. A `transform` has no `plyfold`.

| Call | Returns |
| --- | --- |
| `plyfold.git.changedFiles()` | `[{ path, added, removed, untracked, binary }]` |
| `plyfold.git.diffStat()` | `{ files, added, removed }` |
| `plyfold.checks.commands()` | An array of verification commands |
| `plyfold.checks.run(command)` | `{ command, status, exit_code, output, truncated, duration_ms }` |
| `plyfold.session.prompt(text)` | Nothing |
| `plyfold.notify(title, body)` | Nothing |
| `plyfold.fetch(url, { method?, headers?, body? })` | `{ status, ok, text, json }` |

`status` from `checks.run` is `passed`, `failed` or `timeout`.

## Limits

### Scripts

| Item | Transform, report, breakdown | Hook | Source |
| --- | --- | --- | --- |
| File | 64 KB | 64 KB | 64 KB |
| Compute at a time | 2 seconds | 2 seconds | 2 seconds |
| Memory | 32 MB | 32 MB | 32 MB |
| Whole run, waiting included | None | 15 minutes | 30 seconds |
| Input | 2 MB | None | None |
| Output | 512 KB | None | 100 items |

"Breakdown" is the context breakdown.

### Other limits

| Item | Limit |
| --- | --- |
| Plugin folder | 200 files, 4 MB in total |
| Command template | 64 KB |
| Provider icon | SVG, 64 KB |
| Provider request | 15 seconds, 1 MB response |
| Model list | 500 models |
| `commands` of a report | 200 bytes each |
| File passed to a report | 1 MB each |
| `failures` of a report | 200 entries |
| `rows` of a breakdown | 32 rows |
| Wait for a breakdown's command | 30 seconds |
| `checks.run` | 10 minutes, two at once, the last 32 KB of output |
| `session.prompt` | 32 KB |
| `notify` | `title` 120 characters, `body` 500 characters |
| `fetch` | 20 requests per run, 15 seconds each, 256 KB sent, 1 MB received, 32 headers |
| Reason from `before_merge` | 500 characters |
| `pr_create` | `title` 256 characters, `body` 60 KB |
| `branch_status` | `label` 120 characters, the returned value is reused for 60 seconds |
| Source item | `title` 200 bytes, `body` 16 KB |
| `query` of a source | 200 characters |

## Related pages

- [Write your first plugin](/docs/plugins/first)
- [Hooks](/docs/plugins/hooks)
- [Themes](/docs/plugins/themes)
- [When a plugin does not work](/docs/plugins/troubleshooting)
