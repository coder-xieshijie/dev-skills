# Data models, platform pipelines, and bit layouts

## ER / data model

**Best for:** conceptual and logical domain entities, key attributes and cardinality relationships (`1:1`, `1:N`, `M:N`).

- **Layout:** `3–8` rounded entity cards (`rx=14`). Divide each card with a subtle horizontal hairline under the bold sans entity title, listing `3–6` key domain attributes below. Connect entities via `R=12px` orthogonal lines with explicit cardinality pills or crow's-foot SVG markers at endpoints. Highlight the core aggregate root in `C.coral`.

## Database schema

**Best for:** physical relational tables — exact SQL column names, SQL data types, `PK / FK / UQ / IDX` constraint pills, and column-to-column foreign keys.

- **Layout:** `2–5` physical table cards (`rx=14`, `<= 8` displayed columns per table; collapse remaining columns into a muted `+N columns` footer row). Each column row aligns three columns: constraint pill (`PK` in `C.coral`, `FK` in `C.azure`), column name in sans/mono, and SQL type (`bigint`, `jsonb`, `timestamptz`) right-aligned in `C.subtitle` mono. Attach foreign-key orthogonal connectors directly to the exact source and target column `y` coordinates.

## UML class

**Best for:** static object-model structure — classes/interfaces, typed properties, method signatures, inheritance, composition and interface realization.

- **Layout:** `3–7` class cards (`rx=14`) divided into three compartments by `1px` `C.rule` hairlines: header (optional `<<interface>>` mono pill + bold class name), attributes (`<= 5`, mono), and methods (`<= 5`, mono). Use hollow-triangle arrowheads for inheritance/realization (dashed line for interface realization), filled diamonds for composition, hollow diamonds for aggregation, and open arrows for association. Accent the focal class or newly introduced interface in `C.coral`.

## Data flow

**Best for:** role-scoped pipelines showing how data payloads move and transform across organizational or service roles.

- **Layout:** left-to-right pipeline stages across role bands, with compact rounded data-payload chips (`rx=8`, mono type + format) placed on or beside handoff connectors. Keep steady-state plumbing in `C.neutral` and highlight the focal transformation or schema boundary in `C.coral` (or assign `C.azure`, `C.coral`, `C.iris`, `C.glacier` across up to 4 role tiers).

## Medallion

**Best for:** multi-tier lakehouse storage (*Sources → Bronze → Silver → Gold → Consumers*) where each tier enforces distinct schema, quality and access rules.

- **Layout:** `3` prominent rounded tier frames (`rx=20`) side-by-side between source and consumer columns. Inside each tier frame, stack `2–4` dataset cards (`rx=14`) and print the tier's contract (e.g., *append-only raw · deduplicated typed · business-ready SLA*) in a bottom mono strip. Color-code tiers cleanly using the coordinated palette: Bronze `C.warn` or `C.neutral`, Silver `C.azure`, Gold `C.coral` (focal business mart), or highlight only the tier under redesign in `C.coral`.

## DP integration

**Best for:** data-platform integration topology — operational/external **sources** on the left, **platform core** (ingestion, storage, processing, catalog/IAM) in the center frame (`rx=20`), and **consumer surfaces** (BI, ML, APIs, reverse-ETL) on the right.

- **Layout:** fan multiple source cards into an ingestion bus strip rather than crossing individual wires through the core. Place shared governance/IAM as a horizontal base strip under the core frame. Budget: up to `12–14` compact cards organized strictly in 3 macro columns.

## DP security matrix

**Best for:** per-role × per-asset access permissions (*who can read, write, query masked, or is denied across tables/zones*) — **cells carry the data, no connector arrows**.

- **Layout:** aligned matrix grid with role rows on the left (`160px` gutter) and data-asset/tier columns across the top. Render each cell as an `rx=8` rounded pill cell with both text and tone: `READ / WRITE` (`C.azure` or `C.glacier` tint), `MASKED / ROW-FILTER` (`C.warn` amber tint), `ADMIN / FOCAL GRANT` (`C.coral`), `DENY` (`C.error` plum tint or muted `—`). Every permission level is legible from its printed mono token alone.

## Packet structure

**Best for:** binary protocol headers, memory frames or register layouts mapped onto an exact **shared bit-offset ruler**.

- **Layout:** place one horizontal mono bit-boundary ruler across the top (`8`, `16`, `32` or `64` bits per row; label `0` to `W-1` or exclusive end boundary `32` clearly, keeping `>= 8px` between tick numbers). Print each row's starting bit/byte offset in the left gutter.
- **Proportional contiguous fields:** inside each row container (`rx=10` outer row clip), field width is strictly `n_bits * px_per_bit` with **zero horizontal gap** between adjacent fields so a 16-bit field is exactly 4× a 4-bit field. Print field name + mono bit range (`8–23 · 16b`). Highlight at most `1–2` focal fields in `C.coral`; shade reserved/padding fields in `C.zoneBg`. Never wrap a single field silently across rows without splitting and naming both halves. Budget: `<= 6` rows, `<= 9` fields.
