# Shapes, rounded geometry, and connector rules

All primitives live in [`../assets/diagram-sketch.html`](../assets/diagram-sketch.html) (default `sketch`) and [`../assets/diagram-minimax.html`](../assets/diagram-minimax.html) (`--style minimax`) and record their geometry in `window.__diagram` for `scripts/render.mjs`. Every structural coordinate, width, height and gap should snap to a `4px` grid where practical.

## Four-tier concentric rounded geometry

Sharp corners and pointed polygons are replaced throughout by a concentric radius ramp ($R_{\text{inner}} = R_{\text{outer}} - \text{padding}$):

| Tier | Radius | Primitive / helper | Purpose |
|---|---|---|---|
| **1. Zone / container** | `rx = 20` (`16` in compact sequence `fragment()`) | `frame(x, y, w, h, color, label, opts?)` | Trust boundary, VPC, host, swimlane group, stage enclosure (round-capped dashed stroke `7 5`) |
| **2. Entity card** | `rx = 14` (`16` on focal cards) | `box()`, `node()`, `bnode()`, `stack()`, `taskCard()`, `bubble()` | Services, actors, stores, states, classes, Kanban cards |
| **3. Nested sub-block** | `rx = 8–9` | `subbox(x, y, w, h, color, text, sub?)`, `scaleBar()` segments | Inner capabilities inside an expanded protagonist, or segments inside an outer `rx=14` budget track |
| **4. Pill badge & Pill Gate** | `rx = h / 2` (full capsule) | `pill()`, `node(..., { badge })`, `decision()` (`pillGate()`) | Inline status badges (`FOCAL`, `ADDED`, `ALT`), channel strips, and **double-ring Pill Gates** |

### Why double-ring Pill Gates replace diamonds and hexagons

Pointed diamonds and sharp hexagons clash with rounded cards and waste horizontal width at their acute tips. `decision(cx, cy, text, opts?)` draws a full-capsule outer ring (`rx = h / 2`) with a subtle concentric inner hairline inset by `5px`, giving clear visual distinction for checks, guards and terminal states with zero sharp vertices and full horizontal text room.

## Template helpers at a glance

- **Setup & header:**
  - `kind(k)` — declares the diagram kind (`'architecture'`, `'architecture-delta'`, `'flow'`, `'flowchart'`, `'overview'`, `'sequence'`, `'lifecycle'`, `'tree'`, `'sankey'`, `'radar'`, …). Orthogonal kinds warn on slanted connectors.
  - `skin('light' | 'dark' | 'poster', { accent: 'coral'|'azure'|'iris'|'glacier', dotted })` — sets output skin and default focal accent (`dotted` defaults to `true` in `sketch`, `false` in `minimax`).
  - `header(eyebrow, heading, { subtitle, color, x, y, w })` — renders a mono pill eyebrow, serif H1 title, optional subtitle and hairline divider, returning the `y` below the header.
  - `title(text, x, y, size?)`, `subtitle(text, x, y, size?)`, `callout(x, y, w, text, opts?)`.
- **Nodes & containers:**
  - `node(x, y, w, h, color, title, sub?, { badge, monoSub, accentSub, size, subSize, align, box })` — rounded card with optional top-left gradient capsule badge.
  - `bnode(x, y, w, h, color, title, items, { monoItems, size, itemSize, pad, align, box })` — rounded card with a title and structured detail lines (`'gap'` inserts vertical breathing room).
  - `subbox(x, y, w, h, color, title, sub?, opts?)` — `rx=8` inner block inside an expanded container.
  - `pill(x, y, w, h, color, text, { solid, mono, size })` — full-capsule element.
  - `frame(x, y, w, h, color, label?, { labelX, rx, fillOpacity })` — `rx=20` dashed boundary with a masked top-edge label.
  - `stack()`, `channel()`, `taskCard()`, `bubble()`, `decision()` + `branch()`, `scaleBar()`, `timeline()`.
- **Sequence primitives:**
  - `lifeline(x, top, bottom, color, title, sub?, opts?)`, `activation(x, y1, y2, color?)` (`rx=5` pill bar), `msg(x1, x2, y, text, { reply, focal, error })`, `fragment(x1, x2, y1, y2, operator, guard, { else: { y, guard } })`.
- **Custom SVG primitives (for statistical, Sankey, polar, axonometric, and matrix types):**
  - `sankeyRibbon(x0, y0, h0, x1, y1, h1, color, opacity?)` — closed cubic-Bézier band with horizontal tangents at both bars.
  - `svgEl(tag, attrs, parent?)` and `svgGroup(attrs, parent?)` — append arbitrary SVG elements (`<path>`, `<polygon>`, `<circle>`, `<line>`, `<rect>`, `<text>`) into `LAYERS.shapes` / `LAYERS.lines` / `LAYERS.frames`. Call `recordBox(x, y, w, h)` and `addLine(x1, y1, x2, y2, 'arrow', routeId)` when building custom node-and-connector primitives so `layout-check.mjs` validates them; direct `<svg><text>` elements are collected automatically.
- **Layout & annotations:**
  - `grid(x, y, cols, rows, cellW, cellH, gapX, gapY)` → `cell(col, row, colSpan?, rowSpan?)`.
  - `link(a, b, { from, to, fromAt, toAt, mid, label, labelSide, labelAt, focal, style })` — orthogonal rounded-bend connector between two shapes (projects a single-sided `fromAt` or `toAt` straight across onto an overlapping opposite edge, and snaps `< 20px` near-aligned opposing anchors into a straight line).
  - `notes(x, y, w, heading, items, cols?)` and `legend(x, y, items, cols?, colW?, heading?)`.

## Six mandatory connector rules

1. **Orthogonal routing with `R = 12px` rounded bends.** Off-axis connectors run horizontally and vertically with smooth quadratic rounded elbows (`route()` and `link()` apply `R = 12px` automatically, clamping to `0.45 * segmentLength` on short jogs). Straight `<line>` segments are only for aligned endpoints (exemptions: Wardley dependency lines, Sankey ribbons, Fishbone ribs, Radar/Line/Scatter plots, and Arc/Venn curves).
2. **Masked labels with breathing room.** Arrow labels sit on a pill-masked background (`bg: LABEL_BG`) offset `6–10px` clear of the stroke, never unmasked across a line and never sitting on a zone boundary.
3. **No stacked or overlapping strokes.** Offset parallel routes by at least `12px`. Minimize crossings by ordering nodes in each column to match their neighbours.
4. **Fanned attach points without micro-jogs.** Multiple arrows sharing one box edge attach at distinct fractions (`fromAt` / `toAt`, spaced `>= 12px` apart), never piled onto one point. When connecting overlapping facing edges, either omit the opposite fraction so `link()` projects straight across, or separate intentional Z-route offsets by `>= 24px` (`render.mjs` warns `short-jog` on cramped `< 24px` S-bends).
5. **Never pass through an unrelated box.** Route around intervening nodes through open corridors (`>= 80–100px` between frames). `render.mjs` fails on `arrow-through-box`.
6. **Paint lines under shapes.** `LAYERS.lines` sits beneath `LAYERS.shapes` in `assets/diagram-minimax.html`, so connectors meet card borders cleanly without bleeding over strokes or badges.
