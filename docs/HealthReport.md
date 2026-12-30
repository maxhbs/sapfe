[← 返回文档索引](index.md?sharecode=DDVHGPJTD3)

# SAPfe\_代码质量体检报告

# SAPfe 代码质量体检报告

> ⚠️ **历史报告**（2026-12-20，针对 `v0.8.5` 源码）。部分问题已在 0.8.6/0.8.7 修复或改版；**不代表当前状态**，现状见 `CHANGELOG_v0.8.7c.md` / `README_交接_0.8.7c.md`。

> **审查基准**：以你线上的《SAPfe 编码规则手册》（唯一权威）IR-1\~IR-9 + 5 项设计原则为准绳，叠加通用软件工程判断。
> **方法**：对 `SAPfe_src_v0.8.5.full.tar.gz` 全量源码静态分析，每条结论附文件:行号证据。
> **边界**：只出报告，未改任何产品源码；标注 **[****实证]**（代码确定）/ **[****推定]**（需真机/运行确认）。

---

## 〇、一句话结论

**架构骨架是合格的**——真 MCP（Model/View/Controller 分文件）、token 体系、单一内联 HTML 构建，都按你的规范搭起来了；前任是守过规矩的。但\*\*"规范写得很严，落地有缝隙"**：Controller 明显臃肿（违反 IR-5 关注点分离）、裸值没收干净（IR-1）、面板状态没有单一真源（违反"单一真源"原则）——而**你遇到的那些 UI 诡异 bug，几乎全是这几条缝隙的直接后果\*\*。质量评级：**架构 B / 落地 C+ / 可维护性 B-**。不是烂代码，是"规矩立了但没守到底"的债。

---

## 一、对照你的铁律逐条体检

| 铁律 | 要求 | 实测 | 判定 |
| --- | --- | --- | --- |
| **IR-1** 数值只在 token 定义、禁裸 hex/px | UI 值全走 token | `style_0.css` 有 **27 处裸 hex**（6 种：`#fff`×7 `#000`×6 `#b8a22e`×7 `#c77a98`×5 `#06101f` `#5c4632`）；`app-view.js:227` 有 `"#fff"` | ❌ **违规** |
| **IR-2** Canvas 色从 token 派生 | 用 `tokenColor` | `constants.js:105 tokenColor()`、`:1113 ColorDerive` 均在；模块色已派生（`:113`） | ✅ 合规（此条做得好） |
| **IR-3** 新值先加 token | — | 无法静态判断新增历史，略 | — |
| **IR-4** 复用函数、禁复制粘贴 | 公共逻辑抽函数 | 大部分有 helper，但**面板状态逻辑复制成多份**（见 §三 B1/B2）；关闭逻辑散三处 | ⚠️ 部分违规 |
| **IR-5** 关注点分离 | Model 不碰 DOM / View 只渲染 / Controller 只路由 | **Controller 塞满渲染**：`_renderTcodeTags`:318、`_renderDropFile`:1085、`_renderDest`:1111、`_layoutHubNodes`:585、`_fitHubLines`:689；View 反向调 Controller 5 处（`:1225,1561,1665,1705,2027`） | ❌ **主要违规点** |
| **IR-6** 单内联 HTML、零后端 | build.py 拼接 | `_build_order.txt` 顺序拼接 CSS+JS→单 HTML，符合 | ✅ 合规 |
| **IR-7** 发布过质量门 | AC-1\~5 + 冒烟 | `token_guard.py`/`package.json` **不在本源码包**（可能在上游，不臆断）；规范自己承认 token\_guard 不存在、裸值靠人工 | ⚠️ 机制缺口 |
| **IR-8** 语义色板不重复建族 | 只用 `--c-st-*` | 见 §二 硬编码里的 `#b8a22e` 等疑似第二套语义色 | ⚠️ 疑似违规 |
| **IR-9** 费上下文拆子 Agent | 流程纪律 | 非代码项，略 | — |

### 设计原则落地

- **单一真源** ❌ —— 面板的 open/wide/className/tabs 状态无单一来源，散在 controller 与 view（见 B1/B2 根因）。
- **无硬编码** ⚠️ —— token 体系建了，但裸值没收干净（27 处 CSS hex + 1 处 JS hex）。
- **复用** ⚠️ —— 有 helper，但状态快照/关闭逻辑复制粘贴。
- **关注点分离** ❌ —— Controller 越界渲染、View 反向调 Controller，成了双向耦合。
- **可验证** ⚠️ —— 质量门脚本缺失于包内，裸值检查降级人工，容易累积。

---

## 二、对照"已记录例外"——哪些算合规、哪些是真违规

规范第三节列了 4 类合规例外。逐条甄别，避免误报：

| 裸值 | 位置 | 是否例外 | 结论 |
| --- | --- | --- | --- |
| `#ef4444`/`#60A5FA` 等 | `constants.js:1029-1030` | ✅ 是——`ColorDerive` 注释里的方法示例 | 合规（注释/example，非运行值） |
| `circ/glow/maxW`、`pad/comfort` 等 Hub 几何 | `app-view.js _fitHub` | ✅ 是——规范已报备为"组件固有像素尺寸"，且 `circ/glow/maxW` 已提 token 闭环 | 合规 |
| `"#fff"` | `app-view.js:227` | ❌ 否——SVG fill 裸白 | **违规**，应走 token |
| `#b8a22e`×7、`#c77a98`×5 | `style_0.css` | ❌ 否——既不是 fallback 也不是 token | **违规**，疑似新建平行语义色（触 IR-8） |
| `#06101f`、`#5c4632` | `style_0.css` | ❌ 否 | **违规**，两处孤值 |
| `#000`×6、`#fff`×7 | `style_0.css` | ⚠️ 边缘——可能是 gradient/透明渐变兜底 | 需人工确认，建议收编 |

> 净结论：**真正该收编的裸值约 15 处**，集中在 `style_0.css` 和一处 JS `"#fff"`。

---

## 三、你遇到的 Bug —— 架构视角归因

### B1 · 回退后报表"缩在当中" **[****实证]**

你重现的路径（PP→RA→点 CUGI 进宽版→回退）已完整定位：

- 进宽版前，`_pushPanelState()`（`app-controller.js:524-531`）存了 `content/ tabs / tabsDisplay / scrollTop / isWide / header / activeTagFilter`，\*\*唯独漏存 \*\*`sectionContent.className`。
- 渲染宽版时（`app-view.js:579,584`）给 `sectionContent` 加上 `wide-codex-content wide-hub`（CUGI 是 impact→hub，`:546`）。
- 回退时（`app-controller.js:553-556`）只恢复 innerHTML 和 detailPanel 的 `wide`，**className 残留**。
- CSS `.wide-codex-content.wide-hub{display:grid;grid-template-columns:minmax(500px,fit-content);justify-content:center}` 在恢复成 500px 的标准面板里继续生效 → 报表被挤到中间。

**修法**：`_pushPanelState` 加 `contentClass: e.className`；`_restorePreviousPanel` 加 `o.className = e.contentClass`。同类残留还有 detailPanel 上的 `wide-hub/matrix/swimlane`（进宽版时 `app-view.js:584` 加、回退未清）。

### B2 · 标准 Codex 有时变宽/缩放 **[****实证]**

`wide` class 的清除只在两处：`closePanel()`（`:240`）、`renderCodexEntry()`（view `:491`）。但 `switchView()`（`:61-68`）切到 atlas/cockpit 时既不 closePanel 也**不清 wide**，`hidePanel()`（view `:1228`）也不清，标准模块面板 `renderModulePanel`（view `:242`）同样不清。→ 进过宽版后切视图、再开标准面板，wide 残留 → "标准也变宽/缩放"。

**修法**：统一在关闭/切换路径清 wide；根治靠单一 panelState（见 §四）。

### B3 · 点空白有时收不回 **[****实证机制 / 具体场景推定]**

关闭逻辑分裂三处：overlay 点击（`:504`）、Atlas 卡片空白（`:394-403`）、图谱 canvas 空白（view `:2021-2030`），各带条件。而 `showPanel()`（view `:1226`）在 atlas 下**主动关闭 overlay**（防吞节点点击），导致 Atlas 里只能靠 card/canvas 的空白点击，落在别处就收不回。代码注释显示这段反复补过（`:395-398`、`:1222-1224`）。

**修法**：收敛成统一"点非面板区域即关闭"的单一处理，别再按视图各打补丁。

### B4 · IP item 无蓝色 hover 高亮 **[****实证]**

IP 走独立渲染 `_renderIPPoint`（view `:1164`）没 `data-item-id`，且 `style_0.css` 的 `.ip-detail-area .item-card` / `.ip-collapsible-body .item-card` 用 `border` 简写在 `.item-card:hover{border-color:accent-blue}` **之后**重新定义、特异性打平 → hover 蓝框被覆盖。

**修法**：删那两条规则里冗余的 `border`，或补高特异性 hover。

> **共同根因**：B1/B2/B3/B4 全部指向同一件事——**面板/元素状态没有单一真源，逻辑复制散落**。这正是规范"单一真源""复用""关注点分离"三条没守到底的代价。

---

## 四、架构级问题清单（按优先级）

### P0 必修（功能错误，你已实际遇到）

| # | 问题 | 违反规范 | 修法 |
| --- | --- | --- | --- |
| B1 | 回退报表缩窄 | 单一真源 / 复用 | 快照补 `className` |
| B2 | 标准 Codex 变宽 | 单一真源 | 切换/关闭统一清 wide |
| B3 | 点空白收不回 | 复用 | 关闭逻辑收敛为一处 |

### P1 应修（工程债，会持续生 bug）

| # | 问题 | 违反规范 | 说明 / 修法 |
| --- | --- | --- | --- |
| **A1** | **Controller 臃肿** | IR-5 | `_renderTcodeTags`/`_renderDropFile`/`_renderDest`/`_layoutHubNodes`/`_fitHubLines` 等渲染方法应在 View。逐步下沉到 `app-view.js`，Controller 只留事件路由 |
| **A2** | **View 反向调 Controller** | IR-5 | view 里 5 处 `__SAPFE_CONTROLLER__._openWideCodex/handleModuleClick`（`:1225,1561,1665,1705,2027`）形成双向耦合。改为回调注入或事件派发 |
| **A3** | **面板状态无单一真源** | 单一真源 | 建议引入 `panelState`（open/wide/wideVariant/className/tabs），所有读写走它，根治 B1/B2/B3 |
| **A4** | **裸 hex 未收编** | IR-1/IR-8 | 约 15 处：JS `"#fff"`、CSS `#b8a22e`/`#c77a98`/`#06101f`/`#5c4632` 等，提进 token |

### P2 值得做（可维护性 / 性能）

| # | 问题 | 证据 | 说明 |
| --- | --- | --- | --- |
| A5 | Controller 巨型单文件 | 1412 行 | 拆分 loader/import 逻辑到独立模块 |
| A6 | radar-view.js 巨型文件 | 5303 行 / 376KB | 整个 Radar（含内联 CSS + 提示词）塞一个文件，定位困难；建议按 scan/findings/prompt/CSS 拆 |
| A7 | 事件监听不对称 | 120 add / 14 remove | `_reRenderCurrent()`(`:85`) 与 import(`:1402`) 会重绑 `_bindHeaderEvents`；规范 :374 注释已承认误触发。重渲染前先解绑 |
| A8 | 全量 innerHTML 重建 | app-view 18 / controller 12 / radar 8 处 | 切 tab、回退都整块重建 DOM，是交互卡顿主因 **[****推定]** |
| A9 | 图谱 RAF 每帧重算 | view `:1973 loop(){step;draw;autoFit;raf}` | 注释承认"4s+ 才停"；可能与你之前看到的"图谱自己缩放"有关 **[****推定]** |

### P3 低优先（规范整洁）

| # | 问题 |
| --- | --- |
| A10 | **规范文档与代码命名漂移**：规范写 token 文件是 `design-tokens.css`，实际是 `style_0.css`/`style_1.css`；规范写 View 有 `radar-view.js`（属实）。建议更新规范或文件对齐，否则新人按文档找不到文件 |
| A11 | Model 层读 `window.TagStore`（`:513,770`）——轻微越界，数据访问应走注入而非全局 |
| A12 | window 全局挂载 8 个对象（`main.js:130-199`）——单页应用可接受，但可收敛 |
| A13 | Hub 布局魔法数字虽有报备，但靠注释维护演进（规范也承认），建议逐步提 `--hub-*` |

---

## 五、给你的行动建议（不替你拍板）

1. **先修 P0 三条**：B1/B2/B3 是你已经撞到的，且根因同一个。建议不要逐个打补丁——**做一个 **`panelState`** 单一真源**（A3），一次性根治这三条，否则补一个漏一个（历史已经证明：B3 的注释就是反复补的痕迹）。
2. **B4 顺手修**：改一行 CSS，风险最低。
3. **P1 分层债（A1/A2）**：不紧急，但它是"以后继续生 bug"的土壤。如果产品还要长期做，建议找个窗口把 Controller 的渲染方法搬回 View；如果只是自己用、不再大改，可以带着债走。
4. **裸值（A4）**：按规范 AC-5"只减不增"，每次碰到顺手收编，不用专门开会。
5. **验证机制**：规范里的 `token_guard.py` 不在这个源码包——如果你本地/上游也没有，那 IR-1 实际是"靠人眼"，这是规范最大的漏洞。建议补回自动裸值检查脚本，否则裸值会持续累积。

---

## 六、诚实标注

- 本报告是**静态分析**，未运行产品、未做真机回归。B1 的代码逻辑闭环完整（实证）；B2/B3 的**具体触发场景**、A8/A9 的**性能影响**属于推定，落地前建议真机确认。
- 源码包内**没有** `tools/` 和 `package.json`，无法核实质量门脚本是否存在于上游——我不臆断它缺失，只说"包内未见"。
- 未修改任何产品源码；上一版更快的两份草稿已清理，只留本报告与《UI Bug 与工程质量清单》两份交付。

SAPfe 代码质量体检报告 · 静态分析
