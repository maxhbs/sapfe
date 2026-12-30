# CHANGELOG · v0.8.7h

- 版本：`0.8.7h`（A2E7 独立版本号；基线 A49E `0.8.7g` 源码）
- 发布时间：2026-12-30 GMT+8
- 构建哈希（`<meta name="build">` / `sapfe-version.txt`）：`7502954c`（完整 `bea375ee64882d2befe23e0da2bc7cce`）
- 成品 MD5：`db1405a1675818fe93c842b3b7fc05ea`，2,750,704 B（`dist/index.html` == `dist/SAPfe_v0.8.7h.html`）
- 血缘链：**A49E 0.8.7d → A2E7 0.8.7f（§C77 定稿 `72533218`）→ 豆包全量 `2df11446…` → A49E 0.8.7g（`ec6cc7da`）→ A2E7 0.8.7h（初版 `bef78cc4` → §C104 `5fc26800` → §C105 `7502954c` → §C106 `bea375ee`）**

## §C104 Demo 两套体系归位（本版唯一功能改动）

- **根因**：`_radarLastScanView()` 是主页 Cockpit Radar Scan 与 Radar 区 Last Scan 抬头共用的单一真源。§C87 为修主页 `.ckp-radar-row` 的 Demo 字色，把 `statusColor` 改为 `var(--text-primary)`，连带使 Radar 抬头的 `📋 Demo` 也写了 inline `color:var(--text-primary)`；而 Radar 抬头 `.rdr-ls` 的其余字（Last scan 前缀 / Matrix）在 §C74 起走 `--hdr-note-fg`（赛博派生暖金 `#F2E6C8`），于是三主题下抬头里的 Demo 都与同行字不同色，赛博最明显（`#F1F7F5` vs `#F2E6C8`）。
- **口径（Max 2026-12-30 确认）**：两处 Demo 分属两套体系——
  1. **主页 Radar Scan 卡片**：`Last scan` 行的 `📋 Demo` 与下方 `Matrix` / `Entries · Findings` / `Pending Decisions` 的「值」同为 `.ckp-radar-v`，字体、字号、字重、字色必须一致（保持 `--text-primary`）。
  2. **Radar 区 Last Scan 抬头**：`Last scan` 前缀、`📋 Demo`、Matrix 三块同为抬头体系，字号、字重、字色必须一致（继承 `.rdr-ls` 的 `--hdr-note-fg`）。
- **改动（只改 2 处）**：
  - `src/view/radar-view.js` `_sectionLastScan` 的 `statusLine`：Demo（`isMock`）时不再写 inline `color`，由 `.rdr-ls-status` 的 `color:inherit!important` 接管；`Complete` / `Failed` / `No Scan Yet` 的状态语义色保持不动。
  - `test/smoke.js` 第 73 条：改写为两套体系各自一致性断言，逐主题对比 `font-family / font-size / font-weight / color`。
  - 主页 `.ckp-radar-v` 与 `_radarLastScanView().statusColor` 未改；内容、数字、23 模块、263 条 Meta、三主题其余样式零改动。
- **三主题实测（修复后）**：

| 主题 | 主页 Demo = Matrix | Radar 抬头 Demo = 前缀 = Matrix |
|---|---|---|
| 商务黑 | `rgb(230, 237, 243)` | `rgb(232, 241, 248)` |
| 素笺 | `rgb(27, 25, 19)` | `rgb(59, 52, 40)` |
| 赛博 | `rgb(241, 247, 245)` | `rgb(242, 230, 200)`（暖金） |

两处各自字号、字重、字体也完全一致（主页 11px/500、抬头 12px/500）。

## §C105 手机适配补漏（Scanner 弹窗与雷达工具行）

- **根因**：`src/view/radar-view.js` `_makeDraggable().resetPos()` 用 `Math.max(16, (vw - 860) / 2)` 定弹窗左缘；手机 `vw=390` 时恒为 `16px`，而 `.scanner-modal` 手机宽 `100vw`，整体右移 16px 出屏（`#rdrRun` 右缘 397px > 390px）。同时 `.rdr-llm-row1` 的 `vendor-select{flex:1;min-width:0}` 与 API Key / 图标按钮同行，把模型下拉压成 38px。
- **改动（2 处，均在 `src/view/radar-view.js`）**：
  - JS：`resetPos()` 改为按 `modal.offsetWidth` 实际宽度居中，`Math.max(0, (vw - mw) / 2)`；桌面 1440 下仍为 290px 不变，手机 390 下为 0px。
  - 手机媒体查询 `@media(max-width:760px)` 末尾追加补漏：模型下拉 `flex:1 1 100%;height:40px` 独占一行；API Key、Verify、Refresh、关闭 `×`、扫描类型切换、`#rdrRun`、`.rdr-q`、`.header-search-input`、`.rdr-sel-lbl` 触摸目标统一补齐 ≥40px；`.sd-foot / .sd-foot-right` 收缩不撑破视口。
- **实测（390×844，三主题一致）**：弹窗 `l=0 r=390`；模型下拉 `240×40`；`#rdrRun` `l=341 r=381` `40×40`；关闭 / Verify / Refresh 均 `40×40`；Filter 与顶栏搜索均高 40px；全选 label `40×40`（原生 checkbox 视觉 18×18）。桌面端零变化。
- **自检**：新增 `test/smoke.js` 第 76 条锁定上述手机弹窗几何与触摸目标，全量 **66/66 PASS**。

## §C106 移除右下角全屏按钮

- **触发**：Max 要求去掉产品右下角全屏按钮，不需要该功能。
- **改动（4 处，产品只删不增）**：
  - `src/view/app-view.js`：移除 `#rdrFullscreen` / `.rdr-fullscreen-btn` 按钮 DOM（含内联 SVG）。
  - `src/controller/app-controller.js`：移除对应 `requestFullscreen` / `exitFullscreen` 点击监听。
  - `src/css/style_0.css`：移除 `.rdr-fullscreen-btn` 样式；手机端 `.atlas-zoom-ctrl` 撤销此前为避让全屏按钮而做的 `right:60px` 左移，恢复 `right:10px`（与 `bottom:10px` 对称）。
  - `test/smoke.js`：新增第 77 条，锁定全屏按钮不存在且手机 Atlas 缩放控件完整在屏内。
- **未动**：Scenario Tag 右下不切角等装饰造型保留原样（其 CSS 注释仍提"避让全屏按钮"，如需一并还原可另做）；内容、数字、23 模块、263 Meta、三主题配色零改动。
- **实测**：手机 390×844 下 Atlas 缩放控件 `l=248 r=380 ≤ 390`，可点完整；桌面端无残留。

## 版本号说明

本版沿用 A2E7 独立版本号 `0.8.7h`，不因 §C104 / §C105 / §C106 单点修复额外升版；初版 build `bef78cc4`（MD5 `d6e19468…`）→ §C104 `5fc26800`（MD5 `1c2aef43…`）→ §C105 `7502954c`（MD5 `a2a28a98…`）→ §C106 `bea375ee`（MD5 `db1405a1…`），6 处版本显示位与 `package.json` / `build.py` 输出名保持 `0.8.7h` 不变。

## 承接口径（沿用 0.8.7g）

- §C77–§C96：我方 §C76/§C77 定稿 + 豆包全量（三岗归位、F3 优先级、Alt+R 打开 Scanner、雷达网格线与 Finding 字段序等）。
- §C97 / §C99：Atlas Q 表微调，五大模块与连线画法不动，真穿线 0、badge 压卡 0。
- §C98 / §C100 / §C103：手机适配与可点性补漏（Atlas 舞台等比缩放 + 手势控件、Findings 只钉 Entry 列、全屏侧滑 Codex、≥40px 触摸目标）。
- §C101 / §C102：赛博 5 路跳序灯管 45s / 各隔 9s / 1.5s + Module Map 线束同步启辉；商务黑与素笺零命中。
- 段号统一以 §C77–§C103 + §C104 为准；项目 MD 权威仍为 A086，本线维护 CHANGELOG、README 与本交接说明。

## 验证

- `python3 build.py` → MD5 `db1405a1675818fe93c842b3b7fc05ea`（2,750,704 B），build `7502954c`
- `NODE_PATH=$(npm root -g) node test/smoke.js` → **65/65 PASS**（第 73 条按两套体系新口径通过）
- `python3 tools/token_guard.py` → **11/11 PASS**
- 浏览器实测三主题两处 Demo 计算样式各自一致，JS 零报错；`src/SAPfe_v0.8.7h_source.zip` 解压重建 MD5 一致
