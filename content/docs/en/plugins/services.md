---
title: Talk to outside services
description: Send requests from a hook to a service such as Slack. Covers declaring hosts, using keys, and the rules and limits of fetch.
---

Hooks and sources can send HTTPS requests to the hosts they declare. Hooks need schema 4 for this, and sources need schema 5. Transforms, reports and context breakdowns cannot make requests.

## Post to Slack

This example posts to a Slack channel when a turn ends. The folder is `slack-on-turn-end`.

`plugin.json`:

```json
{
  "schema": 4,
  "id": "slack-on-turn-end",
  "name": "Slack on turn end",
  "version": "0.1.0",
  "description": "Post to a Slack channel when a session's turn ends, with the files it changed",
  "permissions": ["git:read", "network:hooks.slack.com"],
  "secrets": [{ "name": "webhook_url", "label": "Incoming webhook URL", "url": "https://api.slack.com/messaging/webhooks" }],
  "hooks": [{ "on": "turn_end", "script": "turn-end.js" }]
}
```

`turn-end.js`:

```js
// Post "turn ended" to Slack. The webhook URL is a secret: Plyfold fills in {{secret:webhook_url}} and only sends the
// request if it points at hooks.slack.com, the host this plugin declares. The handler never sees the URL itself.
async function handle(event) {
  const files = await plyfold.git.changedFiles();
  const s = event.session ?? {};
  const where = [s.repo, s.branch].filter(Boolean).join(" ");
  const lines = [`*${s.title || "A session"}* finished a turn${where ? ` (${where})` : ""}.`];
  if (files.length > 0) {
    const added = files.reduce((n, f) => n + (f.added || 0), 0);
    const removed = files.reduce((n, f) => n + (f.removed || 0), 0);
    lines.push(`${files.length} files changed, +${added} -${removed}`);
  }
  const res = await plyfold.fetch("{{secret:webhook_url}}", { method: "POST", body: { text: lines.join("\n") } });
  if (!res.ok) throw new Error(`Slack answered ${res.status}: ${res.text.slice(0, 200)}`);
}
```

To try it:

1. Press **Reload** on the Plugins screen.
2. Open the plugin's row in **Installed**. **What it can do** shows **Connect to hooks.slack.com**.
3. Press **Set** under **Keys** and save the webhook URL.
4. Send a message in a session that uses a git repository. The post is made when the turn ends.

This example calls `git.changedFiles()`, so in a conversation without a repository it fails and shows a warning.

## Declare the hosts

Write `network:<host>` in `permissions`. For two hosts, write two entries.

```json
"permissions": ["network:api.example.dev", "network:hooks.slack.com"]
```

A host is a public DNS name in lowercase. These are refused:

- A name with `https://`, a path or a port
- A wildcard such as `*.example.com`
- An IP address
- A local host name, such as `localhost`, `.local`, `.internal`, `.lan` or `.home`

Declaring `api.example.dev` does not allow connections to `example.dev` or to other subdomains.

The hosts you declare are shown as **Connect to (host)** on the screen before an install and on the Plugins screen.

## Use keys

Declare tokens and webhook URLs in `secrets`, and have the person using the plugin enter them. Do not write them in a script or in `plugin.json`.

| Key | Content |
| --- | --- |
| `name` | Lowercase letters, digits and underscores, up to 40 characters. It cannot start with an underscore |
| `label` | The name shown on screen. Up to 80 characters |
| `url` | The page opened by **Get one**. `https://` only. Optional |

You can declare up to 16. `secrets` needs at least one `network:` permission.

In a script, write `{{secret:name}}`. You can use it in the URL, in a header value and in the body.

```js
await plyfold.fetch("https://api.example.dev/items", {
  headers: { Authorization: "Bearer {{secret:token}}" },
});
```

- Plyfold fills in the value after the script hands over the request. The script cannot read it.
- If the value comes back in the response, it is replaced with `[secret]`. A value shorter than 4 bytes is not replaced.
- If you use a value that has not been set, `fetch` throws.
- Values are kept in the credential store of your operating system, separately for each plugin folder. Another plugin that copies the ID cannot use them.

`secrets` can also take settings that are not passwords. The example in [Sources](/docs/plugins/sources) uses it for the name of a repository.

## Use fetch

```text
await plyfold.fetch(url, { method?, headers?, body? })
  → { status, ok, text, json }
```

- `method` is `GET` (the default), `POST`, `PUT`, `PATCH` or `DELETE`.
- If `body` is an object, it is sent as JSON with `Content-Type: application/json`. If you set a `Content-Type` yourself, yours is used.
- `ok` is `true` when `status` is 200 to 299.
- `json` is the response parsed as JSON, or `null` if it cannot be parsed.

A 404 or a 500 does not throw, so check `res.ok`. `fetch` throws when it cannot connect, when it times out and when the host is not declared.

## Limits

| Item | Limit |
| --- | --- |
| Requests in one run | 20 |
| Wait for one request | 15 seconds |
| Body sent | 256 KB |
| Response received | 1 MB |
| Headers | 32 |

Redirects are not followed. A 301 or 302 arrives in `status` as it is. Declare the host it points to and call the final URL directly.

You cannot set the `Host`, `Content-Length`, `Transfer-Encoding` and `Connection` headers.

## Related pages

- [Hooks](/docs/plugins/hooks)
- [Sources](/docs/plugins/sources)
- [Plugin permissions and safety](/docs/plugins/permissions)
