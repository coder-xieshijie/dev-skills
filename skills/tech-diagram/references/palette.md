# Palette: warm porcelain neutrals and four coordinated accents

Both the default **MiniMax Sketch** (`sketch`) template and **MiniMax Engineering** (`--style minimax`) share one palette system: quiet warm-porcelain neutrals for surrounding context, **Sunset Coral (`C.coral`) as the default focal accent**, three companion accents (`C.azure`, `C.iris`, `C.glacier`) activated when a scene requires multiple hues, and two dedicated status roles (`C.error` Deep Plum and `C.warn` Hard-Gate Amber). (**Morandi Blueprint** `--style morandi` and **Draft Sketch** `--style draft` use their own 9-role palettes; see [`morandi-style.md`](morandi-style.md) and [`sketch-and-draft.md`](sketch-and-draft.md).)

## Design principles

1. **Warm porcelain ground (`#faf8f7`), never sterile pure white.** In the default `light` document skin, the canvas sits on `#faf8f7` and zone containers sit on `#f3ecea`. In `poster` skin, an inner `#ffffff` card floats inside a 24px gradient mat matching the active primary accent.
2. **Light silver-stone borders (`#dfd3d1`) on context nodes.** Unchanged or supporting components use a `#ffffff` card with a `1.4px` `#dfd3d1` border and `#1f1a1c` ink text. Dropping heavy black borders on context nodes lets the focal accent emerge without visual noise.
3. **No CSS blur shadows, no rainbow fills.** Hierarchy comes from border weight, concentric rounded framing, and restrained accent placement (`sketch` adds crisp offset `rough.js` hachure sketch strokes rather than blurred drop shadows). `box-shadow`, `drop-shadow` and `<feDropShadow>` are rejected by `scripts/render.mjs`.
4. **Separate graphic accent from text accent for WCAG 2.1 AA.** Every text token clears `4.5:1` against its actual surface in both `light` and `dark` skins; essential strokes and markers clear `3:1`.

## Neutral and status tokens

| Token | Light (`skin('light')`) | Dark (`skin('dark')`) | WCAG contrast (text) | Purpose |
|---|---|---|---|---|
| **`C.bg`** | `#faf8f7` warm porcelain | `#161214` warm obsidian | — | Canvas ground (`#ffffff` inside `poster` sheet) |
| **`C.zoneBg`** | `#f3ecea` sand mist | `#201a1d` | — | Dashed group / trust-zone fill |
| **`C.neutral`** | fill `#ffffff`, stroke `#dfd3d1`, text `#1f1a1c` | fill `#1c1719`, stroke `#382e31`, text `#f6f1f0` | 16.2:1 / 16.6:1 | Default non-focal entity cards |
| **`C.store`** | fill `#f6f1ef`, stroke `#cfc2bf`, text `#1f1a1c` | fill `#221c1f`, stroke `#463a3e`, text `#f6f1f0` | 15.1:1 / 15.8:1 | Databases, caches, persistent state |
| **`C.external`** | fill `#f4efed`, stroke `#c7b9b7`, text `#4a4042` | fill `#191416`, stroke `#4a3e42`, text `#d8cbcd` | 9.4:1 / 11.6:1 | Third-party or legacy outside dependencies |
| **`C.flow`** | `#685b5e` | `#b5a4a7` | 6.11:1 / 7.81:1 | Default connector lines, arrowheads, subtitles |
| **`C.error` (`C.plum`)** | fill `#f9eef3`, stroke `#881d4a`, text `#7a1640` | fill `#291720`, stroke `#e06c9f`, text `#f48fb1` | 9.84:1 / 8.32:1 | Denied, failed, conflict (`409`), rollback, hard ceiling |
| **`C.warn` (`C.amber`)** | fill `#fef7e6`, stroke `#d97706`, text `#b45309` | fill `#292012`, stroke `#fbbf24`, text `#fcd34d` | 5.02:1 / 11.4:1 | Soft watermark, pending gate, degraded latency |

## The four coordinated accents

`C.coral` is the default primary accent (`C.accent`). All four accents belong to one luminance-balanced family and are available in `SERIES = [C.coral, C.azure, C.iris, C.glacier]`.

| Slot | Light stroke / fill / `accentText` | Light pill gradient | Dark stroke / `accentText` | Text WCAG (Light / Dark) | Semantic role when multiple accents are used |
|---|---|---|---|---|---|
| **`C.coral`** *(default)* | stroke `#ee4d5f`, fill `#fff2f3`, text `#c42b3e` | `#f55270 → #f5705d` | `#ff6e7a` / `#ff8590` | 5.27:1 / 7.71:1 | Protagonist, control plane, architecture delta, **Series 1** |
| **`C.azure`** | stroke `#2b7afb`, fill `#eff6ff`, text `#1d4ed8` | `#3a8efe → #7692ff` | `#60a5fa` / `#93c5fd` | 6.35:1 / 8.92:1 | Ingress, client/caller, network gateway, data bus, **Series 2** |
| **`C.iris`** | stroke `#5546e8`, fill `#f2f1fe`, text `#4338ca` | `#635bff → #9b99fe` | `#a594f9` / `#c4b5fd` | 7.40:1 / 8.45:1 | Model, algorithm, reasoning core, state hub, **Series 3** |
| **`C.glacier`** | stroke `#0284c7`, fill `#ebf6ff`, text `#0369a1` | `#222efc → #4cb8fe` | `#38bdf8` / `#7dd3fc` | 6.12:1 / 9.15:1 | Isolated sandbox, worker runtime, platform tier, **Series 4** |

## When to use one accent versus 2–4 accents

1. **Single-focal mode (default — most diagrams).** Keep 80–90% of nodes in `C.neutral` / `C.store` / `C.external` and apply `C.coral` to **at most 1–2 focal elements** (the added or changed subsystem, the bottleneck, or the headline flow) plus `C.error` / `C.warn` only where a failure or threshold exists. To shift a whole diagram's single focal hue to fit its domain (for example, pure cloud networking or runtime isolation), pass `skin('light', { accent: 'azure' })` or `'iris'` / `'glacier'`.
2. **Multi-role domain mode (2–4 accents).** Activate multiple accents when the reader must track distinct roles across a dense system or across a multi-diagram document set:
   - Multi-domain overviews, swimlanes with 3–4 actor tiers, event modeling (`azure` Command → `coral` Event → `glacier` Read Model), or medallion tiers (`coral` Bronze → `azure` Silver → `iris` Gold).
   - Lock the concept-to-accent mapping in [`../assets/diagram-binding.md`](../assets/diagram-binding.md) before drawing the first figure of a set; see the domain dictionaries under [`domains/agent-team.md`](domains/agent-team.md), [`domains/cloud-architecture.md`](domains/cloud-architecture.md) and [`domains/vertical-search.md`](domains/vertical-search.md).
3. **Multi-series quantitative mode (2–4 accents).** In multi-series charts (Radar, Line, Slopegraph, Ridgeline, Streamgraph, Bump, Grouped Bar, Venn, Git Graph), assign series in `SERIES` order: `C.coral` (focal series, with vertex markers), then `C.azure`, `C.iris`, `C.glacier`. If a 5th comparison series is unavoidable, render it in `C.flow` neutral gray. Never invent a fifth chromatic hue.
4. **Legend threshold.** Add `legend()` whenever a figure uses 3 or more accents or encodes quantitative series. Color is never the sole cue: pair every status or series with a text label, badge, or dash pattern.

## Output skins

- **`skin('light')`** *(default)*: borderless `#faf8f7` porcelain canvas for embedding directly in Markdown, READMEs, design docs and pull requests.
- **`skin('dark')`**: `#161214` warm obsidian canvas for dark-themed slides and documentation sites.
- **`skin('poster')`**: wraps a `22px`-rounded `#ffffff` sheet in a `24px` gradient mat matching the active primary accent (`coral`, `azure`, `iris` or `glacier`). Coordinates inside `main()` do not change when switching between `light`, `dark` and `poster`.
