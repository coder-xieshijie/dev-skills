# Agile boards, causal analysis, and reaction networks

## Kanban

**Best for:** a work-in-progress census across `3–5` workflow state columns (*Queued · Claimed · In Review · Blocked · Done*) showing **WIP limits** and bottlenecks.

- **Layout:** `3–5` equal-width vertical column frames (`rx=18`, `C.zoneBg`), `<= 12` total cards (`<= 4` per column, `rx=12`, white fill, light border). Top of each column prints state title on the left and a mono WIP pill (`4 / 3 WIP`) on the right.
- **States:** over-limit column header and WIP pill switch to `C.coral` (or `C.warn`); blocked work cards carry a `BLOCKED` `C.error` Deep Plum pill badge and dashed plum border. No connector arrows between columns — column membership is the data.

## Story map

**Best for:** Jeff Patton user story maps — user-activity **backbone** across the top, decomposed vertically into release slices separated by horizontal **Release Cut Lines** (*MVP / Release 1* vs *Release 2*).

- **Layout:** `3–5` activity columns left-to-right (top backbone row in bold `rx=14` cards with `C.azure` or `C.ink` header badges). Below each activity, stack `rx=12` user-task cards ordered by priority top-to-bottom (`<= 12` task cards total). Draw horizontal dashed `C.coral` cut lines across all columns labelled with solid gradient pills (`MVP CUT`, `NEXT`) in the left margin; tint focal MVP cards in `C.coral` soft fill.

## Fishbone

**Best for:** Ishikawa structured root-cause analysis — `3–6` cause categories branching into one observed defect or incident effect on the right.

- **Layout & geometry:** draw one horizontal central spine (`2.2px` `C.ink`) leading left-to-right into the **Effect** card (`rx=16`, `C.coral` or `C.error`) at the right end. Attach `4–6` diagonal category ribs at `~60°` above and below the spine, each capped by an `rx=10` category pill (`Runtime`, `Schema`, `Network`, `Config`). Hang `<= 3` horizontal sub-cause leader lines off each diagonal rib with upright horizontal labels (never tilted text). Highlight the confirmed root-cause rib and sub-cause in `C.coral`.

## SBGN

**Best for:** biological, chemical or formal bipartite reaction pathways inside a compartment (*substrates → process nodes → products*, plus catalysis/inhibition arcs).

- **Layout:** enclose the pathway in a rounded compartment `frame()` (`rx=24`, e.g., *Cytosol*). Strictly **bipartite**: macromolecule/species nodes are `rx=12` rounded rectangles; reaction/process nodes are compact `28 × 28px` `rx=6` squares (never wire species-to-species or process-to-process directly). Route orthogonal `R=10px` arcs left-to-right: open/filled arrows for consumption & production, circle-headed arcs for catalysis/modulation, and T-bars for inhibition. Budget: `<= 7` species, `<= 6` processes, `<= 16` arcs (replaces the general 9-node cap). Highlight the focal pathway reaction in `C.coral`.
