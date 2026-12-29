# Sequences, state machines, and time networks

## Sequence

**Best for:** time-ordered request/response exchanges, protocol handshakes, concurrency locks and `alt / opt` branches across actors.

- **Layout:** declare `kind('sequence')`. Place `2–5` `lifeline()` headers (`rx=14`) left-to-right in order of first appearance, `~320–420px` apart, initiator on the left. Add `activation(x, y1, y2, C.coral)` (`rx=5` vertical pill) on the focal actor's lifeline while it holds control.
- **Messages & fragments:** space `msg()` calls `~56–64px` apart (`84px` after a self-call); number ordered steps `① ② ③`. Solid lines for synchronous calls (`{ focal: true }` in `C.coral` for the headline exchange), dashed for replies (`{ reply: true }`), and `C.error` plum dashed for failures (`{ error: true }`). Wrap conditional blocks in `fragment(x1, x2, y1, y2, 'alt', guard, { else })` (`rx=16` rounded dashed container with a gradient pill operator badge). Budget: `<= 5` lifelines, `<= 2` fragments (nesting depth `<= 1`).

## State machine

**Best for:** finite states, transition `event [guard] / action` contracts, timeouts and terminal outcomes.

- **Layout:** declare `kind('lifecycle')`. Place the initial state on the left (marked by a small filled entry dot leading into an `rx=14` state card), active intermediate states across the middle, and terminal states as **double-ring Pill Gates** (`decision()` / `pillGate()`: `C.neutral` for normal completion, `C.error` Deep Plum for failed/aborted end states).
- **Transitions:** route self-transitions as compact `R=10px` rounded loops above the card; route backward retry/compensation transitions underneath in `C.warn` or `C.error` dashed strokes. When wall-clock durations matter (lease TTL, idle reclaim), place a `timeline()` axis below the states.

## Timeline

**Best for:** chronological milestones, incident reconstructions, release histories or deprecation windows along one time axis.

- **Layout:** draw a central horizontal `timeline(x1, y, x2, marks)` axis (or vertical spine for `> 6` long descriptions). Alternate rounded event cards (`rx=14`) above and below the axis connected by crisp perpendicular stems and `r=5` anchor dots on the axis. Print timestamps in monospace pills; highlight the pivotal event or current milestone in `C.coral`. Budget: `4–8` events.

## Gantt

**Best for:** scheduled tasks and durations grouped into phases across a shared calendar grid.

- **Layout:** left task-label gutter (`180–220px`), top time-period header strip (weeks/months/quarters in mono), faint vertical grid hairlines (`C.rule`), and horizontal full-pill task bars (`rx = h / 2`, height `20–24px`, row pitch `40px`). Keep baseline tasks in `C.neutral` / `C.store` fill with `1.4px` stroke, color phase groups with `C.azure` / `C.glacier` when multi-phase distinction helps, and highlight the critical or slipping bar in `C.coral` (blocked bars in `C.error`). Budget: `<= 12` tasks.

## Schedule network

**Best for:** Critical Path Method (CPM) precedence DAGs answering **which dependency chain sets completion time and where total float (slack) exists**.

- **Math & verification:** from `t = 0`, compute forward pass `ES = max(pred EF)`, `EF = ES + dur`, backward pass `LF = min(succ LS)`, `LS = LF - dur`, and total float `TF = LS - ES`. Tasks with `TF = 0` are critical; an edge is critical iff both endpoints have `TF = 0` and `EF(u) = ES(v)`.
- **Layout:** place `2–8` tasks in left-to-right precedence-rank columns (`<= 5` ranks). Each task is an `rx=14` card displaying task name, duration, and a compact mono footer `ES..EF | LS..LF | TF`. Highlight **all** zero-float critical cards and critical edges in `C.coral`; keep positive-float tasks in `C.neutral`.

## Git graph

**Best for:** branching models, release/hotfix flows, backports, and contrasting merge vs rebase topologies.

- **Layout:** `2–5` horizontal branch lanes (top-to-bottom: e.g., `release`, `main`, `feat/*`, `hotfix/*`) labelled with left-gutter mono pills. Commits sit left-to-right in chronological columns (`<= 16` commits) as `r=6` circles on their lane line.
- **Branch & merge curves:** branch-off and merge arcs leave and enter lanes via smooth `R=14px` rounded elbows or S-curves; dashed arcs mark cherry-picks or rebased copies. Assign `C.neutral` / `C.flow` to trunk history, `C.coral` to the focal branch/hotfix story, and `C.azure` / `C.iris` when comparing 2–3 concurrent branches.
