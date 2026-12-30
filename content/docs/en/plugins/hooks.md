---
title: Hooks
description: Write steps that run at the end of a turn, before a merge and more, with what each event passes, what it may return and the calls you can use.
---

A hook is a JavaScript function that runs when something happens to a session. Hooks are available from schema 3. `permission_request`, `pr_create` and `branch_status` need schema 5.

## Write a hook

This example runs lint after every turn and asks the agent to fix any problems. The folder is `lint-after-turn`.

`plugin.json`:

```json
{
  "schema": 3,
  "id": "lint-after-turn",
  "name": "Lint after a turn",
  "version": "0.1.0",
  "description": "After a turn that changed files, run the repository's lint check and send any problems to the agent",
  "permissions": ["git:read", "checks:run", "session:prompt"],
  "hooks": [{ "on": "turn_end", "script": "turn-end.js" }]
}
```

`turn-end.js`:

```js
// After a turn that changed files, run the repository's lint check (Repositories → Verification commands, the first
// one whose command mentions "lint") and send what it reports to the agent. A turn this hook started runs no hooks,
// so it does not loop.
async function handle(event) {
  const files = await plyfold.git.changedFiles();
  if (files.length === 0) return;
  const lint = (await plyfold.checks.commands()).find((c) => c.includes("lint"));
  if (!lint) return;
  const result = await plyfold.checks.run(lint);
  if (result.status === "passed") return;
  await plyfold.session.prompt(`\`${lint}\` reports problems after your changes in ${event.session.branch ?? "this session"}. Fix them:\n\n${result.output.slice(-6000)}`);
}
```

Before you try it, open **Repositories** at the left edge of the window. Choose the repository and add a command such as `npm run lint` to **Verification commands**.

`changedFiles()` also includes changes from earlier turns. In a worktree session, it returns the changes since the session started. In a session that works in the original folder, it returns the uncommitted changes.

> [!WARNING]
> `plyfold.session.prompt` starts a new turn, which counts toward your usage.

## Rules for the script

- Declare `function handle(event)`. It may be `async`.
- Keep everything in one file. `import`, `require`, timers and `console` are not available.
- One file can serve several events. Read `event.on` to tell them apart.
- List the permissions for the calls you use in `permissions`. A call you have not declared throws.
- A hook can compute for up to 2 seconds at a time, and run for up to 15 minutes in all, waiting included.

`hooks` lists pairs of an event and a script.

```json
"hooks": [
  { "on": "turn_end", "script": "hook.js" },
  { "on": "session_created", "script": "hook.js" }
]
```

## Events

| `on` | When it runs | Adds | May return |
| --- | --- | --- | --- |
| `turn_end` | A turn ended without an error | `stop_reason` | Nothing |
| `session_created` | A session was created | Nothing | Nothing |
| `before_merge` | Plyfold is about to merge the session's branch | `target` | `{ block }` |
| `compare_end` | A comparison ended because one run was taken | `comparison` | Nothing |
| `permission_request` | The agent is waiting for permission to use a tool | `tool` | Nothing |
| `pr_create` | Plyfold is about to open a pull request | `target` | `{ title?, body? }` |
| `branch_status` | The Git pane reads the branch's status | Nothing | `{ state, label?, url? }` |

For events that may return nothing, any return value is ignored.

## What it receives

Every event carries `on` and `session`.

```json
{
  "on": "turn_end",
  "session": { "id": "s1a2…", "title": "Fix the parser", "profile": "claude", "agent": "claude",
               "branch": "plyfold/s1a2…", "repo": "plyfold" },
  "stop_reason": "end_turn"
}
```

`repo` is the name of the repository's folder. No paths are passed. In a session without a repository, `repo` and `branch` are `null`. `branch` can also be `null` in a session that works in the original folder.

### turn_end

`stop_reason` is the reason the agent gave for ending. It is `end_turn` when the turn ends normally. The hook may also run for a turn that was stopped partway, so check `event.stop_reason === "end_turn"` if you want to act only on finished turns.

It does not run for a turn that:

- Ended with an error
- Reached a usage limit
- Was started by a hook with `plyfold.session.prompt`

### compare_end

It runs on the session that was taken.

```text
comparison: {
  title,
  taken,        // the ID of the session that was taken
  runs: [{ session, profile, branch, files, added, removed, checks: [{ command, status }] }]
}
```

### permission_request

`tool` is `{ title, kind, subagent }`. `subagent` is `true` when a subagent asks for permission. A hook cannot allow or deny the request. It does not run for operations that are allowed automatically.

## Return a value

### Stop a merge

In `before_merge`, `target` is the branch currently checked out in the repository. Returning `{ block: "reason" }` cancels the merge. The screen shows the plugin's name and the reason.

```js
// An example that refuses direct merges into main
function handle(event) {
  if (event.target === "main") return { block: "Use a PR to merge into main" };
}
```

- The reason can be up to 500 characters. An empty string does not stop the merge.
- If the hook throws or times out, the merge goes ahead. For a condition that must always stop the merge, handle errors yourself and return `block`.
- It can stop merges made from Plyfold. It cannot stop merges made on GitHub or in a terminal.

### Set a PR's title and body

`pr_create` can return `{ title, body }`, or only one of them. `target` is the same as in `before_merge`.

```js
// An example that puts the repository's name in front of the title
function handle(event) {
  return { title: `[${event.session.repo}] ${event.session.title}` };
}
```

The title is cut at 256 characters and the body at 60 KB.

If several plugins return a value, the first title and the first body returned are used, each on its own. The hook's values also take precedence when you write a title or body on the comparison screen and then create the PR.

### Show a status in the Git pane

`branch_status` shows one line in the Git pane, such as a CI result.

| Key | Content |
| --- | --- |
| `state` | `pass`, `fail`, `pending` or `neutral`. With any other value, the row is not shown |
| `label` | A short text for the row. Up to 120 characters |
| `url` | The page opened by pressing the row. It must start with `https://` |

The returned value is reused for 60 seconds. If the hook fails, the row shows the reason.

## Calls you can use

| Call | Permission | Returns |
| --- | --- | --- |
| `plyfold.git.changedFiles()` | `git:read` | `[{ path, added, removed, untracked, binary }]` |
| `plyfold.git.diffStat()` | `git:read` | `{ files, added, removed }` |
| `plyfold.checks.commands()` | `checks:run` | An array of the verification commands registered for the repository |
| `plyfold.checks.run(command)` | `checks:run` | `{ command, status, exit_code, output, truncated, duration_ms }` |
| `plyfold.session.prompt(text)` | `session:prompt` | Nothing. Sends a message to the session |
| `plyfold.notify(title, body)` | `notify` | Nothing. Posts a notification through the operating system |
| `plyfold.fetch(url, options)` | `network:<host>` | See [Talk to outside services](/docs/plugins/services) |

All of them return a Promise, so call them with `await`.

- Pass `checks.run` a command exactly as it appears in `checks.commands()`. `status` is `passed`, `failed` or `timeout`. The command is stopped after 10 minutes. `output` holds the last 32 KB. At most two commands run at once across all hooks.
- The text for `session.prompt` can be up to 32 KB. An empty string cannot be sent.
- For `notify`, `title` can be up to 120 characters and `body` up to 500. `title` is required. No notification appears while the Plyfold window is active.

In a session without a repository, the `git` calls and `checks.run` throw.

## Order and failures

When an event has several hooks, they run one after another. Plugins you installed come first, then the repository's plugins you approved.

When a hook fails, the session shows a warning. A failed hook does not stop the session or a merge. To look at a value partway through, throw an error such as `throw new Error(JSON.stringify(event))`, and the warning shows it.

## Related pages

- [Talk to outside services](/docs/plugins/services)
- [Plugin permissions and safety](/docs/plugins/permissions)
- [Plugin reference](/docs/plugins/reference)
- [Set up a repository](/docs/git/repository-setup)
