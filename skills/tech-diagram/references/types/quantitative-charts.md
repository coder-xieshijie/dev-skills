# Quantitative, proportional, and statistical charts

Quantitative charts use crisp SVG geometry (`svgEl()`, `sankeyRibbon()`, `scaleBar()`) inside the `sketch` or `minimax` canvas. **Honest-data rule:** areas, lengths and slopes must be computed arithmetically from the numbers printed on the chart — never eyeballed.

## Bar chart

**Best for:** comparing discrete quantities across `4–8` categories (vertical columns by default; horizontal bars when category names are long).

- **Layout:** baseline MUST start at `0`; `4–6` faint gridlines (`C.rule`); bar width `>= 50%` of pitch; round the outer end of each bar (`rx=6`). Print exact mono values outside each bar's tip.
- **Accents & variants:** single-series highlights `1` focal bar in `C.coral` and keeps peers in `C.neutral` / `#ebe3e1` fill with `#b9aba8` stroke. **Grouped bars** (`<= 2` series) pair `C.coral` and `C.azure`; **Stacked bars** (`<= 4` segments) step through `SERIES` (`coral`, `azure`, `iris`, `glacier`) and print the stack total at the top.

## Dumbbell

**Best for:** comparing **distance between exactly two states** (*Before vs After*, *Baseline vs New*) across `4–8` ranked rows.

- **Layout:** horizontal rows only, left label gutter `180–200px`. For each row, draw the connecting `1.6px` `C.flow` segment **first**, then cap the baseline end with a hollow `r=6` circle (`C.bg` fill, `1.8px` `C.flow` stroke) and the target/after end with a solid `r=6.5` `C.coral` circle. Sort rows by delta or final value and print the signed delta pill (`+14.8%`) on the right.

## Budget / scale bar

**Best for:** showing how parts consume a fixed capacity (a `1M` context window, latency budget, memory quota) against soft and hard limits.

- **Layout:** call `scaleBar(x, y, w, h, segments, { max, unit, rest, marks })` (outer track `rx=14`, inner concentric segments `rx=9`). Stack multiple aligned `scaleBar()` tracks sharing `x`, `w` and `max` to compare *before vs after compaction*. Color the focal segment in `C.coral`, supporting segments in `C.neutral` / `C.azure` / `C.iris`, soft watermark in `C.warn` Amber, and hard ceiling in `C.error` Deep Plum.

## Waterfall

**Best for:** bridging a starting total to an ending total through signed `+ / −` contributions (`3–8` total columns including start, optional subtotal, and end).

- **Layout:** vertical columns only. **Totals anchor** to the zero baseline (`C.store` or `C.ink` neutral tint); **floating bridges** span strictly from previous running total to new running total, joined horizontally by thin dashed carry hairlines. Color positive/focal drivers in `C.coral` (or `C.azure` increases vs `C.coral` / `C.error` reductions — state which in `legend()`) and print signed mono deltas (`+240`, `-85`) above/below every bridge.

## Line chart

**Best for:** continuous trends across `4–12` ordered time or index points (`1–5` series).

- **Layout:** honest straight `<polyline>` segments with `stroke-linejoin="round"` and `stroke-linecap="round"` (do not invent spline overshoot on sampled points). Assign `C.coral` (`2.2px` stroke + `r=4` vertex dots + optional `0.08` area tint) to the focal series; assign `C.azure`, `C.iris`, `C.glacier` (`1.5px` stroke, **no vertex dots** so lines stay uncluttered) to comparison series, with a bottom `legend()`.

## Slopegraph

**Best for:** direction, steepness and **rank crossings** across `4–10` items between **exactly two** snapshots (*Before · After*).

- **Layout:** two vertical axis rules separated by a narrow horizontal run (keep run width `<= plot height`, e.g. `340px` wide × `380px` tall, so slopes separate visually), flanked by wide left and right label+value gutters. Omit horizontal gridlines — every endpoint prints `Name  Value` on the left and `Value  Name` on the right. Highlight the steepest mover or crossover story in `C.coral` (`2.2px`); keep stable peers in `C.flow` (`1.2px`).

## Ridgeline

**Best for:** comparing distribution shapes (latency, score density) across `4–8` stacked cohorts on a shared horizontal scale.

- **Layout:** stack horizontal baselines top-to-bottom with `25–40%` deliberate vertical overlap. Paint each density curve back-to-front (top row first): an opaque `C.bg` / translucent fill polygon closed to its row baseline plus a `1.5px` top ridge stroke. Highlight the anomalous or target cohort ridge in `C.coral` fill (`0.24`) and `2px` stroke.

## Streamgraph

**Best for:** showing `3–5` categories breathing as an organic centered composition across `8–20` time periods.

- **Layout:** stack smooth thickness bands around a symmetric wiggle/centerline (or zero baseline for stacked area), assigning `SERIES` (`C.coral`, `C.azure`, `C.iris`, `C.glacier`) at `0.75` fill opacity separated by `1px` `C.bg` hairlines. Label wide bands directly inside their widest belly; otherwise add a bottom `legend()`.

## Bump chart

**Best for:** ordinal **rank movement** (`#1 .. #N`) of `4–8` entities across `3–6` ordered snapshots (vertical position = rank `1` at top, ignoring raw magnitude gaps).

- **Layout:** grid of snapshot columns × rank rows; connect each entity's rank seats with smooth horizontal-tangent S-curves (`C midX,y0 midX,y1 x1,y1`) and `r=6` seat dots. Print entity names at both the first and last snapshot columns. Highlight the featured climber/dropper in `C.coral` (`2.4px`, solid dots) and secondary tracked rivals in `C.azure` / `C.iris`.

## Scatter plot

**Best for:** correlation, clusters and outliers across `5–30` items on two continuous variables.

- **Layout:** X and Y axes with `4–6` faint gridlines each. Non-focal points: `r=5.5` circles (`C.bg` underlay + `C.flow` at `0.22` fill and `1.3px` stroke). Focal points (`1–3`): `r=6.5` in `C.coral`. Label only the focal points and `1–2` notable outliers on masked pills — never all 30 points. Add a dashed trend line or median quadrant crosshairs only when genuinely supported by the data.

## Bubble

**Best for:** joint reading of `X`, `Y` and a third magnitude across `5–15` items where **circle area** encodes the third variable.

- **Area rule:** compute radius strictly as `r = K * Math.sqrt(value)` (never proportional to diameter!). Paint **largest bubbles first** with an opaque `C.bg` circle underlay beneath each translucent tint so gridlines do not bleed through and bury smaller bubbles. Highlight the risk/focal combination bubble in `C.coral`; state the area scale in the caption.

## Beeswarm

**Best for:** showing every individual item (`12–40` dots) packed without overlap along **one** continuous value axis.

- **Layout:** compute exact `x` (or `y`) from data value and pack colliding `r=5` circles symmetrically outward from the center spine so zero circles overlap. Mark the median with a short perpendicular rule and highlight focal outlier dots in `C.coral`.

## Box plot

**Best for:** comparing five-number distributional summaries (*min whisker, Q1, median, Q3, max whisker* + individual outliers) across `3–8` groups.

- **Layout:** draw the IQR box (`Q1..Q3`, `rx=6`) with a bold `2.2px` median line inside, `1.4px` whisker stems to non-outlier extremes with short T-caps, and individual outliers beyond `1.5 * IQR` as `r=4` dots. Accent the focal group's box and median in `C.coral`.

## Sankey

**Best for:** conserved quantities splitting and merging across `2–3` stage columns where **ribbon thickness = flow amount**.

- **Layout:** pick **one global scale `k` (px per unit)** across all columns so total bar height in column 1 equals total bar height in columns 2 and 3 (conservation invariant). Draw vertical port bars (`width = 14`, `rx = 4`) and connect them with `sankeyRibbon(x0, y0, h0, x1, y1, h1, color, opacity)` (which places both cubic control points at `midX` so bands meet bars horizontally, never at a slant, and uses **no arrowheads**).
- **Accents:** keep background flows in `C.flow` (`0.18` opacity), highlight the headline flow or bottleneck split in `C.coral` (`0.32` opacity), or when comparing `2–4` distinct stream fates (e.g. *Cache Hit · Model Call · Shed/Deny*), assign `C.azure`, `C.coral`, `C.error`. Merge tiny slivers `< 4px` into an explicit `Other` band.

## Treemap

**Best for:** part-of-whole area breakdown (`4–8` cells; fold smaller tail items into `Other`).

- **Layout:** use a **squarified** subdivision (aspect ratios near `1:1`, never thin unreadable stripes) with `4px` gutters and `rx=10` rounded cell corners. Encode non-focal rank via subtle neutral tint steps (`C.ink` at `0.04 .. 0.14` opacity so text stays `>= 4.5:1`) and highlight the `1` focal cell in `C.coral` (`#fff2f3` fill, `2px` `#ee4d5f` stroke). Top-left inset labels (`Name` + mono `Value · %`): never rotate labels vertically; for tiny cells use a numbered badge explained in `legend()`.

## Marimekko

**Best for:** two-dimensional part-of-whole mosaics (`3–5` columns × `2–4` stacked segments) where **column width** encodes each group's share of total and **segment height** encodes mix within that column.

- **Layout:** contiguous columns separated by `3px` gutters along a `0–100%` horizontal width axis and `0–100%` vertical height axis (`rx=6` cells). Print column totals above each column and assign `SERIES` (`C.coral`, `C.azure`, `C.iris`, `C.glacier`) consistently across rows with a bottom `legend()`.

## Heatmap

**Best for:** cross-tabulated `Row × Column` matrices (`<= 8 × 10`) where cell color intensity reveals hot spots or anomalies.

- **Layout:** aligned `rx=6` rounded cells with `3px` gutters; horizontal row labels on the left and horizontal column headers on top. Map values monotonically to a single-hue opacity ramp of `C.coral` (or `C.azure` for cool metrics, `0.06 → 0.36` fill opacity in light mode) and **print the numeric value inside every cell** (or highlight cells exceeding threshold with a `1.8px` `C.coral` border) so tone is never the only carrier of value.

## Unit grid

**Best for:** exact discrete count out of `100` on a `10 × 10` waffle grid (completion rate, SLA pass count, capacity share).

- **Layout:** `10 × 10` grid of `20 × 20px` rounded squares (`rx=5`, `4px` gutter → `236 × 236px` block), filled in reading order (left-to-right, top-to-bottom). Use `C.ink` at `0.72` (or `C.azure` soft fill) for completed units, `C.zoneBg` with `1px` `C.border` for remaining empty units, and highlight focal/newly-unlocked units in `C.coral`. Pair the grid with a large serif headline numeral (`64 / 100`) and explanation beside it.

## Radar / spider

**Best for:** comparing `2–5` entities across `3–5` normalized criteria (`0..Max`) on a regular polygon.

- **Math & layout:** for axis `i` of `N`, angle `theta = -Math.PI / 2 + (2 * Math.PI * i) / N`; vertex `(cx + r * Math.cos(theta), cy + r * Math.sin(theta))`. Draw `5` concentric polygon rings (`0.2 .. 1.0 * R`, `C.rule`) and spokes without arrowheads; print scale ticks **only on the top vertical spoke**.
- **Series:** draw non-focal polygons first (`C.azure`, `C.iris`, `C.glacier`, `1.5px` stroke, `0.14` fill, **no vertex dots**), and paint the focal `C.coral` polygon on top (`2.2px` stroke, `0.20` fill, `r=4` filled vertex dots) with a bottom `legend()`.

## Polar chart

**Best for:** one quantitative series across `4–8` **cyclic** categories (clock windows, seasons, compass bearings) whose clockwise order carries meaning.

- **Layout (radial lollipop rays):** radial scale MUST start at `0` at center `(cx, cy)` with concentric reference circles (`25%, 50%, 75%, 100%`). For each cyclic category `i`, draw a radial ray of exact proportional length `R * (v / max)` ending in a constant-radius `r=5.5` dot (do **not** fill pie sectors behind rays, or sector area will distort the linear radius reading). Keep context rays in `C.flow` / `C.azure` and highlight the peak/focal window ray in `C.coral` (`2.4px` ray, `r=6.5` dot).
