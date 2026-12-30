---
title: Set up your phone
description: Open Plyfold on your computer from your phone over Tailscale. Covers pairing, choosing what the phone may do, and adding computers.
---

Plyfold Remote lets you use Plyfold running on your computer from your phone or from another of your computers. It is in beta. It connects over your own private Tailscale network (your tailnet). You do not need a Plyfold account. Remote is off until you turn it on.

This page covers setting up a phone. To link computers, see [Link your computers](/docs/remote/computers).

## What you need

- A computer with Plyfold running. You cannot open it while the computer is asleep. Plyfold does not keep the computer from sleeping, so change the computer's settings if you need to.
- Tailscale on both the computer and the phone, signed in with the same account.
- MagicDNS and HTTPS certificates, enabled in your tailnet's settings.

On iPhone and iPad, use Plyfold from the icon you add to the Home Screen.

> [!NOTE]
> When you turn on **Remote**, your computer's Tailscale name is recorded in the public logs of HTTPS certificates. If the name is private, change it in Tailscale first.

## Start sharing on the computer

1. Open **Plyfold Remote** from the icons at the left edge and press **Turn on Remote**.
2. The first time, **Allow in Tailscale** may appear. Press it to open the Tailscale page and allow the connection there. The rest continues by itself.
3. Wait until **This computer** shows **Ready for your devices**. Preparing the certificate can take about a minute.

If **Needs your attention** appears, open **This computer**. **Setup** shows which step is stuck.

Plyfold sets up sharing in Tailscale (`tailscale serve`) for you. It also connects by itself the next time Plyfold starts. Only devices in your own tailnet can open it.

It uses port 443. If you already share something else on 443, it uses 8443 or 10443. Anything you already share yourself is not affected.

## Pair your phone

1. In **Plyfold Remote** on the computer, press **Add a device** and choose **Phone**.
2. Turn on Tailscale on the phone.
3. Scan the QR code on the computer with the phone.
4. From the browser's share button, choose **Add to Home Screen**.
5. Open Plyfold from the new icon on the Home Screen.
6. Under **Pair this phone** on the phone, enter the 6-digit code shown on the computer.
7. The computer switches to the approval screen. Check that it is your phone, and choose its access under **What this device may do**.
8. Press **Approve**.

Once you approve it, the phone's screen changes by itself. You can also approve it from the notifications on the computer. In that case its access is **Read-only**.

A code works once and expires after 10 minutes. It also stops working after five wrong tries. The time left is shown with the code. If it expires, press **Get a new code**. Pair further devices from **Add a device** too.

> [!NOTE]
> On iPhone, the Home Screen icon and the browser keep separate sign-ins. Add the page to the Home Screen before you pair.

## Choose what it may do

A device has one of three levels of access. **Read-only** is selected on the approval screen.

| Access | What it can do |
| --- | --- |
| **Read-only** | Read conversations and diffs, and see the progress of workflows. Get notifications. |
| **Read and write** | All of the above, plus start sessions, send messages, and answer permission requests and questions. |
| **Full access** | All of the above, plus commit, push, pull, create PRs and merge. |

To change it later, choose the device from the list in **Plyfold Remote**. The device's page also shows **Last connected** and whether it gets notifications. Phones paired in an earlier version keep the access they had.

A device with **Read and write** or more can run commands on your computer through the agent. Allow it only for your own devices. When you choose **Full access**, Plyfold asks you to confirm and warns that pushes and merges also reach other people. For the full list of what each level can do, see [Use Plyfold from your phone](/docs/remote/use).

## Add more computers

One phone can use several computers. You keep the one Home Screen icon you added first.

1. On the computer to add, open **Plyfold Remote** and turn on **Remote**.
2. Press **Add a device** to show a 6-digit code.
3. On the phone, open **Settings** and press **Add a computer**.
4. Choose it under **Found with Tailscale**, or enter its address.
5. Enter the code and press **Pair**.
6. On the computer you are adding, press **Approve** for the phone.

All the computers must be in the same tailnet and run Plyfold 0.31 or later. Access is set on each computer.

## Stop sharing

In **Plyfold Remote**, turn off **Remote** under **This computer**. Open connections end at once, and what Plyfold set up in Tailscale is removed. Your devices stay paired.

To stop only one device, choose it from the list and press **Unpair**.

## When it does not connect

| Problem | What to check |
| --- | --- |
| "Tailscale was not found." | Install it on the computer from **Get Tailscale** and sign in. Then press **Check again**. |
| "Tailscale is not connected." | Start Tailscale on the computer and sign in. |
| "Tailscale refused the setup." | Read the reason shown below it. Plyfold tries again every 30 seconds. On Linux, you may first need `sudo tailscale set --operator=$USER`. |
| The address does not open on the phone | Check that Tailscale is on, on both devices, that Plyfold is running, and that the computer is not asleep. |
| "The code is wrong or has expired." | Get a new code on the computer. |
| "Could not pair." | Check that Plyfold is running on the computer. |
| "Couldn’t connect." when you add a computer | Check that the other computer runs Plyfold 0.31 or later and that **Remote** is on. |
| "The versions of Plyfold don’t match." | Update Plyfold on all your computers. |
| "Cannot reach" and a computer's name | It reconnects by itself. To try at once, press **Reconnect**. Once connected, it also loads what it missed. |
| No notifications on iPhone | Open Plyfold from the Home Screen icon and turn notifications on. Also check that iOS settings allow them. |

## Related pages

- [Use Plyfold from your phone](/docs/remote/use)
- [Link your computers](/docs/remote/computers)
- [Remote and security](/docs/remote/security)
- [Troubleshooting](/docs/reference/troubleshooting)
