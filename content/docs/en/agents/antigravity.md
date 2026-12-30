---
title: Google Antigravity
description: Set up Antigravity for Plyfold, sign in with agy or use a key, choose modes, and move over from Gemini CLI.
---

## Get ready

Antigravity is available from the start. The program itself is downloaded from the ACP Registry when you start your first session with it. Meanwhile, the conversation shows "Downloading Google Antigravity".

The download is checked against the SHA-256 in the ACP Registry before it is used. The first start needs a network connection.

To use a Google account, install the Antigravity CLI (`agy`) too.

## Sign-in and keys

Open `agy` in a terminal and sign in once with your Google account.

```sh
agy
```

When the agent asks for a sign-in, Plyfold uses the saved one. If you are not signed in, your browser opens.

To use an API key, open **Profiles**, choose **Google Antigravity** and press **Add**.

| Authentication | Environment variable |
|---|---|
| **Official API** | `GEMINI_API_KEY` |
| **Custom provider** | `GEMINI_API_KEY` and `GOOGLE_GEMINI_BASE_URL` |

A profile with a key uses that key when the agent asks for a sign-in. Profiles that use a key or a separate config directory do not inherit `GEMINI_API_KEY` from your shell.

## Modes and models

Press <kbd>⇧</kbd><kbd>Tab</kbd> (<kbd>Shift</kbd><kbd>Tab</kbd> on Windows and Linux) in the message box to switch modes. The mode that edits files without asking is shown as **Accept edits**, and the mode that asks about nothing as **Bypass permissions**.

> [!WARNING]
> With **Bypass permissions**, commands run and files change without asking you.

Choose the model on the new session screen, or from the model name in the message box.

With Antigravity, Plyfold confirms that the model and mode you chose are in effect before it sends the first prompt. If the switch fails, the prompt stays in the queue. Choose the model or mode again, then send the queued prompt.

The **Model** field in the profile has no effect for Antigravity.

## Config directory

To use more than one Google account, give each profile its own config directory. When **Use a separate config directory for this profile** is on, a directory of its own is passed in `GEMINI_HOME`. The sign-in is saved in that directory too.

Your browser opens when you start the first session with the new profile. Sign in with the account you want to use.

## What it cannot do

- Side chat and forking a conversation are not available.
- Usage is shown only for the default profile, which uses the `agy` sign-in. It is not shown for profiles that use a key or a separate config directory.

## Files left out of the diff

When Antigravity starts, it writes `skills/system/run-workflow/` to the working folder. Plyfold adds it to the repository's `.git/info/exclude` to keep it out of the diff. Your `.gitignore` does not change.

## Move from Gemini CLI

Gemini CLI is no longer built in. Google is moving Gemini CLI users to Antigravity CLI. Since June 18, 2026, Gemini CLI cannot be used with free, Google AI Pro or Google AI Ultra sign-ins.

If you are starting now, use Antigravity.

1. Open `agy` in a terminal and sign in.
2. In a new Plyfold session, choose **Google Antigravity**.
3. If you used a Gemini API key, add an Antigravity profile and enter the same key.

To use your earlier Gemini CLI profiles and sessions again, add Gemini CLI under **Profiles** → **Add agents**. Your earlier profiles and sessions then become available.

## When something goes wrong

- **It stops at the download:** Check your network connection, then start the session again.
- **It keeps asking you to sign in:** Open `agy` in a terminal and check that you are signed in.
- **It runs with a different account:** Profiles without a separate config directory all use the same sign-in.
- **Usage does not appear:** Check that `agy` is on your `PATH`. Usage is also not shown when `GEMINI_API_KEY` is set in your shell.

## Related pages

- [Profiles](/docs/agents/profiles)
- [Add an agent](/docs/agents/add)
- [Usage and limits](/docs/agents/usage-limits)
