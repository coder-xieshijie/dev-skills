<div align="center">
  <img src="https://raw.githubusercontent.com/coder-xieshijie/dev-skills/main/assets/icon.svg" width="88" height="88" alt="dev-skills icon" />
  <h1>dev-skills</h1>
  <p><strong>生产级 Agent Skills：把需求做成经跨家族模型验证、可合入的 Pull Request。</strong></p>
  <p>
    <a href="https://github.com/coder-xieshijie/dev-skills/actions/workflows/check.yml"><img src="https://github.com/coder-xieshijie/dev-skills/actions/workflows/check.yml/badge.svg?branch=main" alt="Skill checks" /></a>
    <a href="https://github.com/coder-xieshijie/dev-skills/releases"><img src="https://img.shields.io/github/v/release/coder-xieshijie/dev-skills?color=e54d5e&label=release" alt="Latest release" /></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-252022" alt="MIT License" /></a>
    <img src="https://img.shields.io/badge/node-%3E%3D24-3c86b8" alt="Node.js >= 24" />
    <a href="https://agentskills.io/specification"><img src="https://img.shields.io/badge/format-Agent%20Skills-6b5e60" alt="Agent Skills format" /></a>
  </p>
  <p>
    <a href="README.md">English</a> · <strong>简体中文</strong>
  </p>
  <p>
    <a href="#开发流程">开发流程</a> ·
    <a href="#skill-列表">Skill 列表</a> ·
    <a href="#安装">安装</a> ·
    <a href="#快速上手">快速上手</a> ·
    <a href="#文档">文档</a> ·
    <a href="#参与贡献">参与贡献</a>
  </p>
</div>

---

`dev-skills` 是一套经过真实生产代码库检验的 9 个 Agent Skills，原生支持 [Claude Code](https://code.claude.com/docs)、[Codex](https://developers.openai.com/codex)、MiniMax Code（**MCode**）以及所有兼容 [Agent Skills 规范](https://agentskills.io/specification) 的编码代理。

你在开头拍板产品决定与验收标准，在合入前审阅 Agent 的决定清单；中间由一个 Owner Agent 连续完成实现、在真实运行的应用中跑通场景取证，再交由**另一家模型家族**在全新会话中独立复核。每条规则背后的工程推理及所依据的 OpenAI、Anthropic 与 Lauren Tan（`pstack`）一手文献，完整记录在 [docs/basis.md](docs/basis.md)。

## 核心原则

- **约束放在两端。** 定义阶段把需要人拍板的决定与验收要求一次定全，并用 SHA-256 哈希冻结；结尾由另一家模型按 `verify.md` 的完成条件独立验真。中间过程交给 Owner 自主推进，不阻塞提问，分歧与取舍统一记入 PR 顶部的决定清单供合入前审阅。
- **检查交给另一家模型。** `spec.md` 与 `verify.md` 的逐条款查漏、交付中的关键决策咨询、代码审查以及最终运行态独立验证，全部在新会话中交由不同家族的模型执行（[跨模型调用](skills/core-spec/references/cross-model.md)），规避同模型盲区与“自己当裁判放水”。
- **查结果，不查过程。** 确定性脚本只卡死两条硬底线：`spec.md` 与 `verify.md` 确为你确认冻结的版本，且最终 PR Head 通过了另一家模型家族的独立验证（`check-delivery.mjs`）。具体执行路径留给说明文字与模型判断。
- **不可逆操作留给你。** 合入主干、强推共享分支、删除共享数据、对外发消息、修改共享环境，一律停下交由你执行。

## 开发流程

每个阶段由专门的 Skill 负责。实线箭头传递冻结产物，虚线箭头标出全程仅有的三处人工介入点。

![图 1 开发流程](diagrams/zh-CN/01-workflow.png)

图 1 开发流程

| 阶段 | Skill | Agent 做什么 | 你做什么 |
|---|---|---|---|
| **A. 仓库准备** | [repo-readiness](skills/repo-readiness/SKILL.md)（[英文指南](docs/repository-readiness.md)） | 让 Agent 能在独立 worktree 中启动、操作并观测你的应用：各入口隔离的控制适配器（`up`、`doctor`、`do`、`down`）、带编号判据的功能地图、场景脚本、冒烟集与 CI 结构门禁。 | 回答代码里查不到的信息（下一个需求、真实用户入口、禁改区域）。每个仓库搭建一次，后续按需扩展。 |
| **B. 定义与冻结** | [core-grill](skills/core-grill/SKILL.md) → [core-spec](skills/core-spec/SKILL.md) | 逐轮追问会改变用户可见结果的决定；对齐相关功能地图并找出会被改动影响的存量场景；编写 `spec.md` 与 `verify.md`（含 `light` 或 `full` 验证档位）；请另一家模型逐条款查漏；计算哈希冻结并开启 Draft PR（GitLab 为 Draft MR）。 | 回答关键问题；确认一次决定汇总；确认一次 `spec.md`、`verify.md` 与验证档位。 |
| **C. 自动交付** | [deliver](skills/deliver/SKILL.md) | 单个 Owner 按里程碑实现并在真实应用中跑通场景与静态检查，完成后统一推送，处理评审意见，再交由另一家模型做最多 3 轮独立运行验证（分支落后时先同步目标分支，排除基线本来就失败的项）。证据留在仓外，直至 CI 全绿可合入。 | 审阅 PR 顶部的决定清单，点击合入。 |

### 三种验证档位

`core-grill` 会在决定汇总中推荐档位，你也可以在开工时直接指定：

| 档位 | 适用范围 | 运行方式 |
|---|---|---|
| **快速档（Quick path）** | 单一功能内的小需求，所有用户可见决定已明确、易于回滚，不涉及跨仓契约、迁移、并发、计费或权限安全。 | 在当前 `core-grill` 会话内直接按汇总中的 3–8 项验收检查完成实现、在应用中实测，请另一家模型只读审 diff，过本地门禁后一次推送成 PR。 |
| **轻档（Light）** | 单一功能内的常规需求（包含仅限于该功能自身 UI、IPC 与运行时层内的持久化、并发或恢复逻辑）。 | `core-spec` 冻结写入 `Verification depth: light`（1 轮查漏，不写 `plan.md`）。`deliver` 跳过开工预判、里程碑子代理检查与前置代码审查，收尾仍执行完整的跨家族独立验证。 |
| **完整档（Full）** | 跨功能行为、共享模块或共享契约、默认启动接线、数据迁移、计费计量、权限安全，或历史上易出回归的改动。 | 维护完整 `plan.md`，执行跨家族开工预判、被依赖里程碑的全新子代理检查、前置跨家族只读代码审查，以及最终跨家族独立运行验证。 |

## Skill 列表

### 开发流程 Skill

| Skill | 触发方式 | 用途 |
|---|---|---|
| [repo-readiness](skills/repo-readiness/SKILL.md) | 手动 | 为仓库搭建 Agent 自验基建：通过契约测试的各入口隔离控制适配器、带判据编号的功能地图、支持反例对账的场景运行器及 CI 结构检查。 |
| [core-grill](skills/core-grill/SKILL.md) | 手动 | 需求起步时逐轮追问改变用户可见结果的决定（重构或瘦身类需求改问范围与预期收益），沉淀领域术语并产出决定汇总；小需求可直走快速档交付。 |
| [core-spec](skills/core-spec/SKILL.md) | 手动 / 自动 | 把讨论收敛为 `spec.md`（决定与约束）和 `verify.md`（验收要求），调另一家模型逐条款查漏，确认后冻结 SHA-256 并开 Draft PR；也可单独产出 `spec.md`。 |
| [deliver](skills/deliver/SKILL.md) | 手动 | 从冻结的 `spec.md` 与 `verify.md`（或 Draft PR 链接）接手，单 Owner 完成实现、应用内场景实测、跨家族独立验证与 CI 跟进，直至 PR 可合入。 |
| [review-rules](skills/review-rules/SKILL.md) | 手动 | 代码审查、设计评审与修复评估复用的五项工程准则：最大复用、最小必要改动、匹配复杂性、可扩展性与清晰责任边界。 |
| [explain-as-fool](skills/explain-as-fool/SKILL.md) | 手动 / 自动 | 从具体场景出发，用直白字面语言向零背景读者讲清复杂机制、故障或设计取舍；各流程 Skill 复用其汇报表达规范。 |

### 独立与底座 Skill

| Skill | 触发方式 | 用途 |
|---|---|---|
| [cross-review](skills/cross-review/SKILL.md) | 手动 | 对任意 PR、分支或提交区间发起对抗式交叉审查：全新子代理与另一家模型在各自隔离 worktree 中独立评审并互相质证，收敛出经核实的 `findings.tsv` 台账（支持按问题逐 commit 自动修复）。 |
| [agent-prompt-rules](skills/agent-prompt-rules/SKILL.md) | 手动 | 编写与审计 Agent 提示词、多代理流水线、`SKILL.md` 及 `AGENTS.md` / `CLAUDE.md` 指令文件的规则库，每条规则均链接至 Anthropic 与 OpenAI 官方文档逐字摘录。 |
| [tech-diagram](skills/tech-diagram/SKILL.md) | 手动 | 先规划文档图集，再按给定出处绘制技术与定量图解：覆盖 **56 种视觉图型**与 **4 套确定性风格**（默认 `handdrawn-v2` 圆角工程笔手绘、`editorial` 圆角社论矢量 SVG、`semantic` 9 角色莫兰迪语义 SVG、`handdrawn` 经典衬线手绘本），输出可编辑 `.html` 与经 `render.mjs` 布局机检的高清 `.png`。 |

## 环境前提

- **两家模型家族的 CLI。** 已安装并登录至少两个不同模型家族的 CLI——默认为 [Claude Code](https://code.claude.com/docs)（`claude`）与 [Codex](https://developers.openai.com/codex)（`codex`），其他能运行不同家族模型并将回复写入文件的 CLI 同样可用（[跨模型调用](skills/core-spec/references/cross-model.md)）。也可在 **MCode** 中开展主会话工作，跨模型检查会自动路由至不同家族的 CLI。
- **Node.js >= 24**、**git**，以及代码托管平台 CLI（GitHub 用 `gh`，GitLab 用 `glab`）。使用 `tech-diagram` 渲染 PNG 时本机需安装 **Google Chrome** 或 **Chromium**。
- **可由 Agent 驱动的应用**（跑完整 `core-spec` → `deliver` 应用内验证闭环时需先用 [repo-readiness](skills/repo-readiness/SKILL.md) 每个仓库搭一次）。`cross-review`、`tech-diagram`、`agent-prompt-rules`、`review-rules`、`explain-as-fool` 等独立 Skill 在任何仓库均可即装即用。

## 安装

在 Claude Code 与 Codex 中，`core-spec` 与 `explain-as-fool` 同时支持手动调用与按需自动触发；其余 Skill 默认仅手动触发，避免占用日常上下文描述预算。（MCode 目前会按描述自动匹配加载，建议直接按名称调用以明确指定。）

### Claude Code（插件安装）

```bash
claude plugin marketplace add coder-xieshijie/dev-skills
claude plugin install dev-skills@dev-skills
```

在交互会话内等价于 `/plugin marketplace add coder-xieshijie/dev-skills` 与 `/plugin install dev-skills@dev-skills`。插件命令带命名空间，如 `/dev-skills:core-grill`、`/dev-skills:tech-diagram`。

- **更新：** `claude plugin marketplace update dev-skills && claude plugin update dev-skills@dev-skills`（Claude Code 按 [.claude-plugin/plugin.json](.claude-plugin/plugin.json) 中的版本号锁定已装插件）。
- **卸载：** `claude plugin uninstall dev-skills@dev-skills && claude plugin marketplace remove dev-skills`。

### Codex（插件安装）

```bash
codex plugin marketplace add coder-xieshijie/dev-skills
codex plugin add dev-skills@dev-skills
```

调用写作 `$dev-skills:core-grill`、`$dev-skills:tech-diagram` 等。

- **更新：** `codex plugin marketplace upgrade dev-skills`。
- **卸载：** `codex plugin remove dev-skills@dev-skills && codex plugin marketplace remove dev-skills`。

### MiniMax Code / MCode（从 Git 导入插件）

打开桌面端 **插件（Plugins）→ 创建（Create）→ 从 Git 仓库导入（Import from a Git repository）**，粘贴 `https://github.com/coder-xieshijie/dev-skills`，依次点击 **Preview** 与 **Import**。调用写作 `/dev-skills:core-grill`、`/dev-skills:tech-diagram` 等。

### 克隆并排软链（适用于修改 Skill 或其他兼容 Agent Skills 的客户端）

各 Skill 之间通过相对路径互相引用（例如 `deliver` 读取 `../core-spec/references/cross-model.md`），请将全部目录并排软链：

```bash
git clone https://github.com/coder-xieshijie/dev-skills.git
mkdir -p ~/.agents/skills ~/.claude/skills
for s in dev-skills/skills/*/; do
  ln -sfn "$PWD/$s" ~/.agents/skills/"$(basename "$s")"
  ln -sfn ~/.agents/skills/"$(basename "$s")" ~/.claude/skills/"$(basename "$s")"
done
```

软链安装不带命名空间（直接调用 `/core-grill` 或 `$core-grill`）。插件安装与软链安装二选一，同时启用会让每个 Skill 重复出现两次。

## 快速上手

### 端到端交付一个需求

在目标仓库首个需求开始前运行一次阶段 A：

```text
/dev-skills:repo-readiness 下一个需求是 <需求链接或描述>
```

随后按三步完成每个需求（Codex 中把 `/dev-skills:` 换为 `$dev-skills:`）：

```text
# 1. 澄清关键决定（可在末尾附“走快速档”“走轻档”或“走完整档”）
/dev-skills:core-grill 需求是 <链接或原文>，需求文档放 docs/specs/<feature>/

# 2. 跨家族查漏、冻结 spec.md 与 verify.md 并开启 Draft PR
/dev-skills:core-spec 依据决定汇总写 spec.md 和 verify.md

# 3. 单 Owner 实现、应用内跑场景、跨家族独立验真并跟进 CI 至可合入
/dev-skills:deliver 接手 <Draft PR 链接>
```

默认情况下，追问、决定汇总与 `spec.md` 跟随你提问使用的语言，`verify.md`、`plan.md`、决定清单与 PR 描述跟随 `spec.md` 的语言。

### 单独使用独立工具 Skill

```text
# 双模型交叉审查一个 PR 或分支并输出核实台账
/dev-skills:cross-review 交叉审查 PR #42

# 绘制经过自动排版机检的技术架构图或定量图表
/dev-skills:tech-diagram 按 src/runtime/ 真实代码绘制架构图到 docs/figures/01-runtime.png

# 对照官方一手指南审查或精简 AGENTS.md / SKILL.md
/dev-skills:agent-prompt-rules 审查当前仓库的 AGENTS.md
```

## 文档

- [流程为什么设计成这样（英文）](docs/basis.md) — OpenAI、Anthropic 与 Lauren Tan（`pstack`）三方来源的共识、分歧，以及 `core-grill`、`core-spec`、`deliver` 逐条规则的依据。
- [仓库准备指南：阶段 A（英文）](docs/repository-readiness.md) — 如何把现有应用改造成可由 Agent 驱动验证的状态，附[填空模板](docs/templates/)与[脱敏功能地图示例](docs/examples/feature-map-example.md)。
- [技术图解视觉参考（英文）](docs/tech-diagram-visual-references.md) — 系统架构与定量图表的公开视觉范式与重绘示例。
- [中英术语表](docs/glossary.md) — Skill 使用的核心术语及中文对照。
- [更新日志（英文）](CHANGELOG.md) — 遵循 Keep a Changelog 与语义化版本规范的发版记录。

### 目录结构

```text
dev-skills/
├── .claude-plugin/          # 插件与 Marketplace 清单（Claude Code / Codex / MCode）
├── assets/                  # 仓库与插件品牌图标（SVG 矢量源 + 1024×1024 PNG）
├── diagrams/                # 中英工作流图解（HTML 源文件 + 经布局机检的 PNG）
├── docs/                    # 理论依据、阶段 A 指南、图解参考与术语表
├── scripts/                 # 全仓 Markdown 相对链接与锚点校验门禁
└── skills/                  # 9 个自包含 Agent Skills（SKILL.md + scripts/references/assets）
```

## 参与贡献

在本地一键运行与 CI 完全一致的零依赖检查套件（需 Node.js >= 24）：

```bash
npm run check
```

反馈 Skill 行为偏差或安装问题请提交 [Issues](https://github.com/coder-xieshijie/dev-skills/issues/new/choose)，提问与改进讨论请前往 [Discussions](https://github.com/coder-xieshijie/dev-skills/discussions)。修改规范见 [CONTRIBUTING.md](CONTRIBUTING.md)，安全漏洞上报见 [SECURITY.md](SECURITY.md)。

## 许可

采用 [MIT 许可证](LICENSE) 开源。第三方代码改编声明与厂商公开文档摘录说明见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。
