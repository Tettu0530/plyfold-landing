---
title: Supported agents
description: The agents you can use in Plyfold, how each one starts, what to install first, and how their features differ.
---

Four agents are built into Plyfold: Claude Code, Codex, OpenCode and Google Antigravity. You can add others if they support ACP.

## How they start and what they need

| Agent | How Plyfold starts it | Install first |
|---|---|---|
| [Claude Code](/docs/agents/claude-code) | Runs the ACP adapter with `npx` | [Node.js](https://nodejs.org) (includes `npx`) |
| [Codex](/docs/agents/codex) | Runs the ACP adapter with `npx` | Node.js (includes `npx`) |
| [OpenCode](/docs/agents/opencode) | Runs `opencode acp` | `opencode` (on your `PATH`) |
| [Google Antigravity](/docs/agents/antigravity) | Runs a program downloaded from the ACP Registry | `agy` (to sign in with a Google account) |

Agents started with `npx`, and Antigravity, are downloaded the first time you use them. That first start needs a network connection and takes longer.

Every agent needs either an account that is signed in or an API key.

## Sign in

With nothing configured, Plyfold uses the account and settings your CLI is already signed in with. If you already use a CLI in your terminal, choose that agent on the new session screen and start.

To use an API key, or to keep work and personal accounts apart, add a [profile](/docs/agents/profiles).

To check that a profile you added works, use its **Connection test**.

## How agents run

Plyfold runs each agent's CLI over ACP (the [Agent Client Protocol](https://agentclientprotocol.com)). ACP is a common protocol that lets editors and other apps talk to coding agents.

- **The agent handles:** model calls, tool use and file edits
- **Plyfold handles:** starting the CLI, showing what it does, permission requests, worktrees and Git operations

The agent runs inside the Plyfold window, but underneath it is the vendor's own CLI. The models, modes and slash commands you see are the ones the agent reports.

Diffs are built from Git, so changes look the same whichever agent you choose.

## What each agent can do

| | Claude Code | Codex | OpenCode | Antigravity |
|---|---|---|---|---|
| Profiles with an API key | Yes | Yes | Yes | Yes |
| Custom providers | Yes | Yes | Yes | Yes |
| Provider plugins | Yes | Yes | Yes | No |
| Setting a model in the profile | Yes | Yes | Yes | No |
| Side chat and forking a conversation | Yes | Yes | Yes | No |
| Running subagents as Plyfold sessions | Yes | No | No | No |
| Showing subscription usage | Yes | Yes | OpenCode Go only | Default profile only |

Agents also differ in what happens when you deny a permission request. In Codex, denying ends the whole turn, and the button reads **Deny and end turn**. In the other agents it reads **Deny**.

## Check the launch command

Open **Profiles** at the left edge of the window and choose an agent. On its `default` page, **Launch** shows the launch command and the version.

Under **Launch** you can also change the command or update to a newer version. See [Add an agent](/docs/agents/add) for the steps.

## When an agent does not start

If a session shows "Cannot start the agent", check the following.

1. Is the command installed? Claude Code and Codex use `npx`, and OpenCode uses `opencode`. Run `npx --version` or `opencode --version` in a terminal to check.
2. Is the sign-in or key valid? Open the CLI in a terminal, or use the profile's **Connection test**.
3. Does the conversation show "Last stderr output"? It is the last part of the errors the agent printed.

## Related pages

- [Profiles](/docs/agents/profiles)
- [Add an agent](/docs/agents/add)
- [Usage and limits](/docs/agents/usage-limits)
- [Your first session](/docs/first-session)
