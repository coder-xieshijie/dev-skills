# Changelog

All notable changes to this project are recorded here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

The version lives in [.claude-plugin/plugin.json](.claude-plugin/plugin.json), and plugins installed in Claude Code stay on it until it changes. Raise it whenever a change to `skills/` or `.claude-plugin/` should reach installed users: the patch number for fixes and wording, the minor number for new Skills or changed workflow rules. Changes to the README or `docs/` alone need no new version.

## [Unreleased]

## [0.27.0] - 2026-12-29

### Changed

- **tech-diagram**: renamed the four deterministic styles to **MiniMax Sketch** (`sketch`, default, [`assets/diagram-sketch.html`](skills/tech-diagram/assets/diagram-sketch.html)), **MiniMax Engineering** (`--style minimax`, [`assets/diagram-minimax.html`](skills/tech-diagram/assets/diagram-minimax.html)), **Morandi Blueprint** (`--style morandi`, [`assets/diagram-morandi.html`](skills/tech-diagram/assets/diagram-morandi.html)), and **Draft Sketch** (`--style draft`, [`assets/diagram-draft.html`](skills/tech-diagram/assets/diagram-draft.html)), and refreshed the bundled example diagrams on the new templates.
- **README**, **diagrams**, **docs**: streamlined the main workflow figure and overview table around the two active Skill stages (**Definition** `core-grill` → `core-spec` and **Delivery** `deliver`), aligned the Skill invocation column with `cross-review` and `tech-diagram` automatic selection, and removed leftover `repo-readiness` kit entries from `docs/glossary.md`.

## [0.26.0] - 2026-12-29

### Removed

- **repo-readiness**, with its CI job. Stage A (making an application drivable by agents) remains documented as a per-repository prerequisite in [docs/repository-readiness.md](docs/repository-readiness.md), and the collection now ships the 8 active workflow and standalone Skills.

## [0.25.0] - 2026-12-09

### Changed

- **tech-diagram**: `handdrawn-v2` (`assets/diagram-handdrawn-v2.html`) is now the default diagram style when running `scripts/main.mjs new <fig>.html --size WxH` (rounded `rough.js` technical-pen geometry on warm-porcelain dotted paper, offset hachure protagonist shadows, structured card internals and Sunset Coral focal palette), and includes a transparent inline `<svg>` overlay (`svgEl()`, `svgGroup()`, `LAYERS`, `defs`) for custom chart primitives across all 56 visual types. Crisp rounded inline SVG remains available via `--style editorial` (`assets/diagram.html`), alongside `--style semantic` and `--style handdrawn`.

## [0.24.1] - 2026-12-09

### Fixed

- **tech-diagram**: `link()` across all four templates (`editorial`, `semantic`, `handdrawn-v2`, `handdrawn`) projects a single-sided `fromAt` or `toAt` fraction straight onto an overlapping opposite edge and snaps `< 20px` near-aligned opposing attach points into one straight line instead of emitting a cramped micro-S-bend. `scripts/layout-check.mjs` adds a `short-jog` warning whenever an orthogonal connector retains an interior jog shorter than `24px`.

## [0.24.0] - 2026-12-09

### Added

- **tech-diagram**: `--style semantic` (`assets/diagram-semantic.html`, `references/semantic-style.md`), a deterministic clean rounded-vector SVG template on warm ivory (`#fdfdfa`) with the 9-role desaturated Morandi semantic palette (`C.user`, `C.im`, `C.agent`, `C.subagent`, `C.llm`, `C.tools`, `C.memory`, `C.external`, `C.error`), role-tinted dashed swimlanes, automatic `#1..#N` top-right node index badges, elongated chamfered hexagon alert/decision gates, bidirectional compact triangle arrows (`{ both: true }`) and `statusStrip()` header pills.

## [0.23.0] - 2026-12-09

### Changed

- **tech-diagram**: the default template (`assets/diagram.html`, `--style editorial`) now draws crisp inline SVG with concentric rounded geometry (`rx=20` zones, `rx=14/16` cards, `rx=8` sub-blocks, full-capsule badges, double-ring Pill Gates and `R=12px` rounded orthogonal routes) on warm porcelain (`#faf8f7`) with Sunset Coral (`C.coral`) as the default focal accent, three coordinated companion accents (`C.azure`, `C.iris`, `C.glacier`), dedicated status roles (`C.error` Deep Plum, `C.warn` Amber), coordinate-invariant `--skin light|dark|poster` output skins, and `Anthropic Sans`-first typography (`fonts()` override). Reference coverage expands to 56 visual types across seven type guides (`references/types/*.md`) and `references/semantic-patterns.md`, incorporating the 54 diagram specifications from `cathrynlavery/diagram-design` (MIT, recorded in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)). Two deterministic `rough.js` hand-drawn modes remain available via `--style handdrawn-v2` (rounded technical-pen sketch with structured card internals) and `--style handdrawn` (classic serif sketchbook). `scripts/render.mjs` and `scripts/layout-check.mjs` collect inline SVG text extents and reject handwriting fonts and drop/box shadows in editorial mode.

## [0.22.0] - 2026-12-01

### Changed

- **core-grill**, **core-spec**: verification depth `light` covers a change inside one feature even when it touches persistence, concurrency or recovery within that feature; one feature includes its own UI, IPC and runtime layers and every client that offers the same action. `full` is for behavior across features or in modules other features share, default startup wiring, a migration or shared contract, metering, permissions or security, or a kind of change that has gone wrong before. When a requirement does not fit the quick path, the decision summary's path line says what core-spec adds over the quick path for that requirement.
- **deliver**: before a round of independent verification, the owner judges its own decision list as the verifier will. A decision that relaxes acceptance is fixed in code where possible; where meeting the spec needs a change to spec or verify the owner cannot make, the owner finishes everything else and asks the user about all such decisions in one message before the round, then refreezes as answered and quotes the answers in the verification input. This is the one place deliver waits for the user before the end.
- **agent-prompt-rules**: the rules also cover instruction files loaded in every session (`AGENTS.md`, `CLAUDE.md`), and rule 3.9 says what such a file keeps. Rule 3.8 says which Skills are manual and which are model-invoked, that model-invoked Skills share one description budget, and that the manual setting is set and checked in each client. Rule 4.5 requires before-and-after runs when a change deletes or rewrites an instruction that tells the executor how to act, makes them optional for other changes, and has the record give the requests, the runs, the models and what was not run. The sources behind each rule moved from the body to `references/rule-sources.md`, which roughly halves what loads with the Skill.
- **cross-review** keeps the review brief (`references/review-brief.md`) and the findings ledger script (`scripts/findings.mjs`, whose tests CI runs) in its own directory. The brief takes cross-review's `input.md` as its review input and `S` and `C` as the reviewers' ID prefixes; the script's `fix` column takes the commit or MR that fixes a finding.
- **deliver**: the MR description section no longer points to mr-for-human for a reading route, and the verifier brief no longer takes a merge gate's decision list. **core-spec**'s cross-model calls and spec-only scope, and **tech-diagram**'s figure-plan inputs, no longer name merge-gate, design-for-review or plan-for-agents.

### Removed

- **dev-feedback**, with its CI job. The workflow has three stages: repo-readiness, then core-grill and core-spec, then deliver. deliver's report no longer suggests running it, and the README, docs/basis.md, docs/glossary.md, docs/repository-readiness.md, CONTRIBUTING.md and the workflow figure leave out stage D.
- **merge-gate**, **mr-for-human**, **design-for-review**, **plan-for-agents** and **recon-to-contract**, with the design records of merge-gate and mr-for-human. The development workflow uses repo-readiness, core-grill, core-spec, deliver, review-rules and explain-as-fool; cross-review keeps the review brief and the findings script it shared with merge-gate. The README, the issue form, docs/basis.md, docs/glossary.md (merge gate, verified head, gate head and gate input, sub-MR, fix delta) and the core-spec and deliver design records leave them out.

### Fixed

- **dev-feedback** `sessions.mjs` runs when called through a symlink, as clients install Skills; before, it exited 0 without output and wrote no file. It also keeps messages the user sent while the agent was working, which Claude Code records as queued commands inside the running turn; before, these were missing from the extract, including replies such as a change of path.

## [0.21.0] - 2026-11-07

### Changed

- **dev-feedback**: the run answers four questions in order of value: whether the last fixes held, where the user had to step in, what was caught late, and where time went without producing anything. Topics the user adds after the target are tested against the material first and reported with a verdict, evidence, cause, change and closing condition. The report keeps at most three base gaps ranked by what they cost the user; the rest go to the ledger only, and product defects are listed in one line as found in passing. Number checks cover only the numbers a verdict or the ranking rests on. A session can be the target, and its scope stays with that session.
- **dev-feedback** miner brief and default ledger format follow the four questions, with sections for topics, last fixes and found in passing.

## [0.20.0] - 2026-11-04

### Added

- **deliver** `ci-watch.mjs` returns with exit 4 when a running job's log has not grown for `--stall` (default 15m, `--stall off` turns it off), listing each stalled job's id, name, how long its log has been still and its web URL. It reads each running job's log at most once per fifth of that time, conditional on the log's ETag, and stops glab once the headers are in, so a large log is not downloaded.

### Changed

- **deliver**: a stalled job is canceled and retried once, and the watch started again; when the retried job stalls too, it is handled as a part the owner cannot do, with the job and how long it stalled in the decision list and the report.
- **merge-gate**, **core-grill**: stalled jobs from ci-watch are handled as in deliver.
- **docs/basis.md**: the CI watch row covers stalled jobs.

## [0.19.1] - 2026-10-31

### Fixed

- **dev-feedback**: renamed from feedback, whose name collided with the client's built-in `/feedback` command and kept the Skill out of the slash-command menu. Links in deliver, the README, docs/basis.md, docs/glossary.md, CONTRIBUTING.md and CI follow the new path.

### Changed

- **README**: the workflow figure is a hand-drawn PNG with its HTML source in `diagrams/`, in place of the Mermaid block.

## [0.19.0] - 2026-10-28

### Added

- **feedback**: stage D as a manual Skill. After a delivery, or over a span of time, it gathers what the sessions, the MR and the records show; it and a model from another family mine them for gaps that will recur; a fresh subagent recomputes every number; each gap is routed (product repository, development Skills, the user's agent instructions or hooks, a new requirement, a product defect, upstream) and recorded in the user's ledger, a recurrence reopening its entry; the user confirms the table once and the approved entries land, one Skill change per PR. `scripts/sessions.mjs` extracts the user's side of Claude Code, Codex and MCode sessions read-only and computes the collaboration numbers a time-window run compares.

### Changed

- **deliver**: the report ends by pointing to feedback.
- **README**, **docs/basis.md**, **docs/glossary.md**: stage D names feedback; the ledger is a glossary term.

## [0.18.0] - 2026-10-28

### Changed

- **explain-as-fool**: lead with one sentence and one concrete scenario; a first explanation of a problem or a fix covers what the problem is, when it happens, what it causes and how the fix resolves it; a decision states what is decided, the options, the recommendation and what happens otherwise.
- **agent-prompt-rules**: rule 1.2 asks the report to keep what was observed apart from what is inferred and to name what is not verified; rule 1.3 passes on where the answer is likely to be and which source to try next, as context only the dispatcher has; rule 1.5 hands over the criterion for a recurring kind of decision and what to assume when no one can be asked. New excerpts in the sources for the passages cited.
- **docs/basis.md**: a section naming the general principles underneath the rules and where each shows.

## [0.17.0] - 2026-10-28

### Changed

- **design-for-review**: the default outline now follows what common design-document templates (Google design docs, the Rust RFC template, arc42) share, minus a cross-cutting chapter and an alternatives chapter: one-page conclusion, background, goals with non-goals listed one by one and quality targets with their measurement, glossary, overall design (neighbors and interfaces, modules and where data lives, one complete flow with failure paths, the neighbor table and the cross-cutting tables), detailed design with one section per requirement question, delivery plan (reuse, batches, and a switch, migration and rollback for each part that ships on its own), how to verify (one row per goal and target, with the evaluation design for each model behavior and whether it runs in this delivery), and open items and dependencies. The reason for a choice sits next to it; rejected approaches go to an appendix only on request. Chapters before the glossary explain any coined term in the sentence. A fresh agent mapping a 110 KB design onto the new outline placed most sections but found no clear home for six pieces (among them a list of risks, neighbor decisions already agreed, and interface requirements), and raised ten ambiguities, which this version settles (where a risk, an agreed neighbor decision and a mechanism that answers several questions live, where the neighbor table goes, metrics only recorded, evaluations not run yet, batches that are only an order of work).

## [0.16.0] - 2026-10-27

### Added

- **tech-diagram**: a "Plan the set" step before drawing figures for a document or two or more figures of one system (`references/figure-plan.md`): extend the set already next to the document, rank candidate figures by where readers get stuck, give the set an overview that answers the document's one-sentence conclusion, list for each figure the parts of every container it opens and every normal and abnormal path the text names, and write it all into a new `## Figures` table of `diagram-binding.md` before drawing. The same file defines what a design-document Skill passes in (conclusion, pillars or reader questions, mechanisms with triggers and failures, questions already asked, placement) and what comes back (the Figures table, PNG and HTML, text issues).
- **tech-diagram**: a "Check against the text" step: `render.mjs --labels` prints every text in the figure with its position, to compare with the cited sections; containers are drawn whole, decisions in the order the system applies them, and contradictions in the text stop that part of the drawing and are reported under "Text issues found while drawing" at delivery.
- **tech-diagram**: layout-check warnings that do not change the exit code: arrows crossing arrows, slanted segments in figures declared `kind('architecture' | 'flow' | 'overview')`, detours, text under 8px at `--display-width`, empty margins with the size to set, and half-width `; : ,` next to Chinese or full-width brackets.
- **tech-diagram**: layout helpers. Shapes return their box with side anchors; `link()` draws right-angle arrows between two shapes with the label beside the longest leg; `grid()`, `scaleBar()`, `decision()` with `branch()`, and `fragment()` for `alt`/`opt` in sequences, with recipes for decision procedures and budgets in `diagram-kinds.md`.
- **tech-diagram**: `scripts/main.mjs` (`new`, `extract`, `inject` with `--size`) keeps the HTML the only source of a figure and scratch copies in a `mktemp -d` directory; `scripts/doc-figures.mjs` checks that a document's figures are numbered in reading order and that every `Figure N` / `图 N` in the text and in each figure's HTML points at the right one, and lists the renames to make.
- **tech-diagram**: a composition tree kind (`kind('tree')`) for what one thing is made of, level by level; a container readers ask "what is in it" about becomes a candidate figure, and a figure that lists a container's contents mirrors one table in the text, which other sections point to instead of listing the contents again. In the case behind it, a reader asked for a three-level tree of the context window, and its contents then sat in four places until a slimming pass pulled them together.
- **tech-diagram**: once a set is published (`published:` in its binding), file names stay fixed and only captions carry the reading order; `doc-figures.mjs` then lists no renames. In the case behind it, renumbering figures after publishing broke anchors in a generated page and section labels on a review site, which had to be fixed by hand.
- **tech-diagram**: `examples/design-overview/`, a design-document overview drawn as a protagonist with its inner layers and three labelled loops, with the binding of its planned set.

### Changed

- **tech-diagram**: the overview of a design document expands the protagonist and groups arrows into one loop per pillar, instead of showing every subsystem as one box. Looking at the PNG reports each checklist item yes or no, reads full-size crops of canvases wider than 2000px, and sends overviews and sets of three or more figures to a reviewer that has not seen the drawing. A Mermaid block is written only when the user or the repository asks for Mermaid. In the case behind these changes, a set of six figures for one design was sent back four times by the user, each time for what the figures covered or how the overview was organized (normal paths only, a container drawn with only its new part, a one-box protagonist, a decision out of order), never for a layout problem; drawing also turned up three contradictions in the design's text that the Skill had not asked for. In trials of the planning step alone, fresh agents given the Skill and a design document planned 7 figures for the draft behind these changes (9 before the selection rule was tightened) and 7 for an unrelated dispatch design; on the first, the plan drew each turn with its user message, reply and tool calls, put the hard line in a decision procedure after the commit, and expanded the protagonist into its layers, the three things the user had sent back, and its text issues listed the early ledger write the user found hours later; each plan listed 11 text issues.

- **design-for-review**: rules and steps from one design document that took five review rounds and 32 reviewer questions, sorted into ten kinds (unexplained mechanisms, terms, structure, figures, numbers without a basis, existing confused with new, missing depth, unjustified cost, explanations written for one reader, missing competitors). Gathering now runs read-only subagents per source type that return facts with locations, the numbers they found and the products they name, and confirms the competitor and neighbor list with the user. The default outline opens with a one-page conclusion and groups design chapters by the requirement's questions, with a glossary before the first chapter that uses coined terms. Nine writing rules: a glossary row with an example for every coined term; the basis of every number, with budgets written as formulas over their parameters; definition and measurement before every metric's target; a checklist per mechanism (trigger, runner, reads, writes, when it takes effect, failure, what the user sees meanwhile); one concrete interleaving walked for every mechanism that writes stored state; existing, changed or new marked with the scope each change affects; reviewable artifacts for every required item; the saving of every addition in the unit of its cost; review material organized by behavior. Figures are drawn with tech-diagram from a planned set instead of Mermaid by default. Before each delivery, two or three fresh subagents given only the document rehearse the review in the roles of requester, neighboring owner and implementer (`references/reader-rehearsal.md`), and a reviewer with the code walks the interleavings when the design writes state; revisions after review sort the questions, keep answers that only one reader needed in the reply, and rewrite sections as a whole. On the draft the reviewer read first, a fresh agent applying the new rules without the rehearsal listed changes that, in a blind grading against the 28 questions that draft could have prevented, covered 17 and missed 1, against 8 covered and 6 missed under the previous rules, with a similar share of noise (6 to 9 % against 5 %). In the same case, one fresh reader given only that draft raised 4 of the reviewer's 11 first-round questions in full and 4 in part, and an ordering defect the reviewer found five hours later.
- **design-for-review**: a second round from the same document, after a cross review (28 confirmed findings, two of them wrong facts about code that had moved 50 commits) and twelve more reviewer questions. A table of every place the design changes or relies on a neighbor's decision, rechecked against the neighbors' latest documents and the git distance before each delivery. Three more writing rules: one table per cross-cutting property such as the prompt cache (what breaks it, how often, the cost); how every derived copy follows each change to its source; one home per statement, with a length check after each revision. Data kinds (images, video, files) with where they are stored and whether retrieval reaches them; existing stores searched before a new concept is added. Numbers keep a short basis tag in the body and long evidence in an appendix; rejected approaches go to an appendix; batches use only mechanisms delivered by then. An answerability probe after each revision (a fresh reader answers every question asked so far from the document, or says it cannot, and lists contradictions); in the case it found nine contradictions in three minutes, including a design error a review fix had introduced. A design-check brief with the code distance and finding kinds; a fixed state-writing mechanism is checked again. New references for planning the evaluation of a model behavior (`verification-plan.md`: reuse internal benchmarks, baseline and one-variable arms, negative controls and upper and lower arms, judge calibration, sample size per cell) and for slimming a whole document without losing statements (`restructure.md`). Published copies are regenerated from the Markdown source and anchored by file name or heading. On the draft those twelve questions were asked about, a fresh agent applying the updated rules listed changes that a blind grader judged to cover 8, partly cover 4 and miss none, against 4, 6 and 2 for the first-round rules, with 3 noise items against 5.


## [0.15.2] - 2026-10-27

### Fixed

- **tech-diagram**: three problems from drawing a set of five figures. `scripts/render.mjs` reported only that `window.__renderDone` was not set within 20 s when `main()` threw or rough.js did not load; it now exits 2 with the exception the page threw (message, file and line) and the requests that failed, and stops as soon as the page has loaded with an uncaught exception instead of waiting out the timeout. rough.js from jsDelivr failed to load twice in a row and then did not fail again in ten tries; the Skill now bundles rough.js 4.6.6 in `assets/vendor/`, matching the template's integrity hash, and `render.mjs` serves it in place of the CDN URL, so rendering works without network access while the HTML still loads it from the CDN when opened in a browser; a load with a failed request is retried once. A label with `<task-report>` in it drew nothing because the browser parsed it as a tag; the layout check now reports any element in a label other than `b`, `i`, `br`, `sub`, `sup`, `span` and `div` (`html-tag`).

## [0.15.1] - 2026-10-27

### Fixed

- **tech-diagram**: `scripts/render.mjs` did nothing and exited 0 when called through a symlink, which is how the Skill is installed from a clone: it compared the symlinked script path with its real path to decide whether it was run directly. It now compares real paths, and a test runs the CLI through a symlinked Skill directory.

## [0.15.0] - 2026-10-27

### Added

- **tech-diagram**: draws technical diagrams (architecture with trust zones, request and data flows, sequences, lifecycles) in one hand-drawn style: rough.js shapes, serif print text, nine fixed role colors, no emoji. Each figure is an HTML file whose `main()` draws on fixed helpers. Every node, arrow and boundary comes from the user's text, a given document, or code read for it; figures that leave the team use role names instead of internal service names. `scripts/render.mjs` renders the PNG with Chrome and reports text overlapping text, lines through text, labels sitting on zone boundaries, text crossing or running to the side of a box, arrows through boxes they do not connect, anything off the canvas, emoji and non-serif fonts. Adapted from handdrawn-diagram (MIT): zones, stacks, routes, numbered notes and bilingual labels come from an architecture one-pager drawn with it, and sequence lifelines are new. On the new examples, the check caught labels squeezed into the narrow gaps between zones; in three trial runs by fresh agents, it caught a fallback to a sans-serif font for ㉑, and after the trials it caught arrow labels masking zone boundaries that the agent looking at the PNG had passed over.

## [0.14.1] - 2026-10-26

### Changed

- **review-rules**: for local or low-probability cases, the reviewer also states how likely they are, and a fix that would add complexity for such a case is listed as a trade-off for the user to decide rather than as a defect, so a review that goes on to fix its findings does not widen the change for theoretical robustness.

## [0.14.0] - 2026-10-24

### Added

- **cross-review**: a cross review of an existing change (PR/MR, branch or commit range) that the agent can start on its own when asked for one. A fresh subagent and a model from another family, each in its own worktree pinned to the head, review it independently with merge-gate's review brief, then cross-examine each other's findings in the same sessions; the caller settles every disagreement by reading the code at the head and keeps one ledger with merge-gate's `findings.mjs`. When asked, it fixes the confirmed findings with a test per behavior fix and one commit per finding. It replaces the cross-review pipeline of an external orchestrator that started a third session as checker: in the case behind it, that orchestrator's defaults failed to start one reviewer, and only starting a CLI session, continuing it and waiting for it in the background were used.

### Changed

- **merge-gate** review brief: names its input as the review input (merge-gate's `gate.md` or cross-review's `input.md`) and covers a branch or commit range as well as an MR, so both Skills share it.

## [0.13.0] - 2026-10-21

### Changed

- **deliver**: before each round of independent verification, when the branch no longer merges cleanly into the target branch or is more than about 20 commits behind, the owner merges the target branch first, so the local gate and the round run on the merged head and the verifier's baseline is the new merge base.
- **deliver** verifier brief and **core-spec** verify: a smoke-set or regression-scope check that fails is run again on the baseline; when it fails there at the same checkpoint with the same actual value or error, the verifier records it as BASELINE with a note starting "Baseline failure", and it does not affect the verdict. Scenarios for new or changed behavior still count. In the case behind both changes, three rounds failed on problems the change did not cause: regressions the target branch had already fixed, and one introduced by the target branch after a late merge. Each took a user decision and a refreeze, and the two decisions held the work for about 14 hours.

## [0.12.0] - 2026-10-20

### Changed

- **deliver**: when the same requirement fails in a second round of independent verification, the owner lists every place in the code the requirement applies to, following the calls inside each component it names rather than stopping at their entry points, and checks each one before the next round, with the verifier's probes from the evidence directory or the same method, instead of fixing only the places the report names. When the list has no end because the requirement does not say how far down the calls it applies, the owner stops changing code for it as at the round limit and puts the requirement, what each round found and a proposed boundary into the decision list for the user. In the case behind this change, one requirement about calls after close failed four rounds in a row, each verifier going one layer deeper into the call chain, and each round cost about 45 to 60 minutes.

## [0.11.0] - 2026-10-19

### Changed

- **core-grill** quick-path acceptance checks each carry a baseline expectation, and a bug fix has at least one check that fails on the code before the change, run before the code changes or on a checkout of the base. Each check takes its entry point from the project's verification capability after reading what that capability records it cannot do; a check the entry point cannot reach gets another entry point that observes the same result, or is marked unverified with the reason, for the user to confirm with the summary. The evidence is each check's result and what proves it, and a check over many values runs coarse steps plus the values next to each threshold, reruns only the failing combinations while fixing, and runs the full set once on the final head. In the case behind this change, a desktop entry point that could not reach the minimum width ran for 43 minutes, and a 1-pixel width sweep was rerun in full seven times.

## [0.10.0] - 2026-10-18

### Changed

- **deliver** splits work along context rather than by kind of work: the agent that implemented a milestone also writes its scenario scripts and fixes what scenarios, checks and reviews find in that code, and is continued instead of being replaced by a new agent with a brief. New contexts go to checks that look only at results, to code search, and to parts with clean interfaces that genuinely run in parallel. Choosing the agent type by role stays as it was.

## [0.9.0] - 2026-10-18

### Changed

- **core-spec** verify writes one full scenario per behavior, at its main entry point. Another entry point the change touches gets a full scenario only when it has logic of its own for the behavior (its own state, timing, input handling or path into the code); otherwise it gets a wiring scenario that checks the new behavior is wired up there and its key result shows, and a component or integration test, a new "Test" proof method in the requirements table, proves it shows the same results. The gap check asks for this coverage and reports a full scenario at an entry point without logic of its own as over-specification. The example and the glossary follow.
- **deliver** counts a milestone done when its scenarios, the quality commands and the repository's static checks for the touched paths pass (the cheap CI jobs whose path rules match), instead of leaving those checks to the local gate at the end.
- **deliver** pushes first when every milestone is done, so CI and any automated review the repository runs on the MR work during the code review and the local gate. Independent verification starts on a head once the review comments so far are handled.
- **deliver** runs independent verification for at most three rounds; when the third does not pass, the MR stays in Draft and the failing items, their evidence and what was tried go into the decision list and the report.
- **deliver** `ci-watch.mjs` lists, when it returns, the non-system comments posted on the MR since the watched pipeline was created, with author, time, resolved state and first line.

## [0.8.3] - 2026-10-15

### Changed

- **agent-prompt-rules** 1.7: besides not asking for reasoning in the response, it says what to ask for instead (a short explanation, the evidence behind a result, or a summary of the actions taken) and lists the forms that count as reproducing reasoning, including a `reasoning` or `trace` field in JSON output or a tool input. The evidence 1.2 asks for is of the allowed kind. Cites the Refusals and fallback page, newly archived.
- **agent-prompt-rules** 4.5: a before-and-after comparison runs each request at least three times on each version and compares each case, not only the overall result. Cites OpenAI's Harness-aware evaluation of plugins, newly archived, where 21% of cases flipped across three runs of one configuration.

## [0.8.2] - 2026-10-15

### Changed

- **explain-as-fool** can now be selected by the agent as well as invoked by name, in Claude Code and Codex.

## [0.8.1] - 2026-10-15

### Changed

- **core-grill** words each question so a plain yes accepts its recommendation, and tells the user they may answer only where they choose otherwise (from upstream grilling `95249b0`).
- **core-grill** explains in one plain sentence any term a question uses that the user has not used yet, including one the agent coined.
- **core-grill** uses `GLOSSARY.md` and `GLOSSARY-MAP.md` when a repository already keeps its glossary under the names upstream adopted in `d80fa0f`; it still creates `CONTEXT.md` otherwise and renames nothing.

## [0.8.0] - 2026-10-15

### Added

- **core-grill** chooses the path with the decision summary: the quick path, core-spec at light depth, or core-spec at full depth. A requirement that stays inside one feature, has every user-visible decision answered, touches none of persistence or migration, concurrency, metering, permissions or security, or a contract shared with another repository, and is cheap to revert, can take the quick path: the summary carries 3–8 acceptance checks, and after confirmation the same session implements it, runs the checks in the app, has another family review the diff read-only, and pushes once after deliver's local gate. Meeting an unanswered decision or a risky area moves it back to core-spec.

### Changed

- **deliver** may refreeze spec and verify on its own, listing each refreeze in the decision list for review before merging, in two cases: a scenario step whose precondition no entry point can construct, on the baseline or once the spec is implemented, while the spec does not ask to change the code that blocks it, moved with its dependent checkpoints into coverage blind spots with substitute checks, after asking another family; and changes the user's agent instructions (AGENTS.md, CLAUDE.md) authorize in advance, within their conditions. Such a case used to stop the delivery at a question for the user. The verifier brief judges each refreeze against the handoff version and records one beyond these as relaxing acceptance.
- **deliver** looks at the start for what could stop it at the end (spec and verify failing the repository's checks, preconditions that cannot be reached, checkpoints the up-front review says cannot pass) and handles it then; everything else goes into the decision list, not into a question.
- **deliver** at light verification depth writes no plan.md: the decision list and progress go into the MR description, and it may continue in the session that ran core-spec. `check-delivery.mjs` takes `--plan` as optional when `--owner` is given.
- **deliver** no longer names a sensitive-word check as its example of repository content rules or static checks; such repository-specific rules belong in the user's agent instructions.
- **core-spec**, when writing verify, checks that each scenario's preconditions can be produced in the current product, not only that its entry points exist; the gap check reports a step the product stops. At light depth the gap check runs one round.

## [0.7.0] - 2026-10-14

### Changed

- **core-spec** step 5 also works the other way: it finds the existing feature map criteria, scenario scripts and tests that depend on behavior the spec changes while their purpose stays the same: those that assert a value the change alters, and those that set a budget, limit, quota or timeout only as headroom, which it searches for in scenario scripts and test setup. It settles in the spec how each is adjusted, and lists them in verify's regression scope. The gap check reports one that is left unadjusted as a missing item.
- **core-spec** step 5 extends a missing or incomplete map of a touched feature the way repo-readiness builds maps, limited to the features the spec touches; the map changes go into the requirement's MR with the handoff, and the scenario scripts they need are tooling gaps delivery fills in the same MR.
- **deliver** updates the map and scenario scripts of every feature whose user-visible behavior or entry points the change alters, whether or not the spec lists them; verify's done criteria carry this as an item when the project has feature maps, so the independent verifier judges it.

## [0.6.0] - 2026-10-14

### Added

- **merge-gate**: gates a large MR/PR before it merges. It first finds the verified head, the last head an independent verification or a previous gate passed: when only Markdown and test files changed since, it reuses that verification and stops; otherwise it covers what changed since, or the whole MR when there is none. A reviewer from another family and fresh subagents, one per area the scope needs, review it while it is verified in the app; the two sides cross-examine, and fresh checkers that see only the initial reports give the verdicts. Confirmed P0–P2 findings are fixed through sub-MRs into the source branch, merged once CI passes and the diff holds; the head is then rerun and the fix delta reviewed, for at most two recheck rounds. On an MR delivered with deliver, every runtime run is deliver's independent verification, and the gate passes only when deliver's `check-delivery.mjs` passes on the final head. It writes a gate input every brief reads (heads and scope, the head that will merge, CI on it, areas, shared-state isolation, runtime verification), adds its decisions to the MR's decision list, and keeps its evidence outside the repository. Merging the MR itself stays with the user.
- **merge-gate** `scripts/findings.mjs`: checks the findings ledger (`findings.tsv`) and counts it by severity and status; `check --final` fails while a confirmed P0–P2 is neither merged nor blocked. Its tests run in CI.

### Changed

- **deliver** verifier brief: when a merge gate changed the code after delivery, the verification input also gives the gate's decision list, judged like plan.md's.
- **core-spec** cross-model calls list merge-gate's reviews and its independent verification.

## [0.5.0] - 2026-10-11

### Changed

- **deliver** keeps the MR to the product change, spec.md, verify.md, plan.md and reusable verification capabilities. Evidence, verification inputs and reports, replies from other families and one-scenario scripts go in an evidence directory outside the repository: the location the spec names, otherwise `.deliver/<topic>/` in the worktree, excluded through `.git/info/exclude`. plan.md states conclusions without linking into it.
- **deliver** pushes only when CI should run: once when the local gate passes, right before independent verification, and again only with a code change. plan.md updates ride along with code pushes; what happens after the last push (verification results, CI, review handling) goes into the MR description.
- **deliver** runs a local gate before that push: the checks CI runs for the paths the change touches, read from the repository's CI configuration, including cheap static checks such as a sensitive-word diff.
- **deliver** gives code reading to a read-only exploring subagent that returns only its conclusion, so the owner's context stays small.
- **deliver** plan.md has no owner line and no hand-written clock times; the commit carries the time.

### Added

- **deliver** `scripts/ci-watch.mjs`: waits for the GitLab pipeline of one MR head, including a merged-result pipeline, ignores pipelines of other heads, and returns at the first failed job. On GitHub, deliver uses `gh pr checks --watch --fail-fast`. Its tests run in CI.
- **deliver** `check-delivery.mjs --owner <model ID>` gives the owner model on the command line, so plan.md does not name it; plan.md's `- owner:` line is still read when `--owner` is absent.

## [0.4.0] - 2026-10-10

### Changed

- **core-spec** writes a verification depth into verify.md's key points, `Verification depth: light` or `full` with a one-sentence reason, and the user confirms it with the freeze. Full is for work the model does not reliably get right on its own (several entry points or modules, default wiring, persistence, concurrency, metering, recovery, security, migrations, kinds of change that went wrong before) and the choice when in doubt.
- **deliver** reads the depth. At light it skips the up-front review, the milestone checks and the read-only code review; both depths end with the same independent verification. A verify without the line is delivered at full.
- **deliver** no longer has the owner run its own full self-verification beside the independent one. While the verifier runs every done-criteria check on the final head, the owner runs only the quality commands and the scenarios judged by script, and after a fix it runs the affected scenarios.
- **deliver** checks a milestone only when later milestones build on it, before they start; plan.md names those dependencies.
- **deliver** treats done criteria about the MR or the platform (Draft status, description, CI, review comments) as wrap-up items the owner checks on the platform after verification; independent verification runs while the MR is still Draft and marks them "Checked at wrap-up".

### Added

- **deliver** `scripts/stall-guard.mjs`, which runs independent verification and stops it only when it stalls: no output and no change in the evidence directory for the idle limit (default 60 minutes). It replaces the fixed 60-minute `alarm` kill in cross-model calls. Its tests run in CI.
- **repo-readiness**, a manual-only Skill for stage A. It states the end state and leaves the route to the agent: a project-local verification Skill with one isolated adapter per entry point (`up`, `doctor`, `do`, `down`); feature maps whose criteria carry IDs (`<sub-feature>#<n>`) and a Not covered section, checked against the code; scenario scripts that cite each criterion once, judged by shared primitives in five results (PASS, FAIL, BLOCKED, UNVERIFIED, TO-CONFIRM), with a counterexample run per map that gives FAIL; a structure check in CI; and a fresh session that verified a feature from the repository alone and handed back the documentation gaps it met. The kit that repositories copy is only what behaves the same everywhere: the command entry, a runner with one instance per scenario, the primitives, the structure check (which also rejects run results committed to maps or the verification Skill and warns when AGENTS.md or CLAUDE.md does not name it), `record` for entries driven by hand, a hash of itself in every run summary, and an adapter contract test each repository runs on its own adapters (`verify.mjs contract`: two instances side by side, identity, own HOME and TMPDIR, no leaked caller variables, `down` stopping only its own processes and keeping evidence). Adapters are written per repository; working examples for an HTTP service, a CLI and web pages are in `references/adapters/` and pass the contract test in CI. References give one route through the work with a check after each stage, the adapter contract and isolation, how far to build (L0 to L3), checking a map against the code, counterexample runs, and the failures behind each rule. The kit's scripts and the examples have their own tests, which CI runs.

## [0.3.0] - 2026-10-08

### Changed

- **core-spec** gap check also reports over-specification: requirements, scenarios or checks that restate implementation steps, prove again what a test or another requirement proves, or need a tool built only for acceptance. A finding adds to verify only when a wrong implementation would otherwise pass.
- **core-spec** limits the two gap-check rounds to the author's own revisions. When the user's answers add or change requirements, one more check covers the changed clauses, so the version sent for freezing has always been checked.
- **core-spec** has a starting point for behavior-preserving changes (refactoring, slimming, migration): list the kinds of unintended change, and prove equivalence by running the existing scenarios and tests on the baseline and on the new head.
- **core-grill** asks about scope, authorization and the expected gain when user-visible results must not change, and the done criteria state the gain or when to stop. It says when a recommendation departs from research in the conversation or an earlier confirmed decision, never files a decision under discussion as a default, and runs a short trial before asking about a measurable trade-off.

### Fixed

- **core-spec** `clauses.mjs` exited without writing the clause list when called through a symlink, which is how installed Skills are called.

## [0.2.1] - 2026-10-08

### Fixed

- Restore **core-grill** to manual-only invocation in Claude Code and Codex. **core-spec** remains available both manually and automatically, including after the user confirms core-grill's decision summary.

## [0.2.0] - 2026-10-08

### Changed

- **core-grill and core-spec** support both manual invocation and automatic selection by the agent in Claude Code and Codex. Their existing descriptions determine when they apply; the other Skills remain manual-only in these clients.

## [0.1.0] - 2026-10-07

The first versioned release.

### Added

- **The development workflow**, three manual-only Skills:
  - **core-grill** asks in rounds about the decisions that change user-visible results, records terms, and hands a decision summary you confirmed to core-spec.
  - **core-spec** writes spec.md and verify.md, brings the related feature map in line with the product first, numbers the spec's clauses so a model from another family can gap-check verify clause by clause, and after one confirmation freezes both, commits them to the feature branch and opens a Draft PR.
  - **deliver** has one owner take the frozen spec and verify to a mergeable PR, stopping only before irreversible operations. Another family previews how the final verification will judge the plan, milestones are run in the app and checked by a fresh subagent, another family reviews the code read-only, and the owner's full self-verification runs in parallel with independent verification by another family against verify's done criteria. Decisions go to the top of plan.md and the PR description, and a script checks that the final head passed independent verification.
- **Cross-model checks** through the CLIs of two model families, Claude Code and Codex by default; the other family is chosen by the session's model, not by the client. With only one family available, the workflow stops at the check instead of using the same family.
- **Supporting Skills** the workflow uses: review-rules, mr-for-human and explain-as-fool. **Standalone Skills**: design-for-review, plan-for-agents, agent-prompt-rules (rules numbered 1.1 to 4.5, each linked to verbatim excerpts of the OpenAI and Anthropic sources it cites) and recon-to-contract.
- **English Skill text**; what the Skills write for people follows the user's language.
- **Install** as a Claude Code or Codex plugin from this repository's marketplace, as an MCode plugin imported from Git, or by linking the Skill directories from a clone. Codex shows a display name and a short description for each Skill.
- **Documentation**: the basis of every workflow rule in [docs/basis.md](docs/basis.md), a [repository readiness guide](docs/repository-readiness.md) with templates and an example, and a [glossary](docs/glossary.md).
- **CI** checks every relative link and anchor in the Markdown files and runs the script tests.
