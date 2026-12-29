<div align="center">
  <img src="https://raw.githubusercontent.com/coder-xieshijie/dev-skills/main/assets/icon.svg" width="88" height="88" alt="dev-skills icon" />
  <h1>dev-skills</h1>
  <p><strong>Production-grade Agent Skills: from requirement to a verified, mergeable pull request.</strong></p>
  <p>
    <a href="https://github.com/coder-xieshijie/dev-skills/actions/workflows/check.yml"><img src="https://github.com/coder-xieshijie/dev-skills/actions/workflows/check.yml/badge.svg?branch=main" alt="Skill checks" /></a>
    <a href="https://github.com/coder-xieshijie/dev-skills/releases"><img src="https://img.shields.io/github/v/release/coder-xieshijie/dev-skills?color=e54d5e&label=release" alt="Latest release" /></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-252022" alt="MIT License" /></a>
    <img src="https://img.shields.io/badge/node-%3E%3D24-3c86b8" alt="Node.js >= 24" />
    <a href="https://agentskills.io/specification"><img src="https://img.shields.io/badge/format-Agent%20Skills-6b5e60" alt="Agent Skills format" /></a>
  </p>
  <p>
    <strong>English</strong> · <a href="README.zh-CN.md">简体中文</a>
  </p>
  <p>
    <a href="#the-workflow">Workflow</a> ·
    <a href="#skills">Skills</a> ·
    <a href="#install">Install</a> ·
    <a href="#quick-start">Quick Start</a> ·
    <a href="#documentation">Documentation</a> ·
    <a href="#contributing">Contributing</a>
  </p>
</div>

---

`dev-skills` is a collection of nine production-tested Agent Skills for [Claude Code](https://code.claude.com/docs), [Codex](https://developers.openai.com/codex), MiniMax Code (**MCode**), and any agent client supporting the [Agent Skills specification](https://agentskills.io/specification).

You settle product decisions and acceptance criteria up front, and you review the agent's decision list before merging. In between, a single owner agent implements the feature, proves every scenario in the running application, and hands the result to a model from **another model family** for independent verification. Every workflow rule traces back to official engineering guidance from OpenAI, Anthropic, and Lauren Tan (`pstack`) in [docs/basis.md](docs/basis.md).

## Core principles

- **Constraints at both ends.** The definition stage settles every user-facing decision and acceptance requirement, and freezes them by SHA-256. At the end, another model family verifies the head against `verify.md`. In between, the owner works without stopping and records non-blocking trade-offs in a decision list at the top of the PR.
- **Checks go to another model family.** Clause-by-clause gap checks on `spec.md` and `verify.md`, design/code reviews, and final runtime verification run in a fresh session of a different model family ([cross-model calls](skills/core-spec/references/cross-model.md)), preventing same-model blind spots and self-grading leniency.
- **Check results, not process.** Deterministic scripts verify two invariants: frozen `spec.md` and `verify.md` match the hashes you confirmed, and the final PR head passed independent cross-family verification (`check-delivery.mjs`). Execution details stay in prose for model judgment.
- **Irreversible operations stay yours.** Merging, force-pushing shared branches, deleting shared data, sending external messages, and mutating shared environments always stop for you.

## The workflow

Each stage is owned by a dedicated Skill. Solid arrows pass frozen artifacts; dashed arrows mark the only three points where you step in.

![Figure 1 The workflow](diagrams/01-workflow.png)

Figure 1 The workflow

| Stage | Skill | What the agent does | What you do |
|---|---|---|---|
| **A. Repository readiness** | [repo-readiness](skills/repo-readiness/SKILL.md) ([guide](docs/repository-readiness.md)) | Makes your app startable, drivable, and observable from an isolated worktree: per-entry control adapters (`up`, `doctor`, `do`, `down`), feature maps with numbered criteria, scenario scripts, a smoke set, and a CI structure check. | Answer what the codebase cannot (upcoming requirement, real user entry points, off-limits areas). Built once per repository and extended as features grow. |
| **B. Definition** | [core-grill](skills/core-grill/SKILL.md) → [core-spec](skills/core-spec/SKILL.md) | Asks in rounds on decisions that change user-visible behavior; aligns touched feature maps and surfaces existing scenarios the change would alter; writes `spec.md` and `verify.md` (with verification depth `light` or `full`); runs a cross-family clause gap check; freezes hashes and opens a Draft PR (MR on GitLab). | Answer the questions; confirm the decision summary once; confirm `spec.md`, `verify.md`, and the verification depth once. |
| **C. Delivery** | [deliver](skills/deliver/SKILL.md) | One owner implements milestone by milestone, runs live app scenarios and static checks, pushes once milestones finish, resolves review comments, and triggers independent runtime verification by another model family (up to 3 rounds, syncing with target branch if behind and filtering pre-existing baseline failures). Keeps evidence outside the repository and drives CI to green. | Read the decision list at the top of the PR, then merge. |

### Verification depths

`core-grill` recommends a path in its decision summary (or you can specify one up front):

| Path | When it applies | How it runs |
|---|---|---|
| **Quick path** | Small, easily reversible change inside one feature with all user-visible decisions settled and no shared contract, migration, concurrency, metering, or security risk. | Implemented and checked in the same `core-grill` session against 3–8 acceptance checks, reviewed read-only by another model family, and pushed once after the local gate. |
| **Light** | Standard single-feature work, including persistence, concurrency, or recovery confined to that feature's own UI, IPC, and runtime layers. | `core-spec` freezes `Verification depth: light` (1 gap-check round, no `plan.md`). `deliver` skips up-front plan preview, per-milestone subagent checks, and pre-verification code review, ending with full independent cross-family verification. |
| **Full** | Cross-feature behavior, shared modules or contracts, default startup wiring, migrations, metering, permissions, security, or areas with prior regressions. | Full `plan.md`, cross-family up-front plan preview, fresh-subagent checks on milestones that later milestones build on, read-only cross-family code review, and independent cross-family runtime verification. |

## Skills

### Development workflow Skills

| Skill | Invocation | What it does |
|---|---|---|
| [repo-readiness](skills/repo-readiness/SKILL.md) | Manual | Sets up agent verification in a repository: isolated entry-point adapters passing a contract test, numbered feature maps, scenario runner with counterexample checks, and a CI structure gate. |
| [core-grill](skills/core-grill/SKILL.md) | Manual | Clarifies decisions that affect user-visible outcomes (or scope and expected gain for behavior-preserving refactors), records domain terms, and compiles a confirmed decision summary—or ships small changes via the quick path. |
| [core-spec](skills/core-spec/SKILL.md) | Manual & Auto | Synthesizes decisions into `spec.md` and `verify.md`, runs a cross-family clause-by-clause gap check, freezes SHA-256 trailers, and opens a Draft PR. Can also produce a standalone `spec.md`. |
| [deliver](skills/deliver/SKILL.md) | Manual | Takes a frozen `spec.md` and `verify.md` (or Draft PR link) through milestone implementation, live scenario execution, independent cross-family verification, and CI to a mergeable PR. |
| [review-rules](skills/review-rules/SKILL.md) | Manual | Five engineering review criteria used across code reviews, design checks, and fix evaluations: reuse, minimal change, proportionate complexity, extensibility, and clear ownership. |
| [explain-as-fool](skills/explain-as-fool/SKILL.md) | Manual & Auto | Explains unfamiliar systems, bugs, or trade-offs in literal, plain language starting from a concrete scenario; shared as the user-facing reporting standard across workflow Skills. |

### Standalone & foundation Skills

| Skill | Invocation | What it does |
|---|---|---|
| [cross-review](skills/cross-review/SKILL.md) | Manual | Runs an adversarial review on any PR, branch, or commit range: a fresh subagent and a model from another family review independently in detached worktrees, cross-examine each other's findings, and settle a verified `findings.tsv` ledger (with optional one-commit-per-finding fixes). |
| [agent-prompt-rules](skills/agent-prompt-rules/SKILL.md) | Manual | Evidence-backed rules—each linked to verbatim excerpts of official Anthropic and OpenAI documentation—for authoring and auditing agent prompts, multi-agent pipelines, `SKILL.md` files, and `AGENTS.md` / `CLAUDE.md` instructions. |
| [tech-diagram](skills/tech-diagram/SKILL.md) | Manual | Plans document figure sets and renders source-bound technical and quantitative diagrams across **56 visual types** in **4 deterministic styles** (`handdrawn-v2` default rounded technical-pen sketch, `editorial` rounded inline SVG, `semantic` 9-role Morandi SVG, and `handdrawn` classic serif sketchbook), outputting editable `.html` and layout-checked `.png` files. |

## Requirements

- **Two model families.** CLIs for at least two distinct model families installed and authenticated—by default [Claude Code](https://code.claude.com/docs) (`claude`) and [Codex](https://developers.openai.com/codex) (`codex`), or any CLI capable of running another family's model and writing its reply to a file ([cross-model calls](skills/core-spec/references/cross-model.md)). You can also run your primary session in **MCode**, routing cross-model checks to whichever CLI runs a different family.
- **Node.js >= 24**, **git**, and your git platform CLI (`gh` for GitHub or `glab` for GitLab). **Google Chrome** or **Chromium** is required locally when rendering PNGs with `tech-diagram`.
- **A drivable application** (for the full `core-spec` → `deliver` runtime verification loop), bootstrapped once per repository via [repo-readiness](skills/repo-readiness/SKILL.md). Standalone Skills (`cross-review`, `tech-diagram`, `agent-prompt-rules`, `review-rules`, `explain-as-fool`) work in any repository immediately.

## Install

In Claude Code and Codex, `core-spec` and `explain-as-fool` support both manual invocation and automatic selection; all other Skills are manual-only so their descriptions never crowd your context window. (MCode currently loads matching Skills automatically as well; invoke by name to be explicit.)

### Claude Code (plugin)

```bash
claude plugin marketplace add coder-xieshijie/dev-skills
claude plugin install dev-skills@dev-skills
```

Inside an interactive session, run `/plugin marketplace add coder-xieshijie/dev-skills` and `/plugin install dev-skills@dev-skills`. Skills are namespaced as `/dev-skills:core-grill`, `/dev-skills:tech-diagram`, etc.

- **Update:** `claude plugin marketplace update dev-skills && claude plugin update dev-skills@dev-skills` (Claude Code pins installed plugins to the version in [.claude-plugin/plugin.json](.claude-plugin/plugin.json)).
- **Uninstall:** `claude plugin uninstall dev-skills@dev-skills && claude plugin marketplace remove dev-skills`.

### Codex (plugin)

```bash
codex plugin marketplace add coder-xieshijie/dev-skills
codex plugin add dev-skills@dev-skills
```

Invoke Skills with `$dev-skills:core-grill`, `$dev-skills:tech-diagram`, etc.

- **Update:** `codex plugin marketplace upgrade dev-skills`.
- **Uninstall:** `codex plugin remove dev-skills@dev-skills && codex plugin marketplace remove dev-skills`.

### MiniMax Code / MCode (Git plugin)

Open **Plugins → Create → Import from a Git repository**, paste `https://github.com/coder-xieshijie/dev-skills`, then click **Preview** and **Import**. Skills are available as `/dev-skills:core-grill`, `/dev-skills:tech-diagram`, etc.

### From a clone (symlinks or other Agent Skills clients)

Link all Skill directories side by side (some Skills reference sibling files via relative paths such as `../core-spec/references/cross-model.md`):

```bash
git clone https://github.com/coder-xieshijie/dev-skills.git
mkdir -p ~/.agents/skills ~/.claude/skills
for s in dev-skills/skills/*/; do
  ln -sfn "$PWD/$s" ~/.agents/skills/"$(basename "$s")"
  ln -sfn ~/.agents/skills/"$(basename "$s")" ~/.claude/skills/"$(basename "$s")"
done
```

Symlinked Skills run without a namespace (`/core-grill`, `$core-grill`). Install either via plugin or via symlinks—not both—to avoid duplicate entries.

## Quick start

### End-to-end feature delivery

Run Stage A once before your first requirement in a target repository:

```text
/dev-skills:repo-readiness The next requirement is <link or text>
```

Then deliver each requirement in three steps (replace `/dev-skills:` with `$dev-skills:` in Codex):

```text
# 1. Clarify user-visible decisions (optionally append "; quick path", "; light", or "; full")
/dev-skills:core-grill The requirement is <link or text>; put the requirement documents in docs/specs/<feature>/

# 2. Freeze spec.md + verify.md after cross-family gap check and open a Draft PR
/dev-skills:core-spec Write spec.md and verify.md from the decision summary

# 3. Implement, verify in the live app, pass cross-family verification, and drive CI to green
/dev-skills:deliver Take over <Draft PR URL>
```

By default, questions, decision summaries, and `spec.md` follow the language of your prompt, while `verify.md`, `plan.md`, decision lists, and PR descriptions follow `spec.md`.

### Standalone Skills

```text
# Cross-examine a PR or branch across two model families
/dev-skills:cross-review Review PR #42 and settle the findings ledger

# Draw a layout-checked technical diagram (handdrawn-v2, editorial, semantic, or handdrawn)
/dev-skills:tech-diagram Draw the architecture of src/runtime/ as docs/figures/01-runtime.png

# Audit or slim an AGENTS.md / SKILL.md instruction file against vendor guidance
/dev-skills:agent-prompt-rules Review AGENTS.md against the rules
```

## Documentation

- [Why the workflow looks the way it does](docs/basis.md) — rule-by-rule engineering basis across OpenAI, Anthropic, and Lauren Tan (`pstack`), where they agree, where they diverge, and what this workflow adds.
- [Repository readiness: Stage A](docs/repository-readiness.md) — practical guide to making an application drivable by agents, accompanied by [fill-in templates](docs/templates/) and a [de-identified feature map example](docs/examples/feature-map-example.md).
- [Visual references for technical diagrams](docs/tech-diagram-visual-references.md) — curated architectural and quantitative diagram patterns with worked examples.
- [Glossary](docs/glossary.md) — canonical English terms used across the Skills and their Chinese equivalents.
- [Changelog](CHANGELOG.md) — release history following Keep a Changelog and Semantic Versioning.

### Repository layout

```text
dev-skills/
├── .claude-plugin/          # Plugin & marketplace manifests (Claude Code, Codex, MCode)
├── assets/                  # Repository & plugin icons (SVG + 1024×1024 PNG)
├── diagrams/                # Workflow figures (HTML sources + layout-checked PNGs)
├── docs/                    # Workflow basis, Stage A guide, visual references, glossary
├── scripts/                 # Repository-wide Markdown link & anchor gate
└── skills/                  # 9 self-contained Agent Skills (SKILL.md + scripts/references/assets)
```

## Contributing

Run the full zero-dependency check suite locally (requires Node.js >= 24):

```bash
npm run check
```

Report defects or unexpected Skill behavior in [Issues](https://github.com/coder-xieshijie/dev-skills/issues/new/choose), and share questions or proposals in [Discussions](https://github.com/coder-xieshijie/dev-skills/discussions). See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on modifying Skills and [SECURITY.md](SECURITY.md) for vulnerability reporting.

## License

Released under the [MIT License](LICENSE). Third-party attributions and archived vendor excerpt notices are documented in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
