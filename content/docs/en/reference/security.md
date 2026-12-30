---
title: Security and privacy
description: What Plyfold connects to, how it handles API keys, what agents can do, what is kept in the log, and how to report a vulnerability.
---

## What Plyfold connects to

Plyfold itself does not call any models. The agent CLIs on your computer are what talk to them.

Plyfold's own features connect to the following.

| Connects to | When |
| --- | --- |
| GitHub (Plyfold's releases) | After it starts and every 6 hours, to check for a new version. It downloads only when you press the button. |
| npm | When it fetches the adapters for Claude Code and Codex, which run with `npx` |
| The ACP Registry and the distributors of agents | When it reads the list of agents, and when it downloads an agent |
| The official plugin list | When you open or reload the plugins screen, and when you install a plugin |
| Git remotes | For the fetch before a new worktree is made, and for clone, push and pull |
| GitHub and other hosts | When it uses `gh` to open a pull request (PR) or check its state. When you start from GitHub, to read repositories, issues, PRs and branches. At intervals, to look at the checks and reviews of PRs of sessions that have a tab open |
| Sources of usage data | When you open usage. It asks through the agent CLI. |
| Destinations you added | When an MCP server is used, when a plugin contacts a host it declared, and when you open a page in the browser pane |
| Tailscale and notification delivery services | When you turn on Remote. For details, see [Remote and security](/docs/remote/security). |

Images on the web that appear in a conversation are not loaded automatically. This keeps the image's server from learning that you opened the conversation.

## How API keys are handled

- Keys are saved in the credential store of your operating system: Keychain on macOS, Credential Manager on Windows and the Secret Service on Linux.
- If the Secret Service does not work when [Plyfold Server](/docs/remote/server#set-up-profiles-and-keys) starts, it saves keys in `keys/keys.json`. That file is not encrypted.
- Keys are not written to `config.toml`, `settings.json` or the database.
- They are passed to the agent as environment variables when it starts. They do not appear in command line arguments.
- The screen shows only the last 4 characters.
- Profiles with their own key or configuration folder are not given keys set in your shell, such as `ANTHROPIC_API_KEY`.

## What agents can do

Agents run with the permissions of your user account. A worktree is a way to keep changes apart, not a sandbox. Agents can access any file your account can read and write.

For operations that need your permission, the agent sends Plyfold a request. The agent CLI and its settings decide what runs without asking. For how to choose a mode, see [Permissions](/docs/sessions/permissions).

Plyfold adds these restrictions.

- With a repository's **Always allow**, reading, searching and editing are allowed automatically only when the target is inside the repository or the worktree. Links are judged by where they lead. Edits inside the `.git` folder are never allowed automatically, and you are asked each time. Running commands and fetching from the web do not have this restriction on location.
- If the `.git` of a worktree has been changed, Plyfold does not run git there.
- For a repository whose Git settings or hooks run programs on your computer, Plyfold asks "Trust this repository?" before using it, and shows the programs it found. They do not run until you press **Trust repository**. You are normally asked once for each repository ([when you are asked again](/docs/git/repository-setup#trust-a-repository)). A phone, an agent or a workflow cannot give this trust.
- In a session started from a fork's PR, Plyfold asks about the setup commands every time, including commands you already allowed for the repository. Look at the changes, then choose **Run this time** or **Skip**.

## The event log

What passes between Plyfold and the agents is recorded in `plyfold.db` in the data folder. Keys that Plyfold gave to the agent are replaced with `***` before they are recorded.

These are not replaced:

- Values shorter than 8 characters
- Secrets the agent read by itself from files or environment variables
- Secrets you wrote in a message

On macOS and Linux, only your account can read the database file. To delete it, see [Where settings and data are kept](/docs/reference/data).

## Restrictions on plugins

- Plugins that come with a repository are not used until you press **Approve**. If their contents change, you are asked again.
- Plugins you install yourself are not checked this way. Install only ones you trust.
- Plugin code runs in an environment with no direct access to files or keys. It can connect only to the `https` hosts the plugin declared.
- Running time, memory, and the amount and number of network requests are limited.
- When you install from the official list, the downloaded file is checked against the checksum in the list.
- Plugins are never updated automatically.

For the kinds of permissions, see [Plugin permissions and safety](/docs/plugins/permissions).

## Report a vulnerability

Only the latest release gets fixes for vulnerabilities. If you use an older version, update it.

If you find a vulnerability, do not write about it in a public issue, PR or discussion.

1. Open the **Security** tab in [Plyfold's GitHub repository](https://github.com/Tettu0530/plyfold).
2. Choose **Report a vulnerability**.
3. Write the following and send it.
   - What the problem is, and what an attacker could do
   - Steps to reproduce it
   - The versions of Plyfold, your operating system and the agent
   - The kind of profile involved (existing login, official API, custom provider)

Only you and the developers can see the report. Do not include real API keys. Use placeholder values.

Report vulnerabilities in an agent CLI or adapter itself to its own developers.

## Related pages

- [Remote and security](/docs/remote/security)
- [Permissions](/docs/sessions/permissions)
- [Plugin permissions and safety](/docs/plugins/permissions)
- [Where settings and data are kept](/docs/reference/data)
