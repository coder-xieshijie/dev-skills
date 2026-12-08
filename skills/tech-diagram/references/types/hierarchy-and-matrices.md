# Hierarchies, strategy maps, and matrices

## Tree

**Best for:** parent → child hierarchies — composition breakdowns (e.g. what a request or context window contains), taxonomies, ASTs, and **traceable block decompositions**.

- **Layout:** declare `kind('tree')`; orient left-to-right (best for text-rich labels and 3-column composition mirrors) or top-to-bottom (`<= 4` depth levels). Join parent and children with `R=12px` orthogonal bus forks (`link()`), never diagonal spokes.
- **Composition & block decomposition:** under each node, print one mono sublabel naming size/cadence or block ID + `file:line` I/O contract. Highlight the focal branch or modified subtree in `C.coral`.

## Org chart

**Best for:** human teams, multi-agent hierarchies, ownership boundaries, and support escalation routing.

- **Layout:** declare `kind('org-chart')`; top-to-bottom tree (`<= 4` levels, `<= 12` cards, `rx=14`). Solid orthogonal connectors show primary reporting/dispatch; dashed `C.coral` or `C.warn` connectors routed cleanly beside the tree show cross-branch escalation or advisory delegation. Distinguish orchestrator (`C.coral`), specialist pools (`C.azure` / `C.iris`) and external/human-in-the-loop roles (`C.glacier`) when multi-role clarity is needed.

## Nested

**Best for:** hierarchy expressed purely by **spatial containment** — lexical scopes, namespace isolation, blast-radius rings, container-in-VM-in-host nesting (`<= 6` nesting levels).

- **Layout:** concentric or side-by-side nested rounded frames. Step corner radii smoothly inward (`rx = 24 → 18 → 14 → 10 → 8`) with `>= 20–28px` padding per ring and top-left labels so outer frames never collide with inner cards. Accent the critical boundary ring in `C.coral`.

## Layer stack

**Best for:** ordered horizontal abstraction bands — protocol stacks, OS/kernel/runtime/SDK tiers, prompt context layers, or security governance catalogs (`3–6` layers).

- **Layout:** equal-width horizontal rounded bands (`rx=14`, vertical gap `10–14px`), stacked top-to-bottom from highest abstraction (user-facing) to lowest foundation (hardware/storage). Put the layer name on the left and its responsibilities or inner `rx=8` module pills across the right. Accent the focal layer in `C.coral`.

## Pyramid / funnel

**Best for:** ranked foundation-to-apex hierarchies (**Pyramid**, widest at bottom) or stage-by-stage monotonic conversion drop-off (**Funnel**, widest at top), `3–6` tiers.

- **Layout:** build centered trapezoids as SVG `<path>` shapes with softened rounded corners or stacked centered pill-cards of progressively stepped width (`100% → 80% → 60% → 42%`), separated by `8px` gaps. Print tier name inside and conversion rate / drop-off delta (`-38%`) in aligned right-margin mono callouts. Accent the steepest drop-off or apex tier in `C.coral`.

## Venn

**Best for:** shared vs exclusive attributes across `2` or `3` overlapping sets (above 3 sets, use an intersection matrix table).

- **Layout:** `2` circles (`r = 140–170px`, centers `~1.1 * r` apart) or `3` circles on an equilateral triangle. Fill circles with translucent tints (`fill-opacity="0.14"` using `C.azure` and `C.iris`, or `C.neutral` strokes) and emphasize the target intersection lens by outlining or tinting it in `C.coral` (`0.24` opacity + bold label). Place set titles outside the circles and concise intersection claims centered inside each region with zero text crossing circle arcs.

## Quadrant

**Best for:** positioning `4–12` items across two continuous axes (*Impact × Effort*, *Latency × Cost*) or a `2 × 2` consultant scenario matrix.

- **Layout:** square or `16:10` plot divided into four `rx=16` rounded quadrant tiles separated by `8px` gutters (or crisp crosshair axes). Label all four quadrant corners in tracked uppercase mono (`HIGH IMPACT · LOW EFFORT`) and label both axes horizontally (never rotated vertical text if avoidable). Plot items as `r=6` dots with masked sans labels (or `rx=10` cards in a 2×2 scenario matrix). Tint the target strategic quadrant (usually top-right) in `C.coral` soft fill and highlight focal items in `C.coral`.

## Wardley map

**Best for:** strategic value-chain positioning — **User visibility** on the Y-axis (*Visible* top → *Invisible* bottom) against **Evolution** on the X-axis divided into four vertical bands: `Genesis | Custom-built | Product | Commodity`.

- **Layout:** start from the user need anchor at the top. Plot `4–9` components as `r=6` circles (`#ffffff` fill, `1.6px` `C.ink` stroke, `C.coral` on focal components) with sans labels `12px` above.
- **Exemption from orthogonal lines:** value-chain dependency lines are thin (`1.1px` `C.flow`) **straight lines without arrowheads** connecting upper components to lower dependencies, because exact `(x, y)` coordinates encode evolution data. Show components actively commoditizing with a horizontal right-pointing dashed `C.coral` evolution arrow toward the next band.

## Requirement traceability

**Best for:** auditing how **Source Requirements → Design Elements → Verification Checks/Tests** map by stable ID, and exposing unverified or orphaned gaps.

- **Layout:** three aligned columns (*Requirement* · *Design / Module* · *Verification / Test*), `<= 6` requirement rows. Each card (`rx=12`) carries a mono ID pill (`REQ-04`, `DES-2.1`, `VER-04`) and short title. Connect traced pairs left-to-right with `R=12px` orthogonal links. Any requirement missing a design or test link terminates visibly at a `C.error` Deep Plum dashed pill (`GAP · UNVERIFIED`) rather than being silently omitted.
