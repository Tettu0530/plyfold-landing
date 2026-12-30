// Scenes for the feature pages' screenshots (assets/screens/). Each scene: optional prepare(world), extra(world) for
// more mock data, init(world) for localStorage, size, clip, and run(page), which clicks the UI into place.
const open = async (page, title) => { await page.getByText(title).first().click(); await page.waitForTimeout(900); };
const diffMock = (w) => ({ fns: { candidate_diff_snapshot: `({ id }) => ['rev1', window.__MOCK__.session_diff({ id })]` } });
module.exports = {
  'git-and-diffs': {
    extra: diffMock,
    init: (w) => `localStorage.setItem('plyfold.diffComments.s-hourly', ${JSON.stringify(JSON.stringify([{ revision: 'rev1', path: 'src/lib/forecast.ts', side: 'new', start: 27, end: 27, excerpt: '  const start = f.hourly.findIndex((p) => p.hour >= from);', id: 'c1', text: 'After 23:00 the next hours are 0, 1, 2 — this skips them. Compare timestamps instead of the hour of the day.', sent: false }]))});`,
    run: async (page) => {
      await open(page, 'Add an hourly forecast chart');
      await page.keyboard.press('Meta+KeyB');
      await page.waitForTimeout(500);
      await page.evaluate(async () => { const m = await import('/src/state/store.ts'); m.useStore.getState().openDiff('s-hourly', 'session'); });
      await page.waitForTimeout(1200);
      await page.waitForTimeout(500);
      await page.getByRole('button', { name: 'Diff comments' }).click({ timeout: 3000 });
      await page.waitForTimeout(800);
      await page.getByText('src/lib/forecast').first().click();
      await page.waitForTimeout(800);
      await page.mouse.move(900, 400); await page.mouse.wheel(0, 260);
      await page.waitForTimeout(600);
    },
  },
};

const H = 3600e3, now = Date.now();
const sha = (i) => ((i + 7) * 2654435761 >>> 0).toString(16).padStart(8, '0') + 'a1c3e5f7b9d2c4e6a8b0c2d4e6f8a0b2c4'.slice(0, 32);
const commits = [
  ['Cache forecast responses per city for 10 minutes', 'claude-personal', 0.7],
  ['Keep failed requests out of the cache', 'claude-personal', 0.6],
  ['Add tests for cache expiry', 'claude-personal', 0.5],
  ['Document the dev server', 'Demo', 26],
  ['Add the saved cities', 'Demo', 30],
  ['Set up the weather board', 'Demo', 54],
];
const gitMock = {
  git_info: { branch: 'plyfold/cache-forecast', base: 'main', ahead_base: 3, behind_base: 0, upstream: 'origin/plyfold/cache-forecast', upstream_gone: null, ahead: 0, behind: 0, changed: 0,
    commits: commits.slice(0, 3).map(([subject, author, h], i) => ({ sha: sha(i), subject, author, time: Math.round((now - h * H) / 1000), pushed: true })),
    remote_url: 'git@github.com:demo/weather-board.git', web_url: 'https://github.com/demo/weather-board', fetched_at: now - 120e3 },
  git_history: { branch: 'plyfold/cache-forecast', head: sha(0), truncated: false,
    branches: [{ name: 'plyfold/cache-forecast', sha: sha(0), remote: false }, { name: 'origin/plyfold/cache-forecast', sha: sha(0), remote: true }, { name: 'main', sha: sha(3), remote: false }, { name: 'origin/main', sha: sha(3), remote: true }],
    tags: [{ name: 'v0.4.0', sha: sha(4) }],
    commits: commits.map(([subject, author, h], i) => ({ sha: sha(i), short_sha: sha(i).slice(0, 7), parents: i < commits.length - 1 ? [sha(i + 1)] : [], author, time: Math.round((now - h * H) / 1000), subject })) },
  pull_request: { number: 42, url: 'https://github.com/demo/weather-board/pull/42', title: 'Cache forecast responses for 10 minutes', state: 'OPEN', draft: false, review: 'APPROVED', checks: { passed: 5, failed: 0, pending: 1 }, failing: [] },
  worktree_status: { dirty: false, commits: 3, target: 'main', checked_out: 'main', merged: false, on_session_branch: true },
  branch_status: [{ plugin: 'ci-status', state: 'pass', label: 'CI: 6 checks passed', url: 'https://github.com/demo/weather-board/actions' }],
  diff_branches: ['main', [{ name: 'main', sha: sha(3), remote: false }]],
};

const form = (name, agent, auth, extra = {}) => ({ name, agent, label: null, auth, base_url: null, isolate: false, config_dir: null, command: null, mcp: [], fallback: null, model: null, provider: null, ...extra });
const details = {
  'claude': { form: form('claude', 'claude', 'login'), supported: ['login'], key_var: null, key_account: null, key_set: false, key_tail: null, shared_with: [], config_dir_env: null },
  'claude-work': { form: form('claude-work', 'claude', 'api', { fallback: null }), supported: ['login', 'api', 'custom'], key_var: 'ANTHROPIC_API_KEY', key_account: 'claude-work/ANTHROPIC_API_KEY', key_set: true, key_tail: '7Qx2', shared_with: [], config_dir_env: 'CLAUDE_CONFIG_DIR' },
  'claude-personal': { form: form('claude-personal', 'claude', 'login', { config_dir: '~/.claude-personal' }), supported: ['login', 'api', 'custom'], key_var: null, key_account: null, key_set: false, key_tail: null, shared_with: [], config_dir_env: 'CLAUDE_CONFIG_DIR' },
  'codex': { form: form('codex', 'codex', 'login'), supported: ['login', 'api', 'custom'], key_var: null, key_account: null, key_set: false, key_tail: null, shared_with: [], config_dir_env: 'CODEX_HOME' },
  'opencode': { form: form('opencode', 'opencode', 'login'), supported: ['login'], key_var: null, key_account: null, key_set: false, key_tail: null, shared_with: [], config_dir_env: null },
};
const usage = [
  { profile: 'claude-work', agent: 'claude', sessions: 14, turns: 96, input: 4210000, output: 312000, cost: 38.4, currency: 'USD', last_used: now - 60e3 },
  { profile: 'claude-personal', agent: 'claude', sessions: 9, turns: 41, input: 1830000, output: 121000, cost: null, currency: null, last_used: now - 41 * 60e3 },
  { profile: 'codex', agent: 'codex', sessions: 11, turns: 58, input: 2650000, output: 188000, cost: null, currency: null, last_used: now - 60e3 },
  { profile: 'opencode', agent: 'opencode', sessions: 3, turns: 7, input: 310000, output: 22000, cost: null, currency: null, last_used: now - 3 * 60e3 },
];
const quota = {
  'claude-personal': { status: 'ready', plan: 'Max', windows: [{ minutes: 300, used_percent: 38, resets_at: now + 2.4 * H, name: null }, { minutes: 10080, used_percent: 61, resets_at: now + 3.2 * 24 * H, name: null }] },
  'codex': { status: 'ready', plan: 'Pro', windows: [{ minutes: 300, used_percent: 12, resets_at: now + 4.1 * H, name: null }, { minutes: 10080, used_percent: 27, resets_at: now + 5 * 24 * H, name: null }] },
};
const profMock = () => ({
  mock: { usage_summary: usage },
  fns: {
    profile_detail: `({ name }) => (${JSON.stringify(details)})[name]`,
    check_profile: `({ name }) => ({ ok: true, first_text_ms: 1840, total_ms: 3120, reply: 'OK', reported_model: 'claude-opus-5-5', configured_model: 'claude-opus-5-5', error: null, at: Math.round(Date.now() / 1000) - 20 })`,
    profile_quota: `({ profile }) => (${JSON.stringify(quota)})[profile] || { status: 'unsupported', plan: null, windows: [] }`,
  },
});
module.exports.profiles = {
  extra: profMock,
  run: async (page) => {
    await page.evaluate(async () => { const m = await import('/src/state/store.ts'); m.useStore.getState().openProfiles(); });
    await page.waitForTimeout(1200);
    await page.getByRole('listbox').getByText('claude-work', { exact: true }).click();
    await page.waitForTimeout(1000);
    await page.getByRole('button', { name: 'Test', exact: true }).click();
    await page.waitForTimeout(800);
    await page.evaluate(() => { for (const i of document.querySelectorAll('input')) { if (i.placeholder === '~/bin/gemini') i.placeholder = '~/.local/bin/claude'; if (i.placeholder === '~/.codex-work') i.placeholder = '~/.claude-work'; } });
    await page.mouse.move(1700/2, 400); await page.mouse.wheel(0, -2000);
    await page.waitForTimeout(400);
  },
};

const browserFns = {
  browser_close: `({ label }) => { document.getElementById('bv-' + label)?.remove(); return null; }`,
  browser_reload: `() => null`,
  browser_open: `({ label, url, rect }) => { let f = document.getElementById('bv-' + label); if (!f) { f = document.createElement('iframe'); f.id = 'bv-' + label; f.style.cssText = 'position:fixed;border:0;z-index:50;background:#fff'; document.body.appendChild(f); } f.src = url; Object.assign(f.style, { left: rect.x + 'px', top: rect.y + 'px', width: rect.width + 'px', height: rect.height + 'px' }); setTimeout(() => { window.__emit('browser', { label, kind: 'loaded', url, title: null }); window.__emit('browser', { label, kind: 'title', url, title: 'Weather board' }); }, 300); return null; }`,
  browser_bounds: `({ label, rect }) => { const f = document.getElementById('bv-' + label); if (f) Object.assign(f.style, { left: rect.x + 'px', top: rect.y + 'px', width: rect.width + 'px', height: rect.height + 'px' }); return null; }`,
  browser_show: `({ label, visible }) => { const f = document.getElementById('bv-' + label); if (f) f.style.display = visible ? '' : 'none'; return null; }`,
};
module.exports['browser-pane'] = {
  extra: () => ({ fns: browserFns }),
  run: async (page) => {
    await open(page, 'Add an hourly forecast chart');
    await page.evaluate(async () => { const { useStore } = await import('/src/state/store.ts'); const s = useStore.getState(); useStore.setState({ focusedPane: s.splitPane(s.focusedPane, 'right', null) }); useStore.getState().openPreview('http://localhost:3142/', 'app:browser'); });
    await page.waitForTimeout(2000);
  },
};

const quad = { kind: 'split', axis: 'column', sizes: [0.5, 0.5], children: [
  { kind: 'split', axis: 'row', sizes: [0.5, 0.5], children: [{ kind: 'leaf', slot: 0 }, { kind: 'leaf', slot: 1 }] },
  { kind: 'split', axis: 'row', sizes: [0.5, 0.5], children: [{ kind: 'leaf', slot: 2 }, { kind: 'leaf', slot: 3 }] }] };
const permEvent = { type: 'permission_requested', session_id: 's-units', permission_id: 'p1', title: 'npx vitest run src/lib/units.test.ts',
  tool_call: { toolCallId: 'u3', title: 'npx vitest run src/lib/units.test.ts', kind: 'execute', status: 'pending', rawInput: { command: 'npx vitest run src/lib/units.test.ts' } },
  options: [{ optionId: 'allow', name: 'Allow', kind: 'allow_once' }, { optionId: 'always', name: 'Always allow', kind: 'allow_always' }, { optionId: 'reject', name: 'Reject', kind: 'reject_once' }] };
module.exports.panes = {
  size: { width: 1280, height: 820 },
  init: () => `localStorage.setItem('plyfold.layout', ${JSON.stringify(JSON.stringify({ layout: quad, panes: ['s-hourly', 's-units', 's-cache', 's-vite'], paneTabs: {}, focusedPane: 0, sidebarOpen: true, sidebarWidth: 240 }))});`,
  run: async (page) => {
    await page.waitForTimeout(1500);
    await page.evaluate((e) => window.__emit('engine', e), permEvent);
    await page.waitForTimeout(1000);
  },
};
module.exports.composer = {
  // The message box and what is above it, in the left one of two panes
  clip: async (page) => {
    const b = await page.locator('[data-session-composer]').first().boundingBox();
    return { x: b.x + 1, y: b.y + b.height - 300, width: b.width - 1, height: 300 };
  },
  run: async (page) => {
    await open(page, 'Add an hourly forecast chart');
    await page.evaluate(async () => { const { useStore } = await import('/src/state/store.ts'); const s = useStore.getState(); s.splitPane(s.focusedPane, 'right', null); useStore.setState({ focusedPane: s.focusedPane }); });
    await page.waitForTimeout(500);
    await page.locator('textarea').first().click();
    await page.keyboard.type('Also show rain as bars');
    await page.getByText('Opus 5.5').first().click();
    await page.waitForTimeout(800);
  },
};
module.exports['usage-limits'] = {
  extra: profMock,
  run: async (page) => {
    await open(page, 'Cache forecast responses for 10 minutes');
    await page.waitForTimeout(800);
    const b = page.locator('button[aria-label^="Usage"], button[title*="%"]').first();
    if (await b.count()) await b.click({ timeout: 5000 }); else console.log('NO QUOTA BUTTON');
    await page.waitForTimeout(1000);
  },
};
