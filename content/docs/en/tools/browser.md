---
title: The browser pane
description: How to open the development server your agent runs next to its session, how ports are assigned, and how sign-ins are kept.
---

## Open the browser

Press the **Browser** button at the top of the window to open the start screen in a new tab. **Browser** is also in the menu next to <kbd>＋</kbd> in the tab bar.

When the agent's output contains the URL of a development server, the button gets a dot.

The start screen lists what you can open right away.

| Item | Contents |
| --- | --- |
| **URLs in the output** | URLs of development servers and the like that appeared in the agent's output, in the session on screen |
| **Session ports (PORT)** | URLs of the ports assigned to the sessions on screen |
| **Artifacts** | Recent [Open Artifact](/docs/tools/open-artifact) work |

To open a URL directly, type it in the field at the top and press <kbd>Enter</kbd>. If you leave out `http://` or `https://`, URLs on your own computer such as `localhost` open with `http://` and all others with `https://`.

## See a development server

1. Ask the agent to "start the development server".
2. Press the **Browser** button.
3. Open it from **URLs in the output**.

To start it yourself, run the command in the [terminal](/docs/tools/terminal), then enter the URL.

## A port for each session

When several sessions run the same development server, their ports can collide. Plyfold assigns each session one port from 3101 to 3999 and passes it to the agent in the environment variables `PORT` and `PLYFOLD_PORT`.

A development server that reads `PORT` runs on the assigned port as it is. For one that does not use `PORT`, set the port in the start command. This is an example for Vite.

```sh
npx vite --port $PLYFOLD_PORT
```

The URL under **Session ports (PORT)** is listed even when no server is running. If it does not open, check that the server started on that port.

## Use a page

- **Back**, **Forward** and **Reload** are at the top.
- **Open in browser** opens the same page in your usual browser.
- Links that open a new window open in the same pane.
- If you started typing in the URL field, <kbd>Esc</kbd> brings back the current URL.

While a menu or dialog overlaps the pane, the page is hidden. It comes back when you close the menu or dialog.

## Signing in

On macOS and Windows, sites you sign in to in the pane stay signed in, also the next time you open them. Sign-ins from your usual browser are not carried over, so sign in once in the pane first.

## Differences on Linux

On Linux, pages are shown in an embedded frame. Sites that forbid embedding are not shown, so use **Open in browser** for those. Development servers on `localhost` usually work as they are.

## When a page does not open

If a page has not finished loading after 8 seconds, you see "Loading is taking a while." Check the following.

- Is the development server running? Look at the agent's output or the terminal.
- Is the port number right?
- Did you open it with `https://`? Most development servers use `http://`.

Then press **Reload**.

## Related pages

- [Terminal](/docs/tools/terminal)
- [Open Artifact](/docs/tools/open-artifact)
- [A worktree for each session](/docs/git/worktrees)
- [Views and panes](/docs/sessions/views-and-panes)
