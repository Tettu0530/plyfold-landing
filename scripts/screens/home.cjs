// Scenes for the home page images: two agents side by side, Compare, side chat
const H = 3600e3, MIN = 60e3, now = Date.now();
const prompt = 'Forecasts are cached for 10 minutes. Add tag-based invalidation, so saving a city clears only that city\'s forecasts. Keep TTL expiry.';
const patch1 = `diff --git a/src/lib/cache.ts b/src/lib/cache.ts
--- a/src/lib/cache.ts
+++ b/src/lib/cache.ts
@@ -1,6 +1,18 @@
-const entries = new Map<string, { at: number; value: unknown }>();
+const entries = new Map<string, { at: number; value: unknown; tags: string[] }>();
+const byTag = new Map<string, Set<string>>();
 
-export function put(key: string, value: unknown) {
-  entries.set(key, { at: Date.now(), value });
+export function put(key: string, value: unknown, tags: string[] = []) {
+  entries.set(key, { at: Date.now(), value, tags });
+  for (const t of tags) (byTag.get(t) ?? byTag.set(t, new Set()).get(t)!).add(key);
+}
+
+/** Drops every entry tagged with \`tag\` */
+export function invalidate(tag: string) {
+  for (const key of byTag.get(tag) ?? []) entries.delete(key);
+  byTag.delete(tag);
 }
`;
const files = (n) => n;
function world(w) {
  const T = (m) => now - m * MIN;
  const mk = (id, profile, agent, model, info, steps, closing) => {
    w.session({ id, title: 'Tag-based cache invalidation', profile, agent, status: 'idle', age: 34, touched: 6, model, group: 'g-tags', info });
    w.turn(id, T(33), prompt, [...steps, { say: closing }].map((x, i) => ({ ...x, dt: (id === 's-tag1' ? 52000 : 44000) + i * 3000 })));
    w.diffs[id] = { patch: patch1, numstat: id === 's-tag1' ? '14\t3\tsrc/lib/cache.ts\n9\t1\tsrc/lib/forecast.ts\n38\t0\tsrc/lib/cache.test.ts' : '11\t2\tsrc/lib/cache.ts\n6\t1\tsrc/lib/forecast.ts\n29\t0\tsrc/lib/cache.test.ts\n4\t0\tsrc/lib/version.ts' };
  };
  const steps = (who) => [
    { think: 'The cache is a Map keyed by URL. I need a tag index next to it so a city save can drop only its entries.' },
    { tool: { id: who + '1', title: 'Read src/lib/cache.ts', kind: 'read' } },
    { tool: { id: who + '2', title: 'Read src/lib/forecast.ts', kind: 'read' } },
    { plan: [['Trace cache reads, writes and expiry', 'completed'], ['Add tag-based invalidation', 'completed'], ['Run the cache tests and type check', 'completed']] },
    { tool: { id: who + '3', title: 'Edit src/lib/cache.ts', kind: 'edit', content: w.diffC(require('./data.cjs').WT('s-tag1') + '/src/lib/cache.ts', 'a\n', 'a\nb\n') } },
    { tool: { id: who + '4', title: 'npm test -- cache', kind: 'execute', content: w.text('✓ 18 tests passed') } },
  ];
  mk('s-tag1', 'claude-work', 'claude', 'opus', w.claudeInfo('opus', 'high'), steps('a'), 'Each entry now keeps its tags, and a tag index maps a tag to its keys. Saving a city calls invalidate(`city:<id>`), which evicts those entries at once; TTL expiry is unchanged. 18 tests pass.');
  mk('s-tag2', 'codex', 'codex', null, w.codexInfo('high'), steps('b'), 'Each tag has a version number. An entry stores the versions it was written with, and a read discards it when a version moved on. Saving a city bumps its tag; TTL expiry is unchanged. 18 tests pass.');
  w.infos['s-tag1'].last_turn = { usage: { input: 61200, output: 8400, cached_read: 120000, cached_write: 0, thought: 0, total: 189600 }, elapsed_ms: 412000, ttft_ms: 1900, tokens_per_sec: 62, estimated: false };
  w.infos['s-tag1'].cost = { amount: 0.82, currency: 'USD' };
  for (const e of w.history['s-tag2']) if (e.payload.includes('"stopReason"')) e.payload = e.payload.replace('"inputTokens":21400', '"inputTokens":17800').replace('"cachedReadTokens":38200', '"cachedReadTokens":31600');
  // The summary and the verdict are sessions of their own (side sessions, not listed)
  const side = (id, profile, agent, text) => {
    w.session({ id, title: id, profile, agent, status: 'idle', age: 8, touched: 5, repo: null });
    Object.assign(w.sessions[w.sessions.length - 1], { side_of: 's-tag1', worktree_path: null, branch: null });
    w.turn(id, T(7), 'Compare the candidates.', [{ say: text }]);
  };
  side('s-summary', 'opencode', 'opencode', JSON.stringify({ findings: [
    { kind: 'common', text: 'Both keep TTL expiry and clear only the entries tagged with the saved city.', candidates: [1, 2] },
    { kind: 'differences', text: 'Candidate 1 evicts matching entries at once with a tag index. Candidate 2 bumps a version per tag and drops stale entries when they are read.', candidates: [1, 2] },
    { kind: 'tests', text: 'Both add cache tests; the same 18 tests pass in each worktree.', candidates: [1, 2] },
  ] }));
  side('s-verdict', 'opencode', 'opencode', 'Take: claude-work\n\nBoth pass the same checks. claude-work frees memory as soon as a city is saved, and its change is easier to follow than version bookkeeping.');
  w.infos['s-tag2'].last_turn = { usage: { input: 48100, output: 6900, cached_read: 90000, cached_write: 0, thought: 0, total: 145000 }, elapsed_ms: 356000, ttft_ms: 2400, tokens_per_sec: 55, estimated: false };
}
const evidence = (id) => ({ revision: 'rev-' + id, reviews: {}, checks: { revision: 'rev-' + id, results: [
  { command: 'npm test', status: 'passed', exit_code: 0, duration_ms: id === 's-tag1' ? 8400 : 9100, output: '✓ 18 tests passed', truncated: false, report: { name: 'Vitest', passed: 18, failed: 0, skipped: 0, failures: [] } },
  { command: 'npx tsc --noEmit', status: 'passed', exit_code: 0, duration_ms: 5200, output: '', truncated: false, report: null },
] } });
function heroWorld(w) {
  const T = (m) => now - m * MIN;
  const steps = (who, plan, say) => [
    { think: 'The cache is a Map keyed by URL. A city save has to drop only its own entries.' },
    { tool: { id: who + '1', title: 'Read src/lib/cache.ts', kind: 'read' } },
    { tool: { id: who + '2', title: 'Read src/lib/forecast.ts', kind: 'read' } },
    { plan },
    { say },
    { tool: { id: who + '3', title: 'Edit src/lib/cache.ts', kind: 'edit', content: w.diffC(require('./data.cjs').WT('s-h' + who) + '/src/lib/cache.ts', 'a\n', 'a\nb\nc\n') } },
    { tool: { id: who + '4', title: 'Edit src/lib/cache.test.ts', kind: 'edit', content: w.diffC(require('./data.cjs').WT('s-h' + who) + '/src/lib/cache.test.ts', '', 'a\nb\nc\nd\n') } },
    { tool: { id: who + '5', title: 'npm test -- cache', kind: 'execute', status: 'in_progress', input: { command: 'npm test -- cache' } } },
  ].map((x, i) => ({ ...x, dt: 40000 + i * 9000 }));
  w.session({ id: 's-ha', title: 'Tag-based cache invalidation', profile: 'claude-work', agent: 'claude', status: 'working', age: 9, touched: 0, model: 'opus', group: 'g-hero', info: w.claudeInfo('opus', 'high') });
  w.turn('s-ha', T(8), prompt, steps('a', [['Trace cache reads, writes and expiry', 'completed'], ['Add a tag index and invalidate(tag)', 'completed'], ['Run the cache tests and type check', 'in_progress']],
    'I\'ll keep a tag index next to the entries, so invalidate(tag) can evict exactly the keys written with that tag. TTL expiry stays as it is.'), { open: true });
  w.session({ id: 's-hb', title: 'Tag-based cache invalidation', profile: 'codex', agent: 'codex', status: 'working', age: 9, touched: 0, group: 'g-hero', info: w.codexInfo('high') });
  w.turn('s-hb', T(8), prompt, steps('b', [['Find where forecasts are cached', 'completed'], ['Version each tag and check versions on read', 'completed'], ['Run the tests', 'in_progress']],
    'I will give each tag a version number. An entry records the versions it was written with, and a read drops it once a version has moved on.'), { open: true });
  w.infos['s-ha'].live = { started_at_ms: T(8), elapsed_ms: 8 * MIN, ttft_ms: 1700, streamed_chars: 3900, est_tokens_per_sec: 61 };
  w.infos['s-hb'].live = { started_at_ms: T(8), elapsed_ms: 8 * MIN, ttft_ms: 2300, streamed_chars: 3100, est_tokens_per_sec: 54 };
}
const pair = { kind: 'split', axis: 'row', sizes: [0.5, 0.5], children: [{ kind: 'leaf', slot: 0 }, { kind: 'leaf', slot: 1 }] };
const restore = () => ({ mock: { get_settings: { settings: { ...require('./data.cjs').settings, restore_panes: true }, config_path: '', state_dir: '' } } });

function sideWorld(w) {
  const T = (m) => now - m * MIN;
  w.session({ id: 's-side', title: 'Side chat', profile: 'claude-work', agent: 'claude', status: 'idle', age: 3, touched: 1 });
  Object.assign(w.sessions[w.sessions.length - 1], { side_of: 's-hourly' });
  w.turn('s-side', T(2), 'Why draw the chart as an SVG path instead of using a chart library?', [
    { say: 'The task asked to keep it dependency-free, and the chart is small: 12 points on one line with three hour labels. A plain SVG path covers that in about 30 lines, scales with the card, and adds nothing to the bundle.\n\nIf the cards later need tooltips, zooming or several series, a library would start to pay for itself.' },
  ]);
}

// The deck's view URL from deck.cjs
const OA_VIEW = process.env.OA_VIEW;
function artifactWorld(w) {
  const T = (m) => now - m * MIN;
  w.session({ id: 's-deck', title: 'Slides for the forecast cache rollout', profile: 'claude-work', agent: 'claude', status: 'idle', age: 12, touched: 2, model: 'opus' });
  w.turn('s-deck', T(11), 'Make a short slide deck for Thursday\'s review: why we cache forecasts, how saving a city clears them, and the rollout plan.', [
    { tool: { id: 'd1', title: 'Read src/lib/cache.ts', kind: 'read' } },
    { tool: { id: 'd2', title: 'Read docs/rollout.md', kind: 'read' } },
    { tool: { id: 'd3', title: 'mcp__open-artifact__Artifact', kind: 'other', content: w.text('{"url":"open-artifact://artifact/forecast-cache-rollout"}') } },
    ...['cover', 'problem', 'approach', 'rollout'].map((n, i) => ({ tool: { id: 'd' + (4 + i), title: `Write project/slides/${n}.html`, kind: 'edit', content: w.diffC(`/Users/demo/.open-artifact/artifacts/forecast-cache-rollout/project/slides/${n}.html`, '', '<section>\n' + 'x\n'.repeat(6 + i * 3) + '</section>\n') } })),
    { say: 'The deck is ready: a cover, the request numbers, how the cache and the tag index work, and a three-week rollout. It is open in the Artifacts pane, where you can edit the slides or present them.' },
  ].map((x, i) => ({ ...x, dt: 20000 + i * 5000 })));
}

module.exports = {
  'open-artifact': {
    size: { width: 1280, height: 682 },
    prepare: artifactWorld,
    run: async (page) => {
      if (!OA_VIEW) throw new Error('open-artifact needs OA_VIEW, the deck URL that deck.cjs prints');
      await page.getByText('Slides for the forecast cache rollout').first().click(); await page.waitForTimeout(900);
      await page.evaluate(async (url) => { const m = await import('/src/state/store.ts'); const s = m.useStore.getState(); const slot = s.splitPane(s.focusedPane, 'right', null); s.openArtifact(url + '#slide-~problem', 'app:artifacts', slot); const L = m.useStore.getState().layout; if (L && L.kind === 'split') m.useStore.setState({ layout: { ...L, sizes: [0.36, 0.64] } }); }, OA_VIEW);
      await page.waitForTimeout(4500);
      // The deck opens with its properties beside it: close them, for a larger slide
      await page.frames().find((f) => f.url().includes('/slides/')).getByLabel('Properties').first().click();
      await page.waitForTimeout(1500);
    },
  },
  'parallel-coding': {
    size: { width: 1280, height: 676 },
    prepare: heroWorld,
    init: () => `localStorage.setItem('plyfold.layout', ${JSON.stringify(JSON.stringify({ layout: pair, panes: ['s-ha', 's-hb'], paneTabs: {}, focusedPane: 0, sidebarOpen: true, sidebarWidth: 240 }))});`,
    extra: restore,
    run: async (page) => { await page.waitForTimeout(1500); },
  },
  'side-chat': {
    size: { width: 1280, height: 753 },
    prepare: sideWorld,
    init: () => `localStorage.setItem('plyfold.sidePanelWidth', '460');`,
    run: async (page) => {
      await page.getByText('Add an hourly forecast chart').first().click(); await page.waitForTimeout(900);
      await page.evaluate(async () => { const m = await import('/src/state/store.ts'); await m.useStore.getState().openSideChat('s-hourly'); });
      await page.waitForTimeout(1500);
    },
  },
  'compare-candidates': {
    prepare: world,
    extra: () => ({ mock: { get_settings: { settings: { ...require('./data.cjs').settings, restore_panes: true }, config_path: '', state_dir: '' } }, fns: { candidate_evidence: `({ id }) => (${JSON.stringify({ 's-tag1': evidence('s-tag1'), 's-tag2': evidence('s-tag2') })})[id]`, comparison_revision: `({ id }) => 'rev-' + id` } }),
    size: { width: 1280, height: 871 },
    init: () => `localStorage.setItem('plyfold.verdicts', JSON.stringify({ 'g-tags': 's-verdict' })); localStorage.setItem('plyfold.comparisonSummaries', JSON.stringify({ 'g-tags': { session_id: 's-summary', candidates: [
      { session_id: 's-tag1', profile: 'claude-work', branch: 'plyfold/s-tag1', diff: 'full', failed: false, has_checks: true },
      { session_id: 's-tag2', profile: 'codex', branch: 'plyfold/s-tag2', diff: 'full', failed: false, has_checks: true }] } }));`,
    run: async (page) => {
      // Restoring panes with none saved opens two: the empty one on the right goes
      await page.evaluate(async () => { const m = await import('/src/state/store.ts'); for (const id of ['s-tag1', 's-tag2', 's-verdict', 's-summary']) await m.loadSession(id); m.useStore.getState().closePane(1); const s = m.useStore.getState(); await s.openInPane('compare:g-tags', s.focusedPane, 'compare:g-tags'); });
      await page.waitForTimeout(1800);
      await page.mouse.move(760, 500); await page.mouse.wheel(0, 300);
      await page.waitForTimeout(600);
    },
  },
};
