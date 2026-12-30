---
title: Where settings and data are kept
description: Where Plyfold keeps settings, history and worktrees, how long they stay, what to watch for in backups and moves, and how to delete them.
---

## Where the data folder is

| OS | Location |
| --- | --- |
| macOS | `~/Library/Application Support/plyfold/` |
| Windows | `%APPDATA%\plyfold\` |
| Linux | `~/.local/share/plyfold/` |

You can open it in the file manager from **Storage** in Settings → **Info**.

Only one Plyfold at a time can use a data folder. A second one says so and quits. [Plyfold Server](/docs/remote/server) counts as one too.

## What is in the folder

| Name | Contents |
| --- | --- |
| `config.toml` | Profiles, agents, MCP servers and daily limits. For the format, see [config.toml](/docs/reference/config). |
| `settings.json` | What you changed in Settings, and your shortcuts |
| `repos.json` | Settings for each repository |
| `plyfold.db` | Sessions, the event log of conversations, comparisons and workflows. While in use, there are also `plyfold.db-wal` and `plyfold.db-shm`. |
| `worktrees/` | The worktrees of sessions |
| `chats/` | The folders of conversations without a repository |
| `attachments/` | Images passed to agents that cannot take images directly |
| `prompts/` | The full text of very long messages |
| `setup-logs/` | The output of repository setup scripts |
| `profiles/<name>/` | The contents of profiles with a separate configuration folder, including the agent CLI's sign-in and conversations. |
| `agents/` | Agents downloaded by Plyfold |
| `plugins/` | Plugins you installed yourself |
| `setup-approvals.json`, `plugin-approvals.json` | Records of the setup commands and repository plugins you allowed |
| `remote.json` | Phones and computers registered in Remote. Only a hash of each token is saved. |
| `links.json` | Other computers you linked, and their addresses |
| `keys/keys.json` | API keys, when Plyfold Server cannot use the Secret Service. Not encrypted. |
| `ultra-files/` | Copies of files attached to an Ultra Workflow. They are removed when you permanently delete the session that asked for the workflow. |

## What is outside the folder

- API keys and the secret values of MCP servers are in the credential store of your operating system, under the service name `plyfold`. This is Keychain on macOS, Credential Manager on Windows and the Secret Service on Linux.
- The tokens for getting into linked computers are in the credential store too.
- Clones made when you start from GitHub go in `~/Plyfold/<owner>/<repository>`. Change the location with **Folder for clones** in **Repositories** at the left edge → **All repositories**.
- The layout of the screen and unsent drafts are in the storage of the app's interface.
- Agent CLIs also record conversations in their own configuration folders. For a default profile, that is the same place as when you use the CLI in a terminal.
- The `.git` of the original repository holds the registration of the worktrees and the sessions' branches.

## How long data stays

| Data | How long |
| --- | --- |
| Sessions and conversations | Until you delete them |
| Sessions in the trash | 30 days. After that, their records are removed the next time Plyfold starts. The worktrees stay. |
| Usage of sessions deleted for good | 48 hours. These are only the numbers used for the daily limits. Nothing of the conversation is kept. |
| Folders of conversations without a repository | Until you delete the session for good |

## Back up and move

1. Quit Plyfold. While it runs, the latest contents of the database may be in a separate file.
2. Copy the whole data folder. If `plyfold.db-wal` and `plyfold.db-shm` are still there, include them.

To keep only your settings, copy `config.toml`, `settings.json`, `repos.json` and `plugins/`.

When you move to another computer, keep these points in mind.

- API keys and the secret values of MCP servers are not in the folder. Enter them again on the new computer.
- Session data stores the locations of repositories and worktrees as absolute paths. If the paths differ on the new computer, the sessions no longer open, so commit and push the changes you need before you move.
- `profiles/` may contain the sign-ins of agent CLIs. Do not give the copy to anyone.

## Delete sessions

1. Move the sessions to the trash in the sidebar.
2. Open the trash and press **Empty trash**.
3. Choose **Delete sessions and keep worktrees** or **Delete worktrees and branches too**.

> [!WARNING]
> Once you empty the trash, the session records cannot be restored. **Delete worktrees and branches too** also deletes uncommitted changes.

Branches with unmerged commits are kept even if you choose **Delete worktrees and branches too**. To clean up only worktrees, several at a time, see [Clean up worktrees](/docs/git/cleanup).

## Delete all data

1. Commit and push the changes you want to keep.
2. Move your sessions to the trash in Plyfold. Then choose **Empty trash** and **Delete worktrees and branches too**. Deleting them here first leaves no worktree registrations in your repositories.
3. Quit Plyfold.
4. Delete the data folder.
5. Search for `plyfold` in the credential store of your operating system and delete the entries you find. They hold your API keys and the secret values of MCP servers.

> [!WARNING]
> Deleting the data folder removes all conversation records, profiles, and uncommitted changes in worktrees.

The agent CLIs' own configuration folders stay, with the conversations in them. To delete those, see the instructions of each CLI. Repositories cloned from GitHub stay too. If you do not need them, delete them from the folder for clones.

## Related pages

- [Settings](/docs/reference/settings)
- [config.toml](/docs/reference/config)
- [Update and uninstall](/docs/reference/updates)
- [Security and privacy](/docs/reference/security)
