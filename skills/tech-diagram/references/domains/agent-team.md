# Agent team: concept → color dictionary

Use for diagrams of coding agents, multi-agent pipelines, context compaction, tool sandboxes and verification loops. Lock the chosen mode (single-focal `C.coral` vs 4-accent multi-role) in [`../../assets/diagram-binding.md`](../../assets/diagram-binding.md) across every figure of a document.

## Role mapping

| Token | Category in this domain | Common aliases | Default rounded primitive |
|---|---|---|---|
| **`C.coral`** *(default focal)* | Main orchestrator / owner agent | Owner · main agent · orchestrator · supervisor · turn loop · planner | Enlarged `node()` / `bnode()` (`rx=16`, `badge: 'FOCAL'`); `subbox()` (`rx=8`) for inner layers |
| **`C.azure`** | User entry & communication channels | User · human reviewer · approval card · IM channel · SSE stream · status notification | `node()` (`rx=14`) for people; `channel()` for buses; `bubble()` for notifications |
| **`C.iris`** | Foundation models & verifiers | LLM · reasoner · cross-family reviewer · gap-check model | `node()` (`rx=14`); `decision()` Pill Gate for verification verdicts |
| **`C.glacier`** | Executable tools, sandboxes & workers | sub-agent worker · MCP server · CLI tool · worktree sandbox · container | `stack()` for worker pools; `taskCard()` for handoff files (`spec.md`, `verify.md`) |
| **`C.store`** *(neutral)* | Memory, context & durable state | session history · memory store · KV cache · findings ledger · git branch | `node()` (`rx=14`) |
| **`C.error`** *(plum)* | Failed check, rejected action, hard cap | FAIL verdict · permission denied · context overflow · unverified write | `decision()` Pill Gate in `C.error`; `RED` dashed plum return path |
| **`C.warn`** *(amber)* | Compaction trigger, retry, soft gate | soft watermark · background compaction · stall warning | Dashed amber mark or pill badge |
