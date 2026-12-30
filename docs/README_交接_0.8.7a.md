# SAPfe v0.8.7a 交接说明（给下一位维护者）

## 0. 先读这一条：开发/编译方式（重要）

**从 0.8.7a 起，唯一事实源改回 `src/` 拆分源码，不再直接改单文件 HTML。**

| 项 | 约定 |
|---|---|
| 事实源 | `src/` 下按目录拆分的 CSS / JS（含 `src/_css_map.txt`、`src/_build_order.txt`） |
| 编译 | `python3 build.py` 把 `src/` + `index.template.html` 拼回 `dist/index.html`，并注入内容派生 build hash |
| 自检 | `npm run check` = `build.py` + smoke 38/38 + `token_guard.py`（发布前必过） |
| 禁止 | 直接手改 `dist/index.html` 或导出的单文件 HTML——会与源码脱节，且绕过自检 |

**为什么改回来**：0.8.7 把事实源切成单文件 HTML 直改，虽然交接简单，但丢掉了构建与自检，导致浅色选中态出现 3 个裸 hex（`#EBF6DA` / `#4B671E` / `#7FBB1B`），且 1.3MB 单文件无法做逐文件 diff、不利于年底上传 GitHub 后的长期维护。0.8.7a 已把 0.8.7 的全部内容按拼接边界精确还原回拆分源码，重建结果与 `SAPfe_v0.8.7.html` 仅差版本号、build hash 与上述 3 色收编（色值一致），其余逐字节等价。

**发布流程**：`npm run check` 全绿 → 把 `dist/index.html`、`dist/launch.html` 同步到部署目录 → 更新 `sapfe-version.txt` 为 `md5sum dist/index.html` → **同步更新 `docs/index.html` 交付文档索引页**（版本徽章、本次更新、文档卡片、源码包链接）→ 用 `publish.js` 发布，分享链接不变。

**安全红线（2026-12-25 起）**：前端源码一律不内置任何 API key / 密钥。`src/constants.js` 的 `DEFAULT_LLMAPI_KEY` 保持空串 `""`，由用户在雷达区自行输入；原预填的 SiliconFlow 测试 key 已全量清除（含部署目录历史备份与旧源码包），如需彻底失效应在 SiliconFlow 控制台吊销/重置。另：自建 logo 可能与 ACP 相似，自用无妨，**对外发布 / 上传 GitHub 前需更换**。

## 1. 相对 0.8.7 做了什么

1. **事实源回归拆分源码 + 自检**（见 §0），并保留 0.8.7 的全部功能与视觉。
2. **浅色选中态 3 色收编进 token**：`:root.light` 新增 `--sel-lt-bg:#EBF6DA`、`--sel-lt-fg:#4B671E`、`--sel-lt-ring:#7FBB1B`，`:root.light .title-mode.active` / `.category-group.active` 等 3 条规则改用 `var()`，消除 7 处裸 hex，`token_guard` 维持 11 条基线"只减不增"。
3. **版本号升 0.8.7a**：`<title>` / build-hash 注释 / `APP_VERSION` 同步；`BUILD_HASH` 保留 0.8.7 内容哈希以维持内置数据版本判定。

详细逐项变更见 `CHANGELOG_v0.8.7.md`（0.8.7 全量）与 `CHANGELOG_v0.8.7a.md`（本版）。

## 2. 0.8.7 已定稿的核心口径（勿推翻）

- **配色**：深色 `:root` 与 0.8.6 代码级一致；浅色全部收进 `:root.light`，58 个 token 锁定色相（ΔH≤0.33°，只压明度/降饱和，白底对比≥4.5:1）；`injectDerivedTokens()` 浅色跳过深色派生。改色相必须先说明。
- **Meta 板块**：主页区块名 `Meta Stats`；loader 的 Type 按钮 `Data`→`Meta`（两入口复用同一 loader）。
- **数据口径**：内嵌 263 条唯一条目（六要素 OS/MD/TD/BP/RA/IP，TD=BP 凭证、UD 属 BP）；Codex 双算（IP 两端各计一次，294=263+31）；Module Map 双算对齐 Codex；Meta 大数字、五模块组占比、健康环为单算。
- **场景 tag**：行头/列头（泳道）严格取 `Header.modules`（`laneModules`），不补 `steps[].module`、不含 `affects`；相关模块（展示/归类）= `module ∪ affects` 并集写回 `out.modules`；Hub 的 `nodes` 必须包在 `hub` 内。
- **字重/字号纪律**：用 token（`--fw-normal`=500、`--fw-bold`=500、`--fw-heading`=700），不写字面量 700。Scan Now 用 `--fw-normal`。
- **裸值纪律**：`token_guard.py` 基线 11 条，只减不增；新色值一律收编进 `:root` / `:root.light` 变量，不在规则体内写裸 hex。

## 3. 待决策 / park 项

1. ~~Attention 合规检查~~：**已落地（12-25）**。两条线，均只查已入库数据、有问题才显示、纯展示不跳转：
   - `AppModel.getMetaCompliance()` 查 `rawData` 三条——cfg 缺 path、非 OS 缺 tcode（含 IP，BP 按子树口径）、BP level/parentID 成对；`Meta` 源行，基线 0 / 10 / 0。name/desc 非空、导入期拦截项均不查。
   - `AppModel.getTagCompliance()` 查 `TagStore.getTags()` 三条——type↔layout 对应、seq 连续唯一 + dependsOn 有效、matrix cells 长度 = objects 长度；`Tags` 源行，基线 0 / 0 / 0。注：`_normalize` 已对缺字段/seq/cells 做兜底，这批规则只在归一化后仍异常时命中，不阻断导入；tags[] 引用断链由既有 `.tag-chip-off` 置灰处理，不在本检查内。
   - Attention 固定最多 3 行（不扩高、不挤占 Tag Tags），超出用 `+N more` 省略号收尾，区块高度恒定。
2. 标准 Codex 图标对齐：面板图标容器 34px→20px，注意作用域别误伤条目详情紫图标（Max 待看电脑再定）。
3. Scan Now 与 Radar Scan 区分方案（A/B/C）、浅色打磨与手机适配、宽版灰 `#384555`：均待用户拍板，本版未改。

## 4. 线上与版本

- 线上 APP（A086，链接不变）：`https://a086eb6442d04f35.app.workbuddy.host/index.html?sharecode=DDVHGPJTD3`
- 版本：`0.8.7a`；`<meta name="build">` 为内容派生哈希，发布时以 `sapfe-version.txt` 为准。
