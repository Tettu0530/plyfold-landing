---
title: Script API
description: Reference for the functions, arguments and return values of workflow scripts, with typed results, retries and time limits.
---

The agent usually writes a workflow's script. Use this page when you want to read a script before you allow it, or to ask for specific behavior.

## The shape of a script

A script is JavaScript and runs as the body of an async function. You can use `await` and `return` at the top level.

```js
plyfold.phase("Tests");
const results = await Promise.all(
  inputs.files.map((file) => plyfold.agent({ prompt: `Add tests for ${file}` })),
);
return { done: results.filter((r) => r.status === "done").length };
```

- `inputs` holds the values passed in when the script is run.
- The value you `return` is the result. Return a value that can be converted to JSON.
- With `Promise.all`, as many sessions start at once as may run at a time. The rest wait their turn.
- Files, the network, timers and `require` are not available. Leave reading and writing files and running commands to sessions or `plyfold.run`.
- A script that never calls `plyfold.agent` is not accepted.
- When the script ends, sessions it did not `await` stop too.

## Arguments when it is run

The agent passes the script and these values with a tool called `run_workflow`.

| Argument | What it is | Default |
| --- | --- | --- |
| `script` | The script. Required | |
| `title` | The title shown on the approval card and elsewhere | |
| `inputs` | JSON passed to the script | |
| `profile` | The profile for sessions that do not name one | Same as the asking session |
| `profiles` | The profiles it may use | No restriction |
| `concurrency` | How many sessions run at a time. Up to 8 | 4 |
| `max_sessions` | How many sessions it may start in all. Up to 50 | 50 |
| `access` | One of `read_only`, `workspace_write` and `full_access` | `full_access` |
| `budget_tokens` | Tokens all its sessions may use | No limit |
| `commands` | The commands `plyfold.run` may run | None |

`access` is what the approval card shows as **Sandbox**. Only a person can choose **Unrestricted**, so passing `unrestricted` as `access` is refused.

## Run sessions

### plyfold.agent

Starts a new session and waits for its turn to end.

```js
const result = await plyfold.agent({
  prompt: "Add tests for src/date.ts",
  title: "date.ts",
  retries: 1,
  timeout_minutes: 30,
});
```

| Argument | What it is |
| --- | --- |
| `prompt` | The prompt. Required. The session cannot see the original conversation, so include the background |
| `profile` | The profile to use |
| `title` | The session's title |
| `model`, `effort` | A model and effort the profile offers |
| `workspace` | Where it works. See the next table |
| `from` | Start from the work of the given session |
| `schema` | The shape of the answer. See [Typed results](#typed-results) |
| `retries` | How many times to retry after a failure. 0 to 3, default 0 |
| `timeout_minutes` | Time limit in minutes. Up to 240 |

### Where a session works

| `workspace` | Folder | Editing |
| --- | --- | --- |
| `"worktree"` (default) | A worktree of its own, from the commit that the session that asked for the workflow has checked out | Yes |
| `"shared"` | The asking session's folder | No |
| `"none"` | An empty folder | No |

For `from`, pass the `session` of a session that the same workflow started and whose turn has ended. Its uncommitted changes are carried over too. `from` works only with `"worktree"`.

In a worktree started with `from`, the [repository setup](/docs/git/repository-setup) runs only when one of the two sessions, the one that continues or the one it continues from, may run commands.

```js
const draft = await plyfold.agent({ prompt: "Implement the CSV export described in docs/export.md" });
const tested = await plyfold.agent({ prompt: "Add tests for the CSV export", from: draft.session });
return { branch: tested.branch };
```

### Return value

| Field | What it is |
| --- | --- |
| `session` | The session's ID. Pass it to `from` or `plyfold.reply` |
| `title`, `profile` | The title and the profile |
| `status` | One of `"done"`, `"failed"` and `"stopped"` |
| `text` | The final answer |
| `data` | The value when you passed a `schema`. `null` if it did not match |
| `branch` | The branch it worked on |
| `changes` | The size of the changes: `files`, `added`, `removed` |
| `error` | Why it failed |
| `notes` | Problems that did not stop it, such as a model that could not be selected |

A session that fails does not throw. Check `status` and branch on it. The call throws when an argument is invalid, when the session or token limit has been reached, or when the workflow was stopped.

### plyfold.reply

Sends a follow-up to a session the workflow started. The conversation and the worktree carry over as they are. The return value has the same shape as that of `plyfold.agent`.

```js
const first = await plyfold.agent({ prompt: "Refactor src/date.ts" });
const second = await plyfold.reply(first.session, "Now update the callers too");
return second.text;
```

You can pass `{ schema }` as the third argument. `retries` and `timeout_minutes` are not accepted.

## Typed results

With `schema`, you get the answer as a value of a fixed shape. Plyfold tells the session to answer in JSON, checks the shape and puts the value in `data`.

```js
const survey = await plyfold.agent({
  prompt: "List the modules that lack tests",
  workspace: "shared",
  schema: {
    type: "object",
    required: ["modules"],
    additionalProperties: false,
    properties: {
      modules: {
        type: "array",
        items: {
          type: "object",
          required: ["path"],
          properties: {
            path: { type: "string" },
            risk: { enum: ["low", "high"] },
          },
        },
      },
    },
  },
});
if (!survey.data) return { error: survey.error };

const results = await Promise.all(
  survey.data.modules.map((m) => plyfold.agent({ prompt: `Add tests for ${m.path}` })),
);
return results.map((r) => ({ title: r.title, status: r.status, branch: r.branch }));
```

You can use a subset of JSON Schema.

| Keyword | What it is |
| --- | --- |
| `type` | `object`, `array`, `string`, `number`, `integer`, `boolean`, `null`. Use an array to allow several |
| `properties`, `required` | An object's properties, and the ones that are required |
| `additionalProperties` | With `false`, properties you did not list are refused |
| `items` | The items of an array |
| `enum` | The allowed values |
| `description` | A note for the agent |

If the answer does not match, Plyfold asks again up to 2 times. If it still does not match, `status` is `"failed"`, `data` is `null`, and `error` says what did not match.

## Retries and time limits

`retries` applies to turns whose `status` is `"failed"`: an agent error, a crash or a usage limit, for example. Plyfold quotes the error in the same session and worktree and asks it to continue. A turn that was stopped and ended as `"stopped"` is not retried.

`timeout_minutes` covers the first turn together with any re-asks and retries. When it passes, Plyfold stops the turn, and `status` is `"stopped"`.

To try again with another profile, branch in the script. Replace the profile names with your own.

```js
let result = await plyfold.agent({ prompt: inputs.task, profile: "claude", retries: 1 });
if (result.status === "failed") {
  result = await plyfold.agent({ prompt: inputs.task, profile: "codex" });
}
return { status: result.status, branch: result.branch };
```

## Other functions

The examples for `plyfold.ask` and `plyfold.state` are fragments that show the syntax. In a real script, combine them with `plyfold.agent`.

### plyfold.run

Runs a command listed in `commands` and returns the result. Pass exactly the same string as in `commands`.

```js
const fix = await plyfold.agent({ prompt: "Fix the failing date tests" });
let check = await plyfold.run("npm test", { session: fix.session });
if (check.status !== "passed") {
  await plyfold.reply(fix.session, `npm test failed:\n${check.output}`);
  check = await plyfold.run("npm test", { session: fix.session });
}
return { branch: fix.branch, tests: check.status };
```

To run this example, pass `["npm test"]` as `commands`.

With `session`, the command runs in that session's worktree (the session's turn must have ended). Without `session`, it runs in the asking session's folder.

| Field of the return value | What it is |
| --- | --- |
| `command` | The command that ran |
| `status` | One of `"passed"`, `"failed"` and `"timeout"` |
| `exit_code` | The exit code |
| `output` | The end of the output |
| `truncated` | Whether the output was cut |
| `duration_ms` | How long it took, in milliseconds |

### plyfold.ask

Asks the person a question and waits for the answer. Only one question can be open at a time.

```js
const target = await plyfold.ask({
  question: "Which API version should the clients move to?",
  options: ["v2", { label: "v3", description: "Needs Node 20" }],
  other: true,
});
```

| Argument | What it is |
| --- | --- |
| `question` | The question |
| `options` | The options, each a string or `{ label, description }`. Without it, the person writes an answer |
| `multiple` | With `true`, several options can be chosen |
| `other` | With `true`, the person can also write an answer of their own |

The return value is the chosen label or the written text. With `multiple`, it is an array. For a question alone, you can write `plyfold.ask("...")`.

### plyfold.state

Shares values between the script and its sessions.

```js
await plyfold.state.set("api_version", "v3");
const version = await plyfold.state.get("api_version");
const all = await plyfold.state.get();
```

`get` without a key returns every value. `set` with `null` removes the key. When a key is written several times, the last value stays.

The workflow's sessions read and write the same values with the tools `workflow_state_get` and `workflow_state_set`.

### plyfold.phase and plyfold.log

- `plyfold.phase("Tests")`: Names a phase. Sessions started after it are grouped under that phase in the side panel.
- `plyfold.log("checked", 3)`: Writes one line to **Log**. You can pass any number of values.

## The check before approval

Before it asks for permission, Plyfold runs the script once with placeholder values. No sessions or commands start.

In the check, `plyfold.agent` returns `"done"` and an empty `text`. With a `schema`, `data` holds a placeholder value that matches it. `plyfold.run` returns `"passed"`, and `plyfold.ask` returns the first option.

Code that relies on the contents of `text` does not pass the check if an empty string makes it throw. Use `schema` when you need a value.

## Related pages

- [Run a workflow](/docs/workflows/run)
- [Limits and safety](/docs/workflows/limits)
- [Ultra Workflow](/docs/workflows/ultra)
