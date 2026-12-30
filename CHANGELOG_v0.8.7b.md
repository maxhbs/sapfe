# CHANGELOG · v0.8.7b

- 版本：`0.8.7b`（接 `0.8.7a` 之后）
- 发布时间：2026-12-25 17:45 GMT+8（初版）；同日 18:55 GMT+8 增量更新（模块元数据补齐）；同日 19:15 GMT+8 增量更新（删除死短名、tooltip 统一官方名）；同日 19:22 GMT+8 增量更新（关闭场景图 tooltip）；同日 19:33 GMT+8 增量更新（全产品非注释中文清零、Loader 图标方向修正、死代码清理）；同日 19:40 GMT+8 增量更新（Loader 文件区与执行按钮图标分层）；同日 20:10 GMT+8 增量更新（产品体检 A 类修复 + Codex 条目卡间距统一）；同日 20:17 GMT+8 增量更新（条目卡标签间距改分档）；同日 20:42 GMT+8 增量更新（标签体系归位统一 + RA 场景图标误绑定修复），版本号沿用 `0.8.7b`，链接不变
- 构建哈希（`<meta name="build">`）：`93ebfbdf4676cd6ab9134af11632528a`（短 `93ebfbdf`）
- 成品 MD5：`0b4fe92e0063f5f9a3933158a1ee49d1`
- 内置数据版本 `BUILD_HASH`：`1aa60bc6662b74f249997e575693ab05`（沿用 0.8.7，仅用于判定内置 Meta 数据版本，不随每次发布变动）
- 基线：A086 线上 `0.8.7a`（构建哈希 `5dae002f`）。动手前已核对：线上 `index.html` = 源码包 `dist/index.html` = `python3 build.py` 重建产物，MD5 全为 `0b1b8d46af4e515b9fb73757da7c7447`，`npm run check` 38/38 + token_guard 11/11 全过，确认为最新且匹配。

## 本版改动

### 1. 版本号升 0.8.7b
- `<title>`、`build-hash` 注释、`APP_VERSION`、`package.json` 的 `version`、`build.py` 输出文件名 `dist/SAPfe_v0.8.7b.html` 同步为 `0.8.7b`。
- 发布沿用我方原分享链接，不另开新链接；链接内 APP 显示版本号同步为 `0.8.7b`。

### 2. 修复：从宽版 Codex 回退后六要素标签栏消失
- 现象：从 RA 条目点进宽版场景（如 COGI）后点右上角回退键，回到原板块时内容恢复，但上方 OS / MD / TD / BP / IP / RA 六要素标签栏整排消失。
- 根因：`renderWideCodex` / `renderCodexEntry` / `renderDrillDown` 会整块重建 `detailPanel.innerHTML`，把 `#sectionTabs` 与 `#mobileSectionTabs` 两个标签栏容器一并删除；`_restorePreviousPanel()` 靠 `getElementById("sectionTabs")` 回填，容器不存在时回填不执行，导致内容回来、标签栏丢失。
- 修法（仅改 `src/controller/app-controller.js`）：
  - `_pushPanelState()` 增加保存 `mobileTabs` / `mobileTabsDisplay`。
  - `_restorePreviousPanel()` 在还原 `.panel-header` 后，若 `#sectionTabs` 容器不存在，按原顺序在 `.panel-header` 与 `#sectionContent` 之间补回 `#sectionTabs` 和 `#mobileSectionTabs`，再回填两者的 innerHTML 与 display。
- 覆盖：宽版 Codex、诊断详情、Tag Store 下钻等所有整块重建面板的回退路径。

### 3. 回归测试
- `test/smoke.js` 第 18 项（B1 回退路径）扩展断言：回退后除布局无 `wide` 残留外，还须存在 6 个 `.section-tab`、标签栏可见、当前板块为 `ra`。

### 4. 模块元数据补齐（18:55 增量，版本号沿用 0.8.7b）
- **显示描述 `re` 表**：由 7 条补齐为 23 条，全部采用 SAP 官方风格的英文名词短语描述（来自 Gemini 核对稿，含 ACDOCA / Material Ledger / aATP / AVC / WBS / S&OP / IFRS 16 等官方术语），替换原有 7 条动词句、并补上 16 个空缺。全英文、无中文、标点统一。
- **官方全称 `off` 表（新增字段）**：新增 23 条 SAP 官方全称，供模块面板标题的原生 `title` tooltip 悬停显示（`src/view/app-view.js`：`<h3 title="${this._escapeAttr(fo(e))}">`，新增 accessor `fo(F)`）。显示的三处（缩写 / 全称 / 描述）均不变，官方全称只作悬停备用信息；GTS 按约定去掉 `, edition for SAP HANA` 后缀，定为 `SAP Global Trade Services`。
- **分组不变**：沿用现有 5 组（Core5 / Finance / Logistics / Industry / Cloud），不采用 Gemini 的 10 组；Logistics 不改名。
- **显示全称不变**：23 条沿用现状简称，不带 SAP / S/4HANA 前缀，PP（Production Planning）、GTS（Global Trade Services）保留现状。
- **缩写不变**：23 个缩写与源码一致。
- 改动文件：`src/constants.js`（`re` 表 23 条 + 新增 `off` 表 + `fo(F)`）、`src/view/app-view.js`（面板标题挂 `title`）。

### 5. 删除死短名 + tooltip 口径统一官方名（19:15 增量，版本号沿用 0.8.7b）
- **删除短名表 `ne`**：该表 23 条仅被 Atlas 卡片网格第二行 `.card-fullname` 引用，而该行在 CSS 中写死 `display:none`，从未显示、也无其他逻辑引用（死代码）。清理范围：`src/constants.js` 的 `ne` 表与 accessor `ce(F)`、`src/view/app-view.js` 的 `_shortName()` 与卡片模板中的 `l` 变量及 `.card-fullname` 行、`src/css/style_0.css` 中两条 `.card-fullname` 隐藏规则（保留 `.card-badge` 的隐藏）。
- **Module Map 胶囊 tooltip**：由 `全称 — N entries` 改为仅官方名 `fo(mid)`，去掉与胶囊右上角重复的条目数（`src/view/app-view.js`）。
- **Atlas Graph 模式节点 tooltip**：`tipFormatter` 由 `n.name`（与节点下标签重复的缩写）改为 `fo(n.id) || n.name` 官方名（`src/view/app-view.js` `_bindModuleGraph`）。
- 至此模块悬停 tooltip 统一为官方名（标准 Codex 面板标题、Module Map、Atlas Graph），缩写 / 显示全称 / 数字各归各位、不重复。
- 场景图（Tag 的 Graph 模式）tooltip 未动，另议 → 19:22 增量已关闭，见第 6 条。

### 6. 关闭场景图（Tag Store → Graph）节点 tooltip（19:22 增量，版本号沿用 0.8.7b）
- 原实现 `tipFormatter: n => n.name + " · " + n.tags.join(", ")` 把节点相连的 tag 编号全部罗列，而连线本身已表达「跟谁有关」、场景名已在节点下方、条数在边徽标，属重复信息且编号为内部码、可读性差。
- 修法：`src/view/app-view.js` `_bindScenarioGraph` 传 `tipId: null`；`_newGraphEngine` 的 `tipId` 解析改为 `o.tipId === null ? null : (o.tipId || "scnGraphTip")`，使 `tip` 为 null、悬停分支不再触发。Atlas Graph 与标准 Codex 的官方名 tooltip 不受影响。
- 实测：场景图悬停节点，`#scnGraphTip` 保持 `hidden:true`、`textContent=""`。

### 7. 全产品质检：非注释中文清零 + Loader 图标方向修正 + 死代码清理（19:33 增量，版本号沿用 0.8.7b）
- **中文核查**：按「产品 UI 无中文、注释可标中文」纪律全量扫描源码。注释中文保留；非注释中文字符串 36 处全部英文化，其中界面可见的 9 处为：Meta 导入校验报错 6 条（`src/data/meta-store.js`）、雷达面板渲染失败提示 1 条（`src/controller/app-controller.js`）、Invalid Entry 诊断文案 2 条（`src/view/radar-view.js`）；其余为厂商 label 7 条（`src/constants.js`）、console 日志 3 条（`app-controller.js` 1 / `app-view.js` 2）、LLM prompt 中文括注 17 处、主源内部 note 8 条。改后 `src/` 下非注释中文字符串为 0（仅剩 `radar-view.js` 内嵌 `<style>` 的中文注释）。
- **Loader 图标方向修正**：`ICON.import` 原为向下箭头落托盘（download 形态）、`ICON.export` 原为向上箭头（upload 形态），两者方向反了。改为标准配对：`ICON.import` = 向上箭头入托盘（upload，对应「Drop a .json file here」与导入按钮），`ICON.export` = 向下箭头出托盘（download，对应「Save as JSON」与导出按钮）。线宽 1.8、24×24、`currentColor`、统一 SVG 图标库规范不变。
- **Loader 死代码清理**：删除 `_bindLoaderEvents()` 中不存在的 `#loaderCancelBtn` 绑定与 `_applyAction()` 中不存在的 `#ldIcon` 字符更新（`⤒` / `⤓`）。
- **质检清单（未改，待后续分批清理）**：顶层疑似未引用 JS 声明 12 个、类私有方法 10 个；CSS 定义但未在 HTML/JS 中引用的类 153 个（多为旧版 Loader / Cockpit / Radar / 场景布局遗留）。本轮不动以免触碰历史样式与回归面。
- **封禁状态确认**：Tag `＋` 菜单的 `LLM scan` 与雷达区 `SAP 🚧` 主源模式本版继续保持 disabled（用户确认这一版先封住，强制 LLM 模式），不重开。

### 8. Loader 文件区与执行按钮图标分层（19:40 增量，版本号沿用 0.8.7b）
- 问题：19:33 修正方向后，Import 的拖放区与右下角导入按钮同为 `ICON.import`、Export 的目标区与右下角导出按钮同为 `ICON.export`，同一屏上下两处图标完全重复，分不清「选择/放入文件」与「确认执行导入/导出」两个阶段。
- 修法：`src/view/view-assets.js` 新增 `ICON.file`（标准 document + 文本行图标，与 ICON 库同源 1.8 线宽、24×24、`currentColor`）；`src/view/app-view.js` 的 `.ld-drop-icon` 与 `.ld-dest-icon` 改挂 `ICON.file`，右下角 `#loaderImportBtn` / `#loaderExportBtn` 保留 `ICON.import`（upload 箭头）/ `ICON.export`（download 箭头）。
- 效果：中间文件区表达「.json 文件载体」，右下角表达「执行导入/导出动作」，一屏内不重复、语义分层；配色、尺寸、token 全不变。

### 9. 产品体检 A 类修复 + Codex 条目卡间距统一（20:10 增量，版本号沿用 0.8.7b）
- **A1 `e.grouping.` 替换事故**：`src/view/radar-view.js` 5 处文案（Scanner 输入框 placeholder 2 处、LLM prompt 3 处）被早期 `e.g.` 批量替换误伤为 `e.grouping.`，改为 `e.g.`；代码逻辑 `if (k === "grouping") return !e.grouping;`（第 1852 行）为合法字段访问，未动。
- **A2 浏览器原生弹窗清零**：全站 6 处 `alert` / `confirm` 全部移除，改用产品自有反馈体系：
  - 4 处错误提示（`app-controller.js` 下载错误 1 处、`radar-view.js` 无法添加条目 / 备份导入失败 / JSON 解析失败 3 处）改用 `view.showToast()`；雷达区新增 `_toast()` 转发。
  - 2 处破坏性复位确认（Loader 的 Tag / Meta Reset）改用新增的 `view.confirmDialog()` 产品内确认弹窗（`#confirmOverlay`，复用 `.loader-overlay` / `.loader-modal` 与现有 token，`.rdr-btn-primary` 同款主按钮配色，Cancel / 点遮罩关闭，z-index 600），保留防误删保护而不再弹浏览器原生框。
- **A3 模块组分类条 emoji → 统一 SVG**：`src/view/view-assets.js` 新增 `ICON.grpFinance` / `grpLogistics` / `grpIndustry` / `grpCloud`（钱包 / 链环 / 钻石 / 云，16×16、1.8 线宽、`currentColor`，与 ICON 库同源）；`src/view/app-view.js` 分类条四项 emoji 换为对应 SVG 并补 `title`（Finance / Logistics / Industry / Cloud），Core5 的数字 `5` 保留并补 `title="Core 5"`；`src/constants.js` 的 `G` 表 `label` 由 emoji 改为英文组名（非显示字段，与 `_groupColor` map 对齐）；`src/css/style_0.css` 增加 `.category-group .subnav-item svg` 16px 对齐与 `:root.light .category-group .subnav-item:not(.active){opacity:.55}`（仅浅色提升未选中组图标可读性，深色不动）。至此分类条不再出现 emoji 与 SVG 混用。
- **Codex 条目卡间距统一（20:10）→ 分档收紧（20:17）**：20:10 先把标题行与描述行统一 `gap:var(--sp-2)`（8px），并去掉模板字面空格、描述文字包 `.desc-text`；参考模块 `.scn-mod` 的透明边框（用户约定「去掉边框」）保持不变。20:17 按反馈「tcode/table 多时 8px 过散」改为分档——
  - 标题行 `.item-card-title-group` 回退 `gap:var(--sp-1)`（4px，与改前一致），`.tag-submodule` 取消原有额外 `margin-left:var(--sp-2)`，使 title / refModule / subModule 统一 4px。
  - 描述行 `.desc-left` 保持 `gap:var(--sp-2)`（8px，只管「描述文字 ↔ 标签组」「标签组 ↔ 标签组」）；tcode 与 table 各自包进 `.chip-group`，内部 `gap:var(--sp-1)`（4px，同类型 chip 之间）。每个 chip 自带 `padding:2px 6px`，4px 外间距并不挤，标签多时（如 PP → MD 的 Routing / Master Recipe，2 tcode + 6 table）自然成组、不再散开。
  - 覆盖标准 Codex 卡片与 IP 折叠头 / IP 详情三处模板。
- **Pending Decisions 口径核查（未改）**：Demo 为 5 条 `new` 虚拟 finding（各 6～7 个非空字段，合计 32 个 cell）。Attention `5 need decision` = `model.getPendingDecisions().length`（entry 级 = 5）；Cockpit `Pending Decisions 32` = `RadarPanel._pendingDecisionCount()`（field/cell 级 = 32，无任何已记录 decision）；状态条 `New 37` = 5 条 entry 级 + 32 条 cell 级混加。数字差异源于 entry 级与 cell 级两套口径并存，非「37 减 5 个已决策」，本轮仅查明、未改口径。

### 10. 标签体系归位统一 + RA 场景图标误绑定修复（20:42 增量，版本号沿用 0.8.7b）
- **标签体系归位（取代 20:17 的 `.chip-group` 分档）**：20:17 分档经细看暴露三个问题——(1) `.tag-submodule` 自带 `line-height:1.2` 而 `.tag-tcode` / `.tag-table` 继承描述行 `1.5`，导致三类标签高度差 3px、子模块更扁而 tcode/table 偏大；(2) 标题行 gap 4px 与描述行文字↔标签 8px 两套标准，无参考模块时子模块离标题过近；(3) tcode 与 table 各包 `.chip-group` 后，flex-wrap 把整组 table 甩到下一行（如 PP → MD Routing / Master Recipe、PP → TD Production Order），而不是接在 tcode 后流式排。
- 修法（全部沿用既有 token，不新增间距值）：
  - 撤除 20:17 引入的 `.chip-group` 包装，tcode / table 作为 `.desc-left` 的直接子元素自然流式换行；覆盖标准卡片、IP 折叠头、IP 详情三处模板，`chip-group` 残留 0。
  - `.tag-tcode` / `.tag-table` 补 `line-height:1.2`，与 `.tag-submodule` 三者形状一致（同为 `padding:var(--pad-aggr)`、`border-radius:var(--radius-sm)`、`font-size:var(--fs-sm)`、`line-height:1.2`、无边框）。
  - 主体文字与标签间距统一 8px（`gap:var(--sp-1)` 4px + `.desc-text:not(:last-child)` / `.item-card-title:not(:last-child)` 的 `margin-right:var(--sp-1)` 4px），标签与标签之间统一 4px（`gap:var(--sp-1)`），标题行与描述行口径一致，且无标签时不产生多余 margin。
- **RA 场景图标误绑定修复（真 bug）**：`src/view/app-view.js` `_findScenarioByTcode()` 原实现遍历场景的 `s.tcode` 与全部 `s.tcodes[]` 步骤 tcode，导致仅作为排查步骤出现的 tcode（如 CM01 在 COFC 场景第 3 步、CO03 / MB1A 等）被误挂 🩺 并链到 COFC 等无关场景。改为按 `s.name` 精确匹配（仅场景本身以该 tcode 命名时才显示，如 COGI / COFC / VFX3 / CKM3）。实测导入 29 场景后：PP → RA 的 CM01 / CO24 等无图标，COFC → `cofc`、COGI → `cogi` 正确保留；内置 5 场景下 COGI 仍正常命中 `cogi`。
- **本轮明确未动（按用户决定）**：带 grouping 板块（BP/RA）与页签栏的间距（12px vs 24px，改动面大，用户决定算了）；IP 伙伴筛选条分隔线与 RA 条目独立样式（均于 20:50 增量处理，见 §11）。

## 本版明确未动（按约定）

- **深色主题**：`:root` 与 0.8.7a 逐字节一致（20529 字符），一字未动。
- **浅色与色相**：全部沿用 0.8.7a，未改任何色相或明度。
- **标准版条目 Description 灰**：与全站次要文字共用 token，无独立 token；按「不单独开例外、不改全局共用 token」的决定，**维持现状**。标准版暗灰 `#242B34`、宽版例外亮灰 `#384555` 均维持现状。
- **Attention 合规检查**：沿用 0.8.7a 的两条线 6 类规则（8 条文案全英文，无中文）。
- **密钥**：`DEFAULT_LLMAPI_KEY` 保持为空（继承 0.8.7a 的安全清理），前端不内置任何密钥。注意：我方旧 0.8.7 线上曾预填测试 key，需在 SiliconFlow 控制台吊销，本基线不带该 key。

## 验证

- `npm run check`：`python3 build.py` 通过；`smoke.js` **38/38 PASS**（含新增 B1 六要素标签栏恢复断言）；`token_guard.py` **11/11 PASS**（裸值只减不增）。
- 专项实测（PP → RA → 宽版 COGI → 回退）：进入宽版时 `#sectionTabs` 确被删除；回退后 `sectionTabs` 与 `mobileSectionTabs` 均恢复，6 个标签齐全、可见、当前板块 `ra`，回退按钮状态正确。
- 与 0.8.7a 的成品 diff（初版）仅 79 行：版本号/哈希 4 处 + bug 修复 2 处，无其他改动。
- 18:55 增量后：与初版 0.8.7b 成品 diff 192 行，全部为 `re` 表 23 条描述、`off` 表 23 条官方全称、`fo(F)` 与标题 `title` 挂载；深色 `:root` 仍逐字节一致（20529 字符），`npm run check` 38/38 + token_guard 11/11 全过。19:22 增量后场景图 tooltip 关闭，深色 `:root` 仍逐字节一致，38/38 + 11/11 全过。
- 面板实测（FI / GR / GTS / AFS）：显示全称仍为现状简称，tooltip 显示官方全称（GR → `SAP S/4HANA Finance for group reporting`，GTS → `SAP Global Trade Services`，AFS → `SAP S/4HANA for fashion and vertical business`），副标题为 Gemini 官方描述。
- 19:15 增量后：Module Map 23 个胶囊 tooltip 均为官方名、无 `N entries` 数字（FI → `Financial Accounting`、GTS → `SAP Global Trade Services`、GR → `SAP S/4HANA Finance for group reporting`），页面 `.card-fullname` 元素数为 0；Atlas Graph 悬停 FI 节点 tooltip 为 `Financial Accounting`。深色 `:root` 仍逐字节一致（20529 字符），`npm run check` 38/38 + token_guard 11/11 全过。19:22 增量后场景图 tooltip 关闭，深色 `:root` 仍逐字节一致，38/38 + 11/11 全过。
- 19:33 增量后：源码全量中文扫描确认 `src/` 下非注释中文字符串为 0；Loader 导入/导出图标改为标准 upload/download 配对；`npm run check` 38/38 + token_guard 11/11 全过，深色 `:root` 仍逐字节一致（20529 字符）。
- 19:40 增量后：Loader 文件区（`.ld-drop-icon` / `.ld-dest-icon`）均挂 `ICON.file`，执行按钮仍为 upload/download 箭头，同屏无重复图标；`npm run check` 38/38 + token_guard 11/11 全过，深色 `:root` 仍逐字节一致（20529 字符）。
- 20:10 增量后：`e.grouping.` 0 处、原生 `alert(` / `confirm(` 0 处、模块组分类条 emoji 0 处；深浅两色实测分类条 4 个 SVG 图标与产品内确认弹窗均清晰可读。
- 20:17 增量后：条目卡标题行 gap 4px、描述行文字/组间 8px、同类型 chip 间 4px；实测 PP → OS（2 chip）与 PP → MD 的 Routing / Master Recipe（2 tcode + 6 table）均成组紧凑、无黏连或过散；`npm run check` 38/38 + token_guard 11/11 全过，深色主 token 块（`src/css/style_1.css` 的 `:root`，12817 字符）与 0.8.7a 逐字节一致、一字未动。
- 20:42 增量后：三类标签（submodule / tcode / table）计算样式实测一致（`line-height:12px`、`padding:2px 6px`、`radius:6px`）；主体↔标签 8px、标签间 4px，标题行与描述行口径一致；PP → MD Routing / Master Recipe 与 PP → TD Production Order 的 table 标签均接在 tcode 后自然流式换行，不再整组跳行；导入 29 场景后 PP → RA 仅 COFC / COGI 挂 🩺、CM01 与 CO24 无图标；`npm run check` 38/38 + token_guard 11/11 全过，深色主 token 块（12817 字符）与 0.8.7a 逐字节一致、一字未动。

### 11. IP 分隔线去除 + RA 条目形状/间距归位（20:50 增量，版本号沿用 0.8.7b）
- **IP 分隔线去除**：`.ip-partner-pills` 删 `border-bottom:var(--border-thin) solid var(--border-color)`，保留 `margin-bottom:var(--sp-3)` + `padding-bottom:var(--sp-3)` = 24px 呼吸间距（用户「IP 那根线去掉吧」）。
- **RA 条目形状归入通用条目体系**：此前 `.ra-report-item` 是无边框、`padding:8px 8px`、无阴影的独立样式，是「RA 条目不像其他要素」的根因（宽度本身与标准条目同为自适应撑满容器，非固定宽度；显扁来自单行 + 内边距收紧 + 无边框）。改为与 `.item-card` 同款 `border:var(--border-thin) solid var(--border-color)`、`border-radius:var(--radius-sm)`、`background:var(--bg-hover)`，并并入 2026-12-23 条目立体感合并规则共享 `box-shadow:var(--scn-entry-shadow)`；hover 由 `filter:brightness(1.12)` 改为 `border-color:var(--accent-blue)`；`padding` 定为 `var(--sp-2) var(--sp-3)`（8px 12px，比标准卡 12px 16px 扁一档，符合「风格与其他要素一样、但保持扁一点」）。
- **RA 间距归位**：`src/view/app-view.js` `_renderItem` 的 RA 分支改为与标准 Codex 标题行同一结构 `<div class="item-card-title-group">`（name 改挂 `.item-card-title ra-report-name`），直接复用 `.item-card-title-group` 的 `gap:var(--sp-1)` 与 `.item-card-title:not(:last-child){margin-right:var(--sp-1)}`：主体文字↔标签 8px、标签↔标签 4px，与 OS/MD/TD/BP 完全一致；解决原 RA 统一 8px 导致子模块/模块胶囊离 name 更远的问题。
- **PP → OS 模块胶囊间距核查（仅查明，未改）**：`Plant` 条目实测 `Plant`→`MM`(`scn-mod`) 8px（4px gap + 4px title margin-right），`MM`→`PP-BD`(`tag-submodule`) 4px（仅 gap）；`MRP Area`→`PP-MRP` 8px；描述行 `desc-text`→`OX10`→`T001W` 均为 4px。视觉上「模块离得远」源于 `.scn-mod` 沿用用户约定的透明边框 + `padding:2px 2px`（无底色，周围标签为 `--pad-aggr:2px 6px` + 实底色），非间距口径不一致；按既有约定不动 `.scn-mod`。
- **验证**：`npm run check` 38/38 + token_guard 11/11 全过；PP → IP / RA / OS 三面板实测无 JS 报错，RA 条目高 37px、border/shadow/padding/gap 与标准口径一致，IP 分隔线计算样式为 `0px none`。

### 12. 手机端排布回归修复（21:11 增量，版本号沿用 0.8.7b）
- **回归来源核查**：0.8.7a「手机适配（390×844）」引入三条窄屏规则，Pad（>600px、宽度足够）不触发故视觉正常，手机 390px 才暴露；其中六要素一条又与 0.8.7b「六要素胶囊等宽 64px」叠加 ——
  1. `@media(max-width:600px)` 触摸目标收敛把 `.title-mode` / `.category-label` / `.theme-toggle` / `.json-load-btn` 撑到 32px，而 `.header-search-input` 仍 21px → Atlas / Radar 顶栏按钮比搜索框高一截（0.8.5 时齐平）。
  2. `@media(max-width:900px){.ckp-mm-caps{flex-wrap:wrap}}` 按模块组换行，Finance(7)/Logistics(6) 拆成 4+3、4+2，且每组 4 个后 SD 孤行 → Module Map 乱排（0.8.5 为每行 5 个 nowrap）。
  3. 0.8.7b 等宽改动把 `.ckp-el-card` 设为 `min-width:64px` + `.ckp-el-cards{flex-wrap:wrap;gap:sp-2}`，6×64+5×8=424px > 366px → RA 掉第二行（0.8.5 为 `flex:1` 六等分一行）。
- **修法（仅 ≤600px 手机端生效，桌面端 / Pad / 深色配色不动）**：
  - 顶栏主行撤掉 32px 撑高，Atlas / Radar / 文件夹 / 主题按钮与搜索框恢复齐平；保留 `.header-search-clear` / `.tag-chip` / `.subnav-item` / `.atlas-view-switch .avs-btn` 的 32px 命中区（非顶栏主行，不影响齐平）。
  - `.ckp-el-cards{flex-wrap:nowrap;gap:var(--sp-1)}` + `.ckp-el-card{flex:1;min-width:0}`：六要素 6 个等分一行排满，保留缩写左 / 数字右对齐。
  - `.ckp-mm-rows` 在 ≤600px 改 5 列 grid、`.ckp-mm-row,.ckp-mm-caps{display:contents}`、`.ckp-cap{width:auto;flex:none}`：23 个胶囊严格 5/5/5/5/3 五列摊平，不裁切、不孤行、无残边。
- **验证**：390 / 375 / 360 / 320 四宽度实测六要素 1 行、Module Map 5 列 × 5 行、header 37px 与 0.8.5 一致、横向溢出 0、胶囊文字无裁切；`npm run check` 38/38 + token_guard 11/11 全过；桌面 smoke 44 等宽 64px 不受影响，深色主 token 块（12817 字符）与 0.8.7a 逐字节一致。

### 13. 手机端六要素对齐桌面 + Grid/Graph 切换条收敛（21:18 增量，版本号沿用 0.8.7b）
- **手机端六要素取消独立风格，与桌面 `.section-tab` 统一**：此前 `.mobile-section-tab` 自成一套（`padding:8px 12px`、1px 灰边、激活态黄边 `border-color:var(--color-yellow)`、文字 `OS (3)` 带括号、高 31px），与桌面 `.section-tab`（`padding:4px 8px`、无边框、纯要素色底、文字 `OS3`、高 21px）风格割裂；黄边源于 `.mobile-section-tab.active` 的 `border-color` 未被各要素 `.active` 覆盖（0.8.5 遗留）。
  - 样式对齐桌面：`padding:var(--sp-1) var(--sp-2)`、`border:none`、`background:var(--bg-raise)`、`min-width:64px`、`box-shadow:var(--shadow-sm)`、去黄边，两处 `.mobile-section-tab` 定义与 `.active` 规则同步清理。
  - 文字格式对齐：`src/view/app-view.js` `_renderSectionTabs` 手机端模板由 `${s.badge} (${s.count})` 改为 `${s.badge}<span class="tab-count">${s.count}</span>`，与桌面一致；补 `.mobile-section-tab .tab-count` 与 `.active .tab-count{color:inherit}`。手机端六要素现与桌面完全同款（64×21px、无边框、激活态纯要素色底）。
- **Grid / Graph 切换条比顶栏 Atlas 小一档**：`.atlas-view-switch .avs-btn` 由 `font-size:var(--fs-lg)` / `padding:var(--sp-1) var(--sp-3)` / `min-width:72px` 收敛为 `var(--fs-sm)` / `var(--pad-aggr)` / `min-width:52px`；撤掉 `@media(max-width:600px)` 的 `.avs-btn{min-height:32px}`（手机端 40px 的元凶），并在 ≤600px 进一步收紧外框 `padding:2px` 与 thumb/按钮（`min-height:18px`）。实测切换条手机 24px、桌面 26px，均小于顶栏 Atlas 胶囊（26px / 29px），按钮 18px、thumb 与按钮严丝合缝。
- **验证**：深浅两色实测手机端激活标签无边框、浅色白字深绿底；`npm run check` 38/38 + token_guard 11/11 全过；深色主 token 块（12817 字符）与 0.8.7a 逐字节一致。

### 14. 手机端收敛为「自然适配」+ Tag Store 抬头充实（21:50 增量，版本号沿用 0.8.7b）
- **原则确立（用户口径）**：从未要求为手机单独设计尺寸/风格；所有桌面功能自然搬到手机，适配只做「不溢出、不裁切、不孤行」，不人为另起一套。本轮据此撤掉全部「非自然」手机规则，仅保留自然适配。
- **撤掉的「人为另起一套」**：
  1. `@media(max-width:600px)` 三条 32px 触摸命中区：`.header-search-clear`、`.tag-chip`、`.subnav-item` 的 `min-height:32px` 与 `display:inline-flex` 覆盖（0.8.7a 残余）；同步撤 `.atlas-view-switch` 手机专用 `padding:2px`/thumb/`min-height:18px` 收紧，切换条回归桌面同款。
  2. `@media(max-width:768px)`：撤顶栏字号降档（`.header-search-input`/`.mode-switcher .title-mode`/`.category-label`/`.title-divider`/`.json-load-btn` 的 `font-size:var(--fs-sm)`、`.category-group` 改圆角）、`.module-card{transform:scale(.9)}`、`.detail-panel .panel-header/.panel-title h3/.panel-subtitle` 尺寸覆盖；撤 `.section-tabs{display:none!important}` 与整个 `.mobile-section-tabs`/`.mobile-section-tab` 独立一套（手机端改用桌面同一套 `.section-tabs`/`.section-tab`，黄边/独立 DOM 一并消失）。保留顶栏随宽收缩所需的 padding/logo 28px/搜索框 `max-width:160px` 与抽屉全屏、横向滚动、safe-area。
  3. `@media(max-width:900px)`：撤 `.panel-header`/`.section-content`/`.scn-body` 缩进、`.panel-title h3` 缩字号、`.panel-subtitle` 缩字号+2 行截断、`.back-btn/.close-btn` 26px、`.scn-hub-node`/`.tag-chip` 缩字号、`.detail-panel .scn-notes` 压缩/2 行截断；保留单列布局、横向滚动、内容锁 100% 防溢出、Hub SVG 自适应。
  4. `@media(max-width:900px) and (orientation:landscape)`：撤横屏标题缩字号、`.panel-subtitle{display:none}`、按钮 22px、`.scn-notes{display:none}`，仅保留抽屉占满高度。
- **保留的自然适配**：单列 / 抽屉全屏 / 横向滚动 / 内容锁 100% / safe-area / 惯性滚动，以及 ≤600px 六要素六等分一行、Module Map 5 列网格（防裁切防孤行）。
- **Tag Store 抬头充实**（用户「作为承载所有 Tag 的地方太薄」）：
  - 新增 `ICON.store`（吊牌 + 右上叠角，1.8 线宽与 ICON 库同源，非 Graph），套标准 Codex 同款 34×34 `.icon` 钢蓝渐变底（`--accent-blue`→`--color-blue`），左上角不再空。
  - 描述从标题旁灰字 `<span>${n} tags</span>`（小写 t、`--text-muted`）改为与宽版 Codex 同源的 `.panel-subtitle` 亮色（`--text-primary`、`--fs-md` 11px，与场景描述字号一致），文案动态 `"${list.length} Tags in ${typeCount} Types"`（T 大写，按 `type` 去重实时统计，筛选态同步）；标题与场景 h3 同为 16px，不小于场景。
- **验证**：390/320/820/横屏 844×390/1280 五档实测 h3 16px、副标题 11px 亮白、closeBtn 30px、section-tabs 显示且无黄边、横向溢出 0、无 JS 报错；雷达状态 3+2 换行与六要素 3×2 文字完整可读、首页 Module Map 5 列整齐；深浅两色 Tag Store 抬头一致；`npm run check` 38/38 + token_guard 11/11 全过；深色主 token 块（12817 字符，md5 `2cef2d95`）与 0.8.7a 逐字节一致。

### 15. 图标去底色 + Attention 链接化 + Scan Now 图标化（22:02 增量，版本号沿用 0.8.7b）
- **Tag Store 图标去蓝底**（用户「全产品好像就它一个蓝底，想跟模块保持一致、不要底色」）：`#panelTitle .icon` 去掉 `background:linear-gradient(...)` 与 `color:var(--text-on-accent)`，改为 `style="color:var(--accent-blue)"` 的纯描边 SVG，与标准 Codex 模块图标同款（无底色、跟随语义色）；图形沿用 `ICON.store` 吊牌 + 右上叠角（A 方案）。浅色下 `--accent-blue` 自动压深为 `rgb(48,101,146)`，两色一致。
- **Attention 行尾去胶囊、改文字 + 箭头链接**（用户「借用胶囊，一开始就不太喜欢」）：`.ckp-att-src` 去掉 `background:var(--accent-blue-light)`、`border`、`padding`、`min-width:64px`、`border-radius:var(--radius-pill)`，改为纯文字 + 蓝色（`--accent-blue`）；仅可点的 `radar` / `loader` 两条用 `::after{content:"\2192"}` 补箭头，`meta` / `tag` 保持无箭头且 `cursor:default`；hover 由 `brightness` 改 `opacity:.75`。DOM 与 `data-source` 及控制器点击逻辑不动。
- **Scan Now 环内去文字、放放大镜图标**（用户「竖体的字，不放字可以吗」）：`#cockpitRunScan` 内 `<b>Scan</b><b>Now</b>` 改为 `${ICON.scan}`（放大镜 + 十字，34×34，`--text-primary`），深浅两色均清晰；`title="Click to open Scanner"` 保留可访问性。`.ckp-ring-txt` 改 flex 居中，原 `.ckp-ring-txt b` 与 `:root.light .ckp-ring-txt b` 规则迁移到 `svg`。彩虹自转环本身保留（首页唯一可点动作环），Meta Stats 的 22% 甜甜圈按用户决定「暂不动」。
- **验证**：`npm run check` 38/38 + token_guard 11/11 全过；深浅两色实测 Tag Store 图标 `background-image:none`、Attention 无胶囊仅 Radar/Import 带 `→`、Scan Now 环内 34px SVG 无 `<b>`，无 JS 报错；深色主 token 块（12817 字符）与 0.8.7a 逐字节一致。

### 16. 图标二轮调整：Tag 经典斜角标签 / Scan Now 复原 / Meta Stats 23 格点阵 / Attention 方角边框（22:30 增量，版本号沿用 0.8.7b）
- **改前备份**：`backup_2202/{app-view.js,view-assets.js,style_0.css,index.html}` 存于临时区，便于按需回退。
- **Tag Store 图标**：`ICON.store` 去掉右上叠角（20px 下糊成一根线、与斜角连成"水壶嘴"），改为经典斜角标签（Lucide `tag` 标准形，右上斜切 + 实心圆孔），仍无蓝底、`--accent-blue` 纯描边，SVG 20px 与标准 Codex 图标同尺寸。
- **Scan Now 复原**：按用户「不习惯」撤掉 22:02 的放大镜图标，恢复 `.ckp-ring-txt` 原 `<b>Scan</b><b>Now</b>` 竖排两行文字与 `.ckp-ring-txt b` / `:root.light .ckp-ring-txt b` 原样式。
- **Meta Stats 22% 甜甜圈 → 23 格点阵**：`.ckp-donut` 系列替换为 `.ckp-dotstat`/`.ckp-dotgrid` 6 列 × 4 行（23 格，`aspect-ratio:1` + `--radius-sm` 6px 圆角借模块组胶囊质感 + 内描边）；亮格数 = `touched.covered`、颜色 = `touched.color`（沿用 `getCockpitHealth` 的状态分档色：0–20 紫 / 20–40 红 / 40–60 橙 / 60–80 黄 / 80–100 绿，当前 22% 落红色档），暗格 `--donut-empty`；上方数值 `22% 5/23` 与 `modules touched` 说明保留。修 `.ckp-dotstat{width:100%}` 与 `.ckp-dotgrid{align-self:stretch}` 避免被父级 `align-items:center` 收缩成 6px 小点。
- **Attention 行尾去箭头、改 6px 小方角边框**：`.ckp-att-src` 撤掉 `::after` 箭头链接，恢复 `--accent-blue-light` 底 + `color-mix` 细边框 + `padding` + `min-width:64px`，仅把 `border-radius` 由 `var(--radius-pill)` 改 `var(--radius-sm)`（6px），Radar / Import / Meta 文字保留，hover 回到 `brightness(1.12)`。
- **验证**：`npm run check` 38/38 + token_guard 11/11 全过；深浅两色实测 Scan Now 双 `<b>`、`22% 5/23` + 23 格（5 亮红 / 18 暗灰、格子 15×15px）、Attention 6px 方角无箭头、Tag Store 20px 无底色经典标签；手机 390px 横向溢出 0、无 JS 报错；深色主 token 块（12817 字符）与 0.8.7a 逐字节一致。

### 17. Module Map 选中变黑 + Group by 字体归位 + Meta Stats 点阵缩精致 + Tag 放大一档（22:50 增量，版本号沿用 0.8.7b）
- **改前备份**：`backup_2236/{app-view.js,view-assets.js,style_0.css,index.html}` 存于临时区，便于按需回退。
- **实测核查（发现问题根因）**：
  - `Group by` 按钮：computed `font-family` 为 **Arial**（浏览器 `<button>` 默认），同排 `Group by` 标签与全站 body 均为 `Barlow`；字号/颜色/边框都已走 token（`--fs-md` / `--fw-bold` / `--bg-hover` / `--sel-color`），**唯独漏 `font-family:inherit`**（对照 `.section-tab` / `.rdr-btn` / `.tag-chip` / `.avs-btn` 均有）。用户「不像 Barlow、用我们 Token 了吗」判断准确。
  - Tag Store vs 宽版 Codex 抬头：两者 `.panel-title h3` 同为 16px Barlow 500、`.panel-subtitle` 同为 11px Barlow 400 `--text-primary`，**完全一致**；Tag Store 额外的 34×34 `.icon` / 20×20 SVG 是唯一差异，视觉上把标题右推、造成「名字没宽版 Codex 大」的错觉。
  - Tag 卡片：`.ckp-chip-txt b` 11px / `small` 9px，宽版 Codex 的 `.tag-chip` / `.scn-mod` / `.scn-attr` 均 10px，即卡片字实际已大 1px；按用户「有点小」再放大一档。
  - Meta Stats 点阵：6 列 × 4 行，每格 **15.34×15.34px**（点阵总高 73.4px），确实偏大；左侧五模块组数量 `.ckp-dh-gv` 为 `--text-primary` 亮白，与 `263` 大数争抢焦点。
- **Module Map 选中变黑**（用户「本来就是灰的，还是变黑好，跟 Tag 选中的时候一样」）：`.ckp-cap:hover` 撤掉 `translateY(-2px)` 抬起与同色光晕，底色由 `--bg-hover` 压到 `--sel-bg-dark`（深色纯黑 / 浅色深灰蓝），保留顶部模块色条与 `border-color:var(--mc)`；`.ckp-cap-ab` 改 `--text-on-accent`、`.ckp-cap-ct` 同色 75% 透明度，深浅两色均清晰；`:active` 同步去位移。`.ckp-cap` 无持久化 `.selected` 态（点击即打开 Atlas 详情面板），故「选中那一刻」即 hover/按下态。
- **Group by 字体归位**：`.all-scn-seg button` 与 `.all-scn-clear` 补 `font-family:inherit`，跟随 `--font-sans`（内嵌 Barlow 400/500），与同排 `Group by` 标签及全站统一；字号/配色/间距不动。
- **Meta Stats 收精致**：`.ckp-dotgrid` 由 `repeat(6,1fr)` 改 `repeat(8,1fr)`（23 格 = 8/8/7 三行，每格 10.5px、点阵高 39.5px，较原 73.4px 降约 46%），内描边 `rgba(0,0,0,.18)` 减淡至 `.12`；亮格仍按 `getCockpitHealth().getModulesTouched()` 的 `touched.color` 状态分档色（当前 22% = 5/23 红）。浅色 `:root.light` 补 `--donut-empty:var(--border-light)`（既有 token，零新增色值），避免深灰空点反比状态亮格更抢眼。左侧五模块组数量 `.ckp-dh-gv` 由 `--text-primary` 改 `--text-muted`，退到次要层级。
- **Tag 卡片放大一档**：`.ckp-chip-txt b` 由 `--fs-md`(11px) → `--fs-lg`(12px)，`small` 由 `--fs-xs`(9px) → `--fs-sm`(10px)；Cockpit Scenario Tag 与 Tag Store 共用 `_scenarioChip`，两处同步。
- **已确认保持不动**：Scan Now 竖排 `Scan / Now` 文字、Attention 6px 小方角边框 + 纯文字，均按用户「就这样了」维持 22:30 版。
- **验证**：`npm run check` 38/38 + token_guard 11/11 全过（裸值 11 条，只减不增）；深色主 token 块（`src/css/style_1.css` 的 `:root`，12817 字符、md5 `2cef2d95`）与 0.8.7a 逐字节一致；实测深色 cap hover 纯黑底白字无抬起无阴影、浅色 cap hover 深灰蓝底白字、Group by 按钮 Barlow、点阵 8 列 10.5px 格、模块组数字灰、chip 12px/10px、手机 390px 横向溢出 0、无 JS 报错。

### 18. Meta Stats 点阵改 5×5 真方块 + 模块组缩窄留白 + 文案合并（00:40 增量，上线，版本号沿用 0.8.7b）
- **改前备份**：`backup_2257/{app-view.js,view-assets.js,style_0.css,index.html}` 存于临时区（即 22:50 已上线版），便于按需回退。
- **用户口径**：「圆不好看，要做方块；模块组再往左边推、比例整个缩小，跟矩阵留点距离；5/23 跟 modules touched 应该放在一起，现在被点阵隔开读起来不通」。
- **点阵改 5 列 × 5 行真方块**：`.ckp-dotgrid` 由 `repeat(8,1fr)`（8×3、10.5px 圆角格）改为 `repeat(5,9px)` + `justify-content:center` + `width:auto`（5/5/5/5/3，共 23 格、每格 9×9px）；`.ckp-dotgrid i` 的 `border-radius` 由 `var(--radius-sm)`(6px，近圆) 改 `1px` 真方块，亮格仍按 `touched.color` 状态分档色（当前 5 红 / 18 暗）。
- **数字与说明合并成一句**：`src/view/app-view.js` 把 `<small>${touched.covered}/${touched.total}</small>` 从 `.ckp-dotstat-top` 移出，与 `.ckp-donut-cap` 合并为 `${touched.covered}/${touched.total} modules touched`（点阵下方）；`.ckp-dotstat-top` 只留 `22%`（点阵上方）；`.ckp-donut-cap` 字号 `--fs-xs` + `white-space:nowrap` 保证单行不折行，删去不再使用的 `.ckp-dotstat-top small` 规则。
- **模块组缩窄 + 留白**：`.ckp-dh-left` 由 `flex:1` 改 `flex:0 1 58%`（进度条整体收窄往左）；`.ckp-dh-donut-wrap` 由 `flex:0 0 112px` 改 `flex:0 0 90px;margin-left:auto`（靠右、与左组之间留出约 117px 间距，三者同轴居中）。
- **验证**：`npm run check` 38/38 + token_guard 11/11 全过；深色主 token 块（12817 字符、md5 `2cef2d95`）与 0.8.7a 逐字节一致；深色/浅色实测点阵 9×9px r1、5 亮 18 暗、`22%` 在上 + `5/23 modules touched` 单行在下、左组留白 117px、浅色空点 `--border-light` 清晰；手机 390px 横向溢出 0、无 JS 报错。
- **状态**：仅落地本地 `src/` 与构建产物，线上仍为 22:50 版（8×3 点阵）；待确认后再推送覆盖线上链接。

### 19. Meta Stats 比例收匀 + Module Map 上浮回归（23:10 增量，直接上线，版本号沿用 0.8.7b）
- **改前备份**：`backup_2310/{app-view.js,view-assets.js,style_0.css,index.html}` 存于临时区（即 22:57 本地落地版），便于按需回退。
- **用户口径**：「当中没必要空那么大；矩阵再放大一点点、模块组进度条再往右移个 5%，一个占 25%、一个占 65%、剩 10% 给当中；Module Map 变黑改对了，但把往上提去掉了，Tag 还往上浮呢」。
- **Meta Stats 比例收匀**（`src/css/style_0.css`）：左侧模块组 `.ckp-dh-left` `flex:0 1 58%` → `flex:0 1 65%`（往右延展约 34px）；右栏 `.ckp-dh-donut-wrap` `flex:0 0 90px` → `flex:0 0 100px` 仍靠右；点阵 `.ckp-dotgrid` `repeat(5,9px)` → `repeat(5,10px)`（格 10×10px、点阵 66px）。实测 492px 容器内：左组 320px(65%) / 中间留白 72px(15%) / 右栏 100px(20%)，较上一版留白 116px(24%) 收窄约 38%，既不挤也不空；`22%` 在上、`5/23 modules touched` 单行在下保持不变。
- **Module Map 上浮回归**：`.ckp-cap:hover` 在变黑（`--sel-bg-dark` + 模块色描边 + 反白字、无光晕）基础上补回 `transform:translateY(-2px)`，`.ckp-cap:active` 同步 `transform:translateY(0)`，与 Scenario Tag `.ckp-chip:hover` 的上浮语言完全一致；`.ckp-mm-body` 顶部 8px 留给首排上浮，不会裁切。
- **验证**：`npm run check` 38/38 + token_guard 11/11 全过（裸值 11 条，只减不增）；深色主 token 块（`src/css/style_1.css` 的 `:root`，12817 字符、md5 `2cef2d95`）与 0.8.7a 逐字节一致；深浅两色与手机 390px 实测无溢出、无 JS 报错。

### 20. 健康环回归 + 中间留白收至 10%（00:40 增量，上线，版本号沿用 0.8.7b）
- **改前备份**：`backup_2316/{app-view.js,view-assets.js,style_0.css,index.html}` 存于临时区（即 23:10 已上线点阵版），便于按需回退。
- **用户口径**：「还是把健康环找回来；模块组数字灰掉、进度条不能太接近健康环，当中稍微空一点出来、留 10% 差不多；不要像以前这么靠近；矩阵确实比较难加，试过了就算了」。
- **恢复健康环**：`src/view/app-view.js` 从 5×5 点阵恢复原 22% 甜甜圈（`conic-gradient(${touched.color} 0 ${touched.pct}%, var(--donut-empty) ${touched.pct}% 100%)` + `.ckp-donut-hole` + `.ckp-donut-txt` 内 `22%` / `5/23` + 下方 `.ckp-donut-cap`「modules touched」）；`src/css/style_0.css` 删去不再使用的 `.ckp-dotstat*` / `.ckp-dotgrid*` 规则，保留 `.ckp-donut*` 与浅色 `--donut-empty:var(--border-light)` 覆盖。环自成一套语义、不受模块组影响。
- **间距收到 10%**：`.ckp-dh-left` `flex:0 1 65%` → `flex:0 1 69%`，`.ckp-dh-donut-wrap` `flex:0 0 100px` → `flex:0 0 104px`（与 104px 环同宽，仍 `margin-left:auto` 靠右）。实测 492px 容器内：左组 69%(339px) / 留白 48px(10%) / 环 104px(21%)，较 23:10 版 72px 留白再收 24px，且不像最初 `flex:1` 那样贴住环。左侧五模块组数字 `.ckp-dh-gv` 保持 `--text-muted` 灰化（深色 `rgb(139,148,158)` / 浅色 `rgb(101,109,118)`）。
- **验证**：`npm run check` 38/38 + token_guard 11/11 全过；深色主 token 块（12817 字符、md5 `2cef2d95`）与 0.8.7a 逐字节一致；深浅两色实测环 104px、22% 与 5/23 清晰、留白 48px、模块组数字灰；手机 390px 横向溢出 0、无 JS 报错。
- **状态**：仅落地本地 `src/` 与构建产物，线上仍为 23:10 版（5×5 点阵）；待确认后再推送覆盖线上链接。

### 21. 全局表单控件字体兜底回 Barlow（本地落地版，待确认上线，版本号沿用 0.8.7b）
- **改前备份**：`backup_2330/{style_0.css,CHANGELOG_v0.8.7b.md}` 存于临时区（即 23:16 已上线健康环版），便于按需回退。
- **用户口径**：「雷达区 Last scan / Demo / matrix / filter / Scanner 里 Standard Scan 等按钮、finding table 好像都不是 Barlow，把不是 Barlow 的直接修掉，系统里没有别的字体」。
- **根因**：全站只有 `body{font-family:var(--font-sans)}`，缺一条表单控件兜底；浏览器 `<button>/<input>/<select>/<textarea>` 不自动继承 body 字体，全部掉回默认 Arial。此前只在 `.all-scn-seg button`、`.section-tab`、`.tag-chip`、`.rdr-btn`、`.confirm-btn` 等个别类上补过 `font-family:inherit`，覆盖面不全。
- **修复**：`src/css/style_0.css` 在 `body{...}` 后紧接补一条全局兜底 `button,input,select,textarea{font-family:inherit}`；一处覆盖全部表单控件（顶栏搜索框 / 📂 / 🌙 / ＋、Radar Filter `.rdr-q`、Scanner `.st-btn` 与 8 个 `.ld-opt`、LLM model/API Key、Loader 选项、批量下拉等），不新增色值、不碰深色主块。刻意等宽的场景（`.ld-paste` 粘贴框、`.rdr-tbl .rdr-child td`、`.rdr-ftbl .rdr-bval/.rdr-sval` 值对比列）仍显式用 `var(--font-mono)`，优先级高于全局兜底，不受影响。
- **验证**：`npm run check` 38/38 + token_guard 11/11 全过；深色主 token 块（12817 字符、md5 `2cef2d95`）与 0.8.7a 逐字节一致；实测可见表单控件 27/27 全部 Barlow（此前 0/27），Barlow 字体已加载；深浅两色与手机 390px 无溢出、无 JS 报错。
- **状态**：仅落地本地 `src/` 与构建产物，线上仍为 23:16 版；待确认后推送覆盖线上链接。

### 22. 等宽字体统一回 Barlow + 健康环左移对齐 RA（23:36 增量，上线，版本号沿用 0.8.7b）
- **改前备份**：`backup_2336/{style_0.css,radar-view.js,CHANGELOG_v0.8.7b.md}` 存于临时区（即 23:16 已上线健康环版），便于按需回退。
- **用户口径**：「字号先不变，所有都变成 Barlow，记一笔我们是从等宽变成 Barlow 的；Last scan 那行 Matrix 字体奇怪；健康环往左再移一点，移到 RA 那边，不用靠太远，往上推一版时一起改」。
- **等宽 → Barlow（字号/字重/配色全不动）**：把第 21 节保留的 7 处刻意等宽 `font-family:var(--font-mono)` 全部改 `var(--font-sans)`（内嵌 Barlow 400/500）——`style_0.css` 3 处（`.loader-paste-area` / `.ld-paste` / `.ld-dest-name`）+ `radar-view.js` 4 处（`.rdr-tbl tbody tr.rdr-child td` / `.rdr-dev` / `.rdr-ftbl .rdr-bval` / `.rdr-ftbl .rdr-sval`）。全站唯一字体从此为 Barlow，无第二套字体；Last scan 矩阵行 `[RET] × [BP] × [9 Fields]`（`.rdr-ls-meta`）本就继承 body 的 Barlow，用户线上看到的 Arial 随本版字体兜底一并消失。
- **健康环左移对齐 RA**：`.ckp-dh-donut-wrap` 在 `margin-left:auto` 基础上补 `margin-right:var(--sp-3)`（12px，既有 token），环从贴面板右边界（中心 997）左移到中心 985，与下方六要素最右 RA 胶囊中心 983 几乎垂直对齐；与左侧模块组进度条间距由 48px 收到 37px（约 7.5%），右侧不再贴边、也不挤左侧。
- **验证**：`npm run check` 38/38 + token_guard 11/11 全过；深色主 token 块（12817 字符、md5 `2cef2d95`）与 0.8.7a 逐字节一致；实测 Cockpit / Radar / Scanner 三视图文本节点 **0 处非 Barlow**、可见表单控件全 Barlow（含等宽改后）；手机 390px 横向溢出 0、无 JS 报错。
- **合并上线**：第 21 节全局表单控件字体兜底与本节一并推到原分享链接。

### 23. Last scan 抬头三处改齐（23:50 增量，上线，版本号沿用 0.8.7b）
- **改前备份**：`backup_2350/{view-assets.js,radar-view.js,app-view.js,CHANGELOG_v0.8.7b.md}` 存于临时区（即 23:36 已上线版），便于按需回退。
- **用户口径**：「可以，把 Last scan 那三处改齐」（对应上一轮指出的 emoji 菱形、字号字距不统一、矩阵分隔符挤得像等号）。
- **① 状态 emoji → 统一 SVG**：`src/view/view-assets.js` 的 `ICON` 库新增 4 枚 14×14、1.8 线宽、`currentColor` 状态图标 `stPending`（时钟）/ `stFailed`（警示三角）/ `stOk`（勾圈）/ `stDemo`（剪贴板）；`_radarLastScanView()` 的 `statusIcon` 四处 emoji（`⏳`/`⚠️`/`✅`/`📋`）全部替换为对应 `ICON.st*`，Cockpit `.ckp-radar-v` 兜底默认也同步改 `ICON.stPending`。SVG 继承 `statusColor`，杜绝 `📋` 在无彩色 emoji 字体环境显示成空心菱形 ◇，也消掉这批状态 emoji 与产品 SVG 图标的两套并存。
- **② 三块字号字距拉齐**：`.rdr-ls-pfx` 由 `font-size:var(--fs-xl)`(14px) + `letter-spacing:.04em` 改为 `font-size:var(--fs-lg)`(12px) + `letter-spacing:normal`，与 `.rdr-ls-status` / `.rdr-ls-meta` 三块统一 12px Barlow 500、无字距；补 `.rdr-ls-status svg,.ckp-radar-v svg{vertical-align:-2px}` 让 14px 图标与 12px 文字视觉居中。手机端 `.rdr-ls-pfx` 原已是 `--fs-lg`，不受影响。
- **③ 矩阵分隔符松开**：`_radarFmtMatrix` 与 `fullMatrix` 的 `" × "` 改为 `"\u2002×\u2002"`（两侧 en space，不被 HTML 折叠），`[RET] × [BP] × [9 Fields]` 视觉上不再挤成 `[RET]=[BP]=[9 Fields]`；三处矩阵（Cockpit / Radar 头部 / Scanner 面板）同源同步。
- **验证**：`npm run check` 38/38 + token_guard 11/11 全过（裸值 11 条，只减不增）；深色主 token 块（`src/css/style_1.css` 的 `:root`，12817 字符、md5 `2cef2d95`）与 0.8.7a 逐字节一致；深浅两色与手机 390px 实测三块同为 12px Barlow、SVG 图标清晰、矩阵分隔符松开、横向溢出 0、无 JS 报错。

### 24. Last scan 状态图标回退彩色 emoji（00:02 增量，上线，版本号沿用 0.8.7b）
- **改前备份**：`backup_0002/{view-assets.js,radar-view.js,app-view.js,CHANGELOG_v0.8.7b.md}` 存于临时区（即 23:50 SVG 版），便于按需回退。
- **用户口径**：「这 emoji 都是哪里用的？我都不知道啊，才四个，我只知道 Demo 这个；改掉也不好看呢，白白的有什么好看的？还是之前鲜艳的好看」。
- **回退原因说明**：第 23 节把状态 emoji 换 SVG 是为消除无头浏览器截图里 📋 显示成空心菱形 ◇ 的观感；该现象仅出现在无彩色 emoji 字体的测试环境，用户真实设备显示彩色 emoji，故 SVG 反而失去鲜艳度。四个状态图标仅用于 `_radarLastScanView()`（Radar Last scan 抬头 + Cockpit 首页 Last scan 行同源）：⏳ No Scan Yet / ✅ Complete / ⚠️ Failed / 📋 Demo。
- **回退内容**：`radar-view.js` 的 `statusIcon` 四处 `ICON.st*` 改回原 emoji、`app-view.js` 兜底默认改回 `⏳`；`view-assets.js` 删去第 23 节新增的 4 枚 `st*` SVG；`radar-view.js` 删去不再需要的 `.rdr-ls-status svg,.ckp-radar-v svg{vertical-align:-2px}`。**保留**第 23 节的字号字距拉齐（三块 12px Barlow 500 / 无字距）与矩阵分隔符 `\u2002×\u2002` 松开。
- **字号实测复核**：`.rdr-ls-pfx` / `.rdr-ls-status` / `.rdr-ls-meta` 三块 computed 全为 12px / 500 / Barlow / `letter-spacing:normal`，行高同 19.2px；`[RET]` 显大系全大写 + 方括号竖线撑满字框的视觉错觉，非字号差异。
- **验证**：`npm run check` 38/38 + token_guard 11/11 全过；深色主 token 块（12817 字符、md5 `2cef2d95`）与 0.8.7a 逐字节一致；实测 📋 Demo 彩色 emoji 回归、三块 12px 齐平、矩阵分隔符松开、手机 390px 无溢出、无 JS 报错。

### 25. 搜索点进具体条目 + 未内嵌措辞（00:40 增量，上线，版本号沿用 0.8.7b）
- **改前备份**：`backup_0015/{style_0.css,app-view.js,app-controller.js,app-model.js,constants.js,CHANGELOG_v0.8.7b.md}` 存于临时区（即 00:02 已上线版），便于按需回退。
- **用户口径**：「搜索是得改，命中了但去不了相关条目，就给打开一个标准 Codex，以前是可以的；零写成杠；彩色小点不能留（有颜色代表有六要素）；Not embedded 可以；标准 Codex 空态按建议改；其他解释、数字标签先不动」。
- **① 搜索点进条目**（`src/controller/app-controller.js`）：结果卡点击原本只做 `handleModuleClick(target)` + `switchSection(A)`，渲染出的 `data-id` 完全未被使用。现新增 `_focusSearchItem(id, tcode)`，在面板渲染后按 `data-id` 精确匹配 `#sectionContent [data-item-id]`（`.item-card` / `.ra-report-item` / `.ip-collapsible-group`）；若跨模块组合条目被 `_resolveSearchModule` 解析到主模块导致 id 不在当前分组，则按 `tcode` 兜底匹配卡片 `.tag-tcode`。目标位于折叠组内时先展开 `.ip-collapsible-body` 与箭头，再加 `.search-hit` 高亮并 `scrollIntoView({block:"center"})`。`src/css/style_0.css` 末尾补 `.search-hit`（`--accent-blue` / `--accent-blue-light` / `--shadow-md`，零新增色值）。实测搜 MIGO 点第一条：自动展开 Inventory Management 组，高亮并滚到 `Goods Receipt`（`goods-receipt-posting`）。类型筛选仍为写了半截（`globalSearchScope` 读取逻辑在、模板无选择器），本轮未动。
- **② 未内嵌措辞（全英文，只动文案与显示，不动数据结构）**：
  - `src/view/app-view.js` Module Map 空卡 `.ckp-cap-ct`：`${m.entryCount}` → `${m.entryCount || "—"}`（18 个 0 显 `—`）；六要素小点保持空卡全灰（`.ckp-dot-empty`），顶部 2px 模块身份色条按模块分组保留。
  - `src/view/app-view.js` Meta Stats 环下说明：`modules touched` → `modules embedded`（`5/23` 语义明确为内嵌覆盖）。
  - `src/model/app-model.js` Attention：`${zero} modules need data` → `${zero} modules not embedded`，`Zero entries captured` → `No embedded entries`（按钮 `Import` 保留，点击仍打开 Loader）。
  - `src/constants.js` `noIntegrationPoints.en`：`No integration points` → `No embedded integration points`（标准 Codex 空态）。
- **本轮明确不动**：Atlas 图谱点无数据模块时其余节点淡出（`.dimmed{opacity:.15}`）、0 值组 2px 色点、数字分母解释与标签、Radar 空列/空面板、按需加载与加载按钮（无真实分片数据源）、P2 各项。
- **验证**：`npm run check` 38/38 + token_guard 11/11 全过（裸值 11 条，只减不增）；深色主 token 块（`src/css/style_1.css` 的 `:root`，12817 字符、md5 `2cef2d95`）与 0.8.7a 逐字节一致；实测措辞四处到位、FM 六点全灰、搜索命中展开+高亮+滚入可视区、手机 390px 横向溢出 0、无 JS 报错。
- **状态**：已合并上线，随第 26、27 节一并推送覆盖原分享链接。

### 26. 搜索 IP 条目定位修复 + 六要素空态措辞统一（00:40 增量，上线，版本号沿用 0.8.7b）
- **改前备份**：`backup_0024/{app-view.js,app-controller.js,constants.js,CHANGELOG_v0.8.7b.md}` 存于临时区（即第 25 节本地版），便于按需回退。
- **用户口径**：「搜索框是不是只能定位第一条啊，第二条开始就没用吗；no embedded 那个也不能只写 IP 啊，别的要素没有 embedded 呢」。
- **① 搜索定位**：先做全量诊断（7 个查询词 × 每条结果逐条点击，共 49 条）。非 IP 条目（os/md/td/bp/ra）第 2 条起本就能按 `data-id` 精确定位；真正全部失效的是 **IP（跨模块组合）条目**——`_renderIPPoint` 渲染的 `.item-card` 没有 `data-item-id`，且 `_renderIPSection` 默认只渲染首个 partner 的点、搜索点击未切 partner，`tcode` 兜底因此命中错误 partner 的卡或落空（49 条中 15 条 MISS，全为 IP）。修复：
  - `src/view/app-view.js` `_renderIPPoint`：`.item-card` 补 `data-item-id="${e.id||""}"`（31 条 IP 均有 id）。
  - `src/controller/app-controller.js` `_focusSearchItem(id, tcode, rawModule, element)`：当结果 `element === "ip"` 且处于 IP 分组时，先按 `rawModule` 中不同于 `currentModule` 的一段算出 partner，调用 `_switchIPPartner(partner)` 渲染该 partner 的点，再按 `data-item-id` 精确匹配、加 `.search-hit` 并滚入可视区；调用处传入 `K.dataset.module, A`。
  - 复测同样 7 词 49 条（含 12 条 IP）：**49/49 命中、0 MISS**，每条搜索卡对应的具体条目均能高亮定位。
- **② 六要素空态措辞统一**：`src/constants.js` `noEntriesFor.en`：`No %s entries yet` → `No embedded %s entries`。此前仅 IP 空态写了 `No embedded integration points`，其余五要素仍是 `No OS/MD/TD/BP/RA entries yet`（暗示"还没有数据"），与「未内嵌 ≠ 没有数据」口径矛盾；现六要素统一为 `No embedded OS/MD/TD/BP/RA entries` + `No embedded integration points`。
- **验证**：`npm run check` 38/38 + token_guard 11/11 全过（裸值 11 条，只减不增）；深色主 token 块（12817 字符、md5 `2cef2d95`）与 0.8.7a 逐字节一致；实测 FM/QM/PM 六要素空态统一到位、搜索 49/49 定位、手机 390px 无溢出、无 JS 报错。
- **状态**：已合并上线，随第 25、27 节一并推送覆盖原分享链接。

### 27. 六要素空态彻底统一 + Loader 导航按钮（00:40 增量，上线，版本号沿用 0.8.7b）
- **改前备份**：`backup_0034/{app-view.js,app-controller.js,constants.js,style_0.css,CHANGELOG_v0.8.7b.md}` 存于临时区（即第 26 节本地版），便于按需回退。
- **用户口径**：「为啥 IP 特殊呢，要分开写？就跟其他要素一样写吧，后面统一加 `, please load them though`，后面加一个 loader 的导航按钮，你觉得咋样」。
- **改动**：
  - `src/constants.js`：删去 IP 专用的 `noIntegrationPoints`；`noEntriesFor.en` 统一为 `No embedded %s entries, please load them though`。IP 不再单独写空态文案，六要素全部走同一模板（IP 的 `%s` 为 `IP`，产出 `No embedded IP entries, please load them though`）。
  - `src/view/app-view.js`：新增 `_emptyEntries(badge)`，统一输出 `<div class="empty-state"><p>文案</p><button class="empty-state-cta" data-open-loader="1">Import</button></div>`；`renderSectionContent`（OS/MD/TD/BP/RA）与 `_renderIPSection`（IP）均调用它。按钮文案复用 `p("importBtn")` = `Import`，与 Attention 的导入入口一致。
  - `src/controller/app-controller.js`：`#detailPanel` 点击委托新增 `[data-open-loader]` → `this.showLoader("data")`，直接打开产品内 Loader（data 模式），与头部 `jsonLoadBtn` 同源。
  - `src/css/style_0.css`：新增 `.empty-state-cta`（与 `.ckp-att-src` 同色系，沿用 `--accent-blue-light` / `--accent-blue` / `--border-thin` / `--radius-sm` / `--sp-1` / `--sp-3` / `--fs-sm` / `--fw-bold`，字体继承全局 Barlow，零新增色值）。
- **验证**：`npm run check` 38/38 + token_guard 11/11 全过（裸值 11 条，只减不增）；深色主 token 块（12817 字符、md5 `2cef2d95`）与 0.8.7a 逐字节一致；实测 FM/QM/PM 六要素文案全统一、Import 按钮 Barlow 居中、点击打开 Loader、深浅两色与手机 390px 无溢出、搜索定位 29/29 不回归、无 JS 报错。
- **状态**：已合并上线：第 25–27 节随本次推送一并覆盖原分享链接（构建 md5 `8d6a19d47e69885712312fc10e3d308f`）。
