# SAPfe v0.8.7c 交接说明（给下一位维护者）

## 0. 先读这一条：开发/编译方式（重要）

**唯一事实源为 `src/` 拆分源码，不直接改单文件 HTML。**

| 项 | 约定 |
|---|---|
| 事实源 | `src/` 下按目录拆分的 CSS / JS（含 `src/_css_map.txt`、`src/_build_order.txt`） |
| 编译 | `python3 build.py` 把 `src/` + `index.template.html` 拼回 `dist/index.html`，并注入内容派生 build hash |
| 自检 | `npm run check` = `build.py` + smoke 40/40 + `token_guard.py`（发布前必过） |
| 禁止 | 直接手改 `dist/index.html` 或导出的单文件 HTML——会与源码脱节，且绕过自检 |

**发布流程**：`npm run check` 全绿 → 把 `dist/index.html`、`dist/launch.html` 同步到部署目录 → 更新 `sapfe-version.txt` 为 `md5sum dist/index.html` → **同步更新 `docs/index.html` 交付文档索引页**（版本徽章、本次更新、文档卡片、源码包链接）→ 用 `publish.js` 发布，分享链接不变。

**安全红线（2026-12-25 起）**：前端源码一律不内置任何 API key / 密钥。`src/constants.js` 的 `DEFAULT_LLMAPI_KEY` 保持空串 `""`，由用户在雷达区自行输入；原预填的 SiliconFlow 测试 key 已全量清除（含部署目录历史备份与旧源码包），如需彻底失效应在 SiliconFlow 控制台吊销/重置。另：自建 logo 可能与 ACP 相似，自用无妨，**对外发布 / 上传 GitHub 前需更换**。

## 0a. 发 GitHub 流程（权威出处：`Handoff.md` §1.1；此处保留简版，随包可读）

| 项 | 约定 |
|---|---|
| 仓库 | `https://github.com/maxhbs/sapfe`（分支 `main`；GitHub Pages 由根 `index.html` 跳 `dist/launch.html`） |
| 令牌 | `/root/.sapfe/token`（PAT，只在命令里读，**不要写进任何文件或提交**） |
| 推送时机 | **平时只更 A086** 给用户看；只有大版本或用户明确说“传 GitHub”才推 |
| 提交说明 | **一律英文**（全产品无中文注释/中文提交） |
| 推哪些 | `src/` 里的改动、`dist/index.html`、`test/smoke.js`（以及当次改到的其它源文件） |
| 不推哪些 | `CHANGELOG_v0.8.7c.md`、`README_交接.md`、`docs/`（仓库本来没有，只在 A086 的 `docs/` 与源码包里）；`dist/SAPfe_v0.8.7c.html`（仓库 `dist/` 只放 `index.html` 与 `launch.html`） |
| 作者 | `git -c user.name="Max" -c user.email="max@users.noreply.github.com" commit ...` |

步骤（先 `npm run check` 全绿、A086 已同步再推）：

```bash
rm -rf /tmp/sapfe-push
T=$(cat /root/.sapfe/token)
git clone -q "https://x-access-token:$T@github.com/maxhbs/sapfe.git" /tmp/sapfe-push
cd /tmp/sapfe-push
# 先 diff 确认只拷本次改动的文件（例：只动了赛博 CSS / smoke / 成品）
diff -rq /workspace/SAPfe_v0.8.7c/src src
cp /workspace/SAPfe_v0.8.7c/src/css/style_2_theme.css src/css/style_2_theme.css
cp /workspace/SAPfe_v0.8.7c/test/smoke.js test/smoke.js
cp /workspace/SAPfe_v0.8.7c/dist/index.html dist/index.html
git status --short
git add <上面列出的文件>
git -c user.name="Max" -c user.email="max@users.noreply.github.com" commit -m "English subject

- English bullet"
git push origin main
rm -rf /tmp/sapfe-push
```

推完核对：`curl -s -H "Authorization: token $T" "https://api.github.com/repos/maxhbs/sapfe/commits?per_page=1"` 看最新 sha / 提交说明；并确认 `dist/index.html` 的 `<meta name="build">` 与线上 `sapfe-version.txt` 对应同一版本。

最近一次推送：`72e7fd4`（`Release v0.8: cyber battle-damage theming and visual refinements`，对外 tag `v0.8`，build `29fac38e`，md5 `68e35afa…`，与线上站点同版本；前一次 `791f4fb`，build `406ea084`，md5 `794f6137…`）。

## 1b. 相对 0.8.7a 做了什么（0.8.7b 全量 → 0.8.7c 承接）

0.8.7b 由另一条开发线在 2026-12-25 17:45 至 12-26 00:40 之间迭代 27 批增量，已按「线上 = 源码包 = 重建产物」核对后整体接回（基线 md5 `8d6a19d47e69885712312fc10e3d308f`，build `6f3f1be5`），版本号改名为 **0.8.7c**，不改变任何功能、视觉与数据。

主要成果（逐项见 `CHANGELOG_v0.8.7b.md` 全 27 节）：
1. **修复回退后六要素标签栏消失**：宽版 Codex / 诊断详情 / Tag Store 整块重建 `detailPanel.innerHTML` 时删掉 `#sectionTabs` / `#mobileSectionTabs` 容器，`_restorePreviousPanel()` 回填失败。现 `_pushPanelState()` 增存 `mobileTabs`，`_restorePreviousPanel()` 在容器缺失时先按原顺序补回再回填（仅改 `src/controller/app-controller.js`）。`test/smoke.js` B1 用例扩展断言。
2. **模块元数据补齐**：`re` 描述 7→23 条；新增 `off` 官方全称表（23 条）供面板标题 tooltip；删除死短名表 `ne`；Module Map / Atlas Graph tooltip 统一官方名、去掉重复计数。
3. **产品体检 A 类修复**：`e.grouping.` 文案事故修正；全站 6 处原生 `alert/confirm` 改为产品内 toast/弹窗（`confirmDialog`）；模块组 emoji 换统一 SVG；标签体系归位统一；RA 场景图标误绑定修复；Codex 条目卡间距统一（标题行 4px / 描述行 8px / chip 4px）。
4. **手机端收敛为「自然适配」**：保留单列、全屏抽屉、横向滚动、防溢出；六要素 6 等分一行，Module Map 5 列网格；撤掉 0.8.7a 的手机独立字号/32px 命中区等人工尺寸。
5. **图标与提示语言整理**：Tag Store 经典斜角标签；Meta Stats 由点阵改回 22% 健康环并左移对齐 RA；Module Map 悬停改黑底白字；Average 场景图 tooltip 关闭；Last scan 三块字号拉齐 + 矩阵 `×` 加 en space；状态 emoji 保留彩色（SVG 试过已回退）。
6. **全站字体统一 Barlow**：全局 `button,input,select,textarea{font-family:inherit}` 兜底；7 处刻意等宽 `--font-mono` 统一回 Barlow（字号不变）；实测 0 处非 Barlow。
7. **搜索定位 + 空态措辞**：搜索点进具体条目并按 `data-id` 精确定位；IP 条目搜索定位修复（49/49）；空态统一 `No embedded %s entries, please load them though` + Import 按钮；Module Map 空卡计数显示 `—`；`modules embedded` 措辞。

0.8.7c 自身变更：仅版本号 `0.8.7b → 0.8.7c`（`<title>` / build-hash 注释 / `APP_VERSION` / `package.json` / `build.py` 输出文件名 `dist/SAPfe_v0.8.7c.html`），承接并发布到 A086 链接。

## 1. 相对 0.8.7 做了什么

1. **事实源回归拆分源码 + 自检**（见 §0），并保留 0.8.7 的全部功能与视觉。
2. **浅色选中态 3 色收编进 token**：`:root.light` 新增 `--sel-lt-bg:#EBF6DA`、`--sel-lt-fg:#4B671E`、`--sel-lt-ring:#7FBB1B`，3 条规则改用 `var()`，消除 7 处裸 hex，`token_guard` 维持 11 条基线"只减不增"。
3. **版本号 0.8.7a → 0.8.7c**：`BUILD_HASH` 保留 0.8.7 内容哈希以维持内置数据版本判定。

详细逐项变更见 `CHANGELOG_v0.8.7.md`（0.8.7 全量）、`CHANGELOG_v0.8.7a.md`（0.8.7a）、`CHANGELOG_v0.8.7b.md`（0.8.7b 27 节）、`CHANGELOG_v0.8.7c.md`（本版）。

## 2. 0.8.7 已定稿的核心口径（勿推翻）

- **配色**：深色 `:root` 与 0.8.6 代码级一致；浅色全部收进 `:root.light`，58 个 token 锁定色相（ΔH≤0.33°，只压明度/降饱和，白底对比≥4.5:1）；`injectDerivedTokens()` 浅色跳过深色派生。改色相必须先说明。
- **Meta 板块**：主页区块名 `Meta Stats`；loader 的 Type 按钮 `Data`→`Meta`（两入口复用同一 loader）。
- **数据口径**：内嵌 263 条唯一条目（六要素 OS/MD/TD/BP/RA/IP，TD=BP 凭证、UD 属 BP）；Codex 双算（IP 两端各计一次，294=263+31）；Module Map 双算对齐 Codex；Meta 大数字、五模块组占比、健康环为单算。
- **场景 tag**：行头/列头（泳道）严格取 `Header.modules`（`laneModules`），不补 `steps[].module`、不含 `affects`；相关模块（展示/归类）= `module ∪ affects` 并集写回 `out.modules`；Hub 的 `nodes` 必须包在 `hub` 内。
- **字重/字号纪律**：用 token（`--fw-normal`=500、`--fw-bold`=500、`--fw-heading`=700），不写字面量 700。Scan Now 用 `--fw-normal`。
- **裸值纪律**：`token_guard.py` 基线 11 条，只减不增；新色值一律收编进 `:root` / `:root.light` 变量，不在规则体内写裸 hex。
- **字体纪律（0.8.7b 起）**：全站仅 Barlow 一种字体；表单控件由全局 `font-family:inherit` 兜底；不再用 `--font-mono` 显式指定等宽。

## 3. 待决策 / park 项（0.8.7c 时点）

1. ~~Attention 合规检查~~：**已落地（12-25）**。`getMetaCompliance()` 三条 + `getTagCompliance()` 三条，固定最多 3 行，超出 `+N more`。
2. **浅色残留低对比（P3）**：宽版 `scn-mod` 3.54 / `scn-notes-body` 3.68 / `tag-tcode` 3.8；Cockpit 9–10px 小字 4.0–4.4；Radar 表头 3.19（属宽版灰）。**用户已同意修，但排在下一轮（晚点修）**。
3. **0 值组 2px 色点**：用户 2026-12-26 明确 **不修**（保留现状）。
4. 标准 Codex 图标对齐、Scan Now 与 Radar Scan 区分方案：仍 park，未改。
5. 宽版灰 `#384555`：**作为例外保留**（用户 2026-12-26 确认不再看）。
6. 数据层待更新（当前仍为 263 条内嵌，5 个模块有数据、18 个模块空）。

## 4. 线上与版本

- 线上 APP（A086 链接不变）：`https://a086eb6442d04f35.app.workbuddy.host/index.html?sharecode=DDVHGPJTD3`
- 版本：`0.8.7c`；`<meta name="build">` 内容派生哈希 `0ced327243a3378969dc636ad702951b`，成品 md5 `0d49f4a865724240a8431bcc0be9a1af`，发布时以 `sapfe-version.txt` 为准。
- 默认主题：每次进入默认商务黑，`_readTheme()` 只读 DOM class、`_applyTheme()` 不写 `localStorage.sapfe-theme`；主题切换仅在本次会话内生效，三态循环 dark→light→cyber。
- 上游基线：另一条开发线 0.8.7b 最终态（`6f3f1be5b` / `8d6a19d4`），经核对线上 = 源码包 = 重建产物一致后接手。

## 附：赛博朋克精致化建议（2026-12-27）
赛博已设为默认进入主题（不记忆上次主题，每次进入默认赛博主页），精修清单见 `docs/赛博精致化建议_20261227.md`（含主页 vs Atlas 的 §C19 缺角实拍分析、P0/P1/P2 建议与分工边界）。当前赛博层为 §C0–§C20（§C0–§C18 源自豆包 B `给WB-赛博(2).zip`，§C19 对齐+去白雾，§C20 放开尺度·丰富霓虹；§C20 末尾显式恢复 Radar Scan 基线无框特例，并加入管线描边+边角电光；§C20 第 12–14 条将战损推广至全视图并统一主页模块/场景与 Atlas 模块，采用方案 C 按崩边尺寸 clip-path 真切角 + drop-shadow 补外光晕，右上角按钮避让；已移除废土锈斑氧化层、细划痕与四角 L 角标/电光点，只留战损真切角 + 左缘竖管线；启动页签名 `by Max & Vizec`、字间距 `normal`），构建哈希 `0ced3272`；赛博基线已统一回豆包2（hover 外光三层/常态内光；只保留去白雾、六要素/IP 语义色、战损切角）；六要素选中只有赛博要素色底 + 深色字（无框线/内环/底绿线/外发光），新增 Alt+S/A/R/T/C/L 快捷键；全站卡片悬停均不加 3px 左竖条（主页模块/场景卡、Atlas 模块卡/页签/子导航、Codex 条目卡；竖线只留给 BP Level 1/2 语义）；Atlas 模块卡 hover 与主页模块卡同套（1px 环 + 内晕 28/-4 72% + 外光 10/26/48），IP 药丸外框按模块色；战损只保留右下切角（左下已全部恢复，右上避让切角保留）；独立赛博 CSS 见 `docs/赛博主题CSS_0.8.7c_244ecc5e.css`，可与豆包互替。
