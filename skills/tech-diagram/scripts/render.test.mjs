// Renders the default handdrawn-v2 rough.js template plus editorial, semantic and classic handdrawn templates with Chrome.
// Skipped when Chrome is not found.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { VENDORED, findChrome, loadFailure, render } from './render.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const template = readFileSync(join(here, '../assets/diagram.html'), 'utf8');
const semantic = readFileSync(join(here, '../assets/diagram-semantic.html'), 'utf8');
const handdrawn = readFileSync(join(here, '../assets/diagram-handdrawn.html'), 'utf8');
const handdrawnV2 = readFileSync(join(here, '../assets/diagram-handdrawn-v2.html'), 'utf8');
const withMain = (tpl, main) =>
  tpl.slice(0, tpl.indexOf('function main() {')) + main + '\n' + tpl.slice(tpl.indexOf('main();\nwindow.__renderDone'));

const BROKEN = `function main() {
  node(120, 100, 220, 120, C.neutral, 'Client', 'web');
  node(700, 100, 220, 120, C.coral, 'Service', 'core');
  node(400, 115, 160, 90, C.store, 'Cache', 'redis');
  arrow(340, 160, 698, 160);
  plain({ text: 'first label', x: 120, y: 300, w: 200, size: 18 });
  plain({ text: 'second label', x: 140, y: 305, w: 200, size: 18 });
  plain({ text: 'Done ✅', x: 1000, y: 300, w: 'fit', size: 18 });
  plain({ text: 'off the edge', x: 1500, y: 300, w: 200, size: 18 });
  plain({ text: 'sends   <task-report>', x: 120, y: 400, w: 'fit', size: 18 });
}`;

const MARKUP = `function main() {
  node(120, 100, 300, 120, C.coral, 'List&lt;T&gt; &amp; <i>more</i>', 'H<sub>2</sub>O · x<sup>2</sup>');
  plain({ text: pair('&lt;task-report&gt;', '<b>report</b>'), x: 600, y: 120, w: 'fit', size: 18 });
}`;

const WARNED = `function main() {
  kind('flow');
  node(120, 100, 220, 120, C.neutral, 'Client', 'web');
  node(700, 300, 220, 120, C.coral, 'Service', 'core');
  arrow(340, 160, 698, 360);
  plain({ text: '覆盖范围: 第 1 轮', x: 120, y: 240, w: 'fit', size: 18 });
  plain({ text: 'tiny', x: 120, y: 420, w: 'fit', size: 7 });
}`;

const EDITORIAL_HELPERS = `function main() {
  kind('flow');
  const eq = (a, b, what) => { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(what + ': ' + JSON.stringify(a)); };
  const cell = grid(80, 120, 3, 2, 240, 110, 160, 120);
  eq(cell(1, 1), { x: 480, y: 350, w: 240, h: 110 }, 'grid cell');
  eq(cell(0, 0, 2), { x: 80, y: 120, w: 640, h: 110 }, 'grid span');
  const a = node(80, 120, 240, 110, C.azure, 'Client', 'HTTPS', { monoSub: true });
  eq([a.right(), a.bottom(0.25)], [[320, 175], [140, 230]], 'node anchors');
  const b = node(480, 150, 240, 110, C.coral, 'Service', 'focal', { badge: 'FOCAL' });
  eq(link(a, b, { label: '① call', focal: true }), [[320, 190], [477, 190]], 'straight link through the overlap');
  const c = node(880, 350, 240, 110, C.iris, 'Reasoner');
  eq(link(b, c, { from: 'right', to: 'left', label: '② infer' }).length, 4, 'Z link');
  const e = node(80, 350, 240, 110, C.glacier, 'Sandbox');
  eq(link(b, e, { from: 'bottom', to: 'top', fromAt: 0.2, toAt: 0.8, label: 'down' }), [[528, 260], [528, 303.5], [272, 303.5], [272, 347]], 'vertical Z');
  const d = decision(400, 600, 'Ready?');
  eq(d.top(0), [329, 561], 'pill gate top clamps past rounded end cap');
  const yes = node(700, 560, 200, 80, C.coral, 'Commit');
  const no = node(300, 720, 200, 80, C.error, 'Reject');
  eq(branch(d, yes, 'yes'), [[510, 600], [697, 600]], 'branch from the pill gate');
  branch(d, no, 'no', { from: 'bottom', to: 'top', degraded: true });
  const sx = scaleBar(980, 620, 400, 44, [{ value: 30, color: C.coral, label: 'used' }], { max: 100, rest: 'free', marks: [{ at: 80, label: 'hard', color: C.error }] });
  eq(sx(50), 1180, 'scale');
  lifeline(1100, 120, 330, C.neutral, 'User');
  fragment(1000, 1240, 220, 320, 'opt', 'idle');
}`;

const HANDDRAWN_HELPERS = `function main() {
  kind('flow');
  const eq = (a, b, what) => { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(what + ': ' + JSON.stringify(a)); };
  const d = decision(400, 300, 'Ready?');
  eq(d.top(0), [323.2, 252], 'hexagon top clamps to the flat edge');
  const yes = node(700, 260, 200, 80, C.agent, 'Commit');
  eq(branch(d, yes, 'yes'), [[520, 300], [697, 300]], 'branch from the point of the hexagon');
}`;

const OFFLINE = ['--host-resolver-rules=MAP * ~NOTFOUND'];

test('the vendored rough.js matches the integrity hash the handdrawn template names', () => {
  for (const [url, file] of Object.entries(VENDORED)) {
    const hash = 'sha384-' + createHash('sha384').update(readFileSync(file)).digest('base64');
    for (const [name, tpl] of [['handdrawn', handdrawn], ['handdrawn-v2', handdrawnV2]]) {
      assert.ok(tpl.includes(`src="${url}"`), `the ${name} template no longer loads ${url}`);
      assert.ok(tpl.includes(`integrity="${hash}"`), `${file} does not match the ${name} template's integrity hash`);
    }
  }
});

test('loadFailure names exceptions and failed requests before the timeout', () => {
  const none = { exceptions: [], failedRequests: [] };
  assert.match(loadFailure(none, 20000, true), /not set within 20 s and the page reported no error/);
  assert.match(loadFailure(none, 20000, false), /no \.stage element/);
  assert.equal(loadFailure({ exceptions: ['ReferenceError: rough is not defined (fig.html:57)'],
                             failedRequests: ['net::ERR_TIMED_OUT https://cdn.example/rough.js'] }, 20000, true),
    'the page threw: ReferenceError: rough is not defined (fig.html:57); requests failed: net::ERR_TIMED_OUT https://cdn.example/rough.js');
});

test('render: default handdrawn-v2 and editorial templates are clean, broken diagram is reported', { skip: !findChrome() && 'Chrome not found' }, async () => {
  const dir = mkdtempSync(join(tmpdir(), 'tech-diagram-test-'));
  try {
    writeFileSync(join(dir, 'clean-v2.html'), handdrawnV2);
    const cleanV2 = await render(join(dir, 'clean-v2.html'), { scale: 1 });
    assert.ok(existsSync(cleanV2.png));
    assert.deepEqual(cleanV2.size, { w: 1560, h: 460, scale: 1 });
    assert.deepEqual(cleanV2.issues, []);

    writeFileSync(join(dir, 'clean.html'), template);
    const clean = await render(join(dir, 'clean.html'), { scale: 1 });
    assert.ok(existsSync(clean.png));
    assert.deepEqual(clean.size, { w: 1560, h: 460, scale: 1 });
    assert.deepEqual(clean.issues, []);

    writeFileSync(join(dir, 'broken.html'), withMain(template, BROKEN));
    const broken = await render(join(dir, 'broken.html'), { scale: 1 });
    const types = new Set(broken.issues.map((i) => i.type));
    for (const t of ['text-overlap', 'line-through-text', 'arrow-through-box', 'off-canvas', 'emoji', 'html-tag']) {
      assert.ok(types.has(t), `expected a ${t} issue, got ${[...types].join(', ')}`);
    }
    assert.match(broken.issues.find((i) => i.type === 'html-tag').message, /^"sends" at \(\d+,\d+\) contains <task-report>/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('render: poster and dark skins, direct SVG <text> collection, and shadow rejection', { skip: !findChrome() && 'Chrome not found' }, async () => {
  const dir = mkdtempSync(join(tmpdir(), 'tech-diagram-skins-'));
  try {
    const posterHtml = withMain(template, `function main() {
      kind('flow');
      skin('poster', { accent: 'azure' });
      header('POSTER SKIN', 'Gradient mat adds 24px around the 1560x460 sheet without shifting coordinates');
      const a = node(90, 210, 240, 110, C.neutral, 'Client');
      const b = node(620, 200, 320, 130, C.azure, 'Gateway', 'focal', { badge: 'AZURE' });
      link(a, b, { label: 'HTTPS', focal: true });
    }`);
    writeFileSync(join(dir, 'poster.html'), posterHtml);
    const pr = await render(join(dir, 'poster.html'), { scale: 1 });
    assert.deepEqual(pr.size, { w: 1560 + 48, h: 460 + 48, scale: 1 });
    assert.deepEqual(pr.issues, []);

    const svgOverlapAndShadow = withMain(template, `function main() {
      skin('dark');
      const t1 = svgEl('text', { x: 100, y: 120, fill: '#fff', 'font-size': 20 }); t1.textContent = 'Overlap A';
      const t2 = svgEl('text', { x: 110, y: 122, fill: '#fff', 'font-size': 20 }); t2.textContent = 'Overlap B';
      const r = svgEl('rect', { x: 400, y: 100, width: 120, height: 60, fill: '#222' });
      r.style.filter = 'drop-shadow(0 4px 8px rgba(0,0,0,0.5))';
    }`);
    writeFileSync(join(dir, 'bad-svg.html'), svgOverlapAndShadow);
    const br = await render(join(dir, 'bad-svg.html'), { scale: 1 });
    const types = new Set(br.issues.map((i) => i.type));
    assert.ok(types.has('text-overlap'), `expected SVG text-overlap, got ${[...types].join(', ')}`);
    assert.ok(types.has('shadow'), `expected shadow rejection, got ${[...types].join(', ')}`);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('the CLI runs when called through a symlinked Skill directory', { skip: !findChrome() && 'Chrome not found' }, () => {
  const dir = mkdtempSync(join(tmpdir(), 'tech-diagram-link-'));
  try {
    symlinkSync(join(here, '..'), join(dir, 'skill'));
    writeFileSync(join(dir, 'fig.html'), template);
    const r = spawnSync(process.execPath, [join(dir, 'skill/scripts/render.mjs'), join(dir, 'fig.html'), '--scale', '1'], { encoding: 'utf8' });
    assert.equal(r.status, 0, r.stderr);
    assert.match(r.stdout, /layout check: no issues/);
    assert.ok(existsSync(join(dir, 'fig.png')));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('both editorial and handdrawn templates render offline with the CDN unreachable', { skip: !findChrome() && 'Chrome not found' }, async () => {
  const dir = mkdtempSync(join(tmpdir(), 'tech-diagram-offline-'));
  try {
    writeFileSync(join(dir, 'ed.html'), withMain(template, MARKUP));
    const re = await render(join(dir, 'ed.html'), { scale: 1, chromeArgs: OFFLINE });
    assert.deepEqual(re.issues, []);

    writeFileSync(join(dir, 'hd.html'), withMain(handdrawn, HANDDRAWN_HELPERS).replace('const W = 1560, H = 460;', 'const W = 1000, H = 460;'));
    const rh = await render(join(dir, 'hd.html'), { scale: 1, chromeArgs: OFFLINE });
    assert.deepEqual(rh.issues.filter((i) => i.type !== 'font'), []);

    const v2Main = `function main() {
      kind('flow');
      header('SKETCH V2', 'Rounded rough paths with offset hachure shadow and <code>inline chips</code>');
      const a = bnode(80, 190, 280, 150, C.coral, 'Control Plane', ['<code>session_env</code> CAS lease', '10m soft affinity'], { badge: 'FOCAL', index: '#1' });
      const b = decision(640, 265, 'Offline 1406010441', { w: 240, h: 86, color: C.error });
      link(a, b, { label: 'check', focal: true });
      const st = svgEl('text', { x: 460, y: 372, fill: C.flow, 'font-family': 'var(--font-mono)', 'font-size': 12 });
      st.textContent = 'svg-overlay-ok';
    }`;
    writeFileSync(join(dir, 'hdv2.html'), withMain(handdrawnV2, v2Main).replace('const W = 1560, H = 460;', 'const W = 900, H = 400;'));
    const rv2 = await render(join(dir, 'hdv2.html'), { scale: 1, chromeArgs: OFFLINE });
    assert.deepEqual(rv2.issues, []);
    assert.ok(rv2.labels.some((l) => l.text === 'svg-overlay-ok'), 'expected svgEl overlay text in handdrawn-v2');

    const semMain = `function main() {
      kind('architecture');
      frame(40, 40, 820, 320, C.agent, '① Semantic blueprint zone');
      const a = bnode(70, 110, 250, 160, C.user, 'Client UI', ['100% shared code', 'Web · Desktop']);
      const b = decision(650, 190, 'Offline 1406010441', { w: 240, h: 96, color: C.error });
      link(a, b, { label: 'HTTPS / SSE', both: true });
    }`;
    writeFileSync(join(dir, 'sem.html'), withMain(semantic, semMain).replace('const W = 1560, H = 460;', 'const W = 900, H = 400;'));
    const rsem = await render(join(dir, 'sem.html'), { scale: 1, chromeArgs: OFFLINE });
    assert.deepEqual(rsem.issues, []);
    assert.ok(rsem.labels.some((l) => l.text === '#1'), 'expected auto #1 badge');
    assert.ok(rsem.labels.some((l) => l.text === '#2'), 'expected auto #2 badge');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('the CLI exits 2 with the exception when main() throws, without waiting for the timeout', { skip: !findChrome() && 'Chrome not found' }, () => {
  const dir = mkdtempSync(join(tmpdir(), 'tech-diagram-throw-'));
  try {
    writeFileSync(join(dir, 'fig.html'), withMain(template, `function main() {\n  node(120, 100, 220, 120, C.neutral, 'Client');\n  drawLater();\n}`));
    const started = Date.now();
    const r = spawnSync(process.execPath, [join(here, 'render.mjs'), join(dir, 'fig.html'), '--scale', '1'], { encoding: 'utf8' });
    assert.equal(r.status, 2, r.stdout);
    assert.match(r.stderr, /render failed: the page threw: ReferenceError: drawLater is not defined \(fig\.html:\d+\)/);
    assert.ok(Date.now() - started < 15000, `took ${Date.now() - started} ms`);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('a script that does not load is named in the error, after one retry', { skip: !findChrome() && 'Chrome not found' }, async () => {
  const dir = mkdtempSync(join(tmpdir(), 'tech-diagram-net-'));
  try {
    const html = withMain(template, 'function main() { extraLib.draw(); }')
      .replace('</head>', '<script src="https://cdn.example.invalid/extra-lib.js"></script>\n</head>');
    writeFileSync(join(dir, 'fig.html'), html);
    await assert.rejects(render(join(dir, 'fig.html'), { scale: 1, chromeArgs: OFFLINE }), (e) => {
      assert.match(e.message, /the page threw: ReferenceError: extraLib is not defined/);
      assert.match(e.message, /requests failed: .*net::ERR_\w+ https:\/\/cdn\.example\.invalid\/extra-lib\.js/);
      assert.match(e.message, /\(also on a retry\)$/);
      return true;
    });
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('render reports warnings without failing, and lists the labels', { skip: !findChrome() && 'Chrome not found' }, async () => {
  const dir = mkdtempSync(join(tmpdir(), 'tech-diagram-warn-'));
  try {
    writeFileSync(join(dir, 'fig.html'), withMain(template, WARNED));
    const r = await render(join(dir, 'fig.html'), { scale: 1 });
    assert.deepEqual(r.issues, []);
    assert.deepEqual(r.warnings.map((w) => w.type).sort(), ['cjk-punct', 'diagonal', 'margin', 'small-text']);
    assert.match(r.warnings.find((w) => w.type === 'small-text').message, /"tiny" 7px/);
    assert.deepEqual(r.labels.map((l) => l.text), ['Client web', '覆盖范围: 第 1 轮', 'Service core', 'tiny']);
    const cli = spawnSync(process.execPath, [join(here, 'render.mjs'), join(dir, 'fig.html'), '--scale', '1', '--labels'], { encoding: 'utf8' });
    assert.equal(cli.status, 0, cli.stdout);
    assert.match(cli.stdout, /warnings: 4 \(they do not fail the check\)\n- \[diagonal\]/);
    assert.match(cli.stdout, /labels \(x, y, w x h, text\):\n\d+\t\d+\t\d+x\d+\tClient web\n/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('editorial layout helpers (4 accents, pill gate, scaleBar, lifelines) return shapes and draw a clean figure', { skip: !findChrome() && 'Chrome not found' }, async () => {
  const dir = mkdtempSync(join(tmpdir(), 'tech-diagram-helpers-'));
  try {
    writeFileSync(join(dir, 'fig.html'), withMain(template, EDITORIAL_HELPERS).replace('const W = 1560, H = 460;', 'const W = 1460, H = 860;'));
    const r = await render(join(dir, 'fig.html'), { scale: 1 });
    assert.deepEqual(r.issues, []);
    assert.deepEqual(r.warnings.filter((w) => w.type !== 'margin'), []);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('link() projects single-sided fromAt/toAt and snaps near-aligned anchors into straight lines across all 4 styles', { skip: !findChrome() && 'Chrome not found' }, async () => {
  const dir = mkdtempSync(join(tmpdir(), 'tech-diagram-straight-link-'));
  const STRAIGHT_LINKS = `function main() {
    kind('architecture');
    const eq = (a, b, what) => { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(what + ': ' + JSON.stringify(a)); };
    const left = box(80, 80, 220, 140, C.agent);
    const hub = box(420, 80, 260, 360, C.agent);
    const right = box(800, 220, 220, 140, C.agent);
    // 1. Single-sided toAt projects straight onto left's overlapping right edge (instead of 0.5 S-jog)
    const p1 = link(left, hub, { from: 'right', to: 'left', toAt: 0.2 });
    eq(p1.length, 2, 'single-sided toAt stays 2-point straight');
    eq(p1[0][1], p1[1][1], 'single-sided toAt horizontal y');
    // 2. Single-sided fromAt projects straight onto right's overlapping left edge
    const p2 = link(hub, right, { from: 'right', fromAt: 0.55, to: 'left' });
    eq(p2.length, 2, 'single-sided fromAt stays 2-point straight');
    eq(p2[0][1], p2[1][1], 'single-sided fromAt horizontal y');
    // 3. Hand-estimated fromAt + toAt differing by 6px (< 20px) inside overlap snaps straight
    const p3 = link(hub, right, { from: 'right', fromAt: 0.70, to: 'left', toAt: 0.84 });
    eq(p3.length, 2, 'near-aligned dual fraction snaps to 2-point straight');
    eq(p3[0][1], p3[1][1], 'near-aligned dual fraction horizontal y');
  }`;
  try {
    for (const [name, tpl] of [['editorial', template], ['semantic', semantic], ['handdrawn-v2', handdrawnV2], ['handdrawn', handdrawn]]) {
      const f = join(dir, `${name}.html`);
      writeFileSync(f, withMain(tpl, STRAIGHT_LINKS).replace('const W = 1560, H = 460;', 'const W = 1100, H = 520;'));
      const r = await render(f, { scale: 1, chromeArgs: OFFLINE });
      assert.deepEqual(r.issues, [], `${name} issues`);
      assert.deepEqual(r.warnings.filter((w) => w.type === 'short-jog'), [], `${name} short-jog`);
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
