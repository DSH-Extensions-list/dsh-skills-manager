# UpdateDaily志

## [1.4.7] - 2026-11-14

### RepositoryBulk actions能力升级与中断支持

- **解除onceBulk actions数量限制**：彻底放On此前RepositorySelect all或批量Install、Uninstall、Update时 100 项的数量硬限制，支持订阅并一writes性批量处理超过 100 项（如包含近 200 项的 `google/skills` 等超大Repository）的完整SkillsStore（#90）。
- **实时RunProgress指示**：Bulk actionsIn Progress，弹窗内清晰Display当前处理Progress与SkillsName，超长SkillsNameAutomatic适度缩略，避免content溢出界面。
- **随时安全Stop批量任务**：批量Install、批量Uninstall或Batch update运行期间，弹窗Bottom提供随时可点击的「Stop」按钮；用户可按需随时中断操作，System会安全保留当前已处理Done的Skills，并准确汇总Done与Not run的ProjectsStatus（#90）。

## [1.4.6] - 2026-11-13

### Skills Token 成本估算与展示

- **列表行Description成本直观展示**：每个SkillsName旁AddedDescription近似 Token 徽标，并在悬浮气泡中完整展示Description与Body的 Token splitDetails；支持键盘聚焦与读屏none障碍访问。
- **Status栏常驻 Token 合计**：TopStatus栏实时汇总所有active且Model可见的SkillsDescription Token 总数，方便直观掌握随目录常驻System提示词的持续On销。
- **Calls策略与启停Status细分**：对Manual onlyCalls（`disable-model-invocation: true`）、不可Calls、Disabled及被同名覆盖的Skills精准区分说明，明确标明不计入常驻System提示词。
- **Details弹窗完整split明细**：Skill details弹窗展示Description与Body Token 明细及相应加载机制说明，数字统一千分位格式化。

### 宿主兼容性

- completed DeepSeek Harness `0.2.2-rc.3` 官方宿主全量兼容验证，平滑支持双端最新Runtime。

## [1.4.5] - 2026-11-13

### Settings page规范化与视觉对齐

- 统一Settings page头部卡片视觉：外层包裹独立卡片边框容器，采用宿主Standard颜色变量以保证深浅主题自然融入。
- 交互按钮与Icon对齐：Issues链接统一接入宿主原生笔刷Icon与轮廓按钮原语。

## [1.4.3] - 2026-11-12

### 兼容性与维护优化

- completed DeepSeek Harness `0.2.2-rc.2` 全量兼容验证，支持Scope涵盖 `0.2.0-rc.1` 至 `0.2.2-rc.2` All RC 宿主。
- 对齐On发依赖至官方 `0.2.2-rc.2`、Cordis `4.1.0` 与 Schemastery `3.19.0`，并同步UpdateMorelanguage说明Docs中的版本徽章与兼容验证列表。

[English](CHANGELOG.md)

## [1.4.2] - 2026-11-12

### 新功能

- **支持Built-in Agent preset模式SkillsRead-only浏览**：Automatic发现并展示宿主Built-inPreset（如「Creator Mode」）随包提供的专属Skills，支持viewDetails且稳定归位于Global列表end；官方Built-in模式保持Read-only浏览（#86）。
- **Custom Agent preset模式全生命Wk期管理**：对于用户自行Create的CustomPreset目录（绝对路径），Open与普通Skills一致的完整管理能力——支持在界面内启停单个Skills或整GroupOnOff（真拦截宿主Calls）、Start、Upload压缩包、Import本地目录、从 Git Repos与Skills市场Install或Uninstall、管理Category与备注、Deleted至Trash，并支持从Trash完整Restore回原Preset目录（#86）。
- **Added「Preset」InstallGoal选择器**：在Create、Import与RepositoryInstall弹窗中，支持In “Global skills / ProjectsWorkspace / CustomPreset」三种Scope间自由选择GoalLocation；并Automatic拦截与Global目录重叠的不安全Preset路径（#86）。

### 行为变更

- **PresetNameMorelanguage本地化与More目录消歧**：官方PresetNameFollow宿主language自适应Display（如「Preset: Creator Mode」 / 「Preset: Creator Mode」）；当单个模式绑定More个Skills目录时，列表、筛选、Repository副本与Trash统一Automatic附加序号后缀便于区分（#86）。
- **官方Built-inPreset不提供启停OnOff**：Built-inPreset及相对路径Preset保持Read-only浏览，不提供启停OnOff；而用户Custom的绝对路径Preset全面支持启停、Category与全套增删改管理（#86）。
- **调整RepositoryName conflict判断Scope**：Repository列表判断「已存在Conflict」时不再把官方Built-inPreset自带的Read-onlySkills算作阻碍，同时完整保留用户Global目录、CustomPreset及各类外部 Agent Source的Name conflict保护。

[English](CHANGELOG.md)

## [1.4.1] - 2026-11-10

### 新功能

- **Skills列表区分Calls方式与总闸Status**：当SkillsIn `SKILL.md` 中声明了 `disable-model-invocation: true` 时，SkillsName旁会展示宿主原生的「Manual only」徽标，鼠标悬停Can view说明（Model不可Automatic感知，Input / 可ManualCalls）；GeneralSkills保持视觉静默，避免列表拥挤（#85）。
- **Skill details单字段清晰展示**：在Skill details中Added单行「Calls方式」Property，直观呈现该Skillsyes「Model + Manual」还yes「Manual onlyCalls（disable-model-invocation: true）」，单字段单含义、不出现More余的active推导对比（#85）。
- **支持按Calls方式即时Search**：在Skills列表TopSearch框Input「Manual only」、「manual」等keyword，可即时筛选出所有Manual onlyCalls的Skills（#85）。

[English](CHANGELOG.md)

## [1.4.0] - 2026-11-09

### 新功能

- **全面支持官方Built-in 8 门language**：Added德语、西班牙语、法语、Daily语、葡萄牙语与俄语的插件元信息清单（`locale/*.json`）及完整使用说明Docs，在不同language的宿主环境下均可展示地道的功能Description与操作指引。

### 行为变更

- **RemovePanel内的OnlineUpdate入口与配置OnOff**：Skills管理器的Install、Update与Uninstall全生命Wk期由 DSH 宿主插件中心统一管理，Panel顶栏不再展示「检查Update」按钮，插件配置页中同步RemoveMore余的UpdateOnOff。
- **完善插件Standard化元Data**：补充发布者信息、规范IconExport路径与宿主清单版本声明，提升与宿主插件市场的兼容性。

[English](CHANGELOG.md)

## [1.3.1] - 2026-11-09

### 行为变更

- **优化TopTools栏布局，解决边框遮挡按钮问题**：In DSH 桌面端默认Window下，筛选与操作栏右侧的「Import skill」和「Source目录」按钮不再被界面边框截断遮挡（#83）。
- **merge分Group方式与Status筛选**：将原本独立的「按Source目录/Repository」与「CallsStatus」整合为一个综合下拉菜单，点击后分段选择，Collapse时自适应Display当前Status与分Group方式，释放横向Layoutempty间。
- **收归操作按钮至Add菜单**：Global skills与Project skills页面的右上角操作统一为「Refresh」按钮与「➕」Add菜单，StartSkills、Import skill以及Source目录设置均通过Add菜单一键直达，各页签交互保持一致规范。

[English](CHANGELOG.md)


## [1.3.0] - 2026-11-08

### 新功能

- **SkillsRepository支持Bulk actions**：在More选后一writes性Install、检查Update、Update、Restore上一版或Uninstall，Run前先预检哪些项可做、哪些会被Skipped，Run后逐项给出Done、Failed、Skipped和Not run的结果。
- **Bulk actions的实际Scope写在Title上**：被筛选隐藏的Projects仍计入已选，操作前会明确提示，避免以为只处理了可见项。

### 行为变更

- **永久DeletedTrash条目后重新Install不再产生DuplicateRecords**：此前同一SkillsDeleted后再装回，可能出现两条SourceRecords，并提示「Install record不唯一，请明确选择Installation destination」；Now始终只有一条。
- **永久DeletedFailed时会保留备份和SourceRecords**：DeletedTrash条目如果在written toSourceStatus或DeletedDocument时Failed，条目仍留在Trash、SourceRecords也不会丢，可以ContinueRestore或Try again，不会出现「Document没了、Records还在」。
- **SourceStatus超过 16 MiB 时仍能通过DeletedTrash条目收缩**：以前Status达到上限后连Deleted都会被拒绝，NowDeleted这类Records的written to被单独accept。
- **Uninstall中断后能自行Restore**：单条Uninstall如果中途Failed，重新OpenRepository页会按DocumentcontentConfirm后RestoreSourceRecords，不再留下悬empty的TrashRecords。
- **批量Run时不再Display可能错乱的Progress百分比**：改为Display当前阶段，避免More个Window互相干扰。配套Remove了插件内部的 `POST /repositories/progress` 接口，若有外部脚本Calls该接口会得到 404。
- **批量UninstallFailed后不再把改过的副本当作「Installed」**：如果移动过程中Document被改动，该副本会Display为未跟踪（Conflict），等磁盘content重新与Install record一致后AutomaticRestore认领，不再让两个入口对同一writesFailed给出不同结论。
- **Repository被Clear时勾选一并Clear**：删掉最后一个Repository后，残留的已选计数和Session里Save的选择不再复现。
- **「Try againFailed项」没有可Try again项时会给出提示**：Status已变化时不再静默none反应。
- **Select all使用短Tags**：Repository名较长时不再把Title行挤出去。复选框改用宿主控件，键盘与读屏行为与 DSH Other界面一致。

[English](CHANGELOG.md)


## [1.2.35] - 2026-11-06

### 行为变更

- **SkillsRepository统一按需检出，体积限制不再事后才报**：
  - 所有RepositorySource都只downloadsSkills目录，Repository首页配图等noneOffcontent不参与downloads；这需要LocalInstalled Git，Not installed时AddRepository会直接提示Install；
  - 体积上限在downloads过程中active：On始前先检查磁盘剩余empty间，超出上限立即Stop并给出实际上限与实际体积，不再等downloads结束才Failed；
  - 已扫描的Repository在Install时直接复用本地检出结果，不再Duplicatedownloads；
  - 升级提示：旧Repository首writesInstall会提示「RepositoryCache缺失或superseded，请Refresh该Repository后Try again」，点一writesRefresh即可completed迁移。

[English](CHANGELOG.md)

## [1.2.34] - 2026-11-06

### 体验优化

- **大体积SkillsRepository不再报体积超限**（Issue #79）：
  - GitHub Repository改为按需检出：只downloads包含 `SKILL.md` 的Skills目录，Repository首页截图等noneOffDocument不再计入体积限制（反馈中的 235 MiB RepositoryNow只传输约 20 MiB，即可列出All 177Skills）；
  - Repository扫描与Install不再受旧的 32 MiB Archived上限约束；Local没有可用 Git 时Automaticfallback为整Storedownloads；
  - Snapshot version标识改为Display GitHub Repository的 Git 提交。

[English](CHANGELOG.md)

## [1.2.33] - 2026-11-05

### 交互体验优化

- **修复RepositoryUpdate与扫描期间none法Close管理弹窗的问题**（Issue #78）：
  - In “Discover Skills -> Manage repositories」Panel中，当正在RefreshRepository、检查Update或初始化扫描时，支持随时点击弹窗右上角Close按钮（X）退出管理Panel；
  - Close弹窗后后台Refresh任务Continue平稳运行并在主页面DisplayUpdateProgress，避免因network耗时导致弹窗锁死在屏幕中央。

[English](CHANGELOG.md)

## [1.2.32] - 2026-11-05

### 安全与兼容性优化

- **全面适配 DSH 0.2.x 官方安全鉴权体系**（PR #76）：
  - 彻底Remove老版本裸 HTTP 兜底接口，管理接口与OnlineUpdate全面要求宿主鉴权接入；在缺Less鉴权服务的异常环境下Automaticdisable并发出提醒，强化纵深防御。
  - 增强OnlineUpdate同源保护，提升插件运行安全性。

[English](CHANGELOG.md)

## [1.2.31] - 2026-11-05

### Added功能与体验优化

- **Added「按SourceRepository」浏览视图**（PR #69）：
  - Skills列表支持In “按Source目录」与「按SourceRepository」之间一键切换；
  - 依据真实Install record、目录锁Document及Skill metadataAutomatic归集，并在Source目录下分层展示Repository与Repository内目录；
  - RepositoryTitle行支持Automatic识别MorePlatform品牌Icon（GitHub、GitLab、Gitee 等，Other自建PlatformDisplay通用 Git Icon），并对齐原生分Group操作按钮Appearance；
  - SkillsSearch全面支持通过Repository全名及Repository内Category目录进行即时匹配筛选。
- **优化Create skill免审批机制**（Issue #77）：
  - 在Turn on「完全Document访问」的Session环境中，CallsCreate skillTools时Automatic免去冗余审批弹窗，解决none experts值守模式下Automatic拒绝请求的问题。

[English](CHANGELOG.md)

## [1.2.30] - 2026-11-04

### 兼容性与依赖升级

- 对齐官方最新发布宿主 `0.2.2-rc.1`，UpdateOn发依赖至 `0.2.2-rc.1`。
- 优化宿主兼容支持矩阵，Remove过时的阿尔法版本，支持All `0.2.x` RC 宿主环境（`0.2.0-rc.1`～`0.2.2-rc.1`）。
- UpdateDocs支持矩阵与徽章说明。

[English](CHANGELOG.md)

## 1.2.29 - 2026-11-04

- 修复老版本宿主下设置导航Icon回退为默认齿轮的问题，in orderDisplay专属SkillsIcon。
- 修复老版本宿主下切换Skills管理器入口Location（侧边栏与设置）后可能导致设置分区丢失的问题。
- 优化设置导航Icon与各类Settings page主题皮肤的样式兼容性。

## 1.2.28 - 2026-11-03

- 接入官方原生设置导航Icon插槽：In DSH 新版Settings page中呈现专属矢量Icon，并精准兼容老版宿主，彻底避免双Icon重叠问题。

## 1.2.26 - 2026-11-01

- 优化移动端与窄屏幕小视口下的响应式布局适配：
  - 二级分段控件（Global/Projects/发现/Trash）禁用单字折行，解决极窄宽度下文字生硬换行（如“Global技/能”）的问题；
  - 统计Overview卡片在窄屏下升级为 2×2 Grid布局，节省 50% 垂直高度，提升首屏empty间利用率；
  - 筛选与SearchTools栏在窄屏下支持流式自适应折行，Search框完整铺满第二行，彻底消除Search框右半侧被容器截断的溢出缺陷。

## 1.2.25 - 2026-11-01

- 支持任意公On Git 托管Platform与代理镜像Repository（Issue #74）：
  - RepositorySourceInput框全面Open支持任意合法的 Git HTTPS / HTTP Repository URL，包括 GitLab、Gitee、GitCode、Codeup、自建 Git 服务以及 GitHub 代理加速镜像（如 `gh-proxy.com`）；
  - Automatic识别RepositoryPlatformType并在列表中展示对应的品牌Icon（GitHub、GitLab、Gitee 等，Other自建/UnknownPlatformDisplay通用 Git Icon）；
  - RepositoryAdd前增加远程连通性检测，遇到none法访问的地址时提前给出明确提示，避免none效Add；
  - 优化超大体积SkillsRepositorydownloads与检出支持，消除大型Repository检出过程中的容量报错；
  - 全面接入宿主官方原生Refresh与加载中MotionIcon，解决Refresh按钮点击后Icon变形与双层重叠问题，视觉体验与 DSH 保持完全一致。

## 1.2.24 - 2026-10-31

- 支持SkillsCustomDescription与备注，不改写底层 `SKILL.md` Document（Issue #73）：
  - Skills卡片「More操作」菜单Added「edit备注」入口，方便RecordsSkills用途、唤起时机与使用经验；
  - Skills卡片优先展示用户Custom备注，悬停提示保留面向Model的原生 prompt Description；
  - TopSearch框支持根据Custom备注keyword即时Retrieval匹配Skills；
  - 备注Data持久化于插件内部Display映射层，完全不改动原始 `SKILL.md` Document；
  - 完善生命Wk期闭环：永久DeletedTrash条目或RemoveCustomSource时AutomaticClear孤立备注，且严格保护同名现役SkillsData不被误删。

## 1.2.23 - 2026-10-29

- 重构管理路由至宿主Standard `connection.fetch.register` 体系：
  - 将所有管理 API 全面委托至宿主Standard `connection.fetch.register` 体系，Source准入与 Cookie 登录鉴权统一由宿主负责；
  - 彻底Deleted插件自建 Host 栅栏代码及 `webStartup` 访问，消除 Cordis Context Proxy 在Property未声明 inject 时的抛错隐患；
  - 依赖宿主 `connection.admit` 统一accept loopback、`--host` 监听网卡地址与 `--trusted-host` 声明的 Host 名单；
  - 针对反向代理与Custom域名部署场景：请统一通过宿主启动Parameters `--trusted-host` 或配置指定受信域名。
- 细化Workspace路径失效Diagnostics与保留 errno（Issue #72）：
  - 针对WorkspaceDirectory missing细分为 `warning.project.missing`，nonePermission细分为 `warning.project.unreadable` 并保留具体错误码；
  - 在前端Workspace下拉菜单中根据具体错误码精确Display失效Status（Directory missing、No read permission等）。

## 1.2.22 - 2026-10-29

- 修复 DSH 0.2.x 远程访问与局域网 IP 报 403 错误（Issue #71）：
  - 彻底Clear已废弃的 0.1.x `webRuntime` 残留服务访问，消除 Cordis Context Proxy 在Property未声明 inject 时抛错中断回退链的问题；
  - 全面适配 DSH 0.2.x 的 `webStartup` 启动服务，支持in order读取 `--trusted-host` 声明的 Host 名单；
  - 适配 `--host` 绑定网卡地址（直连 IP accept，任意端口匹配，对齐宿主行为），解决局域网直连形态下插件 API 报「禁止的请求Source（非法 Host）」的缺陷；
  - 支持提取 `--public-url` 声明的 host authority；
  - Added `DSH_SKILLS_MANAGER_TRUSTED_HOSTS` 环境变量，支持逗号分隔的 authority 白名单，为反向代理等复杂部署场景提供免发版accept通道。

## 1.2.21 - 2026-10-28

- 修复 Windows 下SkillsImport与Update的瞬时Document锁Conflict：在原子复制Replace、解压暂存包装、StartSkills及RepositoryUpdaterollback等路径中全面复用 `renameWithRetry` Try again机制，有效规避 Windows Defender 与System索引器在瞬时扫描时导致的 `EPERM`/`EBUSY` 抛错，彻底消除界面偶发或高发的「Import failed」报错。

## 1.2.20 - 2026-10-26

- 支持登Memory非标 Agent Skills目录（CustomSource）：清单外的第三方 Agent 可直接登Memory为Read-only外部Source，配置持久化至 `~/.dsh/skills-manager/roots.json` 的 `customSources` 段，支持与Built-inSource同等的分Group、Category与启停能力（Issue #67、PR #68）。
- 产品总目录扫描与候选识别：支持Input Agent 产品总目录向下Automatic探测 2 层内含 `SKILL.md` 的Skills目录，按「产品 / 子目录」列出候选、统计Skills数并标Memory重叠与登MemoryStatus，Confirm后一键批量登Memory（PR #68）。
- 优化CustomSource交互体验：调整表单顺序为先Display名后Skills目录；点击「Remove登Memory」后不再Close弹窗，平滑切换至剩余可用Source并同步Refresh候选Status。
- 优化弹窗底栏视觉间距与分割：为表单弹窗BottomGlobal操作栏（Cancel/Save）增加上边距与分割线，彻底消除局部操作按钮与Global按钮紧贴造成的误触与视觉混淆。

## 1.2.19 - 2026-10-25

- 支持Custom外部SkillsSource目录：外部Read-only Agent Source（Codex、Claude Code、Cursor、CC Switch、Google Antigravity 等）支持在Panel中Custom读取路径，配置Save至 `~/.dsh/skills-manager/roots.json`，优先级高于环境变量且即时active（PR #66）。
- Global顶栏Added「Source目录…」管理入口，并在弹窗内提供Source下拉切换，支持对默认noneSkills或目录未Create的外部Source进行首writes路径配置。
- 优化目录Edited弹窗Input预填逻辑：优先填入当前实际active的Skills目录，防止未Edited直接Save误Restore默认。
- 原子化持久化提交：外部Source目录配置落盘Done后才UpdateShared内存Status，杜绝磁盘written toFailed时污染内存配置。
- 优化CustomSource徽标布局：将「Custom」标Memory移至Title行常驻展示，在窄容器Panel下即便路径隐藏仍保持Status可见。

## 1.2.18 - 2026-10-24

- 宿主准入机制全面升级：声明 `engines.dsh: ">=0.2.0-rc.1 <0.3.0-0"`，全面Open对 DeepSeek Harness 整个 `0.2.x` 系列的支持（包含已支持的 `0.2.0-rc.1` 起及后续All alpha/rc/正式版），非破坏性宿主升级none需再Duplicate发版。
- 解除 peerDependencies 逐版本锁定：所有 `@deepseek-ai/dsh-*` peer 依赖统一放宽至 `0.2.x` 代际Scope。
- 升级编译期On发依赖：将All `@deepseek-ai/dsh-*` On发依赖对齐升级至最新 `0.2.1-rc.3`。

## 1.2.16 - 2026-10-24

- 修复StatusDocs迁移逻辑：动态识别并补齐所有Added外部Source的缺省字段（含 `antigravity`），解决从旧版本升级后StatusDocument校验Failed、导致所有Skills被安全disable且written to锁定的问题（Issue #63）。

## 1.2.15 - 2026-10-24

- 支持识别 Google Antigravity Global skills目录（`~/.gemini/config/skills`），并支持通过 `DSH_ANTIGRAVITY_HOME` 环境变量Custom覆盖（#61）。

## 1.2.14 - 2026-10-24

- 支持 DeepSeek Harness `0.2.1-rc.3`，Continue兼容此前已支持的宿主版本。

## 1.2.13 - 2026-10-23

- 修复CloseOnlineUpdate后Title栏版本号Tags仍残留的问题：将门控前置，Close后同步隐藏版本号与检查Update按钮。
- 完善宿主配置锁定（`updater: false` / `onlineUpdate: false`）体验：锁定后在配置卡片中明确禁用OnOff并提示锁定原因，防止点击后静默回弹 403。
- 修复Sidebar entry控制器的生命Wk期管理：在插件UninstallClear钩子中安全释放监听器与插槽注册，并在销毁时阻断延迟初始化与rollback回调。

## 1.2.12 - 2026-10-23

- 支持在插件Details配置中提供「OnlineUpdate」OnOff（默认Turn on），Close后Automatic隐藏检查Update入口（#50）。
- 支持宿主 Cordis 插件配置（`updater: false` 或 `onlineUpdate: false`）锁定，满足精选发行版与安全审计环境禁用Built-inUpdate器的需求（#50）。
- 当OnlineUpdateClose时，拦截并拒绝Update接口的所有请求（Back HTTP 403 禁用Status）（#50）。

## 1.2.11 - 2026-10-21

- 修复带路径前缀的反向代理下 API 根绝对路径丢失导致 404 的问题：将PanelAll API 统一请求出口（`callApi`）及插件自身Update检查接口按页面基址（`document.baseURI`）解析，解决「服务端Back非 JSON 响应（HTTP 404）」报错（#56）。
- 完善页面基准地址边界处理：Automatic兼容noneend斜杠的前缀路径，并在非浏览器或none `document` 测试环境中安全回退至原路径（#56）。

## 1.2.10 - 2026-10-21

- 优化Skill details弹窗尺寸与阅读体验：弹窗宽度扩展至 760px，Body阅读区域大幅扩容并采用等宽FontLayout，解除Read-only拉伸限制，支持垂直自由调整高度（#54）。
- Skill details弹窗顶栏Added一键「复制Body」操作，并支持长Title浮动 Tooltip Display完整全名，优化操作体验（#54）。
- 本地Skills列表、Repository管理Skills及公共目录（ClawHub / skills.sh）DetailsWindow全面对齐上述宽屏与阅读体验优化（#54）。
- 修复Chinese及包含特殊字符的SkillsName保真度问题，杜绝Name被截断为none效短名条目（#53）。
- 规范对齐宿主Name格式限制：对宿主不支持的Name格式清晰提示none法Enable并提供自救说明，同时accept对历史残留非规范Skills的disable与Clear操作（#53）。
- 优化侧边栏Panel宽度与宿主 960px 基线对齐，并全面采用宿主自带原生OnOff控件。

## 1.2.9 - 2026-10-21

- 启停OnOff彻底对齐生命Wk期总闸Design：disable时Global彻底阻断；Turn on时完全Inherit并放权给宿主与源Document，尊重 `disable-model-invocation` 与 `user-invocable` 声明，不再强制覆盖提权（#43, #51）。
- 修复通过 Git Repos或发现页OnlineInstall仅限用户Calls的Skills时，被Automaticwritten to显式Enable策略并进入Model `skill-catalog` 的问题（#51）。
- 修复拨动OnOff后再Turn on时none法Restore源Document自然InheritPermission的问题（#43）。

## 1.2.8 - 2026-10-19

- Settings page去掉 820px 宽度上限，占满宿主content区。
- 弹窗content超出视口时content区独立滚动，Bottom操作栏保持可见；覆盖Create、Import、Details和Category管理弹窗。
- 设置导航Icon只处理宿主直接渲染在按钮里的 svg；包裹型Icon不再注入，避免打乱宿主布局。

## 1.2.7 - 2026-10-19

- 设置导航中的SkillsIcon改用独立 CSS mask 渲染，不再改写宿主 svg，避免第三方皮肤下Icon消失（#49）。
- 对齐Skills页面Scope Tab 指示器与 2px 内边距。
- 补充Records支持的各 Agent 目录对应的环境变量。

## 1.2.6 - 2026-10-18

- 在设置 → Skills中disable DSH 原生Source（`~/.dsh/skills`）时，通过发布 rank-399 策略覆盖层（`modelInvocable: false`）隐藏并阻断宿主原生Skills的Calls（#48）。

## 1.2.5 - 2026-10-17

- 可写 DSH Skills目录（`~/.dsh/skills` 和Projects `.dsh/skills`）会列出顶层目录链接，并按Read-only条目展示。可以viewDetails和启停；Deleted、覆盖和ImportReplace会被拒绝（#45）。

## 1.2.4 - 2026-10-17

- 对齐官方DeletedConfirm弹窗Warning样式，Deleted与UninstallConfirm按钮采用带红色的描边线框样式。

## 1.2.3 - 2026-10-17

- 支持 DeepSeek Harness `0.2.1-rc.2`，Continue兼容此前已支持的宿主版本。

## 1.2.2 - 2026-10-17

- 支持 DeepSeek Harness `0.2.1-rc.1`，支持版本为 `0.2.0-rc.1`、`0.2.0-rc.2`、`0.2.1-rc.1`。
- Remove此前作为过渡支持的 `0.2.1-alpha.1` ~ `0.2.1-alpha.5` 等阿尔法预发布版本。

## 1.2.1 - 2026-10-17

- 本插件自行Update之后，再Install或UninstallOther插件，不会再因为这个包发布不满一天而被供应链检查拒绝。
- Installed副本先DisplayGlobal，再DisplayProjects。LocationTags用Spacer号，Tags和路径各占这一行的一半。
- Global和Projects的Source路径改为不超过半行，不再Pin 180px。完整路径仍在悬停提示里。
- Confirm说明放在弹窗说明里，按钮留在Bottom，不再被顶到按钮旁边。

## 1.2.0 - 2026-10-17

- 支持的宿主改为 DeepSeek Harness `0.2.0-rc.1`、`0.2.0-rc.2`、`0.2.1-alpha.1`、`0.2.1-alpha.2`、`0.2.1-alpha.3`、`0.2.1-alpha.4`、`0.2.1-alpha.5`。不再支持 `0.2.0` 之前的宿主。仍在使用 `0.1.x` 的，请Install插件 `1.1.23`，不要装 `@latest`。
-签、弹窗、Input框和Icon按钮改用宿主控件，不再依赖 Ant Design。
- Search栏旁的Icon按钮与Skills行上的描边按钮一致。
- Global和Projects的Source路径保持一行，最长 180px，完整路径仍在悬停提示里。
- Projects里的 DSH Source与Global同名，不再加「Projects」。

## 1.1.23 - 2026-10-16

- 弹窗操作统一为左侧empty心Cancel、右侧实心Confirm；Deleted类Confirm使用实心红色。
- Rename改为「Confirm」，Name没有改动时不能提交。
- Source筛选只Display文字。筛选项间距一致，Search框占满剩余宽度。弹窗里的下拉使用宿主菜单，并铺满所在列。
- Settings page「Skills」使用与 Codex UI 相同的SkillsIcon。不会再改掉OtherDialog里碰巧叫 Skills 的一行；disable插件后Restore原来的齿轮。
- Top GitHub、Issues和检查Update使用同一套宿主描边按钮。

## 1.1.22 - 2026-10-16

- 官方Design规范与 Token 统一：全面对齐 DSH 官方Design规范，统一桥接 Ant Design 样式与宿主semantic变量；接入官方圆角体系（R4/R8/R12/R16/R20/R28），支持深浅主题none缝切换与第三方毛玻璃主题（如 Catppuccin）原生适配（#41）。
- OnOffnone障碍与原语对齐：Skills与CategoryOnOff完全对齐 DSH 宿主 Switch 原语尺寸与交互结构；彻底Remove强制红色Off态，改为宿主中性深灰底色，On态使用品牌色，形成清晰的明度反差并完整支持 WAI-ARIA Property；统一以原生真实点击事件触发，对齐宿主焦点环（#42）。
- 下拉Component细节调优：优化 Select 触发器样式权重，消除悬停与展On时的白底闪烁问题；激活态对齐宿主焦点环，下拉浮层统一采用小浮层专用的软投影令牌。

## 1.1.21 - 2026-10-15

- 支持 DSH `0.2.1-alpha.3`，Continue兼容既有已支持版本。
- 用户级Shared Agent（Shared Agent）统一Open普通Skills管理，noneInstall record的Skills也可回收和Restore；保留原有发现、加载与路径安全保护，Other Agent Source仍Read-only。
- 发现页接入 ClawHub / skills.sh 的真实Search与单SkillsInstall，downloads榜按每页 10 条加载，并提供可点击的Continue加载按钮。
- 修复并发Repository操作覆盖目录InstallStatus、ProjectsInstall徽章丢失及同名不同Location副本相互影响；移入Trash与Restore保留对应Source身份。
- 修复All time 500 条SourceRecords后none法ContinueInstall的问题，保留有效副本与回收身份，Continue按Document实际容量限制Status大小。
- InstallRestoreFailed不再阻断列表和noneOff操作，保留Document及待ConfirmStatus并提示原因；旧SourceRecordsShow whereUnknown，不Automatic猜测Install目录。
- 完善目录响应超限Diagnostics、流Close、页面切换和UninstallCancel；Removenone用的Skills数Group展On。
- 支持 YAML 块标量的显式缩进指示符。
- InstallSourceStatus超过 16 MiB 后仍可Clear回收Records和旧身份，Clear不会Deleted仍有效的Install副本；ContinueAdded会被拒绝。
- 永久Deleted在SourceStatuswritten toDone后才DeletedTrashDocument。已有Installation destination的目录Skills不再同时Display“LocationUnknown”。

## 1.1.19 - 2026-10-14

- 调整Skills管理在设置中的导航Sort序号，避免与Other插件同级竞争导致菜单Location跳动。

## 1.1.18 - 2026-10-13

- 交互与视觉优化：为各生态Source（DSH、WorkBuddy、CC Switch、Codex、Qoder、Cursor、Claude Code 等）接入官方原版 Brand Logo，Source卡片去除冗余展On小箭头并保留完整路径。
- Category体验增强：CategoryDocument夹改为默认折叠闭合（Search时Automatic展On）；AddedCategory快捷批量归入More选弹窗（带SkillsDescription与即时Search）；支持同Source内跨Category HTML5 拖拽归类。
- SourceMaster switch：打通 DSH SourceMaster switch持久化与Calls策略，使其与Other外部Source统一。
- 列表精简：Global skills与下拉筛选Automatic隐藏noneSkills的外部Read-onlySource。
- Repository列表：优化分支Name展示为「default branch」，版本号采用等宽代码徽标（Badge）呈现并增加间隙。
- Close外部Source不再隐藏Enabled插件提供的同名 bundled Skills；原生Source及显式单Skills禁用仍保持有效，包括混合Source禁用场景（#33、#34）。

## 1.1.17 - 2026-10-12

- 支持 DSH `0.2.1-alpha.2`，Continue兼容既有已支持版本。

## 1.1.16 - 2026-10-12

- 可以在每个SkillsSource里建Category，把Skills归进去。Category只Memory在管理器里，不移动Document。每个Category可以一起Enable或disable。
- Projects页改为Top下拉选择RegisteredWorkspace，不再默认折叠列出所有Workspace，也不再把Projects根目录的普通 skills Document夹当成SkillsSource。

## 1.1.15 - 2026-10-11

- Create、Import和从RepositoryInstall时，可以选择Registered的Workspace，Skills会写进该Projects的 `.dsh/skills`。默认仍yesUser directory，并会提示ProjectsDocument可能被提交到Repository。
- Projects页改为列出Registered的Workspace，默认折叠。展On后才能view和管理该Projects的Skills。
- 同一个RepositorySkills可以Install到More个Location。Update、rollback和Uninstall只作用于your选中的那一份。
- 只yes和本地Name conflict时，会Display「Name conflict」，不能直接覆盖Install。
- Workspace已Cancel登Memory，或Projects根目录已经变化时，管理、Restore和Remove会Stop，不会写到别的Projects。
- Create和Import也可以written toShared Agent。Codex、Claude 等Other Agent 目录仍然Read-only。

## 1.1.13 - 2026-10-07

- 从RepositoryInstallSkills时，可以选择 DSH skills 或Shared Agent（Shared Agent）。Codex、Claude 等Other Agent 目录仍然Read-only。
- Repository页可以Uninstall已跟踪的Install副本。Document和本地Edited会进入Trash，Restore后仍Memory住原来的Installation destination。
- 感谢 @funk80rus 的贡献（#26）。

## 1.1.12 - 2026-10-07

- 官方桌面版可以OnlineUpdate这个插件，不再误装到 web profile。
- 发现新版本时，提示文字会标成提醒色；版本号颜色不变。
- Updatecompleted后需要完全退出并重新Open DSH Desktop。

## 1.1.10 - 2026-10-06

- Installed插件列表Display「Skills Manager」和ChineseDescription，不再只用包名。Display名来自 `locale/zh.json` 和 `locale/en.json` 的 `meta.title`、`meta.description`。
- 从 GitHub InstallNow包含编译后的运行Document，不必再Manual构建。

## 1.1.9 - 2026-10-04

- 修复插件Uninstall或重新激活后 `/api/dsh-skills-manager` 路由残留，导致启动时报 `duplicate prefix route`、Skills设置Panelnone法使用的问题（#25）。路由现由 Cordis effect 显式管理，重启和启动Failed时均正确释放。

## 1.1.8 - 2026-09-30

- 识别 WorkBuddy Skills目录 `~/.workbuddy/skills` 和 `<project>/.workbuddy/skills`。
- 识别 Qoder（`~/.qoder/skills`、`<project>/.qoder/skills`）、Qoder CN CLI（`~/.qoder-cn/skills`）和 Qoder CN IDE（`~/.lingma/skills`、`<project>/.lingma/skills`）。Qoder CN CLI 的Project skills使用共用的 Qoder Projects目录。

## 1.1.7 - 2026-09-30

- 从RepositoryInstallSkills时，会written to与ManualTurn on相同的Enable策略。Install后none需再Close并重新Turn on，斜杠菜单即可Calls；Caption不被宿主 YAML 解析器接受时也同样active。

## 1.1.6 - 2026-09-30

Now可以Install到 DeepSeek Harness `0.2.0-rc.2`。此前已支持的版本仍然可用。

## 1.1.5 - 2026-09-28

Now可以Install到 DeepSeek Harness `0.2.0-rc.1`。此前已支持的版本仍然可用。

## 1.1.4 - 2026-09-25

Now可以Install到 DeepSeek Harness `0.1.7-rc.2`。此前已支持的版本仍然可用。

## 1.1.3 - 2026-09-24

这writes发布 `0.1.7-rc.1` 支持。`1.1.1` 和 `1.1.2` 已打Tags，但没有发到 npm。

- 兼容Install按宿主的 Cordis 版本锁定插件，旧 rc 宿主在发布验证时可以in order启动。
- 说明里的兼容句已与包版本对齐。

## 1.1.2 - 2026-09-24

这writes发布 1.1.1 里的 `0.1.7-rc.1` 支持。那个Tags没有发到 npm：旧 rc 宿主把 Cordis 钉In `4.0.2`，而Update的 Cordis 插件已经不接受这个版本，宿主在兼容检查连上之前就退出了。

- 兼容InstallNow把 `cordis-plugin-group`、`cordis-plugin-hmr`、`cordis-plugin-include`、`cordis-plugin-loader`、`cordis-plugin-timer` 锁定到宿主对应的 Cordis 版本。
- 支持的宿主仍yes `0.1.0-rc.8`、`0.1.1-rc.2`、`0.1.2-rc.1`、`0.1.5-rc.1`、`0.1.5-rc.2`、`0.1.7-rc.1`。

## 1.1.1 - 2026-09-24

这writes支持 DeepSeek Harness `0.1.7-rc.1`，不再接受 alpha 宿主版本。

- 支持的宿主yes `0.1.0-rc.8`、`0.1.1-rc.2`、`0.1.2-rc.1`、`0.1.5-rc.1`、`0.1.5-rc.2`、`0.1.7-rc.1`。
- `0.1.6-alpha.1`、`0.1.6-alpha.2`、`0.1.7-alpha.1` 已不在兼容Scope内。

## 1.1.0 - 2026-09-23

这writes重做了「设置 → Skills」页面，并支持 DeepSeek Harness `0.1.7-alpha.1`，此前七个版本仍可使用。

-面Follow宿主的浅色或深色，控件用常见的蓝色。
- Refresh、Create、Import改成圆角按钮。GitHub、Issues、检查Update仍yes小号，Icon保留。
- Source和Status收成短下拉，Search在同一行右侧。筛选或「More」Open时按 Escape 只Off菜单，不会Off掉整个Settings page。
- Skills按Source分Group，可以折叠。把鼠标放在Name上能看到Description。Details和Repository一样：Name、Description、路径、Read-onlyBody。
- OnOff在每行最右边。旁边不再写「Enabled」「Disabled」；Shadowed和Needs attention仍会标出来。
- 检查Update不再居中弹出。Status跟在最新版本后面，手工命令可以换行。按 Escape 只Off这个Window。

## 1.0.1 - 2026-09-21

本writes维护版本完善源码On发、打包验证与截图隐私处理，保留现有插件运行接口。

### On发与打包

- 十个源码模块迁移到严格 TypeScript，保留现有插件架构和 JavaScript 运行入口；Added领域、宿主和客户端契约以及Type正反例测试，将Type检查纳入主测试命令。
- `lib` 不再纳入 Git；打包前Automatic检查Type并构建，验证没有 `lib` 的干净目录仍可生成包含All运行产物、服务端入口可加载的Install包。
- CI 同时覆盖精确最低 Node.js 22.19.0 与 Node.js 24；代码改动ContinueAutomatic触发受支持宿主兼容矩阵。
- 明确支持 npm registry 和本地构建 `.tgz` Install，Unsupported Git/GitHub 依赖直装；对齐中英文On发说明。

### 修复

- 修复异步表单提交禁用按钮后焦点丢失的问题；错误后按 Escape 仅Close插件弹窗，不再连带Close宿主Settings page。

### Docs与隐私

- 将All九张截图裁到功能Panel，遮盖Local路径并Remove背景中的真实Document名和Projects目录；none损压缩后总体积减Less 81%。
- 修正英文截图说明，并按裁切后的尺寸调整Docs展示。

## 1.0.0 - 2026-09-21

### 1.0 正式版Scope

本writes从已发布的 0.1.53 直接升级到 1.0.0，原计划中的 0.1.54 未单独发布，All改动merge到本版。插件进入 1.x 版本系列；宿主兼容Scope仍以明确列出的版本为准，不代表支持所有未来 DSH 版本。

### Added：SkillsRepository与Install

- Added「SkillsRepository」页签，与Global skills、Project skills、Trash并列；支持Add、管理、Remove公On GitHub Repository订阅。
- 支持 owner/repo、HTTPS Repository URL和 tree 地址；可指定分支、Tags及Skills子目录，Leave empty for the default branch。
- Repository按Source折叠，支持Name或DescriptionSearch、Repository筛选、InstallStatus筛选；Details展示SkillsBody、路径和扫描快照。
- 单项Install到Global DSH，完整保留说明、脚本与资源Document；Install过程不RunSkills脚本，同名Skills不覆盖。
- 提供Installable、Installed、Name conflict、Invalid format、UpdatableStatus；Install期间Display行内Progress和Done或Failed提示。
- Global skills区分「Local」与RepositorySource，提供 GitHub Source链接；Manage updates可定位到对应RepositorySkills。
- RemoveRepository只Cancel订阅，保留InstalledSkills及Source追溯Records。

### Added：OnlineUpdate与备份回退

- merge「Refresh」与「检查Update」为「Refresh并检查Update」；Refresh扫描Cache并检测Update，不AutomaticReplace本地副本。
- 比较Skills目录内AllDocument的content哈希，包含说明、脚本和资源；RepositoryOtherDocument变化不误报Update。
- Update前按DocumentPreviewAdded、Edited、Deleted；必须Confirm后才Run备份与Replace。
- 本地Edited默认受保护，只有明确选择「备份本地Edited并Replace」才覆盖；Preview后content变化要求重新Preview。
- 提供「Restore上一版」，Restore前Preview差异并备份当前副本；上一版中的本地Edited同样保留。
- Update采用目录Replace与Failedrollback，Status持久化Failed时Restore原Document；历史备份保留，不AutomaticClear。

### downloads与可靠性

- 改用 codeload.github.com 直连 ZIP，不消耗 GitHub REST 匿名Quotas；未指定分支时先使用 HEAD，仅 404 才尝试 main/master，403 和timeout不盲目Try again分支。
- 使用 SHA-256 content快照和校验Cache，Install、Update复用扫描Archived；Cache损坏或缺失时要求重新Refresh，避免静默使用不同版本。
- 扫描或downloadsFailed保留上writes列表与Cache；RemoveDuplicate列表读取和DuplicateDocument哈希计算，downloads不直接占用本地DocumentEdited队列。
- InstallDocument已落盘但SourceConfirm中断时，重新Open列表会核验完整目录后RestoreRecords；Edited、缺失、额外Document及目录链接不被Automatic认领。
- 明确提示RepositoryArchived超过 32 MiB、Statuswritten toFailed等错误；限制解压大小、条目数、路径和Body体积，并校验非法路径、Duplicate路径及损坏Archived。
- Repository接口覆盖跨站和写请求保护、路径越界拒绝；并发Repository操作串行处理。

### 界面与交互

- 统一「Title →签 → 当前页操作 → 筛选与列表」结构，采用宿主 Input/Menu 和Archived风格的Input、下拉控件。
- Skills列表改为紧凑两行布局，Source链接、启停Status与More菜单各就其位；筛选和折叠降低长列表占用。
- Import结果按页签隔离，切换到Repository页不再DisplayGlobal skills的Importcompleted提示。
- 修复RepositoryDetailsOpen时的背景闪动：先展示弹窗加载Status，Read-only取Details，不切换整页忙碌Status、不Duplicate加载背景列表。
- 全量Refresh和管理弹窗内单RepositoryRefresh均增加旋转Icon、当前Repository及处理数量；completed或FailedStopMotion，Failed后可Try again；尊重减LessMotion偏好。
- 补齐中英文按钮、错误、Progress和结果提示，Remove失效文案；Projectsempty态改为Workspace提示，避免误导普通Document夹用户。
- 颜色使用宿主semantic变量，为缺Less变量的旧宿主保留兜底；保留下拉菜单键盘操作、Close及焦点Restore。

### Docs与验证

- 重写中英文 README 的RepositoryInstall、Source追踪、Update回退和限制说明，提供完整中英文Repository指南。
- Updating英文 Banner，Top展示 DSH Skills Manager；UpdateGlobal skills与Repository截图，统一 WebP，截图none损压缩并保留原始尺寸。
- 公OnDocs聚焦当前产品能力；内部交接、运行证据、机器路径与历史截图不纳入公On发布资料。
- 兼容矩阵逐层锁定官方宿主依赖，并校验实际Install版本，修复预发布宿主传递依赖混装；保留七版宿主与真实浏览器回归。

### 1.0 延续的完整能力

以下能力已In 0.x 提供，本版Continue支持，并非All为本writesAdded：

- Global和当前SessionProject skills发现、Search、Details、Diagnostics、按Skills或Source启停；普通Workspace与 Git Projects均可用。
- Projects副本优先、同名副本独立控制、disable后的Global回退；启停仅影响 DSH Calls，不EditedOther Agent 的源Document。
- 读取 DSH、Shared Agent、CC Switch、Codex、Claude Code、Gemini、OpenCode、Cursor、Copilot、Windsurf、Trae、OpenClaw、Roo、CodeBuddy 等Source。
- Create skill，Import ZIP、Document夹或 SKILL.md 到Global DSH；DSH Skills移入Trash、Restore与永久Deleted。
- 插件自身版本检查与Update入口，以及中英文界面。

### 升级与已知边界

- 发布后可In “设置 → Skills → 检查Update」升级插件，或Run Again README 中的Install命令；重启 DSH 并Refresh页面。Repository的「Refresh并检查Update」只检查Skillscontent，与插件升级不同。
- none需Manual迁移现有Skills；若使用过本地 0.1.54 测试包，升级前建议备份 DSH_HOME 下的Skills与 skills-manager Status目录。
- 仅支持公On GitHub Repository、Global DSH Install和ManualConfirmUpdate；不提供私有Repository凭证、AutomaticUpdate、批量覆盖或Projects级RepositoryInstall。
- 整StoreArchived上限 32 MiB，子目录筛选不减Lessdownloads量；备份不AutomaticClear，仅提供最近一writes备份的快捷回退。强制结束进程或断电等中断可能需 experts工Restore。
- 支持 DSH 0.1.0-rc.8、0.1.1-rc.2、0.1.2-rc.1、0.1.5-rc.1、0.1.5-rc.2、0.1.6-alpha.1、0.1.6-alpha.2；Node.js 要求 ^22.19.0 或 >=24.0.0。

## 0.1.53 - 2026-09-18

- 修复官方 DeepSeek Harness `0.1.6-alpha.2` 上「Projects」页为empty：Session列表不再提供当前Session字段，Projects页改为Follow主界面正在view的Session；旧宿主仍按原来的当前Session工作。
- Added DeepSeek Harness `0.1.6-alpha.2` 兼容支持，保留此前六个版本的支持。
- package.json Description改为中英双语，与 GitHub RepositoryDescription一致。

## 0.1.52 - 2026-09-16

- Added DeepSeek Harness `0.1.6-alpha.1` 兼容支持，保留此前五个版本的支持；Skills发现、启停及管理方式保持不变。
- 规范化隔离宿主沙箱路径，避免 Windows 8.3 临时目录导致 CI Project skills路径比对Failed。

## 0.1.51 - 2026-09-16

- Added DeepSeek Harness `0.1.6-alpha.1` 兼容支持，保留此前五个版本的支持；Skills发现、启停及管理方式保持不变。

## 0.1.50 - 2026-09-12

- 修复非 Git Workspace的Project skills被Skipped的问题。找不到 `.git` 祖先时，使用当前Session cwd 作为Projects根，none需Run `git init` 即Can view和启停Project skills。

## 0.1.49 - 2026-09-12

- Added Copilot Global `~/.copilot/skills` 和Projects `.github/skills` 支持，扩展常见 Agent 的ProjectsSource。Projects页仅Follow当前Session；直接CallsProjects管理接口时需携带 `x-dsh-skills-session` Session ID。
- Projects副本优先于Global副本，各Source独立启停；disable后可由OtherEnabled副本接管，并在页面提示实际Source，All副本disable时才阻断Calls。
- Global、Projects和Trash使用独立 Tab，Skills按Source折叠并隐藏长Description，精简Duplicate信息。Create和ImportPinSave到Global DSH；通用Projects `skills/` 使用中性Source label。
- 修复切换中英文时Update按钮和弹窗未同步、Trash时间格式及ImportWarning分隔符mixed的问题。
