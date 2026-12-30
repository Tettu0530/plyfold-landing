---
title: Usage and limits
description: Read your subscription usage, resume or switch keys when a limit stops a turn, and set daily limits for each profile.
---

## See your usage

The usage button is on the left of the bar at the bottom of the window. Press it to open the **Usage** list, which shows the following for each profile.

- The limit's window (such as **5 hours** or **Weekly**) and the share used
- The time left, under **Resets in**
- A vertical line that marks how much of the time has passed

If the bar reaches past the vertical line, you are using the limit faster than time is passing. The color changes when 80% or more is used, and again at 100%.

Press **Other limits: 2** (the number varies) to see the rest, such as limits for each model.

Once usage has been read, the bottom bar also shows the share for the profile of the open tab. Choose which window it shows under Settings → **Appearance** → **Usage limit window**. The default is **Lower**, which shows whichever of the 5-hour and weekly limits has less left.

## Profiles that can show usage

| Agent | Limits shown | Condition |
|---|---|---|
| Claude Code | 5 hours, weekly, and weekly for Opus and Sonnet | `claude` is signed in with a subscription |
| Codex | The windows Codex returns | `codex` is signed in with a ChatGPT account |
| OpenCode | 5 hours, weekly and monthly | You have OpenCode Go and are signed in to OpenCode Console |
| Google Antigravity | 5 hours and weekly for each group of models | The default profile, signed in with `agy` |

In every case the CLI must be on your `PATH`. Plyfold asks the CLI for the usage and never reads its sign-in data.

Profiles with an API key have no subscription limits. The exception is a profile that uses a [provider plugin](/docs/agents/custom-providers) with usage support.

## When usage is read

Usage is read only at these times. It is never read on a schedule in the background.

- When you open the **Usage** list. A profile read less than five minutes ago is not read again.
- When you press **Refresh**.
- When you open a profile on the **Profiles** screen.

The values are from the last time they were read. **Updated** shows when that was.

## When you hit a limit

When a limit stops a turn, Plyfold tries to continue in this order.

1. If the profile has a fallback under **When the key hits a limit**, it switches and sends the same prompt again right away.
2. If not, it waits until the limit lifts, then resumes automatically with the same key.

See [Profiles](/docs/agents/profiles) for how to set a fallback.

### Automatic resume

While it waits, the time it will resume is shown above the message box.

- Press **Resume now** to send again without waiting.
- Press the × button (**Cancel the automatic resume**) to stop waiting.
- Sending a new prompt or stopping the session also cancels the wait.

The time is read from the agent's message, and the prompt is sent 30 seconds after it. If the time is not known, Plyfold tries after 30 minutes, or after 90 seconds for a per-minute limit.

If the same prompt still hits the limit after six waits, Plyfold stops resuming it. Side chats are not resumed automatically.

Keep Plyfold open for this to work. Quitting the app drops the scheduled resume. If the computer was asleep, the prompt is sent after it wakes.

Automatic resume is on by default. Turn it off with Settings → **Sessions** → **Resume when a limit lifts**. Turning it off also cancels any scheduled resume.

You also get a notification that a limit stopped the turn when the app is in the background. Turn these notifications on or off with Settings → **General** → **When something needs you**.

## Set a daily limit

To avoid overuse, you can set a daily limit for each profile. Open the profile in **Profiles** and find **Daily usage limits**. Enter the values and press **Save limits**. You can set them on `default` too.

- **Tokens:** The total of input and output.
- **Cost:** An amount and a three-letter currency code such as `USD`.

To remove a limit, clear the field and save.

Once the limit is reached, the next turn does not start. If the profile has a fallback, Plyfold switches to it and sends the prompt there. Counting starts at midnight each day, by your computer's clock.

A running turn is not stopped partway, so a single turn can go over the limit. If an agent does not report tokens or cost, that use cannot be counted.

## See what you used in Plyfold

When you choose an agent in **Profiles**, **Usage** appears above the list. Switch between **Today**, **This week** and **This month** to see input tokens, output tokens and cost for each profile.

These numbers come from Plyfold's own records. Use from elsewhere, such as a terminal, is not included.

## When usage does not appear

- **"Not signed in":** Open the CLI in a terminal and sign in. For a profile with a separate config directory, sign in with that directory.
- **"Not available":** Check that the CLI is on your `PATH` and is not an old version. This also appears when the CLI does not answer within 25 seconds, or when there are no limits to show. For a provider from a plugin, the reason is shown too.
- **"Billed by use":** You are on a plan where you pay for what you use. It has no limits per window.
- **You fixed it but nothing changes:** Press **Refresh**. A failed result is also not read again for five minutes.

## Related pages

- [Profiles](/docs/agents/profiles)
- [Custom providers](/docs/agents/custom-providers)
- [Needs you and notifications](/docs/sessions/needs-you)
