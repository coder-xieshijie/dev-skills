#!/usr/bin/env node
// Create a figure from the template, and move its main() in and out without hand-editing the HTML.
//
//   node main.mjs new <fig>.html --size WxH [--style handdrawn-v2|editorial|semantic|handdrawn] [--skin light|dark|poster]
//   node main.mjs extract <fig>.html
//   node main.mjs inject <fig>.html <main.js | -> [--size WxH] [--skin light|dark|poster]
//   node main.mjs inject <fig>.html --size WxH [--skin light|dark|poster]
//
// Default style is "handdrawn-v2" (rounded rough.js technical-pen sketch); pass --style editorial for crisp rounded
// inline SVG, --style semantic for 9-role Morandi vector SVG, or --style handdrawn for the classic serif sketchbook.
// Default skin is "light"; "dark" and "poster" (24px gradient mat framing a 22px rounded white card) apply to
// handdrawn-v2 and editorial figures.

import { existsSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
export const TEMPLATE = join(here, '../assets/diagram.html');
export const SEMANTIC_TEMPLATE = join(here, '../assets/diagram-semantic.html');
export const HANDDRAWN_TEMPLATE = join(here, '../assets/diagram-handdrawn.html');
export const HANDDRAWN_V2_TEMPLATE = join(here, '../assets/diagram-handdrawn-v2.html');

const STYLES = new Set(['editorial', 'semantic', 'handdrawn', 'handdrawn-v2']);
const SKINS = new Set(['light', 'dark', 'poster']);

const MAIN_START = /^function main\(\) \{/m;
const MAIN_END = '\nmain();\nwindow.__renderDone';
const SIZE = /^const W = \d+, H = \d+;/m;
const SKIN_CALL = /\bskin\(\s*['"](light|dark|poster)['"]/;
const SKIN_INIT = /^applyPalette\(\s*['"](light|dark|poster)['"]/m;

function bounds(html) {
  const start = html.search(MAIN_START);
  const end = start < 0 ? -1 : html.indexOf(MAIN_END, start);
  if (start < 0 || end < 0) throw new Error('no main() followed by "main();" and "window.__renderDone": not a figure made from the template');
  return { start, end };
}

export function extractMain(html) {
  const { start, end } = bounds(html);
  return html.slice(start, end).trimEnd() + '\n';
}

export function injectMain(html, main) {
  const src = main.trim();
  if (!/^function main\(\) \{[\s\S]*\}$/.test(src)) throw new Error('main.js must hold one function, starting with "function main() {" and ending with "}"');
  if (src.includes(MAIN_END)) throw new Error('main.js must not call main() or set window.__renderDone; the template does');
  const { start, end } = bounds(html);
  return html.slice(0, start) + src + '\n' + html.slice(end);
}

export function parseSize(text) {
  const m = /^(\d+)x(\d+)$/.exec(text || '');
  if (!m) throw new Error(`--size takes WxH in px, such as 1600x900, not "${text}"`);
  return { w: Number(m[1]), h: Number(m[2]) };
}

export function setSize(html, { w, h }) {
  if (!SIZE.test(html)) throw new Error('no "const W = …, H = …;" line: not a figure made from the template');
  return html.replace(SIZE, `const W = ${w}, H = ${h};`);
}

export function setSkin(html, skinName) {
  if (!SKINS.has(skinName)) throw new Error(`--skin must be light, dark or poster, not "${skinName}"`);
  if (!SKIN_INIT.test(html)) throw new Error('--skin applies only to handdrawn-v2 or editorial figures');
  let out = html.replace(SKIN_INIT, `applyPalette('${skinName}'`);
  const { start, end } = bounds(out);
  const body = out.slice(start, end);
  if (SKIN_CALL.test(body)) {
    out = out.slice(0, start) + body.replace(SKIN_CALL, `skin('${skinName}'`) + out.slice(end);
  }
  return out;
}

const USAGE = `usage:
  node main.mjs new <fig>.html --size WxH [--style handdrawn-v2|editorial|semantic|handdrawn] [--skin light|dark|poster]
  node main.mjs extract <fig>.html
  node main.mjs inject <fig>.html <main.js | -> [--size WxH] [--skin light|dark|poster]
  node main.mjs inject <fig>.html --size WxH [--skin light|dark|poster]`;

export function run(argv, { stdin = () => readFileSync(0, 'utf8') } = {}) {
  const args = [...argv];
  const takeOpt = (flag) => {
    const i = args.indexOf(flag);
    if (i < 0) return null;
    if (i + 1 >= args.length) throw new Error(USAGE);
    return args.splice(i, 2)[1];
  };
  const sizeRaw = takeOpt('--size');
  const size = sizeRaw ? parseSize(sizeRaw) : null;
  const style = takeOpt('--style');
  const skinName = takeOpt('--skin');
  if (style && !STYLES.has(style)) throw new Error(`--style must be editorial, semantic, handdrawn or handdrawn-v2, not "${style}"`);
  if (skinName && !SKINS.has(skinName)) throw new Error(`--skin must be light, dark or poster, not "${skinName}"`);

  const [cmd, fig, src, ...rest] = args;
  if (!fig || rest.length) throw new Error(USAGE);
  if (cmd === 'new') {
    if (!size || src) throw new Error(USAGE);
    if (existsSync(fig)) throw new Error(`${fig} already exists; edit it with extract and inject`);
    const chosen = style || 'handdrawn-v2';
    if ((chosen === 'handdrawn' || chosen === 'semantic') && skinName) throw new Error('--skin applies only to --style handdrawn-v2 or editorial');
    const tplPath = chosen === 'handdrawn' ? HANDDRAWN_TEMPLATE : (chosen === 'handdrawn-v2' ? HANDDRAWN_V2_TEMPLATE : (chosen === 'semantic' ? SEMANTIC_TEMPLATE : TEMPLATE));
    let html = setSize(readFileSync(tplPath, 'utf8'), size);
    if (skinName) html = setSkin(html, skinName);
    writeFileSync(fig, html);
    const extras = [(style === 'editorial' || style === 'semantic' || style === 'handdrawn' || style === 'handdrawn-v2') && style, skinName && `skin ${skinName}`].filter(Boolean);
    return `${fig} (${size.w}x${size.h}${extras.length ? ', ' + extras.join(', ') : ''})`;
  }
  if (cmd === 'extract') {
    if (src || size || style || skinName) throw new Error(USAGE);
    return extractMain(readFileSync(fig, 'utf8')).trimEnd();
  }
  if (cmd === 'inject') {
    if (style || (!src && !size && !skinName)) throw new Error(USAGE);
    let html = readFileSync(fig, 'utf8');
    if (src) html = injectMain(html, src === '-' ? stdin() : readFileSync(src, 'utf8'));
    if (size) html = setSize(html, size);
    if (skinName) html = setSkin(html, skinName);
    writeFileSync(fig, html);
    const parts = [src && 'main() replaced', size && `size ${size.w}x${size.h}`, skinName && `skin ${skinName}`].filter(Boolean);
    return `${fig}: ${parts.join(', ')}`;
  }
  throw new Error(USAGE);
}

const invoked = process.argv[1] && existsSync(process.argv[1]) ? realpathSync(process.argv[1]) : '';
if (fileURLToPath(import.meta.url) === invoked) {
  try {
    console.log(run(process.argv.slice(2)));
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }
}
