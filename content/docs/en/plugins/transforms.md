---
title: Transforms
description: Turn a provider's response into a model list or usage with a small JavaScript function, and test that function with Node.
---

A transform is a small function that turns a response into a form Plyfold can read. Use one to calculate a percentage from amounts, or to show only some of the models in a list. Transforms need schema 2.

If pointing at the values is enough, use the JSON Pointers described in [Providers](/docs/plugins/providers).

## Calculate usage

Set `schema` in `plugin.json` to `2` and give `usage` a `transform`. `windows` is not needed.

```json
"usage": { "url": "https://api.example.dev/usage", "transform": "usage.js" }
```

Put `usage.js` in the plugin folder.

```js
// usage.js
function transform(response) {
  return {
    plan: response.tier,
    windows: [{ minutes: 300, used_percent: (response.spent / response.cap) * 100, resets_at: response.reset }],
  };
}
```

Plyfold makes the request. The function receives only the response, parsed as JSON. It does not receive the key or the headers.

## Filter the model list

`models` can have a `transform` in the same way. `list` and `id` are not needed.

```json
"models": { "url": "https://api.example.dev/v1/models", "transform": "models.js" }
```

```js
// models.js: an example that lists only the models for chat
function transform(response) {
  return response.data
    .filter((m) => m.type === "chat")
    .map((m) => ({ id: m.id, name: m.display_name }));
}
```

The names `type` and `display_name` are made up for this example. Use the ones in your service's response.

## What to return

| Used in | Return value |
| --- | --- |
| `models` | `[{ id, name?, efforts? }]` |
| `usage` | `{ plan?, windows: [{ minutes?, name?, used_percent, resets_at? }] }` |

Fields marked `?` are optional.

- Return `used_percent` as a number. A value outside 0 to 100 becomes 0 or 100.
- `resets_at` is a time in epoch seconds, epoch milliseconds or RFC 3339.
- An entry of another shape is skipped.
- At most 500 models and 8 `windows` are read.

If the overall shape is wrong, the transform fails. Return an array for `models`, and an object with an array named `windows` for `usage`.

## Rules for the script

- Name the function `transform` and make it synchronous.
- Keep everything in one file. `import` and `require` are not available.
- There is no `console`, no timers, no `fetch` and no `plyfold`.
- The file can be up to 64 KB. The function can compute for up to 2 seconds and use up to 32 MB of memory.

The same rules apply to the functions of [reports](/docs/plugins/reports) and [context breakdowns](/docs/plugins/context).

## Test it

A transform is plain JavaScript, so you can try it with Node first. For the moment, add a line at the end of the file that passes in a made-up response.

```js
console.log(transform({ tier: "Pro", spent: 3, cap: 12, reset: 1790000000 }));
```

```sh
node usage.js
```

If `used_percent` is `25`, the function works. Plyfold has no `console`, so delete the line before you reload.

When a `models` transform fails, **Could not load models** and the reason appear under the profile's **Model** field. When a `usage` transform fails, the usage shows **The plugin could not read the usage limits** and the reason.

## Related pages

- [Providers](/docs/plugins/providers)
- [Reports](/docs/plugins/reports)
- [Plugin reference](/docs/plugins/reference)
