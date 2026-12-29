#!/usr/bin/env node
// Render a diagram HTML to PNG with headless Chrome and check its layout.
//
//   node render.mjs <diagram.html> [--out <file.png>] [--scale 2] [--display-width 1600] [--labels] [--json]
//
// Supports the default MiniMax Sketch rough.js template (assets/diagram-sketch.html, --style sketch) as well as
// --style minimax (assets/diagram-minimax.html, including direct inline <svg> figures and poster/dark skins),
// --style morandi (assets/diagram-morandi.html) and --style draft (assets/diagram-draft.html).
// Waits for window.__renderDone (or document completion on static scriptless SVG figures), sizes the viewport
// to .stage, writes the PNG next to the HTML (or to --out), then runs layout-check.mjs on the recorded shapes,
// SVG text elements, HTML labels, shadows and platform fonts Chrome actually used.

import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { checkLayout, checkWarnings } from './layout-check.mjs';

const here = dirname(fileURLToPath(import.meta.url));

export const VENDORED = {
  'https://cdn.jsdelivr.net/npm/roughjs@4.6.6/bundled/rough.js': join(here, '../assets/vendor/rough.js'),
};

const CHROME_PATHS = [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser',
];

export function findChrome() {
  if (process.env.CHROME) return existsSync(process.env.CHROME) ? process.env.CHROME : null;
  return CHROME_PATHS.find((p) => existsSync(p)) || null;
}

// In-page collector: geometry the helpers recorded plus HTML labels, SVG <text> nodes and shadow checks.
// In poster skin, .sheet is the inner W x H coordinate plane while .stage includes the 24px gradient mat.
const COLLECT = `(() => {
  const hasG = !!window.__diagram;
  const g = window.__diagram || { style: 'minimax', boxes: [], frames: [], lines: [] };
  const style = g.style || (document.querySelector('canvas#c') ? 'draft' : 'minimax');
  const rootEl = document.querySelector('.sheet') || document.querySelector('.stage') || document.querySelector('svg');
  const st = rootEl.getBoundingClientRect();
  const rel = (r) => ({ x: r.left - st.left, y: r.top - st.top, w: r.width, h: r.height });
  const texts = [];
  let ldx = 0;

  document.querySelectorAll('#labels > .label').forEach((el) => {
    const idx = ldx++;
    el.dataset.ldx = idx;
    let r, size = Infinity;
    const sizes = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for (let n = sizes.nextNode(); n; n = sizes.nextNode()) {
      if (n.textContent.trim()) size = Math.min(size, parseFloat(getComputedStyle(n.parentElement).fontSize));
    }
    if (el.dataset.bg) r = el.getBoundingClientRect();
    else {
      let l = Infinity, t = Infinity, rr = -Infinity, bb = -Infinity;
      const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      for (let n = walk.nextNode(); n; n = walk.nextNode()) {
        if (!n.textContent.trim()) continue;
        const rg = document.createRange(); rg.selectNodeContents(n);
        for (const q of rg.getClientRects()) {
          l = Math.min(l, q.left); t = Math.min(t, q.top); rr = Math.max(rr, q.right); bb = Math.max(bb, q.bottom);
        }
      }
      r = l === Infinity ? { left: 0, top: 0, width: 0, height: 0 } : { left: l, top: t, width: rr - l, height: bb - t };
    }
    if (r.width && r.height) {
      texts.push(Object.assign(rel(r), {
        text: el.innerText.replace(/\\s+/g, ' ').trim(),
        bg: !!el.dataset.bg, frame: !!el.dataset.frame, idx, size: size === Infinity ? null : size,
      }));
    }
  });

  // Also collect direct SVG <text> nodes (used by custom chart types: radar, polar, sankey, packet, etc.)
  rootEl.querySelectorAll('svg text').forEach((el) => {
    if (el.closest('defs, symbol')) return;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) === 0) return;
    const raw = (el.textContent || '').replace(/\\s+/g, ' ').trim();
    if (!raw) return;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const idx = ldx++;
    el.dataset.ldx = idx;
    const prev = el.previousElementSibling;
    const hasMask = !!el.dataset.bg || (prev && prev.tagName.toLowerCase() === 'rect' && prev.dataset.bg === '1');
    texts.push(Object.assign(rel(r), {
      text: raw, bg: hasMask, frame: !!el.dataset.frame, idx, size: parseFloat(cs.fontSize) || null,
    }));
  });

  // If a static SVG figure recorded no helper boxes, harvest explicit [data-role="bounds"] or [data-box] rects
  const boxes = g.boxes.filter((b) => !b.text).slice();
  if (!hasG) {
    rootEl.querySelectorAll('svg rect[data-role="bounds"], svg rect[data-box]').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.width && r.height) boxes.push(rel(r));
    });
  }

  const allowed = new Set(['B', 'BR', 'SPAN', 'DIV', 'I', 'SUB', 'SUP', 'CODE']);
  const tags = [];
  document.querySelectorAll('#labels > .label').forEach((el) => {
    el.querySelectorAll('*').forEach((c) => {
      if (allowed.has(c.tagName)) return;
      const r = el.getBoundingClientRect();
      tags.push({ tag: c.tagName.toLowerCase(), text: el.innerText.replace(/\\s+/g, ' ').trim(), x: r.left - st.left, y: r.top - st.top });
    });
  });

  const shadows = [];
  if (['sketch', 'minimax', 'morandi', 'handdrawn-v2', 'editorial', 'semantic'].includes(style)) {
    const scope = document.querySelector('.stage') || rootEl;
    scope.querySelectorAll('feDropShadow').forEach(() => shadows.push({ target: '<feDropShadow>', detail: 'SVG filter shadow' }));
    [scope, ...scope.querySelectorAll('*')].forEach((el) => {
      const cs = getComputedStyle(el);
      if (cs.boxShadow && cs.boxShadow !== 'none') shadows.push({ target: el.tagName.toLowerCase(), detail: 'box-shadow' });
      if (cs.filter && cs.filter.includes('drop-shadow')) shadows.push({ target: el.tagName.toLowerCase(), detail: 'drop-shadow' });
    });
  }

  g.boxes.filter((b) => b.text).forEach((b) => texts.push({ x: b.x, y: b.y, w: b.w, h: b.h, text: b.label, bg: false, size: b.size || null }));
  return JSON.stringify({
    stage: { w: st.width, h: st.height }, style, kind: g.kind || null,
    boxes, frames: g.frames, lines: g.lines, texts, tags, shadows,
  });
})()`;

function cdp(wsUrl) {
  const ws = new WebSocket(wsUrl);
  let id = 0;
  const pending = new Map();
  const listeners = [];
  ws.onmessage = (ev) => {
    const m = JSON.parse(ev.data);
    if (m.method) listeners.forEach((fn) => fn(m));
    if (m.id && pending.has(m.id)) {
      const { ok, err } = pending.get(m.id);
      pending.delete(m.id);
      m.error ? err(new Error(`${m.error.message} (${JSON.stringify(m.error.data || '')})`)) : ok(m.result);
    }
  };
  let closed = null;
  const ready = new Promise((ok, err) => { ws.onopen = ok; ws.onerror = () => err(new Error('DevTools socket failed')); });
  ws.onclose = () => {
    closed = new Error('Chrome closed the DevTools connection');
    for (const { err } of pending.values()) err(closed);
    pending.clear();
  };
  const send = (method, params = {}, sessionId) => new Promise((ok, err) => {
    if (closed) return err(closed);
    pending.set(++id, { ok, err });
    ws.send(JSON.stringify({ id, method, params, sessionId }));
  });
  return { ready, send, on: (fn) => listeners.push(fn), close: () => ws.close() };
}

function launch(chrome, extraArgs = []) {
  const profile = mkdtempSync(join(tmpdir(), 'tech-diagram-'));
  const proc = spawn(chrome, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run',
    '--no-default-browser-check', '--remote-debugging-port=0', `--user-data-dir=${profile}`,
    ...(process.env.CI ? ['--no-sandbox'] : []), ...extraArgs, 'about:blank'],
    { stdio: ['ignore', 'ignore', 'pipe'] });
  const wsUrl = new Promise((ok, err) => {
    let buf = '';
    const timer = setTimeout(() => err(new Error('Chrome did not open a DevTools port within 20 s')), 20000);
    proc.stderr.on('data', (d) => {
      buf += d;
      const m = buf.match(/DevTools listening on (ws:\/\/\S+)/);
      if (m) { clearTimeout(timer); ok(m[1]); }
    });
    proc.on('exit', (code) => { clearTimeout(timer); err(new Error(`Chrome exited with ${code}: ${buf.slice(-400)}`)); });
    proc.on('error', (e) => { clearTimeout(timer); err(new Error(`Chrome could not start: ${e.message}`)); });
  });
  const stop = () => { proc.kill(); setTimeout(() => rmSync(profile, { recursive: true, force: true }), 300); };
  return { wsUrl, stop };
}

export function labelList(texts) {
  return texts.filter((t) => t.text)
    .map(({ x, y, w, h, text }) => ({ x: Math.round(x), y: Math.round(y), w: Math.round(w), h: Math.round(h), text }))
    .sort((a, b) => a.y - b.y || a.x - b.x);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function describeException(d) {
  const msg = (d.exception?.description || d.text || 'unknown exception').split('\n')[0];
  const at = d.url ? ` (${basename(d.url)}:${d.lineNumber + 1})` : '';
  return msg + at;
}

export function loadFailure({ exceptions, failedRequests }, timeoutMs, hasStage) {
  const parts = [];
  if (exceptions.length) parts.push(`the page threw: ${exceptions.join(' | ')}`);
  if (failedRequests.length) parts.push(`requests failed: ${failedRequests.join(' | ')}`);
  if (!parts.length) {
    parts.push(`window.__renderDone was not set within ${timeoutMs / 1000} s` +
      (hasStage ? ' and the page reported no error' : ' (no .stage element: not a figure made from the template?)'));
  }
  return parts.join('; ');
}

export async function render(htmlPath, { out, scale = 2, displayWidth = 1600, timeoutMs = 20000, chromeArgs = [] } = {}) {
  const chrome = findChrome();
  if (!chrome) throw new Error('Chrome or Chromium not found; set CHROME=/path/to/chrome');
  const file = resolve(htmlPath);
  if (!existsSync(file)) throw new Error(`not found: ${file}`);
  const png = resolve(out || join(dirname(file), basename(file).replace(/\.html?$/i, '') + '.png'));
  const browser = launch(chrome, chromeArgs);
  let conn = null;
  try {
    conn = cdp(await browser.wsUrl);
    await conn.ready;
    const { targetId } = await conn.send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await conn.send('Target.attachToTarget', { targetId, flatten: true });
    const s = (m, p) => conn.send(m, p, sessionId);
    const evaluate = async (expression, awaitPromise = false) => {
      const r = await s('Runtime.evaluate', { expression, returnByValue: true, awaitPromise });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
      return r.result.value;
    };

    let seen = { exceptions: [], failedRequests: [], urls: new Map() };
    conn.on((m) => {
      if (m.sessionId !== sessionId) return;
      if (m.method === 'Runtime.exceptionThrown') seen.exceptions.push(describeException(m.params.exceptionDetails));
      if (m.method === 'Network.loadingFailed' && !m.params.canceled) {
        seen.failedRequests.push(`${m.params.errorText}${m.params.blockedReason ? ` (${m.params.blockedReason})` : ''}` +
          ` ${seen.urls.get(m.params.requestId) || ''}`.trimEnd());
      }
      if (m.method === 'Network.requestWillBeSent') seen.urls.set(m.params.requestId, m.params.request.url);
      if (m.method === 'Fetch.requestPaused') {
        const { requestId, request } = m.params;
        const local = VENDORED[request.url];
        if (!local) { s('Fetch.continueRequest', { requestId }).catch(() => {}); return; }
        s('Fetch.fulfillRequest', {
          requestId, responseCode: 200, body: readFileSync(local).toString('base64'),
          responseHeaders: [{ name: 'Content-Type', value: 'application/javascript; charset=utf-8' },
                            { name: 'Access-Control-Allow-Origin', value: '*' }],
        }).catch(() => {});
      }
    });

    const isReadyExpr = `window.__renderDone === true || (document.readyState === "complete" && !document.querySelector("script") && !!(document.querySelector(".stage svg") || document.querySelector("svg[data-diagram]")))`;

    const loadOnce = async () => {
      seen = { exceptions: [], failedRequests: [], urls: new Map() };
      await s('Page.navigate', { url: pathToFileURL(file).href });
      const deadline = Date.now() + timeoutMs;
      while (!(await evaluate(isReadyExpr).catch(() => false))) {
        const complete = seen.exceptions.length &&
          await evaluate('document.readyState === "complete"').catch(() => false);
        if (complete || Date.now() > deadline) {
          const hasStage = await evaluate('!!document.querySelector(".stage")').catch(() => false);
          const e = new Error(loadFailure(seen, timeoutMs, hasStage));
          e.network = seen.failedRequests.length > 0;
          throw e;
        }
        await sleep(100);
      }
      await evaluate('document.fonts.ready.then(() => true)', true);
    };
    const load = async () => {
      try { await loadOnce(); } catch (e) {
        if (!e.network) throw e;
        try { await loadOnce(); } catch (e2) { throw new Error(`${e2.message} (also on a retry)`); }
      }
    };
    await s('Page.enable'); await s('Network.enable'); await s('Runtime.enable'); await s('DOM.enable'); await s('CSS.enable');
    await s('Fetch.enable', { patterns: Object.keys(VENDORED).map((urlPattern) => ({ urlPattern, requestStage: 'Request' })) });
    await load();
    const size = await evaluate('(() => { const el = document.querySelector(".stage") || document.querySelector("svg"); const r = el.getBoundingClientRect(); return [Math.ceil(r.width), Math.ceil(r.height)]; })()');
    await s('Emulation.setDeviceMetricsOverride', { width: size[0], height: size[1], deviceScaleFactor: scale, mobile: false });
    await load();
    const geom = JSON.parse(await evaluate(COLLECT));

    const { root } = await s('DOM.getDocument', { depth: -1 });
    const fontsByIdx = new Map();
    for (const t of geom.texts.filter((x) => x.idx !== undefined)) {
      const { nodeId } = await s('DOM.querySelector', { nodeId: root.nodeId, selector: `[data-ldx="${t.idx}"]` });
      if (!nodeId) continue;
      const families = new Set();
      const walk = async (id) => {
        const { fonts } = await s('CSS.getPlatformFontsForNode', { nodeId: id }).catch(() => ({ fonts: [] }));
        fonts.forEach((f) => families.add(f.familyName));
        const { node } = await s('DOM.describeNode', { nodeId: id, depth: 1 });
        for (const c of node.children || []) {
          if (c.nodeType === 1) {
            const { nodeIds } = await s('DOM.querySelectorAll', { nodeId: id, selector: ':scope > *' });
            for (const n of nodeIds) await walk(n);
            break;
          }
        }
      };
      await walk(nodeId);
      fontsByIdx.set(t.idx, [...families]);
    }
    geom.texts.forEach((t) => { if (t.idx !== undefined) t.fonts = fontsByIdx.get(t.idx); });

    const shot = await s('Page.captureScreenshot', {
      format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width: size[0], height: size[1], scale: 1 },
    });
    writeFileSync(png, Buffer.from(shot.data, 'base64'));
    return { png, size: { w: size[0], h: size[1], scale }, issues: checkLayout(geom),
             warnings: checkWarnings(geom, { displayWidth }), labels: labelList(geom.texts) };
  } finally {
    conn?.close();
    browser.stop();
  }
}

async function cli() {
  const args = process.argv.slice(2);
  const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? args.splice(i, 2)[1] : undefined; };
  const flag = (name) => (args.includes(name) ? (args.splice(args.indexOf(name), 1), true) : false);
  const json = flag('--json'), labels = flag('--labels');
  const out = opt('--out');
  const scale = Number(opt('--scale') || 2);
  const displayWidth = Number(opt('--display-width') || 1600);
  if (args.length !== 1) {
    console.error('usage: node render.mjs <diagram.html> [--out <file.png>] [--scale 2] [--display-width 1600] [--labels] [--json]');
    process.exit(2);
  }
  let result;
  try {
    result = await render(args[0], { out, scale, displayWidth });
  } catch (e) {
    console.error(`render failed: ${e.message}`);
    process.exit(2);
  }
  if (json) console.log(JSON.stringify(result, null, 2));
  else {
    console.log(`${result.png} (${result.size.w}x${result.size.h} @${result.size.scale}x)`);
    if (!result.issues.length) console.log('layout check: no issues');
    else {
      console.log(`layout check: ${result.issues.length} issue(s)`);
      result.issues.forEach((i) => console.log(`- [${i.type}] ${i.message}`));
    }
    if (result.warnings.length) {
      console.log(`warnings: ${result.warnings.length} (they do not fail the check)`);
      result.warnings.forEach((w) => console.log(`- [${w.type}] ${w.message}`));
    }
    if (labels) {
      console.log('labels (x, y, w x h, text):');
      result.labels.forEach((l) => console.log(`${l.x}\t${l.y}\t${l.w}x${l.h}\t${l.text}`));
    }
  }
  process.exit(result.issues.length ? 1 : 0);
}

const invoked = process.argv[1] && existsSync(process.argv[1]) ? realpathSync(process.argv[1]) : '';
if (fileURLToPath(import.meta.url) === invoked) cli();
