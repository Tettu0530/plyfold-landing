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
      list_tasks: [], waiting_mail: [], mail_asks: [], set_ui_lang: null, set_attention_badge: null, 'plugin:webview|set_webview_zoom': null, branch_status: [], scheduled_resumes: [], take_opened_packages: [], list_plugins: [], list_providers: [], ultra_runs: [], link_list: [], link_found: [], link_follow: null, remote_waiting: [], comparison_history: { records: [], repositories: [], profiles: [], has_more: false }, untrusted_repo: null, registry_agents: [], registry_plugins: [], diff_branches: ['main', []], list_artifacts: [], notify: null, shared_mcp: [],
      'plugin:window|scale_factor': 2, 'plugin:window|is_fullscreen': false,
      app_info: { version: '0.33.0', license: 'MIT', repository: 'https://github.com/Tettu0530/plyfold', tauri: '2.9', os_name: 'macOS', os: '15.4', arch: 'aarch64' },
      session_history: ({ id }) => { const ev = D.history[id] || []; return { events: ev, upto: ev.length ? ev[ev.length - 1].id : 0, next: null }; },
      transcript_pages: () => null, save_transcript_pages: true,
      session_info: ({ id }) => D.infos[id] || null,
      session_diff: ({ id }) => D.diffs[id] ? { files: D.files[id], patch: D.diffs[id].patch } : empty,
      session_diff_stats: ({ id }) => { const f = D.files[id] || []; return { files: f.length, added: f.reduce((a, x) => a + x.added, 0), removed: f.reduce((a, x) => a + x.removed, 0) }; },
      worktree_status: { dirty: true, commits: 0, target: 'main', checked_out: 'main', merged: false, on_session_branch: true },
      get_approval_mode: 'ask', workflows: [], workflow_activity: {}, usage_summary: [],
      profile_quota: { status: 'unsupported', plan: null, windows: [] },
      search_files: [], plugin_commands: [], folder_is_git: true,
      git_info: ({ id }) => { const f = D.files[id] || []; const r = D.sessions.find(s => s.id === id); return { branch: r?.branch ?? 'main', base: 'main', ahead_base: 0, behind_base: 0, upstream: null, upstream_gone: null, ahead: 0, behind: 0, changed: f.length, commits: [], remote_url: null, web_url: null, fetched_at: null, conflict: null }; },
      gh_status: null, agents: [], has_context_breakdown: false, context_breakdown: null, setup_progress: null, list_dir: [], file_states: [],
      start_branches: { default: 'main', current: 'main', local: ['main'], remote: [], fetched: true },
      repo_file_config: { setup: [], start_branch: null, checks: [], error: null },
    }, D.extra.mock || {});
    // Plyfold after 0.33.1 sends most commands through this one
    window.__MOCK__.host = ({ cmd, args }) => { const h = window.__MOCK__[cmd]; return typeof h === 'function' ? h(args || {}) : h === undefined ? null : JSON.parse(JSON.stringify(h)); };
    for (const [k, v] of Object.entries(D.extra.fns || {})) window.__MOCK__[k] = eval(v);
  })();`;
};
