---
title: File formats you can open
description: The formats you can view in the Files pane, such as images, PDF, video and CSV, their size limits, and what to do when a file does not open.
---

The [Files pane](/docs/tools/files) also shows the contents of files that are not text.

## Formats and limits

`png`, `jpg`, `jpeg`, `gif` and `webp` images are shown as they are. The other formats are listed here.

| Type | Extensions | Limit |
| --- | --- | --- |
| SVG | `svg` | 10 MB |
| PDF | `pdf` | 100 MB |
| Video | `mp4` `m4v` `mov` `webm` `ogv` | 256 MB |
| Audio | `mp3` `m4a` `aac` `wav` `flac` `oga` `ogg` `opus` | 100 MB |
| Tables | `csv` `tsv` | Shows the first 1 MB |
| Markdown | `md` `markdown` | Shows the first 1 MB |
| Text and code | Everything else | Shows the first 1 MB and 5,000 lines |

Code is highlighted for its language.

## PDF

- **Zoom in** and **Zoom out** change the size.
- **Fit width** matches the page to the width of the pane.
- You can select and copy text.

The number of pages is shown at the top of the pane.

## SVG

An SVG is shown as an image. Scripts inside it do not run.

## Video and audio

Files play in the pane. Even with a supported extension, some compression formats cannot be played. You then see "This file cannot be played in the app".

## CSV and TSV

The file is shown as a table with the first row as its header. The delimiter is detected automatically.

- **Show raw** switches to the original text, and **Show as table** back to the table.
- A cell shows up to 200 characters. Read the full text in the raw view.
- You cannot edit in the table.

## Files the app cannot open

Files like these show "This file cannot be shown in the app". So do files over the limit.

- Office documents such as Word, Excel and PowerPoint
- Archives such as ZIP
- Fonts
- Images such as `bmp`, `tiff`, `heic` and `psd`
- Videos such as `avi` and `mkv`
- Databases such as SQLite

Press **Open in default app** to open the file in the app your operating system uses for that format.

## Related pages

- [The Files pane](/docs/tools/files)
- [Markdown editor](/docs/tools/markdown)
- [Read the diff](/docs/git/diffs)
