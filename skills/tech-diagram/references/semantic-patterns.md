# Semantic patterns

Semantic patterns describe **what a system or mechanism does**; the 56 visual types in [`diagram-kinds.md`](diagram-kinds.md) describe **how the canvas is arranged**. When behavior, contention, policy divergence, or risk carries the meaning, pick one primary semantic pattern first, then lay it out with its nearest visual type.

Use one primary pattern per figure. Every label, count and outcome must be legible in the static PNG export without requiring hover or click disclosure.

## Pattern routing table

| The reader must understand… | Semantic pattern | Nearest visual type |
|---|---|---|
| Many arrivals competing for finite service capacity | **1. Fan-in queue / bottleneck** | [Data flow](types/data-and-schemas.md#data-flow) or [Process](types/flows-and-processes.md#process) |
| Repeated questions, inputs, controls and outputs across stages | **2. Stage framework with semantic slots** | [Process](types/flows-and-processes.md#process) |
| Loose dialogue or notes becoming a durable structured artifact | **3. Unstructured input → structured artifact** | [Data flow](types/data-and-schemas.md#data-flow) |
| Why two policy evaluations differ and where they first diverge | **4. Paired policy-evaluation traces** | [Flowchart](types/flows-and-processes.md#flowchart) |
| Which paths cross a trust boundary on the sanctioned route vs blocked routes | **5. Secure paved road** | [Architecture](types/system-topology.md#architecture) |
| Which controls apply at each enforcement layer | **6. Governance / control catalog** | [Layer stack](types/hierarchy-and-matrices.md#layer-stack) |
| How downstream defenses compensate for upstream gaps and what residual risk remains | **7. Compensating security layers** | [Layer stack](types/hierarchy-and-matrices.md#layer-stack) |
| Hierarchical, ID-addressable decomposition with per-block I/O and code citations | **8. Traceable block decomposition** | [Tree](types/hierarchy-and-matrices.md#tree) |
| One subject progressing through phases, waits, retries, cancellation and terminal states | **9. Lifecycle phase map** | [State machine](types/sequence-state-time.md#state-machine) |

## Pattern contracts and budgets

1. **Fan-in queue / bottleneck** — Show distinct producers (`<= 5`, aggregate extras as a cohort), fanned ingress, an explicit queue container (`rx=14`) with `<= 5` visible inner `rx=8` slots and numeric capacity/rate (`120 req/s`, `3 slots`), one `C.coral` constrained service point, an admitted path, and a `C.error` / `C.warn` deferred or shed path.
2. **Stage framework with semantic slots** — `3–6` ordered stage columns sharing identical horizontal semantic rows (e.g., *Question · Input · Control · Output*), `<= 20` populated `rx=8` cells, explicit `—` for unused slots, and one primary output per stage.
3. **Unstructured input → structured artifact** — Representative source utterances (`<= 4`), named normalization step (`C.coral`), durable artifact card (`<= 6` typed fields), `<= 3` dashed provenance links from utterance to field, and explicit `unknown / unset` markers rather than invented values.
4. **Paired policy-evaluation traces** — Exactly `2` parallel traces evaluated against the same `3–6` ordered rules. Mark each cell `PASS`, `FAIL` (`C.error`), `SKIPPED` (intentionally bypassed), or `NOT REACHED` (stopped earlier), and highlight the **first divergence** in `C.coral`.
5. **Secure paved road** — Enclose protected targets in a `frame()` (`rx=20`). Route the sanctioned ingress/deploy path through the policy gate in `C.coral`; terminate direct bypass attempts at a `C.error` double-ring Pill Gate (`DEFAULT DENY`) with dashed plum arrows.
6. **Governance / control catalog** — `3–6` horizontal enforcement layers (`Layer stack`), each listing concrete control pills (`rx=8`) enforced at that surface plus the failure mode it prevents.
7. **Compensating security layers** — Stacked defense bands where an exposure left open by layer $k$ is explicitly linked to the compensating check in layer $k+1$, ending with a labeled residual-risk strip.
8. **Traceable block decomposition** — Up to `3` levels of `Tree` where every block carries a stable mono ID (`BLK-2.1`), one-line I/O signature, and `file:line` citation; at most `1–2` focal blocks in `C.coral`.
9. **Lifecycle phase map** — Phase bands left-to-right hosting rounded state cards (`rx=14`), explicit wait/timer badges, retry loops (`C.warn`), cancellation exits, and double-ring Pill Gate terminal states (`C.neutral` for normal completion, `C.error` for failed termination).
