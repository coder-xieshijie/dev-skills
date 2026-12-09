import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { HANDDRAWN_TEMPLATE, HANDDRAWN_V2_TEMPLATE, SEMANTIC_TEMPLATE, TEMPLATE, extractMain, injectMain, parseSize, run, setSize, setSkin } from './main.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const template = readFileSync(TEMPLATE, 'utf8');
const semantic = readFileSync(SEMANTIC_TEMPLATE, 'utf8');
const handdrawn = readFileSync(HANDDRAWN_TEMPLATE, 'utf8');
const handdrawnV2 = readFileSync(HANDDRAWN_V2_TEMPLATE, 'utf8');
const MAIN = `function main() {
  kind('flow');
  skin('light');
  node(120, 100, 220, 120, C.neutral, 'Client');
}`;

test('extract returns main() from both editorial and handdrawn templates, inject puts it back unchanged', () => {
  for (const tpl of [template, semantic, handdrawn, handdrawnV2]) {
    const main = extractMain(tpl);
    assert.match(main, /^function main\(\) \{\n  \/\/ Sources:/);
    assert.match(main, /\n\}\n$/);
    assert.equal(injectMain(tpl, main), tpl);
  }
});

test('inject replaces main() and keeps the call after it', () => {
  const html = injectMain(template, `\n${MAIN}\n\n`);
  assert.equal(extractMain(html), MAIN + '\n');
  assert.match(html, /'Client'\);\n\}\n\nmain\(\);\nwindow\.__renderDone = true;/);
  assert.equal(html.match(/function main\(\)/g).length, 1);
});

test('inject refuses what is not one main() function, and files not made from the template', () => {
  assert.throws(() => injectMain(template, 'node(1, 2, 3, 4, C.neutral, "x");'), /must hold one function/);
  assert.throws(() => injectMain(template, MAIN + '\nmain();\nwindow.__renderDone = true;'), /must hold one function|must not call/);
  assert.throws(() => extractMain('<html><script>draw()</script></html>'), /not a figure made from the template/);
});

test('size and skin helpers', () => {
  assert.deepEqual(parseSize('1600x900'), { w: 1600, h: 900 });
  assert.throws(() => parseSize('1600*900'), /WxH/);
  assert.match(setSize(template, { w: 2400, h: 1400 }), /^const W = 2400, H = 1400;$/m);
  assert.throws(() => setSize('<html></html>', { w: 1, h: 1 }), /no "const W/);

  const poster = setSkin(template, 'poster');
  assert.match(poster, /^applyPalette\('poster'/m);
  assert.match(extractMain(poster), /skin\('poster'\)/);
  assert.throws(() => setSkin(template, 'neon'), /light, dark or poster/);
  assert.throws(() => setSkin(handdrawn, 'dark'), /handdrawn-v2 or editorial figures/);
});

test('CLI: new (handdrawn-v2 default, skin variants, editorial/semantic/handdrawn opt-in), extract, inject', () => {
  const dir = mkdtempSync(join(tmpdir(), 'tech-diagram-main-'));
  try {
    const fig = join(dir, 'fig.html');
    assert.equal(run(['new', fig, '--size', '1800x900']), `${fig} (1800x900)`);
    assert.match(readFileSync(fig, 'utf8'), /^const W = 1800, H = 900;$/m);
    assert.match(readFileSync(fig, 'utf8'), /style: 'handdrawn-v2'/);
    assert.throws(() => run(['new', fig, '--size', '1800x900']), /already exists/);

    const ed = join(dir, 'editorial.html');
    assert.equal(run(['new', ed, '--size', '1400x700', '--style', 'editorial']), `${ed} (1400x700, editorial)`);
    assert.match(readFileSync(ed, 'utf8'), /style: 'editorial'/);

    const hd = join(dir, 'sketch.html');
    assert.equal(run(['new', hd, '--size', '1400x700', '--style', 'handdrawn']), `${hd} (1400x700, handdrawn)`);
    assert.match(readFileSync(hd, 'utf8'), /roughjs@4\.6\.6/);
    assert.throws(() => run(['new', join(dir, 'bad.html'), '--size', '1200x600', '--style', 'handdrawn', '--skin', 'dark']), /--skin applies only/);

    const sem = join(dir, 'semantic.html');
    assert.equal(run(['new', sem, '--size', '1400x700', '--style', 'semantic']), `${sem} (1400x700, semantic)`);
    assert.match(readFileSync(sem, 'utf8'), /style: 'semantic'/);
    assert.throws(() => run(['new', join(dir, 'bad-sem.html'), '--size', '1200x600', '--style', 'semantic', '--skin', 'dark']), /--skin applies only/);

    const hdv2 = join(dir, 'sketch-v2.html');
    assert.equal(run(['new', hdv2, '--size', '1400x700', '--style', 'handdrawn-v2', '--skin', 'poster']), `${hdv2} (1400x700, handdrawn-v2, skin poster)`);
    assert.match(readFileSync(hdv2, 'utf8'), /style: 'handdrawn-v2'/);
    assert.match(readFileSync(hdv2, 'utf8'), /applyPalette\('poster'/);

    const poster = join(dir, 'poster.html');
    assert.equal(run(['new', poster, '--size', '1500x800', '--skin', 'poster']), `${poster} (1500x800, skin poster)`);
    assert.match(readFileSync(poster, 'utf8'), /applyPalette\('poster'/);

    writeFileSync(join(dir, 'main.js'), MAIN);
    assert.equal(run(['inject', fig, join(dir, 'main.js'), '--size', '1700x800', '--skin', 'dark']), `${fig}: main() replaced, size 1700x800, skin dark`);
    assert.match(run(['extract', fig]), /skin\('dark'\)/);
    assert.equal(run(['inject', fig, '-'], { stdin: () => MAIN.replace('Client', 'Browser') }), `${fig}: main() replaced`);
    assert.match(run(['extract', fig]), /'Browser'/);
    assert.equal(run(['inject', fig, '--size', '1600x700']), `${fig}: size 1600x700`);
    assert.match(readFileSync(fig, 'utf8'), /^const W = 1600, H = 700;$/m);
    assert.throws(() => run(['inject', fig]), /usage/);

    const cli = spawnSync(process.execPath, [join(here, 'main.mjs'), 'extract', fig], { encoding: 'utf8' });
    assert.equal(cli.status, 0, cli.stderr);
    assert.match(cli.stdout, /'Browser'/);
    const bad = spawnSync(process.execPath, [join(here, 'main.mjs'), 'extract', join(dir, 'main.js')], { encoding: 'utf8' });
    assert.equal(bad.status, 1);
    assert.match(bad.stderr, /not a figure made from the template/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
