# System, infrastructure, and spatial topology

All figures follow the shared tokens and concentric rounded geometry in [`../palette.md`](../palette.md) and [`../shapes.md`](../shapes.md).

## Architecture

**Best for:** system snapshots showing components, allowed calls, and trust or network boundaries.

- **Layout:** declare `kind('architecture')`. Place columns left-to-right along request travel: *callers → ingress → control plane → execution → egress → outside*. Leave `>= 100px` corridors between adjacent `frame()` boundaries (`rx=20`) so cross-zone connectors and their pill-masked mono labels fit cleanly.
- **Hierarchy & accents:** keep context components in `C.neutral` / `C.store` / `C.external`. Highlight the protagonist or focal boundary in `C.coral` (`rx=16`, `2px` border, optional `badge: 'FOCAL'`). In dense multi-domain architectures, bind up to 4 domains using `C.coral` (control), `C.azure` (ingress/bus), `C.iris` (model/logic) and `C.glacier` (sandbox/platform).
- **Denied paths:** terminate forbidden routes at a `C.error` double-ring Pill Gate (`decision()`, labelled `DEFAULT DENY`) via dashed plum connectors (`RED`). Pair circled rule numbers `① ② ③` on zone headers or connectors with `notes()` below the canvas.

## Architecture delta

**Best for:** structural migration or PR topology change across two synchronized snapshots (*Before · Changes · After*). Not for attribute-only changes (use a table).

- **Layout:** declare `kind('architecture-delta')`. Three horizontal panels sharing one vertical top origin: **Before** topology on the left, **Changes** ledger card (`rx=14`, `C.zoneBg`) in the center gutter, and **After** topology on the right. Both topology panels use identical width, height and internal `4px` grid coordinates so unchanged nodes sit at the exact same local `(x, y)`, preserving the reader's mental map.
- **Redundant change encoding:**
  - `UNCHANGED` — `C.neutral` solid light border, no ledger row.
  - `ADDED` — `C.coral` card (`rx=14`) with `+ ADDED` gradient pill badge in After; absent in Before.
  - `REMOVED` — `C.error` or `C.optional` dashed card with `- REMOVED` pill badge in Before; absent in After.
  - `CHANGED` — `C.coral` border with `Δ CHANGED` pill badge in After and an explicit `old → new` ledger line.
  - `MOVED` / `REWIRED` — `C.azure` or `C.coral` dashed route/marker plus an explicit relocation or endpoint-change row in the center ledger.
- **Budget:** `<= 8` unique components, `<= 10` unique relationships, `<= 8` ledger rows.

## Design overview

**Best for:** answering a design document's one-sentence conclusion on a single canvas.

- **Layout:** declare `kind('overview')`; state the document's conclusion in the header subtitle. Expand **only the protagonist** (`C.coral`, `rx=16`) to show its internal `subbox()` layers/stages (`rx=8`) so external arrows land on the exact inner layer they read or mutate; keep every other subsystem as one `rx=14` card.
- **Loops:** group mechanisms into pillars labelled `A1, A2`, `B1, B2` in execution order. When multiple pillars compete visually, assign `C.coral`, `C.azure` and `C.iris` per loop and summarize each loop in `notes()` with pointers to detail figures.

## High-level

**Best for:** end-to-end platform or data/AI stack overviews (*ingestion → storage → compute → serving → consumers*) running on a shared cluster.

- **Layout:** left-to-right stage columns enclosed in an outer platform `frame()` (`rx=20`), with cross-cutting foundation bars (observability, governance, IAM) spanning horizontally along the bottom as `rx=12` `channel()` strips. Connect cross-cutting strips to stage frames rather than wiring repetitive arrows to every inner card.
- **Accents:** highlight the focal stage in `C.coral`; if stage tiers must be distinguished, step across `C.azure` (ingestion), `C.glacier` (storage/lake), `C.iris` (compute/models) and `C.coral` (serving).

## IT current-state

**Best for:** documenting a legacy landscape grouped by department, region, or decommission phase (*the before picture* of a modernization).

- **Layout:** vertical or horizontal domain frames (`rx=20`) holding existing systems (`C.neutral` / `C.external`). Flag pain points, duplicated stores, brittle point-to-point integrations or sunset targets with `C.coral` or `C.error` dashed borders and numbered callout pills tied to `notes()`.

## Deployment

**Best for:** physical/runtime placement — clouds, regions, VPCs, availability zones, hosts/nodes, pods/containers, replica counts and ports.

- **Layout:** declare `kind('deployment')`. Nest at most 3 levels of `frame()` (`rx=20` outer region → `rx=16` VPC/host → `rx=14` service or `stack()` for `×N` replicas). Put runtime qualifiers (`:8443 · 3 replicas · microVM`) in monospace sublabels. Budget: `<= 3` zones, `<= 6` hosts/services, `<= 8` network paths.

## Dependency graph

**Best for:** package, module or service dependencies where **fan-in concentration** and **circular dependencies** matter (if every node has one parent and no cycles, use [Tree](hierarchy-and-matrices.md#tree)).

- **Layout:** rank layers top-to-bottom so normal dependencies point downward via `R=12px` orthogonal connectors. Add a small mono fan-in pill (`in: 5`) on high-fan-in nodes.
- **Cycle rule:** at most **1** highlighted back-edge routed cleanly around the outside of the stack in `C.coral` (or `C.error`) dashed `6 4` with a masked `CYCLE` pill label. Budget: `<= 9` nodes, `<= 14` edges, `<= 4` rank rows.

## Arc diagram

**Best for:** pairwise imports along a single ordered baseline when **skip-layer jumps** are the story (arc height = how many architectural layers an import skips).

- **Layout:** place `4–9` nodes as `r=6` circles evenly spaced along one horizontal baseline near the bottom (`y = H - 90`), with sans labels centered below. Draw every dependency as an upward SVG semicircular arc (`M x1,y A r,r 0 0 1 x2,y`, `r = |x2 - x1| / 2`, `fill="none"`). Keep compliant adjacent arcs in `C.flow` at `0.35` opacity and highlight the violating skip-layer arc in `C.coral` (`2.2px` stroke).

## Exploded axonometric

**Best for:** pulling the physical or logical parts of one object/stack apart along a vertical `z` axis in parallel `2:1` dimetric projection. No connector arrows — axial order is the relationship.

- **Projection math:** project every 3D model point `(x, y, z)` with `sx = ox + x - y` and `sy = oy + (x + y) / 2 - z` (snap model units to multiples of `4`). Rounded slab corners of radius `r` project to quarter-ellipses with `rx = r * Math.SQRT2` and `ry = r / Math.SQRT2`.
- **Shading & labels:** no gradients or shadows on faces — differentiate top, left and right faces with subtle tint steps (`#ffffff` top, `#f3ecea` left, `#e8dfdc` right on neutral slabs; `#fff2f3` / `#ffd9de` / `#f7b8c0` on the single `C.coral` focal slab) and `1.3px` strokes. Run horizontal mono leader lines from slab edges to aligned right/left margin labels. Budget: `<= 5` parts.

## Axonometric plan

**Best for:** one floor, data-center hall, warehouse or campus seen from above on a single `2:1` dimetric base plate.

- **Layout:** use the same `iso(x, y, z)` projection on one continuous floor slab (`6–8` units thick, rounded outer corners). Cut walls low (`~22` units) so interiors stay visible; leave gaps for doors/corridors. Shade neutral rooms/racks in warm porcelain tints and highlight the `1` focal zone or rack row in `C.coral` (or color-code up to 4 functional zones with `C.coral`, `C.azure`, `C.iris`, `C.glacier`). Place horizontal callout pills above or beside the plate with thin vertical drop pins. Budget: `<= 8` labelled zones/rooms.
