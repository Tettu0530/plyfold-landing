---
title: Themes
description: Add colors for the whole app with a plugin. Covers the five required colors, how the rest are filled in, and the contrast a theme needs.
---

A theme is only a list of colors. You write no CSS and no script. Themes need schema 7.

A theme you add appears in **Theme** under **Appearance** in Settings, next to the built-in ones. Only themes from plugins you installed yourself can be used. A repository's plugin cannot change how the app looks.

## Make one from five colors

Make a folder named `vivid-themes` and write its `plugin.json`.

```json
{
  "schema": 7,
  "id": "vivid-themes",
  "name": "Vivid themes",
  "version": "0.1.0",
  "themes": [
    {
      "id": "aubergine",
      "name": "Aubergine",
      "scheme": "dark",
      "colors": {
        "background": "#1c1024",
        "foreground": "#f6ecfb",
        "card": "#28182f",
        "muted": "#3b2547",
        "muted_foreground": "#bda6c9"
      }
    }
  ]
}
```

| Key | Content |
| --- | --- |
| `id` | Lowercase letters, digits and hyphens. The chosen theme is saved by this value and the plugin's `id` |
| `name` | The name shown on screen. Up to 40 characters |
| `scheme` | `dark` or `light`. It decides the window frame and how the colors you leave out are filled in |
| `colors` | The list of colors. The five above are required |

One plugin can hold up to 16 themes.

## Add more colors

The remaining colors are filled in from the ones you wrote or from Plyfold's own. Add only the ones you want to change.

```json
{
  "id": "tangerine",
  "name": "Tangerine",
  "scheme": "light",
  "colors": {
    "background": "#fff3e6",
    "foreground": "#33180a",
    "card": "#ffe3c7",
    "popover": "#fffaf4",
    "sidebar": "#ffd6ad",
    "muted": "#ffd0a1",
    "muted_foreground": "#6e4022",
    "border": "#b4500038",
    "input": "#b450005c",
    "primary": "#bf3d00",
    "primary_foreground": "#ffffff",
    "focus": "#bf3d00",
    "syntax_keyword": "#a02c00",
    "syntax_string": "#2f5a10",
    "syntax_constant": "#7a2f7a",
    "syntax_function": "#1a3fb8"
  }
}
```

Write colors as `#rrggbb`. Only `border` and `input` accept `#rrggbbaa`, which adds transparency. Color names such as `red` and `rgb()` are not accepted.

## List of colors

| Color | Used for | When left out |
| --- | --- | --- |
| `background` | The window's background | Required |
| `foreground` | Text | Required |
| `card` | Cards and other raised surfaces | Required |
| `muted` | Emphasized surfaces | Required |
| `muted_foreground` | Secondary text | Required |
| `popover` | Menus and dialogs | `card` |
| `sidebar` | The sidebar, title bar and status bar | `card` |
| `border` | Lines | `foreground` at 15% |
| `input` | Outlines of inputs | `foreground` at 25% |
| `primary` | The main button | `foreground` |
| `primary_foreground` | The main button's label | `background` |
| `hover` | The surface under the pointer | `muted` |
| `focus` | The focus ring | `muted_foreground` |
| `terminal` | The terminal's background | `background` |
| `command` | A slash command in the message box | Plyfold's own |
| `working` | Working and similar states, and added lines | Plyfold's own |
| `permission` | The state of waiting for permission | Plyfold's own |
| `stalled` | The state of an agent that has stopped responding | Plyfold's own |
| `error` | The error state, and removed lines | Plyfold's own |
| `syntax_keyword`, `syntax_string`, `syntax_constant` | Keywords, strings and constants in code | Plyfold's own |
| `syntax_function`, `syntax_parameter` | Functions and parameters in code | `foreground` |
| `syntax_comment`, `syntax_punctuation` | Comments and punctuation in code | `muted_foreground` |

"Plyfold's own" is the dark or the light color, depending on `scheme`.

Keep `working` green, `permission` yellow, `stalled` orange and `error` red. People read a session's state by these colors.

## Contrast a theme needs

A theme without enough contrast (WCAG contrast ratio) is not loaded, so that permission requests and errors never fade into the background.

| Text | Surfaces behind it | Ratio needed |
| --- | --- | --- |
| `foreground` | `background`, `card`, `popover`, `sidebar`, `muted`, `hover` | 4.5 |
| `foreground` | `terminal` | 4.5 |
| `primary_foreground` | `primary` | 4.5 |
| `muted_foreground`, `command`, `working`, `permission`, `stalled`, `error` | `background`, `card`, `popover`, `sidebar`, `muted`, `hover` | 3 |
| Colors that start with `syntax_` | `background`, `card` | 3 |

Colors that were filled in for you are checked too. If `muted` is too light, a theme can be refused because of `error`, even though you did not write that color. The reason names the pair of colors whose ratio is too low, and the ratio they have now.

If one theme has a problem, the other themes and commands in the same plugin are not loaded either.

## Try the colors

1. Press **Reload** on the Plugins screen. Open the plugin's row in **Installed** to see a sample.
2. Choose the theme under **Appearance** in Settings.
3. Edit the colors in `plugin.json` and press **Reload** again. If the theme is in use, the colors change at once.

Open the places where the colors differ, such as buttons, diffs, the terminal and permission requests, and look at each of them.

If the plugin of the theme in use is removed or can no longer be loaded, the app switches to Dark. Settings shows **The plugin with this theme is not loaded, so Dark is shown**.

## Related pages

- [Write your first plugin](/docs/plugins/first)
- [Package and share](/docs/plugins/share)
- [Settings](/docs/reference/settings)
