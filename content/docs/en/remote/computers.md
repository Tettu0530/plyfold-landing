---
title: Link your computers
description: Link two of your computers to work with the other one's sessions in your own Plyfold, and hand work over to it.
---

When you link two computers with Plyfold Remote, each shows the other's sessions in its sidebar. Plyfold Remote is in beta and off by default.

> [!WARNING]
> Linked computers can do everything on each other, terminals included. Link only computers that are yours alone.

## What you need

- Tailscale on both computers, signed in with the same account. MagicDNS and HTTPS certificates must also be enabled in your tailnet's settings.
- The same version of Plyfold on both. Linking needs 0.33.1 or later. Computers you linked with an earlier version stay linked after the update.
- Plyfold running on both, with neither computer asleep.

## Link them

Here, "this computer" is the one you start from, and "the other computer" is the one you link to.

1. On both computers, open **Plyfold Remote** from the icons at the left edge and press **Turn on Remote**. If Tailscale needs your permission the first time, follow the steps on screen.
2. On this computer, press **Add a device** and choose **Computer**.
3. Choose the other computer from the list under **Choose a computer**.
4. On the other computer, also open **Add a device** → **Computer**. Under **Adding from the other computer**, press **Get a code**.
5. Enter the 6-digit code from the other computer on this computer and press **Connect**.
6. A request from this computer appears on the other one, in **Plyfold Remote** or in its notifications. Check that it is your computer, then press **Approve**.
7. When this computer shows "Connected to" and the other computer's name, press **Done**.

One approval links both ways.

If the other computer is not in the list, press **Enter an address**. Enter the address shown under **This computer** in **Plyfold Remote** on the other computer, and press **Next**.

## What you can do

The other computer's sessions are listed under its name in the sidebar. They open in the same panes as your own, with the conversation, files, Git and terminals. You can also answer their permission requests and allow setup commands.

To start a session on the other computer, press the + beside its name in the sidebar. You can also choose it in the **Computer** row on the new session screen.

The following belong to each computer, and the other one cannot change them.

- Profiles and API keys
- Plugins
- Settings
- Paired devices
- Plyfold updates

To call the other computer something else, right-click its name in the sidebar, or use the pencil button on its page in **Plyfold Remote**. Only this computer uses that name, and it is also the name you use with `@`.

## Hand over work with `@`

In a coding session, type `@` and choose the other computer. The agent hands the work to it.

```text
@mac-studio run the benchmarks
```

The work runs in a new session on the other computer. When it finishes, the answer comes back to your session.

### Which profile is used

The other computer uses its profile with the same name as your session's profile. If there is none, it uses a profile of the same agent. To choose another, type `-` after the name and pick it, as in `@mac-studio-Codex`.

### What it may do

- Work goes to the other computer only when you name it with `@`. Each mention allows one piece of work.
- By default, it can edit files in a worktree on the other computer. It cannot run commands.
- Tests and builds need full access. When the agent asks for full access, you are asked on this computer before the work starts. You are not asked if your session is in a mode that runs commands without asking.

### Where the work starts

It uses the repository on the other computer with the same `origin`. If either one has no `origin`, it uses the repository with the same folder name. Start a session in that repository on the other computer once beforehand.

The work starts from the commit that the repository's folder there has checked out. Uncommitted changes and commits you have not pushed from this computer are not included. Plyfold pushes and fetches nothing for you, so bring the changes it needs into the repository there first.

The result names the commit the work started from. The branch with the work stays on the other computer.

## While they are linked

- Keep Plyfold's main window open on the other computer, and do not let the computer sleep.
- If the connection drops, agents on the other computer keep working. Once it is back, the conversation is complete again, including what happened in between.
- Terminals and `!` commands you started from this computer end when the connection drops.
- If you quit Plyfold on this computer while handed-over work is running, the answer does not arrive by itself. Open the session under the other computer in the sidebar to read it.
- If you update Plyfold on only one computer, the two stop working together until the other has the same version.

## Unlink them

1. On either computer, open **Plyfold Remote**.
2. Choose the other computer from the **Computers** list.
3. Press **Unpair** and confirm.

Unlinking on one also unlinks the other. If the other computer is off, for example, unlink it there in the same way too. To link them again, you need a code and an approval.

## When something goes wrong

| Problem | What to check |
| --- | --- |
| "No other computer is connected to Tailscale." | Check that Tailscale is on, on the other computer, and signed in with the same account. |
| The list shows **No answer** | Check that Plyfold is running on the other computer and that **Remote** is on. |
| The list shows **Needs an update** | Put the same version of Plyfold on both. |
| "Waiting for approval on the other computer" | Press **Approve** on the other computer, in **Plyfold Remote** or in its notifications. |
| The other computer's name and "refused the request." | **Refuse** was pressed on the other computer. To link them, start again. |
| **Not connected** | Check that the other computer is awake and Plyfold is open there. It connects by itself. |
| "Update Plyfold on this computer" | Update Plyfold on this computer. |
| "Update Plyfold on that computer" | Update Plyfold on the other computer. |
| Work handed over with `@` cannot find the repository on the other computer | Start a session in that repository on the other computer once. |

## Related pages

- [Set up your phone](/docs/remote/setup)
- [Run without a window](/docs/remote/server)
- [Remote and security](/docs/remote/security)
- [Ask other agents](/docs/sessions/ask-agents)
- [Update and uninstall](/docs/reference/updates)
