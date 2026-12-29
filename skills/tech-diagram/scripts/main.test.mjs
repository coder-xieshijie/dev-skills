import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DRAFT_TEMPLATE, MINIMAX_TEMPLATE, MORANDI_TEMPLATE, SKETCH_TEMPLATE, extractMain, injectMain, parseSize, run, setSize, setSkin } from './main.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const sketch = readFileSync(SKETCH_TEMPLATE, 'utf8');
const minimax = readFileSync(MINIMAX_TEMPLATE, 'utf8');
const morandi = readFileSync(MORANDI_TEMPLATE, 'utf8');
const draft = readFileSync(DRAFT_TEMPLATE, 'utf8');
const MAIN = `function main() {
  kind('flow');
  skin('light');
  node(120, 100, 220, 120, C.neutral, 'Client');
}`;

test('extract returns main() from all four style templates, inject puts it back unchanged', () => {
  for (const tpl of [sketch, minimax, morandi, draft]) {
    const main = extractMain(tpl);
    assert.match(main, /^function main\(\) \{\n  \/\/ Sources:/);
    assert.match(main, /\n\}\n$/);
    assert.equal(injectMain(tpl, main), tpl);
  }
});

test('inject replaces main() and keeps the call after it', () => {
  const html = injectMain(minimax, `\n${MAIN}\n\n`);
  assert.equal(extractMain(html), MAIN + '\n');
  assert.match(html, /'Client'\);\n\}\n\nmain\(\);\nwindow\.__renderDone = true;/);
  assert.equal(html.match(/function main\(\)/g).length, 1);
});

test('inject refuses what is not one main() function, and files not made from the template', () => {
  assert.throws(() => injectMain(minimax, 'node(1, 2, 3, 4, C.neutral, "x");'), /must hold one function/);
  assert.throws(() => injectMain(minimax, MAIN + '\nmain();\nwindow.__renderDone = true;'), /must hold one function|must not call/);
  assert.throws(() => extractMain('<html><script>draw()</script></html>'), /not a figure made from the template/);
});

test('size and skin helpers', () => {
  assert.deepEqual(parseSize('1600x900'), { w: 1600, h: 900 });
  assert.throws(() => parseSize('1600*900'), /WxH/);
  assert.match(setSize(minimax, { w: 2400, h: 1400 }), /^const W = 2400, H = 1400;$/m);
  assert.throws(() => setSize('<html></html>', { w: 1, h: 1 }), /no "const W/);

  const poster = setSkin(minimax, 'poster');
  assert.match(poster, /^applyPalette\('poster'/m);
  assert.match(extractMain(poster), /skin\('poster'\)/);
  assert.throws(() => setSkin(minimax, 'neon'), /light, dark or poster/);
  assert.throws(() => setSkin(draft, 'dark'), /sketch or minimax figures/);
});

test('CLI: new (sketch default, skin variants, minimax/morandi/draft opt-in), extract, inject', () => {
  const dir = mkdtempSync(join(tmpdir(), 'tech-diagram-main-'));
  try {
    const fig = join(dir, 'fig.html');
    assert.equal(run(['new', fig, '--size', '1800x900']), `${fig} (1800x900)`);
    assert.match(readFileSync(fig, 'utf8'), /^const W = 1800, H = 900;$/m);
    assert.match(readFileSync(fig, 'utf8'), /style: 'sketch'/);
    assert.throws(() => run(['new', fig, '--size', '1800x900']), /already exists/);

    const mm = join(dir, 'minimax.html');
    assert.equal(run(['new', mm, '--size', '1400x700', '--style', 'minimax']), `${mm} (1400x700, minimax)`);
    assert.match(readFileSync(mm, 'utf8'), /style: 'minimax'/);

    const dr = join(dir, 'draft.html');
    assert.equal(run(['new', dr, '--size', '1400x700', '--style', 'draft']), `${dr} (1400x700, draft)`);
    assert.match(readFileSync(dr, 'utf8'), /roughjs@4\.6\.6/);
    assert.throws(() => run(['new', join(dir, 'bad.html'), '--size', '1200x600', '--style', 'draft', '--skin', 'dark']), /--skin applies only/);

    const mr = join(dir, 'morandi.html');
    assert.equal(run(['new', mr, '--size', '1400x700', '--style', 'morandi']), `${mr} (1400x700, morandi)`);
    assert.match(readFileSync(mr, 'utf8'), /style: 'morandi'/);
    assert.throws(() => run(['new', join(dir, 'bad-mr.html'), '--size', '1200x600', '--style', 'morandi', '--skin', 'dark']), /--skin applies only/);

    const sk = join(dir, 'sketch-poster.html');
    assert.equal(run(['new', sk, '--size', '1400x700', '--style', 'sketch', '--skin', 'poster']), `${sk} (1400x700, sketch, skin poster)`);
    assert.match(readFileSync(sk, 'utf8'), /style: 'sketch'/);
    assert.match(readFileSync(sk, 'utf8'), /applyPalette\('poster'/);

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
