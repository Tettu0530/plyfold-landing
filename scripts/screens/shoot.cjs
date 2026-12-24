// Takes the landing page's app screenshots from Plyfold's real frontend. See README.md for the setup.
//   node scripts/screens/shoot.cjs            every scene
//   node scripts/screens/shoot.cjs panes composer
const fs = require('fs');
const path = require('path');
const { launch } = require('./base.cjs');
const mockSource = require('./mock.cjs');

const APP = process.env.PLYFOLD_URL || 'http://localhost:1430';
const assets = path.join(__dirname, '../../assets');
const scenes = { ...require('./scenes.cjs'), ...require('./home.cjs') };
// The home page's images live in assets/, the feature pages' in assets/screens/
const home = new Set(['parallel-coding', 'compare-candidates', 'side-chat', 'open-artifact']);
const board = fs.readFileSync(path.join(__dirname, 'fixture/board.html'), 'utf8');

async function shoot(name) {
  const s = scenes[name];
  if (!s) throw new Error(`no scene ${name}; scenes: ${Object.keys(scenes).join(', ')}`);
  // Each scene gets a fresh world: world.cjs builds it at require time
  for (const m of ['./world.cjs', './scenario.cjs']) delete require.cache[require.resolve(m)];
  const w = require('./world.cjs');
  if (s.prepare) s.prepare(w);
  const { browser, page } = await launch(mockSource(w, s.extra ? s.extra(w) : {}), s.size || {});
  if (s.init) await page.addInitScript({ content: s.init(w) });
  // The browser pane's dev server
  await page.route('http://localhost:3142/**', (r) => r.fulfill({ contentType: 'text/html', body: board }));
  await page.goto(APP);
  await page.waitForTimeout(1200);
  await s.run(page, w);
  await page.waitForTimeout(800);
  const out = path.join(assets, home.has(name) ? '' : 'screens', `${name}.png`);
  await page.screenshot({ path: out, clip: typeof s.clip === 'function' ? await s.clip(page) : s.clip });
  await browser.close();
  console.log(path.relative(process.cwd(), out));
}

(async () => {
  const names = process.argv.slice(2);
  for (const name of names.length ? names : Object.keys(scenes)) await shoot(name);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
