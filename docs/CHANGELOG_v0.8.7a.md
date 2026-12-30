# SAPfe v0.8.7a 变更记录

> 基线：v0.8.7（`SAPfe_v0.8.7.html`，build `1aa60bc6662b74f249997e575693ab05`）
> 成品：`dist/index.html`（由 `src/` 拆分源码经 `build.py` 编译为单文件，build `75b7551dbfd6655d6e0fbdb3d569056f`）
> 范围：**把 0.8.7 的内容还原回拆分源码事实源 + 恢复构建/自检 + 浅色选中态 3 色收编进 token + 版本升 0.8.7a**；深色 `:root` 一字未动，视觉与 0.8.7 一致。

---

## 一、做了什么

| 项 | 说明 |
|---|---|
| 事实源回归 | 0.8.7 为单文件 HTML 直改；本版按其拼接边界精确还原回 `src/` 拆分源码（CSS 2 文件 + JS 13 文件），恢复 `build.py` 编译与 `npm run check` 自检 |
| 等价校验 | 重建产物与 `SAPfe_v0.8.7.html` 逐行比对：仅 5 处差异＝版本号(2) + build hash(2) + 浅色选中态 token 收编(1)，其余 2.4 万行逐字节一致 |
| 裸值收编 | `:root.light` 新增 `--sel-lt-bg:#EBF6DA`、`--sel-lt-fg:#4B671E`、`--sel-lt-ring:#7FBB1B`；3 条浅色选中态规则改用 `var()`，消除 7 处裸 hex，`token_guard` 维持 11 条基线只减不增 |
| 版本号 | `<title>` / build-hash 注释 / `APP_VERSION` 升 `0.8.7a`；`BUILD_HASH` 保留 0.8.7 值以维持内置数据版本判定 |

## 二、自检结果

- `npm run check`：**smoke 38/38 PASS** + **token_guard 11/11 PASS**（裸值只减不增）。
- 等价性：与 0.8.7 单文件除上述 5 处外逐字节一致。

## 三、给下一位维护者的约定（重要）

**从 0.8.7a 起，唯一事实源为 `src/` 拆分源码，改动走 `python3 build.py` 编译，发布前跑 `npm run check`，不要直接手改单文件 HTML。** 详见 `README_交接.md` §0。这样能守住"一处改、不硬编码"并可做逐文件 diff，也便于年底上传 GitHub 后的长期维护。

## 四、12-25 追加：23 模块图标语义修正

按豆包建议核对后，标准 Codex 面板 `Y` 表 9 个图标替换为 Lucide 同谱系 SVG path（24×24 / `stroke-width:2` / round，与现有 Feather 内联写法完全一致，**零新增依赖、零网络请求**）：

| 模块 | 原图标 | 新图标 | 理由 |
|---|---|---|---|
| PP | 齿轮 | `factory` | 齿轮与 Config 标签撞，生产该是工厂 |
| FI | `$` | `book-open` | `$` 属资金(TR)，总账该是账本 |
| TR | 盾牌 | `landmark` | 盾牌读"安全合规"，不读资金与头寸 |
| QM | 圆圈勾 | `clipboard-check` | 圆圈勾读"OK 状态"，QM 该是检验单 |
| PS | 剪贴板 | `network` | 剪贴板读"待办"，项目该是 WBS 结构 |
| IBP | 日历 | `target` | 日历读"排期"，IBP 是预测与计划目标 |
| AFS | 价签 | `shirt` | 价签与 RET 零售撞，鞋服=衣架 |
| EWM | 3D 箱 | `warehouse` | 与 MM 的 3D 箱重复 |
| ARB | 购物袋 | `handshake` | 购物袋与 SD 购物车撞"买卖" |

自检仍为 smoke 38/38 + token_guard 11/11。

## 五、12-25 追加：Attention Meta 合规检查

为 GitHub 使用者提供数据质量可见性，`AppModel.getMetaCompliance()` 只遍历已入库 `rawData`（263 条，导入时挡掉的不记不查），三条结构性规则：

| 规则 | 口径 | 基线命中 | Attention 行（英文） |
|---|---|---|---|
| cfg path | cfg 对象缺 `path` | 0 | `N missing cfg path` / `Config object without SPRO path` |
| tcode | 非 OS 条目自身+cfg+BP 子树均无 tcode（含 IP） | 10（8 BP + 2 IP） | `N missing tcode` / `Non-OS entries without tcode (incl. IP)` |
| BP level/parent | `level` 与 `parentID` 必须成对 | 0 | `N unpaired BP level` / `BP level / parentID must be paired` |

- 有命中才显示、纯展示不跳转（`Meta` 源标签无手型光标）；name/desc 非空与导入期拦截项不查。
- `src/model/app-model.js` + `src/css/style_0.css`；自检仍 smoke 38/38 + token_guard 11/11。

## 五·补、12-25 追加：Attention Tag 合规检查 + 行数封顶

DS 提交的 24 条 tag 自查清单逐条核实后，导入程序**不改**（`_normalize` 已对缺字段/seq/cells 兜底、不阻断导入；strict 拦截会误伤分批导入，且无逐条报错位）。改为导入后检查，仅纳入归一化后仍可能异常的结构性规则：

| 规则 | 口径 | 基线命中 | Attention 行（英文） |
|---|---|---|---|
| type↔layout | process/create→swimlane、impact→hub、diagnostic→list、comparison→matrix | 0 | `N type/layout mismatch` / `Tag type must match layout` |
| seq/dependsOn | items seq 从 1 连续唯一 + dependsOn 指向有效 seq | 0 | `N broken seq/dependsOn` / `Tag seq not contiguous or dependsOn dangling` |
| matrix cells | 每个 dimension 的 cells 长度 = objects 长度 | 0 | `N matrix cell mismatch` / `Matrix cells length must equal objects` |

- `AppModel.getTagCompliance()` 查 `TagStore.getTags()`，`Tags` 源行、纯展示不跳转；`tags[]` 引用断链由既有 `.tag-chip-off` 置灰处理，不纳入本检查（分批导入时允许暂悬空）。
- Attention 固定最多 3 行，超出用 `+N more` 省略号收尾，`ckp-att-more` 低调样式；**区块高度恒定、不挤占 Tag Tags**（实测注入脏数据前后 Attention 262.78px / Tag Tags 549.22px 不变）。
- `src/model/app-model.js` + `src/view/app-view.js` + `src/css/style_0.css`；自检仍 smoke 38/38 + token_guard 11/11。

## 六、0.8.7 的完整变更

浅色主题 58 token 锁色相、图标重梳理、Data Health→Meta Stats、loader Data→Meta、Hub 补 affects、Scan Now 字重回归、IP 去星号等全部内容见 `CHANGELOG_v0.8.7.md`。

## 七、12-25 追加：浅色低对比修复 + 手机适配（宽版灰未动）

按「先浅色、再手机、宽版灰先不动」执行，深色 `:root` 与宽版灰 token 一字未动。

### 浅色 5 处低对比

| 位置 | 修法 | 效果 |
|---|---|---|
| 全局 `--accent-blue` / Atlas Grid 激活态 | 同色相 H207.5/S50.2 压明度 57.5→38（`--accent-blue` 与 `--accent-blue-light` 同步） | 白字压底 2.6→6.17、浅底蓝字 2.37~2.7→≥4.69；一处改覆盖 `ckp-att-src`、Radar `New ✕`、主题按钮、primary 按钮 |
| 宽版场景导航 `#cogi` tag chip | `:root.light` 加 `--c-tag-chip: var(--c-st-ok)`，悬停反白字 | 1.98→5.47，零新增色值 |
| IP 伙伴 pill（FI/MM/SD 等） | 根因是 `S` 模块色 JS 快照启动时只读一次；新增 `refreshModuleColors()` 由 `injectDerivedTokens()` 在每次主题切换时原地刷新 | 1.06~2.9→全项达标，浅色改走浅色锁色相 `--c-mod-*` |
| 场景箭头 `scn-aff-arrow` | `--flow-line` 浅色复用已有 `--c-num-hl` | 2.79→4.58 |

实测浅色桌面 Cockpit / Atlas / 宽版 Codex / Radar 低对比项全部清零（Radar 表头 `--wide-header` 3.19 属宽版灰，按约定未动）。

### 手机适配（390×844）

| 问题 | 修法 |
|---|---|
| Cockpit Module Map 胶囊 7 个 nowrap，TR/PS/TM 被裁 | `@media (max-width:900px)` 下 `.ckp-mm-caps{flex-wrap:wrap}` |
| Radar 状态/六要素胶囊挤在一行，文字被压到 27px / 20px | 原 `@media(max-width:760px)` 块写在基础规则前被覆盖；移至其后并改为两条各占整行、状态 3+2 换行、要素 3×2 网格、最小命中 36px |
| 📂/🌙/页签/tag chip 触摸目标偏小 | `@media (max-width:600px)` 统一抬到 ≥32×32，不改桌面端与配色 |

实测深/浅色手机四视图 `CLIPPED=0`、`docOverflow=0`；自检仍 **smoke 38/38 + token_guard 11/11**。
