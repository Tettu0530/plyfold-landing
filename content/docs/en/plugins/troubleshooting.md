---
title: When a plugin does not work
description: Causes and fixes by symptom, from a plugin that does not load or a missing command to hooks that do not run and requests that fail.
---

Start with **Installed** on the Plugins screen. Press **Reload**, then check what the plugin's row shows. The reasons are in English.

## It is not in the list

- Check where the folder is. The path must be `plugins/<id>/plugin.json`, with the plugin's folder directly under `plugins`.
- A repository's plugin is listed only when the sidebar has a session in that repository. Create a session there.
- Check that no text is left in the search field.

## It shows "Cannot load"

The reason is shown under the row. After you fix one and reload, another may appear.

| The reason contains | Fix |
| --- | --- |
| `plugin.json is missing` | Put `plugin.json` directly in the plugin's folder |
| `unknown field` | A key is misspelled or not supported. Compare it with the tables in the [Plugin reference](/docs/plugins/reference) |
| `differs from the folder name` | Make the `id` and the folder's name the same |
| `use lowercase letters, digits and hyphens` | Use a name without capital letters, spaces or underscores |
| `needs a newer Plyfold` | Update Plyfold |
| `need schema` or `needs schema` | Raise the number in `schema` to the version it names |
| `unknown variable` | Use `args`, `cwd`, `branch` or `profile` inside the template's `{{ }}` |
| `permissions are for hooks and sources` | The plugin has no hook and no source, so leave `permissions` empty |
| `secrets are sent to network hosts` | Add a `network:<host>` permission |
| `name one public host` | Write only a host name after `network:` |
| `is missing` | Check that the named file exists, including upper and lower case |
| `has a contrast of` | Raise the theme's contrast ratio. See "Contrast a theme needs" in [Themes](/docs/plugins/themes) |
| `more than 200 files`, `more than 4 MB` | Move `.git` and `node_modules` out of the folder |

## It goes back to "Needs approval"

A repository's plugin needs your approval every time its files change. `git pull` and switching branches can change them too. Check the content and press **Approve**.

If a tool writes files into the plugin's folder, this happens over and over. Make the tool write them outside the folder.

## A command does not appear

- Try it in a session that has already started. Plugin commands do not appear for the first message of a new session.
- If the agent or Plyfold has a command with the same name, the plugin's does not appear. Change its `name`.
- For a repository's plugin, check that you approved it.

## A provider cannot be chosen, or its models do not appear

- The **Provider** choices appear when you choose **Custom provider** under authentication.
- Check that `endpoints` has an entry for the agent. Claude Code uses `anthropic`. Codex and OpenCode use `openai`.
- Providers of a plugin in a repository are not used. Put the plugin in your own plugin folder.
- If **Could not load models** appears under the **Model** field, read the reason after it. Check the places in `list` and `id` too.
- If the usage stays at **Not available**, read the reason shown with it, then review the key and what you wrote in `usage`. You can [try a transform with Node](/docs/plugins/transforms).

## A hook does not run

- Check that **Run hooks** is on.
- `turn_end` does not run for a turn that ended with an error, reached a usage limit or was started by a hook.
- `permission_request` does not run for operations that are allowed automatically.
- `compare_end` runs when you take one run and merge it.
- Notifications from `notify` do not appear while the Plyfold window is active. Switch to another app to try them.

To see whether a hook ran, add `throw new Error("ran")` at the start of `handle` for the moment. If it ran, the session shows a warning. Be careful when you try this with `before_merge`, because the merge goes ahead.

### A hook or a source shows an error

| The reason contains | Fix |
| --- | --- |
| `needs the "…" permission` | Add that permission to `permissions`. A source cannot use anything other than `fetch`, even with the permission |
| `needs a "network:<host>" permission` | Add the permission for the host you connect to |
| `is not one of the hosts this plugin declares` | Make the host you connect to and the one in `network:` match, including the subdomain |
| `is not a plain https URL` | Use a URL that starts with `https://` and has no port or user name |
| `is not declared or not set on the Plugins screen` | Enter the value under **Keys** on the Plugins screen. Check the name for mistakes too |
| `is not one of the repository's checks` | Register exactly the same string in **Verification commands** on the Repositories screen |
| `at most 20 requests` | Send fewer requests in one run |
| `computed for more than` | Fix the heavy calculation or the infinite loop |
| `ran longer than` | Shorten the waiting. A hook has up to 15 minutes, a source up to 30 seconds |
| `declares no function handle(event)` | Name the function `handle` |
| `has no id`, `has no title` | Give every item the source returns an `id` and a `title` |

If `status` from `fetch` is 301 or 302, call the URL it points to directly. Redirects are not followed.

## A report shows no counts

- Check that the verification command starts with one of the entries in `commands`. If it is registered as `npm test`, a report for `cargo test` is not made.
- Reports do not run when a command times out or is stopped.
- Results from before you installed the plugin have no counts. Press **Run checks** again.
- A failure in the function is not shown on screen. [Try it with Node](/docs/plugins/reports).

## It shows "Could not open the package"

The reason is shown on screen. The usual causes are a `plugin.json` that is too deep in the zip and a symbolic link in the package. [Package and share](/docs/plugins/share) lists all the conditions.

If **Manual install** shows **This is not a .plyfold-plugin file**, check the extension. A file that still ends in `.zip` cannot be installed.

## Related pages

- [Use plugins](/docs/plugins/use)
- [Plugin reference](/docs/plugins/reference)
- [Troubleshooting](/docs/reference/troubleshooting)
