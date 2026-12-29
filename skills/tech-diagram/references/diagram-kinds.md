# Diagram kinds: complete 56-type routing guide and budgets

Pick the visual type from **the one question the reader must understand**, not from every component the system happens to have. When behavior, queueing, policy divergence or security enforcement is the real subject, check [`semantic-patterns.md`](semantic-patterns.md) first, then open the matching type specification below.

## 1. System, infrastructure, and spatial topology (10 types)

Detailed specifications: [`types/system-topology.md`](types/system-topology.md).

| The reader must understand… | Visual type | Reference |
|---|---|---|
| Components, allowed calls, and trust or network boundaries in one snapshot | **Architecture** (with zones & containment) | [system-topology.md#architecture](types/system-topology.md#architecture) |
| Structural topology change: synchronized *Before · Changes ledger · After* | **Architecture delta** | [system-topology.md#architecture-delta](types/system-topology.md#architecture-delta) |
| How a design document's mechanisms act on its protagonist's inner structure | **Design overview** | [system-topology.md#design-overview](types/system-topology.md#design-overview) |
| End-to-end data/AI stack across ingestion, storage, compute and serving on a cluster | **High-level** | [system-topology.md#high-level](types/system-topology.md#high-level) |
| Legacy landscape grouped by department or modernization phase (*before* picture) | **IT current-state** | [system-topology.md#it-current-state](types/system-topology.md#it-current-state) |
| Where software physically runs: regions, VPCs, hosts, pods, replicas, ports | **Deployment** | [system-topology.md#deployment](types/system-topology.md#deployment) |
| Package/service fan-in and circular dependencies that a tree cannot express | **Dependency graph** | [system-topology.md#dependency-graph](types/system-topology.md#dependency-graph) |
| Pairwise skip-layer imports along one ordered baseline (arc height = jump span) | **Arc diagram** *(dependency variant)* | [system-topology.md#arc-diagram](types/system-topology.md#arc-diagram) |
| Physical or logical parts of one object pulled apart along a 2:1 axonometric axis | **Exploded axonometric** | [system-topology.md#exploded-axonometric](types/system-topology.md#exploded-axonometric) |
| One floor, data center, campus or site seen from above in 2:1 dimetric projection | **Axonometric plan** | [system-topology.md#axonometric-plan](types/system-topology.md#axonometric-plan) |

## 2. Flows, processes, and service blueprints (9 types)

Detailed specifications: [`types/flows-and-processes.md`](types/flows-and-processes.md).

| The reader must understand… | Visual type | Reference |
|---|---|---|
| Decision logic, ordered checks, branches and degraded/error outcomes | **Flowchart** (with Pill Gates) | [flows-and-processes.md#flowchart](types/flows-and-processes.md#flowchart) |
| A short ordered method (3–7 stages), each with a number, badge and explanation | **Steps** | [flows-and-processes.md#steps](types/flows-and-processes.md#steps) |
| Sequential multi-actor process with typed input/output payload handoffs | **Process** | [flows-and-processes.md#process](types/flows-and-processes.md#process) |
| Cross-functional handoffs where each horizontal or vertical lane is an owner | **Swimlane** | [flows-and-processes.md#swimlane](types/flows-and-processes.md#swimlane) |
| Reinforcing cycle / flywheel where the last stage feeds the first around a state hub | **Loop / flywheel** | [flows-and-processes.md#loop](types/flows-and-processes.md#loop) |
| What a user does across experience stages paired with a continuous sentiment curve | **User journey** | [flows-and-processes.md#user-journey](types/flows-and-processes.md#user-journey) |
| Customer actions vs frontstage vs backstage across a **line of visibility** | **Service blueprint** | [flows-and-processes.md#service-blueprint](types/flows-and-processes.md#service-blueprint) |
| Commands → domain events → read-model projections across ordered slices | **Event modeling** | [flows-and-processes.md#event-modeling](types/flows-and-processes.md#event-modeling) |
| People and paperwork/forms moving, waiting, being inspected and filed across offices | **Procedure chart** | [flows-and-processes.md#procedure-chart](types/flows-and-processes.md#procedure-chart) |

## 3. Sequences, state machines, and time networks (6 types)

Detailed specifications: [`types/sequence-state-time.md`](types/sequence-state-time.md).

| The reader must understand… | Visual type | Reference |
|---|---|---|
| Who sends what message to whom, in exact order, including replies and `alt/opt` guards | **Sequence** | [sequence-state-time.md#sequence](types/sequence-state-time.md#sequence) |
| Finite states, events/guards/actions that move between them, and terminal outcomes | **State machine / lifecycle** | [sequence-state-time.md#state-machine](types/sequence-state-time.md#state-machine) |
| Discrete milestones or incident events positioned along one chronological axis | **Timeline** | [sequence-state-time.md#timeline](types/sequence-state-time.md#timeline) |
| Tasks with start/end durations grouped into calendar phases | **Gantt** | [sequence-state-time.md#gantt](types/sequence-state-time.md#gantt) |
| Precedence DAG with computed Early/Late times, critical path and total float | **Schedule network** (CPM) | [sequence-state-time.md#schedule-network](types/sequence-state-time.md#schedule-network) |
| Branching, commits, merges, rebases, cherry-picks and release tags across lanes | **Git graph** | [sequence-state-time.md#git-graph](types/sequence-state-time.md#git-graph) |

## 4. Data models, platform pipelines, and bit layouts (8 types)

Detailed specifications: [`types/data-and-schemas.md`](types/data-and-schemas.md).

| The reader must understand… | Visual type | Reference |
|---|---|---|
| Conceptual/logical domain entities, key attributes and cardinality relationships | **ER / data model** | [data-and-schemas.md#er--data-model](types/data-and-schemas.md#er--data-model) |
| Physical SQL tables with column types, `PK/FK/IDX` badges and column-level FKs | **Database schema** | [data-and-schemas.md#database-schema](types/data-and-schemas.md#database-schema) |
| Object classes with attributes, operations, inheritance, composition and interfaces | **UML class** | [data-and-schemas.md#uml-class](types/data-and-schemas.md#uml-class) |
| Role-scoped data pipeline showing who initiates, transforms and consumes payloads | **Data flow** | [data-and-schemas.md#data-flow](types/data-and-schemas.md#data-flow) |
| Multi-tier lakehouse storage (*Bronze → Silver → Gold*) with quality & access rules | **Medallion** | [data-and-schemas.md#medallion](types/data-and-schemas.md#medallion) |
| Data-platform topology: source systems → ingestion/core tiers → consumer surfaces | **DP integration** | [data-and-schemas.md#dp-integration](types/data-and-schemas.md#dp-integration) |
| Role × data-asset access permission grid (read / write / masked / denied cells) | **DP security matrix** | [data-and-schemas.md#dp-security-matrix](types/data-and-schemas.md#dp-security-matrix) |
| Fixed-width binary protocol or memory header laid out on an exact bit-offset ruler | **Packet structure** | [data-and-schemas.md#packet-structure](types/data-and-schemas.md#packet-structure) |

## 5. Hierarchies, strategy maps, and matrices (9 types)

Detailed specifications: [`types/hierarchy-and-matrices.md`](types/hierarchy-and-matrices.md).

| The reader must understand… | Visual type | Reference |
|---|---|---|
| Parent → child composition or taxonomic breakdown (including block decomposition) | **Tree** | [hierarchy-and-matrices.md#tree](types/hierarchy-and-matrices.md#tree) |
| Human or agent reporting lines, ownership, routing and escalation paths | **Org chart** | [hierarchy-and-matrices.md#org-chart](types/hierarchy-and-matrices.md#org-chart) |
| Scope containment, blast radius or namespace nesting shown as boxes inside boxes | **Nested** | [hierarchy-and-matrices.md#nested](types/hierarchy-and-matrices.md#nested) |
| Ordered horizontal abstraction levels (protocol stack, kernel/runtime/SDK bands) | **Layer stack** | [hierarchy-and-matrices.md#layer-stack](types/hierarchy-and-matrices.md#layer-stack) |
| Ranked foundation-to-peak hierarchy or monotonic stage-by-stage conversion drop-off | **Pyramid / funnel** | [hierarchy-and-matrices.md#pyramid--funnel](types/hierarchy-and-matrices.md#pyramid--funnel) |
| Shared vs exclusive regions across 2 or 3 overlapping concept sets | **Venn** | [hierarchy-and-matrices.md#venn](types/hierarchy-and-matrices.md#venn) |
| Items positioned on two continuous criteria (Impact × Effort, 2×2 scenario matrix) | **Quadrant** | [hierarchy-and-matrices.md#quadrant](types/hierarchy-and-matrices.md#quadrant) |
| Value-chain visibility (Y) vs evolution stage *Genesis → Commodity* (X) | **Wardley map** | [hierarchy-and-matrices.md#wardley-map](types/hierarchy-and-matrices.md#wardley-map) |
| Source requirements → design elements → verification checks linked with explicit gaps | **Requirement traceability** | [hierarchy-and-matrices.md#requirement-traceability](types/hierarchy-and-matrices.md#requirement-traceability) |

## 6. Agile boards, causal analysis, and reaction networks (4 types)

Detailed specifications: [`types/planning-and-cause.md`](types/planning-and-cause.md).

| The reader must understand… | Visual type | Reference |
|---|---|---|
| Work-in-progress census by state column, WIP caps and blocked items | **Kanban** | [planning-and-cause.md#kanban](types/planning-and-cause.md#kanban) |
| User activity backbone sliced horizontally by release cut lines (MVP vs later) | **Story map** | [planning-and-cause.md#story-map](types/planning-and-cause.md#story-map) |
| Structured root-cause categories branching into one observed defect or effect | **Fishbone** (Ishikawa) | [planning-and-cause.md#fishbone](types/planning-and-cause.md#fishbone) |
| Bipartite species-and-process reaction network inside a compartment | **SBGN** | [planning-and-cause.md#sbgn](types/planning-and-cause.md#sbgn) |

## 7. Quantitative, proportional, and statistical charts (10 families / 18 variants)

Detailed specifications: [`types/quantitative-charts.md`](types/quantitative-charts.md).

| The reader must understand… | Visual type & variants | Reference |
|---|---|---|
| Discrete quantities compared across categories (single, grouped, or stacked) | **Bar chart** | [quantitative-charts.md#bar-chart](types/quantitative-charts.md#bar-chart) |
| Distance between two paired states (before/after, target/actual) per category | **Dumbbell** *(bar variant)* | [quantitative-charts.md#dumbbell](types/quantitative-charts.md#dumbbell) |
| How segments consume a fixed quota or context window against soft/hard marks | **Budget / scale bar** | [quantitative-charts.md#budget--scale-bar](types/quantitative-charts.md#budget--scale-bar) |
| How a starting total reconciles to an ending total via signed `+/−` steps | **Waterfall** | [quantitative-charts.md#waterfall](types/quantitative-charts.md#waterfall) |
| Continuous trends over ordered time or index points (1–5 series) | **Line chart** | [quantitative-charts.md#line-chart](types/quantitative-charts.md#line-chart) |
| Direction, steepness and rank crossings between **exactly two** snapshots | **Slopegraph** *(line variant)* | [quantitative-charts.md#slopegraph](types/quantitative-charts.md#slopegraph) |
| Stacked overlapping probability/latency distributions across cohorts | **Ridgeline** *(line variant)* | [quantitative-charts.md#ridgeline](types/quantitative-charts.md#ridgeline) |
| Organic composition breathing over many time periods | **Streamgraph** *(line variant)* | [quantitative-charts.md#streamgraph](types/quantitative-charts.md#streamgraph) |
| Ordinal rank movement across 3–6 ordered snapshots | **Bump chart** *(line variant)* | [quantitative-charts.md#bump-chart](types/quantitative-charts.md#bump-chart) |
| Correlation, clusters and outliers across two continuous variables | **Scatter plot** | [quantitative-charts.md#scatter-plot](types/quantitative-charts.md#scatter-plot) |
| Joint reading of X, Y and a third magnitude encoded strictly by circle area | **Bubble** *(scatter variant)* | [quantitative-charts.md#bubble](types/quantitative-charts.md#bubble) |
| Non-overlapping packed distribution of individual items along one axis | **Beeswarm** *(scatter variant)* | [quantitative-charts.md#beeswarm](types/quantitative-charts.md#beeswarm) |
| Five-number summary (median, IQR, whiskers, outliers) across groups | **Box plot** *(scatter variant)* | [quantitative-charts.md#box-plot](types/quantitative-charts.md#box-plot) |
| Quantity splitting and merging across 2–3 stages (band width = flow magnitude) | **Sankey** | [quantitative-charts.md#sankey](types/quantitative-charts.md#sankey) |
| Part-of-whole area breakdown using squarified aspect-ratio-balanced rectangles | **Treemap** | [quantitative-charts.md#treemap](types/quantitative-charts.md#treemap) |
| Two-dimensional market/cohort mosaic where both column width and segment height encode share | **Marimekko** *(treemap variant)* | [quantitative-charts.md#marimekko](types/quantitative-charts.md#marimekko) |
| Cross-tabulated row × column matrix where cell tint intensity encodes value | **Heatmap** | [quantitative-charts.md#heatmap](types/quantitative-charts.md#heatmap) |
| Exact discrete count out of 100 on a `10 × 10` waffle grid | **Unit grid** | [quantitative-charts.md#unit-grid](types/quantitative-charts.md#unit-grid) |
| 3–5 entities compared across 3–5 normalized criteria on a regular polygon | **Radar / spider** | [quantitative-charts.md#radar--spider](types/quantitative-charts.md#radar--spider) |
| One quantitative series across 4–8 cyclic/clock categories (radial lollipop rays) | **Polar chart** | [quantitative-charts.md#polar-chart](types/quantitative-charts.md#polar-chart) |

## Universal complexity budgets

When a figure exceeds its budget, split it into an **overview** plus **detail diagrams** (see [`figure-plan.md`](figure-plan.md)) rather than shrinking text or cramming extra nodes:

- **Default ceiling (node-and-connector figures):** `<= 12` primary nodes (target `6–9` for editorial clarity; up to `15` only in multi-zone system overviews placed on `grid()`), `<= 14` connectors, `<= 2` focal elements in single-accent mode (or `<= 4` coordinated accents in multi-role/multi-series mode).
- **Per-type ceilings:** Architecture delta `8` components / `10` relationships / `8` ledger rows; Sequence `5` lifelines / `1–2` fragments; Swimlane `5` lanes; Steps `7` stages; Git graph `5` lanes / `16` commits; ER `8` entities; DB schema `5` tables / `8` shown columns; UML class `7` classes; Sankey `3` stage columns / `8` bars / `12` ribbons; Bar / Waterfall / Treemap / Polar `8` items; Radar `5` axes / `5` series; Line `5` series (Slopegraph `10`); Scatter `30` points (Bubble `15`, Box plot `8` groups); Kanban `5` columns / `12` cards; Fishbone `6` ribs × `3` sub-causes; Wardley `9` components / `12` links; Schedule network `8` tasks / `5` ranks; Packet structure `6` rows / `9` fields; SBGN `7` species / `6` processes / `16` arcs; Procedure chart `12` steps / `4` office columns + `1` personnel column.

## Multi-diagram sets: overview and details

For two or more diagrams of one system, plan the set first with [`figure-plan.md`](figure-plan.md) and write [`../assets/diagram-binding.md`](../assets/diagram-binding.md) before drawing the first figure. Keep component names, shapes and assigned accents identical across overview and detail figures.

## When Mermaid is explicitly requested

Only when the user or repository explicitly asks for diffable Markdown Mermaid text, style it with rounded warm-porcelain Sunset Coral theme variables (or `look: handDrawn` when matching a hand-drawn set):

````markdown
```mermaid
---
config:
  theme: base
  themeVariables:
    background: "#faf8f7"
    primaryColor: "#fff2f3"
    primaryBorderColor: "#ee4d5f"
    primaryTextColor: "#1f1a1c"
    lineColor: "#685b5e"
    secondaryColor: "#ffffff"
    tertiaryColor: "#f3ecea"
---
flowchart LR
  A([Client]) --> B[Order service] --> C[(Orders DB)]
```
````
