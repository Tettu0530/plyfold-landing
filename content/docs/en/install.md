---
title: Install
description: How to install Plyfold on macOS, Windows and Linux, and what to have ready before you start.
---

You can install Plyfold with one command, or download a file and install it yourself. If you are not sure, use the command. After that, you can [update inside the app](/docs/reference/updates).

## What you need

- **Agent CLIs.** Only the ones you want to use. Log in to each one, or have an API key ready.
- **[Node.js](https://nodejs.org).** Claude Code and Codex start with `npx`, which comes with Node.js.
- **Git.** Used for worktrees, diffs and parallel comparisons.
- **[GitHub CLI](https://cli.github.com) (`gh`).** Used to create PRs in the app and to choose your own GitHub repositories from a list.

What each agent needs beforehand is listed in [Supported agents](/docs/agents/overview).

## macOS

Run this in a terminal. It works on both Apple silicon and Intel.

```sh
curl -fsSL https://raw.githubusercontent.com/Tettu0530/plyfold/main/install.sh | sh
```

`Plyfold.app` goes into Applications. If that folder is not writable, it goes into `Applications` in your home folder.

## Windows

Windows 10 and 11 (x64) are supported. Run this in PowerShell.

```powershell
irm https://raw.githubusercontent.com/Tettu0530/plyfold/main/install.ps1 | iex
```

Plyfold is installed for the current user, so you don't need administrator rights. Start it from the Start menu.

## Linux (preview)

x64 (x86_64) is supported. The command is the same as on macOS.

```sh
curl -fsSL https://raw.githubusercontent.com/Tettu0530/plyfold/main/install.sh | sh
```

The script installs the `.deb` if `apt` is available, and an AppImage otherwise. For the `.deb`, you are asked for your `sudo` password.

API keys are stored in a Secret Service such as GNOME Keyring or KWallet.

For an ARM64 machine or a server without a desktop, install [Plyfold Server](/docs/remote/server), which runs without a window.

## Download a file and install it

Choose the file for your operating system from the [releases page](https://github.com/Tettu0530/plyfold/releases).

| OS | File |
|---|---|
| macOS (Apple silicon and Intel) | `Plyfold_<version>_universal.dmg` |
| Windows 10/11 (x64) | `Plyfold_<version>_x64-setup.exe` or `.msi` |
| Linux (x64) | `Plyfold_<version>_amd64.deb` or `.AppImage` |

The builds are not signed yet. If you download one in a browser, the operating system warns you the first time you open it.

- **macOS**: When the warning appears, press **Done**. Then open **Privacy & Security** in **System Settings** and choose **Open Anyway**.
- **Windows**: When SmartScreen appears, press **More info** and choose **Run anyway**.
- **Linux**: Install the `.deb` with `sudo apt install ./Plyfold_*.deb`. Make the AppImage executable with `chmod +x`, then open it.

This warning does not appear if you install with the command. The script also checks the downloaded file against the release's `SHA256SUMS.txt` and stops if they don't match.

## Choose a version or location

The scripts read these environment variables.

| Variable | OS | Meaning |
|---|---|---|
| `PLYFOLD_VERSION` | All | The version to install instead of the latest (for example, `0.34.0`) |
| `PLYFOLD_INSTALL_DIR` | macOS, Linux (AppImage, Plyfold Server) | Where to install |
| `PLYFOLD_LINUX_FORMAT` | Linux | `deb` or `appimage` |

```sh
curl -fsSL https://raw.githubusercontent.com/Tettu0530/plyfold/main/install.sh | PLYFOLD_VERSION=0.34.0 sh
```

> [!WARNING]
> If you go back to an older version after using a newer one, the format of your settings or database may not match. Back up the folder described in [Where settings and data are kept](/docs/reference/data) first.

## If something goes wrong

- **"Plyfold is running" appears.** The app can't be replaced while it is running. Quit Plyfold and run the command again.
- **"cannot reach GitHub" or "download failed" appears.** Check your network and proxy settings.
- **"checksum mismatch" appears.** The download may have been corrupted. If it happens again on a second try, don't install it, and [report it](https://github.com/Tettu0530/plyfold/issues).

Other symptoms are covered in [Troubleshooting](/docs/reference/troubleshooting).

## Related pages

- [Your first session](/docs/first-session)
- [Supported agents](/docs/agents/overview)
- [Update and uninstall](/docs/reference/updates)
