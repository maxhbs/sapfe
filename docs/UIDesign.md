[← 文档索引](index.md?sharecode=DDVHGPJTD3)  ·  [← 打开产品应用](/launch.html?sharecode=DDVHGPJTD3)
> UI Design — SAPfe 视觉语言规范（指针型）。
> 具体数值的**唯一真源**是 `src/css/style_1.css` 的 `:root`（深）+ `:root.light`（浅）；布局/组件在 `src/css/style_0.css`；赛博覆写在 `src/css/style_2_theme.css`（`:root.cyber`/`:root.hud`）。本文只引用 token 名，不抄 hex、不重复字面量。
> 状态锚点：**v0.8.7c（2026-12-27，build `0ced3272` / MD5 `0d49f4a8…`）**；默认主题赛博（三态 商务黑→素笺→赛博，不记忆）；赛博规范与迭代见 `docs/赛博精致化建议_20261227.md` 及 `style_2_theme.css` §C0–§C20 注释。线上版本与发布链接按 **D-028 不写进 MD**。

---

## §0 纪律与真源

- **单一真源（IR-1）**：所有颜色 / 字号 / 字重 / 间距 / 圆角 / 阴影 / 边框一律只在 `style_1.css` 的 `:root` 定义一次；代码用 `var(--token)` 引用，Canvas 经 `tokenColor()` 从 token 派生（IR-2）。**禁止裸 hex / 裸 px 字重 / 裸字号字面量**。
- **新增值先加 token（IR-3）**：产品特需色须 Max 确认后进 token，不在代码写死。
- **语义色板唯一一套（IR-8）**：状态/语义色只用 `--c-st-*`，任何新场景引用它，不得另起平行家族（如 `--c-sj-*`）。
- **UI 一致性（红线③）**：Radar / Scanner / Wide Codex 必须与 Atlas、标准 Codex 共用同一套 token；禁止调色板外色、禁止裸 hex。MD 与实渲染 HTML 冲突时，以 HTML 为准。
- CFG/ENH 基石锁柠檬黄（`--c-cornerstone` / `--c-el-cfg` / `--c-el-enh`），单点受控（IR-1/IR-3）；旧"灰 / 石板灰"记录已作废，以代码真源为准。
- 过渡统一 `var(--transition)`；字号下限落在 `--fs-xs` 档；圆角落在 `--radius-sm` 节奏。

---

## §1 四大视图（对齐 `Product.md` §2）

> 修正：旧文档误称"五大界面"。实际只有 **4 个视图**；Wide Codex 是 Codex 的**第二形态**，非独立视图。

| 视图 | 中文 | 角色 / 成熟度 | 形态说明 |
| --- | --- | --- | --- |
| **Atlas** | 知识图谱 | 模块知识图谱；成熟 | 主视图；含内部切换 **Cards**（模块卡网格）/ **Obsidian**（模块力导向图） |
| **Codex** | 详情页 | 一个 Container 两形态；成熟 | **标准版**（固定，承接 Atlas 模块点击展开的详情）+ **宽版**（自适应，当前承载场景 = Tag Store，每个场景 = 一个 Tag） |
| **Cockpit** | 主页 | 展示壳，功能性弱；稳定 | 聚合各视图信息、导航到各视图 |
| **Radar** | 智能预警 | 唯一联网视图；待做、技术债多 | 线上扫描比本地基线，标异常 / 关注项 |

- 纠正（同 `Product.md` §2 注）：Radar 非"灵魂功能"——各视图同等重要，仅因唯一联网而单列。
- Tag Store = 宽版 Codex 承载的场景集合；Cockpit 的 `≡` / Tag Store 入口默认进 Obsidian 场景图（`_handleAllTags`，Group by 首项文案 `Obsidian`，底层 `graph`）。
- 视图内部布局 / 交互细节不在此重述；改 A 不坏 B 的回归以 `Product.md` §0 红线②为准，验证见 `Handoff.md` RUNBOOK。

**视图要点（指针，非教程）**

- **Cockpit**：六区单屏仪表盘（Header·Radar Scan·Module Map·Data Health·Attention·Scenario Tags），导航壳；数字均走 model getter，HTML 零硬编码字面量。
- **Atlas**：圆形 23 模块卡 + 连线（Cards）；Obsidian 为模块力导向图（节点=模块，边=IP 集成）。缺口：连线未由 IP 数据驱动、badge 非掌握度。
- **Codex 标准版**：官方描述 + 步骤 + cfg/enh tag（统一 `_renderCfgEnhTags`）。缺口：描述信息量低、缺个人"病历卡"层。
- **Codex 宽版（Tag Store）**：场景泳道 / List / Matrix / Hub 布局；场景由 `type` 字段驱动着色（`--c-scn-*`）。缺口：`xref` 反查锚点可自动生成场景。
- **Hub 布局规则（D-027，2026-08-28 拍板；实现见 `Handoff.md` §7 本轮记录）**：
  1. **In 靠左 / Out 靠右**是第一优先；排不下才往 45° 走，最后才到正上/正下。高度是硬约束（520px），宽度必须吃满。
  2. **零 overlap** 是硬指标——页签与页签、页签与箭头都不许挡。
  3. **先算后画**：容器宽度实测后重写 `viewBox`，禁止写死尺寸；密度低时横向往里收、纵向靠角度铺开（"两个椭圆"，非两套代码，是同一组公式随 `total` 插值）。
  4. **In/Out 都用磨砂色**，且一律 `ColorDerive.frosted(正色)` 派生（In=`--c-el-br`，Out=`--c-scn-impact-frosted`）；手写 hex 只允许作为 JS 注入前的 fallback 存在于 `style_1.css`。
- **Radar**：六要素 + 两基石扫描；5 档状态、裁决 Pending/Accept/Ignore。缺口：`finding` 缺 `evidence` 层。
- **Radar Finding 明细表 UI 整治（2026-08-31 pm7；色值待 Max 明日调色定稿）**：多轮修复统一了表头/展开行底色、字号角色（全表收敛到 11px `--fs-md`）、Element/Module 分色、竖线常量、Decision 钢蓝边框；**未引入新 token**，全部复用既有 `--c-el-*` / `--c-mod-*` / `--accent-blue` / `--border-color`。具体色值定稿后回填本规范。
- **Cockpit 彩虹环**：`@property --ring-angle` 变量自转、`Scan Now` 文字静止（2026-08-31 对齐 PM4 贴的 `v0.8.3a`）。

---

## §2 Design Tokens 家族（唯一真源 `style_1.css` `:root`）

> 只列 token 名 + 语义；所有值见文件 `:root`（深）/ `:root.light`（浅）。代码改一处即全站统一。

**颜色家族**

| 家族 | 语义 | 关键成员（仅 token 名） |
| --- | --- | --- |
| `--c-mod-*` | 模块专属色（23 个模块码；6 族：fi 红 / co 蓝 / mm 黄 / sd 绿 / pp 紫 / ret+afs 棕青）。Atlas·Cockpit·Radar·宽版共用 canonical | `--c-mod-fi … --c-mod-afs`（别名 `--color-*`） |
| `--c-el-*` | 六要素（os/md/td/bp/ip/ra）+ 两基石（cfg/enh） | `--c-el-os … --c-el-ra`、`--c-el-cfg`、`--c-el-enh` |
| `--c-st-*` | **唯一**状态色板（IR-8）；条目 + 扫描任务共用 | `--c-st-conflicted` / `--c-st-outdated` / `--c-st-missing` / `--c-st-ok` / `--c-st-unscanned` |
| `--c-tag-*` | Tag/Scenario 类型（商务降饱和版） | `--c-tag-process` / `--c-tag-setup` / `--c-tag-impact` / `--c-tag-diagnostic` / `--c-tag-comparison` |
| `--c-scn-*` | 场景图（Obsidian）节点配色，与 `--c-tag-*` 解耦的独立家族（五色=模块五色同支） | `--c-scn-process` / `--c-scn-create` / `--c-scn-impact` / `--c-scn-diagnostic` / `--c-scn-comparison` |
| `--c-lab-*` | 行项目 label 文字 + 底（tcode/table/sub/cfg，各带 `-bg`） | `--c-lab-tcode`(+`-bg`) … `--c-lab-cfg`(+`-bg`) |
| `--c-grp-*` | 模块五分组（core/finance/logistics/industry/cloud） | `--c-grp-core … --c-grp-cloud` |
| `--c-cornerstone` | CFG/ENH 柠檬黄基石（单点受控） | `--c-cornerstone` |
| `--c-line-l2` / `--c-line-l3` | 分组树线 L2 / L3 色 | `--c-line-l2`、`--c-line-l3` |
| 特例 / 遮罩 / 连接 | 收编的装饰与遮罩色（单点受控） | `--scan-grad-pink`、`--ckp-dot-empty`、`--donut-empty`、`--flow-line`、`--overlay-dim`、`--overlay-strong`、`--c-graph-label-stroke`、`--connection-badge-fill` / `--connection-badge-stroke` |
| 数字高亮 | 关键大数字强调 | `--num-highlight`（青柠）、`--c-num-hl`（正青） |
| `--color-*` | 旧名别名，收敛为 `--c-mod-*` 别名（red/yellow/green/… + 模块名） | `--color-fi … --color-afs`、`--color-red …` |

**语义 token（背景 / 文字 / 边框 / 强调 / 选中）**

| 家族 | 语义 | 关键成员 |
| --- | --- | --- |
| `--bg-*` | 表面层级（primary/secondary/card/hover/header/panel/panel-secondary/card-elevated/glass）+ 滚动条 | `--bg-primary … --bg-glass`、`--bg-scrollbar`(-thumb/-hover) |
| `--text-*` | 文字层级 + 反白/深色文字锚 | `--text-primary` / `--text-secondary` / `--text-muted`、`--text-on-accent`、`--on-highlight` |
| `--border-*` | 边框 | `--border-color` / `--border-light` / `--border-thin` / `--border-thick` |
| `--accent-*` | 强调色（蓝为全局主色，含 Radar；绿/紫/橙/粉/青各带 `-light` 软底；`blue-strong` hover 深蓝、`blue-soft` 选中软底） | `--accent-blue`(+`-strong`/`-soft`/`-light`)、`--accent-green` / `--accent-purple` / `--accent-orange` / `--accent-pink` / `--accent-cyan`（各 `+light`） |
| `--sel-*` | 选中高亮（全站共用，改一处即全改） | `--sel-color`、`--sel-color-soft`、`--sel-w` |
| `--pill-*` | 药丸 chip 配色（避免组件 fallback 硬编码） | `--pill-color` / `--pill-bg` / `--pill-count-bg` |

---

## §2.1 正色 / 母色体系与派生架构

> 颜色真源分两层：**正色（母色）** 是手写锚点、全站唯一真源；其余颜色由正色经 `ColorDerive` 派生（商务色 / 磨砂色），保持色相不动只调 S/L（HSL 色相锁定法）。手写 HEX 仅允许出现在正色锚点与例外色，禁止散落（红线④ / IR-1）。

### 正色 / 母色（10 色）

| 色 | 使用分配 |
| --- | --- |
| 红 | 模块 fi / 状态 missing |
| 橙 | 状态 conflicted |
| 黄 | 模块 mm / 状态 outdated |
| 绿 | 模块 sd / 状态 ok |
| 青 | 提醒语义（非模块组；`--c-num-hl` 正青） |
| 蓝 | 模块 co |
| 紫 | 模块 pp |
| 粉 | 模块 ret + afs（主色 `#F472B6`，见 `--c-mod-ret`/`--c-mod-afs`）；六要素 ra / 模块组 industry 的粉亦同源 `#F472B6` 派生 |
| 棕 | **暂未使用**（预留） |
| 咖啡 | **comparison 场景类型**（用其商务色或磨砂色档，非正色咖啡） |

> 补充说明（Max 口述 2026-08-28）：模块与场景除棕 / 咖啡外均已分配；青用作"提醒"语义、粉用于 ret+afs（主色 `#F472B6`）、咖啡用在 comparison 场景类型（商务或磨砂档）、棕尚未启用。

### 例外色（非派生，专给特定 object）

> 按 Max 2026-12-24 要求，本表为各例外色补记真源色号，便于日后调色时定位；**色号唯一真源仍是 `style_1.css` `:root`（IR-1），改色须改真源、勿只改本表**。每个例外色均列明承接 object，无空挂色。

| 例外色 | token / 色号 | 承接 object |
| --- | --- | --- |
| 青柠 | `--num-highlight` `#A3E635` | 关键大数字强调；impact 场景 hub 中心圆（`.scn-hub-circle`，2026-12-24 定保留青柠、不换亮绿） |
| 柠檬黄 | `--c-cornerstone` `#FDE047` | 两基石 cfg / enh；主页与 Codex 梯形 |
| SAP 蓝 | `--c-lab-tcode` `#58a6ff` | tcode label（文字 + 浅底） |
| 钢蓝 | `--accent-blue` `#5C97C9` | 全局强调色默认值（含 Radar） |
| 自编冷灰 | `--scn-entry-bg` `#384555` | 宽版 Codex / Matrix 条目底；为使条目从容器浮出、明显区分于标准 Codex 而手调，2026-12-24 定为认可例外色，与青柠/钢蓝同为不派生手写色（不进 `DERIVE_MAP`、`-primary` 母色铁律之外） |
| 亮绿 | `--scan-green` `#39D353` | 宽版 Codex 顶部场景导航链接 `--c-tag-chip`（2026-12-24 由粉 `#C77A98` 改，取「能点亮/能导过去」的链接语义）；Scan Now 自转彩虹环一段；`.loader-success` 成功提示底/字 |
| 彩虹环 | `.ckp-ring` conic-gradient | Scan Now 自转环（蓝→紫→粉→橙→绿→蓝）；非健康环 |
| 状态色板 | `--c-st-*` | Cockpit 与 Radar 各用一次；健康环按填充模块分色亦走此板 |

> **完整 HEX 以 `style_1.css` `:root` 单一真源为准（IR-1）；本表色号仅为速查副本，改真源后同步更新本表。**

### 预留候选正色（尚未启用，登记在册，非体系内色）

> 来源：Max 候选色板（Tailwind 系）。当前**均未接进代码**，仅登记避免"是不是新加的"争议。启用须：① 定母色 HEX ② 决定是否进 `DERIVE_MAP` 派生 ③ 分配语义 ④ 更新本 §2.1。规则：预留色未启用 = 代码禁止引用。

| 候选色 | HEX | 补位价值 | 区分度 |
| --- | --- | --- | --- |
| **Teal** | `#14B8A6` | 绿与正青之间空白 | 高 |
| **Indigo** | `#6366F1` | 蓝与紫之间 | 高 |
| **Rose** | `#F43F5E` | 红与粉之间 | 高 |
| **Fuchsia** | `#D946EF` | 紫与粉之间（电光紫，特效高亮） | 中 |
| 中性灰 `slate-500` | `#64748B` | 替换现有 GitHub 灰 `#8B949E`（冷灰更统一） | — |
| 中性灰 `zinc-500` | `#71717A` | 最中性，平滑替换 `#8B949E` | — |
| 中性灰 `stone-500` | `#78716C` | 暖灰（可能与棕冲突，慎用） | — |

### 派生架构（正色 → 商务系 / 磨砂系）

> 模型（Max 2026-08-28 口述）：每个**正色（母色）**派生出**商务系**（`business`）与**磨砂系**（`frosted`）两档；另有**认可的例外色**用于特殊场景（不派生 / 手调）；**咖啡系现为手写例外，后续要收进派生**。

- **函数**：`ColorDerive.business(hex)`（`S×0.60, L×0.90` 商务档）、`ColorDerive.frosted(hex)`（`S×0.45, L×1.00` 磨砂档，只降饱和、绝不发白）。移植自 `color_derivation_new.py`（方法 B），纯 ES5。
- **正色母色（体系声明，`src/css/style_1.css` `:root`；原 design-tokens line 8-13）**：红 `#ef4444` / 蓝 `#60A5FA` / 黄 `#fde047`（Tailwind yellow-300，2026-08-28 由 CSS gold `#FFD700` 更正）/ 橙 `#f97316`（Tailwind orange-500，2026-08-28 由 CSS `darkorange` `#FF8C00` 更正，仅用于场景 impact）/ 绿 `#10b981` / 紫 `#8B5CF6` / 粉 `#F472B6`（ret/afs 同粉）/ **棕 `#8a653a`（IBM Carbon Brown，2026-08-28 拍板；Tailwind 无棕故借 IBM；磨砂档 `#746350` 供 matrix/comparison 表头）**。外加状态色灰 `#8B949E`（用于 cloud）。黄系（模块 mm/ewm/arb、场景 create、六要素 td、基石 cfg/enh/cornerstone）统一同源 `#fde047`；橙仅场景 impact（`--c-scn-impact`）；棕经 `DERIVE_MAP` 走 `frosted`。
- **真源规则**：`style_1.css` `:root` 中带 `-primary` 后缀的锚点为正色；运行期由 `main.js` 的 `injectDerivedTokens()` 读锚点、调 `ColorDerive`、把结果写回同名 token（去 `-primary`）。CSS 初值作 fallback。
- **已接入派生**：cloud（`frosted`）、六要素 os/md/td/bp/ip/ra（`business`）、模块组 core/finance/logistics/industry（`frosted`）。所有母色均取自上述声明，无自行编造。
- **扩展方式**：新增派生色只需在 `main.js` 的 `DERIVE_MAP` 加一项 `[锚点token, "business"|"frosted"]`，无需改别处。
- **母色铁律（Max 2026-08-28 立）**：`-primary` 锚点只能取上面声明的正色，**严禁自行编造 Tailwind 类色当母色**（曾误用 `#ec4899` 粉、`#22c55e` 绿，已回退至 `#F472B6`/`#10b981`）。不确定母色时先核对体系、问 Max。
- **认可的例外色（不派生，Max 2026-08-28 拍板；宽版条目底自编冷灰、tag 导航链接亮绿 2026-12-24 增补）**：青柠底色（`--num-highlight`）、柠檬黄两基石（`--c-cornerstone`）、SAP 蓝 tcode（`--c-lab-tcode`）、钢蓝强调（`--accent-blue`）、**宽版 Codex / Matrix 条目底自编冷灰（`--scn-entry-bg`）**、**亮绿（`--scan-green`，承接 tag 导航链接 `--c-tag-chip` + Scan Now 彩虹环一段 + `.loader-success`）**、**状态色板（`--c-st-*` 5 色，含灰）明确做例外、不接入 `ColorDerive`**（曾评估 IBM Carbon 正色派生，ΔE 26~52 严重失真，故维持手写；这是红线，勿再尝试派生）\*\*。
- **咖啡系已收编为棕（2026-08-28）**：原手写咖啡 `#8B6F54` / 表头 `#9A8268` 全部废弃。咖啡=棕，统一走 IBM 棕 `#8a653a` 派生体系：`--c-el-br-primary`(锚点)+`--c-el-br`(磨砂档 `#746350`)；matrix/comparison 表头 `--wide-header` 现绑定 `var(--c-el-br)`；`--c-tag-process` 兜底色也收编为 `var(--c-el-br)`。手写咖啡 HEX 已从全仓清除。
- 派生真值由 `ColorDerive` 函数 + `DERIVE_MAP` 单一真源保证；旧的 `tools/verify_color_derive.js` 自检脚本因重复维护期望表、且与真源脱钩，已于 2026-08-28 删除。

---

## §3 字体 / 字重 / 间距 / 圆角 / 阴影标尺

- **字体族**：`--font-sans`（**Barlow**，拉丁子集 400/500 以 base64 内嵌于 `style_1.css`，零外链；全站 inherit）、`--font-mono`（系统等宽栈：ui-monospace / SFMono-Regular / Menlo / Consolas / Liberation Mono）。
- **字号标尺（`--fs-*`）**：`--fs-3xl`（展示超大 / Hero）/ `--fs-xl`（区块标题）/ `--fs-lg`（Name/值）/ `--fs-md`（正文）/ `--fs-sm`（Label）/ `--fs-xs`（Meta/计数）；展示字号 `--display-lg` / `--display-md` / `--display-sm`（大数字 / 图标）。**按角色定，不按视图定**（标准 Codex 为基准）。
- **字重标尺（`--fw-*`，3 个 token 名锁死）**：`--fw-normal` / `--fw-bold` / `--fw-display`。**2026-12-21 拍板全站字重收敛**：三档取值统一为 **500**（原 Bold 700 / Display 900 全部降到 Normal），字重不再承担层级；层级由字号、颜色明度（主文字/次文字/ muted）、底色抬升与间距建立。token 名保留作兼容别名，既有引用不改；后续某处确需强调时再单独回调该 token 值，任何第 4 档（如 600/800）或裸值仍 = 违规。
- **间距标尺（`--sp-1~6`，4px 基准）**：`--sp-1 … --sp-6`；结构内距 `--hdr-w`、`--pad-aggr`。
- **宽版 Codex 自适应宽度（P-UI-15，已收敛全布局统一）**：四布局 List/Matrix/Swimlane/Hub **全部**随 details 区 `fit-content` 自适应。下限 `min-width:var(--codex-panel-w)`，上限 `max-width:min(1100px,100vw-40px)`。**`--codex-panel-w:500px`**（2026-08-29 改，原 `--codex-min-content:468px` 删除）= 标准 Codex 面板 `.detail-panel{width:500px}` 的固定值，**作为"标准 Codex 宽"单一事实源，所有 min-width 引用它、勿硬编码**（Max 要求：min 跟着标准 Codex、max=1100、所有布局一致）。**三区域容器** `.wcx-meta`（上）/`.wcx-details`（中，驱动宽）/`.wcx-notes`（底，`margin-top:auto` 贴底）；JS 注入 `wide-${layoutKey}` 让四布局都生效。间距走 root token：`.wcx-meta/.wcx-notes` padding = `--sp-2`(8px)，`.scn-meta` 宽版 `padding-bottom:--sp-2`（去掉原 12px 硬编码）。tag/note 用 Grid `width:0;min-width:100%` 按内容宽换行（不撑宽）。≤768px 退回全宽。验收/细节见 `Backlog.md` P-UI-15（最终 MD5 `4b032da8`，契约 15/15；Hub 内部几何经 `_fitHub` 重构 + 横轴优先/椭圆两档修正，见同条收尾注）。
- **圆角（`--radius-*`）**：`--radius-sm` / `--radius-pill` / `--radius-circle`。Radar 局部覆盖项已统一回 `--radius-sm` 节奏。
- **阴影（`--shadow-*`，3 档，深 + 浅各一套）**：`--shadow-sm`(轻) / `--shadow-md`(中) / `--shadow-lg`(重)。所有 `box-shadow` 引用这 3 个，禁写裸 `rgba(0,0,0,…)`。
- **分组左边线（`--bl-*`）**：`--bl-1`(L1 整组) / `--bl-2`(L2+ 层级)；与 `--border-thin` 同源。
- **过渡**：统一 `var(--transition)`。

---

## §4 交互与状态语义

- **状态色（唯一 `--c-st-*`，IR-8）**：严重度排序 红(missing)→橙(conflicted)→黄(outdated)→绿(ok)→灰(unscanned)。扫描任务状态（noscan/complete/…）直接映射本板，不另建族。
- **选中反馈**：走 `--sel-color` / `--sel-color-soft` / `--sel-w`（全站一致）；状态条 / 要素卡 / 基石条的 scale 由组件定，色走 token。
- **Scan 对话框**：已非模态，内联为 Radar 面板流子视图（复用 `.detail-panel`）。
- **裁决枚举**：Pending / Accept / Ignore（Accept=接受源更新基线；Ignore=忽略源保留基线）。
- **健康环 / 覆盖率**：按填充模块多少分色，配色走 `--c-st-*`（IBM 正色）与 `--donut-empty`（空段）；健康环已不走 `--scan-green`（亮绿现承接 tag 导航链接等，见 §2.1）。

---

## §5 待收编缺口（未进 `:root` 的散落项，本文不抄 hex）

> 以下为代码 / 样式中仍散落的 UI 值，**违反 IR-1（应只在 `style_1.css` 定义）**，列为待收编；数值见代码，待 Max 确认后迁入 `:root`。

- **`main.css` `:root` 内 `--wide-header` / `--wide-header-border` / `--wide-header-fg`**：3 个矩阵表头色直接写在 `main.css:470`，未收编进 `style_1.css`；被 `.scn-matrix` 系列引用。→ 待迁入 `:root`。
- **`app-view.js` 绘图兜底 hex 副本**（P0 已收口）：原散落裸 hex 已集中到 `constants.js` 的 `CSS_FALLBACK` 字典（accentBlue / bgPrimary / textPrimary / tagProcess），仍属 token 优先、常量兜底结构；后续可改为从 `:root` 真值反查，彻底消除镜像副本。
- **`main.css` 渐变着色**：`color-mix` 内用的裸白 / 黑明暗锚点（116–138 行），优先级低，可保留或收编为语义锚点。
- **`radar-view.js` Finding 表头 + 勾选计数裸 `#fff`**（2026-08-31 pm7 引入）：`.rdr-ftbl thead th` / `.rdr-tbl thead th` 表头文字 `color:#fff`（棕底对比所需）、`.rdr-sel-total` 勾选计数 `7/45` `color:#fff`（Max 要求白字可见）。无 `white-on-brown` token，临时裸 hex；待 Max 调色时一并收编为语义 token（如 `--text-on-elbr`）。
- 收编进度与裸值清单见 `Handoff.md` 与 `Coding Conventions.md` §三（新增裸值须报 Max，IR-1 / 红线④）。
  > 裸值守门：`tools/token_guard.py` 已随包（2026-12-27；基线 11 条，只减不增），`npm run check` 会跑。

---

## §6 相关文档（指针，不重述）

- `Product.md` §2 四大视图、§0 红线③ UI 一致、§4.1 视觉风格 → 产品契约。
- `Coding Conventions.md` IR-1~IR-8 → 编码铁律（单一真源 / 无硬编码 / 语义色板单一）。
- `style_1.css` `:root` → 所有数值唯一真源。
- `Data Structure.md` → Meta / 场景表 Schema。`Backlog.md` → 待办。`Handoff.md` → 快照 / 流程 / RUNBOOK。

---

*本文件是 UI 视觉语言规范（指针型），与 `Product.md` / `Data Structure.md` / `Backlog.md` / `Handoff.md` / `Coding Conventions.md` 互相独立但合起来覆盖项目全貌。*

SAPfe 交付文档 · 由 UIDesign.md 渲染
