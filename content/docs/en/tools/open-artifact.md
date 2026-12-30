---
title: Open Artifact
description: How to have an agent make slides or a whiteboard, open and edit them in Plyfold, find them again, export them, and where they are saved.
---

[Open Artifact](https://openartifact.net/) lets people edit on screen what an agent made, such as slides or a whiteboard. It is built into Plyfold, so there is nothing else to set up. The things it makes are called artifacts.

## Agents that can use it

It works with agents that support stdio MCP servers. In a session with an agent that does not, no artifact is made even if you ask. For more about MCP, see [MCP servers](/docs/agents/mcp-servers).

## Ask for one

Write what you want as an ordinary message.

```text
Make 5 slides that explain this change to the team
```

```text
Draw the login flow on a whiteboard
```

When it is ready, a link appears in the conversation. Click it to open the artifact next to the conversation.

To have it changed, keep asking in the same conversation. While the agent is changing it, you see "… is working…".

## Open one from the list

Open earlier artifacts from the [browser pane](/docs/tools/browser).

1. Press the **Browser** button at the top of the window.
2. Choose one of the recent ones under **Artifacts**.
3. If it is not there, press **All artifacts**.

Once one is open, choose **Switch artifact** from the menu on its name at the top to move to another.

## Edit it yourself

Edit directly on the open page. Changes are saved automatically, and the top of the page shows the state.

| Shown | Meaning |
| --- | --- |
| **Saving…** | Your changes are being written |
| **Not saved** | Some changes are not saved yet |
| **Retry save** | Saving failed. Press it to try again |
| **Read only** | You cannot edit on this page |

To see earlier contents, open **Version history**.

## Comments

Open **Comments** to read and write comments on the artifact.

## Share and export

**Share** leads to the settings for showing the artifact to other people and to export. While people on the same network can see it, "Shared on your network" is shown.

The file formats under **Export** depend on the type of artifact.

## The name menu

Click the name at the top for these actions. Some are missing for certain types or states.

- **Open session**: goes back to the session that made the artifact.
- **Pin**: keeps the ones you use often at hand.
- **Rename**, **Duplicate**: change the name or make a copy.
- **Copy link**, **Copy path**: copy the link to the page, or the path of the folder with its files.
- **Delete**: deletes the artifact.

## Where files are saved

Files are saved in `open-artifact-workspaces/<session ID>/` in Plyfold's data folder.

| OS | Location |
| --- | --- |
| macOS | `~/Library/Application Support/plyfold/open-artifact-workspaces/` |
| Windows | `%APPDATA%\plyfold\open-artifact-workspaces\` |
| Linux | `~/.local/share/plyfold/open-artifact-workspaces/` |

They are outside the worktree, so they appear neither in the [diff](/docs/git/diffs) nor in commits. To keep one in the repository, export it and add the file yourself.

## Related pages

- [The browser pane](/docs/tools/browser)
- [MCP servers](/docs/agents/mcp-servers)
- [Where settings and data are kept](/docs/reference/data)
