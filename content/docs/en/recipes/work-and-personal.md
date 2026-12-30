---
title: Keep work and personal keys apart
description: Split one agent into work and personal profiles so that you don't mix up which key is used and who is billed.
---

If you use both a company API key and a personal subscription, it gets hard to tell which one a session is running on. With separate profiles, all you do is choose one when you start a session.

## Decide how to split them

This example splits Claude Code into two.

| Profile | Authentication | Used for |
|---|---|---|
| The default one | CLI sign-in | Personal development |
| `work` | Official API key | Company repositories |

## 1. Create the work profile

1. Open **Profiles** from the icon at the left edge of the screen.
2. Choose Claude Code and press **Add**.
3. Enter `work` in **Name**. Set **Display name** to something you can recognize in a list.
4. Choose **Official API** in **Authentication** and paste the company key.
5. Turn on **Use a separate config directory for this profile**.
6. Save, then press **Test** in **Connection test**.

With a separate config folder, the login and history don't mix with those you normally use in the CLI. A profile with its own key also isn't given any personal key set in your shell's environment variables.

> [!NOTE]
> Keys are stored in the credential store of your operating system. The full key is never shown on screen.

## 2. Prevent overuse

The profile screen has **Daily usage limits**, which you can set in tokens or cost. See how much you have used under **Usage** on the same screen.

You can also choose a profile in **When the key hits a limit**, for when the limit is reached. Only profiles for the same agent that use an API key or a custom provider can be chosen.

## 3. Prevent mix-ups

- In Settings, use **Profile for new sessions** to decide which profile is always selected first.
- Before you start a session, check what is shown in the **Profile** row below the message box.
- If you notice partway through, you can pass the session to another profile with **Hand over…** in the session's menu.

> [!WARNING]
> Handing over gives the work so far to the new profile's agent. Check your company's rules on whether its code may be handled under a personal contract.

## Related pages

- [Profiles](/docs/agents/profiles)
- [Usage and limits](/docs/agents/usage-limits)
- [Security and privacy](/docs/reference/security)
