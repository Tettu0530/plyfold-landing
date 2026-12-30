---
title: Claude Code
description: Set up Claude Code for Plyfold, sign in or use a key, choose modes and models, and keep config directories apart.
---

## Get ready

Install [Node.js](https://nodejs.org). Plyfold starts the Claude Code ACP adapter with `npx`, which comes with it.

```sh
npx -y @agentclientprotocol/claude-agent-acp@0.119.2
```

You do not need to run this command yourself. Plyfold downloads and starts the adapter when you start your first session.

The `claude` command is used to sign in from a terminal and to show subscription usage. If you want either, install `claude` too and put it on your `PATH`.

## Sign-in and keys

The `default` profile uses the account and settings Claude Code is already signed in with. If you have not signed in yet, open `claude` in a terminal and sign in.

To use a key, open **Profiles**, choose **Claude Code** and press **Add**. The key is passed in an environment variable that depends on what you choose under **Authentication**.

| Authentication | Environment variable |
|---|---|
| **Official API** | `ANTHROPIC_API_KEY` |
| **Custom provider** | `ANTHROPIC_AUTH_TOKEN` and `ANTHROPIC_BASE_URL` |

Profiles that use a key or a separate config directory do not inherit `ANTHROPIC_API_KEY`, `ANTHROPIC_AUTH_TOKEN`, `ANTHROPIC_BASE_URL` or `CLAUDE_CODE_OAUTH_TOKEN` from your shell.

## Modes

Press <kbd>⇧</kbd><kbd>Tab</kbd> (<kbd>Shift</kbd><kbd>Tab</kbd> on Windows and Linux) in the message box to switch to the next mode.

| Shown as | Claude Code mode |
|---|---|
| **Default** | `default` |
| **Accept edits** | `acceptEdits` |
| **Plan** | `plan` |
| **Auto** | `auto` |
| **Bypass permissions** | `bypassPermissions` |

You can only choose the modes Claude Code reports.

If you switch to **Accept edits** while a request is waiting, waiting requests to edit files are allowed too. If you switch to **Bypass permissions**, every waiting request is allowed.

> [!WARNING]
> With **Bypass permissions**, commands run and files change without asking you.

To set the mode for new sessions, go to Settings → **Sessions** → **Permission mode for new sessions**.

## Model and effort

Press the model name in the message box to open the list of models. Choose the effort under **Effort** in the same menu.

For a model that is not in the list yet, type its ID in **Search models or enter an ID** and choose **Use …**. Claude Code decides whether the model works. If it does not, the reason appears in the conversation.

If you enter a name under **Model** in the profile, that model is used whatever you choose in the menu. This applies to helper agents too. The setting is meant for providers that accept only their own model names.

## Subagents

In coding sessions, Plyfold child sessions run in place of Claude Code's own subagents. A child session uses the same profile and works in a worktree of its own.

Child sessions start from the commit the original session has checked out. They do not see uncommitted changes, so ask for those to be committed first, or for what they need to be included in the request.

To go back to the original subagents, turn off Settings → **Sessions** → **Run subagents as Plyfold sessions**. The change applies to sessions you open from then on.

## Config directory

To use a directory other than your usual config, enter a path such as `~/.claude-work` under **Existing config directory** in the profile. Plyfold passes this path in `CLAUDE_CONFIG_DIR`.

If you use the CLI sign-in, sign in once with that directory. On macOS and Linux, open it like this:

```sh
CLAUDE_CONFIG_DIR=~/.claude-work claude
```

To have Plyfold create a separate directory instead, see [Profiles](/docs/agents/profiles).

## Adapter version

Plyfold v0.34.0 pins the adapter to `0.119.2`, the version that goes with Claude Code `2.1.355`.

When the ACP Registry has another version, **Update to …** appears on the `default` page in **Profiles**. Nothing is updated until you press it. After an update, **Reset** puts back the version Plyfold was tested with.

## When something goes wrong

- **It does not start:** Check that `npx --version` works in a terminal. The first start downloads the adapter, so you also need a network connection.
- **An MCP server or setting you added has no effect:** Right-click the session in the sidebar and choose **Restart agent**. The conversation is kept.
- **An existing conversation does not open:** A conversation running in Claude Code's background cannot be continued in Plyfold. Open it or stop it first with the `claude attach` or `claude stop` command shown on screen.
- **Usage does not appear:** Check that `claude` is on your `PATH` and signed in with a subscription.

## Related pages

- [Profiles](/docs/agents/profiles)
- [Custom providers](/docs/agents/custom-providers)
- [Usage and limits](/docs/agents/usage-limits)
- [Permissions](/docs/sessions/permissions)
