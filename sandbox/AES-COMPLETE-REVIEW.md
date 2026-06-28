# AES (AI Engineering Standard) — Complete Review Document

> 本文档用于提交给各 AI 模型（ChatGPT、Claude、DeepSeek、Qwen 等）审核，收集改进建议后决定是否发布 v1.0.0。

---

## 1. 项目概述

**AES (AI Engineering Standard)** 是一个模型无关的 AI 原生软件工程框架。目标是让多个 AI 系统能以专业化角色协作，遵循标准化的工程流程交付软件。

**核心原则：**
1. **Standard First** — 工程标准优先于 AI 能力
2. **Workflow Driven** — 所有工作必须遵循已审批的工作流
3. **Contract First** — 每个交付物必须符合显式定义的 Contract
4. **Single Responsibility** — 每个文档/工作流/角色/合约有唯一职责
5. **Role Separation** — 业务决策、架构决策、实现决策由不同角色处理
6. **Model Agnostic** — 框架不得依赖任何特定 AI 模型
7. **Explicit Decisions** — 工程决策必须文档化
8. **No Silent Assumptions** — AI 不得在不披露的情况下发明缺失需求
9. **Continuous Validation** — 标准必须通过真实项目验证
10. **Automation Ready** — 每个工作流应可最终自动化
11. **Appropriate Detail** — 详细到消除歧义，但不过度包含下游决策
12. **Traceability** — 每个需求、决策和假设必须可追溯到其来源

---

## 2. 版本历史

| 版本 | 主题 | 核心交付 |
|:----:|------|----------|
| v0.2.0 | Engineering Baseline | 初始结构、Constitution、PM/Architect/Developer 角色、PRD/Architecture/Task 合同和模板、Feature 工作流、首次 login-feature 验证 |
| v0.3.0 | Foundation Hardening | Constitution Draft→Active（12 条原则）、PRD Contract 重写（15 章节）、PRD Template 对齐、PM 角色边界澄清、PM Self Review 门禁、Release Engineering 标准、6 个 Playbooks 填充、ROADMAP 创建 |
| v0.4.0 | Rules & Agent Ecosystem | 三层 Rules 系统（8 个规则文件）、Rule Priority（P0-P7）、4 个新角色（Reviewer/Security Engineer/QA/Doc Engineer）、AGENTS.md、Feature 工作流 10 步 6 门禁、Architecture Contract/Template 升级 |
| v0.5.0 | Memory & Orchestration Foundation | ADR 系统（7 条记录）、Task Contract v0.5.0（14 章节）、Cross-Feature Security Check、Bug Fix/Refactor/Hotfix 工作流、MEMORY.md、Orchestration 协议、Cross-Model Validation 协议 |
| v0.6.0 | Automation & Verification | Contract JSON Schema（PRD/Task/Architecture）、Cross-Harness Review 协议、Pre-commit Hooks（5 项检查）、CI Integration（GitHub Actions 模板） |
| v0.7.0 | Skills & Production Bridge | Tier 3 Skills（3 个 Skill）、合同对齐（review.md+test-report.md→v0.5.0）、跨模型验证执行、第三个验证项目（Notes API）、Refactor/Hotfix/Release 工作流验证 |
| v0.8.0 | Multi-Tech-Stack Validation | PowerShell 验证（7/7 测试通过）、Python 验证（7/7 测试通过）、多技术栈验证完成（Node.js+PowerShell+Python） |

---

## 3. 框架架构

### 3.1 分层架构

```
第 1 层: Project（业务项目）
第 2 层: Workflow（软件开发生命周期定义）
第 3 层: Role（角色职责定义）
第 4 层: Rules（工程标准，所有角色共享）
第 5 层: Provider（模型提供商，可替换）
```

### 3.2 三层规则系统

| 层级 | 类型 | 激活方式 | 示例 |
|:----:|------|----------|------|
| Tier 1 | Mandates | Always-on（每会话） | Security、Code Completion、Logging |
| Tier 2 | Principles | Contextual（相关时） | Architecture、Testing、Git、Documentation |
| Tier 3 | Skills | On-demand（按需） | project-bootstrap、nodejs-backend、validation-runner |

**规则优先级：** P0 (Security) > P1 (Safety) > P2 (Observability) > P3 (Testability) > P4 (Maintainability) > P5 (Consistency) > P6 (Performance) > P7 (Brevity)

### 3.3 角色（7 个）

| 角色 | 缩写 | 工作流步骤 |
|------|:----:|:----------:|
| Product Manager | PM | 1-3（需求分析、PRD、自审） |
| Architect | ARCH | 4-5（架构设计、任务分解） |
| Backend Developer | DEV | 6（实现） |
| Reviewer | REV | 7（代码审查） |
| Security Engineer | SEC | 8（安全审查） |
| QA | QA | 9（测试） |
| Documentation Engineer | DOC | 10（发布） |

### 3.4 合同（6 个，全部 v0.5.0+）

| 合同 | 章节 | 关键特性 |
|------|:----:|----------|
| PRD Contract | 15 | Must Include/Must NOT Include、Handoff Checklist、Quality Gates |
| Architecture Contract | 14 | PRD Traceability Check、Quality Gates |
| Task Contract | 14 | Implementation Checklist、Handoff Checklist、Definition of Done |
| Review Contract | 5 | Finding 分类、Severity 定义、Quality Gates |
| Test Report Contract | 8 | AC 验证矩阵、Defect 跟踪、Release Recommendation |
| Release Contract | 8 | 发布元数据、Migration Notes、Rollback Plan |

### 3.5 工作流（5 个）

| 工作流 | 步骤 | 门禁 | 描述 |
|--------|:----:|:----:|------|
| Feature | 10 | 6 | 完整功能开发（需求→发布） |
| Bug Fix | 9 | 5 | 按严重程度分级修复 |
| Refactor | 7 | 4 | 零行为变化重构 |
| Hotfix | 7 | 6 | Critical-only 快速修复 |
| Release | 8 | 3 | 发布文档 + Final Audit + Git Tag |

### 3.6 其他组件

| 组件 | 位置 | 说明 |
|------|------|------|
| ADR 系统 | .ai/docs/DECISIONS.md | 7 条架构决策记录（ADR-0001 至 ADR-0007） |
| JSON Schema | .ai/schemas/ | PRD、Task、Architecture 三个 Schema |
| Pre-commit 钩子 | .githooks/ | 5 项检查（命名、大小、console.log、密钥、TODO） |
| CI 模板 | .ai/ci/ | GitHub Actions 4-job 工作流 |
| MEMORY.md | 根目录 | 6 种事实类型，Frontmatter 格式 |
| Skills | .ai/skills/ | 3 个 Skill（project-bootstrap、nodejs-backend、validation-runner） |

---

## 4. 验证项目

| 项目 | 验证版本 | 技术栈 | 工作流 | 结果 |
|------|:--------:|:------:|:------:|:----:|
| login-feature | v0.2.0 | — | Feature | ✅ 首次端到端验证 |
| password-reset | v0.4.0 | Node.js/TS | Feature（10 步 6 门禁） | ✅ 所有门禁通过 |
| console-log-fix | v0.5.0 | Node.js/TS | Bug Fix（9 步） | ✅ 20/20 测试通过 |
| schema-validation | v0.6.0 | — | JSON Schema 合规 | ✅ 15/15 + 14/14 + 14/14 |
| cross-model-validation | v0.7.0 | — | 跨模型验证 | ✅ DeepSeek vs Qwen-Max |
| notes-api | v0.7.0 | Node.js/TS | Feature（10 步） | ✅ 9/9 测试通过 |
| notes-api-refactor | v0.7.0 | Node.js/TS | Refactor（7 步） | ✅ 9/9 测试通过 |
| notes-api-hotfix | v0.7.0 | Node.js/TS | Hotfix（7 步） | ✅ 9/9 测试通过 |
| notes-api-release | v0.7.0 | Node.js/TS | Release（8 步） | ✅ Tag: notes-api-v1.0.0 |
| powershell-utils | v0.8.0 | PowerShell | Feature | ✅ 7/7 测试通过 |
| **python-todo** | **v0.8.0** | **Python** | **Feature** | **✅ 7/7 测试通过** |

---

## 5. 跨模型验证（DeepSeek vs Qwen-Max）

在 v0.6.0 Sprint 2 和 v0.7.0 Sprint 3 中，执行了真实的跨模型验证：

### 5.1 Cross-Harness Review（代码审查对比）

同一段代码（email-service.ts + logger.ts），三个独立模型审查：

| 模型 | 发现数 | 侧重方向 |
|:----:|:------:|----------|
| DeepSeek（Codex） | 2 | 消息结构、测试完整性 |
| Qwen-Max（百炼 API） | 6 | 安全、边界条件 |
| Claude（模拟） | 3 | 边界条件、安全性 |

**关键发现：11 个发现，零重叠。** 每个模型发现了其他模型未注意到的问题。

### 5.2 Cross-Model Validation（任务定义对比）

同一需求（"Add a health check endpoint"），两个模型分别输出 Task Description + Acceptance Criteria：

| 对比维度 | 结果 |
|----------|:----:|
| 结构合规 | ✅ 均为 3 段式（Description + Technical Requirements + ACs） |
| 信息完整度 | ✅ 均覆盖核心信息 |
| 决策对齐 | ✅ 核心决策一致（无认证、JSON 格式） |
| 发现数量 | ✅ 均为 3 个 AC |

---

## 6. 多技术栈验证

| 技术栈 | 项目 | 测试框架 | 测试数 | 结果 |
|--------|------|----------|:------:|:----:|
| Node.js + TypeScript | Notes API | Vitest | 9 | ✅ |
| PowerShell | String Utils | 内置断言 | 7 | ✅ |
| **Python** | **Todo CLI** | **pytest** | **7** | **✅** |

所有三个技术栈使用了相同的 AES 合同（PRD Contract、Architecture Contract、Task Contract），无需修改。

---

## 7. v1.0.0 准入条件评估

| 条件 | 要求 | 当前状态 | 证据 |
|------|:----:|:--------:|------|
| 核心角色定义并验证 | 7/7 | ✅ 完成 | PM、Architect、Developer、Reviewer、Security Engineer、QA、Documentation Engineer 全部定义 |
| 核心工作流定义并验证 | 5/5 | ✅ 完成 | Feature（login-feature/password-reset/notes-api）、Bug Fix（console-log-fix）、Refactor（notes-api-refactor）、Hotfix（notes-api-hotfix）、Release（notes-api-release） |
| 至少 3 个完整项目 | 3 | ✅ 完成 | login-feature + password-reset + notes-api |
| 跨模型验证完成 | ✅ | ✅ 完成 | DeepSeek（Codex）vs Qwen-Max（百炼 API 真实调用），所有对比维度通过 |
| 多技术栈验证 | 2+ | ✅ 完成 | Node.js/TypeScript + PowerShell + Python |
| 连续 2+ 版本无重大合同变更 | 2 | ✅ 完成 | v0.6.0 → v0.7.0 → v0.8.0，合同结构无重大变更 |

---

## 8. 请求审核的重点

请在以下方面提供建议：

1. **架构完整性** — 框架架构是否存在重大遗漏？还需要哪些角色、合同或工作流？
2. **验证充分性** — 验证项目是否足以证明框架可用？还缺少哪些场景？
3. **模型无关性** — 跨模型验证是否充分？DeepSeek vs Qwen-Max 的对比是否足够？
4. **实践可用性** — 非工程师用户能否用 AES 完成一个真实项目？最大的使用障碍是什么？
5. **v1.0.0 准备度** — 基于以上信息，是否应该发布 v1.0.0？还是需要先解决某些问题？
6. **改进建议** — 任何你认为可以改进的地方。

---

## 9. 文件结构总览

```
AGENTS.md                    — AI 智能体入口
CHANGELOG.md                 — 发布历史
CLAUDE.md                    — Claude 入口
DECISIONS.md                 — ADR 快速参考
LICENSE                      — 许可证
MEMORY.md                    — 结构化记忆系统
README.md                    — 快速开始
RELEASE_STRATEGY.md          — 发布策略
ROADMAP.md                   — 路线图
ROADMAP_DETAIL.md            — 详细路线图
VERSION                      — 版本号

.ai/
    ci/github-actions.yml     — CI 工作流模板
    contracts/*.md            — 6 个合同
    docs/                     — 架构文档、Constitution、AI-HANDOFF、DECISIONS
    playbooks/*.md            — 6 个 Playbook
    roles/*.md                — 7 个角色定义
    rules/*.md                — 8 个规则文件
    schemas/*.json            — 3 个 JSON Schema
    skills/*.md              — 3 个 Skill
    templates/*.md            — 3 个模板
    workflows/*.md            — 5 个工作流

.githooks/
    pre-commit                — 预提交钩子（bash 包装器）
    pre-commit.ps1            — 预提交钩子（PowerShell 实现）

sandbox/                      — 验证项目目录
    login-feature/            — v0.2.0 验证
    password-reset/           — v0.4.0 验证
    console-log-fix/          — v0.5.0 Bug Fix 验证
    schema-validation/        — v0.6.0 JSON Schema 验证
    cross-model-validation/   — v0.7.0 跨模型验证
    notes-api/                — v0.7.0 第 3 个完整项目
    notes-api-refactor/       — v0.7.0 Refactor+Hotfix 验证
    powershell-utils/         — v0.8.0 PowerShell 验证
    python-todo/              — v0.8.0 Python 验证（最新）

.memory/                      — 记忆事实存储
    context/                  — 会话上下文
    lessons/                  — 经验教训

validation/                   — 验证报告
    AES-Change-Log.md
    login-feature-report.md
    password-reset-report.md
