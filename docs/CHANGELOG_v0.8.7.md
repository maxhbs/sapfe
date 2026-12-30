# SAPfe v0.8.7 变更记录（浅色主题 + 版本号）

> **交接提示（0.8.7a 追加）**：本版事实源为单文件 HTML；**下一版 0.8.7a 起已改回 `src/` 拆分源码 + `build.py` + `npm run check` 自检**，请从 0.8.7a 基线继续，不要直接改单文件 HTML。详见 `README_交接.md` 与 `CHANGELOG_v0.8.7a.md`。

> 基线：线上 v0.8.6（build `10533aa2d1a5165523d01fcfbe839620`，MD5 `f4e53e96e96e2bd83c59f60b91b8efdb`）
> 成品：`SAPfe_v0.8.7.html`（单文件 HTML，零后端，build `d05d5d0970e6f04e233c1aec35c17f44`）
> 范围：**浅色主题 + 版本号 + 非浅色改动（23 模块图标重梳理、主页 Data Health→Meta Coverage→Meta Stats、loader Type 的 Data→Meta、Hub 节点补 affects）+ 2026-12-25/26 微调（Scan Now 字重回归、IP 去星号、场景相关模块并集）；深色主题配色一字未动**（代码级比对深色 `:root` 块完全一致）
> **配色铁律：色相零改动**——58 个改值 token 全部严格锁定原色相 H，最大 ΔH = **0.33°**（8-bit 取整误差，视觉不可辨），只压明度 / 降饱和；选中态相关色 ΔH ≤ 0.86°。**没有任何一处把红调成蓝、或改变任何对象的色相。**

---

## 一、改动结构总览（回答"包在函数内还是分散"）

| 处 | 位置 | 形态 | 说明 |
|---|---|---|---|
| ① | CSS `:root.light` 块 | **集中声明** | 全部浅色真源值集中在这一块：58 个锁色相 token + 3 条选中态规则 + 1 处边框修复 |
| ② | `injectDerivedTokens()` 函数 | **单个函数加 1 行** | 仅增加 `if (root.classList.contains("light")) return;`，让浅色跳过深色派生 |
| ③ | 版本号 / 构建哈希（6 处） | 分散的固定字符串 | `<title>`、build-hash 注释、`<meta name="build">`、`APP_VERSION`、cache-bust 短哈希、`BUILD_HASH` |

共 10 个差异块（浅色主题部分），其中 6 个是版本号/哈希。**不是"包在一个函数里"，也不是"散落各处"**：浅色配色是声明式单一真源（全部在 `:root.light`），JS 只动一个函数的一行。没有新增任何外挂 CSS/JS 文件，没有引入新色系或新派生函数。

另有两条非浅色改动（见 §2.7、§2.8），分别是一行 CSS 字重与一处图标映射表 `Y`，同样高度集中。

---

## 二、浅色主题逐项改动

### 2.1 底色：不动
`--bg-primary: #EAEFF5`、`--bg-secondary: #E0E7F0` 保持 0.8.6 原值。低饱和灰降饱和会让色相 H 的计算值漂移，且非阅读体验瓶颈，故不碰。

### 2.2 修复真 bug：模块顶彩线被冲掉
`:root.light .module-card` 原先用了 `border-color:var(--border-color)` 简写，会把 `.module-*{border-top:3px solid …}` 的 `border-top-color` 一并重置，导致浅色模块顶彩线失效。改为只设左/右/下三边，顶彩线恢复。

### 2.3 新增浅色单一真源（58 个 token，全部锁色相）
原则：**锁定 0.8.6 浅色下每个 token 的实际色相 H（ΔH ≤ 0.33°），保留沉稳的饱和度/明度档位，仅把明度压到白底对比 ≥4.5:1**。暗色 `business()` / `frosted()` 派生结果在浅色下由真源直接给出。

| 分类 | 0.8.6 浅色实际生效 → 0.8.7 | ΔH | 白底对比 |
|---|---|---|---|
| 模块顶彩线 红 | `#ef4444 → #C53030` | 0.00° | 3.76 → 5.47 |
| 模块顶彩线 蓝 | `#60A5FA → #2B67B0` | 0.18° | 2.54 → 5.72 |
| 模块顶彩线 黄 | `#fde047 → #8A7400` | 0.00° | 1.32 → 4.59 |
| 模块顶彩线 绿 | `#10b981 → #0E7A56` | 0.12° | 2.54 → 5.33 |
| 模块顶彩线 紫 | `#8B5CF6 → #6D46C7` | 0.17° | 4.23 → 6.27 |
| 模块顶彩线 粉 | `#F472B6 → #BE3A7F` | 0.02° | 2.65 → 5.12 |
| 六要素 OS/MD/TD/BP/IP/RA | `#C54F4F`/`#6496D4`/`#D2BD52`/`#8361CF`/`#2D886A`/`#D171A3` → `#A63636`/`#2B66B0`/`#8A7300`/`#6E46C7`/`#0E7A56`/`#BE3A7F` | ≤0.22° | 4.63~6.56 |
| 六要素 CFG/ENH（当字）、表头棕 | `#FDE047 → #8A7400` / `#746350 → #7A562E` | 0.00° / 0.09° | 4.59 / 6.57 |
| 模块组 core/finance/logistics/industry/cloud | `#5176BC`/`#CA7D81`/`#649C74`/`#C37E97`/`#8D8D8D` → `#3F63A8`/`#A85256`/`#2E7D45`/`#A85573`/`#757575` | ≤0.33° | 4.61~5.90 |
| 状态色 7 档 + 健康环 | `#BE95FF`/`#FA4D56`/`#FF8A3D`/`#F1C21B`/`#78A9FF`/`#42BE65`/`#8D8D8D` → `#7F3AED`/`#C53038`/`#C2540C`/`#8A6C00`/`#2B5BB0`/`#0E7A2C`/`#767676` | ≤0.27° | 4.54~6.51 |
| 场景色 5 支 | `#60A5FA`/`#fde047`/`#f97316`/`#34D399`/`#8B5CF6` → `#2B67B0`/`#8A7400`/`#C2570C`/`#0E7A53`/`#6D46C7` | ≤0.22° | 4.50~5.72 |
| Hub In / Out、Notes 差异 | `#9B86CC`/`#BB7E54`/`#CBBE79` → `#785CB8`/`#9A5B30`/`#8A7400` | ≤0.26° | 4.59~5.37 |
| 标签 Tcode/Table/Cfg（当字） | `#58a6ff`/`#C77F4E`/`#FFD60A` → `#1F6ABF`/`#9A5628`/`#8A7300`（底带 1F 透明度沿用） | ≤0.10° | 4.63~5.62 |
| 数字高亮 / 流程线 / 基石（当底） | `#0891B2`/`#22D3EE`/`#FACC15` → `#0A6D85`/`#0894A9`/`#E5B908` | ≤0.12° | 数字 3.68→5.93；基石 1.53→1.86（去荧光） |

> 特别说明：0.8.6 的中性灰 `#8D8D8D` 无色相（S=0），本版一律压为同色中性深灰 `#767676` / `#757575`，**未给它们添加任何暖棕或冷蓝色偏**。

### 2.4 选中态：取消纯黑底反白，青柠同色相
`--sel-bg-dark: #000 → #1F2937`，并新增 3 条 `:root.light` 规则，把 header 当前视图、Atlas 激活分类组由「青柠底 + 纯黑底反白字」改为「青柠同色相浅底 `#EBF6DA` + 深绿字 `#4B671E` + 描边 `#7FBB1B`」。三者全部锁定青柠原色相 H≈82.7°（ΔH ≤ 0.86°），**不再变灰蓝**，深字对浅底对比 5.68。

### 2.5 派生函数浅色分支（关键工程点，1 行）
`injectDerivedTokens()` 把派生结果以内联样式写到 `<html style>`，优先级高于 `:root.light`，会把真源值锁死。0.8.7 在清空旧内联值后加一行：

```js
if (root.classList.contains("light")) return;
```

浅色结果色全部由 `:root.light` 真源直给；深色仍按 `-primary` 锚点派生写入，逻辑不变。这替代了外挂 `light-patch.js` 的方案，保持单一真源。

### 2.6 版本号 / 哈希（6 处）
`<title>`、`build-hash` 注释、`<meta name="build">`、`APP_VERSION`、cache-bust 短哈希 `h`、`BUILD_HASH` 全部 `0.8.6 → 0.8.7`；历次微调哈希滚动更新，**2026-12-25 最终哈希 `4abab6d73438ba6b7bffdfd5179104ff`（短 `4abab6d7`）**，触发移动端硬刷（详见 §2.13）。

### 2.7 【非浅色，已回退】Scan Now 字重
`.ckp-ring-txt b`（主页彩虹环内 "Scan / Now" 两行）曾短暂改为字面量 `font-weight:700`；因 ① 用字面量而非 token（破「颜色/字/间距全走变量」纪律）、② 与区块标题 `--fw-heading`(700) 撞字重显得一模一样，**2026-12-25 已回退为 `font-weight:var(--fw-normal)`（=500）**，全站字面量 `font-weight:700` 归零。浅色下 500 显细属深底白字 vs 白底深字的光学差（内嵌 Barlow 仅打包 400/500，700 为合成粗体），浅色补偿方案暂未实施（用户决定先不改）。

### 2.8 【非浅色】23 模块图标重梳理
标准 codex 左上角图标来自单一映射表 `Y`（L1445 附近，仅 `renderModulePanel` 一处引用）。原 23 个图标有 **7 组完全重复、14 个模块撞图**，且多处语义不符。按模块语义重排，风格统一 Feather（18×18、stroke 2、currentColor），**23 个图标零重复**：

| 码 | 全称 | 原 → 新 | 理由 |
|---|---|---|---|
| fi | Financial Accounting | $ → $ | 保留 |
| co | Controlling | 柱状图 → 柱状图 | 保留 |
| mm | Materials Management | 立方体 → 立方体 | 保留 |
| sd | Sales & Distribution | 购物车 → 购物车 | 保留 |
| pp | Production Planning | 扳手 → **齿轮** | 扳手归维护；生产=齿轮运转 |
| fm | Funds Management | 窗口 → **饼图** | 资金分配/预算 |
| fscm | Financial Supply Chain | 脉冲线 → **链条** | 供应链=链接；与 ibp 拆开 |
| tr | Treasury | $ → **盾牌** | 与 fi 拆开；金库/资金保障 |
| gr | Group Reporting | 层叠 → 层叠 | 保留 |
| re | Real Estate | 房子 → 房子 | 保留 |
| im | Investment Management | 窗口 → **上升折线** | 投资增长；与 fm 拆开 |
| ps | Project System | 文件夹 → **任务板** | 项目任务清单 |
| pm | Plant Maintenance | 扳手 → 扳手 | 保留 |
| qm | Quality Management | 对勾圈 → 对勾圈 | 保留 |
| plm | Product Lifecycle | 齿轮 → **循环箭头** | 生命周期；齿轮挪给 pp |
| ibp | Integrated Business Planning | 脉冲线 → **日历** | 计划；与 fscm 拆开 |
| ewm | Extended Warehouse | 房子 → **包裹箱** | 仓储；与 re 拆开 |
| arb | Ariba | 人群 → **采购袋** | 采购云 |
| gts | Global Trade Services | 地球 → 地球 | 保留 |
| tm | Transportation Mgmt | 卡车 → 卡车 | 保留 |
| cx | Customer Experience | 心 → 心 | 保留 |
| ret | IS-Retail | 购物车 → **店铺** | 与 sd 拆开 |
| afs | IS-Fashion | 心 → **吊牌** | 与 cx 拆开；时尚零售 |

12 个替换、11 个保留，仅改 `Y` 映射表，不动任何组件逻辑。

### 2.9 【2026-12-25 微调】去掉标准 codex 图标底块
`renderModulePanel` 中 `<div class="icon" style="background:${r}22;color:${r}">` 去掉 `background:${r}22`（模块主色 13% 半透明圆角底块），改为 `style="color:${r}"`。图标裸着继承模块主色，与全站其余 Feather 线性图标用法一致，也减轻"图标视觉重于标题"的压迫感。**图标尺寸不动**（仍由 `.panel-title .icon svg{width:20px;height:20px}` 渲染为 20×20），深浅主题均生效。

### 2.10 【2026-12-25 浅色】修复手机端 6 要素激活态黄底
**现象**：浅色主题下打开标准 codex 的 6 要素标签（OS/MD/TD/BP/RA/IP），手机宽度（≤768px）下点哪个要素激活态都是亮黄 `#FDE047`。

**根因**：浅色补丁 `:root.light .mobile-section-tab.active{background:var(--color-yellow);color:var(--color-dark)}`（位置更靠后、特异性 (0,3,0)）覆盖了原有的 6 条 `.mobile-section-tab[data-elem="xx"].active{background:var(--c-el-xx)}`；同时 `:root.light .mobile-section-tab` 的非激活灰底也排在 6 条要素色之后，形成二次覆盖。深色下浅色补丁不生效，故深色手机端一直正常。

**修复**（全部在 `:root.light` 作用域，不动色相、不动深色）：
1. `:root.light .section-tab.active` / `.mobile-section-tab.active` 文字色由 `--color-dark` 改为 `--text-on-accent`（`#fff`），适配压深后的要素底色（白字对比 4.6~6.4:1）；`.mobile-section-tab.active` 去掉黄底、`border-color:transparent`。
2. 追加 6 条 `:root.light .mobile-section-tab[data-elem="xx"].active{background:var(--c-el-xx)}`（特异性 (0,4,0)），压过非激活灰底，使 6 要素激活态按各自压深要素色显示。

**实测**：桌面与手机（390）浅色下，OS/MD/TD/BP/IP/RA 激活态分别为 `#A63636`/`#2B66B0`/`#8A7300`/`#6E46C7`/`#0E7A56`/`#BE3A7F` + 白字，无黄底；深色 `:root` 与 0.8.6 代码级一致。构建哈希刷新为 `c01d0de7eb19214c4959221cbafbdb24`（短 `c01d0de7`），触发手机端硬刷。

### 2.11 【2026-12-25 非浅色】主页 Data Health → Meta Coverage（最终定名 Meta Stats，见 2.17）
主页 Radar Scan 右侧区块标题由 `Data Health` 改为 `Meta Coverage`（`<span class="ckp-zone-title">` 一处硬编码 + 对应未被引用的 `qDataHealth` 国际化词条同步改名），随后于 **2.17** 再改为 `Meta Stats`。仅改文案，不动配色、不动浅色主题、不动区块布局与数据口径。

### 2.12 【2026-12-25】文档中心页
发布目录下新增 `docs/index.html`（沿用 v0.8.6 文档中心版式），含「打开 SAPfe 产品应用 v0.8.7」入口、`CHANGELOG_v0.8.7.md` 直达卡片，并预留 `src/` 源码包位置。

### 2.13 【2026-12-25 非浅色】主页 IP 去星号，全站统一 `IP`
主页两处六要素渲染（Radar 区 `elCards`、Meta 区 `elBars`）原有 `el.key.toUpperCase() === "IP" ? "IP*" : ...` 给 IP 加星号；而标准 Codex 六要素 tab、搜索结果 badge、雷达筛选 chip 全为无星号 `IP`，且星号对应的「IP = 两模块集成点」脚注早已删除，星号成孤儿符号。按用户确认删除两处三元判断，统一 `const badge = el.key.toUpperCase()`，全站 `IP*` 归零（深浅主题均生效）。**Meta 板块标题与模块组显示方式本轮 park，未改。**

### 2.14 【2026-12-25 非浅色】Module Map 条目数改双算，与标准 Codex 对齐
**背景**：31 条 IP 集成点条目的 `module` 为成对模块（如 `co-fi`）。Module Map 原用 `getModuleEntryCount(e)`（`module.split("-")[0]` 只归字母序在前一方，单算），导致同一模块在 Module Map 与标准 Codex 数字不一致（如 FI 53 vs 58、MM 53 vs 60、PP 44 vs 55、SD 50 vs 58），是产品内部自相矛盾。标准 Codex 用 `getModuleCount(e)`（六要素 sections 求和，IP 两端各计一次，双算），从单模块视角看全自己的集成点是正确的。

**改动**：`getModule(e)` 中 `entryCount: this.getModuleEntryCount(e)` → `this.getModuleCount(e)`（仅此一处，`getModule()` 全项目只被 `_cockpitModuleMapInner` 调用，不牵连 Attention / 组求和 / 健康环等依赖单算口径的区块）。

**结果**：Core5 = FI 58 / CO 63 / MM 60 / PP 55 / SD 58，五模块之和 294 = 263 唯一条目 + 31（IP 两端各计一次），与标准 Codex 逐模块一致。Meta 大数字仍为 263 唯一条目，属不同维度、不冲突；按用户确认 **IP 不加星号、不加脚注说明**。

### 2.15 【2026-12-25 非浅色】场景「相关模块」并集去重，与泳道列头解耦（0.8.6 基线对照定稿）
**统一口径**（已与 PM3 确认，发版基线）：
- **行头 / 列头（泳道）**：严格取数据 `Header.modules` 指定的模块数组，哪个模块就填在哪个模块里；**不补 `steps[].module`、不含 `affects`**。Header 漏填属**数据填错**，修数据，不靠代码兜底。
- **相关模块（Scenario Tag 展示 / 归类）**：**本身模块 ∪ 影响的模块**（`module` ∪ `affects`）全取并集、去重大写，供卡片 chip、`modulesStr`、All Tags 按 Module 分组等展示消费。
- **Hub 语义**：`center` 为中心名，`centerRel: in` = 影响中心、`out` = 中心影响节点；`center + incoming + outgoing` 各节点的 `module` 与 `affects` 全部并入相关模块并集去重。Hub / List / Matrix 的 `Header.modules` 按 `dataPrompt.md` §4.1 可为 `[]`，不影响相关模块并集。

**背景**：0.8.6 基线中 `TagStore._normalize` 的 `out.modules` 既作展示用、又被 `_renderScnSwimlane` / `_renderScnBuild` 当列头起点，且聚合段只取 `steps.module` / `tcodes.affects` / `hub` 节点 module，漏 `tcodes.module`、`steps.affects`、`hub` 节点 affects、matrix objects module，导致新导入的 Hub/List/Matrix 场景多数显示 `—`、在 Tag Store 里分不到模块组。

**改动**（对 0.8.6 的最小改动，全部在 `TagStore._normalize` 与泳道渲染内，深/浅色主题零改动）：
1. 拆出 `laneModules`（原始 `Header.modules`，幂等持久化）专供**泳道列头/行头**；`_renderScnSwimlane` / `_renderScnBuild` 两处列头起点由 `n.modules` 改读 `n.laneModules`，并**删除** 0.8.6 原有的 `for (const s of steps) s.module && !mods.includes(s.module) && mods.push(s.module);` 兜底句。列头严格 = `Header.modules`，不补步骤、不含 affects。
2. 新增 `matrixModules`（matrix objects 的 module，幂等持久化）；`_node` 保留 hub 节点级 `affects`。
3. 聚合段改为**全取并集、去重大写**：`laneModules ∪ 所有 item.module ∪ 所有 item.affects`（覆盖 steps / tcodes / hub center+incoming+outgoing / matrix objects），写回 `out.modules`。展示层所有消费点**一字未改**即自动拿并集。

**明确不做**：Hub 的 `nodes` 若未包在 `hub` 内而平铺在对象顶层，属**未按 Schema 填的数据错误**，代码不兼容、不兜底——Hub 必须写在 `hub` 内（`hub.nodes[]` 或 `hub.{center,incoming,outgoing}`）。

**结果**：5 个种子场景步骤归属模块全部在各自 `Header.modules` 内，列头渲染与 0.8.6 零差异；Swimlane/List/Hub/Matrix 四类均正确显示相关模块；二次归一化幂等实测 PASS。

### 2.16 构建哈希
2.7 回退 + 2.13 去星号 + 2.14 Module Map 双算 + 2.15 场景相关模块并集后，内容派生哈希 `fa1a6a585b82d804aeafb34ef159cc41`（短 `fa1a6a58`），`<meta name="build">` / `var h` / `BUILD_HASH` 三处一致，触发移动端硬刷。（已被 **2.17** 覆盖。）

### 2.17 【2026-12-25 非浅色】Meta 文案定名：Meta Coverage → Meta Stats；loader Type 的 Data → Meta
**背景**：板块重命名定稿（模块组逻辑与进度条完全不动），同时统一导入类型标签的叫法。Attention 检查项仍 park 未动。

**改动**（仅 3 处文案字符串，深/浅色主题、配色、布局、数据口径零改动）：
1. 主页区块标题 `<span class="ckp-zone-title">Meta Coverage</span>` → `Meta Stats`，对应未被引用的 i18n 词条 `qDataHealth.en` 同步 → `Meta Stats`。
2. loader 对话框 `Type` 一组按钮 `Data` → `Meta`（`<button ... data-type="data">Meta</button>`）。Header 右上角 📂 与 Scenario Tag 的 ＋→Import 复用同一 loader，改一处两入口一起变；内部 `data-type="data"` / `mode==="data"` 键值不变，各自默认类型（Meta / Tag）不变。

### 2.18 【2026-12-25 非浅色】Hub 辐射图节点补渲染 `affects`（复用 `_scnAffMods`）
**背景**：`dataPrompt.md` §4.1 中 `affects` 是 Swimlane(steps) / Hub(nodes) / List(tcodes) 三类 Item 的**共用字段**，仅 `centerRel` 为 Hub 节点独有。但 `_renderScnHub` 的 `nodeHtml` 自 0.8.6 起只拼 `tcode + 节点自身 module`，**漏渲染 `affects`**：Swimlane / List / Build / Pipeline 都用 `_scnAffMods` 或 `_scnAffectsChips` 画出 `❯ 受影响模块`（如 COGI 的 MB03 显示 `MM ❯ FI`），唯独 impact 走 Hub 辐射图时不显示，导致 accrual_engine 等 impact 场景的节点看不到跨模块影响（尽管顶部相关模块 chips 与聚合已含 CO/MM）。辐射图 in/out 箭头表达的是「节点 ↔ 中心」关系，与 `affects`（跨模块影响）是两套语义，不可互相替代。

**改动**（仅 1 处，`_renderScnHub` 的 `nodeHtml`，深/浅色主题、配色、布局零改动）：
- `<span class="scn-hub-foot">${tcodeChip}${modChip}</span>` → `<span class="scn-hub-foot">${tcodeChip}${modChip}${this._scnAffMods(x)}</span>`，直接复用 Swimlane/List 同一套箭头组件。

**结果**：accrual_engine 6 节点中 FBS1/FBS2/F.02 显示 `❯ CO`、FBS4 显示 `❯ CO MM`、FBS3/F.01 无 affects 不显示；深浅色实测无溢出/裁切，与 COGI 风格一致。

### 2.19 【2026-12-25 非浅色】Hub 节点 foot 间距对齐 COGI
**背景**：2.18 复用 `_scnAffMods` 后，箭头 `❯` 与模块 chip 本身与 COGI(List) 完全一致，但 Hub 节点 `.scn-hub-foot` 沿用 `gap:var(--sp-2)`（8px），而 COGI 的 `.scn-card-foot` 为 `gap:var(--sp-1)`（4px），导致 Hub 的 affects 看起来比 COGI 宽一倍。

**改动**（仅 1 处 CSS，深/浅色主题、配色、布局零改动）：`.scn-hub-foot` 的 `gap` 由 `var(--sp-2)` → `var(--sp-1)`，与 `.scn-card-foot` 一致。

**结果**：两处 foot 计算样式实测均为 `gap:4px`、箭头 13×16、模块 10px，视觉完全对齐（Hub 节点内 tcode↔自身模块↔affects 间距同步收紧至 4px）。

### 2.20 构建哈希（最终）
2.17–2.19 后，内容派生哈希 `1aa60bc6662b74f249997e575693ab05`（短 `1aa60bc6`），`<meta name="build">` / `var h` / `BUILD_HASH` 三处一致，触发移动端硬刷。

---

## 三、验证记录

1. **深色一致性**：代码级比对深色 `:root` 块完全一致；深色截图差异仅左上角版本徽标区（v0.8.6→v0.8.7）。
2. **色相零漂移**：58 个改值 token 逐一计算 ΔH，最大 0.33°；选中态相关色 ≤0.86°。全部在 8-bit 取整误差内，视觉上无任何色相变化。
3. **深浅切换实测**（逐 token 读计算值）：
   - 浅色初始化：`--c-el-os:#A63636`，`inline --c-el-os:""`（无内联锁死）
   - 切深色：`--c-el-os:#c54f4f`，`inline --c-el-os:"#c54f4f"`（派生正常重算）
   - 切回浅色：`--c-el-os:#A63636`，`inline --c-el-os:""`（恢复真源）
4. **多视图渲染核对**：Cockpit / Atlas / Radar + 390 宽手机屏，均可读、无对比度硬伤；青柠激活态已恢复为青柠同色相浅绿底。
5. **2026-12-23 浅色主题复用修复**：本次为其彻底版，不再依赖清内联后重算深色派生。
6. **2026-12-25 两项微调实测**：真实点击主题切换后，桌面/手机浅色 6 要素激活态各色白字、无黄底；标准 codex 图标无底块、尺寸仍 20px；深色 `:root` 与 0.8.6 代码级一致。
7. **2026-12-25 场景模块逻辑实测**（在真实 `TagStore._normalize` 上执行）：
   - 5 个内嵌种子场景：`laneModules` 严格 = `Header.modules`，相关模块并集正确，二次归一化幂等 PASS；仅 `material_ledger` 1 个为 `layout:"hub"`/`type:"impact"`（`hub.nodes[] + centerRel`，in 1 / out 5）。
   - 构造 3 用例（Header 空 + affects 混合 + Hub in/out + Matrix objects）：`t1` 列头 `[]`、相关模块 `["MM","CO","FI","SD"]`；`t2` 列头 `["FI","CO"]`、相关模块 `["FI","CO","MM","PP"]`；`t3` 列头 `[]`、相关模块 `["PP","SD"]`；幂等均 PASS。证明相关模块 = 本身 ∪ 影响、列头不受 affects 污染。

---

## 四、已知限制（供决策）

- 浅色下仍有 3 处「白底压不住高饱和亮色」的克制感问题（非对比度、非功能缺陷，且未改色相）：彩虹环（写死五色 conic-gradient 未改）、New 红条（已压到 `#C53038`）、CFG/ENH 基石黄底（已压到 `#E5B908`）。
- 未遍历 Codex 详情面板 / 搜索结果 / 设置等全部子界面，未做真机长时间阅读。
- GitHub Primer 灰底这层「墙」未换：深色已是优解、不动；浅色底色亦保持原值。
- 本次为手工在单文件上改的版本；正式发版仍需按 `build.py` 流程重建改名，或在文档中心同步此单文件。

---

## 五、配套文件
- `light_theme_proposal.html`：改前/改后可拖动对比效果图 + 对比度实测表
- `light_before.png` / `light_after.png`：改前 / 改后主页截图
