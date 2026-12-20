// Builds the in-page mock source from the world
const d = require('./data.cjs');
module.exports = function mockSource(w, extra = {}) {
  const files = {};
  for (const [id, df] of Object.entries(w.diffs)) {
    files[id] = df.numstat.trim().split('\n').map((l) => { const [a, r, p] = l.split('\t'); return { path: p, added: +a, removed: +r, untracked: false, binary: false }; });
  }
  const data = { d, sessions: w.sessions, history: w.history, infos: w.infos, diffs: w.diffs, files, extra };
  return `
  window.__DATA__ = ${JSON.stringify(data)};
  (() => {
    const D = window.__DATA__;
    const repos = [...new Set(D.sessions.map(s => s.repo_path).filter(Boolean))];
    const repoSettings = (p) => ({ name: '', setup: 'npm ci', copy: ['.env.local'], allow: ['read'], review: '', reviewer: '', checks: ['npm test', 'npx tsc --noEmit'] });
    const empty = { files: [], patch: '' };
    window.__MOCK__ = Object.assign({
      get_settings: { settings: D.d.settings, config_path: '~/Library/Application Support/plyfold/config.toml', state_dir: '~/Library/Application Support/plyfold' },
      list_profiles: D.d.profiles,
      list_sessions: D.sessions,
      list_repos: repos.map(path => ({ path, settings: repoSettings(path) })),
      list_tasks: [], waiting_mail: [], mail_asks: [], set_ui_lang: null, 'plugin:webview|set_webview_zoom': null, branch_status: [], git_info: null, scheduled_resumes: [], take_opened_packages: [], list_plugins: [], list_providers: [], shared_mcp: [],
      'plugin:window|scale_factor': 2, 'plugin:window|is_fullscreen': false,
      app_info: { version: '0.25.0', license: 'MIT', repository: 'https://github.com/Tettu0530/plyfold', tauri: '2.9', os_name: 'macOS', os: '15.4', arch: 'aarch64', agents: [] },
      session_history: ({ id }) => { const ev = D.history[id] || []; return { events: ev, upto: ev.length ? ev[ev.length - 1].id : 0 }; },
      transcript_pages: () => null, save_transcript_pages: true,
      session_info: ({ id }) => D.infos[id] || null,
      session_diff: ({ id }) => D.diffs[id] ? { files: D.files[id], patch: D.diffs[id].patch } : empty,
      session_diff_stats: ({ id }) => { const f = D.files[id] || []; return { files: f.length, added: f.reduce((a, x) => a + x.added, 0), removed: f.reduce((a, x) => a + x.removed, 0) }; },
      worktree_status: { dirty: true, commits: 0, target: 'main', merged: false, on_session_branch: true },
      get_approval_mode: 'ask', workflows: [], workflow_activity: {}, usage_summary: [],
      profile_quota: { status: 'unsupported', plan: null, windows: [] },
      search_files: [], plugin_commands: [], folder_is_git: true,
    }, D.extra.mock || {});
    for (const [k, v] of Object.entries(D.extra.fns || {})) window.__MOCK__[k] = eval(v);
  })();`;
};
