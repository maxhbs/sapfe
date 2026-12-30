[← 文档索引](index.md?sharecode=DDVHGPJTD3)  ·  [← 打开产品应用](/launch.html?sharecode=DDVHGPJTD3)

# Backlog — SAPfe

> **维护者**：Max（SAP 顾问 FI/CO/MM/PP/SD） ｜ **当前基线**：**v0.8.7c（2026-12-27，build `0ced3272` / MD5 `0d49f4a8…`；默认赛博主题；`smoke 40/40` + `token_guard 11/11`；逐条变更见 `CHANGELOG_v0.8.7c.md`，本版交接见 `README_交接_0.8.7c.md`）**。版本演进（版本号只 Max 定，红线④ / `Product.md` §6）：`74483017`（v0.8.3 KEEP）→ `dd2f7374`（v0.8.3）→ v0.8.5 `f7853034` → v0.8.6 → v0.8.7a → v0.8.7b → **v0.8.7c `0ced3272`（现行）**。
> **线上链接不写进 MD**（D-028，Max 拍板）：发布域名随沙箱 / PM 轮换必变，写进 MD 只会留下一堆过期地址误导后续会话。**链接由 PM 在对话里直接给 Max**；MD 只写发布通道与交付约定，不写具体域名。
> **本文件 = 任务权威源**。产品定义见 `Product.md`、UI 规范见 `UI Design.md`、数据契约见 `Data Structure.md`、流程与决策索引见 `Handoff.md`——别处只引用不重述。
> **状态图例**：✅ 已完成 ｜ 🟡 部分/进行中 ｜ ⏳ 待实现 ｜ 🅿️ 待 Max 拍板（`Product.md` §7 OPEN DECISIONS）。
> **看板任务状态**（待开始 / 进行中 / 暂停 / 完成）见 `Handoff.md` §2 项目看板；本图例为功能**完成度**，二者指向同一工作、状态须对齐。

---

> ⚠️ **2026-12-27 现状锚定**：下方「活跃任务」表为 2026-08~09 快照，未逐条回填 0.8.6 / 0.8.7a / 0.8.7b / 0.8.7c 的完成项（如字体统一 Barlow、浅色主题、赛博主题、Alt 快捷键均已完成）。**当前状态以 `CHANGELOG_v0.8.7c.md` + `README_交接_0.8.7c.md` 为准**；下一轮逐条对账后更新本表。

## 📋 活跃任务（按优先级）

### 🔴 P0 — 核心功能

| # | 功能 | 状态 |
| --- | --- | --- |
| P0-1 | **Radar 技术债收口（TD-R1~R7，单条归并，不拆 7 条）** — 唯一联网视图，大量未做（Max 2026-08-27 确认）。①R1 无官方源抓取（"比对主源"实为 LLM 离线自评）②R2 `radar_scan.py` 未接入 ③R3 SIMULATED 颜色 ④R4 双 bundled 源漂移 ⑤R5 key 前端暴露 ⑥R6 解析失败丢弃 ⑦R7 超 token 报废。明细见 PM2 技术债笔记 | ⏳ 待实现 |
| P0-2 | Radar 主源确定 — Signavio（L1-L5 真实层级） | ✅ 已完成 |
| P0-3 | SMENSAPNEW 层级解析 — 还原 IMG 层级树 | ⏳ 待实现 |
| P0-4 | 中文硬编码清理 — 移除 2612 字符 zh i18n 死代码 | ⏳ 待实现 |
| P0-5 | 移动端适配优化 — 触摸交互、响应式断点（手机支持一直偏弱；Max 2026-08-27 确认未做） | ⏳ 待实现 |
| P0-6 | PA 缓存问题 — iOS Safari 缓存顽固（Max 2026-08-27 确认未做） | ⏳ 待实现 |
| P0-7 | Scope + 字段填充校验 — 两步法校验 submodule/table/tcode | ⏳ 待实现 |
| P0-8 | 基线数据质量：字段级 deviation 模型 | 🟡 部分（LLM Scope Review） |
| P0-9 | 用户导出 S/4 表做真实 scan | ⏳ 待实现 |
| P0-10 | BP 双版本实现（经验版 + Signavio 版） | ⏳ 待实现 |
| P0-11 | BP 主源验证（Signavio L1-L5） | ✅ 已完成 |
| P0-12 | Signavio variant 筛选 | ⏳ 待实现 |
| P0-13 | IP 主源：CHM 不成立 → AI 生成 | ✅ 已完成 |
| P0-14 | FI grouping 不显示修复 | ✅ 已完成 |
| P0-15 | Radar 双模式：主源 / LLM | ✅ 已完成 |
| P0-16 | Details 三 tab → 打平统一表（方向 A） | ✅ 已完成 |
| P0-17 | Scan 非模态化 → Codex 式嵌面板流 | ✅ 已完成 |
| P0-18 | LLM API 集成（硅基流动 + DeepSeek 双 Key） | ✅ 已完成 |
| P0-19 | LLM Prompt Scope Review | ✅ 已完成 |
| P0-20 | 主键去重 — 唯一键 = `module`+`element`+`id`；代码主键 `id::module::element`（2026-12-20 修正：此前 `id+module` 有 7 组 BP/TD 撞键；`uuid` 不作主键） | ✅ 已收口（2026-12-20；详见 `DataStructure.html` §1 主键规则） |

### 🟡 P1 — 体验增强

| # | 功能 | 状态 |
| --- | --- | --- |
| P1-1 | Cockpit 主页美化（v3 单屏重设计） | ✅ 已完成（v0.7.3a） |
| P1-2 | 宽版 Codex 优化（= Tag Store 承接场景，每场景=一个 Tag） | 🟡 收尾中（当前重点；Max 2026-08-27 确认；"Textual" 为语音误识别，实为 Tag Store） |
| P1-3 | 字体一致性 | ⏳ 待实现 |
| P1-4 | 配置链路/影响分析 | ⏳ 待实现 |
| P1-5 | 5 模块 SPRO OS 提取 | 🟡 部分 |
| P1-6 | ECC CHM IP 重提取 | ⏳ 待实现 |
| P1-7 | cfg/enh 重构为 scope 内校验 | ⏳ 待实现 |
| P1-8 | Scenario 完整实现（LLM 生成 + 编辑 + 持久化） | ⏳ 待实现（等 Header/Item schema 确定） |
| P1-9 | Radar/Scanner token 对齐修复 | 🟡 P0+P1✅ / P2 浅色暂缓（见 `UI Design.md` §8） |
| P1-10 | Radar scan 性能优化（LLM 模式串行→并发） | 🟡 本地完成未发（F3 提速 batch50/并发5） |
| P1-11 | Radar 扫描数据跨浏览器云同步 | 🟡 本地完成（F2）；跨浏览器仍靠导入/导出 |
| P1-12 | Wide Codex 模块色去重 + token 化 | ✅ 已完成 |
| P1-13 | `--color-pink` 偏深校准 / RET-AFS 钻石青 `#4FD1E5` | 🟡 RET/AFS 已校准 / pink 本体待定 |
| P1-14 | Cockpit/Header 模块计数真·动态（23 模块计数动态化，Max 确认 Coze 阶段已完成） | ✅ 已完成 |
| P1-15 | Radar Findings 路径③ — 主源+Meta 同发大模型比较 | ⏳ 待实现 |
| P1-16 | Beacon 统计 SDK 外链清理（破离线·单 HTML 交付纪律） | ✅ 已删除 |

### 🟢 P2 — 远期探索

| # | 功能 | 状态 |
| --- | --- | --- |
| P2-1 | 浅色主题完善（深色系未做完前一直未加；Max 2026-08-27 确认未做） | ⏳ 待实现 |
| P2-2 | 主题色自定义 | ⏳ 待实现 |
| P2-3 | 用户编辑入口 | ⏳ 待实现 |
| P2-4 | 导出功能 | ⏳ 待实现 |
| P2-5 | Radar 变更通知/月结日历 | ⏳ 待实现 |
| P2-6 | 扩展模块 BP/RA/Config 数据填充 | ⏳ 待实现 |
| P2-7 | AFS/RET 展示方式 | ⏳ 待实现 |
| P2-8 | 要素跨模块对比 | ⏳ 待实现 |
| P2-9 | 复用重构（编码标准） | ⏳ 待实现 |
| P2-10 | SAPfe 打包为 WorkBuddy Skill（对话式驱动） | ⏳ 待分析 |
| P2-11 | 颜色 Token 体系重定义（模块色/六要素 已单点统一；④⑤⑥ 待评审） | 🟢 派生体系完成：正色→商务系/磨砂系两档，10 项走 `DERIVE_MAP`（母色均取体系声明）；认可的例外色不派生；咖啡系手写、后续要收 |

### 🟣 UI 复盘遗留（P-UI 系列，spec 见 `UI Design.md`）

> UI 最终值（`P-UI-06~09` 颜色/token/按钮规范）已定稿，权威定义见 `UI Design.md` §2；下方只留任务状态，不在本文件重述色值。

| ID | 内容 | 优先级 | 状态 |
| --- | --- | --- | --- |
| F-UI-01 | Hub 发散箭头视觉确认（补 `material_ledger` 截图） | P0 | ⏳ Pending |
| F-UI-02 | 真实鼠标点击回归（`page.click()` 替代 `dispatchEvent`） | P1 | ⏳ Pending |
| F-UI-03 | 模块卡片来源返回键覆盖测试 | P1 | ⏳ Pending |
| F-UI-04 | 箭头语义是否改为"指向影响模块" | P2 | ✅ 维持现状（Max 2026-08-27 拍板：箭头语义暂不改动） |
| P-UI-01 | scenario 描述提亮（`--text-secondary`→`--text-primary`） | P2 | 🅿️ Open（待 Max 拍板方案） |
| P-UI-03 | co+pp entry 数核对（硬编码 92 vs 用户见 98） | P1 | ⏳ Open |
| P-UI-04 | scan demo 掺模拟非 OK 状态 | P2 | ⏳ Open |
| P-UI-05 | 六要素 md 其他项（模块色亮块/场景Tag/模块组/chip/accent-cyan） | P2 | ⏳ Open（待定） |
| P-UI-06 | Label 配色最终值（走 `--c-lab-*` token） | P1 | ✅ 已完成（2026-08-18，未发） |
| P-UI-07 | 模块色单点统一（`--c-mod-*`） | P0 | ✅ 已完成（2026-08-18，未发） |
| P-UI-08 | RET/AFS 颜色：实为钻石青 `#4FD1E5`（非酒红，原记录作废） | P0 | ✅ 已校准 |
| P-UI-09 | Codex 关闭/退回按钮改简洁 × | P1 | ✅ 已完成（2026-08-18，未发） |
| P-UI-10 | Label/Tag 撞色去重（diagnostic→`#99BE74`、setup→`#3FA0A8`） | P1 | ⏳ Open（待落代码） |
| P-UI-11 | 暗色系可读性（表面提亮 + 标签实心填充 + 描述提亮，宽版 Codex Description 提亮） | P1 | 🟡 收尾中（Max 2026-08-27：宽版 Codex 描述提亮收尾中） |
| **P-UI-12** | **Hub 布局重构（D-027）**：自适应 viewBox + 蝴蝶式排布 + 密度自适应"两个椭圆" + In/Out 双磨砂色 + 页签零截断 | P0 | 🟡 **代码已完成未发**（MD5 `b56cdb9e`）。✅ 已验：1280×800 / 1440×900 双分辨率 × 4/6/10 节点三档密度，页签重叠 0、箭头穿页签 0、文字截断 0。🅿️ 待 Max 定：① 是否发布；② 低密度"往里收"的力度（`densityScale` 下限现为 `0.72`，调到 `1.0` 即完全贴边） |
| **P-UI-13** | **LIS 布局重做（diagnostic→list）** — Max 反馈"有点单调" | P1 | ⏳ Open（**等 UI 出 MD**）。根因已定位：`_renderScnList` 只渲染 description / tcode / module / affected，**丢弃了 `seq`（步骤号）、`dependsOn`（硬/软依赖）、`notes`（每步备注）** → 信息量不足 |
| **P-UI-14** | **Matrix 行头过宽** | P1 | ⏳ Open（2026-12-24 Max 判"Matrix 问题都解决了"，不列待办；仅留记录：`.scn-mrow-h` 的 `white-space:nowrap` 无 `max-width` 仍在代码里，真实长名字导入后仍可能撑宽） |
| **P-UI-15** | **宽版 Codex 宽度自适应（全布局统一）** | P1 | ✅ **已完成（2026-08-28 起，PM3）**。统一三区域容器 `.wcx-meta`/`.wcx-details`/`.wcx-notes`（notes `margin-top:auto` 贴底）；JS 注入 `wide-${layoutKey}`，**List/Matrix/Swimlane/Hub 四布局全部**按 details 区自适应：`width:fit-content` + `min-width:var(--codex-panel-w)`(=标准 Codex 面板 500px，单一事实源 token) + `max-width:min(1100px,100vw-40px)`。间距走 root token `.wcx-meta/.wcx-notes`→`--sp-2`(8px)、`.scn-meta` 宽版覆盖 `padding-bottom:--sp-2`（原硬编码 12px→改 token）。tag/note 用 Grid `width:0;min-width:100%` 按内容宽换行；`@media≤768px` 退回全宽。**收敛**：删 `--codex-min-content:468px`，改 `--codex-panel-w:500px`（2026-08-29 按 Max 要求，下限引用标准 Codex 固定值、不硬编码、Swimlane 纳入）。验收（1440 视口）：cogi=500、strategy\_group=539、period\_end\_closing(swimlane)=1100(内容≈上限)、material\_ledger(hub)=500；900 视口 swimlane 收缩至 860 证明自适应；**15/15 契约通过**。UI 决策详见 `UI Design.md` §3 |
| > **Hub 几何重构（P-UI-15 收尾，2026-08-29）**：宽度统一后实测发现 Hub **内部几何崩了**——`.scn-hub-radial` 塌缩到 32px，SVG 用固定 `viewBox(680×520)` + `width:100%` 缩放，而页签节点用绝对像素 `left/top`，两套坐标系永远对不齐；且此前承诺的 `_layoutHubNodes`/`_fitHubLines` 后期处理**从未实现**（仅注释占位）。即原质量门只验了面板宽度数字、**没验内部几何**，属质量门漏洞，已向 Max 承认。 |  |  |  |
| > **修复**：`_renderScnHub` 重写——只发初始 HTML（SVG 占位 `<line>`、节点带 `data-dir`/`data-i`、中心圆，无内联 left/top）；新增 `_fitHub(panel)` 在 `requestAnimationFrame` 双 rAF 后跑：量真实节点尺寸 → 按 Max 末版椭圆规则算角度 → 在**与 SVG 同一像素坐标系**（SVG 的 `width/height/viewBox` = 容器真实 px，非 `width:100%` 缩放 hack）里设节点 `left/top` 与连线端点。 |  |  |  |
| > **末版椭圆规则**（每边 In/Out 独立统计 `N`，取最多一边的 `maxQ=max(ceil(inN/2),ceil(outN/2))`）：`maxQ<3`→小椭圆（45°/30° 步进，仅象限内）；`maxQ=3`→小椭圆**利用竖轴(90°) 放 7 个**；`maxQ>3`→大椭圆（22.5° 步进，**用 0° 横轴**，放 9 个）。最长页签（按文本长度）占 90° 顶点；页签自适应宽、超长换行、换行导致高度变化一并计入半径避免 overlap；`IN>7` 或 `OUT>9` → `console.warn` 容量告警。 |  |  |  |
| > **二次修正（2026-08-29 下午，Max 目视复核）**：前述版本半径过大（高近 930，需滚动）、横轴未用、IN 误占纵轴、箭头被 viewBox 裁掉。改为：**①最长 IN 放 180° 左水平横轴、最长 OUT 放 0° 右水平横轴，IN 永不占纵轴**；② OUT 去掉横轴后若某半（上/下）≥3 页签则借 90°/-90° 纵轴各 1 个，其余进象限；③ 象限内 k 个→90° 分 (k+1) 等份（k=1→45°/k=2→30°/k=3→22.5°）；④ 椭圆两档由"单象限最多页数 maxQuad"定：maxQuad≤2 小椭圆、≥3 大椭圆(22.5°)；⑤ 宽版 Hub 节点 max-width 由被覆盖的 36%/380px 收紧到 **160px**（修复 CSS 覆盖 bug），margin/pad 12→8，半径显著减小；⑥ 箭头改短桩（OUT 从中心圆边缘伸 ~26px 指向页签、IN 短桩入中心圆），SVG `overflow:visible` 修复箭头被裁。验收：material\_ledger(1IN/5OUT) 面板 915×829、中心可见无需滚动；合成 OUT=7/IN=3 → 0°/90°/±30°/±60°/-90° 对称正确；OUT=9/IN=7 极端档 W=H=上限 1100/1041（容量极限，可接受）；**6 类 IN/OUT 组合实测角度全部正确、6/6 连线带箭头 marker**；**15/15 契约通过**。最终 MD5 `7ebe1da6`。 |  |  |  |
| > **十次修正（2026-08-29 晚，Max：宽版内容区左右没留白）**：宽版 Codex 四布局（List/Matrix/Swimlane/Hub）的 `.wcx-details` 内容区 `padding:0` 贴边，而属性行 `.scn-meta` 与 Notes 行 `.scn-notes` 都是左右 `--sp-4`(16px)，三行不齐。**按标准 Codex 对齐**：标准 `.section-content` 左右 = `var(--sp-4)`(16px)，故 `.wcx-details{padding:0 var(--sp-4)}`——内容区与 meta/notes 左右对齐 16px，面板宽 +32px。**验收（真实数据，1440×900）**：4 布局内容首元素距面板左 = 17px（1px 边框 + 16px 留白），与 meta/notes 一致；面板宽 cogi(list)533 / strategy\_group(matrix)539 / period\_end\_closing(swimlane)1100 / material\_ledger(hub)941。**Notes 标题样式（Max 2026-08-29）**：`.scn-notes-head`（"Notes:" 字样）确认已是 `font-weight:700` 加粗，按 Max 要求追加 `font-style:italic` 斜体（保留加粗）。契约 15/15。最终 MD5 `4b032da8`。 |  |  |  |
| > **收尾（2026-08-29 晚，本轮最后两步）**：① **Cockpit 大数字高亮去糊**：按 Max 给的 MD 规格，`.ckp-dh-big` / `.rdr-scope-count` / `.rdr-find-num` 及 `.rdr-headstats-find .rdr-find-num` 由 5 层 `text-shadow` 发光改为 2 层干净浮雕（底部暗边 `0 2px 0 color-mix(...#000 40%)` + 顶部高光 `0 -1px 0 color-mix(...#fff 75%)`），颜色 token / 字号不变。② **`_fitHub` 硬编码收口**：`app-view.js` `_fitHub` 里的 `circ=60/glow=6/maxW=1100` 改为从 `design-tokens.css` 读 `--hub-circle-r`(44px) / `--hub-glow`(6px) / `--hub-max-w`(1100px)，CSS `.scn-hub-circle` 用 `calc(2*var(--hub-circle-r))`；单一事实源，JS+CSS 不再各写一遍。视觉零回归（中心圆实测 88px 不变）。契约 15/15 通过。**本轮最终产物 MD5 `7c532b09`**（= Cockpit 浮雕 + `_fitHub` token 重构后的 `SAPfe_v0.8.2.html`）。 |  |  |  |

| **P-UI-16** | **Atlas『Grid』布局重布（连线穿越无关模块）** — Max 2026-12-21 口述待办（**已 PARK，本轮不改**）。**先分清两种视图**：Atlas 右上角切换里，**Grid = 页签网格**（每模块一个页签，本条要改的就是它）；**Graph = 知识图谱 / 力导向图**（Max 称"3D 重力"，本轮**明确不改**）。现象：23 模块 / 近 800 条数据（含较多需 IP 的集成点）收齐后，Grid 布局已做不到"连线不穿过其他无关模块"——点某模块页签，其关联连线会穿过第三方模块再到达目标模块；早期数据少时无此现象。目标：恢复早期效果——连线只连有关联模块、不穿越无关模块。三条硬约束：① **五大模块（PP/MM/FI/CO/SD）保持居中**——集成点最多，居中才更好跟其他模块连接（Max：有道理，但不是一点不能调，角度到时候看有没有必要再动）；外圈第二/第三圈怎么排都可以；② **给右侧 Codex 详情板留位**——点模块后 Codex 从右弹出，布局要算准它的占位；③ 左侧和上下现在较空，可再排布利用。**数据需求（Max 2026-12-21 明确）**：只需知道"哪些模块之间有集成点"（拓扑连通关系）；**集成点具体数字不在乎**。Max 后面可能发一个链接或 JSON，含当前所有模块间的集成点，届时以此为输入。**关键代码落点**：`constants.js` 的 `Q` 表（模块→ring+angle 映射，:323）与 `y` 半径档（center=200/inner=420/outer=620，:417），`T(F)` 算坐标（:423）、`q(F)` 落 DOM（:447）；连线在 `app-view.js` `renderConnections`（:163）。当前 Q 表：五大模块在 center 环（pp270/mm198/fi126/co54/sd342），其余 11 个 inner、7 个 outer。动布局前先备份、先出方案看图（红线：不改数据）；此事可能要点时间 | P1 | 🅿️ **PARK**（Max 2026-12-21 明确本轮不改，待其发数据；与 P-UI-17 两条一并 park） |
| **P-UI-17** | **去雾后面板/页签层次感变弱** — Max 2026-12-21 反馈：昨天去雾层后，面板、页签不再像以前那样"独立、有层次"，现在"都混在一起"。先放一放，后续另找视觉方法调（不动数据） | P2 | 🅿️ **PARK**（Max 2026-12-21 明确本轮不动；与 P-UI-16 两条一并 park） |
| **P-UI-18** | **模块分组（Data Health 分组条）颜色难看** — Max 2026-12-22 口述：模块五组现在是 IBM 正色（蓝 `#0f62fe`/红 `#fa4d56`/绿 `#42be65`/品红 `#ee538b`/灰 `#8d8d8d`）走 frosted 派生的低饱和色（`#5176bc`/`#ca7d81`/`#649c74`/`#c37e97`/`#8d8d8d`），实际效果发灰、发闷。另：Industry 用品红当时是否为了避让 Finance 红未确认（Max 记不清）。候选方向：改走 business 档（`#3163c1`/`#d0565c`/`#519565`/`#c75a81`/`#7f7f7f`）或另选色。改动很小（`DERIVE_MAP` 5 项 + fallback hex）。**Max 明确后面再调，本轮不动** | P2 | ✅ **去掉，不处理**（Max 2026-12-24 拍板：接受现状，不抢戏） |
| **P-UI-19** | **Comparison（matrix）表头/行列头与其他场景不统一** — Max 2026-12-22 口述：Comparison 场景表头是棕色（`--wide-header` = frosted IBM Brown `#746350`），底色又是黑的；列头/行头的字体、间距、背景色都和 swimlane/build 等带行列头的场景不一样。**Max 明确后面再调，本轮不动** | P2 | ⏳ 待后续统一（2026-12-22 记） |
| > 注：`P-UI-03 / P-UI-10 / P-UI-11` 为 spec 已定稿、只差落代码项，适合自主循环自动跑（无需 Max 口述）。
> 注：`P-UI-13 / P-UI-14` 已定位根因但**刻意未动手**（Max 明说"我等会让 UI 出个 md"）——等 UI 的 MD 到位再改，避免返工。
> 注：`P-UI-19` 项下 Matrix 表头/灰度/间距已于 2026-12-24 经 Max 确认「是最优解」，此条多半已过时；仅留记录。

### ✅ v0.8.6 深色视觉统一收尾（2026-12-23~24，Max 逐项拍板，深色线封版）

> 口径：重用、一处改、不硬编码、清楚但不花哨；双色系正色 + 三档派生（母色 / `business` / `frosted`）+ 少数认可例外色。**深色 `:root` 与 0.8.7 代码级一致**（0.8.7 以本版 `f4e53e96` 为基线）。完整例外色承接与色号见 `UIDesign.md` §2.1。

| 项 | 改动 | 落点 |
| --- | --- | --- |
| 色系派生 | `--c-scan-note` 改 TW 黄磨砂走 `frosted()`，新增 `--c-scan-note-primary` 锚点登记 `DERIVE_MAP`；派生维持三档、不加第四档 | `style_1.css` / `main.js` |
| 认可例外色 | 自编冷灰 `--scn-entry-bg:#384555`（宽版/Matrix 条目底）记入 §2.1；强调色集合定为 5 个：青柠/柠檬黄/钢蓝/自编冷灰/SAP 蓝 | `UIDesign.md` §2.1 |
| 亮绿承接 | 宽版 Codex 顶部场景导航链接 `--c-tag-chip` 由粉 `#C77A98` 改复用 `--scan-green:#39D353`（PM 确认值）；impact 中心圆保持青柠不动 | `style_1.css` |
| 两基石形状 | 主页 Config/Enhancement 拆两块紧连梯形、去掉中间缝、六要素居中；Codex 梯形内收 8px→7.3px 与主页 23.2° 同斜率，齿轮 14→11px（外面/下钻三处同步） | `style_0.css` / `style_1.css` |
| 下钻重用统一 | 下钻 CFG/ENH 标签与条目卡片并入 `.tag-config` 公共规则，外面/下钻 CFG/下钻 ENH 三处完全一致（17px/2px 8px/10px/11px 齿轮） | `style_0.css` |
| Matrix 高亮 | 按 `m.orientation` 修正基准（column 逐行比同行首列且首行不再跳过；row 首行作基准）；悬停高亮格不掉色；图例整行删除，只留表格 | `app-view.js` / `style_0.css` |
| Tag Store 宽度 | `renderAllTags()` 进面板前先清 `wide-*` 残留，Graph 视图固定 1100px，不再被上次场景自适应用污染 | `app-view.js` |
| 图标 | Scenario Tag 右上角 `≡` 换三点两线图谱 SVG（`ICON.graph`）；Header File load/主题切换按 Max 决定回退为醒目 emoji | `view-assets.js` / `app-view.js` / `app-controller.js` |
| 其他 | Mock 时间写死 `9999-12-31T23:59:59` 本地北京时间；浅色仅集中改 `:root.light` 未精修（浅色主线移交 0.8.7） | `radar-scan-mock.js` |

**刻意不动 / 待后续**：宽版灰 `#384555` 是否统一到标准 `#242B34`（Max：再习惯两天）；P-UI-16/17 PARK；P-UI-01 scenario 描述提亮未拍板；浅色主题与手机适配移交 0.8.7 之后的版本。

### 🔐 v0.8.7a 安全清理与 logo 备忘（2026-12-25，Max 提出）

| 项 | 状态 | 说明 |
| --- | --- | --- |
| 清除内置 API key | ✅ 已清 | `src/constants.js` 的 `DEFAULT_LLMAPI_KEY` 原预填 SiliconFlow 测试 key（注释标 Max 2026-09-05 特批），已置空 `""`，改为运行时由用户在雷达区自行输入；deploy-086 全目录（含 111 个 `.pre-*` 历史备份、旧 HTML、`docs/Testing.md` 示例、3 个源码包 tar.gz）已原地脱敏，线上与交付包零残留。**注意：密钥曾公开在线上，如需彻底失效应在 SiliconFlow 控制台吊销/重置该 key**（本侧无法代为吊销） |
| 自建 Logo 与 ACP 相似度 | ⏰ 备忘，暂不改 | Max 自述自己做的 logo 可能与 ACP 过于相似；Max 口径「自己用就算了」，但**对外发布或上传 GitHub 前需更换**，避免商标/外观混淆。Max 12-25 倾向「SAPFE 全大写、去掉蓝色背景、配色待定」，已产出 SVG 候选 `/workspace/SAPfe_logo_SAPFE_candidate.svg`（尚未替换上线）；Home 左上角 + 加载闪屏 + `launch.html` 启动页三处须同步换 |

| 23 模块图标语义/去重 | ✅ 已改（12-25） | 标准 Codex 面板 `Y` 表 9 个图标换为 Lucide 同谱系 SVG（24×24 / stroke 2 / round，与现有 Feather 内联同写法、零新增依赖）：PP 齿轮→factory、FI `$`→book-open、TR 盾牌→landmark、QM 圆圈勾→clipboard-check、PS 剪贴板→network、IBP 日历→target、AFS 价签→shirt、EWM 3D箱→warehouse、ARB 购物袋→handshake；消除与 Config 齿轮 / TR 资金 / RET 零售 / MM 箱 / SD 购物车的语义撞车。`src/constants.js` |

发版纪律补充（给下一位维护者，见 `README_交接_0.8.7a.md`）：每次发布须同步更新产品应用页与 `docs/index.html` 交付文档索引页（版本徽章、本次更新、文档卡片、源码包链接）；任何密钥一律不内置进前端源码。

### ⏰ 待办（2026-08-31 起 PM5 继续；PM4 失联，源码已由 PM5 从线上反推恢复，进度以代码实测回填）

| # | 事项 | 验收标准 |
| --- | --- | --- |
| 1 | **项目盘同步**（**待 Max 授权**）：6 份 MD + `SAPfe_v0.8.3.html` + 源码包 → tdrive | ⚠️ **必须先向 Max 展示变更、经确认后再写入**（项目盘写铁律）。上传前逐份 diff；MD 不含域名（D-028）。⚠️ 目录 ID 待确认：本会话 root = `UBAxdGxXHzoB`，MD 历史记为 `UcblUAiFzqng`（疑为不同沙箱，属 P-GOV-02 又一实例） |
| 2 | **状态模型 §2.5 拍板**（Radar 三链路统一） | 🅿️ Max 确认。代码已落 7 档统一状态（new/unmatched 入 `RADAR_STATUSES`，radar-view.js:173）；PM4 笔记随其失联暂缺，与原 §2.5.0 候选是否一致无法对照 |
| 3 | 链路 A 接线：`_diffScanToMeta` 接入 `_doScan` | ✅ 已完成（PM4；PM5 2026-08-30 勘察确认：new/unmatched 已登记成 7 档，接线在 radar-view.js:3668） |
| 4 | A1（prompt 只带 Matrix）／A3（IP 字母序 C(n,2) 配对）／A4（链路 B 收拢）／A5（Direct Findings checkbox 移回单独一行） | A3 ✅（提示词全套 radar-view.js:887-1208）、A5 ✅（独立行 rdrFindingsRow :2582）；A1/A4 🟡 代码已含相应形态（链路 B llmFindings 分支 :3486），意图是否达标待 PM4 笔记核对；Radar 回归 + 冒烟硬门禁 ~~待 playwright 就绪补跑~~ → **2026-09-01 已就绪**（`test/smoke.js` 16 项，见 `Handoff.md` §4.2） |
| 5 | **P-HUB-01｜Hub 连线坐标系与画布不一致**：`_fitHubLines`（`app-controller.js:685-686`）读 legacy 写的 `dataset.viewboxW/H`(806×520) 算端点，但最终 viewBox 由 `_fitHub` 设为 908×537 | 修法：**先**把 `_fitHubLines` 改为读 `_fitHub` 的 `W/H/Cx/Cy`，**再**删 legacy 三函数（`_layoutHubNodes`/`_fitHubLines`/`_afterHubRender`）；跑 Hub 4/6/10 节点 × 双分辨率回归。⚠️ 属**全库/批量验证类** → 按 D-021 **派子 Agent 执行**，主对话只回收结论。已实测结论见 `PM4_雷达区开发日志.md`（2026-08-30 深夜段，**该文件随 PM4 失联暂缺**）；PM5 已核实 legacy 三函数仍在（app-controller.js:552/575/680、`dataset.viewboxW` :593/685），**勿重跑实验** |
| 6 | **Meta 内嵌演进路线（🅿️ 待讨论，Max 2026-09-01）**：389 = 首次内迁 bundled 基线；雷达负责补全，未填模块多，未来可能 ~1000 条。"内嵌"（accept 修正烘回 `sapfe-meta.js` 源）是目标形态，但 ~1000 内嵌过大 → 需"导出修正后 Meta"作**浏览器→源的桥**（UI 导出 JSON，pm7 合并回源重建发布）。**当前 389 内嵌基线保持不变，直到 Max 指示换内嵌**。回写可信度已勘（`radar-view.js:3386`→`meta-store.js:347`）：accept 落 MetaStore + ChangeLog 正确，但仅 localStorage、无导出；`parentName` 接受不持久（派生字段无列，`radar-view.js:3425/763`）为缺口 | 🅿️ Max 拍板：内嵌换值时机 + 导出桥流程 |
| 7 | **雷达 Findings 过滤规则（firm，Max 2026-09-01 重申）**：状态仅 **exact match（cell 级逐字段相等）** 判 OK；**OK 与 unscanned 是仅有的两档可过滤/隐藏**（unscanned=根本没扫，OK=字段级全对无需处理）。conflicted / missing / unmatched / new 等**一律暴露**，哪怕当前状态判错也照显，不静默压制 | ✅ 已确认（落到 `Product.md` §0/§7 待同步） |
| 8 | **雷达扫描另两处提示词同步**（pm3 2026-09-05 已闭环）：`_llmGenerateForModules` / `_llmApiCall` 旧口径已同步到矩阵扫描口径——新增共享常量 `RADAR_ELEMENT_MEANINGS` / `RADAR_MODULE_GLOSSARY` / `RADAR_REFMODULE_SEMANTICS` 注入三处提示词 | ✅ 已完成（pm3 2026-09-05；新构建哈希 `47d1dedb`，**未升版本号=Max 定**） |
| 9 | **refModule 语义块**（pm3 2026-09-05 已补提示词侧）：`RADAR_REFMODULE_SEMANTICS`（主模块归属 + Atlas 显示回退 + Plant/Material/Customer/Credit Control Area 四例）已注入全部扫描路径（矩阵 / `_llmGenerateForModules` / `_llmApiCall` 双模式）；字段早就在（SCAN\_FIELDS，非语义）。**剩余**：Atlas 渲染层是否按 `refModule` 回退分组（`app-view.js` 当前按 `module` 分组、未消费 refModule）——属显示设计决策，待 PM1 定 | 🟡 提示词语义已闭环；渲染回退待 PM1 规格 |
| > 🔬 **探针实测缺口（pm1 2026-09-04）**：① MM/CO 的 TD 把 `MIGO`/`MB22`/`MI04` 当成显示码（模型把多功能事务码当显示码），须在提示词堵；② `RET×TD` 曾漂成 Retention（已修，ret = RETAIL 零售）；③ `AFS×BP` 曾幻觉通用码 `VA01`/`MM01`（已修，afs = APPAREL & FOOTWEAR）。上述 ②③ 已在线上现行校准，① 仍待提示词加固（关联 #8）。**2026-09-06 复测**：TD 已改回显示码（`mm_td` 收货/发货/转储/物料凭证 → `MB03`，盘点 → `MI03`），① 纠偏成立；但 15 条中 6 条 tcode 同为 `MB03`、其中 4 条语义重叠为同一物料凭证 → 转为**条目冗余**问题（见下）。 |  |  |
| > |  |  |
| > 🧪 **test-card 全量实测（2026-09-06，脚本 `test_radar_scan.js`，模型 DeepSeek-V3 / temp 0.05，卡片落 `test_results/*.md`）**：scope 覆盖 `co_os` / `co_fi_pp_ip` / `fi_bp` / `fi_ra` / `fi_sd_ip` / `fi_ip_sd_ip` / `fi_md` / `fi_td` / `mm_bp` / `mm_td`，共 **144 条**（td 要素上限定 9，见下）。**硬门禁全绿**：gate PASS **144/144**、emptyShell **0**、nameMissing **0**（空壳已根治，P0-7 口径下的结构完整性达标）。**三个稳定软缺口**（均非门禁项，需提示词侧推动）：① **`cfg` 在 TD 要素恒空**——`fi_td` / `mm_td` 均 0/15，而 BP/MD/IP 六卡均 100%；单据实有配置（凭证类型 `OBA7`、编号范围 `FBN1`、移动类型 `OMJJ`），"path 必填"规则对 TD 未生效。② **`subModule` 在 FI 非 MD 要素恒空**——`fi_ra` / `fi_td` / `fi_sd_ip` / `fi_ip_sd_ip` 均 0/15，而 `fi_md` 与 MM 两卡 100%；FI-GL / FI-AR / FI-AP / FI-AA / FI-BL 未被触发，非按要素而是按模块+要素组合失效。③ **`enh` 全 10 卡 0/150**——BAdI / SMOD / 用户出口一次未填，模型倾向留空而非给 id。 |  |  |
| > |  |  |
| > 🧭 **`refModule` 命中仅见 `fi_md`（5/15）**：FI-CCA / FI-PCA / FI-IO → `co`，FI-AR → `sd`，FI-AP → `mm`；其余 9 卡 0。方向符合"跨模块归属"语义，但成本中心 / 利润中心 / 内部订单属 FI 与 CO 共用对象，是否算"归属 CO" → 🅿️ 待 Max 拍板（关联 #9，并与 Atlas 渲染回退决策一并定）。 |  |  |

> 🎯 **优先级（Max 2026-08-30 明示）**：**雷达区只有一天** → #2~#4 优先；#5（Hub/审计类）与 PM5 审计其余项**等 Max 派活再做**，且一律派子 Agent。
> ⚠️ **过程纪律（当日违规后立）**：审计 / 全库扫描 / 批量实验属费上下文任务，**必须拆子 Agent**（D-021 / IR-9 / 红线⑤）。主对话时间只给设计、监控、雷达区功能推进。
>
> ✅ **2026-08-30 已完成**：三方比对整合 PM3 源码包（17 文件）→ `SAPfe_v0.8.3.html` MD5 `3e38faed`；13 模块 `node --check` 全过；三视图 0 console error；Radar 回归全绿；21 个测试脚本 URL 迁移 0.8.3 + 冒烟硬门禁。明细见 `Handoff.md` §7 与 `PM4_雷达区开发日志.md`（2026-08-30 段）。
>
> ⚠️ **改 MD 前必读（硬规则）**：MD 写作纪律 / MECE 落点表 / 禁流水账 / 真实性要求 → **见 `Handoff.md` §8.1（PM2 2026-08-28 立，强制）**；各 MD 负责什么 → **`Handoff.md` §3 文件索引**。**更新时必须遵守各文件 section 划分、不要另起体系；MECE 铁律＝一处一事实，别处只放指针不重述。**

---

### 🅿️ 治理缺口（P-GOV 系列）

| ID | 内容 | 优先级 | 状态 |
| --- | --- | --- | --- |
| **P-GOV-01** | **线上链接无法固定**（发布域名 = `a`+`md5(沙箱 runtimeId)[0:16]`，沙箱 / PM 轮换即换域，且旧链接内容**冻结在发布那一刻**） | P1 | ✅ **已拍板（D-028）**：不修机制，**MD 一律不写具体域名**，链接由 PM 在对话里给 Max。旧链接不删、任其自然失效。⚠️ 2026-08-28 曾误判"旧链接已 404 死亡"——实测它**活着**，只是内容在根路径。**判活必须 `/` 和 `/SAPfe_v0.8.3.html` 两个路径都测。** |
| **P-GOV-02** | **MD 分叉编辑流**：项目盘 MD 与本地 `/workspace` MD 会被**不同轮次的 PM 会话**改出分歧（2026-08-28 实测：远端有发布通道，本地有 D-025~027）。注意：**改 MD 的只有 PM 自己，没有其他人**——这不是外部并发，是会话间上下文没接住。 | P1 | 🟡 纪律已写入 `Handoff.md` §8：上传项目盘前**必须逐份 diff、合并远端独有内容后再覆盖**；根治建议 = 单一权威源（本地）+ 项目盘只读归档，待 Max 定 |
| **P-GOV-03** | **版本校验形同虚设 + KEEP 修复存在顺序依赖**：`index.template.html:13` 的 `<meta name="build">` 硬编码 `e58934dd`，`build.py` 不更新它，`sapfe-version.txt` 缺失 → `cur` 恒定、`stored !== cur` 恒假，`main.js` 清理分支**当前从不执行**。而 KEEP 白名单正则写错 key（见 PM3 待补条目），一旦先修好 build hash 机制，清理分支立即激活，**首次加载即清空用户扫描结果与 Tag**。 | P0 | 🟡 前半完成（KEEP，2026-08-30 深夜 PM5）：实键 `sapfe-tags.v0815`／`sapfe.scanresults.v2` 入白名单、旧键名保留，源码抽真值单测 15 keep + 7 wipe 全过，构建 `74483017`；后半 build hash 未动，守硬顺序 |

---

## ✅ 已完成（压缩索引）

已完成至 **v0.8.7c（线上现行，build `0ced3272` / MD5 `0d49f4a8…`）**（含 v0.5 MVC 重构、v0.6 Radar、v0.7 性能重构、v0.7.2 Scan v4+LLM、v0.7.3a Cockpit v3、v0.8 静默 fallback 修复、v0.8.3 KEEP 修复、v0.8.5 refModule 语义落地、v0.8.6 深色视觉统一、v0.8.7a 安全清理、v0.8.7b Barlow/移动端自然适配、v0.8.7c 赛博主题与 Alt 快捷键；逐条见 `CHANGELOG_v0.8.7c.md`）。**2026-12-15**：完成 263 条数据的 tcode/table/tag 字段层收尾、grouping 改名（CO=Planning/Posting/Closing、FI=Posting/Closing）、app-view.js 排序数组同步改；已重新构建并同步 `publish/`（HTML 两份 + 源码包）。历史条目 #1–#37 明细已归档，概览见 `Handoff.md` 执行记录；决策见 `Handoff.md` 决策索引 D-xxx。

---

## 🎯 版本路线图（压缩）

```
v0.1   单文件 HTML（有 bug）
  ↓ MVC 重构
v0.5   MVC 工程化 / Python 构建
  ↓
v0.6   Radar v1 + 双模式
  ↓
v0.7   性能重构 O(n²)→O(1)
  ↓
v0.7.3a Cockpit v3 重写
  ↓
v0.8   静默 fallback 修复 → 固化
  ↓
v0.8.3（KEEP 修复 + 源码反推恢复）
  ↓
v0.8.5（refModule 语义落地 · 线上现行）
  ↓ 当前（2026-12-15）
263 条数据字段层收尾（tcode/table/tag）→ grouping 改名 → 源码包与 publish/ 同步
  ↓ 下一优先级
cfg / enh 字段层清洗 → uuid 格式专项（221 条历史非标准格式）→ Radar 重构（TD-R1~R7）
```

> 注：原路线图所列「Details 重构 / Scan 非模态化」实为 P0-16 / P0-17，**已完成**，非远期；不再单列。

---

## 🔧 工程决策记录 → 见 `Handoff.md` 决策索引 D-xxx

本表原记录 10 条工程决策（构建工具、移动端修复、主源选择、设计语言等），均已被 `Handoff.md` 决策索引（D-001~D-024）覆盖且更新（如设计语言 `#58A6FF` 后演进为 token 体系、`Details 三 tab`/`Scan 非模态化` 已标记 ✅）。为避免多份真相漂移，**本表删除，单一事实源归 `Handoff.md`**。

SAPfe 交付文档 · 由 Backlog.md 渲染
