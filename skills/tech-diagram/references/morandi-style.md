# Morandi Blueprint Style (`--style morandi`)

`--style morandi` (**Morandi Blueprint** / **莫兰迪蓝图**, [`assets/diagram-morandi.html`](../assets/diagram-morandi.html)) renders crisp, jitter-free rounded vector SVG blueprints on warm ivory paper (`#fdfdfa`) using a 9-role desaturated Morandi semantic palette, role-tinted dashed swimlanes, automatic `#1..#N` top-right sequence badges, elongated chamfered hexagon alert/decision gates, compact filled triangle arrowheads, and `Anthropic Sans` + monospace typography.

Use `--style morandi` for dense multi-subsystem architecture blueprints and swimlane topologies where readers need instant color-coded role recognition across 8–20 modules without hand-drawn `rough.js` stroke jitter.

## Creating and rendering a Morandi Blueprint figure

```bash
node <this-skill>/scripts/main.mjs new <figure>.html --size WxH --style morandi
node <this-skill>/scripts/render.mjs <figure>.html
```

`extract`, `inject`, `render.mjs` and `doc-figures.mjs` work identically across `sketch`, `minimax`, `morandi` and `draft`.

## Key visual rules

1. **9 Morandi role colors (`C.*`).** Every role pairs a high-lightness pastel fill with a deep matching stroke that also colors the card's title and body text (`>= 4.7:1` WCAG contrast):
   - `C.user` (`#1f5582` / `#e3ebf2`): people, callers, client UIs, entry points
   - `C.im` (`#106668` / `#dde8e7`): gateways, BFFs, channels, buses, triage gates
   - `C.agent` (`#a04a1f` / `#f3e2cf`): protagonist control plane, coordinator brain
   - `C.subagent` (`#7d4f0a` / `#f4eacd`): stateless execution pool, background workers
   - `C.llm` (`#4a3f8c` / `#e6e2ef`): model inference clusters, algorithms
   - `C.tools` (`#2f6b3c` / `#dfead9`): compute routers, isolated sandboxes, verifiers
   - `C.memory` (`#6e554a` / `#ede2d5`): databases, object stores, persistent briefs and ledgers
   - `C.external` (`#4f5359` / `#e9e7e3`): external systems, neutral baselines
   - `C.error` (`#a52928` / `#f0d8d2`): non-fatal fallback gates, hard red-line blocks, rework loops
2. **Role-tinted dashed swimlanes (`frame()`).** Each zone draws an `rx=12` dashed container filled at `28–30%` opacity of its role hue, with the bold numbered zone heading placed cleanly inside the top-left corner (`① ...`, `② ...`). Leave at least `48px` below the zone top before the first card inside it.
3. **Automatic `#1..#N` top-right index badges.** `node()`, `bnode()` and `decision()` automatically number modules `#1`, `#2`, ... in `58%`-opacity monospace at the top-right corner so prose and walkthroughs can cite modules unambiguously. Pass `{ index: '#7' }` to override, `{ index: false }` to omit on a single card, or `autoIndex(false)` at the top of `main()` to turn off auto-numbering.
4. **Elongated chamfered hexagon gates (`decision()` / `hexagon()`) and bidirectional arrows.** Exception, policy and red-line gates render as chamfered hexagons (`C.error` or `C.tools`). Pass `{ both: true }` to `arrow()`, `route()` or `link()` for compact double-ended filled triangle arrows (`HTTPS / SSE`, persistent reverse `WSS`). Optional top summary pills can be drawn above the swimlanes with `statusStrip(x, y, w, items)`.
