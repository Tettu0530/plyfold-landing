---
title: Profiles
description: Use several keys or accounts with the same agent, test the connection, switch keys at a limit, and see where keys are kept.
---

A profile is an agent plus its credentials. You can give Claude Code a work key and a personal sign-in, and choose one for each session. Sessions with different profiles can run at the same time without mixing credentials.

## The default profile

Each agent has one `default` profile. Where you choose a profile, it is shown by the agent's name, such as "Claude Code".

`default` uses the account and settings your CLI is already signed in with. It also inherits your shell's environment variables. You cannot rename or delete it. To use a separate key or endpoint, add a profile.

## Create a profile

1. Open **Profiles** at the left edge of the window.
2. Choose an agent and press **Add**.
3. Enter a **Name**. Use letters, digits, `-` and `_`, up to 40 characters. It cannot be the same as an agent's ID.
4. If you like, enter a **Display name**. This one can also use other scripts, such as Japanese.
5. Choose the **Authentication** and enter the key or other details.
6. Press **Save**.

After saving, check it with the **Connection test**. The new profile also appears on the new session screen.

## Types of authentication

| Authentication | What it uses | Good for |
|---|---|---|
| **CLI sign-in** | The account you signed in to the CLI with | Using a subscription |
| **Official API** | The vendor's API key | Using a key billed by use |
| **Custom provider** | A base URL and a key | Connecting to a gateway or another provider |

See [Custom providers](/docs/agents/custom-providers) for how to set up **Custom provider**. Agents you added from the ACP Registry or by a launch command can only use **CLI sign-in**.

## Use a separate config directory

Do this to keep the sign-in, settings and history apart from your usual CLI. The fields appear only for agents whose config directory can be changed. There are two ways.

- **Use a separate config directory for this profile:** Plyfold creates a directory for the profile. This is on by default for new profiles.
- **Existing config directory:** Uses a directory you already have, such as `~/.claude-work`. Start it with `~/` or write an absolute path. Entering one turns the switch above off.

How the directory is passed depends on the agent.

| Agent | Environment variable |
|---|---|
| Claude Code | `CLAUDE_CONFIG_DIR` |
| Codex | `CODEX_HOME` |
| OpenCode | `XDG_CONFIG_HOME` |
| Google Antigravity | `GEMINI_HOME` |

A profile with a key or a separate config directory does not inherit that agent's keys from your shell.

### Sign in with a second account

If you keep **CLI sign-in** and use a separate config directory, the profile starts out signed out. Sign in to the CLI with that directory first. This is an example for Claude Code on macOS and Linux:

```sh
CLAUDE_CONFIG_DIR=~/.claude-work claude
```

Once you are signed in, choose **CLI sign-in** under **Authentication** in the profile, and enter `~/.claude-work` under **Existing config directory**.

For a profile that uses your usual sign-in, turn the separate directory off and leave **Existing config directory** empty.

## Connection test

Save the profile, then press **Test**. Plyfold sends one short request. When it finishes, you see these results.

- **Reported model** and **Configured model**
- **Time to first text** and **Total from launch**
- The text of the **Reply**

> [!NOTE]
> The connection test calls the model for real, so it uses a small number of tokens.

If "The reported model differs from the configured model" appears, a gateway on the way may have swapped the model. The two cannot be compared for agents that do not report the model.

The test fails if it does not finish within 90 seconds. For an agent you use for the first time, that includes the download, so try again if it times out.

## Switch to another key at a limit

Under **When the key hits a limit**, choose another profile of the same agent. When a usage or rate limit stops a turn, Plyfold switches to that fallback profile and sends the same prompt again.

You can only choose profiles with an API key or a custom provider. Switching from one subscription to another may break the provider's terms, so it cannot be chosen.

- A session that has switched keeps using the fallback. It does not switch back by itself.
- A fallback can have a fallback of its own. The same profile is never tried twice for one prompt.
- The conversation carries over when both profiles use a separate config directory, or both use your usual config. If only one has a separate directory, the session may continue as a new conversation.

You cannot set a fallback on `default`. To switch from your usual sign-in, add a profile with **CLI sign-in** and no separate config directory, and set the fallback on that profile.

## Change and delete

**Replace a key:** Press **Replace** next to **API key**. Paste the new key and press **Save**. Keys are passed when the agent starts, so running sessions keep the old key until you restart them.

**Change how it is shown:** Edit **Display name** and press **Save**. **Name** is also used for the profile's own directory and for where its key is stored. If you only want to change how it looks, use **Display name**.

**Delete:** Press **Delete…** to show the confirmation button, such as **Delete (keeps 3 sessions)**. Press it to delete the profile. The records of sessions that used it are kept.

> [!WARNING]
> A deleted profile cannot be restored.

## Where keys are kept

Keys are kept in the credential store of your operating system: Keychain on macOS, Credential Manager on Windows and the Secret Service on Linux. The service name is `plyfold`, and the account name is `<profile>/<VARIABLE>`.

Keys reach the agent only as environment variables at launch. They are not in `config.toml` or the database. The screen shows only the last four characters.

The rest of a profile's settings are in `config.toml`.

## Related pages

- [Custom providers](/docs/agents/custom-providers)
- [Usage and limits](/docs/agents/usage-limits)
- [Keep work and personal keys apart](/docs/recipes/work-and-personal)
- [config.toml](/docs/reference/config)
