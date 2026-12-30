# SAPfe v0.8.7e 交接说明（给下一位维护者）

> 本文件是 0.8.7c 交接说明的续版：0.8.7c 的内容仍然有效（见 `README_交接_0.8.7c.md`），
> 这里只写 0.8.7c 之后发生的变化（0.8.7d / 0.8.7e / 0.8.7f）与当前线上口径。
> **当前线上为 0.8.7f**（build `72533218`，MD5 `5da71a831cd38767220ad8d3f602d653`）：以 A49E §C65 + 商务黑 Atlas 两项对齐为基线，合并素笺精修与 `ColorDerive.sujian` 派生函数；§C74 枪色 `#55616C` 替代宽版灰并作商务黑条目/表头例外色，§C76 三岗归位：商务黑条目例外灰 `#384555`、矩阵内容面 `#242B34`、表头枪色 `#55616C`，赛博派生绿 `#2d6251`；项目 MD 真源回 A086。

## 0. 开发/编译方式（未变）

**唯一事实源为 `src/` 拆分源码，不直接改单文件 HTML。**

| 项 | 约定 |
|---|---|
| 事实源 | `src/` 下按目录拆分的 CSS / JS（含 `src/_css_map.txt`、`src/_build_order.txt`） |
| 编译 | `python3 build.py` 把 `src/` + `index.template.html` 拼回 `dist/index.html`，并注入内容派生 build hash |
| 本次新增 | `build.py` 自动创建 `dist/`，并写出 `dist/sapfe-version.txt`（内容 = build id，不是文件 MD5；`main.js` 的 versionGuard 拿它与 `<meta name="build">` 逐字比较） |
| 自检 | `npm run check` = `build.py` + smoke 54/54 + `token_guard.py`（发布前必过） |
| 禁止 | 直接手改 `dist/index.html` 或导出的单文件 HTML——会与源码脱节，且绕过自检 |

**发布流程**：`npm run check` 全绿 → 同步 `dist/index.html`、`dist/launch.html`、`dist/sapfe-version.txt` 到站点根 → 同步 `docs/` 文档与 `src/SAPfe_v0.8.7f_source.zip` → 同步更新 `docs/index.html` 交付文档索引页 → 重新发布，分享链接不变。

## 0a. 0.8.7d 的源码缺口（已知事实）

- A49E 站点 `/src/SAPfe_v0.8.7d_source.zip`（2026-12-28 10:53 重传，内容与早先一致）**只有成品 8 个文件，没有 `src/`**：`index.html`、`dist/` 两份、`launch.html`、`sapfe-version.txt`、`logo/SAPFE_armor_bright_A.png`、`CHANGELOG_v0.8.7d.md`。
- `/src_new.tar.gz` 在该站点被 WAF 拦截（403），拿不到。
- 因此 0.8.7d 的 `src/` 是以 0.8.7c 拆分源码为底、并入 7d 全部增量后重建的，并做过字节级核验：
  1. 以 0.8.7c 拆分源码（build `0d56b1e3`）为底；
  2. 并入 7d 增量：`style_2_theme.css`（§C21–§C26，直接取 7d 成品内该 `<style>` 块）、`view-assets.js` 的 `LOGO_IMG`（1040×240）、`index.template.html` 的 `<head>` 启动页引导脚本、`launch.html`（700ms 防穿透版）、6 处版本号；
  3. 用同一 `build.py` 重建 7d，产物与线上 7d「除注入的 build hash 38 字符外零差异」；把 hash 换回 `4507dc9b…` 后 MD5 = `7c4dcff786d59cc34ceefb7a5cf52f23`，与线上 7d 成品完全一致。
- 结论：0.8.7e 的 `src/` 与 0.8.7d 实际一致，可放心作为后续修改的事实源。

## 0b. 相对 0.8.7c 的变化

**0.8.7d（A49E 线，2026-12-27 至 12-28）**
- 顶栏跨主题单 logo 换为工业金属装甲 SAPFE（1040×240 透明 PNG，三主题共用，桌面 16px / 手机 12px）；删除旧蓝底 250×120 logo 字符串。
- 启动页回归暗紫霓虹海报版；`index.html` `<head>` 增加分享链接引导（带 `sharecode` 且无 `boot` 时先走 `launch.html`），`launch.html` 700ms 防穿透 + 点击/触摸/按键即进，10 秒自动进。
- 赛博层增补 §C21–§C26：条目命中框/悬停框统一、切角与战损分档与错落（后续收敛为 Meta Stats 2 颗斜排铆钉、Attention 两级阶梯切角 48/20、Scenario Tag C 角标 + 4 道划痕、Module Map 左下 3 颗横排铆钉、其余无切角）。
- 逐项见 `CHANGELOG_v0.8.7d.md`。

**0.8.7e（本版，2026-12-28）**
- 仅升版本号：6 处 `0.8.7d → 0.8.7e`（`<title>`、`build-hash` 注释、`constants.js` `APP_VERSION`、`hud-decor.js` 头 / `VERSION` / `SESSION`）；`package.json`、`build.py` 输出名同步；`<meta name="build">` 与 `var h` 重算。
- `build.py` 增写 `dist/sapfe-version.txt`（build id）并自动建 `dist/`。
- 内嵌 logo 清理：A 三角孔、P 方孔原为不透明纯白（外部连通域抠图漏掉封闭区），已抠透并做软边；只换 `LOGO_IMG`，三主题共用图与显示尺寸不变。
- 素笺条目悬停统一：§3.28 去掉 3px 竖条，六类条目统一走基线 token（朱砂边 + 轻纸阴影），只动主题层 CSS。
- 赛博 Graph 连线数字：新增 `--c-graph-badge-fg`，赛博覆盖为亮白绿，基线绘图处改读该变量；Last Scan 凸起在素笺 §3.30 / 赛博 §C27 与标准 Codex 条目统一，只动主题层。
- 未动：两个基线 CSS、赛博 CSS（含 §C21–§C26）、全部 JS 逻辑、`launch.html`、263 条 Meta、logo、token 基线。
- 7e 与 7d 全文件逐字符比较：仅 45 字符差异（6 处版本号 + 2 处 build hash 注入位）。

## 1. 当前版本口径

| 项 | 值 |
|---|---|
| 版本 | `0.8.7e` |
| build（`<meta name="build">` / `sapfe-version.txt`） | `ce573aca`（短 `ce573aca`） |
| 成品 MD5 | `59942599956a4a65bbf6fa1361c834a2` |
| 自检 | smoke 40/40 PASS；token_guard 11/11 PASS |
| 默认主题 | **赛博**（`app-controller.js:75` 初始化 `_applyTheme("cyber")`，不读不写 `localStorage.sapfe-theme`，会话内三态循环） |

> 更正：`README_交接_0.8.7c.md` §4 写的「每次进入默认商务黑」是旧内容，以源码与本节为准。

## 2. 待决策 / park 项

沿用 `README_交接_0.8.7c.md` §3；另：
- `Backlog.md` 的活跃任务表是 8–9 月快照（文件自述未回填 0.8.6–0.8.7c），不能当当前待办。
- `Product.md` §3 写「内嵌 389 条」，实际 263 条，属文档未同步。
- `HealthReport.md` 是 v0.8.5 期报告，B1–B4 已被后续版本吸收。
- `docs/赛博精致化建议_20261227.md` 成文早于同日后续改动，其中左竖条、Atlas 内晕等建议已被覆盖，需逐条核对再用。

## 3. 线上与发布

- 本线（Max 负责）自建站点：`https://a2e7c59f807d83c5c.app.workbuddy.host/?sharecode=F2DJL5MPHT`（静态托管，沙箱轮换后域名会变，届时按同样结构重发）。目录结构：根 = 产品（`index.html` / `launch.html` / `sapfe-version.txt`），`/docs/index.html` = 文档中心，`/src/` = 源码包，`/data/SAPfe_meta_263.json` = Meta 数据。
- 站点内容来自 `/workspace/sapfe-site/`；源码事实源是 `/workspace/SAPfe_v0.8.7e/`。
- A49E 站点（`?sharecode=FZDCMZOPZK`）仍由 A49E 维护，最新成品为 7d；A49E 后续会补充代码，合并前需按其 CHANGELOG 逐项核对。
- GitHub `maxhbs/sapfe`：仅大版本或 Max 明确要求时推送；令牌在本沙箱 `/root/.sapfe/token`（chmod 600，不写进任何文件）。最近一次推送 `72e7fd4`（`Release v0.8: cyber battle-damage theming and visual refinements`，对外 tag `v0.8`，build `29fac38e`，md5 `68e35afa…`），与线上站点同版本；前一次 `791f4fb`（build `406ea084`，md5 `794f6137…`）。对外版本号统一用 `v0.8`，源码内部号 `0.8.7e` 保持不变。
