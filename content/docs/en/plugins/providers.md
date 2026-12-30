---
title: Providers
description: Add an API service as a provider. Covers its endpoints, how its model list is read and how its usage is read.
---

When a plugin adds a provider, people can choose that API service on the screen where they create a profile, without looking up the base URL. Providers are available from schema 1.

Only providers from plugins you installed yourself are used. A plugin in a repository does not add any.

## Write a provider

```json
{
  "schema": 1,
  "id": "example-api",
  "name": "Example API",
  "version": "0.1.0",
  "permissions": [],
  "providers": [
    {
      "id": "example-api",
      "name": "Example API",
      "icon": "icon.svg",
      "key": { "prefix": "ex_", "url": "https://example.dev/keys" },
      "endpoints": {
        "anthropic": "https://api.example.dev",
        "openai": "https://api.example.dev/v1"
      },
      "models": { "url": "https://api.example.dev/v1/models", "list": "/data", "id": "/id" },
      "usage": {
        "url": "https://api.example.dev/usage",
        "plan": "/plan",
        "windows": [{ "minutes": 300, "used_percent": "/used_5h", "resets_at": "/resets_5h" }]
      }
    }
  ]
}
```

To try this example, put an `icon.svg` in the same folder. The plugin does not load if the file named in `icon` is missing. If you do not need an icon, delete the `icon` line.

| Key | Content |
| --- | --- |
| `id` | Lowercase letters, digits and hyphens. Profiles save this value as the chosen provider, so do not change it after you publish the plugin |
| `name` | The name shown on screen. Up to 80 characters |
| `icon` | An SVG file. Up to 64 KB. Optional |
| `key.prefix` | The first characters of a key, shown as a hint in the key field |
| `key.url` | The page opened by **Get a key** |
| `endpoints` | The base URL for each kind of API. At least one is required |
| `models` | How to read the model list. Optional |
| `usage` | How to read the usage. Optional |

Every URL must start with `https://`.

## Endpoints

| Kind | Agent that uses it | API needed |
| --- | --- | --- |
| `anthropic` | Claude Code | Messages API |
| `openai` | Codex | Responses API |
| `openai` | OpenCode | Chat Completions |

If an agent uses a kind that is not in `endpoints`, the provider is not offered for that agent.

A single `openai` entry makes the provider appear for both Codex and OpenCode. Check that the service supports both APIs before you publish the plugin.

## Model list

With `models`, the **Model** field of a profile suggests models. Plyfold gets the response from `url` and reads the values from the places below. Each place is a JSON Pointer, a path that starts with `/`, such as `/data`.

| Key | Points at |
| --- | --- |
| `list` | The array of models in the response. Required |
| `id` | The model's ID within one entry of the array. Required |
| `name` | The display name within an entry. Optional |
| `efforts` | The array of reasoning efforts within an entry. Optional |

For the following response, `list` is `/data` and `id` is `/id`.

```json
{ "data": [{ "id": "example-large" }, { "id": "example-small" }] }
```

At most 500 models are read. You can also type the name of a model that is not in the list.

## Usage

With `usage`, the profile's usage shows the percentage used and the time it resets.

| Key | Content |
| --- | --- |
| `plan` | Where the plan's name is. Optional |
| `windows` | The periods the limits cover. 1 to 8 |
| `windows[].minutes` | The length of the period in minutes, such as `300` for 5 hours. Optional |
| `windows[].name` | The name of the period. Optional |
| `windows[].used_percent` | Where the percentage used is. The value is 0 to 100 |
| `windows[].resets_at` | Where the reset time is. Optional |

Write the values themselves in `minutes` and `name`. Write JSON Pointers in `plan`, `used_percent` and `resets_at`.

Times can be epoch seconds, epoch milliseconds or RFC 3339. If the response does not contain the percentage as it is, calculate it with a [transform](/docs/plugins/transforms).

## How requests are sent

- Requests are GET, with `Authorization: Bearer <key>`.
- They time out after 15 seconds.
- The response is JSON of up to 1 MB.

The key is the one the person entered in the profile. Sessions still work when the model list or the usage cannot be read.

## Choose it in a profile

1. Press **Reload** on the Plugins screen.
2. Open **Profiles** and add a profile for an agent the provider supports.
3. Under **Authentication**, choose **Custom provider**.
4. Under **Provider**, choose the provider you added. **Base URL** is filled in and can no longer be edited.
5. Enter the key. If a number of models appears under the **Model** field, the list was read.
6. Save the profile and press **Test** in the connection test. It sends one short request.

For a provider that is published and in use, see the [OpenKodo plugin](https://github.com/Tettu0530/plyfold-plugins/tree/main/plugins/openkodo).

## Related pages

- [Transforms](/docs/plugins/transforms)
- [Custom providers](/docs/agents/custom-providers)
- [Usage and limits](/docs/agents/usage-limits)
