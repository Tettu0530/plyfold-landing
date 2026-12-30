---
title: Plugin permissions and safety
description: How to read the screen shown before an install, what each permission allows, what plugins cannot do, and how repository plugins are approved.
---

You can check what a plugin may do before you install it. After that, open its row in **Installed** on the Plugins screen to see the same items.

## The screen before an install

Opening a package shows a screen titled **Install (plugin name)**. Nothing has been added at this point. Press **Cancel** to stop.

| Item | What to look at |
| --- | --- |
| Version | The version to install. If the plugin is already installed, also the version it replaces |
| **Slash commands** | The name and description of each command it adds |
| **Providers** | The providers it adds, and the hosts they send requests to |
| **Themes** | A sample of the colors |
| **Runs at** | The moments when its hooks run |
| **Lists it reads** | Lists it reads from outside, such as issues |
| **Check results it reads** | The verification commands its reports read |
| **Context it breaks down** | The agents whose context it breaks down |
| **What it can do** | What its hooks and **Lists it reads** may do, and the hosts they connect to |

Reports and context breakdowns only read the text they are given and return a result. They cannot use the permissions described below.

If there is a problem with the package, you see **Could not open the package** and the reason. The plugin is not added.

## Permissions

| Shown as | What it allows |
| --- | --- |
| **Read the diff** | Read the names of the files changed in the session, and the number of lines added and removed. The contents of the files are not passed |
| **Run the repository's checks** | Run the **Verification commands** from the Repositories screen in the session's folder. A command that is not listed there cannot be run |
| **Send messages to the session** | Send a prompt to the session's agent |
| **Post notifications** | Post notifications through the operating system |
| **Connect to (host)** | Send HTTPS requests to that host |

> [!WARNING]
> A plugin with **Send messages to the session** starts turns of the agent. Those turns count toward your usage.

A plugin that shows **Before a merge (can stop it)** can stop a merge and give a reason. Text returned by a plugin that shows **Opening a pull request (can set its title and body)** is used for the pull requests Plyfold opens.

The output of a verification command is passed to the hook that ran it. If the plugin also declares a host, it can send what it read there. For a plugin from a source you do not know well, look at the combination of items under **What it can do**.

## What plugins cannot do

A plugin's scripts run in an isolated JavaScript environment (a sandbox) inside Plyfold. They cannot:

- Read or write files directly
- Do anything that is not in their permissions
- Connect to a host that is not declared. Redirects are not followed either
- Read the value of a saved key. Plyfold puts the key into the request
- Start native programs. The only commands they can run are the registered verification commands

Compute time and memory are limited too. The numbers are in the [Plugin reference](/docs/plugins/reference).

A slash command only sends text to the agent. The agent that receives it can still change files and run commands within your usual permission settings. Your [permission](/docs/sessions/permissions) settings apply to text sent by a plugin in the same way.

## Approve a repository's plugin

A plugin in a repository's `.plyfold/plugins/` is not used just because you cloned the repository. The **Installed** tab shows a shield icon, and the plugin's row shows **Needs approval**.

1. Open the row and check the commands and **What it can do**.
2. If you need to, read the files in the repository as well.
3. Press **Approve**.

The approval is saved for that combination of repository and plugin. If another repository has the same plugin, you need to check it there too.

If a plugin you installed has the same ID, yours is used. The repository's plugin shows **Your own is used**.

## When you are asked again

You approve the content of the files as they are at that moment. The plugin goes back to **Needs approval**, and is not used in the meantime, when any of these happens:

- A file in the folder changed, such as `plugin.json` or a script
- A file was added, removed or renamed
- A symbolic link in the folder points somewhere else

This includes changes made by `git pull` or by switching branches. Check the changes, then approve the plugin again.

Plugins you installed yourself have no such check. If you edit files in their folder, the edited files are used as they are.

## Notice when a hook fails

When a hook fails, the session shows a warning with the plugin's name, the moment it ran and the reason. The turn or the merge is not stopped.

Only the **Branch status** hook differs: its reason is shown in the plugin's row in the Git pane.

There is no screen with a history of runs that includes successful hooks. If you suspect a hook, turn **Run hooks** off and compare.

## Related pages

- [Use plugins](/docs/plugins/use)
- [Hooks](/docs/plugins/hooks)
- [Set up a repository](/docs/git/repository-setup)
- [Security and privacy](/docs/reference/security)
