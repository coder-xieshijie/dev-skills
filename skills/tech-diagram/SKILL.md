---
name: tech-diagram
description: Plans and draws MiniMax Sketch technical-pen hand-drawn diagrams (plus opt-in MiniMax Engineering rounded SVG, Morandi Blueprint 9-role SVG, and Draft Sketch serif modes) across 56 visual types (architecture, architecture delta, flows, sequences, state machines, swimlanes, ER/DB schemas, packet bit layouts, Wardley maps, trees, Kanban, story maps, fishbones, SBGN, Sankey, waterfall, radar, polar, treemaps, axonometric views and statistical charts) as a self-contained HTML source and a layout-checked PNG. Use when asked to draw, redraw, plan or fix technical diagrams, architecture figures, workflows or quantitative charts for design docs, PRs, reviews, posts and slides.
---

# Tech Diagram

Each figure is one self-contained HTML file drawn by `main()` and rendered to a layout-checked PNG by `scripts/render.mjs`, across four deterministic styles:

- **MiniMax Sketch / MiniMax 手绘 (`sketch`, default)**: [`assets/diagram-sketch.html`](assets/diagram-sketch.html) — rounded `rough.js` technical-pen sketch geometry on warm-porcelain dotted paper, `+6px` offset hachure protagonist shadows, structured card internals (`badge`, `#1..#N` `index`, dashed header divider, inline `<code>` chips), and Sunset Coral as the default focal accent ([`references/sketch-and-draft.md`](references/sketch-and-draft.md)).
- **MiniMax Engineering / MiniMax 工程 (`--style minimax`)**: [`assets/diagram-minimax.html`](assets/diagram-minimax.html) — crisp concentric rounded inline SVG sharing the same warm-porcelain + Sunset Coral focal design language, ideal for technical reports and quantitative benchmark charts.
- **Morandi Blueprint / 莫兰迪蓝图 (`--style morandi`)**: [`assets/diagram-morandi.html`](assets/diagram-morandi.html) — clean 9-role Morandi rounded SVG with role-tinted dashed swimlanes, automatic `#1..#N` top-right module badges, and `statusStrip()` summary pills ([`references/morandi-style.md`](references/morandi-style.md)).
- **Draft Sketch / 草稿手绘 (`--style draft`)**: [`assets/diagram-draft.html`](assets/diagram-draft.html) — bold `rough.js` 90-degree boxes and chamfered hexagons on warm ivory paper with pure serif print typography (`Times New Roman` + `Songti`) ([`references/sketch-and-draft.md`](references/sketch-and-draft.md)).

## Rules that hold throughout

1. **Draw only what the sources say.** Every node, connector, number and boundary comes from the user's words, a cited document, or code and configuration you read. List them in the `// Sources:` comment at the top of `main()` (`file:line`, document section, or `user`). Never invent components to "complete" a system; when code and prose disagree, draw what the code does and report the discrepancy. When opening a container (a turn, a context window, a packet), draw all of its parts named by the source.
2. **One question per diagram.** Check [`references/semantic-patterns.md`](references/semantic-patterns.md) when contention, policy divergence, security layers or lifecycle waits carry the meaning, then select the exact visual type from the 56 types in [`references/diagram-kinds.md`](references/diagram-kinds.md) and read its type specification under `references/types/`. When a figure exceeds its complexity budget, split it into an overview and detail figures. If a 3-column table says it better, write the table.
3. **Warm porcelain ground, light borders, Sunset Coral default + four coordinated accents on demand.** Context cards sit on `#faf8f7` porcelain paper with `#ffffff` fills and light silver-stone borders (`#bfb1ae` in `sketch`, `#dfd3d1` in `minimax`) — **no CSS drop shadows, no rainbow fills** ([`references/palette.md`](references/palette.md); `sketch` casts an offset `rough.js` hachure sketch shadow on focal cards). By default, use **`C.coral`** alone on 1–2 focal elements. When a diagram genuinely needs multiple hues (multi-series charts, multi-domain maps, multi-tier pipelines), select from the 4 coordinated accents in order: **`C.coral`**, **`C.azure`**, **`C.iris`**, **`C.glacier`** (`SERIES`). Reserve **`C.error`** (Deep Plum `#881d4a`) for failures/denials and **`C.warn`** (Amber `#d97706`) for soft thresholds. Add `legend()` at 3+ accents or multiple series.
4. **Concentric rounded geometry and three-family typography, never emoji.** Zone frames use `rx=18–20`, entity cards `rx=12–14` (`14–16` on focal cards), nested sub-blocks `rx=7–8`, badges full capsules `rx=h/2`, decision checks **double-ring Pill Gates** (`decision()`, replacing sharp diamonds/hexagons), and orthogonal connectors `R=12px` quadratic rounded elbows ([`references/shapes.md`](references/shapes.md)). Primary titles, headings and entity cards prioritize `Anthropic Sans` (with clean offline system fallbacks and `fonts()` overrides), technical tokens (ports, protocols, SQL types, arrow labels) use monospace, and italic callouts use serif — never handwriting fonts and never emoji ([`references/typography.md`](references/typography.md)).
5. **Names the readers know.** Use the names in the sources. For figures leaving the team (public docs, open-source READMEs, external talks), replace internal hostnames, IPs and private identifiers with role names unless instructed otherwise.
6. **Edit only `main()`, keep skins coordinate-invariant.** Default output is borderless `light` document skin. Pass `--skin poster` (24px gradient mat around a 22px rounded white card for social posts and slides) or `--skin dark` (warm obsidian ground) on `sketch` and `minimax` figures without changing any coordinate inside `main()`.

Explicit user instructions (a custom brand palette, a requested canvas size, `--style minimax`, `--style morandi`, `--style draft`, or diffable Mermaid text) take precedence over defaults.

## Workflow

1. **Plan the set.** For document figure sets or two or more diagrams of one system, follow [`references/figure-plan.md`](references/figure-plan.md) and lock [`assets/diagram-binding.md`](assets/diagram-binding.md) next to the figures before drawing the first diagram. When asked only which figures to draw, present the `Figures` table and stop.
2. **Inventory and select the type.** List the nouns (components, boundaries, series, quantities) and verbs (calls, flows, transitions) with their sources. Pick the visual type in [`references/diagram-kinds.md`](references/diagram-kinds.md) and read its section in `references/types/*.md`. Emit a Markdown Mermaid block only when explicitly asked for Mermaid (using the theme block at the end of `diagram-kinds.md`).
3. **Assign accents and shapes.** Decide between **single-focal** (`C.coral` + neutrals, default) and **multi-role / multi-series** (`C.coral`, `C.azure`, `C.iris`, `C.glacier`), using the matching domain dictionary when applicable ([`cloud-architecture`](references/domains/cloud-architecture.md), [`agent-team`](references/domains/agent-team.md), [`vertical-search`](references/domains/vertical-search.md)).
4. **Draw.** Scaffold the HTML next to its document and inject `main()` from an isolated scratch directory (`mktemp -d`):

   ```bash
   dir=$(mktemp -d)
   node <this-skill>/scripts/main.mjs new <figure>.html --size WxH              # default sketch; add --skin poster|dark or --style minimax|morandi|draft
   node <this-skill>/scripts/main.mjs extract <figure>.html > "$dir/main.js"
   # write main(): // Sources, // Accent choice, kind(...), header(...), frames, nodes/charts, links, notes/legend
   node <this-skill>/scripts/main.mjs inject <figure>.html "$dir/main.js"       # add --size WxH or --skin ... to adjust
   ```

   For layouts above 10 boxes, sketch a text grid first, place cards with `grid()`, and join them with `link()`. For quantitative, Sankey, polar, radar or axonometric types, combine the template's header/legend helpers with `sankeyRibbon()` or `svgEl()` / `svgGroup()` per the type reference.
5. **Render and check.**

   ```bash
   node <this-skill>/scripts/render.mjs <figure>.html            # writes <figure>.png at 2x next to it
   node <this-skill>/scripts/render.mjs <figure>.html --scale 1  # lighter iteration or repository-sized PNG
   ```

   Requires Chrome or Chromium (`CHROME=<path>` if non-standard) and runs offline with zero network calls. Exits `1` on layout issues: overlapping text (`text-overlap`), lines crossing unmasked text or labels sitting on a zone border (`line-through-text`), text spilling across or touching a box border (`text-crosses-box`, `text-touches-border`), arrows cutting through unrelated boxes (`arrow-through-box`), elements past the canvas (`off-canvas`), emoji (`emoji`), handwriting fonts (`font`), drop/box shadows (`shadow`), or unescaped `<tag>` text in labels (`html-tag`). Also prints warnings (`crossing`, `diagonal`, `detour`, `short-jog`, `small-text`, `margin`, `cjk-punct`). Fix every issue and every unexplained warning, then re-run until clean.
6. **Check against the text.** Run `render.mjs <figure>.html --labels` and verify every component, branch, quantity and abnormal path in the cited sections is either drawn or accounted for in another figure/table; stop and report source contradictions with section numbers.
7. **Inspect the PNG.** Read a copy scaled to `<= 2000px` on the long side (plus full-size region crops on wide overviews) to confirm visual hierarchy, clean rounded connector routing, balanced margins, and exact binding consistency across sets.
8. **Deliver.** Embed or attach the PNG, keep the editable `.html` beside it, reference PNGs by relative path in documents, and run `node <this-skill>/scripts/doc-figures.mjs <doc.md>` after adding or reordering figures in a Markdown document. End with **Text issues found while drawing** (section numbers, or `none`).

## Examples

- [`examples/zones-architecture.html`](examples/zones-architecture.html) (`sketch`): architecture with trust zones, rounded corridors, `C.coral` focal control plane, `C.error` plum default-deny Pill Gate, numbered security notes, and multi-role accents.
- [`examples/sequence.html`](examples/sequence.html) (`sketch`): OAuth PKCE sequence diagram with rounded lifelines, pill activation bar, `alt` fragment and plum failure reply.
- [`examples/coding_agent.html`](examples/coding_agent.html) (`sketch`): Chinese coding-agent loop with sandbox frame, double-ring verification Pill Gate, and retry feedback arc.
- [`examples/vertical-search/`](examples/vertical-search/diagram-binding.md) (`sketch`): three-figure set (overview, offline indexing, online retrieval) sharing one binding table.
- [`examples/design-overview/`](examples/design-overview/diagram-binding.md) (`sketch`): design-document overview with expanded protagonist sub-blocks and three mechanism loops.
- [`examples/sankey-flow.html`](examples/sankey-flow.html) (`--style minimax`): quantitative Sankey flow diagram conserving budget thickness across three stages with coordinated accents.
