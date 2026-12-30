---
title: Package and share
description: Put a plugin into a .plyfold-plugin file and hand it out, see why a package is refused, and add a plugin to the official ones.
---

You can hand out a plugin as a single file. The person who receives it can check what is in it before installing.

## Make the file

A `.plyfold-plugin` file is a zip of the plugin folder. Run this from inside the folder:

```sh
zip -r ../hello-0.1.0.plyfold-plugin .
```

You can choose any name in place of `hello-0.1.0`. Including the version makes files easier to tell apart. If you do not have the `zip` command, make a zip file and change its extension to `.plyfold-plugin`.

Put `plugin.json` at the top of the zip, or inside the only folder at the top. Both forms can be installed.

Hidden files are included too. Keep `.git`, `node_modules` and test data outside the plugin folder. `.DS_Store` and `__MACOSX` are skipped during the install.

## Check before you share

1. Raise the `version` in `plugin.json`.
2. Look for keys or URLs of your own left in scripts and settings.
3. Make the file and open it yourself with **Manual install** on the Plugins screen.
4. On the confirmation screen, check the commands, **Runs at**, **What it can do** and the hosts it connects to. If there is a permission you do not use, delete it from `plugin.json`.
5. Press **Install** and check that the plugin works.

If you already have a plugin with the same ID, the contents of its folder are replaced.

> [!WARNING]
> If you develop directly in the plugin folder, copy it somewhere else before you install the file. Files you did not package are deleted by the replacement.

## Why a package is refused

If any of these applies, you see **Could not open the package** with the reason, and the file cannot be installed.

- It has more than 200 files
- It unpacks to more than 4 MB
- It contains a symbolic link
- It has a path that points outside the folder, such as one with `..` or an absolute path
- `plugin.json` is not in one of the expected places
- It does not load as a plugin. This includes a `schema` that the person's version of Plyfold does not know

## Hand it out

You can put the file anywhere, such as a chat, a shared folder or a release page. The steps for the person who receives it are in [Use plugins](/docs/plugins/use).

Share a new version the same way. Plugins you hand out yourself get no update notice. Installing a file with the same `id` replaces the contents and keeps the saved keys. If you change a `name` in `secrets`, the key has to be entered again.

To share through a repository, you can also put the folder in `.plyfold/plugins/<id>/` without packaging it. See [Write your first plugin](/docs/plugins/first).

## Add it to the official plugins

**Discover** on the Plugins screen lists the official plugins released from the [plyfold-plugins](https://github.com/Tettu0530/plyfold-plugins) repository. Pull requests to it are welcome.

The repository has scripts for checking and packaging.

```sh
node scripts/check.mjs
scripts/pack.sh <id>
```

Once a plugin is in the list, raising its version makes the **Update to (version)** button appear.

## Related pages

- [Use plugins](/docs/plugins/use)
- [Plugin permissions and safety](/docs/plugins/permissions)
- [Plugin reference](/docs/plugins/reference)
