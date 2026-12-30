---
title: Run without a window
description: How to install Plyfold Server on Linux and use it from a phone or another computer, with automatic start, approving devices, where keys are kept, and what it cannot do.
---

Plyfold Server is Plyfold without a window. Install it on a Linux machine of your own, and you can run sessions there from your [phone](/docs/remote/use) or a [linked computer](/docs/remote/computers). It is not a service run by Plyfold's makers. It connects through [Plyfold Remote](/docs/remote/setup), which is in beta.

On a Mac, use the app as usual.

## What you need

- Linux on x64 or ARM64, with glibc 2.35 or newer (such as Ubuntu 22.04, Debian 12 or Fedora 36). It needs no desktop and no root.
- `git` and the agents you want to use, signed in as the user the server runs as.
- [Tailscale](https://tailscale.com), signed in with the same account as your phone or computer. MagicDNS and HTTPS certificates must be enabled for your tailnet.

The user the server runs as has to be allowed to change what Tailscale shares (`tailscale serve`). Run this once:

```sh
sudo tailscale set --operator=$USER
```

## Install and start

Log in directly as the user the server will run as, for example over SSH. The service cannot be set up for a user you switched to with `su` or `sudo`.

```sh
curl -fsSL https://raw.githubusercontent.com/Tettu0530/plyfold/main/install.sh | sh -s -- server
plyfold server install
```

The first line checks the download against `SHA256SUMS.txt` and puts it in `~/.local/share/plyfold-server`, with a link in `~/.local/bin`.

The second line sets the server up as a systemd service of your user. It starts with the machine, and starts again after a crash. If another command is needed to keep it running after you log out, that command is shown.

To run it without the service, use `plyfold server run`. <kbd>Ctrl</kbd><kbd>C</kbd> stops it.

## Add a device

1. Run `plyfold server pair` in the server's terminal. It shows an address, a QR code and a 6-digit code.
2. On a phone, scan the QR code and add the page to the Home Screen. Open it from the new icon and enter the code. On a computer, choose **Add a device**, then **Computer**, and enter the address and the code.
3. The server's terminal asks whether to approve the device. Make sure it is yours before you answer.

The code alone lets nobody in. A device waits until you approve it. For a phone, you choose one of three levels of access, and full access is asked about twice.

| Command | What it does |
| --- | --- |
| `plyfold server status` | Shows how the server is reached and where keys are kept |
| `plyfold server devices` | Lists the devices |
| `plyfold server approve <id>` | Approves a waiting device, or changes a phone's access |
| `plyfold server remove <id>` | Unpairs a device |

[Set up your phone](/docs/remote/setup#choose-what-it-may-do) explains the levels of access.

## Add folders for the phone

When you start a session on a phone, it offers the folders that sessions have used before. Add a folder you have not used yet on the server.

```sh
plyfold server repo add <folder>
plyfold server repo list
plyfold server repo remove <folder>
```

If the Git settings of a repository run programs, you are asked whether to trust it before it is added. `remove` only takes the folder off the list. The folder itself stays.

## Set up profiles and keys

Write profiles and agents in [`config.toml`](/docs/reference/config) in the data folder, which is `~/.local/share/plyfold/` by default. Restart the server after you change it.

Store a key with this command. It asks for the value in the terminal and does not show what you type.

```sh
plyfold keys set work/ANTHROPIC_API_KEY
```

A linked computer cannot change the server's profiles or keys.

> [!WARNING]
> If the Secret Service does not work when the server starts, keys are saved in `keys/keys.json` in the data folder. This file is **not encrypted**. Other users cannot read it, but root, backups and programs that run as the same user can.

`plyfold server status` shows where keys are kept now. Once `keys.json` exists, it stays in use. To go back to the Secret Service, delete the keys in it.

## What a server cannot do

- **[Task queue](/docs/sessions/queue):** The app's window runs it. A server does not start tasks that are waiting.
- **Sharing a data folder:** Only one Plyfold at a time, app or server, can use a data folder. To run both on one machine, give the server another folder with `--state-dir`.

A phone cannot do the following. Use a linked computer or the server.

- Trust a repository. `plyfold server repo add` can do this too.
- Allow a command that is too long to show in full on the phone. The phone can only deny it.
- Raise a workflow's access to **Unrestricted**, or use side chats and reviewers.

## Update or stop it

You cannot update the server from inside the app. Run the first install line again, then restart the server. The earlier version keeps running until you do.

```sh
systemctl --user restart plyfold-server
```

> [!WARNING]
> A restart ends running agents, terminals and commands. Wait until the work is done.

To stop starting it automatically, run `plyfold server uninstall`. It stops the server and removes the service. Your sessions and settings stay.

## How it is protected

- The server listens only on `127.0.0.1`. From outside, only devices in your own tailnet reach it, through `tailscale serve`. It never uses `tailscale funnel`.
- Agents run as the same user as the server. An agent that may run any command could also read the key file. If that matters to you, run the server as a user of its own.
- The machine's Tailscale name is recorded in the public logs of HTTPS certificates.

[Remote and security](/docs/remote/security) covers Remote as a whole.

## If something goes wrong

Read the server's log with `journalctl --user -u plyfold-server -f`.

| Symptom | What to check |
| --- | --- |
| "Cannot reach this user's systemd." | Log in again directly as the user the server runs as, for example over SSH. Without systemd, use `plyfold server run`. |
| The server says that Tailscale is not connected | Start Tailscale on the server and sign in. |
| The server says that Tailscale refused the setup | Make sure you ran `sudo tailscale set --operator=$USER`. The server keeps trying. |
| "Another running Plyfold uses this folder" | Quit the other Plyfold, or choose another folder with `--state-dir`. |
| "The code has expired." | Run `plyfold server pair` again. A code is valid for 10 minutes. |
| The phone does not offer the folder you want | Run `plyfold server repo add` on the server. |
| A change to `config.toml` has no effect | Restart the server. |

## Related pages

- [Set up your phone](/docs/remote/setup)
- [Link your computers](/docs/remote/computers)
- [Remote and security](/docs/remote/security)
- [config.toml](/docs/reference/config)
