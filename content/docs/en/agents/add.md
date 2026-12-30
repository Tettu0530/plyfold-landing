---
title: Add an agent
description: Add an agent from the ACP Registry or by its launch command, and change how it starts, update it or remove it.
---

You can use any agent that supports ACP, beyond the four that are built in. Add, update and remove agents on the **Profiles** screen.

## Add from the ACP Registry

1. Open **Profiles** at the left edge of the window.
2. Press **Add agents** below the list of agents.
3. Find the agent by name in **Search agents**. You see its version, distribution type, license and a link to its repository.
4. Check who provides it, then press **Add**.

Once it is added, its `default` page opens. You can now choose it in new sessions too.

> [!WARNING]
> An agent you add runs as a program on your computer. If you do not know the provider, check the repository before you add it.

There are three distribution types.

| Shown as | What happens when you add it |
|---|---|
| `npx` | Pinned to the version in the ACP Registry and started with `npx` |
| `uvx` | Pinned to the version in the ACP Registry and started with `uvx` |
| `binary` | Downloaded and checked against the SHA-256 in the ACP Registry |

Agents marked **Not supported** cannot be added, because there is no build for your OS or no checksum is published. Hover over the label to see the reason. **Built in** marks the agents that come with Plyfold.

## Add a custom agent

For an agent that is not in the ACP Registry, or one you built yourself, give its launch command.

1. On the **Add agents** screen, press **Custom**.
2. Enter an **ID**. Use lowercase letters, digits, `-`, `_` and `.`, and start with a lowercase letter or a digit.
3. If you want a display name, enter it under **Name**.
4. Under **Command**, enter the program to start.
5. Write one argument per line under **Arguments**, and one `KEY=value` per line under **Environment variables**.
6. Press **Add**.

For example, if the agent starts with `my-agent --acp --verbose`, enter `my-agent` under **Command** and these two lines under **Arguments**.

```text
--acp
--verbose
```

The command must speak ACP over standard input and output. A command that only opens an interactive screen does not work.

> [!NOTE]
> Values under **Environment variables** are saved in `config.toml`. Do not put secrets there.

## Signing in to an agent you added

An agent you add uses its CLI's own sign-in. Only the four built-in agents can have an API key or a custom provider in a profile.

More profiles for the same agent share one config directory. A separate directory needs the name of the environment variable through which the agent takes its config directory. If you know the name, write it as `config_dir_env` in `config.toml`, and **Use a separate config directory for this profile** appears on the profile screen.

```toml
[agents.my-agent]
command = "my-agent"
args = ["--acp"]
config_dir_env = "MY_AGENT_HOME"
key_envs = ["MY_AGENT_API_KEY"]
```

`key_envs` lists the environment variables that profiles with a key or a separate config directory do not inherit from your shell. For where `config.toml` is and how to write it, see [config.toml](/docs/reference/config).

## Change how an agent starts

Do this to use another version, or an adapter you built yourself.

1. In **Profiles**, choose the agent and open `default`.
2. Edit **Command**, **Arguments** and **Environment variables** under **Launch**.
3. Press **Save**.

The change applies to every profile of that agent. To run only one profile with another program, use that profile's **Launch command**.

Sessions that are already running stay as they were started. Right-click a session in the sidebar and choose **Restart agent** to start it again with the new settings and the same conversation.

### Put it back

For a built-in agent, **Reset** puts back the way Plyfold starts it. The button appears only after you have changed the launch.

Agents you added have no **Reset**. Keep a note of the command before you change it.

## Update

When the ACP Registry has another version, a mark appears next to the agent's name. Open `default` and press **Update to …** to update. Plyfold never updates an agent automatically.

When you update a built-in agent or change how it starts, that setting stays in `config.toml`, so updating Plyfold itself does not change the agent's version. Press **Reset** to go back to the version Plyfold was tested with.

## Remove

To remove an agent you added, press **Remove** under **Launch** on its `default` page. You cannot press it while any profile still uses the agent. Delete those profiles first.

The four built-in agents cannot be removed.

## When something goes wrong

- **The list does not appear:** Loading the ACP Registry needs a network connection.
- **"This environment line is not valid" appears:** Write every line as `KEY=value`.
- **"An agent with this ID already exists" appears:** Use another ID.
- **"has no config_dir_env, so it cannot be isolated" appears:** In `config.toml`, set the profile's `isolate` to `false`, or add `config_dir_env` to the agent's section.

## Related pages

- [Supported agents](/docs/agents/overview)
- [Profiles](/docs/agents/profiles)
- [config.toml](/docs/reference/config)
