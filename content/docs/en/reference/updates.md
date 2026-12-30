---
title: Update and uninstall
description: How to update in the app or by hand, how the files are signed, what to know before going back to an older version, and how to remove the app.
---

## Update in the app

Plyfold checks for a new version shortly after it starts and every 6 hours after that. It never downloads one automatically.

1. When there is a new version, the sidebar shows **Download** with the version number. Press it.
2. When the download is done, you see "Restart Plyfold?".
3. Press **Restart** to apply the update and start Plyfold again.

If you do not want to restart right away, choose one of these.

- **Later**: the update is not applied yet. You can open the restart screen again at any time from the notice in the sidebar.
- **Update on next launch**: the next time you start Plyfold, it is the new version. On Windows, the update is applied when you close the window.

If you restart while a session is working, its agent stops partway. Wait for the turn to end before you restart.

To check yourself, press **Check for updates** under **Updates** in Settings → **Info**.

## Formats that update in the app

Files for updating in the app are provided in these formats.

| OS | Format |
| --- | --- |
| macOS | `Plyfold.app` |
| Windows | `-setup.exe` |
| Linux | AppImage |

If you installed the `.deb` on Linux, you cannot update in the app. Use the steps below.

[Plyfold Server](/docs/remote/server#update-or-stop-it) cannot be updated in the app either.

## Update by hand

Run the same command you first installed with. It downloads the latest version, verifies the checksum and installs it again.

On macOS and Linux, run it in a terminal.

```bash
curl -fsSL https://raw.githubusercontent.com/Tettu0530/plyfold/main/install.sh | sh
```

On Windows, run it in PowerShell.

```powershell
irm https://raw.githubusercontent.com/Tettu0530/plyfold/main/install.ps1 | iex
```

You can also download a file from the [releases page](https://github.com/Tettu0530/plyfold/releases) and install it.

## How the files are signed

When you update in the app, the signature of the downloaded file is verified before it is applied. A file whose signature does not match is not used.

Separately, there are signatures that operating systems use to verify the publisher. The files do not have these yet, so what your operating system does depends on how you install.

- Installed with the install command, the app opens without being blocked.
- For a file downloaded in a browser, the operating system shows a warning the first time you open it. How to open it is in the release notes of that version.

To check that a downloaded file is correct, compare it with `SHA256SUMS.txt` on the releases page.

## Go back to an older version

Files of older versions are on the releases page. Check these points before you go back.

- During 0.x, the formats of `config.toml`, `settings.json` and the database may change between versions.
- The database is converted to the new format when you start a new version. There is no feature to convert it back.

If you copy the data folder before you update, you can use the data from that time when you go back. For how to copy it, see [Where settings and data are kept](/docs/reference/data).

> [!WARNING]
> When you go back to a copied data folder, sessions and settings from after the copy are lost.

## Uninstall

The app is stored separately from your settings and session data. To delete the data as well, follow [the steps to delete all data](/docs/reference/data) before you remove the app.

If you used Remote, open **Plyfold Remote** at the left edge before you quit Plyfold, and turn off **Remote** under **This computer**. This also removes what Plyfold added to Tailscale's settings.

Quit Plyfold, then remove the app the usual way for your operating system. On macOS, move `Plyfold.app` from the Applications folder to the Trash. If you installed the AppImage, delete that file.

## Related pages

- [Install](/docs/install)
- [Where settings and data are kept](/docs/reference/data)
- [Troubleshooting](/docs/reference/troubleshooting)
