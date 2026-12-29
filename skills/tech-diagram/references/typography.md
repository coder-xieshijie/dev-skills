# Typography: Anthropic Sans primary stack, three roles, punctuation, no emoji

`sketch`, `minimax` and `morandi` figures pair concentric rounded geometry with an **`Anthropic Sans`-first** typographic hierarchy. **No emoji, no handwriting fonts, no CSS drop shadows.**

## The three font roles

| Role | CSS variable / class / helper | Family stack | Where it is used |
|---|---|---|---|
| **Primary sans (titles, entity names & body)** | `--font-sans` / `.ti`, `.bd`, `title()`, `header()`, `node()`, `bnode()`, `notes()` | `'Anthropic Sans', 'Anthropic Sans Text', 'Geist', -apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Noto Sans CJK SC', 'Noto Sans SC', sans-serif` | Figure H1 title (28–34px, weight 700, `-0.02em`), node titles (16–22px, weight 700), human-readable descriptions, axis categories, note paragraphs |
| **Monospace technical token** | `--font-mono` / `.mono` / `{ mono: true }`, `{ monoSub: true }` | `'Geist Mono', 'Anthropic Mono Web', 'SF Mono', ui-monospace, Menlo, Monaco, Consolas, 'Liberation Mono', 'PingFang SC', 'Noto Sans CJK SC', monospace` | Eyebrow pills (10–12px uppercase), ports, protocols, SQL types, bit offsets, API paths, arrow labels |
| **Serif callout & optional display** | `--font-serif` / `.serif` / `callout()`, `{ serif: true }` | `'Instrument Serif', 'Anthropic Serif', Georgia, 'Times New Roman', 'STZhongsong', '华文中宋', 'Songti SC', 'Noto Serif SC', serif` | *Italic* editorial callout asides (14–16px) and opt-in serif headings (`header(..., { serif: true })`) |

### Custom font override

Call `fonts({ sans, serif, mono })` at the top of `main()` to override any of the three CSS custom properties (`--font-sans`, `--font-serif`, `--font-mono`) for a figure or brand set. `scripts/render.mjs` awaits `document.fonts.ready` before measuring text extents and taking screenshots.

### Rules of discipline

1. **`Anthropic Sans` leads all primary text.** When `Anthropic Sans` is installed locally, headless Chrome resolves it automatically across variable weights and optical sizes while CJK glyphs pair cleanly with `PingFang SC` / `Noto Sans CJK SC`; on machines without it, the stack falls back deterministically to `Geist` and platform system sans with zero network calls.
2. **Monospace is for technical tokens only** (`POST /orders`, `p99 < 2ms`, `fence=42`, `0..31b`), never as a blanket font for human-readable component names.
3. **Never use handwriting or script fonts** (`Caveat`, `Comic Sans`, `Kaiti`, `cursive`). `scripts/render.mjs` fails the layout check if any text resolves to a handwriting face. (For the opt-in `--style draft` style, which uses pure serif print fonts throughout, see [`sketch-and-draft.md`](sketch-and-draft.md).)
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

- **Measure per character:** CJK and full-width glyphs advance `1.0em`; Latin sans advances `~0.56em`; Latin mono advances `0.62em`. Keep CJK out of uppercase tracked `8–9px` mono eyebrows — write CJK eyebrows or arrow labels at `>= 12px` with normal letter-spacing.
- **Mixed Chinese and Latin:** put one half-width space between Chinese characters and Latin words or digits (`Agent 编排核心`, `已派出 3 路`).
- **Punctuation in Chinese figures:** use full-width `，：；` in Chinese sentences and notes, half-width `( )` brackets everywhere (never `（）`), middle dot `·` or `/` inside compact node sublabels (`HTTPS · JSON`), em dash `—`, ellipsis `…`, and circled numbers `① ② ③` (up to `⑳`) to tie diagram steps to `notes()` items. `scripts/render.mjs` warns on `cjk-punct` mismatches.
