---
title: Start from GitHub
description: Start a session from a GitHub issue, pull request, branch or link, and see where clones go and how pull requests from forks are handled.
---

On the new session screen, you can choose something on GitHub and start working from it. A repository you don't have yet can be cloned on the spot. This works for **Coding**, **Parallel compare** and **Ultra Workflow**.

## Before you start

To list your own repositories, you need to be signed in to the GitHub CLI (`gh`). Run this command in a terminal.

```bash
gh auth login
```

Without signing in, you can still start by typing `owner/repository` or pasting a link.

## Choose from a list

1. On the new session screen, click the **Repository** row.
2. Press the GitHub button beside the path, **Choose from GitHub**.
3. Switch between **Issues**, **Pull requests** and **Branches**, and choose what to start from.
4. Check what is in the message box, then press **Start**.

If the selected folder is a clone from GitHub, the lists of that repository open. Only open issues and pull requests (PRs) are listed. In the search field, narrow them by words or number.

To use another repository, press the arrow at the top left, **Choose another repository**. When you choose a repository, its issues, PRs and branches are listed. To use only the repository, press **Use repository**.

## Start from a link

Paste a GitHub link in the **Search repositories or paste a link** field. You can also paste it in the path field of the **Repository** row.

When you see what the link points to and where the folder goes, press **Clone**. For a repository you already have, the button is **Use repository** instead.

## What you choose and where it starts

| What you choose | Where it starts | What goes into the message box |
| --- | --- | --- |
| Repository | The default branch | Nothing |
| Branch, or a link to a file in it | That branch | Nothing |
| PR | The PR's changes | Title and link |
| Issue | The default branch | Title, text and link |

Nothing reaches the agent until you press **Start**. Anyone can write the text of an issue, so read it before you send it and edit it if needed.

If you see "Its text could not be read. The repository can still be used.", the text of the issue or PR does not go into the message box. You can still use the repository.

## Where clones go

Clones go to `~/Plyfold/<owner>/<repository>`. Before cloning, you can choose another folder with **Change** beside the location. You can also change it by opening **Repositories** from the icons at the left edge and going to **All repositories** → **Folder for clones**. Either way, the new folder is used for later clones too.

Progress is shown while cloning. Press **Cancel** to stop. No partial files are left behind. The clone continues if you close the list.

### If you already have it

If you already have the same repository, it is marked **Already here** and that folder is used. Plyfold finds a repository in either of these places.

- In the folder for clones
- In a folder you have used in Plyfold

### If it can't be cloned

For private repositories, Plyfold uses the Git sign-in or SSH key on this computer. It does not store the credentials.

If you see a message that the repository "was not found, or you have no access to it", run these two commands in a terminal and try again.

```bash
gh auth login
gh auth setup-git
```

## Setup command

If the cloned repository has a lock file such as `package-lock.json` or `uv.lock`, Plyfold asks **Install dependencies with this command in each new worktree?**

- **Add to setup**: saves the command. It runs each time a new worktree is created.
- **Not now**: neither saves nor runs it.

You can change a saved command later on the **Repositories** screen. See [Set up a repository](/docs/git/repository-setup).

## PRs from a fork

You can also start from the changes of a PR that comes from a fork. Its own branch is not in the repository, so the work is merged into the default branch.

Setup commands may run what the files in the PR say. For this reason Plyfold asks each time you start, even for commands you have already allowed, with a question such as **Run the setup commands on pull request #12?**

- **Run this time**: check the PR's changes before you choose this.
- **Skip**: starts without running the setup commands.

Your answer is not remembered. Workflows and delegated sessions skip the commands without asking.

## Limits

- Only github.com is supported.
- Clones are made only on the computer you are using. You can't clone to [a linked computer](/docs/remote/computers).
- It is not available for **Conversation** and **Continue session**.

## Related pages

- [Start a session](/docs/sessions/start)
- [Set up a repository](/docs/git/repository-setup)
- [Open a PR](/docs/git/pull-requests)
- [From an issue to a PR](/docs/recipes/issue-to-pr)
