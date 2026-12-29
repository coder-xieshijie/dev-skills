# Hand-drawn styles: MiniMax Sketch (`sketch`, default) and Draft Sketch (`--style draft`)

Two deterministic `rough.js` hand-drawn styles are included (`sketch` is the Skill's default style; crisp vector SVG styles are available via `--style minimax` and `--style morandi`):

1. **MiniMax Sketch / MiniMax 手绘 (default, or explicit `--style sketch`)**: [`assets/diagram-sketch.html`](../assets/diagram-sketch.html) — rounded `rc.path()` cards and continuous `R=12px` rounded orthogonal routes, fine technical-pen stroke calibration (`roughness: 0.80`, `bowing: 0.65`), `Anthropic Sans` + monospace typography, dual-canvas dotted warm-porcelain paper with translucent zone fills, `+6px` offset hachure protagonist shadows, Sunset Coral focal accent, and structured card internals (`badge`, `#1..#N` `index`, hand-drawn dashed header divider, inline `<code>` chips).
2. **Draft Sketch / 草稿手绘 (`--style draft`)**: [`assets/diagram-draft.html`](../assets/diagram-draft.html) — classic 9-role ivory palette with 90-degree `rc.rectangle()` boxes, bold rough strokes (`roughness: 1.6`, `strokeWidth: 2.4`), `hexagon()` decision nodes, and pure serif print typography (`Times New Roman` + `Songti`).

## Creating and rendering a hand-drawn figure

```bash
# MiniMax Sketch (default, supports --skin light|dark|poster)
node <this-skill>/scripts/main.mjs new <figure>.html --size WxH

# MiniMax Engineering (crisp rounded inline SVG, supports --skin light|dark|poster)
node <this-skill>/scripts/main.mjs new <figure>.html --size WxH --style minimax

# Morandi Blueprint (9-role Morandi vector SVG)
node <this-skill>/scripts/main.mjs new <figure>.html --size WxH --style morandi

# Draft Sketch (bold rough.js strokes + print serif typography)
node <this-skill>/scripts/main.mjs new <figure>.html --size WxH --style draft

node <this-skill>/scripts/render.mjs <figure>.html
```

`extract`, `inject`, `render.mjs` and `doc-figures.mjs` work identically across `sketch`, `minimax`, `morandi` and `draft`.

## Rules for `sketch` (MiniMax Sketch)

1. **Palette & skins.** Shares the default warm-porcelain + Sunset Coral & 4 coordinated accents (`C.coral`, `C.azure`, `C.iris`, `C.glacier`) and dedicated status slots (`C.error` Deep Plum, `C.warn` Amber), plus `skin('light' | 'dark' | 'poster')`. Call `palette('classic9')` inside `main()` if a document series requires the 9-role pastel palette with rounded technical-pen geometry.
2. **Rounded rough paths & fine pen strokes.** Zones (`rx=18`), entity cards (`rx=12/14`), sub-blocks (`rx=7`), double-ring Pill Gates (`decision()`), and multi-segment routes (`R=12px` quadratic elbows) are drawn as continuous `rc.path()` curves with `preserveVertices: true` so corners never sprout 90-degree overshoot burrs.
3. **Offset hachure protagonist shadow, zero CSS blur shadows.** Focal cards automatically cast a `+6px, +6px` `fillStyle: 'hachure'` sketch shadow (`{ hachureShadow: true | false }` in `o.box`). CSS `box-shadow` and `drop-shadow` remain forbidden.
4. **Structured card internals & `Anthropic Sans` typography.** Pass `{ badge: 'CORE', index: '#6' }` to `node()` or `bnode()` for top-left role capsules and top-right sequence numbers; `bnode()` draws a fine dashed hand-drawn divider above its item list and styles inline `<code>...</code>` tokens as monospace chips.

## Rules for `draft` (Draft Sketch)

1. **Warm ivory ground `#fdfdfa`** with 9 desaturated role slots (`C.user`, `C.im`, `C.agent`, `C.subagent`, `C.llm`, `C.tools`, `C.memory`, `C.external`, `C.error`), where each node's text color equals its stroke color (`>= 4.5:1`).
2. **Bold rough.js strokes with solid pale fills** (`roughness: 1.6`, `bowing: 1.4`, `strokeWidth: 2.4`) and `hexagon()` decision nodes.
3. **Pure serif print typography** (`Times New Roman` + `Songti SC` / `Noto Serif SC`); `render.mjs` rejects sans-serif or handwriting faces in `draft` figures.
