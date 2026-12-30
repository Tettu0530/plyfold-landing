const fs = require('fs');
const d = require('./data.cjs');
const MIN = 60000;
let evId = 1;
const sessions = [];
const history = {};
const infos = {};
const diffs = {};

function claudeInfo(model = 'opus', effort = 'high', mode = 'default', ctx = [64200, 200000]) {
  return {
    config: [
      { id: 'model', name: 'Model', category: 'model', current: model, choices: [
        { value: 'opus', name: 'Opus 5.5' }, { value: 'sonnet', name: 'Sonnet 5.5' }, { value: 'haiku', name: 'Haiku 5.5' }] },
      { id: 'effort', name: 'Effort', category: 'thought_level', current: effort, choices: [
        { value: 'low', name: 'Low' }, { value: 'medium', name: 'Medium' }, { value: 'high', name: 'High' }, { value: 'max', name: 'Max' }] },
    ],
    modes: [{ value: 'default', name: 'Default' }, { value: 'acceptEdits', name: 'Accept edits' }, { value: 'plan', name: 'Plan' }, { value: 'auto', name: 'Auto' }],
    current_mode: mode, context_used: ctx[0], context_size: ctx[1], cost: null, reported_model: null,
    last_turn: { usage: { input: 18400, output: 2310, cached_read: 41200, cached_write: 0, thought: 0, total: 61910 }, elapsed_ms: 48200, ttft_ms: 1800, tokens_per_sec: 61, estimated: false },
    total: { input: 52100, output: 7900, cached_read: 120000, cached_write: 0, thought: 0, total: 180000 }, live: null, commands: [],
  };
}
function codexInfo(effort = 'medium') {
  return {
    config: [
      { id: 'reasoning', name: 'Reasoning', category: 'thought_level', current: effort, choices: [
        { value: 'low', name: 'Low' }, { value: 'medium', name: 'Medium' }, { value: 'high', name: 'High' }] },
    ],
    modes: [{ value: 'read-only', name: 'Read only' }, { value: 'auto', name: 'Auto' }, { value: 'full-access', name: 'Full access' }],
    current_mode: 'auto', context_used: 31000, context_size: 272000, cost: null, reported_model: null, last_turn: null,
    total: { input: 30000, output: 4000, cached_read: 0, cached_write: 0, thought: 0, total: 34000 }, live: null, commands: [],
  };
}

function session(o) {
  const id = o.id;
  const rec = {
    id, title: o.title, profile: o.profile, agent: o.agent, repo_path: o.repo ?? d.REPO, worktree_path: o.repo === null ? null : d.WT(id),
    branch: o.branch ?? `plyfold/${id}`, base_ref: 'main', acp_session_id: 'acp-' + id, status: o.status ?? 'idle',
    created_at: d.now - (o.age ?? 30) * MIN, updated_at: d.now - (o.touched ?? 1) * MIN, port: o.port ?? null,
    run_group: o.group ?? null, delegate_of: o.delegate_of ?? null, model: o.model ?? null,
    base_branch: 'main', effort: null, side_of: null, reviewer: null, trashed_at: null, pinned_at: null, sort_rank: null, rewound_from: null, forked_from: null,
  };
  sessions.push(rec);
  infos[id] = o.info ?? (o.agent === 'codex' ? codexInfo() : claudeInfo());
  history[id] = [];
  return rec;
}

// Event helpers
function ev(id, ts, kind, payload) { history[id].push({ id: evId++, session_id: id, ts, kind, payload: typeof payload === 'string' ? payload : JSON.stringify(payload) }); }
let rpc = 100;
function turn(id, t0, prompt, steps, { open = false } = {}) {
  const req = rpc++;
  let ts = t0;
  ev(id, ts, 'frame_out', { jsonrpc: '2.0', id: req, method: 'session/prompt', params: { sessionId: 'acp-' + id, prompt: [{ type: 'text', text: prompt }] } });
  for (const s of steps) {
    ts += s.dt ?? 4000;
    const upd = (update) => ev(id, ts, 'frame_in', { jsonrpc: '2.0', method: 'session/update', params: { sessionId: 'acp-' + id, update } });
    if (s.think) upd({ sessionUpdate: 'agent_thought_chunk', content: { type: 'text', text: s.think } });
    if (s.say) upd({ sessionUpdate: 'agent_message_chunk', content: { type: 'text', text: s.say } });
    if (s.plan) upd({ sessionUpdate: 'plan', entries: s.plan.map(([content, status]) => ({ content, status, priority: 'medium' })) });
    if (s.tool) {
      const tc = s.tool;
      upd({ sessionUpdate: 'tool_call', toolCallId: tc.id, title: tc.title, kind: tc.kind, status: tc.status ?? 'completed',
        rawInput: tc.input ?? {}, locations: tc.path ? [{ path: tc.path }] : [], content: tc.content ?? [] });
    }
  }
  if (!open) { const secs = (ts + 1500 - t0) / 1000; const out = Math.round(secs * 63); ev(id, ts + 1500, 'frame_in', { jsonrpc: '2.0', id: req, result: { stopReason: 'end_turn', usage: { inputTokens: 21400, outputTokens: out, cachedReadTokens: 38200, totalTokens: 21400 + out + 38200 } } }); }
  return ts;
}
const text = (t) => [{ type: 'content', content: { type: 'text', text: t } }];
const diffC = (path, oldText, newText) => [{ type: 'diff', path, oldText, newText }];

module.exports = { sessions, history, infos, diffs, session, turn, text, diffC, claudeInfo, codexInfo, MIN };
