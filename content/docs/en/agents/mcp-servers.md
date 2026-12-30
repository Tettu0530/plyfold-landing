---
title: MCP servers
description: Add MCP servers for every profile or just one, see where their tokens are kept, and apply changes to running sessions.
---

MCP servers you set up in Plyfold are passed to the agent when it starts. You do not need to write a config file for each agent's CLI.

## Where to set them up

| Scope | Where |
|---|---|
| Every profile | Settings → **MCP** |
| One profile | **MCP servers** on the profile's page in **Profiles** |

If both have a server with the same name, the profile's server is used. This lets you point a shared server somewhere else for one profile.

The `default` profile has no **MCP servers** section. Use the settings for every profile, or add a profile.

## Add a server

1. Open either screen above and press **Add a server**.
2. Enter a **Name**. Use letters, digits, `.`, `-` and `_`, up to 40 characters.
3. Choose the kind: `stdio` to run a command on this computer, or `HTTP` or `SSE` to connect to a URL.
4. Fill in the details for that kind, described below.
5. Press **Save**.

### stdio

Enter the **Command** and **Arguments**. Separate arguments with spaces. An argument that contains a space cannot be written on screen, so write it in `config.toml`.

The command must be a name on your `PATH`, such as `npx`, or an absolute path. Relative paths such as `./server` do not work.

If the server needs environment variables, press **Add variable**. The key button chooses where the value is stored.

- **Secret:** The value goes to the credential store of your operating system. New variables start this way.
- **Plain:** The value goes to `config.toml`.

If you switch from **Secret** to **Plain**, the saved value does not carry over. Enter it again.

You cannot set variables that change how programs are loaded, such as `PATH`, `NODE_OPTIONS` and `LD_PRELOAD`.

### HTTP and SSE

Enter the URL, then choose the **Auth**.

- **None:** Connects without authentication.
- **Bearer token:** Paste the token. It is sent as `Authorization: Bearer <token>`.
- **Custom headers:** Enter the name and value of a header such as `X-API-Key`. You can add more than one.

The URL must start with `https://`. The traffic carries your conversation, so `http://` is accepted only for a server on this computer, such as `localhost`.

## Where tokens are kept

Bearer tokens, header values and **Secret** environment variables are kept in the credential store of your operating system, under the service name `plyfold`. Only their names go into `config.toml`.

Saved values are not shown on screen. To change a Bearer token, press **Replace**. For headers and environment variables, enter the new value and save.

When you remove a server and save, its secret values are also deleted from the credential store.

## Apply the settings

Saved settings take effect in sessions you start or reopen from then on.

To apply them to a running session, right-click it in the sidebar and choose **Restart agent**. The conversation is kept. You cannot restart the agent while:

- A turn is running
- It is waiting for your answer to a permission request or question
- Subagents or background tasks are running

## Write them in config.toml

What you set up on screen is saved in `config.toml`. Shared servers go in `[[mcp]]` at the top level.

```toml
[[mcp]]
transport = "stdio"
name = "files"
command = "npx"
args = ["-y", "example-mcp-server", "/path/with space"]
env = { LOG_LEVEL = "info" }

[[mcp]]
transport = "http"
name = "issues"
url = "https://mcp.example.com/mcp"
auth = { kind = "bearer" }
```

Servers for one profile go in `[[profiles.<name>.mcp]]`. Token values cannot be written here. Enter them on screen.

## When something goes wrong

The session starts even if a server could not be passed. The conversation gives the reason, starting with "MCP server “files” was not passed" and the name of your server.

- **"The command … was not found":** Check that the command works in a terminal. If it does, write it as an absolute path.
- **"This agent does not support …":** The agent cannot take HTTP or SSE servers. `stdio` servers are passed to every agent.
- **"Credentials (…) are not saved in the OS credential store":** Enter the token or value again and save.
- **"The URL must start with https://":** An `http://` server that is not on this computer cannot be used.

If there is no "was not passed" message but the tools are missing, check whether the session started before you added the server.

## Related pages

- [Profiles](/docs/agents/profiles)
- [config.toml](/docs/reference/config)
- [Security and privacy](/docs/reference/security)
