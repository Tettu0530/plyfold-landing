---
title: Context breakdown
description: Write a plugin that reads the answer to an agent's command and shows what fills the session's context window.
---

Plyfold shows the total context a session uses. A plugin that reads the context breakdown lets you see what fills it, by category. Context breakdowns need schema 6.

## How it works

1. You press the context usage in the message box and choose **Show breakdown**.
2. Plyfold sends the slash command in `command` to the agent.
3. The `transform` function reads the agent's answer and turns it into rows.
4. Plyfold shows the rows.

This exchange is kept out of the conversation and the usage totals. It is not available while a turn is running. It is canceled if there is no answer within 30 seconds.

## Write the declaration

This example reads Claude Code's `/context`. The folder is `claude-context`.

```json
{
  "schema": 6,
  "id": "claude-context",
  "name": "Claude Code context",
  "version": "0.1.0",
  "description": "Read what fills a Claude Code session's context window from its /context command",
  "context": [
    {
      "agents": ["claude"],
      "command": "/context",
      "transform": "context.js"
    }
  ]
}
```

| Key | Content |
| --- | --- |
| `agents` | The IDs of the agents it is for, such as `claude` or `codex`. 1 to 8 |
| `command` | The slash command to send. One line, up to 80 bytes |
| `transform` | The `.js` file that reads the answer |

`context` can hold up to 8 entries.

> [!WARNING]
> For `command`, choose a command the agent answers without calling a model. If the agent treats it as an ordinary prompt, every press of **Show breakdown** counts toward your usage.

## Write the function

The function receives `{ command, output }`. `output` is the agent's whole answer as a string. Return this shape:

```js
function transform(input) {
  // input: { command, output }, output being the agent's whole answer as text
  return {
    used: 45000,
    size: 400000,
    rows: [
      { id: "system_prompt", name: "System prompt", kind: "used", tokens: 2700 },
      { id: "free_space", name: "Free space", kind: "free", tokens: 322000 },
    ],
  };
}
```

| Key | Content |
| --- | --- |
| `used` | The number of tokens in use. Optional |
| `size` | The size of the context, which the length of the bars is based on. If you leave it out, the size received from the agent is used |
| `rows[].name` | The row's name. Required, up to 80 characters |
| `rows[].tokens` | The number of tokens. Required, a number of 0 or more |
| `rows[].kind` | `used`, `free` or `buffer`. `used` if you leave it out |
| `rows[].id` | The ID of a known category. Optional |

`buffer` is the space the agent keeps free for compaction. A row whose `kind` is anything other than `used`, `free` or `buffer` is not shown. There can be up to 32 rows. With no rows at all, the breakdown fails.

Rows are shown in the order `used`, `buffer`, `free`. Within `used`, the largest come first.

## Known IDs

With one of these values for `id`, the row's name is shown in the language of the window. Other rows show their `name` as it is.

| `id` | Shown in English as |
| --- | --- |
| `system_prompt` | System prompt |
| `system_tools` | Built-in tools |
| `mcp_tools` | MCP tools |
| `mcp_instructions` | MCP instructions |
| `custom_agents` | Custom agents |
| `memory_files` | Memory files |
| `skills` | Skills |
| `messages` | Conversation |
| `free_space` | Free |
| `autocompact_buffer` | Auto-compact reserve |
| `compact_buffer` | Compact reserve |

## Read Claude Code's answer

The answer to `/context` is Markdown with a table of tokens by category. `context.js` reads that table line by line.

```js
// Reads Claude Code's /context answer: a Markdown report with a table of tokens by category.
// Rows Plyfold knows get an id, so the window names them in its own language.
const IDS = {
  "System prompt": "system_prompt",
  "System tools": "system_tools",
  "MCP tools": "mcp_tools",
  "MCP server instructions": "mcp_instructions",
  "Custom agents": "custom_agents",
  "Memory files": "memory_files",
  "Skills": "skills",
  "Messages": "messages",
  "Free space": "free_space",
  "Autocompact buffer": "autocompact_buffer",
  "Compact buffer": "compact_buffer",
};

// "724", "2.7k", "1.2M" as a number of tokens
function tokens(text) {
  const m = /^([\d.]+)\s*([kKmM]?)$/.exec(text.trim());
  if (!m) return null;
  const n = parseFloat(m[1]);
  return Math.round(n * (m[2].toLowerCase() === "k" ? 1e3 : m[2].toLowerCase() === "m" ? 1e6 : 1));
}

function transform(input) {
  const text = input.output;
  const rows = [];
  const total = /\*\*Tokens:\*\*\s*([\d.]+[kKmM]?)\s*\/\s*([\d.]+[kKmM]?)/.exec(text);
  // The category table: the first table after its heading, up to the first line that is not a table row
  const start = text.indexOf("usage by category");
  if (start >= 0) {
    const lines = text.slice(start).split("\n").slice(1);
    let seen = false;
    for (const line of lines) {
      if (!line.startsWith("|")) {
        if (seen) break;
        continue;
      }
      seen = true;
      const cells = line.split("|").slice(1, -1).map((c) => c.trim());
      const count = cells.length >= 2 ? tokens(cells[1]) : null;
      // The header and the separator have no number; deferred tools are not in the window
      if (count === null || /\(deferred\)/i.test(cells[0])) continue;
      const id = IDS[cells[0]];
      const kind = id === "free_space" ? "free" : /buffer/i.test(cells[0]) ? "buffer" : "used";
      rows.push({ id, name: cells[0], kind, tokens: count });
    }
  }
  return { rows, used: total ? tokens(total[1]) : undefined, size: total ? tokens(total[2]) : undefined };
}
```

## Test it

1. Press **Reload** on the Plugins screen.
2. Open a session with the agent and send one message.
3. Press the context usage in the message box and choose **Show breakdown**.

If **Show breakdown** does not appear, check that the ID in `agents` matches the session's agent. In a session that was already open, close the context usage display and open it again.

If you see **Could not read the breakdown**, the text after it is the reason. If an agent's update changes the form of the answer, no rows are found and the breakdown fails.

If two plugins are for the same agent, the one read first is used.

## Related pages

- [Transforms](/docs/plugins/transforms)
- [The message box](/docs/sessions/composer)
- [Plugin reference](/docs/plugins/reference)
