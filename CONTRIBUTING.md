# Contributing

Reports from real runs and focused improvements are welcome.

## Report how a Skill behaved

Open an issue with the **Skill behavior or defect** form and include:

- the exact command you called, such as `/dev-skills:core-spec Write spec.md and verify.md from the decision summary`;
- the client, model family and reasoning effort;
- what you expected and what happened instead, with relevant output or file excerpts (remove private data first).

For installation or setup issues, use the **Installation or setup problem** form. For questions, workflow discussions and ideas, use [Discussions](https://github.com/coder-xieshijie/dev-skills/discussions). To report a security vulnerability, follow [SECURITY.md](SECURITY.md).

## Change a Skill

- Rule changes follow [agent-prompt-rules](skills/agent-prompt-rules/SKILL.md): record the rule or vendor source each change rests on, change one component at a time, and compare behavior in a fresh session before and after. Put the basis in the PR description.
- Write Skill text in English, using the terms in [docs/glossary.md](docs/glossary.md). See [AGENTS.md](AGENTS.md) for repository conventions.
- Keep [README.md](README.md) and [README.zh-CN.md](README.zh-CN.md) aligned.
- When a change to `skills/` or `.claude-plugin/` should reach installed plugin users, raise the version in [.claude-plugin/plugin.json](.claude-plugin/plugin.json) (and [package.json](package.json)) and add an entry to [CHANGELOG.md](CHANGELOG.md).

## Local checks

Run the full CI suite locally before opening a pull request:

```bash
npm run check
```

Or run individual checks directly:

```bash
node scripts/check-links.mjs
node skills/agent-prompt-rules/scripts/check-links.mjs
node --test skills/agent-prompt-rules/scripts/check-links.test.mjs
node --test skills/deliver/scripts/check-delivery.test.mjs
node --test skills/deliver/scripts/stall-guard.test.mjs
node --test skills/deliver/scripts/ci-watch.test.mjs
node --test skills/core-spec/scripts/clauses.test.mjs
node --test skills/cross-review/scripts/findings.test.mjs
node --test skills/repo-readiness/assets/verify-skill/scripts/test/*.test.mjs
node --test skills/repo-readiness/references/adapters/test/*.test.mjs
node --test skills/tech-diagram/scripts/*.test.mjs
```

If you changed `.claude-plugin/`, also run `claude plugin validate .`.
