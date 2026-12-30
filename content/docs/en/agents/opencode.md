---
title: OpenCode
description: Set up OpenCode for Plyfold, sign in or use a key, choose modes and models, and keep config directories apart.
---

## Get ready

Plyfold does not download OpenCode. Install `opencode` first and put it on your `PATH`.

```sh
opencode --version
```

If the terminal shows a version, you are ready. Plyfold starts `opencode acp` for each session.

To use an `opencode` that is not on your `PATH`, enter a path such as `~/.opencode/bin/opencode` under **Launch command** in the profile. The `acp` argument is still added.

## Sign-in and keys

The `default` profile uses OpenCode's own sign-in and settings. Any model provider you have set up in `opencode` works in Plyfold too.

To use a key, open **Profiles**, choose **OpenCode** and press **Add**.

| Authentication | Variable that carries the key | Connects to |
|---|---|---|
| **Official API** | `OPENAI_API_KEY` | OpenAI |
| **Custom provider** | `OPENCODE_PROVIDER_KEY` | The base URL written to `opencode.json` in the profile's own directory |

**Official API** takes an OpenAI key. For other providers, set them up in `opencode` or use **Custom provider**.

Profiles that use a key or a separate config directory do not inherit `ANTHROPIC_API_KEY`, `OPENAI_API_KEY` or `GEMINI_API_KEY` from your shell.

## Modes

Press <kbd>⇧</kbd><kbd>Tab</kbd> (<kbd>Shift</kbd><kbd>Tab</kbd> on Windows and Linux) in the message box to switch modes. OpenCode's `build` is shown as **Build** and `plan` as **Plan**.

Side chats and reviews run in **Plan**.

## Model and effort

Press the model name in the message box to choose a model. If the model has effort levels, choose one in the same menu.

To start with the same model every time, enter its name under **Model** in the profile. How to write it depends on the authentication.

- **Custom provider:** Enter only the provider's name for the model. Plyfold registers it as `plyfold/<model>`.
- **Anything else:** Enter it as `<provider>/<model>`. Setting a model does not change which config directory the profile uses.

## Config directory

When **Use a separate config directory for this profile** is on, Plyfold passes a directory of its own in `XDG_CONFIG_HOME`. OpenCode reads `opencode/opencode.json` inside it.

Only the settings are separate. Providers you set up in your usual `~/.config/opencode` do not appear in this profile. Conversation records and logs stay in their usual place.

To use a directory you already have, enter a path such as `~/.config-work` under **Existing config directory**. Give the directory one level above the `opencode` folder.

When you choose **Custom provider**, Plyfold's own directory is always used. `opencode.json` is rewritten at every start, so direct edits to it are lost.

## Version and updates

Plyfold does not pin the OpenCode version. It runs the `opencode` on your `PATH`. Update OpenCode the way you usually do.

**Update to …** may appear on the `default` page in **Profiles**. If you press it, Plyfold starts the version from the ACP Registry instead. To go back to the `opencode` on your `PATH`, press **Reset**.

## When something goes wrong

- **It does not start:** Check that `opencode acp` works in a terminal. If it does but Plyfold cannot start it, enter the path to `opencode` under **Launch command**.
- **A provider you set up does not appear:** Check whether you are using a profile with a separate config directory.
- **Usage does not appear:** Only OpenCode Go limits can be shown. You need to be signed in to OpenCode Console, with a version of `opencode` that can report usage.

## Related pages

- [Profiles](/docs/agents/profiles)
- [Custom providers](/docs/agents/custom-providers)
- [Usage and limits](/docs/agents/usage-limits)
