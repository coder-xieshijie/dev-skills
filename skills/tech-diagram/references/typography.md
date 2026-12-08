# Typography: three editorial font roles, punctuation, no emoji

Editorial figures pair crisp rounded SVG geometry with a three-family typographic hierarchy. **No emoji, no handwriting fonts, no drop shadows.**

## The three font roles

| Role | CSS class / helper | Family stack | Where it is used |
|---|---|---|---|
| **Serif display & callout** | `.serif` / `title()`, `header()`, `callout()`, `notes()` heading | `'Instrument Serif', Georgia, 'Times New Roman', 'STZhongsong', 'Songti SC', 'Noto Serif SC', serif` | Figure H1 title (28–36px, weight 600), section headings, and *italic* editorial callouts (14–16px) |
| **Sans entity name & body** | `.ti`, `.bd` / `node()`, `bnode()`, `lbl()` | `'Geist', -apple-system, BlinkMacSystemFont, 'Inter', 'PingFang SC', 'Noto Sans CJK SC', sans-serif` | Node titles (16–22px, weight 700), human-readable descriptions, axis categories, note paragraphs |
| **Monospace technical token** | `.mono` / `{ mono: true }`, `{ monoSub: true }` | `'Geist Mono', 'SF Mono', ui-monospace, Menlo, Consolas, 'Liberation Mono', monospace` | Eyebrow pills (10–12px uppercase, tracked), ports, protocols, SQL types, bit offsets, API paths, arrow labels |

### Rules of discipline

1. **Monospace is for technical tokens only** (`POST /orders`, `p99 < 2ms`, `fence=42`, `0..31b`), never as a blanket font for human-readable component names.
2. **Never use handwriting or script fonts** (`Caveat`, `Comic Sans`, `Kaiti`, `cursive`). `scripts/render.mjs` fails the layout check if any text resolves to a handwriting face. (For the opt-in rough.js sketchbook style, which uses pure serif print fonts throughout, see [`handdrawn.md`](handdrawn.md).)
3. **Offline-safe system fallback.** Every stack resolves cleanly to preinstalled macOS, Windows and Linux faces with zero network requests, so headless rendering passes offline.
4. **Minimum readable size.** At the target display width (`--display-width`, default `1600`), rendered text must stay `>= 8px` (ideally `>= 11px` for Latin mono and `>= 12px` for CJK). If a label does not fit inside a node with at least `8px` side padding, widen the node or shorten the label rather than shrinking the font below floor.

## No emoji anywhere

`scripts/render.mjs` rejects every emoji character. Express status with geometry, tokens and concise words:

| Meaning | Editorial replacement |
|---|---|
| Exception / rejected / failed | `C.error` Deep Plum dashed stroke + pill badge `DENIED` / `409` / `异常` |
| Soft limit / warning | `C.warn` Amber stroke + pill badge `WARN` / `SOFT LIMIT` |
| Focal protagonist / added | `C.coral` border (`2px`) + solid gradient pill badge `FOCAL` or `ADDED` |
| Decision / gate | Double-ring rounded Pill Gate (`decision()`) |
| Retry / feedback loop | Rounded orthogonal return arc + masked mono label `retry` |

## Width budget and CJK / bilingual labels

- **Measure per character:** CJK and full-width glyphs advance `1.0em`; Latin sans advances `~0.58em`; Latin mono advances `0.62em`. Keep CJK out of uppercase tracked `8–9px` mono eyebrows — write CJK eyebrows or arrow labels at `>= 12px` with normal letter-spacing.
- **Mixed Chinese and Latin:** put one half-width space between Chinese characters and Latin words or digits (`Agent 编排核心`, `已派出 3 路`).
- **Punctuation in Chinese figures:** use full-width `，：；` in Chinese sentences and notes, half-width `( )` brackets everywhere (never `（）`), middle dot `·` or `/` inside compact node sublabels (`HTTPS · JSON`), em dash `—`, ellipsis `…`, and circled numbers `① ② ③` (up to `⑳`) to tie diagram steps to `notes()` items. `scripts/render.mjs` warns on `cjk-punct` mismatches.
