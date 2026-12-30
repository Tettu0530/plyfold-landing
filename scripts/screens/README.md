# App screenshots

Takes the app screenshots in `assets/` (home page) and `assets/screens/` (feature pages) from Plyfold's real frontend.
The frontend runs in Chromium at 2x, with the Tauri IPC replaced by mock data (`mock.cjs`). The repositories
(weather-board, forecast-api), sessions, keys and numbers are made up.

## Files

| File | What it holds |
| --- | --- |
| `shoot.cjs` | Runs the scenes and writes the PNGs |
| `base.cjs` | Opens the page with the IPC mock and draws the macOS window buttons |
| `mock.cjs` | Answers to Tauri commands, built from the world |
| `data.cjs`, `scenario.cjs`, `world.cjs` | Profiles, settings, and the sessions with their transcripts |
| `scenes.cjs` | Feature page scenes: `git-and-diffs`, `profiles`, `browser-pane`, `panes`, `composer`, `usage-limits` |
| `home.cjs` | Home page scenes: `parallel-coding`, `compare-candidates`, `side-chat`, `open-artifact` |
| `fixture/` | weather-board's files the diffs read, and the page the browser pane shows |
| `deck/` | The slide deck the Open Artifact scene shows |

## Taking them

1. Check out the released Plyfold version's frontend somewhere apart from your working copy, and start it on a port
   of its own. For example:

   ```sh
   mkdir -p /tmp/plyfold-shots && cd /tmp/plyfold-shots
   git -C ~/projects/plyfold archive v0.33.0 apps/desktop | tar -x
   cd apps/desktop && npm ci && npx vite --port 1430 --strictPort
   ```

2. For `open-artifact`: start an Open Artifact daemon with a home of its own, and publish the deck. The script prints
   the deck's URL.

   ```sh
   CLI=/tmp/plyfold-shots/apps/desktop/node_modules/@open-artifact/cli/scripts/open-artifact.mjs
   export OPEN_ARTIFACT_HOME=/tmp/plyfold-shots/oa
   node $CLI daemon run --port 4791 &
   export OA_VIEW=$(node scripts/screens/deck.cjs $CLI)
   ```

3. Take every scene, or the ones you name (`PLAYWRIGHT_CHANNEL=chrome` uses the installed Chrome):

   ```sh
   node scripts/screens/shoot.cjs
   node scripts/screens/shoot.cjs panes composer
   ```

   `PLYFOLD_URL` points at another frontend address (default `http://localhost:1430`). `SCREENS_OUT=<folder>` writes
   the images there instead of over the present ones, to look at them first. Three scenes are taken at a time, as pages
   of one browser.

4. Look at each image, copy it to `assets/` if it went elsewhere, then run `pnpm og`: the share images use these
   screenshots.

When a release changes the UI, a scene may click the wrong place or a command may need a new answer. `base.cjs`
prints page errors. Commands the mock does not answer return null, and `shoot.cjs` lists them as "unanswered": give them
an answer of the shape in Plyfold's `apps/desktop/src/lib/api.ts` and `types.ts`.
