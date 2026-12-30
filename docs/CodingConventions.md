[← 文档索引](index.md?sharecode=DDVHGPJTD3)  ·  [← 打开产品应用](/launch.html?sharecode=DDVHGPJTD3)

# SAPfe 编码规则手册（唯一权威）

> 本文件是 SAPfe 的**唯一编码规则来源**。其他 `.md`（`Handoff.md` / `Product.md` / `UI Design.md` / `Backlog.md` 等）是**项目背景与知识**，不是规则。
> 若任何文档里的规则标签（`C1–C9` / `RL*` / `LL*` / `Rx`）与本文冲突，**以本文为准**；那些旧标签为历史记录，不再作为执行依据。
> **本手册的 IR 直接支撑 `Product.md` §0 的 5 条红线**（尤其 ④ 软件工程、② 无回归）；红线优先级最高，IR 是红线的工程落地。

目的：用基础的软件工程纪律写这个工具——**单一真源、无硬编码、复用、关注点分离、可验证**。让下一任开发（或 AI）照着写就不会再出现"改了没生效 / 颜色写两遍 / 到处散落字面量"的问题。

---

## 一、设计原则（为什么这么定）

1. **单一真源（Single Source of Truth）**：同一个值只在一处定义，别处引用它。改一处即全局生效，不会出现"改了 style_1.css 的 token 但线上没变"。
2. **无硬编码（No Hardcoding）**：UI 的颜色、字号、字重、间距、圆角、阴影都走 token，不写死在代码里。
3. **复用（Reuse）**：公共逻辑抽成函数/helper，不复制粘贴代码块。
4. **关注点分离（Separation of Concerns）**：本工具原生 JS 已按 Model / View / Controller 分文件，保持这一分工（不强套框架）。
5. **可验证（Verifiable）**：每次改动都能用构建 + 自动化测试证明没回归。

---

## 二、铁律（记下就要遵守）

**IR-1 所有 UI 数值只在 `src/css/style_1.css` 的 `:root`（深）/ `:root.light`（浅）定义一次；布局/组件在 `src/css/style_0.css`；赛博覆写在 `src/css/style_2_theme.css`（`:root.cyber` / `:root.hud`，按 Max 确认的差异覆盖，不新增裸值）。**
颜色 / 字号 / 字重 / 间距 / 圆角 / 阴影一律用 token（`--c-*` / `--fs-*` / `--fw-*` / `--sp-*` / `--radius-*` / `--shadow-*`）。代码（JS / 内联 style）里**禁止裸 hex、裸 px 字重、裸字号字面量**。

**IR-2 需要真实色值的地方（Canvas 画图等读不了 CSS 变量），运行时从 token 派生，绝不抄一份 hex。**
统一用 `src/constants.js`（**无 `src/js/` 这一层**，2026-09-01 勘误）里的 `tokenColor(name)` 读取（例：雷达模块色 `S` 已从 `--c-mod-*` 派生）。这**不算**硬编码——颜色仍只在 token 文件里存在一份。

**IR-3 新增 UI 数值先加 token，不内联。**
产品特需色（如 Cockpit 彩虹 chip）需 Max 确认；确认后也进 token（如 `--c-el-cfg`），不在代码里写死。

**IR-4 复用函数 / helper，禁止复制粘贴代码块。**
公共逻辑抽成函数（如 `tokenColor`、各 view 已有的渲染 helper）。发现两段相同逻辑 → 合并成一个函数。

**IR-5 关注点分离。**
- Model（`model/app-model.js`）：数据 / 查询，不碰 DOM。
- View（`view/app-view.js` / `view/radar-view.js`）：只渲染，数据来自 Model + token，不写业务逻辑。
- Controller（`controller/app-controller.js`）：只做事件路由。

**IR-6 交付永远是单一内联 HTML，零后端。**
`build.py` 拼接 CSS+JS → `SAPfe_v0.8.<内容哈希>.html`。不得拆成需要后端 / 构建服务的形态。

**IR-7 发布前必须过质量门（不可跳过）—— 门 = AC 验收清单：**
每项改动自问以下 5 条，全过才算"完成"（呼应红线②无回归、④软件工程、①诚实）：
- **AC-1 功能达成**：做了声称做的事，无半成品谎称完成（红线①）。
- **AC-2 界面正确**：视觉/交互符合 `UI Design` + 走 token，无散落裸值。
- **AC-3 红线零违反**：①诚实 ②无回归·解耦 ③UI一致 ④软件工程 ⑤交接连续，逐条可答。
- **AC-4 无回归（前任 PM 翻车点）**：既有功能未被悄悄改坏 / 回退到旧版。机制 = 跑改动**前**已正常的路径做回归冒烟；发版级额外比对与上一发版的行为差异。
- **AC-5 构建可复现**：`build.py` 成功 + 裸值清单**只减不增** + 冒烟 **0 console error**（冒烟 = `npm run test`，见 `Handoff.md` §4.2）。

> `tools/token_guard.py` **已补回**（2026-12-27；基线 `tools/token_baseline.json` 11 条，只减不增；`npm run check` 已含它）；`test/smoke.js` 当前 40/40（编号至 50）。2026-09-01~12 期间曾缺失，历史说明见 Handoff §7。

**分级门禁（省 Max 时间）：**
- **轻门（小改动 / 单功能）**：AC-1~AC-4 自测 + 受影响路径冒烟（`npm run test`）+ 裸值不增（人工比对）。不必全量 Playwright。
- **重门（发版 / 大改 / 重构）**：AC-1~AC-5 全量——`npm run check`（构建 + 40/40 冒烟 + token_guard）+ 0 error + 与上一发版**行为 diff**（专抓"回退旧版"）+ 构建产物可复现。
任一不满足 → 阻断发布，查清再发。**不得"先发出去再说"**。

**IR-8 语义色板不重复建族（2026-08-22 Max 拍板）。**
状态/语义类颜色（如"错误/正常/未扫"）只有**一套**统一色板：`--c-st-*`（绿 ok / 红 missing / 灰 unscanned / 黄 outdated），位于 `style_1.css`。**任何新场景（扫描任务、条目、图表…）都引用这套，不得另起 `--c-sj-*` 之类第二组语义色。** 需要新状态语义 → 先在 `--c-st-*` 加一个，再让各方引用，绝不新建平行家族。

---

## 三、已记录的例外（仅这些；新增须 Max 批准）

| 例外 | 说明 | 合规做法 |
| --- | --- | --- |
| **Canvas / 图表需真实色值** | Canvas 读不了 `var(--token)`，必须给真实 `#xxxxxx` | 用 `tokenColor('--c-mod-xxx')` 从 token 派生（IR-2），不抄 hex |
| **组件固有像素尺寸** | 雷达 canvas 宽度、弹窗宽度、图标尺寸等是渲染尺寸，不是设计 token | 可保留字面量（非颜色、非排版标尺） |
| **Cockpit 彩虹 chip 多色** | 产品意图（Max 已确认），每个 chip 一种语义色 | 颜色仍走 token（`--c-el-*` / `--c-mod-*`） |
| **CSS fallback 色值**（2026-08-28 新增） | `style_1.css` 里给 `ColorDerive` 派生色留的兜底值（如 `--c-scn-impact-frosted: #bb7e54`），JS 未跑起来时不至于无颜色 | **只作 fallback 存在**，运行时由 `ColorDerive.frosted(正色)` 注入覆盖；**改色必须改正色，不许改 fallback** |

> 除上述四类，其余一律收编进 token。拿不准是不是产品特例 → **问 Max，不要擅自硬编码**。

**本轮新增硬编码报备（红线④，2026-08-28 PM3）**——Hub 布局里出现了一批几何字面量，需在 2026-09 收编窗口统一评估：

> 状态更新（2026-08-29 PM3）：`_fitHub` 已重构，中心圆几何从 token 读取，下表「真 coupling」项已闭环。旧报备里的 `_layoutHubNodes` / `_fitHubLines` 为早期函数名，现统一并入 `app-view.js` 的 `_fitHub(panel)`（行 823 起，约 188 行）。

| 位置 | 字面量 | 性质 | 建议 / 状态 |
| --- | --- | --- | --- |
| `app-view.js` `_fitHub` | `circ=60`、`glow=6`、`maxW=1100` | 中心圆半径 / 光晕 / 容器上限，与 CSS `.scn-hub-circle` 是 **2× 关系但两处各写一遍** | ✅ **已闭环（2026-08-29）**：提为 `--hub-circle-r` / `--hub-glow` / `--hub-max-w`（style_1.css），JS 用 `getComputedStyle` 读、CSS `.scn-hub-circle` 用 `calc(2*var(--hub-circle-r))`，单一事实源 |
| `app-view.js` `_fitHub` | `pad=6`、`comfort=24`、`minArrow=36`、`arrowTail=6`、`arrowHeadGap=6` | 箭头/页签几何布局参数 | 视为「组件固有像素尺寸」例外（非颜色非排版标尺）；后续若要随视口缩放再提 `--hub-*` token |
| `main.css` `.scn-hub-node` | `max-width:min(380px,36%)`、`-webkit-line-clamp:2` | 页签尺寸约束 | 380px / 36% 可提 `--hub-tab-max-w`；`line-clamp:2` 属排版标尺，建议提 token |
| `app-controller.js`（旧 `_layoutHubNodes`） | `H=520`、`clamp(680,1200)`、`marginX/Y`、`gap`、`Ry/Rx` 下限 | 布局几何，已并入 `_fitHub` | 视为「组件固有像素尺寸」例外；若后续 Hub 高度要随视口变，再提为 `--hub-*` token |
| `app-controller.js`（旧 density 调参） | `densityScale` 下限 `0.72`、`fill` 三档、`maxDev` 三档 | 布局调参系数 | 改动前先跑 Playwright 三档密度回归，别手改数字了事 |

---

## 四、怎么加一个 token（标准步骤）

1. 在 `src/css/style_1.css` 的 `:root` 加 `--xxx: 值;`
   - 浅色若需不同值，在 `:root.light` 加**同名**校正（如 `--xxx: 浅色值;`）。
2. 代码里用 `var(--xxx)` 引用。
3. 若 Canvas 需要，用 `tokenColor('--xxx')` 读取（不要写死 hex）。
4. 跑 `npm run check`（构建 + 冒烟）+ 人工裸值比对，验证无回归。

---

## 五、给 AI / 下次开发者

- 动手前先读本文件 + `Handoff.md` §2（委派纪律）+ `Product.md` §0（5 红线）。
- 准备写死一个**颜色 / 尺寸 / 字号 / 字重**时，停一下：它该是 token（IR-1/IR-3）还是经 `tokenColor` 派生（IR-2）；都不是 → 定义命名常量或报 Max（IR-9/红线④）。
- 合并两段相同逻辑 → 抽函数（IR-4）。
- 费上下文任务 → 拆子 Agent，主对话只设计+监控（IR-9）。

**提交前自检清单（逐条打勾才算完成）：**
1. [ ] 新增 UI 数值都进了 `:root` token 或 `constants.js` 命名常量（无散落裸值）。
2. [ ] 改了代码即跑了 `build.py`，产物可复现。
3. [ ] 裸值清单只减不增（新增裸值 = 未走真源，先加 token 或报 Max）。**注**：`tools/token_guard.py` 已随包（基线 11 条）；如实报结果，不得谎称脚本已过。
4. [ ] 受影响路径冒烟 0 console error；既有功能回归正常（AC-1~AC-4 自测通过）。
5. [ ] 若改了交接物/状态，已同步 **Handoff 执行记录 + 项目看板 + 项目动态**（红线⑤）。
- 触发条件**逐行勾** `Handoff.md` **§2.1 细则**（看板 5 条触发 + 动态 6 条触发 + 反例）；看板状态模型见 `Handoff.md` §2。
- **交付物上线 / MD5 变更 → 必须发动态**（含链接）；只更新看板不算完成。
- **触犯红线或纪律 → 必须发动态并自省**；沉默 = 二次违规。
6. [ ] 任何"不得不写死"的值都已报 Max 获批（红线④），无擅自硬编码。

---

## 六、与本仓库其他文档的关系

- `Handoff.md`：项目快照 / 流程 / 历史决策（背景知识，不是规则）。
- `Product.md`：产品契约与红线（产品层面的"不能做什么"，如零后端、单 HTML）。
- `UI Design.md`：视觉语言细节（配色语义、界面现状）。
- `HARDCODE_AUDIT_0.8.2.md`：硬编码收编的变更记录（审计留痕）。
- `FONT_WEIGHT_800_AUDIT.md`：字重 500/700/900 三档的明细与决策留痕。
- **规则冲突时，一律以本文件（`Coding Conventions.md`）为准。**

SAPfe 交付文档 · 由 CodingConventions.md 渲染
