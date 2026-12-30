// Takes the landing page's app screenshots from Plyfold's real frontend. See README.md for the setup.
//   node scripts/screens/shoot.cjs            every scene
//   node scripts/screens/shoot.cjs panes composer
const fs = require('fs');
const path = require('path');
const { launch, open } = require('./base.cjs');
const mockSource = require('./mock.cjs');

const APP = process.env.PLYFOLD_URL || 'http://localhost:1430';
// SCREENS_OUT writes somewhere else than assets/, to look at the images before they replace the present ones
const assets = process.env.SCREENS_OUT ? path.resolve(process.env.SCREENS_OUT) : path.join(__dirname, '../../assets');
const scenes = { ...require('./scenes.cjs'), ...require('./home.cjs') };
// The home page's images live in assets/, the feature pages' in assets/screens/
const home = new Set(['parallel-coding', 'compare-candidates', 'side-chat', 'open-artifact']);
const board = fs.readFileSync(path.join(__dirname, 'fixture/board.html'), 'utf8');

async function shoot(browser, name) {
  const s = scenes[name];
  if (!s) throw new Error(`no scene ${name}; scenes: ${Object.keys(scenes).join(', ')}`);
  // Each scene gets a fresh world: world.cjs builds it at require time
  for (const m of ['./world.cjs', './scenario.cjs']) delete require.cache[require.resolve(m)];
  const w = require('./world.cjs');
  if (s.prepare) s.prepare(w);
  const mock = mockSource(w, s.extra ? s.extra(w) : {});
  const init = s.init?.(w);
  const page = await open(browser, name, mock, s.size);
  if (init) await page.addInitScript({ content: init });
  // The browser pane's dev server
  await page.route('http://localhost:3142/**', (r) => r.fulfill({ contentType: 'text/html', body: board }));
  await page.goto(APP);
  await page.waitForTimeout(1200);
  // Room for a profile's name beside "Waiting for permission". composer.png is as wide as its pane, so it keeps the default
  if (name !== 'composer') await page.evaluate(async () => (await import('/src/state/store.ts')).useStore.setState({ sidebarWidth: 240 }));
  await s.run(page, w);
  await page.waitForTimeout(800);
  const out = path.join(assets, home.has(name) ? '' : 'screens', `${name}.png`);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  await page.screenshot({ path: out, clip: typeof s.clip === 'function' ? await s.clip(page) : s.clip });
  const unhandled = await page.evaluate(() => [...new Set(window.__MOCK_LOG__.filter((c) => c.endsWith(' (unhandled)')))]);
  if (unhandled.length) console.log(`[${name}] unanswered:`, unhandled.map((c) => c.replace(' (unhandled)', '')).join(', '));
  await page.close();
  console.log(path.relative(process.cwd(), out));
}

(async () => {
  const queue = process.argv.slice(2);
  if (!queue.length) queue.push(...Object.keys(scenes));
  const browser = await launch();
  let failed = false;
  // Three at a time, in one browser
  const work = async () => {
    for (let name; (name = queue.shift()); )
      await shoot(browser, name).catch((e) => {
        failed = true;
        console.error(`[${name}]`, e);
      });
  };
  await Promise.all([work(), work(), work()]);
  await browser.close();
  if (failed) process.exit(1);
})();
