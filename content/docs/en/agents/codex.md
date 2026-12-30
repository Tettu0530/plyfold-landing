---
title: Codex
description: Set up Codex for Plyfold, sign in or use a key, choose modes and models, and what to know about config directories.
---

## Get ready

Install [Node.js](https://nodejs.org). Plyfold starts the Codex ACP adapter with `npx`, which comes with it.

```sh
npx -y @agentclientprotocol/codex-acp@2.15.0
```

Plyfold downloads and starts the adapter when you start your first session. You do not need to run this command yourself.

The `codex` command is used to sign in from a terminal and to show usage. If you want either, install `codex` too and put it on your `PATH`.

## Sign-in and keys

The `default` profile uses the account and settings Codex is already signed in with. If you have not signed in yet, open `codex` in a terminal and sign in.

To use a key, open **Profiles**, choose **Codex** and press **Add**.

| Authentication | Variable that carries the key | Connects to |
|---|---|---|
| **Official API** | `OPENAI_API_KEY` | Codex's default |
| **Custom provider** | `PLYFOLD_PROVIDER_KEY` | The base URL written to `config.toml` in the profile's own directory |

Profiles that use a key or a separate config directory do not inherit `OPENAI_API_KEY` or `CODEX_API_KEY` from your shell.

## Modes

Press <kbd>⇧</kbd><kbd>Tab</kbd> (<kbd>Shift</kbd><kbd>Tab</kbd> on Windows and Linux) in the message box to switch to the next mode.

| Shown as | Codex mode |
|---|---|
| **Read only** | `read-only` |
| **Workspace write** | `workspace-write` |
| **Auto** | `agent` |
| **Full access** | `agent-full-access` |

You can only choose the modes Codex reports. Side chats and reviews run in **Read only**, and their mode cannot be changed.

If you switch to **Full access** while requests are waiting, all of them are allowed too.

Pressing **Deny and end turn** on a permission request ends the whole turn. To continue, send your next message.

## Model and effort

Press the model name in the message box to choose a model. Effort is in the same menu. You can also type an ID that is not in the list.

To start with the same model every time, enter its name under **Model** in the profile. Setting a model does not change which config directory the profile uses.

> [!NOTE]
> **Use a separate config directory for this profile** is on by default for a new profile. To change only the model and keep your usual Codex sign-in, turn it off.

## Config directory

The Codex config directory is passed in `CODEX_HOME`. If you already have a separate directory, enter a path such as `~/.codex-work` under **Existing config directory** in the profile.

If you use the CLI sign-in, sign in once with that directory. On macOS and Linux, open it like this:

```sh
CODEX_HOME=~/.codex-work codex
```

When you choose **Custom provider**, Plyfold writes `config.toml` to a directory of its own. You cannot combine it with an existing config directory.

This `config.toml` is rewritten at every start, so direct edits to it are lost.

## Adapter version

Plyfold v0.34.0 pins the adapter to `2.15.0`.

When the ACP Registry has another version, **Update to …** appears on the `default` page in **Profiles**. It is never updated automatically. Press **Reset** to go back to the version Plyfold was tested with.

## When something goes wrong

- **It does not start:** Check that `npx --version` works in a terminal. The first start also needs a network connection.
- **It does not respond, or ends right away:** The `default` profile uses your usual Codex config as it is. If that config has a custom provider, check that the environment variable for its key is set.
- **Saving says the profile "cannot use an existing config directory":** Clear **Existing config directory**, or choose an authentication other than **Custom provider**.
- **Usage does not appear:** Check that `codex` is on your `PATH` and signed in with a ChatGPT account. With an API key there are no limits to show.

## Related pages

- [Profiles](/docs/agents/profiles)
- [Custom providers](/docs/agents/custom-providers)
- [Usage and limits](/docs/agents/usage-limits)
- [Permissions](/docs/sessions/permissions)
