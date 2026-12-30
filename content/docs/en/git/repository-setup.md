---
title: Set up a repository
description: How to write .plyfold.yaml and .worktreeinclude, so that each new worktree gets its dependencies installed and files such as .env copied.
---

A new worktree holds only committed files. Two files in the repository can install dependencies and copy files such as `.env` for you.

| File | What it sets |
| --- | --- |
| `.plyfold.yaml` | Setup commands, the start branch, and the verification commands for comparisons |
| `.worktreeinclude` | Files to copy from the original folder |

Both are optional. Put them at the root of the repository and commit them, and everyone on the team gets the same setup.

## Example

`.plyfold.yaml`

```yaml
# Commands run one after another in each new worktree, before the agent starts
setup:
  - npm ci
  - cp -n .env.example .env.local

# The branch a new session starts from when none is picked
start_branch: origin/main

# Commands a comparison runs in every candidate
checks:
  - npm test
  - npx tsc --noEmit
```

`.worktreeinclude`

```text
.env.local
apps/*/.env.local
*.pem
!test-fixtures/**/*.pem
```

## The order of steps

Once the worktree is created, the setup goes in this order:

1. Copies the **Files to copy** set on the **Repositories** screen.
2. Copies the files that match `.worktreeinclude`.
3. Runs the **Setup script** set on the **Repositories** screen.
4. Runs `setup` from `.plyfold.yaml`.
5. Starts the agent.

The setup does not run in sessions that work in the original folder.

Plyfold reads the two files as they are now in the original folder. They can differ from the ones on the start branch, so after you edit them, check that the original folder has the change. Both are read only when they are regular files of at most 1 MB.

## Keys in .plyfold.yaml

### setup

The setup commands: a list, or one command.

- They run one at a time, from the top, at the root of the worktree.
- If one fails, the rest do not run.
- Each command may take up to 15 minutes.
- They run in your login shell on macOS and Linux, and in `cmd` on Windows.
- They cannot take input. For commands that ask for confirmation, add an option such as `--yes`.

The commands can use these environment variables:

| Variable | Value |
| --- | --- |
| `PLYFOLD_REPO` | The path of the original repository |
| `PLYFOLD_WORKTREE` | The path of the new worktree |
| `PLYFOLD_PORT` | The port given to the session |

### start_branch

The [start branch](/docs/git/worktrees#start-branch) of new sessions. Write one branch name. If the branch does not exist, the usual default is used. You can still pick another branch on the screen when you start a session.

### checks

The commands used to [verify a comparison](/docs/compare/verify): a list, or one command. **Verification commands** set on the **Repositories** screen, or commands added in a comparison, take precedence.

## Syntax of .plyfold.yaml

You can use only these parts of YAML:

- `key: value` at the top level
- `- item` indented under a key
- A one-line list, `[npm ci, "npm run build"]`
- Comments that start with `#`
- Values in `'...'` or `"..."`

If a command contains a space followed by `#`, put the whole command in quotes. Otherwise, everything from `#` on is a comment.

```yaml
setup:
  - "echo ready # this is part of the command too"
```

Multi-line values (`|` and `>`), nested keys and anchors are not supported. A `-` that is not indented is an error too. Unknown keys are skipped with a warning.

## Syntax of .worktreeinclude

The syntax is that of `.gitignore`. What you list here is copied.

| Pattern | Meaning |
| --- | --- |
| `.env.local` | Matches in any folder |
| `/.env` | Matches only at the root |
| `config/local.toml` | Matches the path from the root |
| `certs/` | Everything inside the folder |
| `*.pem` | You can use `*`, `?`, `[...]` and `**` |
| `!sample.pem` | Leaves out a file that an earlier line matched |
| `# Note` | A comment |

- Only files that Git does not track are copied, including those ignored by `.gitignore`.
- If the worktree already has the same file, it is not overwritten.
- When you include a whole folder, a later `!` cannot leave out files inside it.
- Symbolic links are copied as links.

The conversation lists the files that were copied and those that could not be. When a link in the branch points outside the worktree, nothing is copied to where it leads.

> [!TIP]
> For large folders such as `node_modules`, install them in `setup` and leave them out of `.worktreeinclude`. You then do not have to wait for the copy.

## Allow the commands

Commands from the repository do not run until you allow them. The first time, you see **This repository's .plyfold.yaml asks to run setup commands** with a list of the commands.

- **Run and remember**: Runs them. From then on, they run in new worktrees of the same repository without asking.
- **Skip**: Starts the agent without running them this time.

When the contents of `setup` change, you are asked again. In a repository you do not know, read the commands before you allow them.

You can also answer on a [phone](/docs/remote/use#answer-permission-requests) or a [linked computer](/docs/remote/computers). Allowing on a phone runs the commands that one time only and does not remember them.

Sessions started by a [workflow](/docs/workflows/overview) or by another agent do not wait for an answer. They skip commands you have not allowed yet. If you first start one ordinary session and allow the commands there, they run in those sessions too.

### Starting from a fork's pull request

Anyone can send a pull request (PR) from a fork, and commands such as `npm ci` also run what the PR's files say. So a session that starts from a fork's PR asks every time, even in a repository whose commands you have allowed.

The question **Run the setup commands on pull request #12?** lists all the commands that would run, the **Setup script** included.

- **Run this time**: Runs them in this session. The answer is not remembered.
- **Skip**: Starts the agent without running them.

Sessions started by a workflow or by another agent skip them without asking.

## When setup fails

While the commands run, you see the progress, such as **Setting up 1/2**. If one fails, you see **Setup command 1/2 failed**. If it takes longer than 15 minutes, you see **Setup command 1/2 timed out**.

- **Output** shows the output of the command.
- **Rerun** starts over from the first command.
- **Dismiss** closes the notice.

You can use the session even if the setup failed. To run it again later, right-click the session in the sidebar and choose **Rerun setup**. This runs only `setup`. It does not copy files or run the **Setup script** of the **Repositories** screen. In a session that started from a fork's PR, you are asked again, with the **Setup script** included.

If `.plyfold.yaml` has a syntax error, you see an error with the line number, and the setup commands do not run.

## Settings for yourself only

To set up worktrees on your own computer without committing anything, open **Repositories** at the left edge of the window and choose the repository.

- **Setup script**: A script that runs in each new worktree. You wrote it yourself, so you are not asked to allow it. The exception is [starting from a fork's pull request](#starting-from-a-forks-pull-request).
- **Files to copy**: One per line, as paths relative to the repository. You can list folders too. Wildcards such as `*` are not supported.

Changes are saved when you leave the field. If the repository has the two files as well, both are used.

## Set up a cloned repository

A repository cloned when you [start from GitHub](/docs/sessions/from-github) goes to `~/Plyfold/<owner>/<repository>`. To change the location, choose **All repositories** on the **Repositories** screen and press **Change** at **Folder for clones**.

When a lock file such as `package-lock.json` or `uv.lock` tells how dependencies are installed, you see **Install dependencies with this command in each new worktree?** with the command. Press **Add to setup** to put it in that repository's **Setup script**. It does not run unless you add it.

## Trust a repository

A repository's Git settings and hooks can run programs on your computer. When such settings are found, for example in a folder you received together with its `.git`, the question **Trust this repository?** appears as you choose the folder, with a list of the programs found.

Check them, and press **Trust repository** if you want to use it. Until you trust the repository, Plyfold does not run the programs it found.

You are also asked when the Git settings file is a link to another place, or lies among the repository's own files, since a pull can change it.

You are asked once per repository. When another `.git` takes the place of the one you trusted, Plyfold looks at it again and asks if it finds programs. If you started a session in it while it brought no programs, you are not asked about hooks set up later. Phones, agents and workflows cannot trust a repository, so answer on the computer.

## Related pages

- [A worktree for each session](/docs/git/worktrees)
- [Verification commands](/docs/compare/verify)
- [Settings](/docs/reference/settings)
