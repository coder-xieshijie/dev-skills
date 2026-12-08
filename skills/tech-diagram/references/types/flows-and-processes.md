# Flows, processes, and service blueprints

All figures use concentric rounded cards, **double-ring Pill Gates** (`decision()`) in place of sharp diamonds, and `R = 12px` rounded orthogonal connectors.

## Flowchart

**Best for:** ordered decision procedures, branching algorithms, request routing and fallback logic.

- **Layout:** declare `kind('flowchart')`. Start with an explicit trigger card on the left (or top). Place checks in the exact order the code evaluates them using `decision(cx, cy, 'Question?')` (double-ring rounded Pill Gate).
- **Branches:** the primary/continuing branch exits right (or down); the alternative exits orthogonally via `branch(gate, target, 'no')`. Highlight the focal decision path in `C.coral`; draw degraded, denied or retry branches in `C.error` dashed plum (`{ degraded: true }`). Budget: `<= 9` nodes, `<= 12` transitions.

## Steps

**Best for:** a short, ordered sequence of `3–7` stages where sequential order is the claim and each stage carries a step number, title and concise explanation.

- **Layout:** horizontal rail of equal-pitch rounded cards (`rx=14`) for `3–5` stages, or a vertical numbered rail for `5–7` stages. Top-left of each card holds a full-circle or pill step badge (`01 .. 05` in mono). Join consecutive stages with short straight arrows. Accent the single bottleneck or newly introduced stage in `C.coral` (with solid gradient step pill); keep peer stages in `C.neutral`.

## Process

**Best for:** multi-actor sequential workflows where **typed input/output handoff chips** between stages matter as much as the steps themselves.

- **Layout:** ordered stage columns left-to-right. Each stage card (`rx=14`) names its responsible actor pill at the top, the transformation verb in bold sans, and compact `rx=8` mono payload chips (`JSON spec`, `signed JWT`) at its entry/exit ports. When 2–4 distinct actor divisions participate, bind each division to `C.coral`, `C.azure`, `C.iris`, `C.glacier` and include a compact bottom `legend()`.

## Swimlane

**Best for:** cross-functional handoffs where ownership changes across teams, services or privilege tiers.

- **Layout:** `2–5` horizontal (or vertical) lanes enclosed as adjacent rounded bands (`rx=16` outer frame, hairline lane dividers, horizontal lane headers in a `120px` left gutter — never vertical rotated text). Place `rx=14` step cards and double-ring Pill Gates in the lane that owns them; route cross-lane handoffs orthogonally with `R=12px` bends. Highlight the critical handoff or bottleneck card in `C.coral` (or tint lane badges across `SERIES`).

## Loop

**Best for:** reinforcing flywheels, agentic feedback loops, and operating cycles where the last stage feeds back into the first around an accumulating central state hub.

- **Layout:** place the shared state or memory hub (`rx=16`, `C.store` or `C.iris`) at the center, surrounded by `3–6` stage cards (`rx=14`) arranged on a clean rectangular ring connected clockwise by `R=12px` orthogonal elbows. Use solid connectors for the primary cycle and dashed `6 4` connectors for write-backs into the central hub. Accent the catalytic stage or write-back arc in `C.coral`.

## User journey

**Best for:** pairing what a person does across `4–6` experience stages with **how it feels** via a continuous sentiment curve.

- **Layout:** `4–6` equal stage columns across `3` aligned rows: (1) **Actions** (`rx=12` cards), (2) **Sentiment wave** (a smooth SVG cubic curve across a subtle midline with `r=5` dots per stage; dip pain points into `C.coral` or `C.error` with brief callout pills), and (3) **Opportunities / system fixes** (`rx=12` cards anchored under the pain points).

## Service blueprint

**Best for:** exposing backstage systems behind a user experience across a **Line of Visibility**.

- **Layout:** `4–6` stage columns × horizontal rows with a `110px` left label gutter (horizontal mono labels, right-aligned):
  1. *Physical / UI evidence* (optional)
  2. *Customer actions* (required)
  3. **Line of visibility** — prominent horizontal dashed rule (`C.coral` or `C.ink`) separating what users see from what is hidden
  4. *Frontstage interactions* (required)
  5. *Backstage processes* (required)
  6. *Support systems / stores* (optional)
- Cells sit on one shared column grid (`rx=10`); accent the backstage cell responsible for the latency, failure or redesign in `C.coral`.

## Event modeling

**Best for:** vertical slices across ordered business stages linking **Commands → Domain Events → Read Models**.

- **Layout:** `3–6` ordered stage columns across three fixed horizontal bands:
  - Top lane: **Command** cards (`C.azure`, imperative verb: `SubmitOrder`)
  - Middle lane: **Event** cards (`C.coral`, past-tense fact: `OrderSubmitted`)
  - Bottom lane: **Read model / projection** cards (`C.glacier` or `C.store`, noun view: `OrderStatusView`)
- Connect Command → Event (`emits`) and Event → Read Model (`projects`) with orthogonal arrows; only draw links explicitly supported by the source.

## Procedure chart

**Best for:** administrative or compliance procedures tracking both **personnel actions** and **forms/artifacts** across offices (following AFMAN 38-102 semantics, rendered with clean editorial strokes).

- **Layout:** numbered step rows top-to-bottom (`<= 12` steps); **1 personnel column** on the left (present-tense actions) plus `<= 4` organizational office columns to the right. Each tracked artifact/document keeps a consistent horizontal offset within whichever office holds it: circle = operation/handling, square/rounded-check = inspection, D-pill = delay/wait, inverted triangle = filing/storage. Highlight the bottleneck delay or rework handoff in `C.coral`.
