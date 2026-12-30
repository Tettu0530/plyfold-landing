---
title: Use plugins
description: What plugins can add, how to install them, turn their hooks on and off, set their keys, and update or remove them.
---

A plugin is a folder that adds features to Plyfold. You manage plugins on the Plugins screen. To open it, press **Plugins**, the puzzle piece among the icons at the left edge of the window. Press <kbd>Esc</kbd>, or **Home** at the left edge, to go back.

## What plugins can add

| Addition | Where you use it |
| --- | --- |
| Slash commands | The list that appears when you type `/` in a session's message box |
| Providers | **Custom provider** in a profile |
| Themes | **Appearance** in Settings |
| Reports | Test counts and a list of failures, beside the check results in a comparison |
| Hooks | Steps that run at moments such as the end of a turn or before a merge |
| Lists of issues and other items | **From an issue** in a new session |
| Context breakdown | **Show breakdown**, which appears when you press the context usage |

One plugin may contain several of these.

## Install an official plugin

1. Open **Discover** on the Plugins screen. The official plugins are shown as cards.
2. Press **Install** on the plugin you want. Its package starts downloading.
3. Check what it adds, then press **Install** again.

Nothing is added until you press **Install** the second time. [Plugin permissions and safety](/docs/plugins/permissions) explains how to read that screen.

A downloaded package is used only if it matches the SHA-256 in the list. A plugin marked **Needs a newer Plyfold** can be installed after you update Plyfold.

The icon at the lower left of a card opens the plugin's source code.

## Install from a file

If someone gives you a file with the `.plyfold-plugin` extension, install it in one of these ways. Each of them shows a confirmation screen before anything is installed.

- **Manual install**: Press **Manual install** on the Plugins screen. Drop the file on the screen that opens, or press **Choose file**.
- **Drop**: Drop the file anywhere on the Plyfold window. Dropping it on the message box does not attach it.
- **Double-click**: Open the file from Finder or File Explorer. On Windows and Linux, the file is read only when opening it starts Plyfold. If Plyfold is already running, drop the file on the window.

If a plugin with the same ID is installed, you see the current version and the new one, as in **Replaces version 0.1.0 with 0.2.0**.

## Use plugins kept in a repository

A repository can also hold plugins, in `.plyfold/plugins/`. This suits a team that shares the same slash commands.

These plugins are not used until you approve their content. When **Installed** shows **Needs approval**, check the content and press **Approve**. The list covers the plugins of repositories that have a session in the sidebar.

Providers and themes come only from plugins you installed yourself. A repository's plugins do not add any.

## See your plugins

**Installed** lists one plugin per row. Press a row to see its slash commands, providers, **Runs at**, **What it can do**, **Keys** and more.

| Label | Meaning |
| --- | --- |
| No label | The plugin is ready to use |
| **Needs approval** | A repository's plugin whose content you have not approved yet |
| **Your own is used** | You also installed a plugin with the same ID, and that one is used |
| **Cannot load** | The plugin has a mistake. The reason is shown under the row |
| **Key not set** | At least one key has no value |

After you change files in a plugin's folder directly, press **Reload** at the upper right to update the list.

## Turn hooks off

The row of a plugin with hooks has a **Run hooks** switch. Turning it off stops only that plugin's hooks. Its slash commands and other features keep working. Press the switch again to turn the hooks back on.

There is no switch that disables a whole plugin for a while. Remove plugins you do not use.

## Set keys

A plugin that talks to an outside service may need a token, a webhook URL or something similar.

1. Open the plugin's row in **Installed**.
2. Press **Set** under **Keys** and paste the value. If there is a **Get one** link, it opens the page where you can get it.
3. Press **Save**.

The value is kept in the credential store of your operating system. After that, the screen shows only **Saved**. Press **Replace** to change the value, or the trash icon to delete it.

A provider's API key goes in a profile. See [Custom providers](/docs/agents/custom-providers).

## Update and remove

### Update

When an official plugin has a newer version, a button such as **Update to 0.2.0** appears on its card in **Discover** and on its row in **Installed**. Pressing it opens the same confirmation screen as installing. Plugins are not updated automatically.

To update a plugin you received as a file, install the file of the new version the same way. It replaces the old one, and the saved keys stay.

### Remove

Press the trash icon on the row in **Installed**, then choose **Remove (plugin name)**.

> [!WARNING]
> This deletes the plugin's folder and the keys saved for it. It cannot be undone.

If you remove a plugin that adds a provider, the profiles that use it stay. They lose the model list and usage. The names of those profiles are shown before you remove the plugin.

A repository's plugin has no remove button. Delete its folder from the repository.

## Related pages

- [Plugin permissions and safety](/docs/plugins/permissions)
- [Write your first plugin](/docs/plugins/first)
- [Custom providers](/docs/agents/custom-providers)
- [When a plugin does not work](/docs/plugins/troubleshooting)
