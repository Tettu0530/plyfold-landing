---
title: Remote and security
description: What leaves your computer when you use Plyfold Remote, how the connection is protected, and what to do if you lose your phone.
---

## What leaves your computer

Nothing you send through Plyfold Remote goes to Plyfold's makers. This is what leaves your computer.

| What | Where it goes | Who can see it |
| --- | --- | --- |
| Conversations and diffs you open on the phone | Your own phone | Travels over your Tailscale network (tailnet), encrypted between your devices. |
| Traffic with a linked computer | Your other computer | Travels over the same tailnet. |
| Notifications | The push service of Apple, Google, Mozilla or Microsoft | The session's title and what happened, encrypted for your device. The service can see when it was sent and to which device, but cannot read what it says. |
| Information for connecting your devices | Tailscale | Tailscale's servers coordinate the connection. |
| Your computer's name in the tailnet | Public logs of HTTPS certificates | Anyone can see it. |

If you do not want your computer's name to be public, change it in Tailscale before you turn on **Remote**.

## How the connection is protected

- The server for phones listens only inside the computer (`127.0.0.1`). Connections from outside come through Tailscale.
- It answers only requests for this computer's own tailnet name, and refuses those from other websites.
- Being in the same tailnet is not enough. A device needs a 6-digit code and an approval on the computer.
- The sign-in is kept in a cookie that scripts on the page cannot read. The computer stores only its hash.
- You choose a phone's access when you approve it. **Read-only** is selected at first.
- The token for getting in to a linked computer is kept in the credential store of your operating system.
- When [Plyfold Server](/docs/remote/server) cannot use the Secret Service, API keys are saved in a file in the data folder. That file is not encrypted.
- Two computers link only within the same tailnet, and only after each has proved to the other that it knows the code. The code itself is never sent. A computer you add can get in to this one only after the link is saved.
- Plyfold never uses an address you have opened to the internet with `tailscale funnel`.

With several computers, the phone still connects to each one directly. No computer passes on what another one says. Pairing with a code, approval and access are separate for each computer.

The phone keeps the last list of sessions from each computer. The list has titles and similar details, but no conversations. Removing a computer in **Settings** on the phone deletes its list too.

## What each level of access means

A **Read and write** device can give the agent instructions and answer permission requests. That is as good as running commands on your computer.

A **Full access** device can also commit, push, pull, create PRs and merge. Pushes and merges also reach the other people who use the repository.

- Allow **Read and write** and **Full access** only for devices you own.
- Leave a device that only needs to look at **Read-only**.
- Keep a screen lock on your phone. Anyone who can unlock it can do everything you allowed that device to do.

Linked computers do not have these three levels. They can do everything on each other, terminals included. Link only computers that are yours alone.

To find devices you have not used lately, choose a device in **Plyfold Remote** and look at **Last connected**.

## Unpair a device

1. On the computer, open **Plyfold Remote** from the icons at the left edge.
2. Choose the device from the list.
3. Press **Unpair** and confirm.

Its open connections end at once. To use it again, pair it from the beginning.

To stop connections from all devices, turn off **Remote** under **This computer**.

## If you lose your phone

1. In Plyfold on the computer, press **Unpair** for the lost device. If it is paired with several computers, unpair it on all of them.
2. In the Tailscale admin console, remove the device from your tailnet.

An unpaired device cannot open Plyfold. Once it is also removed from the tailnet, it can no longer reach your computer.

## Related pages

- [Set up your phone](/docs/remote/setup)
- [Use Plyfold from your phone](/docs/remote/use)
- [Link your computers](/docs/remote/computers)
- [Security and privacy](/docs/reference/security)
