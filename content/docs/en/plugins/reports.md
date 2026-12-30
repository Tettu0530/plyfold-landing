---
title: Reports
description: Write a plugin that reads test or lint output and shows the number of passes and failures beside the check results of a comparison.
---

A report reads counts and a list of failures from the output of a verification command. The result is shown beside the command in a comparison. Reports need schema 2.

The verification commands themselves are registered by the person using the plugin, on the Repositories screen. See [Verification commands](/docs/compare/verify).

## Write a report

This example reads the output of `cargo test`. The folder is `cargo-test-report`.

`plugin.json`:

```json
{
  "schema": 2,
  "id": "cargo-test-report",
  "name": "cargo test report",
  "version": "0.1.0",
  "description": "Count passed, failed and ignored tests from cargo test output, with each failure",
  "permissions": [],
  "reports": [
    {
      "id": "cargo-test",
      "name": "cargo test",
      "commands": ["cargo test", "cargo nextest run"],
      "transform": "cargo-test.js"
    }
  ]
}
```

`cargo-test.js`:

```js
// Reads the end of `cargo test` output: the "test result" lines (one per test binary) and the panics of failed tests.
function transform(input) {
  let passed = 0, failed = 0, skipped = 0;
  for (const m of input.output.matchAll(/test result: \w+\. (\d+) passed; (\d+) failed; (\d+) ignored/g)) {
    passed += Number(m[1]);
    failed += Number(m[2]);
    skipped += Number(m[3]);
  }
  const failures = [];
  for (const m of input.output.matchAll(/---- (\S+) stdout ----\n[\s\S]*?panicked at ([^:\n]+):(\d+):\d+:\n([^\n]*)/g)) {
    failures.push({ name: m[1], file: m[2], line: Number(m[3]), message: m[4] });
  }
  return { passed, failed, skipped, failures };
}
```

## Which commands it reads

List 1 to 8 commands in `commands`, each up to 200 bytes. The report reads the output of a registered verification command that is the same as one of them or starts with one.

| Verification command | Matches `cargo test` |
| --- | --- |
| `cargo test` | Yes |
| `cargo test -p core` | Yes |
| `cd crates && cargo test` | Yes. A `cd <folder> &&` in front is skipped |
| `cargo tests` | No |

A command registered under a script name, such as `npm test`, does not match even if it runs `cargo test` inside. Add that name to `commands` as well.

If several reports match, only the first one found is used. Plugins you installed come first.

## What it receives

| Key | Content |
| --- | --- |
| `command` | The command that ran |
| `exit_code` | The exit code, or `null` if there is none |
| `output` | The end of the output |
| `files` | The contents of the files listed in `files`. The keys are the paths as you wrote them |

Of a long output, only the end arrives. Formats that print a summary last are easier to read.

## Read result files

Some tools write their results to a file, such as JUnit XML. In that case, list the path in `files`.

```json
"files": ["target/junit.xml"]
```

```js
const xml = input.files["target/junit.xml"];
```

- Paths are relative to the session's folder. You can list up to 8.
- The value is a string. It is `null` if the file is missing, is over 1 MB or is outside the folder.

A file left over from an earlier run is read too. Make the verification command create it again every time.

## What to return

```text
{ passed, failed, skipped?, failures?: [{ name, message?, file?, line? }] }
```

`passed` and `failed` are integers of 0 or more, and are always required. `failures` can have up to 200 entries. An entry without a `name` is skipped.

A report does not change whether the check passed. That is decided by how the command exited. Reports do not run when a command times out or is stopped.

## Test it

If a report's function fails, nothing is shown on screen. The check result looks the same as it would without a report. Try the function with Node first.

1. Save the command's output to a file.

   ```sh
   cargo test > out.txt 2>&1
   ```

2. For the moment, add this line at the end of `cargo-test.js`.

   ```js
   console.log(transform({ command: "cargo test", exit_code: 0, output: require("fs").readFileSync("out.txt", "utf8"), files: {} }));
   ```

3. Run `node cargo-test.js` and check the counts.
4. Delete the added line and `out.txt`, then press **Reload** on the Plugins screen.
5. Press **Run checks** in a comparison.

## Related pages

- [Verification commands](/docs/compare/verify)
- [Transforms](/docs/plugins/transforms)
- [Set up a repository](/docs/git/repository-setup)
