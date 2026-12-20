const fs = require('fs');
const d = require('./data.cjs');
const S = require('./scenario.cjs');
const { session, turn, text, diffC, MIN } = S;
const T = (m) => d.now - m * MIN;
const read = (p) => fs.readFileSync(__dirname + '/fixture/' + p, 'utf8');

// 1. Main session: hourly chart (Claude, working)
const s1 = session({ id: 's-hourly', title: 'Add an hourly forecast chart', profile: 'claude-work', agent: 'claude', status: 'working', age: 26, touched: 0, port: 3142, model: 'opus', group: 'g-hourly' });
let t = turn(s1.id, T(25), 'Each city card should show the temperature for the next 12 hours as a small line chart. Keep it dependency-free.', [
  { think: 'The forecast API already accepts an hourly parameter. I need a type for hourly points, a helper to slice the next hours, and an SVG chart component.' },
  { tool: { id: 't1', title: 'Read src/lib/forecast.ts', kind: 'read', path: d.WT(s1.id) + '/src/lib/forecast.ts' } },
  { tool: { id: 't2', title: 'Read src/components/CityCard.tsx', kind: 'read', path: d.WT(s1.id) + '/src/components/CityCard.tsx' } },
  { plan: [['Add HourlyPoint and upcoming() to forecast.ts', 'completed'], ['Draw the chart as an SVG path', 'completed'], ['Show it in CityCard', 'completed'], ['Run the tests', 'in_progress']] },
  { say: "I'll add the hourly points to the forecast type and draw them with a plain SVG path, so no chart library is needed." },
  { tool: { id: 't3', title: 'Edit src/lib/forecast.ts', kind: 'edit', path: 'src/lib/forecast.ts', content: diffC(d.WT(s1.id) + '/src/lib/forecast.ts', 'export interface Forecast {\n  city: string;\n  high: number;\n  low: number;\n  rain: number;\n}\n', 'export interface Forecast {\n  city: string;\n  high: number;\n  low: number;\n  rain: number;\n  hourly: HourlyPoint[];\n}\n\nexport interface HourlyPoint {\n  hour: number;\n  temp: number;\n  rain: number;\n}\n') } },
  { tool: { id: 't4', title: 'Write src/components/HourlyChart.tsx', kind: 'edit', content: diffC(d.WT(s1.id) + '/src/components/HourlyChart.tsx', '', read('src/components/HourlyChart.tsx')) } },
  { tool: { id: 't5', title: 'Edit src/components/CityCard.tsx', kind: 'edit', content: diffC(d.WT(s1.id) + '/src/components/CityCard.tsx', '      <p>{describe(forecast)}</p>\n', '      <p>{describe(forecast)}</p>\n      <HourlyChart points={upcoming(forecast, hour)} />\n') } },
  { tool: { id: 't6', title: 'npm test', kind: 'execute', status: 'in_progress', input: { command: 'npm test' } } },
], { open: true });
S.infos[s1.id].live = { started_at_ms: T(25), elapsed_ms: 25 * MIN, ttft_ms: 1700, streamed_chars: 4200, est_tokens_per_sec: 58 };
S.diffs[s1.id] = { patch: fs.readFileSync(__dirname + '/fixture/hourly.patch', 'utf8'), numstat: fs.readFileSync(__dirname + '/fixture/hourly.numstat', 'utf8') };

// 2. Codex, waiting for permission
const s2 = session({ id: 's-units', title: 'Round °F to whole degrees', profile: 'codex', agent: 'codex', status: 'awaiting_permission', age: 14, touched: 0 });
turn(s2.id, T(13), 'Temperatures in °F show long decimals (71.60000001°). Round them to whole degrees and add a test.', [
  { tool: { id: 'u1', title: 'Read src/lib/units.ts', kind: 'read' } },
  { say: 'toFahrenheit returns the raw float. I will round in the formatter instead, so calculations keep full precision.' },
  { tool: { id: 'u2', title: 'Edit src/lib/units.ts', kind: 'edit', content: diffC(d.WT(s2.id) + '/src/lib/units.ts', 'export function toFahrenheit(c: number): number {\n  return c * 9 / 5 + 32;\n}\n', 'export function toFahrenheit(c: number): number {\n  return c * 9 / 5 + 32;\n}\n\nexport function formatF(c: number): string {\n  return `${Math.round(toFahrenheit(c))}°F`;\n}\n') } },
], { open: true });

// 3. Claude personal, idle, done
const s3 = session({ id: 's-cache', title: 'Cache forecast responses for 10 minutes', profile: 'claude-personal', agent: 'claude', status: 'idle', branch: 'plyfold/cache-forecast', age: 95, touched: 41, model: 'sonnet', info: S.claudeInfo('sonnet', 'medium') });
turn(s3.id, T(90), 'Forecast requests repeat every time a card re-renders. Cache them per city for 10 minutes.', [
  { tool: { id: 'c1', title: 'Read src/lib/forecast.ts', kind: 'read' } },
  { tool: { id: 'c2', title: 'Edit src/lib/forecast.ts', kind: 'edit', content: diffC(d.WT('s-cache') + '/src/lib/forecast.ts', 'export async function fetchForecast(city: string): Promise<Forecast> {\n', 'const cache = new Map<string, { at: number; value: Forecast }>();\nconst TTL = 10 * 60 * 1000;\n\nexport async function fetchForecast(city: string): Promise<Forecast> {\n  const hit = cache.get(city);\n  if (hit && Date.now() - hit.at < TTL) return hit.value;\n') } },
  { tool: { id: 'c3', title: 'npm test', kind: 'execute', content: text('✓ 14 tests passed') } },
  { say: 'Responses are now cached per city for 10 minutes in a small Map, with the expiry stored next to each entry. A failed request is not cached. All 14 tests pass.' },
]);

// 4. OpenCode, stalled
const s4 = session({ id: 's-vite', title: 'Upgrade Vite and the React plugin', profile: 'opencode', agent: 'opencode', status: 'stalled', age: 40, touched: 3, info: S.codexInfo() });
turn(s4.id, T(38), 'Upgrade Vite to the latest major and fix whatever breaks.', [
  { tool: { id: 'v1', title: 'npm install vite@latest @vitejs/plugin-react@latest', kind: 'execute', status: 'in_progress' } },
], { open: true });

// 5. Second repo
const API = '/Users/demo/code/forecast-api';
const s5 = session({ id: 's-rate', title: 'Rate-limit the /forecast route', profile: 'codex', agent: 'codex', status: 'idle', age: 300, touched: 180, repo: API });
turn(s5.id, T(290), 'Add a per-IP rate limit to /forecast: 60 requests a minute.', [{ say: 'Added a token bucket per IP with a 60-per-minute refill and a 429 with Retry-After. Tests cover the limit and the reset.' }]);
const s6 = session({ id: 's-flaky', title: 'Find why the e2e login test is flaky', profile: 'claude-work', agent: 'claude', status: 'closed', age: 600, touched: 520, repo: API });
turn(s6.id, T(590), 'The e2e login test fails about one run in five. Find out why.', [{ say: 'The test reads the session cookie before the redirect finishes. Waiting for the dashboard URL instead of a fixed delay makes it pass 50 runs out of 50.' }]);

module.exports = { ...S, API, T };
