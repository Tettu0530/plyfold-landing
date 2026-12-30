---
title: Custom providers
description: Connect an agent to a gateway or another provider's models with a base URL and a key, and set the model name to send.
---

To connect to something other than the official API, create a **Custom provider** profile. It works with a company gateway or a service that offers a compatible API.

## Connect

1. In **Profiles**, choose an agent and press **Add**.
2. Enter a **Name**.
3. Under **Authentication**, choose **Custom provider**.
4. Under **Base URL**, enter the address of the provider's API.
5. Under **API key**, paste the provider's key.
6. If needed, enter the provider's name for the model under **Model**.
7. Press **Save**.
8. Press **Test** under **Connection test** to check that it connects.

The base URL must start with `https://` or `http://`. The key is kept in the credential store of your operating system.

> [!WARNING]
> Your conversations and code are sent to whoever runs the base URL. Use only providers you trust. Traffic over `http://` is not encrypted.

## API format for each agent

The provider must support the API format the agent uses.

| Agent | API it needs | Example base URL |
|---|---|---|
| Claude Code | Anthropic Messages API | `https://gateway.example.com` |
| Codex | OpenAI Responses API | `https://gateway.example.com/v1` |
| OpenCode | OpenAI-compatible Chat Completions | `https://gateway.example.com/v1` |
| OpenCode | Anthropic Messages API | `https://gateway.example.com/v1/messages` |
| Google Antigravity | Gemini API | Follow the provider's instructions |

For OpenCode, a base URL that ends in `/messages` uses the Anthropic format. Anything else uses the OpenAI-compatible format.

The correct address depends on the provider. The examples above only show the form.

## Set the model

If **Model** is empty, the agent's own default model name is sent. If the provider accepts only its own names, enter that name. Spaces and quotes are not allowed.

- **Claude Code:** The name you set is sent whichever model you choose in the menu. This applies to helper agents too.
- **Codex:** The model name is written to `config.toml` in the profile's own directory.
- **OpenCode:** The model is registered in `opencode.json` in the profile's own directory, under a provider called `plyfold`. Only the one model you set is registered.
- **Google Antigravity:** This field has no effect. Choose the model from the menu in the message box.

## Where the settings are written

For Claude Code and Antigravity, the base URL is passed in an environment variable.

Codex and OpenCode read the base URL from a config file. Plyfold writes that file to a directory it creates for the profile, so you cannot combine it with **Existing config directory**. The file holds only the name of the environment variable that carries the key, never the key itself.

The config file is rewritten at every start. Make changes on the profile's page.

## Provider plugins

When you install a provider plugin, **Custom provider** gets a **Provider** choice.

1. Install the plugin. See [Use plugins](/docs/plugins/use) for the steps.
2. Under **Provider** in the profile, choose the provider it added. The base URL is filled in for you and can no longer be edited by hand.
3. If **Get a key** is shown, press it to open the page for keys.
4. Paste the key into the **API key** field. If the plugin supports a model list, suggestions appear as you type in **Model**.
5. Press **Save**.

To go back to entering the base URL yourself, choose **Manual**.

If the plugin supports usage, the provider's limits also appear on the profile's page and in the usage list.

Provider plugins work with Claude Code, Codex and OpenCode. A plugin with no base URL for the agent does not appear in the list.

## When something goes wrong

- **"Enter a base URL" appears:** **Custom provider** requires a base URL.
- **The connection test fails:** Read what it says under **Error**, then check the base URL and key.
- **The model is not found:** Enter the provider's name for the model under **Model**.
- **The reported model is different:** The gateway may be swapping the model. Check the provider's settings.
- **"Could not load models" appears:** Check the key and your network connection. Without the list, you can still type the model name yourself.

## Related pages

- [Profiles](/docs/agents/profiles)
- [Use plugins](/docs/plugins/use)
- [Providers](/docs/plugins/providers)
