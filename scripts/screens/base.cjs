// Opens Plyfold's frontend in Chromium at 2x with the Tauri IPC replaced by window.__MOCK__ (see mock.cjs), and draws
// the macOS window buttons in.
const { chromium } = require('playwright');
exports.launch = async function (mockSource, { width = 1200, height = 780 } = {}) {
  // PLAYWRIGHT_CHANNEL=chrome uses the installed Chrome when Playwright's own Chromium is missing
  // Without site isolation off, Chrome draws a cross-origin iframe (the artifact) at 1x in a 2x screenshot
  const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL, args: ['--disable-site-isolation-trials', '--disable-features=IsolateOrigins,site-per-process'] });
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2 });
  page.on('console', m => { if (['error','warning'].includes(m.type())) console.log('[console]', m.type(), m.text().slice(0, 300)); });
  page.on('pageerror', e => console.log('[pageerror]', e.message, (e.stack||'').split('\n').slice(1,4).join(' | ')));
  await page.addInitScript({ content: `
    (() => {
      const callbacks = new Map(); let next = 1;
      const listeners = {}; // event -> [handlerId]
      window.__MOCK_LOG__ = [];
      window.__TAURI_INTERNALS__ = {
        metadata: { currentWindow: { label: 'main' }, currentWebview: { windowLabel: 'main', label: 'main' } },
        transformCallback(cb, once) { const id = next++; callbacks.set(id, (d) => { if (once) callbacks.delete(id); return cb && cb(d); }); window['_' + id] = callbacks.get(id); return id; },
        unregisterCallback(id) { callbacks.delete(id); },
        convertFileSrc(p) { return p; },
        async invoke(cmd, args) {
          if (cmd === 'plugin:event|listen') { (listeners[args.event] ||= []).push(args.handler); return args.handler; }
          if (cmd === 'plugin:event|unlisten') return null;
          const h = window.__MOCK__ && window.__MOCK__[cmd];
          window.__MOCK_LOG__.push(cmd + (h ? '' : ' (unhandled)'));
          if (typeof h === 'function') return h(args || {});
          if (h !== undefined) return JSON.parse(JSON.stringify(h));
          return null;
        },
      };
      window.__TAURI_EVENT_PLUGIN_INTERNALS__ = { unregisterListener() {} };
      window.__emit = (event, payload) => { for (const id of listeners[event] || []) { const cb = callbacks.get(id); cb && cb({ event, id: 0, payload }); } };
    })();
  ` });
  await page.addInitScript({ content: mockSource });
  await page.addInitScript({ content: `if (window.top === window) document.addEventListener('DOMContentLoaded', () => {
    const box = document.createElement('div');
    box.style.cssText = 'position:fixed;left:13px;top:15px;display:flex;gap:8px;z-index:99999;pointer-events:none';
    for (const c of ['#ff5f57', '#febc2e', '#28c840']) { const d = document.createElement('span'); d.style.cssText = 'width:12px;height:12px;border-radius:50%;background:' + c + ';box-shadow:inset 0 0 0 0.5px rgba(0,0,0,.25)'; box.appendChild(d); }
    document.body.appendChild(box);
  });` });
  return { browser, page };
};

/** The app opens with two panes; this closes the empty one on the right (its × sits at the window's right edge). */
exports.closeEmptyPane = async (page) => {
  await page.mouse.click(page.viewportSize().width - 29, 93);
};
