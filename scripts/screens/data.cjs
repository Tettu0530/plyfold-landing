// Shared mock data
const now = Date.now();
const REPO = '/Users/demo/code/weather-board';
const WT = (id) => `/Users/demo/.plyfold/worktrees/weather-board/${id}`;
const settings = {
  remote: false, editor: 'auto', cleanup_after_merge: true, stall_seconds: 60, worktree_default: true, send_key: 'enter', language: 'en',
  sidebar_density: 'comfortable', notify_turn_end: false, notify_permission: false,
  notify_workflow: false, notify_delegate: false, notify_limit: false, notify_stalled: false, keybindings: {}, ui_scale: 100,
  thoughts_expanded: false, default_profile: '', quota_summary_window: 'week',
};
const profiles = [
  { name: 'claude', agent: 'claude', label: 'claude', isolate: false, keyed: false, uses_key: false, custom_provider: false },
  { name: 'claude-work', agent: 'claude', label: 'claude-work', isolate: false, keyed: true, uses_key: true, custom_provider: false },
  { name: 'claude-personal', agent: 'claude', label: 'claude-personal', isolate: true, keyed: false, uses_key: false, custom_provider: false },
  { name: 'codex', agent: 'codex', label: 'codex', isolate: false, keyed: false, uses_key: false, custom_provider: false },
  { name: 'opencode', agent: 'opencode', label: 'opencode', isolate: false, keyed: false, uses_key: false, custom_provider: false },
];
module.exports = { now, REPO, WT, settings, profiles };
