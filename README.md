<p align="center">
  <img src="assets/branding/dsh-banner-zh-CN.webp" alt="DSH Skills Manager" width="100%">
</p>

<div align="center">

# DSH Skills Manager

  **统一管理Local与Project skills，从 GitHub Install、PreviewUpdate并备份回退**

  [Simplified Chinese](README.zh-CN.md) · [English](README.en.md) · [Daily本語](README.ja.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Português](README.pt.md)

  [UpdateDaily志](CHANGELOG.zh-CN.md) · [On源protocol](LICENSE)

  [![License：Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](LICENSE)
  [![npm package](https://img.shields.io/npm/v/%40michengai%2Fdsh-skills-manager.svg?label=npm%20package)](https://www.npmjs.com/package/@michengai/dsh-skills-manager)
  [![npm downloads量](https://img.shields.io/npm/dt/%40michengai%2Fdsh-skills-manager.svg?label=npm%20%E4%B8%8B%E8%BD%BD%E9%87%8F)](https://www.npmjs.com/package/@michengai/dsh-skills-manager)
  [![DSH Web Plugin](https://img.shields.io/badge/DSH%20Web-Plugin-0f766e.svg)](https://github.com/MichengAI/dsh-skills-manager)
  [![DSH 支持至 0.2.2-rc.3](https://img.shields.io/badge/DSH-%E6%94%AF%E6%8C%81%E8%87%B3%200.2.2--rc.3-2563eb.svg)](#Install)
</div>

> DSH Skills Manager yes社区维护的 DeepSeek Harness（DSH）插件，并非 DeepSeek AI 官方产品。

## 功能Overview

把散落在Local和Projects中的Skills集中到 DSH，none需在More个 Agent 目录间来回查找。

- **More视图集中管理**：提供「Global skills」、「Project skills」、「发现」与「Trash」四大Workspace视图，支持Search、Status筛选与Source折叠。
- **按SourceRepository浏览**：可切换目录或Repository视图，依据Install record、锁Document和Skill metadata识别Source；没有可靠Source的SkillsDisplay为「SourceUnknown」。
- **广泛的生态兼容**：覆盖 DSH、Shared Agent、Codex、Claude Code、Copilot、Cursor、Google Antigravity、Windsurf、Qoder、Trae and 20+ Tools与 CLI 环境，统一管理且不侵入第三方Document。
- **CategoryConsolidated与拖拽归类**：支持在各Source内CreateCategoryDocument夹、拖拽Skills卡片归类Sort、批量AddSkills，并支持Category级一键启停。Category元Data独立Save，不改动物理Document。
- **公共市场与Repository订阅**：Built-in「发现」中心，一站式浏览 ClawHub 热门榜单与 skills.sh Skills市场，支持公On GitHub Repository订阅、增量Update检测与版本备份回退。
- **Create与自由Import**：StartSkills，或Import ZIP、Document夹与 `SKILL.md`，可精准written to用户Global目录或Specific workspaceProjects目录。
- **宽屏阅读与Body复制**：760px 宽屏自适应Details弹窗，等宽Font代码高亮Layout，支持垂直自由拉伸与一键复制 Markdown Body。
- **Trash与防误删保障**：DSH SkillsDeleted后优先移入Trash，支持完整保留Install身份与Update历史的安全Restore。
- **CustomSource目录**：外部 Agent Source可以在Panel里改读取Location，不移动任何Document；DSH 与Shared Agent 仍由宿主配置。
- **Skills Token 成本估算与实时汇总**：在Skills列表中直观展示Description近似 Token 徽标，并在Status栏实时统计随目录常驻System提示词的 Token 总On销；精准区分Manual onlyCalls、Disabled与ShadowedSkills，Details弹窗提供Description与Body的完整split与加载说明。

## 界面Preview

Global skills：

![Global skills管理界面](assets/screenshots/skills-manager-v2-preview.webp)

Project skills：

![Project skills管理界面](assets/screenshots/project-skills.webp)

SkillsRepository与发现：

![SkillsRepository浏览与Install](assets/screenshots/skill-repositories.webp)

*截图展示核心功能Panel，包含Global skills、Project skills与Skills发现Repository。采用none损 WebP 格式。*

## Install

需要Installed并能in order运行 DeepSeek Harness。以下命令使用 `web` profile，请按实际环境Replace。

插件Install支持 npm registry、本地构建的 `.tgz` 包和 GitHub。GitHub 与 npm 都包含可直接运行的 `lib`。改动源码后，提交前请先运行构建。

### 让 Agent 帮yourInstall

把这段话发给能够操作Local终端的 Agent：

```text
请把 @michengai/dsh-skills-manager 最新版Install到我的 DSH web profile，使用官方 npm 源，Install后Confirmactive并告诉我如何重新加载。
```

### ManualInstall

```powershell
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$OutputEncoding = [System.Text.Encoding]::UTF8
dsh plugin --profile web add @michengai/dsh-skills-manager@latest --registry=https://registry.npmjs.org/
```

Install后重启 DSH 并Refresh页面，Open「设置 → Skills」即可使用。如需Update，请在宿主插件管理中Update，或Run AgainInstall命令。

- `1.4.7` 已验证兼容 DeepSeek Harness `0.2.0-rc.1`、`0.2.0-rc.2`、`0.2.1-rc.1`、`0.2.1-rc.2`、`0.2.1-rc.3`、`0.2.1-rc.4`、`0.2.1-rc.5`、`0.2.2-rc.1`、`0.2.2-rc.2`、`0.2.2-rc.3`。
- 宿主支持Scope：DeepSeek Harness `0.2.x` 全系列（`>=0.2.0-rc.1 <0.3.0-0`），Automatic支持后续All 0.2.x RC 版本，同代宿主升级none需Duplicate等待发版。早期版本与 `0.3.0` 代际破坏性Update由版本门拦截。仍在使用 `0.1.x` 的，请Install插件 `1.1.23`，不要装 `@latest`。
- **反向代理部署**：支持将 DSH 部署在带路径前缀的反向代理后面（如 `/app/dsh/`），插件 API 统一Automatic按页面基址（`document.baseURI`）相对解析。

## 插件配置与可选OnOff

插件遵循 DSH 官方扩展配置规范，配置项位于：
> **主界面侧边栏「插件」→ 点击 `Skills Manager` Details页**（对应宿主 `plugins.bundle.config` 槽位）。

此处提供原生配置项：

### 1. Sidebar entry (`sidebarEntry`)
- **默认Status**：Close（`false`）
- **功能说明**：在宿主左侧主导航栏的「插件」下方增加常驻的 **「Skills」** Icon入口。
- **active效果**：
  - Turn on后，在侧边栏点击即可直达Skills管理中心，并在主Workspace以 **960px 居中版心**（对齐官方插件管理与市场规范）展On完整大Panel，彻底告别在设置弹窗狭窄视口内滚动的局限；
  - Close后安全注销侧栏槽位；
  - none论yesnoTurn on侧栏入口，DSH 原有的「设置 → Skills」入口始终保留，两处界面Data与Status 100% 实时同步。


## 使用指南

| 核心操作 | 操作方式 |
| --- | --- |
| **RetrievalSkills** | 切换「Global skills」或「Project skills」页签，按Source分Group折叠/展On，或使用TopSearch框与Status筛选器。 |
| **阅读Skills** | 点击Skills行右侧「viewDetails」，In 760px 宽屏弹窗中阅读 `SKILL.md` Body及Diagnostics信息，支持一键「复制Body」。 |
| **控制启停** | 点击Skills行右侧OnOff，切换其In DSH 中的CallsStatus；仅影响 DSH 智能体Run，绝不改动第三方源Document。 |
| **更换外部Source目录** | 点击顶栏 ➕ 菜单中的「Source目录…」或在Source行点「EditedSkills目录」，Input或浏览目录后Save；「Restore默认」回到默认Location。只改本插件读哪里，不移动Document，外部Source仍Read-only。 |
| **ConsolidatedCategory与Sort** | 在Source内点「StartCategory」，拖拽抓手（`⋮⋮`）跨Category移动或调整Skills顺序；OnOffCategory可整Group启停其成员Skills。 |
| **Create与Import** | 点击顶栏 ➕ 菜单中的「Create skill…」或「Import skill…」，并排选择written toGoal（User directory或RegisteredWorkspaceProjects目录），SystemAutomatic核对安全路径。 |
| **发现与Install** | 切换到「发现」页签，浏览 ClawHub 热榜或Search skills.sh 目录，或点击「AddRepository」订阅公On GitHub Repository。 |
| **RepositorySkillsUpdate** | 点击「Refresh」，再点击「viewUpdate」PreviewDocument Diff 差异，Confirm后AutomaticCreate本地备份并completedUpdate。 |
| **版本回退** | 对存在备份的Skills点击「Restore上一版」，Preview差异并ConfirmRestore。 |
| **回收与防误删** | Deleted的 DSH SkillsAutomatic进入「Trash」，可随时完整Restore或永久Deleted。 |

### 按SourceRepository分Group

Skills列表可在默认的「按Source目录」和「按SourceRepository」之间切换。Repository视图按Source目录、Repository、Repository内目录展示Skills；不能ConfirmSource的SkillsDisplay为「SourceUnknown」。Source依writes读取本插件Install record、目录锁Document和Skill metadata，不根据目录名猜测。

Repository视图只改变浏览方式，不移动SkillsDocument；Skills启停、Details等操作仍可使用。CreateCategory、调整归类和拖拽Sort请切回Source目录视图。

### Skills管理四大板块

1. **Global skills（Global Skills）**
   - 集中展示当前电脑上所有 Agent 目录下的Global skills（跨Projects通用）。
   - 支持按Source启停、按CategoryGroup织；当不同Source存在同名Skills时，Automatic遵循优先级遮盖并给出Source提示。
2. **Project skills（Project Skills）**
   - Top下拉选择当前 DSH Registered的Workspace目录，下方展示该Projects所属的 Agent Skills。
   - 仅扫描并管理所选Workspace；Projects级同名Skills优于Global副本active。
3. **发现（Discover）**
   - **公共市场**：集成 ClawHub 热门downloads榜与 skills.sh 全球SkillsStore，InputOff键字即可Retrieval全球On源Skills，一键completedMore副本Install；
   - **GitHub Repository订阅**：Input GitHub Repository URL，整仓扫描Skills清单，支持增量版本比对、本地Edited保护与Update备份。
4. **Trash（Trash）**
   - 存放从 DSH 或Shared Agent Source中Deleted的Skills副本，保留原始Installation destination与links信息。
   - 误删Skills可一键Restore回原目录，彻底杜绝意外丢失。

### Skills命名与 Frontmatter 规范

DeepSeek Harness 宿主加载机制对Skills标识符遵循规范命名约束：
- **Name格式**：宿主严格要求SkillsName必须为 ASCII 小写字母、数字与连字符构成的 kebab-case 格式（如 `my-custom-skill`）；
- **ChineseSkills目录自救**：您的SkillsDocument夹Name可以Continue使用直观的Chinese name（如 `文案Layout/`），只需在其 `SKILL.md` 的 YAML frontmatter 中显式声明合法的英文 `name` 即可被宿主in order加载和Calls：
  ```markdown
  ---
  name: copy-formatting-helper
  description: 微信公众号与MorePlatform文案Layout辅助Tools
  ---

  # SkillsBodycontent...
  ```
- **界面智能Diagnostics**：若本地存在缺Less英文 `name` 的纯ChineseSkills，管理器会在界面明确给出「宿主不支持此SkillsName格式，none法Enable」的Diagnostics指引，并允许disableClear历史脏Records。

### Repository与Install边界

- Repository区「Refresh」仅检查已订阅SkillsRepositorycontentUpdate，不Automatic覆盖本地；如需Update插件自身，请在宿主插件管理中Update或RunInstall命令。
- RepositoryInstall可以written toUser directory下的 DSH skills 或Shared Agent（`~/.agents/skills`，可用 `DSH_AGENTS_HOME` 覆盖），也可以written toRegisteredWorkspace的 `<Projects根>/.dsh/skills`。选择器Display实际配置路径，并禁用不安全路径；缺Less的目录仅在ConfirmInstall后Create。不能Install到 Codex、Claude 等Other Agent 目录。
- 所有RepositorySource统一走 Git 按需检出：只downloads包含 `SKILL.md` 的Skills目录，Repository首页配图等noneOffcontent不参与downloads（指定子目录可进一步缩小Scope）；Local没有可用 Git 时none法AddRepository，会直接提示先Install Git。
- Update前检测本地Edited，覆盖必须明确Confirm；历史备份不AutomaticClear，可随时Restore上一版。

## 支持的 Agent 目录

`~` 表示用户主目录，`<project>` 表示RegisteredWorkspace的Projects根。表中为默认路径；设置了对应环境变量时，以配置为准。环境变量覆盖对应 Agent 的主根目录，插件会在其目录下扫描 `skills` Document夹（即 `<环境变量值>/skills`）。

| Source | Global目录 | 环境变量 | Projects目录 |
| --- | --- | --- | --- |
| <img src="assets/brands/dsh.png" width="16" height="16" alt="DSH" valign="middle"> DSH | `~/.dsh/skills` | `DSH_HOME` | `<project>/.dsh/skills` |
| <img src="assets/brands/agents.svg" width="16" height="16" alt="Shared Agent" valign="middle"> Shared Agent | `~/.agents/skills` | `DSH_AGENTS_HOME` | `<project>/.agents/skills` |
| <img src="assets/brands/cc-switch.png" width="16" height="16" alt="CC Switch" valign="middle"> CC Switch | `~/.cc-switch/skills` | — | — |
| <img src="assets/brands/codex.svg" width="16" height="16" alt="Codex" valign="middle"> Codex | `~/.codex/skills` | `DSH_CODEX_HOME` | `<project>/.codex/skills` |
| <img src="assets/brands/claude.svg" width="16" height="16" alt="Claude Code" valign="middle"> Claude Code | `~/.claude/skills` | `DSH_CLAUDE_HOME` | `<project>/.claude/skills` |
| <img src="assets/brands/gemini.svg" width="16" height="16" alt="Gemini" valign="middle"> Gemini | `~/.gemini/skills` | `DSH_GEMINI_HOME` | `<project>/.gemini/skills` |
| <img src="assets/brands/opencode.svg" width="16" height="16" alt="OpenCode" valign="middle"> OpenCode | `~/.config/opencode/skills` | `DSH_OPENCODE_HOME` | `<project>/.opencode/skills` |
| <img src="assets/brands/cursor.svg" width="16" height="16" alt="Cursor" valign="middle"> Cursor | `~/.cursor/skills` | `DSH_CURSOR_HOME` | `<project>/.cursor/skills` |
| <img src="assets/brands/copilot.svg" width="16" height="16" alt="Copilot" valign="middle"> Copilot | `~/.copilot/skills` | `DSH_COPILOT_HOME` | `<project>/.github/skills` |
| <img src="assets/brands/windsurf.svg" width="16" height="16" alt="Windsurf" valign="middle"> Windsurf | `~/.codeium/windsurf/skills`<br>`~/.windsurf/skills` | `DSH_WINDSURF_HOME`<br>`DSH_WINDSURF_USER_HOME` | `<project>/.windsurf/skills` |
| <img src="assets/brands/trae.svg" width="16" height="16" alt="Trae" valign="middle"> Trae | `~/.trae/skills` | `DSH_TRAE_HOME` | `<project>/.trae/skills` |
| <img src="assets/brands/trae.svg" width="16" height="16" alt="Trae CN" valign="middle"> Trae CN | `~/.trae-cn/skills` | `DSH_TRAE_CN_HOME` | `<project>/.trae-cn/skills` |
| <img src="assets/brands/openclaw.svg" width="16" height="16" alt="OpenClaw" valign="middle"> OpenClaw / Clawdbot | `~/.openclaw/skills`<br>`~/.clawdbot/skills` | `DSH_OPENCLAW_HOME`<br>`DSH_CLAWDBOT_HOME` | — |
| <img src="assets/brands/roo.svg" width="16" height="16" alt="Roo" valign="middle"> Roo | `~/.roo/skills` | `DSH_ROO_HOME` | `<project>/.roo/skills` |
| <img src="assets/brands/codebuddy.svg" width="16" height="16" alt="CodeBuddy" valign="middle"> CodeBuddy | `~/.codebuddy/skills` | `DSH_CODEBUDDY_HOME` | `<project>/.codebuddy/skills` |
| <img src="assets/brands/workbuddy.png" width="16" height="16" alt="WorkBuddy" valign="middle"> WorkBuddy | `~/.workbuddy/skills` | `DSH_WORKBUDDY_HOME` | `<project>/.workbuddy/skills` |
| <img src="assets/brands/qoder.svg" width="16" height="16" alt="Qoder" valign="middle"> Qoder | `~/.qoder/skills` | `DSH_QODER_HOME` | `<project>/.qoder/skills` |
| <img src="assets/brands/qoder.svg" width="16" height="16" alt="Qoder CN CLI" valign="middle"> Qoder CN CLI | `~/.qoder-cn/skills` | `DSH_QODER_CN_HOME` | — |
| <img src="assets/brands/qoder.svg" width="16" height="16" alt="Qoder CN" valign="middle"> Qoder CN | `~/.lingma/skills` | `DSH_LINGMA_HOME` | `<project>/.lingma/skills` |
| <img src="assets/brands/gemini.svg" width="16" height="16" alt="Google Antigravity" valign="middle"> Google Antigravity | `~/.gemini/config/skills` | `DSH_ANTIGRAVITY_HOME` | `<project>/.agents/skills` |

不扫描普通Projects根目录的 `<project>/skills`，避免把Repository的发布资源当作 Agent Skills。OpenClaw / Clawdbot 仅保留上表中的用户级Source。Qoder CN CLI 的Project skillsIn `<project>/.qoder/skills`，Display为 Qoder。Qoder CN IDE 使用 Lingma 目录。不存在的外部Source目录不会Display。
外部 Agent Source（CC Switch、Codex、Claude Code 等）可以在Source行直接改读哪个目录，Save后立即active。覆盖SaveIn `~/.dsh/skills-manager/roots.json`，优先级高于 `DSH_<AGENT>_HOME`；手工edit该Document需重启 DSH。DSH 与Shared Agent yes宿主的扫描路径，不在此处Open，需要整体搬迁时请改 `DSH_HOME` / `DSH_AGENTS_HOME`。目录必须已存在，且不能与OtherSource重叠；Custom目录失效时Source会保留在列表里，方便改回默认。

### CustomSource（清单外的 Agent）

表里没有的 Agent 不必等插件发版：通过顶栏 ➕ 菜单Open「Source目录…」，点「Add source」，填它的Skills目录即可。CustomSource与外部Read-onlySource同构——只扫描不written to、不改动第三方Document，支持分Group、拖拽归类、Source级与Category级启停；Display名默认取目录名，也可以自己填。

如果一个 Agent 用More个子 profile（More账号、MoreWorkspace）各自维护一套Skills，**填产品总目录再点「Scan subfolders」**：插件会向下找两层内所有含 `SKILL.md` 的 `skills` 目录，列成候选，每条Display为「产品名 / 子目录名」并标注Skills数量，Confirm后一writes登Memory。扫描只产生候选，不会Automatic登Memory；与已有Source重叠的候选会被标出并禁止登Memory。

登Memory信息写In `roots.json` 的 `customSources` 段，与目录覆盖共用同一个Document。Remove登Memory只Deleted这条Records，磁盘上的SkillsDocument保持原样。上限 32CustomSource。

### Agent preset模式（Agent Presets）

插件Automatic发现 DSH 中包含专属Skills目录的 Agent preset模式，并稳定归位于Global skills列表end：
- **官方Built-inPreset**（如Creator Mode）：随包Built-in的Skills严格保持Read-only浏览，支持viewDetails，不提供none意义OnOff且不改动宿主Built-inDocument；
- **CustomPreset**：您In DSH 中自行Create的Custom模式（通过 `customSkillDirs` 配置了专属Skills目录），支持与Global skills完全一致的管理能力——包括启停单个Skills或整GroupOnOff（实时拦截宿主Calls）、ConsolidatedCategory与Add备注、In “Create skill」「Import」「Repository / 市场Install」弹窗中直接选择GoalPresetwritten to，以及UninstallDeleted至Trash和原路径Restore。与Global skills目录重叠的Preset路径将被安全拦截以防误删；配置为相对路径的Preset出于防写偏安全考虑，Automatic以「Read-only（相对路径）」模式展示（配置为绝对路径即可Open完整管理）。

## DSH 产品生态

想使用桌面工作台，可downloads [DSH Codex Desktop](https://github.com/MichengAI/dsh-codex-desktop/releases)；已有 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 环境，可按各Projects README 按需Install。以下列出 11自研插件；桌面端实际shippedScope以对应版本的发行说明和Built-in清单为准。

| 插件 | your可以用它做什么 |
| --- | --- |
| [Codex UI](https://github.com/MichengAI/dsh-codex-ui) | ConsolidatedProjects与Session、Search任务、跳转ConversationTurn |
| [Agency Agents](https://github.com/MichengAI/dsh-agency-agents) | 按任务选择并召唤专业角色 |
| [Skills Manager](https://github.com/MichengAI/dsh-skills-manager) | 管理Local与Project skills，从RepositoryInstall、Update和回退 |
| [Archive Manager](https://github.com/MichengAI/dsh-archive-manager) | Search、Restore或Clear已ArchivedSession |
| [IM Connect](https://github.com/MichengAI/dsh-im-connect) | 从MessagesPlatform下任务、收回复 |
| [Automation](https://github.com/MichengAI/dsh-automation) | 按计划Run任务，view每writes运行的结果 |
| [BTW](https://github.com/MichengAI/dsh-btw) | 在当前上下文中临时旁问，不打断主任务 |
| [Simplify](https://github.com/MichengAI/dsh-simplify) | 用 `/simplify` Consolidated Git 改动Scope内的代码 |
| [PUA](https://github.com/MichengAI/dsh-pua) | 引导 Agent 在Failed时换方法、查原因，并在completed前验证结果 |
| [Code Review](https://github.com/MichengAI/dsh-code-review) | 用 `/review` 发起独立 Agent 代码审查，在当前Session接收报告 |
| [Codex Pet](https://github.com/MichengAI/dsh-codex-pet) | 通过桌面宠物viewSession提醒、处理Tools审批和问题回答 |

## 反馈与贡献

遇到问题或有建议，欢迎[提交 Issue](https://github.com/MichengAI/dsh-skills-manager/issues)。请附上 DSH 与Plugin version、复现步骤；界面问题可附完整截图。

源码位于 `src`，使用严格 TypeScript，保留现有插件架构。On发时Run `npm run typecheck` 检查Type，`npm run build` 生成运行产物，`npm run verify` Run完整回归与打包验证。GitHub 与 npm 都包含可直接运行的 `lib`。改动源码后，提交前请先运行构建。打包前仍会Automatic检查Type并构建，npm Install包仍包含所需 JavaScript 产物。CI In Node.js 22.19.0 和 24 上Run完整验证，代码改动也会Automatic触发受支持宿主兼容矩阵。欢迎提交改进。

从源码制作测试包时，使用ProjectsPin版本的 pnpm Install依赖，Run `npm run verify`，再Run `npm pack`。用 `dsh plugin --profile web add <package.tgz>` Install生成的 `.tgz`，重启 DSH 并Refresh页面。打包时不要使用 `--ignore-scripts`，no则会Skipped构建钩子。

## License

[Apache License 2.0](LICENSE)
