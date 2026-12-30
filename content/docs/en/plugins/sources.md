---
title: Sources
description: Write a plugin that lists items from an issue tracker or another service under From an issue in a new session.
---

A source reads a list of items from an outside service. **From an issue** then appears on the new session screen, and the item you pick fills the prompt. Sources need schema 5.

## List GitHub issues

You do not need a plugin to start from a GitHub issue. See [Start from GitHub](/docs/sessions/from-github). It is used here as an example of how to write a source. The folder is `github-issues`.

`plugin.json`:

```json
{
  "schema": 5,
  "id": "github-issues",
  "name": "GitHub issues",
  "version": "0.1.0",
  "description": "Start a session or a comparison from an open issue in a GitHub repository",
  "permissions": ["network:api.github.com"],
  "secrets": [
    { "name": "repo", "label": "Repository (owner/name)" },
    { "name": "token", "label": "Token with read access to issues", "url": "https://github.com/settings/personal-access-tokens" }
  ],
  "sources": [{ "id": "issues", "name": "GitHub issues", "script": "issues.js" }]
}
```

`issues.js`:

```js
// List a repository's open issues, newest first, narrowed by what the person typed. The repository and the token are
// secrets: Plyfold fills in {{secret:repo}} and {{secret:token}}, and the handler never sees them.
async function handle(event) {
  const words = (event.query || "").trim();
  // The secret goes in as written so Plyfold can fill it; only the typed words are encoded
  const q = `repo:{{secret:repo}}+is:issue+is:open${words ? `+${encodeURIComponent(words)}` : ""}`;
  const res = await plyfold.fetch(`https://api.github.com/search/issues?q=${q}&sort=created&order=desc&per_page=30`, {
    headers: { Accept: "application/vnd.github+json", Authorization: "Bearer {{secret:token}}", "User-Agent": "plyfold" },
  });
  if (!res.ok) throw new Error(`GitHub answered ${res.status}: ${res.text.slice(0, 200)}`);
  return (res.json?.items ?? []).map((i) => ({ id: `#${i.number}`, title: i.title, url: i.html_url, body: i.body ?? "" }));
}
```

## Try it

1. Press **Reload** on the Plugins screen.
2. Open the plugin's row in **Installed** and set the two items under **Keys**. The first is the repository's name in the form `owner/name`. The second is a token that can read issues.
3. On the new session screen, press **From an issue** in the **Repository** row. The list appears.
4. Type in the field at the top. The search runs again once you stop typing.
5. Pick an item. Its title, body and link go into the prompt.

You can edit the prompt freely before you send it. If you had already written something, the item is added after it.

**From an issue** appears when you start a coding session, a parallel comparison or an Ultra Workflow. It does not appear for a conversation-only session. If there are several sources, switch between them above the field.

## Declare a source

`sources` can hold up to 8 entries.

| Key | Content |
| --- | --- |
| `id` | Lowercase letters, digits and hyphens |
| `name` | The name shown on screen. Up to 80 characters |
| `script` | A `.js` file that declares `function handle(event)` |

## What it receives

```json
{ "on": "source", "source": "issues", "query": "" }
```

- `source` is the `id` you declared. Use it to tell sources apart when one script serves several.
- `query` is what the person typed. It is empty at first and can be up to 200 characters.

## What to return

Return an array of `[{ id, title, url?, body? }]`.

| Key | Content |
| --- | --- |
| `id` | Required. A string or an integer of 0 or more |
| `title` | Required. Cut at 200 bytes |
| `url` | Must start with `https://`. Anything else is ignored |
| `body` | The text. Cut at 16 KB |

Only the first 100 items are read. If even one item has no `id` or no `title`, the whole list fails to load. If your service can leave them out, remove those items before you return the list.

When a source fails, **Could not read it** and the reason appear in place of the list.

## What sources cannot do

A source is not tied to a session. The only call it can use is `plyfold.fetch`. `git`, `notify` and the others throw even if you declare their permissions. The name of the repository in use is not passed either, so the example above takes the repository's name through `secrets`.

A run can take up to 30 seconds in all, waiting included. The rules for requests are the same as in [Talk to outside services](/docs/plugins/services).

The **Run hooks** switch does not affect sources.

## Related pages

- [Talk to outside services](/docs/plugins/services)
- [From an issue to a PR](/docs/recipes/issue-to-pr)
- [Start a session](/docs/sessions/start)
