---
title: Troubleshooting
description: What to check and how to fix it, by symptom, such as an agent that does not start, a worktree or PR that cannot be made, or missing usage.
---

Search this page for the words you see on screen to find the right section.

## Starting agents and signing in

### An agent does not start

When you see "Cannot start the agent", read the details that follow and "Last stderr output". Then check what the agent needs.

| Agent | What it needs |
| --- | --- |
| Claude Code, Codex | `npx`, which comes with Node.js |
| OpenCode | `opencode` available on `PATH` |
| Antigravity | An internet connection for the first download |

Run `npx --version` or `opencode --version` in a terminal to see whether it works.

If you have changed the start command, press **Reset** under **Launch** in the profile. Then check it with **Connection test**. The test sends one short request, so it uses a little of your usage.

When you see "timed out after … seconds", check your internet connection and try again. `npx` downloads the adapter the first time it is used.

### You are asked to sign in

A default profile uses the sign-in of the agent CLI as it is. Start the CLI in a terminal, sign in, and start the session again. For Antigravity, start `agy` in a terminal and sign in.

A profile with a separate configuration folder has a separate sign-in. Even if you are signed in to your usual CLI, sign in again for that profile. For details, see [Profiles](/docs/agents/profiles).

### An API key cannot be read

| Message | How to fix it |
| --- | --- |
| "Not found in the OS credential store" | Enter the key again on the profile screen. This also appears after you move your settings from another computer. |
| "The environment variable is not set" | Set the variable named with `env:` in `config.toml`, then restart Plyfold. |
| "Cannot save the key: a Secret Service (GNOME Keyring, KWallet) needs to be running" | On Linux, start a Secret Service such as GNOME Keyring or KWallet, then save again. |

## Worktrees and setup

### A worktree cannot be made

| Message | How to fix it |
| --- | --- |
| "… is not a git repository" | Choose a git repository. Or work directly in the folder, without a worktree. |
| "This repository has no commits, so Plyfold cannot create a worktree" | Make the first commit. Or turn the worktree off. |
| "The start branch … was not found" | Choose another branch. |
| "Cannot run git" | Run `git --version` in a terminal to check that git is installed. |
| "The folder of the worktree … is gone, but git still lists it" | Run `git worktree prune` in the original repository, then open the session again. |
| "The .git of the worktree … has been changed, so Plyfold does not run git in it" | Find out what changed the `.git` of that worktree. Copy the files you need to another place and continue in a new session. |

### The setup script fails

When you see something like "The setup script failed" or "Setup command 1/2 failed", look for the cause in the output shown with it. You can still use the session.

After you correct the setup commands in `.plyfold.yaml`, choose **Rerun setup** from the session's menu. A setup script corrected on the Repositories screen is used from the next worktree on. Setup that has not finished in 15 minutes is stopped.

When you see "Cannot read .plyfold.yaml", check the file for mistakes and correct them. For the format, see [Set up a repository](/docs/git/repository-setup).

### You are asked whether to run setup commands on a PR's files

"Run the setup commands on pull request #…?" appears when you start from a fork's pull request (PR). The commands run files from the PR on your computer, so check the changes first. If they are fine, press **Run this time**. If you do not want to run them, press **Skip**. Your answer is not remembered, and you are asked again in the next session.

### "Trust this repository?" appears

This appears when a repository's Git settings or hooks run programs on your computer. Look at **Programs found**, and if you recognize them, press **Trust repository**. You are normally asked once for each repository ([when you are asked again](/docs/git/repository-setup#trust-a-repository)).

You cannot trust a repository from a phone. If the phone tells you about it, choose that folder in Plyfold on your computer.

### A repository cannot be cloned from GitHub

Private repositories use the Git sign-in or SSH key on your computer. If you are refused, run these commands in a terminal and try again.

```bash
gh auth login
gh auth setup-git
```

## PRs and merging

### A PR cannot be made

Plyfold uses the GitHub CLI (`gh`) to open PRs.

| Message | How to fix it |
| --- | --- |
| "gh (GitHub CLI) was not found" | Install the [GitHub CLI](https://cli.github.com) and run `gh auth login`. |
| "gh is not signed in to …" | Run `gh auth login --hostname <hostname>` with the hostname shown on screen. |
| "Could not look up the PR" | Fix the reason that follows, then press **Check again**. |
| "This repository has no origin remote" | Add a remote with `git remote add origin <URL>`. |
| "No commits for a PR" | Commit your changes. |
| "There are uncommitted changes" | Commit them first. |
| "Not on a branch, so there is nothing to push or open a PR for" | Switch to a branch. |
| "Could not create the PR (the branch was pushed)" | Fix the cause shown after it, then create the PR again. The branch is already pushed to GitHub. |

### A merge does not go through

When you see "The original folder has … checked out, so nothing was merged", switch the original folder to the branch you are merging into.

When you see "Could not merge into …", the changes conflicted, or the original repository has uncommitted changes. The original repository is back as it was before the merge. Commit the changes in the original repository, or have the agent bring in the changes of the branch you are merging into, then merge again.

## Usage and limits

### Usage is not shown

| Message | What it means and how to fix it |
| --- | --- |
| "Not signed in" | Sign in to the agent CLI in a terminal, then press **Refresh**. |
| "Could not read usage limits" | Check that the CLI is installed, up to date and signed in. |
| "Usage limits aren’t available for this profile" | Shown for setups whose limits cannot be read, such as profiles that use an API key. There is nothing to fix. |

To see the latest numbers, open the usage list and press **Refresh**.

### Stopped by a usage limit

When you see "Hit a usage limit", the session resumes automatically at the time shown. To try without waiting, press **Resume now**. To call it off, press **Cancel the automatic resume**. For how to switch to another profile, see [Usage and limits](/docs/agents/usage-limits).

When you see "… reached its daily limit of … tokens", you have reached the daily limit set in the profile. Wait until the next day, or change the limit on the profile screen.

## Conversations and responses

### "Stalled" appears

Nothing has arrived from the agent for the time you set (2 minutes by default). Plyfold has not stopped the agent, so it may only be running a command that takes long.

1. Wait a while. When a response arrives, the notice goes away by itself.
2. If nothing moves, press **Stop**. The shortcut is <kbd>⌘</kbd><kbd>.</kbd> (<kbd>Ctrl</kbd><kbd>.</kbd> on Windows and Linux).
3. If stopping does not help, right-click the session in the sidebar and choose **Restart agent**. The conversation stays.

If you often use commands that take long, raise **Mark as stalled after** in Settings → **Sessions**.

### The conversation does not continue from before

When you see "a new session was created", the agent could not open the earlier conversation. It is still on your screen, but the agent does not have its contents. Tell the agent again what it needs to know.

This happens when the agent CLI's own record of the conversation is gone, or when the agent has no way to reopen conversations.

### An MCP server does not work

When you see "MCP server “…” was not passed", read the reason that follows.

- If the command was not found, give its absolute path or put it on `PATH`.
- If the credentials are not registered, enter the secret value again in Settings → **MCP** or on the profile screen.
- If the agent does not support the transport, use a server with another transport.

After fixing it, start a new session or open the session again.

## Installing and updating

### Your operating system blocks the installation

For a file downloaded in a browser, the operating system shows a warning the first time you open it. The files do not yet have the signature that operating systems use to verify the publisher.

If you install again with the command in [Install](/docs/install), the warning does not appear. To use the downloaded file, open it with the steps in the release notes of that version. On macOS, you can choose **Open Anyway** after the warning.

### Updating fails

- If you see "Could not check" or "Could not download the update", check your internet connection and try again.
- If you see "Could not apply the update", install it again with the steps to [update by hand](/docs/reference/updates). Your settings and sessions stay.
- If you installed the `.deb` on Linux, you cannot update in the app. Update by hand.

### "Another running Plyfold uses this folder" appears

Only one Plyfold at a time can use a data folder. Quit the one that was already running, then open it again. If [Plyfold Server](/docs/remote/server) runs on the same machine, give the server another folder with `--state-dir` to use both.

## If nothing helps

Use **Report an issue** in Settings → **Info** to open an issue on GitHub. Write the version of Plyfold, your operating system, the kind of agent and the words shown on screen. Do not include API keys or parts of conversations you do not want to make public.

If it may be a vulnerability, do not write it in a public issue. Follow the steps in [Security and privacy](/docs/reference/security) to report it.

## Related pages

- [Set up your phone](/docs/remote/setup)
- [Usage and limits](/docs/agents/usage-limits)
- [When a plugin does not work](/docs/plugins/troubleshooting)
- [Update and uninstall](/docs/reference/updates)
