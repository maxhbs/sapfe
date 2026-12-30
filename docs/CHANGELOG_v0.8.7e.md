# CHANGELOG · v0.8.7e

- 版本：`0.8.7e`（接 A49E 线上 `0.8.7d`，只升版本号；功能 / 视觉 / 数据零变更）
- 构建哈希（`<meta name="build">` / `sapfe-version.txt`）：`8d615b3080abee7c236ae027839e3aa8`（短 `8d615b30`）
- 成品 MD5：`682b7373b97fafd77cccedaa87d78cf7`（`dist/index.html` == `dist/SAPfe_v0.8.7e.html`）
- 基线：A49E 线上 `0.8.7d`（build `4507dc9b07e8ca93fd85ae53777e06eb`，成品 MD5 `2fd3e47f9f9860fc9734023ad5ba03fa`）

## 本版改动（仅版本号）

- 6 处 `0.8.7d → 0.8.7e`：`<title>`、`build-hash` 注释、`src/constants.js` `APP_VERSION`、`src/hud-decor.js` 文件头 / `VERSION` / `SESSION` 状态行。
- `package.json` 版本 `0.8.7c → 0.8.7e`；`build.py` 输出名 `dist/SAPfe_v0.8.7e.html`。
- `<meta name="build">` 与 `var h=` 按新内容重算为 `8d615b3080abee7c236ae027839e3aa8` / `8d615b30`。
- `build.py` 增写 `dist/sapfe-version.txt`（内容 = build id），与 `main.js` 的 `versionGuard` 约定一致（它拿 `sapfe-version.txt` 与 `<meta name="build">` 比，写 MD5 会永远不等）。
- 未动：`style_0.css` / `style_1.css` / `style_2_theme.css`（含 §C21–§C26）、全部 JS 逻辑、`launch.html`、内嵌 Meta 263 条、logo、token 基线。

## 源码基线说明（重要）

`0.8.7d` 的分发包（`/src/SAPfe_v0.8.7d_source.zip`）里只有成品 HTML + logo + CHANGELOG，没有 `src/`；`src_new.tar.gz` 在站点上被 WAF 403。本版 `src/` 是按下述方式重建并核验的：

1. 以 `0.8.7c` 拆分源码（`0ced3272`）为底；
2. 并入 `0.8.7d` 的全部增量：`style_2_theme.css`（§C21–§C26，+16820 字符，直接取 7d 成品内该 `<style>` 块）、`view-assets.js` 的 `LOGO_IMG`（1040×240 新 base64）、`index.template.html` 的 `<head>` 启动页引导脚本、`launch.html`（700ms 防穿透版）、版本号；
3. 用同一 `build.py` 重建，产物与线上 7d 逐字节比较：**除注入的 build hash 38 字符外零差异**；把重建件的 hash 换回 `4507dc9b…` 后 MD5 = `2fd3e47f9f9860fc9734023ad5ba03fa`，与线上 7d 成品完全一致。

## 验证

- `python3 build.py` → MD5 `682b7373b97fafd77cccedaa87d78cf7`，build `8d615b30`
- `node test/smoke.js` → **40/40 PASS**（含 launch 启动页、Alt 快捷键、悬停/六要素用例）
- `python3 tools/token_guard.py` → **11/11 PASS**（裸值只减不增）
- 7e vs 7d 全文件逐字符比较：**仅 45 字符差异**（6 处版本号 + 2 处 build hash 注入位）

## 增量：清理 A / P 镂空区域白色残留（2026-12-28 11:20 GMT+8）

- **问题**：线上 7d 的顶栏 logo 只做了外部白底连通域抠图，字母 **A 的三角孔**与 **P 的方孔**是封闭区域，未与外部白底连通，保留为不透明纯白（实测 A 孔中心 `[255,255,255,255]`、P 孔 `[253,253,253,255]`），深色主题下两处白块明显。
- **落点**：只换内嵌 `LOGO_IMG`（`src/view/view-assets.js`），不动任何 CSS / JS / 尺寸规则 / 三主题显示逻辑。
- **做法**：
  1. 以当前内嵌 1040×240 PNG 为源，不做重采样、不改字标造型；
  2. 从 A 孔 `(x340,y110)`、P 孔 `(x530,y90)` 两个种子做近白（`min(rgb)≥150`）连通域，A 孔 732 px、P 孔 2071 px，含边缘共 2990 px，全部改为透明并填深色（`rgb=30`）避免缩放白边；
  3. 对连通域外 1px 环做白底反混合软边（`alpha=(255-v)/(255-30)`，39→0、175→0.36、251→0），孔壁无白边；
  4. 写盘前核过 S 斜面的 94 px 高光、A 顶部 208 px 高光、P 内部 49 px 小高光等**均为正常高光，未在连通域内，全部保留**。
- **产物**：`clean.png` 267,957 B（替换前 270,283 B，省 2,326 B）；base64 357,276 字符；注释同步改为「1040×240，A 三角孔与 P 方孔已抠透」。
- **验证**：`smoke 40/40 PASS`、`token_guard 11/11 PASS`；Playwright 实测桌面 69.3×16px、`naturalWidth=1040/naturalHeight=240`；商务黑 / 素笺 / 赛博三主题顶栏截图核对，A、P 孔内透出各自主题背景，无白边、无残块。
- **build**：`406ea0843d344dc37bbf89fe11e6a31f`（短 `406ea084`）；**成品 MD5**：`794f6137243fa97d983b3e37c185e068`。

## 增量：素笺条目悬停统一（2026-12-28 11:55 GMT+8）

- **问题**：素笺 §3.28 只给标准 Codex、RA 另写了一套「朱砂边 + 左侧 3px 朱笔竖条 + 纸面提亮」，宽版四类落回基线，同一类条目出现两种悬停效果。
- **口径**：按 Max 确认，左侧竖线在标准 Codex 的 BP 里有特殊含义，条目悬停不占用；统一到基线的另一套（朱砂边 + 轻纸阴影，无竖条）。
- **落点**：仅改 `src/css/style_2_theme.css` §3.28 一条提示，六类条目用同一 `:is()` 选择器，边框与阴影全部取素笺现成 token `var(--accent-blue)` / `var(--scn-entry-shadow)`；不动基线、不动 JS、不动其它主题。
- **验证**：`smoke 40/40 PASS`、`token_guard 11/11 PASS`；Playwright 实测素笺下标准 / 宽版条目悬停边框与阴影一致，无竖条。
- **build**：`687ca8d52433b4154d81b11b28eb6233`（短 `687ca8d5`）；**成品 MD5**：`f34a5dd10b1413d17d7948a6f6cc5e84`。

## 增量：赛博 Graph 连线数字可见 + Last Scan 凸起统一（2026-12-28 12:15 GMT+8）

- **问题 1**：Atlas Graph 悬停模块时连线中点圆圈内的集成点数字，在赛博下看不见（数字与圆圈底同为深色）。圆圈底色写死深蓝黑，数字却取 `--text-on-accent`，赛博该值为深墨绿 `#04120D`（供亮青底按钮配深字用），不能全局改白。
- **改法 1**：新增专用变量 `--c-graph-badge-fg`（基线 `style_1.css` 末尾默认 `var(--text-on-accent)`，赛博 §C0 覆盖为 `var(--text-primary)` = `#CFFAEB`），`src/view/app-view.js` 绘图处改读该变量。零新增裸色值，商务黑 `#fff` / 素笺 `#FBF7EC` 保持原样，赛博数字恢复浅白绿。
- **问题 2**：Last Scan 抬头在素笺、赛博下比标准 Codex 条目更平（商务黑下两者共用同一套凸起，实测完全一致；素笺少顶部亮边，赛博少内描边 + 内发光）。
- **改法 2**：只动主题层 `style_2_theme.css`（素笺 §3.30、赛博 §C27），给 `.rdr-ls` 补上标准 Codex 条目同一套阴影，值全部沿用文件内已有值，零新增色值；不带切角、不动基线、不动 JS、不动商务黑。
- **验证**：`smoke 40/40 PASS`、`token_guard 11/11 PASS`；Playwright 实测三主题 Last Scan 与标准条目阴影完全一致；赛博 Graph 悬停 CO 截图确认圆圈内 2/6/3 数字清晰可见。
- **build**：`c3f6e426decb268b536ab5f9b5dc75be`（短 `c3f6e426`）；**成品 MD5**：`2c5028cbd449c44e04455179fe08e396`。

## 增量：赛博三层氛围 + 丰富霓虹 + 基石提亮（2026-12-28 13:07 GMT+8）

- **口径**：按 Max 确认的三层分工，只动主题层 `src/css/style_2_theme.css` 末尾新增 §C28 一段，全部集中、一个总控值 `--c-amb-level:.78` 管背景亮度；不动基线、JS、DOM、内容、数字、模块卡、场景卡、战损语汇、条目 hover 竖线规则、三处光晕差异、Atlas Graph，商务黑与素笺零命中。
- **背景层（进来第一眼）**：`body::before` 单层叠 12 层——两侧竖向霓虹灯柱、青/洋红/紫招牌光晕、青+洋红斜雨丝、湿反光、地平线光带、透视网格、远景城市剪影+窗灯；信息区面板底色统一降到 58% 不透明让氛围透出，读数仍压得住。
- **信息区（静态）**：面板边缘补青→洋红→紫霓虹外光（不动战损、切角、管线、卡片内容）；区块标题字做灯管发光（青色亮芯 + 洋红重影）。
- **交互层（悬停 / 选中）**：主页模块卡、主页场景卡、Atlas 模块卡一处 `:is()` 同时覆盖，在原有模块色三层外光上补「顶边灯管亮起 + 电流走线 + 一次极短闪断」，沿用 §C19 光晕与 `--mc/--tc`，不新增色值。
- **基石 CFG / ENH 提亮**：主页 Meta Stats 最下面两条从暗琥珀槽改为亮琥珀底 + 深墨字 + 琥珀外光，可读性明显提升。
- **验证**：`smoke 40/40 PASS`、`token_guard 11/11 PASS`；Playwright 实测赛博静态与悬停两态、三主题作用域隔离。
- **build**：`340b12f290376c06870e4d57d6b625c8`（短 `340b12f2`）；**成品 MD5**：`7927e705a44114a31a32f03cb07eeabb`。

## 增量：素笺 · 纸窗案头（背景氛围 / 朱丝栏 / 朱文印 / 远山）（2026-12-28 13:16 GMT+8）

- **口径**：按 Max 确认——素笺保持素雅、淡然的方向，往「更精致、更细化」做，不往赛博的夸张霓虹靠；只动主题层 `src/css/style_2_theme.css` 末尾新增 §3.31 一段，背景强度由一处 `--s-paper-level:.82` 总控。不动基线、JS、DOM、内容、数字、模块卡、场景卡、条目 hover 竖线规则与三处光晕差异，商务黑与赛博零命中。
- **背景层**：`body::before` 单层固定叠四层——右侧竹影与竹节、极淡窗棂斜光、左缘线装装订线 + 四眼针脚；不覆盖 §3.22 三层纸纤维纹，零新增 DOM，不占 html 伪元素。
- **朱丝栏**：面板纸底铺极淡横格界栏（28px 一道，墨褐 4.5%），卡片自有纸面天然压住格线，读数与留白保持干净。
- **朱文方印**：Meta Stats 与 Codex 面板标题各盖一枚 20px 小朱文印，用 `background-image` 定位在标题右端留白，零位移、零尺寸变化、不压标题字（Meta Stats 用 `calc(100% + 8px)` 避开 fit-content 标题）。
- **banner 加码**：`#header::before` 补一层更远的淡墨远山 + 一抹留白雾气，压在现有两层山脊之下，不动 `.hdr-mtn / .hdr-mtn-s / .hdr-sun` 与移动端断点规则。
- **验证**：`smoke 40/40 PASS`、`token_guard 11/11 PASS`；Playwright 实测素笺主页 / Atlas / Radar / 宽版 Codex 与三主题作用域隔离（商务黑 `body::before=none`、赛博仍走 §C28、素笺命中 §3.31）。
- **build**：`c1ac731bf6cc178ede86c30c078961fb`（短 `c1ac731b`）；**成品 MD5**：`f7ef8d2bf6bef04550c709f09b5b2ea5`。

## 增量：赛博玫红加强（霓虹雨夜 / 街头分支权重上移）（2026-12-28 13:35 GMT+8）

- **口径**：按 Max 确认——赛博原配色偏青绿、玫红只作点缀，把玫红/粉色从「点缀」提到与青色并列，强化经典赛博「粉青霓虹雨夜」识别度；机柜战损底子（切角 / 铆钉 / 刻度 / 扫描线）全留，形成「雨夜为主、机柜为底」的混合。只动主题层 `src/css/style_2_theme.css` 末尾新增 §C29 一段，背景强度仍由 §C28 的 `--c-amb-level:.78` 一处总控。
- **四处变化**：① 背景氛围层（灯柱 / 招牌光晕 / 雨丝 / 地平线光带 / 放射网格）玫红加宽加亮，与青色左右对撞；② 面板霓虹外光改为玫红为主、青为辅；③ 区块标题灯管字改粉青双影、洋红重影加实；④ 顶栏五色带玫红段扩宽提亮，青紫橙绿顺序不变。
- **边界**：数字、模块卡、场景卡、内容、战损语汇、条目 hover 竖线规则、三处光晕差异、Atlas Graph 均不碰；作用域锁 `:root.cyber` / `:root.hud`，商务黑与素笺零命中；不动基线 / JS / DOM。
- **验证**：`smoke 40/40 PASS`、`token_guard 11/11 PASS`；Playwright 实测赛博主页 / 宽版两态、三主题作用域隔离（商务黑 `body::before=none`、素笺仍走 §3.31）。
- **build**：`aa3a08d7b4bbefcab8c3fa2460dc40ad`（短 `aa3a08d7`）；**成品 MD5**：`3103136f43a06d607988841c7c20ae4c`。

## 增量：赛博主页战损加码（外露线束 / 长伤道 / 屏裂 / 空螺孔 / 警示胶带）（2026-12-28 14:55 GMT+8）

- **口径**：按 Max 确认——只在主页四个面板分散加，大小错落、位置不重复，不沿用「同一处同一切角」；最看重「外露线束」。只动主题层 `src/css/style_2_theme.css` 末尾新增 §C30 一段，全部复用四个面板已有的 `::before / ::after`，零新增 DOM；不动基线 / JS / 内容 / 数字 / 卡片 / 条目 hover 竖线规则 / 三处光晕差异 / Atlas Graph，商务黑与素笺零命中。
- **Module Map（520×567，下半留白最多）**：左缘竖管线补第二处断口（56%~58%，原 30% 断口保留）；**外露线束**从新断口垂出到左下空白区，两股弯曲线缆 + 金属接头，完全不压任何模块卡；左下横排 3 颗铆钉保留。
- **Scenario Tag（884×609，右下最宽）**：原右上 L 形角标与 4 道短斜痕保留并略提亮加长（仍避让标题图例与全屏按钮）；右下空白区新增一道贯穿式**主伤道**（约 260px，带崩口与伴生细痕，比原 56~94px 明显更长更夸张）+ 一小段黄黑**警示胶带**，与主伤道错开。
- **Attention（349×263）**：右下空白区补一簇分叉**屏裂 / 龟裂**（青白细裂纹 + 缝隙微光），右上两级阶梯切角保留不动。
- **Meta Stats（523×263，空间最挤）**：右上原斜排 2 颗铆钉保留，旁补 1 个**空螺孔**（少一颗螺丝），不做大面积装饰。
- **验证**：`smoke 40/40 PASS`、`token_guard 11/11 PASS`；Playwright 实测主页四面板留白落位与三主题作用域隔离（商务黑 `body::before=none`、素笺仍走 §3.31）。
- **build**：`6599ba55bb12c5b112d6d3f0b3429240`（短 `6599ba55`）；**成品 MD5**：`db4ac27a15417e759e2dab248f2198c5`。

## 增量：赛博主页战损归位与去重（划痕移位 / 撤胶带 / 撤空螺孔）（2026-12-28 15:17 GMT+8）

- **口径**：按 Max 验收反馈——补的元素一律靠边角，不压内容或信息；**同一种元素全页只保留一处**，不做重复贴花。只动主题层 `src/css/style_2_theme.css` 末尾新增 §C31 一段，后置覆盖 §C30；零新增 DOM，不动基线 / JS / 内容 / 数字 / 模块卡 / 场景卡 / 条目 hover 竖线规则 / 三处光晕差异 / Atlas Graph，商务黑与素笺零命中。
- **Module Map**：外露线束保留在左缘断口 → 左下空白区（贴左缘、不进中部、不压模块卡），是唯一的「线束」元素。
- **Scenario Tag**：撤掉右下贯穿主伤道、黄黑警示胶带与右上 4 道细短痕；改为**右上空白区一处更醒目的长划痕**（主划痕加粗提亮，自带伴生细痕与崩口分叉），避开标题 / 图例 / 全屏按钮 / 场景卡；右下预留给 30 个场景铺开，不再放装饰。
- **Attention**：左下分叉屏裂保留（用户认可），右下三个 Fix 按钮不占用，不动。
- **Meta Stats**：空间最挤，撤掉 §C30 ④ 新增的空螺孔，恢复 §C26 原有 2 颗铆钉，不再新增装饰。
- **验证**：`smoke 40/40 PASS`、`token_guard 11/11 PASS`；1440×1000 实拍核对右上划痕落位与四面板留白、三主题作用域隔离。
- **build**：`01f695e72521b57bc83e094c52ea4de0`（短 `01f695e7`）；**成品 MD5**：`6fc55b14cdcdb1a6524e9c6070b06223`。

## 增量：赛博主页战损二次落位（线束下移 / 屏裂搬家 / 划痕收细 / 空螺孔恢复）（2026-12-28 15:21 GMT+8）

- **口径**：按 Max 二次验收——只靠边角、不压内容；同一种元素全页只保留一处。只动主题层 `src/css/style_2_theme.css` 末尾新增 §C32 一段，后置覆盖 §C31；零新增 DOM，不动基线 / JS / 内容 / 数字 / 模块卡 / 场景卡 / 条目 hover 竖线规则 / 三处光晕差异 / Atlas Graph，商务黑与素笺零命中。
- **Module Map**：左缘管线断口下移到 46%~48%，外露线束整体下移到 ARB 行下方空白、与断口对齐；右下空白区补一簇分叉屏裂（从 Attention 搬来，同尺寸 112×86），不加块状元素；左下 3 颗铆钉保留。
- **Attention**：撤掉屏裂，不再放任何装饰，右上两级阶梯切角与三个 Fix 按钮不受影响。
- **Scenario Tag**：右上长划痕收细、收淡、缩小（240×66 → 112×28，线宽与透明度同步下调），贴向右上角 + / 全屏按钮下方，避免 30 个场景铺开后挡内容；L 形角标保留。
- **Meta Stats**：恢复 §C30 ④ 的右上空螺孔（原 2 颗铆钉 + 1 空螺孔）。
- **验证**：`smoke 40/40 PASS`、`token_guard 11/11 PASS`；1440×1000 实拍核对四面板留白落位与三主题作用域隔离。
- **build**：`66f38fc2fb75ffc7c3e260c9ee0e038a`（短 `66f38fc2`）；**成品 MD5**：`d07945ba78ac3b7dd899095b79167232`。

## 增量：线束再下移 + Scenario Tag 块状碎屏（2026-12-28 15:25 GMT+8）

- **口径**：按 Max 三次验收——线束放到左侧最后一个模块（ARB）下方更靠下处，不挡模块；Scenario Tag 去掉单根细划痕，改做「块状碎屏 / 玻璃崩块」并再往下一点。只动主题层 `src/css/style_2_theme.css` 末尾新增 §C33 一段，后置覆盖 §C32；零新增 DOM，不动基线 / JS / 内容 / 数字 / 模块卡 / 场景卡 / 条目 hover 竖线规则 / 三处光晕差异 / Atlas Graph，商务黑与素笺零命中。
- **Module Map**：左缘断口下移到 58%~60%，线束只覆写第二层位置 `0 74%`（整体比上版再下移约 85px，落在 ARB 行下方空白）；右下分叉屏裂、左下 3 颗铆钉保持 §C32 不动。
- **Scenario Tag**：撤掉单根细划痕，右上（按钮下方偏下）补一处块状碎屏——撞击点 + 4 块剥落玻璃碎片 + 5 道放射细裂 + 1 处崩缺，低透明，不压标题 / 图例 / 按钮 / 场景卡。
- **Attention / Meta Stats**：保持 §C32 不动（Attention 无装饰、Meta Stats 空螺孔保留）。
- **验证**：`smoke 40/40 PASS`、`token_guard 11/11 PASS`；1440×1000 实拍核对四面板留白落位与三主题作用域隔离。
- **build**：`5739d34b7219381629d2700eec8c09d5`（短 `5739d34b`）；**成品 MD5**：`cedf298d0ce0127aed9d456cf1c03966`。

## 增量：斜检修戳 + 撤空螺孔（2026-12-28 15:36 GMT+8）

- **口径**：按 Max 四轮验收——空螺孔不要，只留原先铆钉；Scenario Tag 右上角撤掉块状碎屏，改放一枚斜着的检修戳（Backslash 方向）；Module Map 右下角另出效果图待确认，本轮先保持 §C33 不动。只动主题层 `src/css/style_2_theme.css` 末尾新增 §C34 一段，后置覆盖 §C33；零新增 DOM，不动基线 / JS / 内容 / 数字 / 模块卡 / 场景卡 / 条目 hover 竖线规则 / 三处光晕差异 / Atlas Graph，商务黑与素笺零命中。
- **Scenario Tag**：右上 L 形角标保留，按钮下方贴右放一枚 OK 圆印检修戳，顺时针旋转 32° 呈 Backslash 倾斜，不压标题 / 图例 / 场景卡；原块状碎屏已撤。
- **Meta Stats**：撤掉空螺孔，恢复 §C26 原有 2 颗斜排铆钉。
- **验证**：`smoke 40/40 PASS`、`token_guard 11/11 PASS`；1440×1000 实拍核对检修戳倾斜落位与铆钉状态。
- **build**：`ce573acad36916d54bfe391444e45955`（短 `ce573aca`）；**成品 MD5**：`59942599956a4a65bbf6fa1361c834a2`。

## 增量：残破编号贴 + 崩块 B（2026-12-28 15:52 GMT+8）

- **口径**：按 Max 五轮验收——Scenario Tag 右上角说的不是检修戳，而是「残破编号贴」（带编号 / 条码 / 小圆戳），仍沿 Backslash 方向斜放；Module Map 右下沿玻璃屏裂不要，换「崩块 B」（右边整块没了，不是角），不挡模块卡与内容。只动主题层 `src/css/style_2_theme.css` 末尾新增 §C35 一段，后置覆盖 §C34；零新增 DOM，不动基线 / JS / 内容 / 数字 / 模块卡 / 场景卡 / 条目 hover 竖线规则 / 三处光晕差异 / Atlas Graph，商务黑与素笺零命中。
- **Scenario Tag**：撤掉 OK 检修戳，右上按钮下方贴一枚顺时针 32° 斜放的残破编号贴（锯齿撕边 + SEC-07 / CHK 编号 + 条码 + OK 小圆戳）；L 形角标保留。
- **Module Map**：撤掉右下分叉屏裂（「像小竹竿」），右缘下沿改放崩块 B——右缘整块装甲剥落、深色破洞 + 断口厚度 + 露底层电路与 3 枚金属触点 + 双股断线；左缘线束（0 74%）与左下 3 颗铆钉保持 §C33 不动。
- **Attention / Meta Stats**：保持 §C34 不动（Attention 无装饰、Meta Stats 仅 2 颗铆钉）。
- **验证**：`smoke 40/40 PASS`、`token_guard 11/11 PASS`；1440×1000 实拍核对残破编号贴斜放与崩块 B 缺口落位、三主题作用域隔离。
- **build**：`9e818dc65847179ddfa99b569d62b6d4`（短 `9e818dc6`）；**成品 MD5**：`b2837a0777aac28d873aa2db10477df5`。

## 增量：残破编号贴与崩块 B 对调（2026-12-28 15:58 GMT+8）

- **口径**：按 Max 六轮验收——两个元素交换位置：残破编号贴搬到 Module Map 右下角偏上、水平摆放；崩块 B 搬到 Scenario Tag 中上部。只动主题层 `src/css/style_2_theme.css` 末尾新增 §C36 一段，后置覆盖 §C35；零新增 DOM，不动基线 / JS / 内容 / 数字 / 模块卡 / 场景卡 / 条目 hover 竖线规则 / 三处光晕差异 / Atlas Graph，商务黑与素笺零命中。
- **Module Map**：撤掉右缘下沿的崩块 B；右下角偏上（贴右、距底约 92px）放一枚**水平残破编号贴**（SEC-07 / CHK 编号 + 条码 + OK 小圆戳），不压模块卡；左缘线束（0 74%）与左下 3 颗铆钉不动。
- **Scenario Tag**：撤掉右上斜残破编号贴；面板中上部（66% 48px）放**崩块 B**（右缘整块剥落 + 露底板触点 + 双股断线），L 形角标保留。
- **Attention / Meta Stats**：保持 §C34 不动（Attention 无装饰、Meta Stats 仅 2 颗铆钉）。
- **验证**：`smoke 40/40 PASS`、`token_guard 11/11 PASS`；1440×1000 实拍核对两处落位与三主题作用域隔离。
- **build**：`021948a1e146e93ae541a6c5d1f3e1ee`（短 `021948a1`）；**成品 MD5**：`0d1db70aa5b004feff5074a2e010f390`。

## 增量：编号贴下移右下沿 + 崩块 B 贴右缘去边框（2026-12-28 16:05 GMT+8）

- **口径**：按 Max 七轮验收——Module Map 编号贴再往下放到板块边缘（离右下角留一小段距离）；Scenario Tag 崩块 B 往右挪贴住边缘、盖掉该段右边框线，让它代替原本的直边，并略微下移。只动主题层 `src/css/style_2_theme.css` 末尾新增 §C37 + §C38 两段，后置覆盖 §C36；零新增 DOM，不动基线 / JS / 内容 / 数字 / 模块卡 / 场景卡 / 条目 hover 竖线规则 / 三处光晕差异 / Atlas Graph，商务黑与素笺零命中。
- **Module Map**：水平残破编号贴从距底 92px 下移到**距右 12px、距底 28px**（右下沿，离右下角留一小段距离），不压模块卡；左缘线束（0 74%）与左下 3 颗铆钉不动。
- **Scenario Tag**：崩块 B 从中上部移到**贴右缘 100% 108px**（比上版再下移 20px），叠深色遮边条越过面板右框线盖掉该段直边，锯齿缺口成为真实边缘缺口；右上 L 形角标保留。
- **Attention / Meta Stats**：保持 §C34 不动（Attention 无装饰、Meta Stats 仅 2 颗铆钉）。
- **验证**：`smoke 40/40 PASS`、`token_guard 11/11 PASS`；1440×1000 实拍与局部放大核对编号贴右下沿落位、崩块 B 右缘边框覆盖与三主题作用域隔离。
- **build**：`dbf42dd83dee95b948040688633879fc`（短 `dbf42dd8`）；**成品 MD5**：`96ab3bdbbf8d1f15474491510d47b900`。

## 增量：编号贴右下贴边 + 崩块 B 精修（2026-12-28 16:12 GMT+8）

- **口径**：按 Max 八轮验收——Module Map 残破编号贴再往右下靠一点；Scenario Tag 崩块 B 精修得更细致，保留贴右缘去边框。只动主题层 `src/css/style_2_theme.css` 末尾新增 §C39 一段，后置覆盖 §C38；零新增 DOM，不动基线 / JS / 内容 / 数字 / 模块卡 / 场景卡 / 条目 hover 竖线规则 / 三处光晕差异 / Atlas Graph，商务黑与素笺零命中。
- **Module Map**：水平残破编号贴从距右 12px / 距底 28px 调到**距右 4px / 距底 14px**（贴板块右下沿，离右下角留一小段），`SEC-07 / CHK` + 条码 + OK 小圆戳保留；左缘线束与 3 颗铆钉不动。
- **Scenario Tag**：崩块 B 精修为金属装甲剥落——断口亮边收细并分成三段断续、加暗金属断面厚度、底层 PCB 细走线与过孔、焊盘缩小并从 3 枚减到 2 枚、双股断线收细并加绝缘外皮与末端小端子；仍贴右缘 100% 108px，深色遮边条盖掉该段右框线，右上 L 形角标保留。
- **Attention / Meta Stats**：保持 §C34 不动（Attention 无装饰、Meta Stats 仅 2 颗铆钉）。
- **验证**：`smoke 40/40 PASS`、`token_guard 11/11 PASS`；1440×1000 实拍与局部放大核对编号贴右下贴边、崩块 B 精修细节与三主题作用域隔离。
- **build**：`5922109fa663dd41def44a46de91a9e7`（短 `5922109f`）；**成品 MD5**：`0eb8135b135d0e86723881278fa254c9`。

## 增量：撤 OK 戳 + 崩块 B 夸张化（2026-12-28 16:17 GMT+8）

- **口径**：按 Max 九轮验收——残破编号贴不要 OK 圆印，并贴到右边沿附近；Scenario Tag 崩块 B 上一版精修后太淡看不出，改为更夸张、一眼可辨的「右缘整块缺掉」。只动主题层 `src/css/style_2_theme.css` 末尾新增 §C40 一段，后置覆盖 §C39；零新增 DOM，不动基线 / JS / 内容 / 数字 / 模块卡 / 场景卡 / 条目 hover 竖线规则 / 三处光晕差异 / Atlas Graph，商务黑与素笺零命中。
- **Module Map**：残破编号贴撤掉 OK 圆印，只保留 `SEC-07 / CHK` 编号与条码；贴至距右 2px、距底 10px（贴板块右边缘，SVG 右侧留白仅 6px），水平不压模块卡；左缘线束与 3 颗铆钉不动。
- **Scenario Tag**：崩块 B 夸张化——缺口放大到 88×140、纯黑破洞、加粗分段高亮断口与金属断面厚度、3 处崩裂碎屑、更清楚的底层 PCB 走线与 2 枚焊盘、双股断线加粗带端子；贴右缘 100% 104px，深色遮边条盖掉该段右边框线，右上 L 形角标保留。
- **Attention / Meta Stats**：保持 §C34 不动（Attention 无装饰、Meta Stats 仅 2 颗铆钉）。
- **验证**：`smoke 40/40 PASS`、`token_guard 11/11 PASS`；1440×1000 实拍与局部放大核对编号贴无 OK / 贴边与崩块 B 缺口辨识度、三主题作用域隔离。
- **build**：`89575e9429c2663db4266497e61f9dcc`（短 `89575e94`）；**成品 MD5**：`e3ea03edf191ad4c8a3aa0cac7239509`。

## 增量：崩块 B 极简版 + 编号贴上提（2026-12-28 16:22 GMT+8）

- **口径**：按 Max 十轮 / 十一轮验收——崩块 B 撤掉 3 处崩裂碎屑、PCB 走线与过孔、2 枚焊盘方块、断线末端端子，只留「纯黑缺口 + 亮断口 + 双股断线」；Module Map 残破编号贴再往上提一点。只动主题层 `src/css/style_2_theme.css` 末尾新增 §C41 + §C42 两段，后置覆盖 §C40；零新增 DOM，不动基线 / JS / 内容 / 数字 / 模块卡 / 场景卡 / 条目 hover 竖线规则 / 三处光晕差异 / Atlas Graph，商务黑与素笺零命中。
- **Scenario Tag**：崩块 B 极简版——纯黑缺口（88×140）、分段高亮青色断口（含暗金属断面厚度）、双股断线，其余碎屑 / 焊盘 / 端子全撤；仍贴右缘 100% 104px，深色遮边条盖掉该段右边框线，右上 L 形角标保留。
- **Module Map**：水平残破编号贴（无 OK 戳，仅 SEC-07 / CHK 编号与条码）从距底 10px 上提到**距底 42px**，仍贴右缘（距右 2px），不压模块卡；左缘线束与 3 颗铆钉不动。
- **Attention / Meta Stats**：保持 §C34 不动（Attention 无装饰、Meta Stats 仅 2 颗铆钉）。
- **验证**：`smoke 40/40 PASS`、`token_guard 11/11 PASS`；1440×1000 实拍与局部放大核对极简缺口、编号贴上提与三主题作用域隔离。
- **build**：`7899d7e2caf10e9c2cfd7c401e3cd86a`（短 `7899d7e2`）；**成品 MD5**：`aa1e549537dc997c38498324be249a3a`。

## 增量：精致版崩块 B 回归 + 缩小 + 三股线（2026-12-28 16:25 GMT+8）

- **口径**：按 Max 十三轮验收——Scenario Tag 崩块 B 回到 §C40 的精致版（崩裂碎屑 + PCB 走线 / 过孔 + 2 枚焊盘 + 断线端子），整体缩小，电线由两股增至三股并补第三枚端子；仍贴右缘并盖掉该段右边框线。只动主题层 `src/css/style_2_theme.css` 末尾新增 §C43 一段，后置覆盖 §C41；零新增 DOM，不动基线 / JS / 内容 / 数字 / 模块卡 / 场景卡 / 条目 hover 竖线规则 / 三处光晕差异 / Atlas Graph，商务黑与素笺零命中。
- **Scenario Tag**：崩块 B 尺寸 88×140 → 74×118（贴右缘 100% 112px，遮边条同步缩到 8×126）；保留 3 处崩裂碎屑、PCB 细走线与过孔、2 枚焊盘；内部电线由 2 股增至 3 股（第三股青色带深色绝缘外皮）并补末端第 3 枚小端子；右上 L 形角标保留。
- **Module Map**：编号贴保持 §C42 不动（无 OK 戳、距右 2px、距底 42px、SEC-07 / CHK + 条码）；左缘线束与 3 颗铆钉不动。
- **Attention / Meta Stats**：保持 §C34 不动（Attention 无装饰、Meta Stats 仅 2 颗铆钉）。
- **验证**：`smoke 40/40 PASS`、`token_guard 11/11 PASS`；1440×1000 实拍与局部放大核对精致版崩块缩小、三股线与三主题作用域隔离。
- **build**：`29fac38ef36e0b992a98edae9a5c14cd`（短 `29fac38e`）；**成品 MD5**：`68e35afa6cc976e8a477758c5fd1d136`。

## 增量：赛博 Banner 铺满精修（2026-12-28 16:52 GMT+8）

- **口径**：按 Max 验收——赛博 Banner 保留五色带**铺满整条 53px 顶栏**（不做上暗下亮的「一半一半」），只做精修。只动主题层 `src/css/style_2_theme.css` 末尾新增 §C44 一段，后置覆盖 §C29；零新增 DOM，不动基线 / JS / 内容 / 数字 / 模块卡 / 场景卡 / 条目 hover 竖线规则 / 三处光晕差异 / Atlas Graph / 战损装饰，商务黑与素笺零命中。
- **精修点**：斜纹格栅由 45deg .34/2px-5px 收细为 .20/2px-6px（色带更顺滑不显粗条纹）；48% 处叠一层玫红局部光晕，玫红段更集中提亮；底沿刻度尺补每 45px 一根主刻度；中部上方 10px 放两颗极小 HUD 状态灯（青 / 粉）；顶线高光、底沿渐隐与左右遮罩照旧。
- **验证**：`smoke 40/40 PASS`、`token_guard 11/11 PASS`；1440×1000 实拍核对铺满色带与效果图字节一致、三主题作用域隔离。
- **build**：`930288d65c37846e8551d4f1dce572e0`（短 `930288d6`）；**成品 MD5**：`5b72613d7f34a7d26df1e31c5a58827f`。

## 增量：商务黑 Banner 凸起 + 灰度工程刻度尺（2026-12-28 17:00 GMT+8）

- **口径**：按 Max 验收——选用 B 档中间凸起（`#1A222C`，比页面底色 `#12171D` 亮一档）叠加 D 档灰度工程刻度尺（无色彩）。只动主题层 `src/css/style_2_theme.css` 末尾新增 §B1 一段；零新增 DOM，不动基线 / JS / 内容 / 数字 / 模块卡 / 场景卡 / 条目 hover 竖线规则 / 三处光晕差异 / Atlas Graph / 赛博战损装饰，赛博与素笺零命中。
- **做法**：顶边 1px 冷高光、底沿 8px 细齿 + 40px 主刻度（灰度无霓虹）、1px 底边线、内顶高光与下投影；53px 高度与四视图布局不变，凸起语汇与 Radar 的 Last Scan 抬头板一致。
- **验证**：`smoke 40/40 PASS`、`token_guard 11/11 PASS`；1440×200 实拍核对商务黑 B+刻度尺效果与档位对照图一致，赛博五色铺满与素笺远山零命中。
- **build**：`d2ef61a34c5296af2ab03a0644778a2a`（短 `d2ef61a3`）；**成品 MD5**：`b8cf949121daf0fc5721e1babe4e50c8`。

## 增量：商务黑 Banner 归基线层 + 撤刻度尺改本色斜纹（2026-12-28 18:10 GMT+8）

- **口径**：按 Max 纠正——商务黑是基线默认款，不应放在主题皮肤层。撤回 `src/css/style_2_theme.css` 末尾 §B1 整段；改在基线 `src/css/style_0.css` 末尾落地，作用域锁 `:root:not(.cyber):not(.hud):not(.light) .header`，赛博与素笺零命中。
- **做法**：保留 B 档凸起（比页面亮一档 + 顶高光 + 底边线 + 下投影），**撤掉灰度工程刻度尺**，改为 45° 本色斜纹（1px 线 / 7px 周期）；色值全部由商务黑既有 token 派生（`--bg-primary` / `--bg-hover` 混合出凸起底，`--border-color` 出斜纹与底边，`--text-secondary` 出高光），无硬编码 hex、不新增 token。
- **验证**：`smoke 40/40 PASS`、`token_guard 11/11 PASS`；1440×200 实拍核对商务黑本色斜纹、赛博五色铺满与素笺远山均零串色；零新增 DOM，不动 JS / 内容 / 数字 / 模块卡 / 场景卡 / 条目 hover 竖线规则 / 三处光晕差异 / Atlas Graph / 赛博战损装饰。
- **build**：`8d9e6fe931acb8c962ae6e5321900f51`（短 `8d9e6fe9`）；**成品 MD5**：`b151caa276d08f63d6da888e812c482e`。

## 增量：商务黑 Banner 斜纹加密 + 凸起加强（2026-12-28 18:25 GMT+8）

- **口径**：按 Max 反馈——斜纹要更密（至少像赛博一样），凸起要更明显。只改基线 `src/css/style_0.css` 中商务黑 Banner 一段，不动主题层 / JS / 内容 / 数字 / 模块卡 / 场景卡 / 条目 hover 竖线规则 / 三处光晕差异 / Atlas Graph / 赛博战损装饰，赛博与素笺零命中。
- **斜纹**：45° 由 1px 线 / 7px 周期（`--border-color` 60%）改为 **2px 线 / 5px 周期**（45% 浓度），密度不低于赛博（赛博 Banner 为 2px/6px、面板为 2px/5px），更密但收淡不显脏。
- **凸起**：底色 `--bg-hover` 混合比 42% → 62%（更亮一档，仍低于 Last Scan 的 `--bg-hover`）；底边线由 65% 混合改为 `--border-color` 实线；顶高光 16% → 20%；下投影加重。全部色值依旧由既有 token 派生，零硬编码 hex、不新增 token。
- **验证**：`smoke 40/40 PASS`、`token_guard 11/11 PASS`；1440×200 实拍核对斜纹密度与凸起边界，赛博五色铺满与素笺远山零串色。
- **build**：`407ec9a13a8c4651c6de7666c6faf128`（短 `407ec9a1`）；**成品 MD5**：`a285faae592b815bffdbf85edec8b0a2`。

## 增量：商务黑 Banner 立体感加强（2026-12-28 18:35 GMT+8）

- **口径**：按 Max 反馈「还能更立体吗」——斜纹密度与底色不动，只加光影层次让顶栏像一块抬起的板。只改基线 `src/css/style_0.css` 中商务黑 Banner 一段，不动主题层 / JS / 内容 / 数字 / 模块卡 / 场景卡 / 条目 hover 竖线规则 / 三处光晕差异 / Atlas Graph / 赛博战损装饰，赛博与素笺零命中。
- **立体层次**：顶高光 `--text-secondary` 20% → 30%；新增内底暗槽 `inset 0 -2px 0 rgba(0,0,0,.55)`（板厚）；新增 1px 接触硬影 `0 1px 0 rgba(0,0,0,.85)`；两层软投影加重为 `0 6px 12px rgba(0,0,0,.75), 0 16px 30px rgba(0,0,0,.55)`；底边 `--border-color` 实线与 45° 2px/5px 本色斜纹保持不动。全部色值依旧由既有 token 派生，零硬编码 hex、不新增 token。
- **验证**：`smoke 40/40 PASS`、`token_guard 11/11 PASS`；1440×200 实拍与计算样式核对（html class 空、`--accent-blue=#5C97C9`、`--border-color=#2E3945`、顶栏底色与斜纹生效），赛博五色铺满与素笺远山零串色。
- **build**：`2f0232f92ec22ca6cdd94dfed21e18cd`（短 `2f0232f9`）；**成品 MD5**：`1fcded1f327acb14582e5f18fe416371`。

## 增量：商务黑 Banner 落地 A 档双向菱格编织（2026-12-28 18:47 GMT+8）

- **口径**：按 Max 从 5 档编织纹理候选中选 A——双向菱格编织（45° + 135° 交叉），密度加密、立体光影沿用 §上一版不动。只改基线 `src/css/style_0.css` 中商务黑 Banner 一段，不动主题层 / JS / 内容 / 数字 / 模块卡 / 场景卡 / 条目 hover 竖线规则 / 三处光晕差异 / Atlas Graph / 赛博战损装饰，赛博与素笺零命中。
- **纹理**：由单向 45° 2px/5px（45%）改为 **45° + 135° 双向交叉、2px 线 / 4px 周期、28% 浓度**（`--border-color` 派生），形成细密菱格编织；顶高光 30%、内底暗槽、1px 接触硬影、两层软投影、`--border-color` 实线底边与 `--bg-hover` 62% 混合底色全部保持不动。
- **验证**：`smoke 40/40 PASS`、`token_guard 11/11 PASS`；1440×160 实拍核对菱格编织与候选图 A 一致、立体凸起保持，赛博五色铺满与素笺远山零串色；全部色值由既有 token 派生，零硬编码 hex、不新增 token。
- **build**：`5b0174df408dd29aefb63055ac89c6e2`（短 `5b0174df`）；**成品 MD5**：`cee4631f7c9432a6057a0870a3756244`。

## 增量：赛博立体对齐 + A 档菱格，商务黑换 C 档平纹（2026-12-28 18:57 GMT+8）

- **口径**：按 Max 验收——赛博顶栏 3D 立体感与商务黑对齐、条纹改用 A 档双向菱格编织；商务黑条纹从 A 档换成 C 档平纹十字编织。只改基线 `src/css/style_0.css` 中商务黑 Banner 一段与主题层 `src/css/style_2_theme.css` 末尾新增 §C45 一段（后置覆盖 §C44）；零新增 DOM，不动 JS / 内容 / 数字 / 模块卡 / 场景卡 / 条目 hover 竖线规则 / 三处光晕差异 / Atlas Graph / 赛博战损装饰，赛博与素笺零互串。
- **赛博（§C45）**：立体光影补齐为商务黑同款层次——顶高光 + 内底暗槽 + 1px 接触硬影 + 两层软投影，并保留赛博青色底沿发光；条纹由单向 45° 2px/6px 改为 **45° + 135° 双向交叉 2px/4px**（A 档几何，五色亮带上沿用既有黑色 multiply 格栅以保证可辨）；五色带铺满、玫红局部光晕、底沿刻度尺、两颗 HUD 状态灯与左右遮罩照旧。
- **商务黑（基线层）**：纹理由 A 档双向菱格改为 **C 档平纹十字编织**（0° + 90° · 1px/4px · 28%，`--border-color` 派生）；立体光影与底色保持不动，全走既有 token 派生，零硬编码 hex、不新增 token。
- **验证**：`smoke 40/40 PASS`、`token_guard 11/11 PASS`；1440×160 实拍核对商务黑平纹、赛博菱格与立体层次，素笺远山零串色。
- **build**：`2313a230fe069056f9e409d217b3b7e7`（短 `2313a230`）；**成品 MD5**：`6f5ef52a7d53b14e103b457b4186b709`。

## 增量：Banner 下拉 6px 凸起（赛博 + 商务黑同步，2026-12-28 19:05 GMT+8）

- **口径**：按 Max 验收——Banner 顶线贴浏览器沿看不出效果，赛博与商务黑同步下拉 6px，露出页面底色缝 + 顶高光线，凸起更像一块抬起的板；素笺保持原样不参与。
- **做法**：商务黑在基线 \`src/css/style_0.css\` 的 Banner 规则内追加 \`margin-top:6px\` / \`top:6px\`；赛博在主题层 \`src/css/style_2_theme.css\` 末尾新增 §C46 一段，作用域锁 \`:root.cyber / :root.hud\` 覆盖 \`#header\` 定位。只改定位，不动五色带 / 格栅 / 刻度尺 / HUD 灯 / 立体光影 / 纹理 / 底色；零新增 DOM、不动 JS / 内容 / 数字 / 模块卡 / 场景卡 / 条目 hover 竖线规则 / 三处光晕差异 / Atlas Graph / 战损装饰。
- **验证**：\`smoke 40/40 PASS\`、\`token_guard 11/11 PASS\`；1440×160 实拍核对商务黑与赛博顶部均露出 6px 缝、顶高光可见，素笺顶栏仍贴顶零命中。
- **build**：\`e90cd0369c00a0d4d5be7330761723a5\`（短 \`e90cd036\`）；**成品 MD5**：\`9b37fdc3223e2d4b76f160dd73e1aa24\`。

## 增量：Banner 下拉改 4px + 底沿线内缩上提 3px（2026-12-28 19:12 GMT+8）

- **口径**：按 Max 反馈——下拉 6px 后 Banner 底沿那根线跟着进了下面内容区；下拉量改为 4px，底沿线在 header 盒内上提 3px，线留在 Banner 里不压内容。赛博与商务黑同步，素笺保持贴顶不参与。
- **商务黑（基线 \`src/css/style_0.css\`）**：Banner 规则 \`margin-top\` / \`top\` 6px → 4px；\`border-bottom\` 改透明，底边线改由背景渐变画在距底 3px 处（内容区顶部不再贴线）；内底暗槽 \`inset 0 -2px 0\` → \`inset 0 -5px 0\` 随线上提。纹理 / 底色 / 高光 / 投影 / token 派生全部不动。
- **赛博（主题层 \`src/css/style_2_theme.css\` 末尾新增 §C47，覆盖 §C45 / §C46）**：\`margin-top\` / \`top\` 6px → 4px；底沿刻度尺（1px 细齿 + 3px 主刻度）\`background-position\` 由 \`0 100%\` 上提到 \`0 calc(100% - 3px)\`；青色底沿发光线 \`inset 0 -1px 0\` → \`inset 0 -4px 0\`、内底暗槽 \`inset 0 -2px 0\` → \`inset 0 -5px 0\`；\`border-bottom\` 透明由内缩青线收口。五色带 / 格栅 / HUD 灯 / 玫红光晕 / 投影不动。
- **验证**：\`smoke 40/40 PASS\`、\`token_guard 11/11 PASS\`；1440×160 与 390×300 实拍核对商务黑、赛博顶缝 4px + 底线上提 3px 效果，素笺贴顶零命中。
- **build**：\`b05b2cbbb395e541e27e60f50a6eb579\`（短 \`b05b2cbb\`）；**成品 MD5**：\`840b52d92f8f5963ae340f63c6562c49\`。

## 增量：商务黑 Banner 撤掉底线 / 暗槽 / 硬影，只留底色差 + 纹理 + 柔投影（2026-12-28 19:20 GMT+8）

- **查证**：Max 反馈商务黑内容区顶部还能看到一根线。逐行采样与 DOM 核对：内容区本身固有的横线只有 RADAR 扫描行 \`ckp-radar-row\` 的虚线数据分隔线（原本就有的行线）；贴着 Banner 的「那根线」实为上一轮把 Banner 底边线内缩 3px 后残留的底线 + 内底暗槽 5px + 1px 接触硬影，视觉上像掉进了内容区。已确认不是新增内容区线。
- **口径**：Max 只要 Banner 本身有明显区分，不需要下面再带一根线。商务黑撤掉：底线层（背景渐变 1px 线）、\`inset 0 -5px 0\` 内底暗槽、\`0 1px 0\` 接触硬影；保留亮一档的底色、0°+90° C 档平纹编织、顶高光与两层柔投影（\`0 5px 14px\` / \`0 14px 28px\`）；下拉 4px 不变。只改基线 \`src/css/style_0.css\` 中商务黑 Banner 一段，赛博 / 素笺未动。
- **验证**：\`smoke 40/40 PASS\`、\`token_guard 11/11 PASS\`；1440×160 与 390×300 实拍核对商务黑底部无线、与内容区靠底色差 + 投影区分；素笺贴顶零命中。
- **build**：\`3f8f860431eb4df43a72df3f02a6a876\`（短 \`3f8f8604\`）；**成品 MD5**：\`f9d4b8e1df72730f3aa5ab9e7a3f7276\`。

## 增量：底沿线放回 Banner 底部 + 撤内容区虚线行线（商务黑 / 赛博同步，2026-12-28 19:24 GMT+8）

- **口径**：按 Max 纠正——上一轮把 Banner 底线内缩上提 3px 是误判（内容区那根线是 \`.ckp-radar-row\` 自带虚线，已另行撤掉）；把 3px 内缩放回，底线贴回 Banner 底部，线本身就是 Banner 的收口。商务黑与赛博同步，素笺不变。
- **商务黑（基线 \`src/css/style_0.css\`）**：\`border-bottom\` 回到 \`1px solid var(--border-color)\` 实线贴底；板厚暗槽取 **2px**（\`inset 0 -2px 0 rgba(0,0,0,.55)\`）而非 3px——3px 会读成第二条灰带，2px 才像板边；恢复 \`0 1px 0\` 接触硬影与两层柔投影，顶高光 / C 档平纹 / 底色不动，下拉 4px 不变。
- **赛博（主题层 \`src/css/style_2_theme.css\` 末尾新增 §C48，覆盖 §C47）**：底沿刻度尺 \`background-position\` 回到 \`0 100%\` 贴底；青色底沿发光线回 \`inset 0 -1px 0\`、内底暗槽回 2px 板厚；\`border-bottom\` 透明由青线收口；五色带 / 格栅 / HUD 灯 / 玫红光晕 / 投影与下拉 4px 不动。
- **内容区分割线**：\`:root:not(.light) .ckp-radar-row{border-bottom-color:transparent}\` 撤掉 RADAR SCAN 数据行原有的 1px dashed 行线（保留占位不改行高）；仅商务黑 + 赛博生效，素笺不变。
- **验证**：\`smoke 40/40 PASS\`、\`token_guard 11/11 PASS\`；1440×160 与 390×300 实拍核对两主题底线贴底、内容区行虚线消失。
- **build**：\`0d56b1e3cb35e2cfc4a9e6047ea3e37b\`（短 \`0d56b1e3\`）；**成品 MD5**：\`7c4dcff786d59cc34ceefb7a5cf52f23\`。

## 增量：底沿线再上提 1px（线留在 Banner 内，下方露 1px 沿）(2026-12-28 19:34 GMT+8)

- **口径**：按 Max 反馈——仍能看到底部的线，建议再上提 1px。逐像素核对：商务黑 `border-bottom` 实线画在 header 最后一像素（y=56），紧贴内容区；赛博因 `border-bottom` 透明 + `inset` 线画在 padding 盒底（y=55），本就比商务黑高 1px。本次把商务黑上提 1px，与赛博对齐。
- **商务黑（基线 `src/css/style_0.css`）**：`border-bottom` 改 `1px solid transparent`（保留 1px 占位、header 高度 53px 不变）；底沿线改用 `inset 0 -1px 0 var(--border-color)` 画在 padding 盒底（y=55），线下露出 1px Banner 底色沿（y=56）再接入投影；撤掉原来 2px 内底暗槽（避免线与暗槽叠成双线）。纹理 / 底色 / 顶高光 / 投影 / token 派生全部不动，下拉 4px 不变。
- **赛博**：未改（其底沿青线 / 刻度尺本就在 padding 盒底 y=55，与商务黑上提后同高）；素笺未动。
- **验证**：`smoke 40/40 PASS`、`token_guard 11/11 PASS`；1440×200 实拍与逐行采样：商务黑 y=55 线、y=56 沿、y=57 阴影；赛博 y=55 青线不变；素笺零命中。
- **build**：`e2678548d62086851d336efd6b21b3ab`（短 `e2678548`）；**成品 MD5**：`c31e7d66132c603d020bbe01942b1800`。

## 增量：Atlas 默认全开 23 个模块（原默认仅 Core 5，2026-12-28 21:45 GMT+8）

- **口径**：按 Max 要求——Atlas 进入时默认只展开五大模块（core5：FI / CO / MM / PP / SD），改为默认 23 个模块全开；仅改默认激活分类集合，不动数据 / 内容 / 视觉 / 快捷键。
- **改动（`src/controller/app-controller.js`）**：`activeCategories` 默认值由 `new Set(["core5"])` 改为 `new Set(k)`（`k = ["core5","finance","logistics","industry","cloud"]`，并集去重后 23 个模块），共 4 处：构造器初始态、从其它视图进入 Atlas（`_toggleAtlasGraph`）、展开分类组（`toggleAtlasExpand`）、点 Atlas 标签从其它视图进入（`_bindHeaderEvents`）。`toggleCategory("all")` 的「全开↔收起为 core5」切换行为保持原样。
- **验证**：`smoke 40/40 PASS`、`token_guard 11/11 PASS`；无头浏览器点击 Atlas 标签核对 `total=23 visible=23`、五个分类按钮与「全选」均 active、分类组展开；其它视图与主题样式未动。
- **build**：`29938f88cb322200896f0a43816d14ec`（短 `29938f88`）；**成品 MD5**：`0d47c478a9ce5f419c7f82b8709ff765`。

## 增量：素笺精修 · 宣纸派生函数 + 商务黑统一性收口（2026-12-29）

- **口径**：基于 A49E §C64 版（MD5 `97b48c4e…`）继续，只动素笺与共享派生层；赛博 §C49–§C64 与商务黑基线零改动。按《SAPfe_素笺精修自查报告》与另一 PM 的 `CYBER_AUDIT_HANDOFF.md` §5 清单执行，保留纸纹 / 竹影窗棂 / 朱丝栏 / 朱印 / 远山 / 压印 / 账簿数字等主题风格，保留基线圆角（不套赛博直角）。
- **派生函数（`src/constants.js` / `src/main.js`）**：新增 `ColorDerive.sujian(商务黑真源, tier)`，与 `cyber()` 同构、锁 H、降 S、压 L，按目标对比度自适应迭代；三档 `ink ≥6.0`（纸底，使 16% 叠底胶囊仍 ≥4.5）、`seal ≥4.6`（反白 `--on-highlight`）、`wash ≥3.0`（结构带）。`SUJIAN_MAP` 复用 `CYBER_MAP` 53 项映射，仅换档位；素笺分支临时摘 `light` class 采集纯净商务黑真源后统一写入，避免二次派生。
- **真源收敛（`src/css/style_1.css` / `style_2_theme.css`）**：撤掉 `style_1.css:278–298` 与 `style_2_theme.css:45` / L103 中手写的第二套浅色语义色表（消除同名 51 项 / 49 值冲突）；Label 4 项底色统一由派生色 14% 生成；模块/场景卡底与三边、Codex 面板、Atlas 视图、回退/关闭按钮、Radar 表头、Tag Store 分组框、Comparison 矩阵统一改走 `--bg-*` / `--border-color` / `--text-*` / `--shadow-sm` token 派生。
- **可读性修复（前台可见）**：
  - 状态条文字由墨字 `#1B1913!important`（对 7 档状态色仅 2.70–3.87）改回 `--on-highlight` 反白，与商务黑同构；7 档状态色由 `seal` 派生，反白对比 4.70–9.41 全达标；
  - Atlas Grid/Graph 滑块选中字由墨字 `#1B1913!important`（压朱砂底仅 1.99）改回 `--text-on-accent` 反白（8.25）；
  - 六要素胶囊底色 30% → 16%（与基线 `.ckp-elbar` 同档），文字色 64% 混墨 → 直接走 `sujian ink` 派生（对纸底 ≥6.0，16% 叠底 ≥4.55）；9–11px 小字 42%/40% 混墨统一收编；
  - 黄系模块色（MM/ARB/EWM）由 4.17 提到 ≥4.6；两基石主页与标准 Codex 统一走 `--c-lab-cfg` / `--c-lab-cfg-bg` 同色源、同透明度、同字色；文字压印与账簿数字保留；
  - 区块标题字距由 `.15em` 收回商务黑基线 `.8px`；`--scn-entry-shadow` 补顶部白高光并与 `.rdr-ls` 复用同档；`.all-scn-group` 圆角改走 `var(--radius-sm)`；撤掉 `.ckp-cfg-seg` / `.hdr-ink` / `:root.light header` 等重复覆盖与死规则。
- **保留的素笺差异（已告知用户）**：`.ckp-cfg-seg` 字重 `var(--fw-bold)`（商务黑 normal）、`.ckp-sbar` 与 `.ckp-cap-dots` 降饱和 filter、纸面压印与朱砂细线、朱砂选中态 `--sel-lt-*`，均属主题风格与浅底可读性考量。
- **版本号**：统一升 `0.8.7f`（`APP_VERSION` / `hud-decor.js` / `index.template.html` / `build.py` / `package.json` / README）。
- **验证**：`smoke 54/54 PASS`、`token_guard 11/11 PASS`；Chromium 真机核对素笺四视图与 Codex 面板，JS 零报错；主题隔离核对商务黑 `#FA4D56`、赛博 `#f8787f` 均未被素笺派生污染。
- **build**：`c6e737dc`；**成品 MD5**：`306bb4fd2b3537e3c753236bb3bc8f16`。

### 0.8.7f 校正：两基石主页梯形回基线结构（2026-12-29）

- 用户核对口径：商务黑基线两基石梯形底色确实同为柠檬黄（`--c-cornerstone`），不统一的是**字色**（主页 `--on-highlight` 深墨 `#06101F` vs Codex `--c-lab-cfg` 亮黄 `#FFD60A`）以及**底浓度**（主页实底渐变 vs Codex 14% 半透明）；赛博的琥珀半透明属主题风格，保留。
- 素笺上一版把主页 `.ckp-cfg-seg` 也拉成 14% 半透明，是为抹平商务黑自身的历史差异而牺牲主页梯形实底，不属素笺风格所需。按「否则保持与基线一致」收回：主页恢复**实底梯形**，采用素笺宣纸浅金压印渐变（由 `--c-cornerstone` 混 `--bg-card` 派生，零硬编码），字色由 `--c-lab-cfg` 与 `--text-primary` 45/55 混出深墨金（对浅金底对比 7.26–9.60）；标准 Codex `.tag-config` / `.config-enh-label` 仍走基线 14% 半透明 + `--c-lab-cfg`。两处字色同源、结构对齐基线（主页实底 / Codex 半透明），素笺纸册压印风格保留。
- `smoke 54/54 PASS`、`token_guard 11/11 PASS`；build `67983fc0`，成品 MD5 `37c4d0993adfc90fe339e0649c858088`。

## 增量：合并 A49E §C65 + 商务黑 Atlas 两项对齐，项目 MD 真源回 A086（2026-12-29）

- **基线核对**：重新拉取 A49E 最新三件套（首页 MD5 `1526952f…` / build `b1be32bf…`，源码包 `CHANGELOG_v0.8.7d.md` 含 §C65 及商务黑 Atlas 两项对齐，并附 Parked / 待办清单）。A49E 上 `docs/CYBER_AUDIT_HANDOFF.md` 仍为 205 行、MD5 `85972caa…` 未更新，属另一 PM 的赛博体检交接，非项目 MD。
- **合并内容**：以 A49E 最新源码为底，干净合入我方素笺精修（`ColorDerive.sujian` / `SUJIAN_MAP`、素笺 CSS 与两基石校正、两基石主页实底浅金压印）。A49E 侧合入：商务黑 `.ckp-chip` 安静态凸起与悬停三卡同构、`--text-secondary:#A3ADB9` / `--text-muted:#95A0AC` 提亮、商务黑 Atlas 23 个 `.module-card` 补 `--mc` 与安静态 `--ckp-cap-shadow` / 悬停光晕，赛博 §C65 三卡安静态与悬停同构、主页场景无顶彩条、Atlas 顶条 3px、次级字提亮，smoke 55/57/62/63 口径更新并新增 65/66。素笺与赛博零串色，商务黑 `#FA4D56`、素笺 `#9a2228`、赛博 `#f8787f` 三主题隔离核对通过。
- **smoke 断言修正（仅测试，不改产品 CSS）**：A49E 原版在本机 54/56，两项为断言问题——smoke 58 用字面量 `color-mix` 求期望值而产品用 `var()`，Chromium 序列化 `oklab` 与 `color(srgb)` 不同，改为同表达式即时求值；smoke 65 三层 `drop-shadow` 过渡 300ms 采到中间态，等待改为 700ms。现 `smoke 56/56 PASS`、`token_guard 11/11 PASS`。
- **项目 MD 真源**：从 A086 拉齐全部 18 份项目 MD（`Handoff.md`、`Product.md`、`UIDesign.md`、`DataStructure.md`、`CodingConventions.md`、`Testing.md`、`StyleAudit.md`、`Backlog.md`、`HealthReport.md`、`dataPrompt.md`、`dataCheckPrompt.md`、`README_交接_0.8.7a/c.md` 等），以 A086 为准；两份交接文档中 GitHub 最近一次推送记录同步为当前实际 `72e7fd4`（tag `v0.8`）。删除 A49E 侧 `CYBER_AUDIT_HANDOFF.md`，后续项目 MD 由本线负责维护。
- **build**：`48974179`；**成品 MD5**：`48e9d15de0206c87a1be1aa778b93001`。

## 增量：素笺三卡状态统一 + Atlas 朱红 bug 修复 + 三档色阶校正（2026-12-29）

- **三卡状态统一（只改素笺，不动商务黑基线 / 赛博）**：主页模块 `.ckp-cap`、主页场景 `.ckp-chip`、Atlas 模块 `.module-card` 安静态凸起统一到 `--ckp-cap-shadow`（`0 3px 10px` 暖影）；悬停态统一上浮 2px + 本模块/类型色三边描边 + 同色 `0 0 10px 45%` 光晕；主页两卡另压深到 `--sel-lt-bg` 纸红浅底、字色随之转深朱砂/次墨，保持纸面语汇而不套基线纯黑。Atlas 保留 `scale(1.06)` 悬停与 `scale(1.3)` 选中放大、连线交互。
- **Atlas 朱红 bug 修复**：`style_0.css` 历史遗留 `:root.light .module-card:hover` 用 `--accent-blue`（素笺朱砂 `#8A2620`）染三边，权重 (0,4,0) 压过 `.module-card.selected.module-xxx`，导致悬停与选中都补一圈朱红盖住模块本色。素笺主题层给 23 个 `.module-card.module-xxx` 补 `--mc:var(--c-mod-xxx)`，并高权重覆盖 hover / selected / related(50%) / conn-hover(70%) 三边为本模块色，朱红彻底消失。
- **三档色阶校正（IBM + TW 双色系口径）**：`ColorDerive.sujian` 三档强度严格递减——一档 `seal`（状态/模块/场景）`sMul .68→.78`（饱和 65–78%）、二档 `ink`（六要素/Label）`.62→.64`（53–63%）、三档 `wash`（模块组/结构）`.45→.36` 且 `lTarget .44→.47`（17–36%，实色条退后，不再比六要素胶囊更跳）。撤掉 `.ckp-sbar` 的 `filter:saturate(.70) brightness(.97)`，一档状态色完整饱和；健康环五段由手写纸色改为一档状态色派生（红/黄/绿/蓝/紫），零硬编码。
- **验证**：`smoke 56/56 PASS`、`token_guard 11/11 PASS`；Chromium 真机核对三卡安静态/悬停/选中、朱红消失、三主题隔离与 JS 零报错。build `3d6a8968`，成品 MD5 `5b948541a8f02a2c7796fc165ccf97c2`。

## 增量：赛博主页卡片提亮 + 素笺 Comparison / Radar 表头与差异格分层（2026-12-29）

- **赛博主页提亮（只改赛博卡片层）**：`--cyber-card-bg` `#1B302A → #223B33`；`--ckp-cap-shadow` 由两层黑影（`0 2px 6px rgba(0,0,0,.50), 0 4px 12px rgba(0,0,0,.35)` + 18% 青顶高光）收为一层 `0 4px 12px rgba(0,0,0,.45)` + 30% 青顶高光；`--scn-entry-bg` 同步 `#223B33`，保持 smoke 63「三卡与条目同档抬高」口径。主页模块/场景卡与 Codex 条目凸起更明确，赛博全局底色、Banner、霓虹与战损装饰未动。
- **素笺表格三色分层（商务黑 / 赛博零改动）**：Comparison 差异格撤掉 `inset 2px 0 0` 朱砂竖条，`--mx-diff-bg` 改为 `color-mix(in srgb,var(--accent-blue) 32%,var(--bg-card))`（纸底淡朱 `#D5B2A5`），纯靠颜色区分差异；Comparison 表头（`.scn-matrix thead th` / `.scn-mrow-h` / `.scn-mx-corner`）与 Radar 表头（`.rdr-tbl thead th`）同套改为淡墨纸褐 `color-mix(in srgb,var(--bg-secondary) 60%,var(--text-muted))` + 深墨 `--text-primary` 字 + 32% 朱砂压线，与纸白单元格拉开对比，对标商务黑磨砂灰表头分层；本轮未做表头凸起。
- **验证**：`smoke 56/56 PASS`、`token_guard 11/11 PASS`；Chromium 真机核对赛博主页与素笺 Comparison / Radar 表头、差异格，三主题隔离与 JS 零报错。
- **build**：`58a26fac3bdaacaca49dc5285d3e53e2`；**成品 MD5**：`5defe8af15fd1916ecbc558efee7053d`。

## 增量：素笺三卡悬停光晕加强 + 上线 A2E7（2026-12-29）

- **素笺悬停光晕（只改素笺，边框粗细与颜色零改动）**：`.ckp-cap:hover`、`.ckp-chip:hover`、`.module-card:hover:not(.selected)` 由单层 `0 0 10px <语义色 45%>` 加强为双层 `0 0 10px <语义色 55%>, 0 0 22px <语义色 28%>` + `--shadow-md`，层次与赛博外光感对齐但保持纸面语汇、不套三层霓虹。三卡悬停三边仍为 1px、顶条 2/1/3px 全不动；Atlas 模块本色（23 个 `--mc`）不变，无朱红串色。
- **说明**：商务黑与赛博本轮零改动；赛博三类卡悬停原已通过 `filter:drop-shadow` 实现 10/26/48px 三层外光晕（切角 `clip-path` 会裁掉 box-shadow 外光晕，故外光走 drop-shadow）。
- **验证**：`smoke 56/56 PASS`、`token_guard 11/11 PASS`；Chromium 真机核对素笺三卡双层光晕生效、边框宽度维持 2/1/1/1、1/1/1/1、3/1/1/1，三主题隔离与 JS 零报错。
- **build**：`05d320f7a5f4906965642a930293ff4a`；**成品 MD5**：`2f67d47049667e48f6ec49d8411f8c80`。

## 增量：Notes 可读性 + 赛博表头分层 + 赛博主页 Tag 悬停字色修复（2026-12-29）

- **素笺 Notes**：`.scn-notes` 底由 `--bg-secondary` `#E4DAC1` 提为 `--bg-card` `#F9F4E4` 并补顶高光 + `0 -2px 8px rgba(58,46,28,.06)` 浮起；`Notes:` 头字由 `--c-scan-note` `#8B7E3B`（压旧底 2.93:1）改 `--sel-lt-fg` 深朱 `#7C1F19`（压新底 7.21:1），正文改 `--text-primary` `#1B1913`。
- **赛博表头与 Notes（Comparison + Radar Table 同步）**：旧表头/行头底 `#07120F` 比单元格更暗且与页面底混在一起，Radar 表头与单元格还共用同一条青底线；改为由 `--cyber-card-bg` 混 12% 青的青灰磨砂底 `#275144` + 青顶高光/压线，对标商务黑磨砂灰表头分层，青字 `#7FF7CE` 保持；差异格 `--mx-diff-bg` alpha `.30→.36`；赛博 Notes 同步提为青灰磨砂底 + 青顶高光，字色 `#D8C68F`。商务黑零改动。
- **赛博主页 Tag 悬停字色修复**：基线 `.ckp-chip:hover .ckp-chip-txt b` 取 `--text-on-accent`，赛博该值为近黑 `#04120D`，压在悬停底 `--sel-bg-dark` `#030807` 上字不可见；赛博主题层覆写为 `--sel-lt-fg` `#8CFFD9` 与副标 `#EAF6FF`，商务黑（`#fff` 压 `#000`）与素笺（已覆写深墨）不受影响。
- **验证**：`smoke 56/56 PASS`、`token_guard 11/11 PASS`；Chromium 真机核对三主题 Notes、Comparison / Radar 表头与赛博 Tag 悬停字色，JS 零报错。
- **build**：`22fb9dc419e9e69efd32982cd44cf01f`；**成品 MD5**：`a083b1f0ea13000f90366a63352cf6d5`。

## 增量：素笺朱文方印收敛 + 上线 A2E7（2026-12-29）

- **Codex / 宽版面板标题印章撤除**：删除 `:root.light .panel-title` 的 20px 朱文方印背景图。该印原设计「只占标题右端留白」，但宽版/标准面板 `.panel-title` 撑到右侧按钮区，印落到返回箭头与 `×` 旁，看起来像多余的天平标志；三主题中只素笺有，现撤除。
- **主页 Meta Stats 印章移位**：旧 `background-position:calc(100% + 8px) center` 压在 `Meta Stats` 最后一个 S 上（印章左端 82px、文字宽 94px）。改挂到父容器 `.ckp-datahealth .ckp-zone-head` 右端留白 `right 14px center`，标题行宽 497px（移动端 340px）而文字仅 94px，零压字；SVG 内 `rotate(-8 20 20)` 微斜，保留随手盖印的纸面语汇。
- **验证**：`smoke 56/56 PASS`、`token_guard 11/11 PASS`；Chromium 真机核对面板标题印章消失、Meta Stats 的 S 完整、印记落在右端留白，桌面与移动端均无压字。
- **build**：`573d5b2b415ee955eb5d7ed5b756dc17`；**成品 MD5**：`3724f45936b83e2d2425d735803dddd4`。

## 增量：素笺朱文方印回正 + 上线 A2E7（2026-12-29）

- **印章回正**：按 Max 口径撤掉 SVG 内 `rotate(-8 20 20)`，主页 Meta Stats 标题行右端那枚朱文方印恢复方正规整；位置仍为 `right 14px center`，不压字。
- **验证**：`smoke 56/56 PASS`、`token_guard 11/11 PASS`；Chromium 真机截图核对印章方正、S 完整。
- **build**：`b72245342b53efe4e1713134cf37a644`；**成品 MD5**：`7fc2fe1477c3b6703ab983478c5b8348`。

## 增量：赛博 A 方案近黑立体 + 素笺方印移至 Module Map（2026-12-29）

- **赛博 A 方案（回 GitHub 近黑底，但保留并强化立体）**：按 Max 口径，主页「大片的绿」源于 `--cyber-card-bg` 被抬到 `#1B302A→#223B33`（比页面底明度高 15 个百分点），又与区块青内辉光同色系叠加导致边界发糊。现改为：
  - `--cyber-card-bg` `#223B33 → #0C1A16`（L 7.5%，页面 L 2.9%），`--scn-entry-bg` `#223B33 → #0E1D19`；
  - `--ckp-cap-shadow` / `--scn-entry-shadow` 改为「一层黑影 + 30% 青顶高光 + 1px 青细轮廓 + 底部青内晕」，近黑底上凸起清楚、不被青光吞边；
  - 表头与 Notes 改走独立 `--cyber-hdr-bg:#275144`，与卡底解耦，保留此前青灰磨砂分层；差异格 alpha `.36 → .28`（压近黑单元格后与商务黑差异对比约 1.73:1 同档）。
  - 作用域锁 `:root.cyber / :root.hud`，商务黑零改动；内容与数字零改动。
- **素笺朱文方印改落点**：由 Meta Stats 标题行移到 Module Map 标题行右端留白，方正规整、不压字；Codex / 宽版面板仍不盖印。
- **自检口径同步**：smoke 63 改为 A 方案「近黑 + 青轮廓/顶高光/底部青内晕凸起」断言，并修正 `getComputedStyle` live 对象在切回商务黑后读取导致的假值。
- **验证**：`smoke 56/56 PASS`、`token_guard 11/11 PASS`；Chromium 真机核对赛博主页立体、Comparison / Radar 表头分层与差异格、素笺方印不压字、JS 零报错。
- **build**：`f2da4b70e62057b0611764ac963b72ba`；**成品 MD5**：`d2efa0a10a35a9b4287a0364747af18a`。

## 增量：撤赛博通体绿框 + 悬停主字三卡统一（2026-12-29）

- **撤通体绿框**：按 Max 口径，卡片凸起不该靠通体青细轮廓（进 Atlas 显得一片绿框）。撤 `--ckp-cap-shadow` / `--scn-entry-shadow` 中的 `inset 0 0 0 1px rgba(78,245,192,.14/.10)`；安静态三边恢复商务黑中性 `#2E3945`、顶彩条为本模块本色，悬停三边为本模块/场景类型本色；立体继续由「一层黑影 + 30% 青顶高光 + 底部青内晕」承担。
- **悬停主字统一**：
  - 赛博场景卡 `.ckp-chip:hover .ckp-chip-txt b` 由 `--sel-lt-fg` 青绿改回 `#FFFFFF`，与主页模块卡、Atlas 模块卡悬停白字同档（此前青绿是上一轮修「黑底黑字」时引入，与基线不一致）；副字保持 `#EAF6FF`。
  - 素笺主页模块卡 `.ckp-cap:hover .ckp-cap-ab` 由深朱 `--sel-lt-fg` 改 `--text-primary`，与场景卡、Atlas 悬停深墨同档；副字仍为 `--text-muted`。
- **自检口径同步**：smoke 63 增加「无通体绿框 + 主页模块/场景悬停主字同为 `#FFFFFF`」断言。
- **验证**：`smoke 56/56 PASS`、`token_guard 11/11 PASS`；Chromium 真机核对三主题三类卡安静态/悬停边框与悬停字色、JS 零报错。
- **build**：`febef02bdd4157858436e080221d110e`；**成品 MD5**：`7b3c66aac181f1f74d6e8259b76f9f00`。

## 增量：§C66 三主题 Notes/表头共用 token + 赛博条目拆档 + 主页去绿 + Atlas 同构（2026-12-29）

- **赛博条目与模块/场景拆回两档**：`--scn-entry-bg` `#0E1D19 → #172D27`（L 0.010→0.022），标准/宽版 Codex 与 Comparison 矩阵单元格随之一档提亮，消除 compare table 压黑；模块/场景/Atlas 仍为 `--cyber-card-bg #0C1A16`（L 0.009），阴影仍分 `--ckp-cap-shadow` / `--scn-entry-shadow` 两档，不回 `#1B302A` 大片绿。
- **主页模块字色去绿**：撤 §C4 `.ckp-cap-ab` 显式青绿 `#B9E8D8!important`，改走 `--text-primary`（`#CFFAEB`），与主页场景卡 `.ckp-chip-txt b` 同档；副字仍为 `--text-muted`，与场景卡 `small` 同档。
- **Atlas 模块同构**：赛博 `.module-card` 安静态顶条 `3px → 2px` 且取 `--mc`，与主页模块卡 `.ckp-cap` 完全一致；Atlas 特殊性只保留「尺寸大」与「选中态 scale(1.3) + 本模块色三边」，安静态底色、阴影、三边中性、悬停光晕与主页模块/场景同档。
- **三主题 Notes 与表头共用 token**：新增 `--hdr-note-bg / --hdr-note-fg / --hdr-note-line / --hdr-note-shadow` 四枚 token，Notes 与 Comparison（`.scn-matrix` 表头/行头/角格）、Radar（`.rdr-tbl thead th`）共用，各自取主题内更清楚的一侧：
  - 商务黑（基线）：取表头 `--wide-header` 磨砂灰 `#8d8d8d` + 黑字 + `--mx-hdr-shadow`，Notes 由暗底 `#151A20` 改为同款；
  - 素笺：取表头淡墨纸褐 `color-mix(--bg-secondary 60%, --text-muted)` + 深墨字 `#1B1913` + 纸褐压线，Notes 由纸白底 + 深朱头字改为同款；
  - 赛博：取 Notes `--cyber-hdr-bg #275144` + 暖金字 `#D8C68F` + 顶青高光/外影，撤 §C7 Radar 表头写死的 `#07100E / #7FF7CE` 与 §C20 表头青压线，`--wide-header` 同步指向 `--cyber-hdr-bg`，表头绿字转暖金进一步降绿。
- **验证**：`smoke 57/57 PASS`（63/65 断言同步拆档与 2px 顶条，新增 67 校验三主题 Notes/表头共用 token + 主页去绿 + 条目拆档）、`token_guard 11/11 PASS`；Chromium 真机截图核对三主题 Notes 与表头完全同风格、赛博 Comparison 单元格不再压黑，JS 零报错。
- **build**：`291a543320f606042e34093afa4f1adb`；**成品 MD5**：`22065291720598b1725d21f22c1fa1a0`。

## 增量：§C67 赛博安静态回 7d 凸起口径、撤青内晕（2026-12-29）

- **对照 7d（`SAPfe_v0.8.7d.html`）**：7d 赛博凸起为 `0 4px 12px rgba(0,0,0,.45), inset 0 1px 0 rgba(78,245,192,.10)`（卡）与 `0 2px 6px rgba(0,0,0,.45), inset 0 1px 0 rgba(78,245,192,.10)`（条目），即「一层黑影 + 10% 青顶高光」，无底部青内晕。
- **本轮改动**：`--ckp-cap-shadow` / `--scn-entry-shadow` 回 7d 上述两值，撤 `inset 0 -16px 20px -20px rgba(78,245,192,.55)` 与 `inset 0 -12px 16px -16px rgba(78,245,192,.42)` 底部青内晕，并把 §C4 / §14.6 遗留的内晕字面一并改为 `var(--ckp-cap-shadow)`。主页模块 `.ckp-cap`、主页场景 `.ckp-chip`、Atlas 模块 `.module-card` 与标准/宽版条目安静态全部无光晕、凸起同档；悬停态三层 `drop-shadow` 霓虹光晕保留不变。底色仍为 A 方案近黑两档（模块/场景 `#0C1A16`、条目 `#172D27`）。
- **验证**：`smoke 57/57 PASS`（63 改为 7d 凸起断言，禁止 `-16px/-12px` 内晕与 30%/55%/42% 青发光，同时断言条目阴影 token 与 7d 逐字一致）、`token_guard 11/11 PASS`；Chromium 真机 7d 与本版并排截图核对安静态凸起一致、无青内晕，JS 零报错。
- **build**：`a8544acb5ccb436b252e2e0ad356321b`；**成品 MD5**：`b4d0f2168b37c94d71cd704d732891e5`。

## 增量：§C68 赛博凸起回商务黑口径（白顶高光，不靠绿）+ 条目悬停不压黑（2026-12-29）

- **根因**：商务黑与 7d 的安静态凸起 = 卡片底比面板亮一档 + `inset 0 1px 0 rgba(255,255,255,.08)` 白色顶高光 + 黑影，顶高光不是绿色；§C66/§C67 把赛博模块/场景底压到 `#0C1A16`（与面板底 `#09110F` 几乎同亮）且顶高光换成 10% 青绿，导致主页模块/场景安静态看不到凸起。
- **本轮改动**：
  - `--ckp-cap-shadow` / `--scn-entry-shadow` 逐字对齐商务黑：`inset 0 1px 0 rgba(255,255,255,.08), 0 4px 12px rgba(0,0,0,.5)` 与 `0 2px 6px rgba(0,0,0,.45), inset 0 1px 0 rgba(255,255,255,.08)`，无青内晕/外光晕/通体绿框；
  - `--cyber-card-bg` `#0C1A16 → #152824`（比面板底亮一档），条目 `--scn-entry-bg` 维持 `#172D27` 再亮一档；§C4 `.ckp-cap` 撤写死 `#091311`，三类卡与条目安静态共用同一套凸起手法；
  - 条目（标准 `.item-card` / 宽版 `.scn-*`）悬停/选中撤 `--sel-bg-dark` 压黑，保持自身 `--scn-entry-bg` 底 + 类型色描边/外光，不再与模块/场景悬停压黑撞车。
- **验证**：`smoke 58/58 PASS`（63 改白顶高光断言，67 同步两档底值，新增 68 校验条目悬停不压黑）、`token_guard 11/11 PASS`；Chromium 真机截图核对赛博主页模块安静态凸起与商务黑同构、条目悬停不压黑，JS 零报错。
- **build**：`765483ac4660c8d7cc91756507968a0c`；**成品 MD5**：`50fd143fd469ff8c84f1e74df9563c65`。

## 增量：§C68b 赛博面板底抬到商务黑亮度层级，白顶高光+黑影显形（2026-12-29）

- **根因**：§C68 已把阴影对齐商务黑（白 8% 顶高光 + 黑影），但赛博 `.main-canvas` / `.ckp-zone` 底为 `rgba(5,9,10,.58)`（与 body `#05090A` 几乎同亮），黑影压在近黑底上不可见，主页模块/场景与 Atlas 模块看起来仍「凸不起来」——不是必须靠绿色，而是投影没有可显示的反差。
- **本轮改动**：`:is(.main-canvas, .ckp-zone:not(.ckp-radarscan))` 的 `background-color` 由 `rgba(5,9,10,.58)` 抬到 `rgba(21,26,32,.97)`（商务黑 `--bg-secondary #151A20` 同档），赛博点阵、青角标、模块顶彩条与条目底/悬停全部不动；主页模块、场景、Atlas 模块现在靠白顶高光 + 黑影清晰凸起，无绿光晕/绿框。
- **验证**：`smoke 59/59 PASS`（新增 69 校验面板底与白顶高光+黑影、禁止绿阴影）、`token_guard 11/11 PASS`；Chromium 真机截图核对主页 Module Map、Scenario Tag 与 Atlas Grid 凸起均与商务黑同构，JS 零报错。
- **build**：`49922c0acc71d882ff45d87ae584a213`；**成品 MD5**：`c28e8c7c877e14e6940f791d4839bce1`。

## 增量：§C70 赛博卡底去绿，改中性蓝灰黑凸起（2026-12-29）

- **根因**：§C68 为让卡片从近黑面板浮起，把 `--cyber-card-bg` 抬到 `#152824`（色相 167° / 饱和 48%）、条目 `--scn-entry-bg` `#172D27`（164° / 49%），亮度差虽够，但卡片实际是深墨绿色块，用户肉眼看到的「绿底」即来自这两个 token；阴影本身已是白顶高光 + 黑影，无需绿衬。
- **本轮改动**：`--cyber-card-bg` `#152824 → #242B34`（214° / 31%，与商务黑卡片同值，比面板底 `#151A20` 亮一档），`--scn-entry-bg` `#172D27 → #2B333D`（213° / 30%，再亮一档）；阴影、底差、面板底、顶彩条、青角标、点阵与悬停全部不动，绿只作点缀不铺卡底。商务黑与素笺零改动，内容/数字零改动。
- **验证**：`smoke 60/60 PASS`（67 同步两档底值，新增 70 校验卡底/条目底中性蓝灰黑且与商务黑同档、禁止绿相）、`token_guard 11/11 PASS`；Chromium 真机截图核对赛博 Module Map / Scenario Tag / Atlas Grid 均为黑卡浮起、与商务黑同构，JS 零报错。
- **build**：`9d1047e37f7a727948b4414909752c3f`；**成品 MD5**：`461d9c8def1f0ca11b840b0a223e3971`。

## 增量：§C70b 条目回 §C68 已确认绿底，主页三类卡保持中性黑凸起（2026-12-29）

- **口径确认**：黑底可以做凸起——§C70 主页模块/场景/Atlas 卡底 `#242B34`（中性蓝灰黑，与商务黑卡片同值）比面板底 `#151A20` 亮一档，配合白 8% 顶高光 + 黑影，安静态凸起成立，不依赖绿。
- **本轮改动**：`--scn-entry-bg` `#2B333D → #172D27`，回退到 §C68 已由用户确认「条目可以了」的那版深墨绿；条目悬停不压黑、凸起阴影口径、主页三类卡中性黑与面板底全部不动。即「模块/场景/Atlas 黑卡 + 条目绿卡」两档拆档。
- **验证**：`smoke 60/60 PASS`（63 改拆档底差断言，67/70 同步两档值）、`token_guard 11/11 PASS`；Chromium 真机截图核对条目绿底浮起与 §C68 一致、主页黑卡凸起不变，JS 零报错。
- **build**：`2f830f929e4bf18eac98f9c822184064`；**成品 MD5**：`6235b4c7b66e457f09a5cb7e9cae150b`。

## 增量：§C71 Radar 表头回正常字间距与首字母大写（2026-12-29）

- **根因**：赛博 `:root.hud:not(.light) .rdr-tbl thead th` 额外设了 `letter-spacing:.06em`（0.66px）+ `text-transform:uppercase`，商务黑/素笺为 `normal` + 首字母大写；实测赛博 ELEMENT / MODULE / LEVEL 的 `scrollWidth` 超出 `clientWidth` 1–2px。
- **本轮改动**：撤该两处，`letter-spacing:normal; text-transform:none`，与商务黑/素笺一致；表头/Notes 底、差异高亮、Last Scan Header 与内容均不动。
- **验证**：`smoke 61/61 PASS`（新增 71 校验三主题 Radar 表头字间距 normal、无大写、零列宽溢出）、`token_guard 11/11 PASS`；JS 零报错。
- **build**：`0e8e144af55935f943d574b7abaeb3db`；**成品 MD5**：`95966b09ddb283ede3838cf5c5a0222c`。

## 增量：§C72 三主题强调色派生第 2 档统一表头/Notes/Last Scan + 统一粉红区别色（2026-12-29）

- **思路**：Max 定稿「表头 / Notes 底用各主题强调色，区别色三主题统一粉红」。新增 `ColorDerive.headerAccent(母色, tier)`（锁 H、降 S、压 L 到深色底带），第 2 档 `--hdr-accent-bg` 注入、第 3 档 `--hdr-accent-bg-soft` 备用；CSS 中 hex 为 JS 未执行时的兜底值，`injectDerivedTokens()` 在切主题时即时重算。
- **三主题母色 → 第 2 档底 / 字色 / 对比度**：
  - 商务黑：钢蓝 `#4E7391 → #2f3941` + `#E8F1F8`（10.31:1）
  - 素笺：朱红 `#8A2620 → #462422` + `#FBF7EC`（12.77:1，解决 Notes 字发闷不清）
  - 赛博：青绿 `#4EF5C0 → #1d5442` + `#D8C68F`（5.17:1，沿用已认可配色）
- **覆盖范围**：Notes、Comparison 表头/行头/角格、Radar 表头、雷达区 Last Scan Header（`.rdr-ls`）全部共用 `--hdr-note-bg / -fg / -line / -shadow`；覆盖 §3.25 素笺 Radar 表头与 §C64 赛博 Last Scan 写死底，Last Scan 内文与分隔线改走 token。
- **区别色**：统一 `--diff-accent: #E02864`，差异格 `--mx-diff-bg` 按底色明度叠不同 alpha（商务黑 30% / 素笺 18% 混纸底 / 赛博 28%），不做二次派生，避免与表头串色；差异格文字对比度 9.53 / 12.26 / 10.59。
- **验证**：`smoke 62/62 PASS`（64 改 Last Scan 对齐表头/Notes 断言，67 同步素笺 Radar 表头，新增 72 校验派生一致性、四类元素同风格、统一粉红与 Notes 字 ≥5:1）、`token_guard 11/11 PASS`；Chromium 真机截图核对三主题 Notes/Comparison/Radar/Last Scan 与差异格，JS 零报错。
- **build**：`da0aa4f4c690276edd91ddc5d4035a73`；**成品 MD5**：`d524bc02adc88c2082da66affa94b5f4`。

## 增量：§C72b 三主题表头统一切第 3 档 + 商务黑换基线真钢蓝（2026-12-29）

- **触发**：Max 反馈「素笺表头太深」「钢蓝不太蓝、有点灰」，并确认素笺强调色不止朱红、询问色板范围。
- **素笺色板核对**：`style_2_theme.css` `:root.light` 中承担全局强调（选中/数字高亮/流程线/徽章）的只有朱砂 `#8A2620`（占 `--accent-blue` 槽位）；另有竹青 `#2E6B34`、靛紫 `#6B3FA0`、赭黄 `#8A5A00`、青碧 `#0F6B70`、基石金 `#9A6C14`、胭脂粉（§C72 起统一为 `#E02864` 作区别色）等语义色。表头取朱砂为主强调色。
- **母色纠正**：商务黑 §C72 误取 `#4E7391`（H207/S30，偏灰），改回基线注释指定的钢蓝真源 `#5C97C9`（H208/S50）。
- **本轮改动**：生效档由第 2 档切第 3 档 `ColorDerive.headerAccent(母色, 3)` → `--hdr-accent-bg`，第 2 档留作 `--hdr-accent-bg-deep` 备用；CSS 兜底同步。
  - 商务黑 `#5C97C9 → #384956` + `#E8F1F8`（8.14:1，S21% 比旧 `#3c464d` S12% 明显更蓝）
  - 素笺 `#8A2620 → #523230` + `#FBF7EC`（10.56:1，比第 2 档 `#462422` 浅一档）
  - 赛博 `#4EF5C0 → #2d6251` + `#F2E6C8`（5.69:1；底变亮后字由 `#D8C68F` 提亮，保 ≥5:1）
- **验证**：`smoke 62/62 PASS`（72 改为第 3 档派生与第 2 档备用同时校验、母色 `#5C97C9`）、`token_guard 11/11 PASS`；Chromium 真机截图核对三主题 Notes/Comparison 与差异格，JS 零报错；另出第 2/3 档并排对比图。
- **build**：`3a2e28e8637b82ea7ced1a5a6bafd0ce`；**成品 MD5**：`eb61a2b369658ec29be1e3b53e5c1ee3`。

## 增量：§C73 三主题表头统一例外色（枪色 #55616C）（2026-12-29）

- **触发**：Max 复核 §C72b 三主题强调色派生第 3 档后反馈「只有赛博能接受；钢蓝调完与单元格撞色；朱红太深」，定稿「选一枚例外色（枪色/钢色），三个场景全用」，并选定枪色 C `#55616C`、三主题全统一。
- **证据**：商务黑 Comparison 单元格底色 `--scn-entry-bg: #384555`，与 §C72b 表头 `#384956` 的 CIE76 色差仅 **ΔE 3.0**（肉眼不可分）；素笺 `#523230` 相对亮度仅 **4.3%**（压纸过深）。
- **本轮改动**：新增独立例外色 token `--hdr-exception-bg: #55616C` / `--hdr-exception-bg-deep: #4A5560` / `--hdr-exception-fg: #E8F1F8`，三主题 `--hdr-accent-bg` / `--hdr-accent-bg-deep` / `--hdr-note-fg` 全部锁同一组值；`injectDerivedTokens()` 从 `--hdr-exception-*` 即时写入，不再调用 `ColorDerive.headerAccent()`（该函数保留备用）。
  - 枪色 `#55616C` 与商务黑单元格 `#384555` 色差 ΔE 12.3、相对亮度 11.6%，与浅冷白字 `#E8F1F8` 对比度 **5.54:1**（与纯白 `#FFFFFF` 为 6.34:1）。
  - 与素笺纸底 `#EDE4CE` ΔE 53.9、赛博条目 `#172D27` ΔE 27.0，均不串色；Notes / 表头 / 行头 / 角格 / Radar 表头 / Last Scan Header（`.rdr-ls`）全部共用。
  - 各主题 `--hdr-note-line` / `--hdr-note-shadow` 保留本主题质感；区别色仍为统一粉红 `--diff-accent: #E02864`。
- **验证**：`smoke 62/62 PASS`（72 改为校验三主题统一枪色例外色、Notes/表头/Last Scan 同色、粉红区别色与字色 ≥5:1）、`token_guard 11/11 PASS`；JS 零报错。
- **build**：`4f5afcece7a9f3371a1f6faee43bc416`（短 `4f5afcec`）；**成品 MD5**：`03a59f9cd026562a489279bab1f0404d`。

## 增量：§C74 三主题表头定稿 + 枪色替代宽版灰（2026-12-29）

- **触发**：Max 复核 §C73 枪色后定稿「枪色留在例外色，替代例外色里的宽版灰 / 例外灰；商务黑宽版 Codex 与表头均用枪色；表头回到不同主题各定一色；赛博回归派生绿并说明派生方式；素笺用 GitHub 上那枚黄」。
- **查证事实**：
  - 例外灰 / 宽版灰 = `UIDesign.md` §2.1「自编冷灰」`--scn-entry-bg: #384555`；枪色 C `#55616C` 同冷灰蓝系、ΔE 12.3，可合并为一枚例外色。
  - 赛博绿两种来源：§C72b 派生绿 `#2d6251`（母色 `#4EF5C0` → `ColorDerive.headerAccent(母色, 3)`，锁 H、S×0.42、L 压到 24% 带，配 `#F2E6C8` CR 5.69）；§C66 手工青灰 `#275144`（`--cyber-card-bg` 混 12% 青，配 `#D8C68F` CR 7.83）。
  - GitHub v0.8 的黄：`#CBBE79` 为商务黑 `--c-scan-note`（母色 `#FDE047` 经 `frosted()` 派生，S×0.45、L 不变）；`#F2EAD6` 为素笺 Radar 表头淡宣纸黄（与素笺单元格 ΔE 仅 4.1，不宜作表头）；`#E5B908` / `#FDE047` 为两基石柠檬黄正色。
- **本轮改动**：
  - 基线 `style_1.css`：`--scn-entry-bg` `#384555 → #55616C`（枪色替代宽版灰，与面板 `#171C23` 对比 2.65），商务黑宽版 Codex / Matrix 条目底与表头同用枪色例外色，表头靠 `--mx-hdr-shadow` 与压线分层；浅冷白字 `#E8F1F8`（CR 5.54），深枪 `#4A5560` 备用。
  - 素笺：`--hdr-exception-bg: #CBBE79` + 深墨字 `#1B1913`（CR 9.36；与素笺单元格 `#F9F4E4` ΔE 34.6、宣纸底 `#EDE4CE` ΔE 28.8），深一档 `#B39A4E` 备用；不跳脱且与单元格清楚分层。
  - 赛博：回归 §C72b 派生绿，`--hdr-accent-src: #4EF5C0`，`injectDerivedTokens()` 对赛博恢复 `ColorDerive.headerAccent(母色, 3/2)` 即时派生 `#2d6251` / `#1d5442` + `#F2E6C8`（CR 5.69）。
  - 三主题 Notes / Comparison 表头/行头/角格 / Radar 表头 / Last Scan Header 仍共用 `--hdr-note-*`；区别色维持统一粉红例外色 `--diff-accent: #E02864`，不做二次派生。
- **验证**：`smoke 62/62 PASS`（72 改为校验三主题各自定色、赛博派生一致性、商务黑 `--scn-entry-bg` 已替枪色、Notes/表头/Last Scan 同色、粉红区别色与字色 ≥5:1）、`token_guard 11/11 PASS`；Chromium 真机截图核对三主题 Notes / 宽版条目，JS 零报错。
- **build**：`fcd081fe983d0d720883f4fea84b9ce2`（短 `fcd081fe`）；**成品 MD5**：`d6f59a24083e69596f3402880137b792`。

## 增量：§C75 素笺表头改 GitHub Last Scan 凸起框 + 雷达区 Demo 字色统一（2026-12-29）

- **触发**：Max 复核 §C74 素笺磨砂黄 `#CBBE79` 后指出「表头的框要用 GitHub 上 Comparison 或 Last Scan 的那个，要有凸起感，不能是现在枪色，也不是线上这枚黄」；另发现雷达区 Last Scan 的 `📋 Demo` 字色与 Last Scan 表头字色在赛博主题不一致（仅商务黑/素笺碰巧同色），要求统一。
- **查证**：GitHub v0.8 素笺两版——Comparison 表头 `#F2EAD6` + 朱砂下边线 `rgba(138,38,32,.26)`（与单元格 `#F9F4E4` ΔE 4.1，靠细线分层）；Last Scan / 标准条目 `#E2D7BC`（= `--bg-hover`）+ 纸褐边 `#C0B18E`（= `--border-color`）+ `inset 0 1px 0 rgba(255,255,255,.70),0 1px 3px rgba(58,46,28,.10)`（= `--scn-entry-shadow`），ΔE 11.9、深墨字 `#3B3428` CR 8.60，凸起最明显且暖纸同系。
- **根因**：`radar-view.js` `_radarLastScanView()` 的 Mock 分支把 `statusColor` 写死为 `var(--text-primary)`，`statusLine` 以内联样式渲染在 `.rdr-ls-status` 的子 span 上，盖过父级 `color:inherit!important`；赛博 `--text-primary: #CFFAEB` ≠ 表头暖金字 `#F2E6C8`，商务黑 `#E6EDF3` ≈ `#E8F1F8`、素笺 `#1B1913` = `#1B1913` 故碰巧看不出。
- **本轮改动**：
  - `src/css/style_2_theme.css` §C75：素笺 `--hdr-exception-bg / --hdr-accent-bg` 改 `#E2D7BC`，深一档 `#D8C9A8`，`--hdr-note-fg / --hdr-exception-fg` 改 `#3B3428`，`--hdr-note-line` 改纸褐 `#C0B18E`，`--hdr-note-shadow` 改 GitHub Last Scan 白顶高光 + 褐影；表头 / Notes / 行头 / 角格 / Radar 表头 / Last Scan 共用。
  - `src/view/radar-view.js`：Mock/Demo 分支 `statusColor` 改 `var(--hdr-note-fg)`，Cockpit 的 Last scan 行同源复用，三主题 Demo 与 Last Scan 字色严格一致（商务黑 `#E8F1F8`、素笺 `#3B3428`、赛博 `#F2E6C8`）。
  - 商务黑枪色 `#55616C`、赛博派生绿 `#2d6251`、统一粉红区别色 `#E02864` 与内容/数字/几何均零改动。
- **验证**：`smoke 63/63 PASS`（72 更新素笺预期色、新增 73 校验三主题 Demo 字色与 Last Scan 字色一致）、`token_guard 11/11 PASS`；Chromium 真机截图核对素笺宽版 Notes/条目与三主题 Last Scan，JS 零报错。
- **build**：`447a847e2ba35ea68d2e522ef962b64f`（短 `447a847e`）；**成品 MD5**：`b121f6cdb14ea2515232f6b02851d436`。

## 增量：§C76 表头／条目／矩阵三岗归位（2026-12-29）

- **触发**：Max 给出明确提示词「终结表头色与条目色撞色，宽版条目、矩阵内容面、表头三者各占一色，只改 4 处，其余视图零改动」，并指定四枚色岗：`#384555` 例外灰→宽版条目、`#55616C` 枪色→商务黑表头、`#242B34`→仅商务黑矩阵内容面、`#E02864` 粉→三主题统一差异色。
- **本轮改动（仅 4 处）**：
  1. 基线 `style_1.css:51`：商务黑 `:root` 的 `--scn-entry-bg` 就地 `#55616C → #384555`（例外灰回归宽版条目，Tcode 对比 3.86；枪色上仅 2.51），影响 `.scn-step / .scn-hub-node / .scn-list-row / .scn-row / .scn-pnode-card / .scn-aff-mod / .scn-diag-card / .scn-build-card / .scn-matrix-wrap` 九类；标准 `.item-card` 仍走 `--bg-hover: #242B34`，未动。
  2. `style_2_theme.css` §C76：矩阵内容面作用域覆盖 `:root:not(.light):not(.cyber):not(.hud) .wide-matrix{--scn-entry-bg:#242B34}`、`:root.light .wide-matrix{--scn-entry-bg:var(--bg-card)}`（`#F9F4E4`）；赛博不写，保持 `#172D27`。三主题表头与内容面档差拉开（商务黑 2.26 / 素笺 1.37 / 赛博 2.10），L 形框成立。
  3. 差异格只调叠加比例，`--diff-accent: #E02864` 不变：商务黑 `.wide-matrix` 40%、素笺 18% 叠 `--bg-card`、赛博 45%。
  4. 素笺宽版条目与表头不动（`--scn-entry-bg` 仍 `var(--bg-hover)` `#E2D7BC`，表头仍 `#E2D7BC`），仅改动 2、3 的 `.wide-matrix` 作用域生效。
- **明确未动**：三主题 `--hdr-accent-bg / --hdr-exception-bg`（`#55616C / #E2D7BC / #2d6251`）、`--hdr-note-fg`（`#E8F1F8 / #3B3428 / #F2E6C8`）、`--hdr-note-line / --hdr-note-shadow`、标准 Codex `.item-card`、内容/数字/几何/字号/模块卡与场景卡。
- **验证**：`smoke 64/64 PASS`（72 更新商务黑条目期望 `#384555`，新增 74 校验三岗归位、差异格 40%/18%/45% 分档与 Notes 字色不动）、`token_guard 11/11 PASS`；Chromium 真机截取三主题 Strategy Group 矩阵，核对表头/内容面/L 形框/差异格，JS 零报错。
- **build**：`55ca03d6637dc3ef75c307b8066ca72b`（短 `55ca03d6`）；**成品 MD5**：`1c06820fc47e0379fac0678c04166962`。

## 增量：§C77 F3 空闲态回主页（2026-12-29）

- **触发**：Max 提出「不在主页时按 F3 能否回主页」，并明确优先级：「有界面打开、有回退，肯定以那个优先级为高；什么都没有但不在主页，能让 F3 回主页；已知主页有 Alt+C」。
- **本轮改动**：仅 `src/controller/app-controller.js` 快捷键 F3 分支：
  1. 详情面板 `.open` 时维持原语义（有下钻栈 `_restorePreviousPanel()` 回退一层，栈空 `closePanel()`），并 `return`，优先级最高；
  2. Loader / Scanner 弹窗 `.active` 时仅 `preventDefault()` 吞掉 F3，不关弹窗、不跳视图，避免浏览器原生查找与误跳；
  3. 无任何面板/弹窗且 `currentView !== "cockpit"` 时，等同 `#logoIcon` 点击：`closePanel(); switchView("cockpit")`；已在主页时无副作用。
  - `Alt+C` 回主页与 `Alt+S/A/R/T/L`、ESC 语义均未改；内容与样式零改动。
- **验证**：`smoke 65/65 PASS`（新增 75 条校验下钻回退、栈空关面板不跳视图、Radar/Codex 空闲态按 F3 回 Cockpit、Loader 打开时 F3 不跳视图）、`token_guard 11/11 PASS`；JS 零报错。
- **build**：`c214c0540fa453505632f9d43aa19135`（短 `c214c054`）；**成品 MD5**：`6b24bc5d139604ce67f9de4c525f1d89`。

## 增量：§C97 全量合入豆包 §C85–§C96 源码（2026-12-30）

- **触发**：Max 确认新协作模式——豆包在我方 §C77 基线（`6b24bc5d`）之上按 Max 要求完成全量改动，以豆包最新源码为准；三项关键口径逐一确认：§C87 Demo 走 `--text-primary`、§C95 Alt+R 打开 Scanner、赛博 §C77/§C78/§C85 全按豆包版并更新自检。
- **豆包交付核对**：「下载源码」`https://aka.doubaocdn.com/s/KeGQOfiuIp` → `SAPFE_v087f_助手改_20261230_全量.html`，MD5 `2df11446c0106abdf539df4671b31051`、2,736,019 B，与交付中心标注逐位一致；相对我方基线 54 处差异全在 CSS/JS，内容/数字/23 模块/263 条 Meta 零改动。
- **本轮改动**：按 `build.py` 确定性拼接结构把这 54 处差异拆回 `src/` 对应 6 个文件（`css/style_1.css`、`css/style_2_theme.css`、`constants.js`、`view/app-view.js`、`view/radar-view.js`、`controller/app-controller.js`），重建后除 build hash 两处外与豆包源码**逐字节一致**。涵盖 §C85 两基石斜边补齐/撤方角光晕、§C86 素笺 Scan Now 矿物彩虹环、§C87 Demo 走主字色、§C89 赛博 Atlas/Radar 环境层、§C90 Graph/图例跟随主题、§C91 灯管节律与刻度常驻/Notes 下划线/顶缝归零、§C92 铆钉回滚、§C93 雷达网格线、§C94 Finding 字段序、§C95 Alt+R 打开 Scanner、§C96 场景图节点色跟随主题，以及 §C77 赛博文字去青 / §C78 派生亮度带重定。
- **自检口径更新**：`test/smoke.js` 第 49（Alt+R 开 Scanner 并关闭弹窗）、53（两基石斜边实色渐变底 + `mask:add`）、55（`--text-muted:#8F9794`）、65（赛博次级字 `rgb(143,151,148)` CR 4.78）、67（`--text-primary:#F1F7F5`）、69（Atlas/Radar 画布透明透出环境层）、73（Demo 与 `--text-primary` 同档）按豆包新口径重写；`tools/token_baseline.json` 同步 `style_1.css` 既有两处 `#0000008c` 裸值的行号位移（167→170、275→278，总数仍 11 条、零新增）。
- **验证**：`smoke 65/65 PASS`、`token_guard 11/11 PASS`、JS 零报错。
- **build**：`72533218eb9f36b48709dc4bca7fce57`（短 `72533218`）；**成品 MD5**：`5da71a831cd38767220ad8d3f602d653`。

## 增量：接手 A49E 0.8.7g 并同步 A2E7 线上（2026-12-30）

- **触发**：Max 确认 A49E 线上 `0.8.7g` 为最新主线，要求以该源码为基线在 A2E7 做一版线上，文档由本线统一维护；产品源码全盘承接，只同步已确认的自检口径与 MD。
- **基线核对**：A49E `src/SAPfe_v0.8.7g_source.zip`（38 文件）`python3 build.py` 重建产物与 A49E 线上 `index.html` 逐字节一致；血缘 A49E `0.8.7d` → A2E7 `0.8.7f`（§C77 定稿 `72533218`）→ 豆包全量 → A49E `0.8.7g` → 本版。
- **承接内容**：§C77–§C96 已含我方定稿与豆包全量；本版相对 `5da71a83` 新增 §C97/§C99 Atlas Q 表微调（真穿线 0）、§C98/§C100/§C103 手机适配（Atlas 舞台缩放 + 手势控件、Findings 只钉 Entry 列、触摸目标 ≥40px、恢复全屏侧滑 Codex、修 `+` 被全屏按钮压住）、§C101/§C102 赛博 5 路跳序灯管 45s/各隔 9s/1.5s + Module Map 线束同步启辉。内容、数字、23 模块、263 Meta 零改动。
- **自检口径**：沿用 A2E7 已确认的 smoke 73（§C87 Demo 走 `--text-primary`），未改产品 HTML；A49E changelog 头部旧 build `aa4587d7` / MD5 `04ec0dc…` 与 README `0.8.7f` 已同步修正。段号统一以 `CHANGELOG_v0.8.7g.md` 的 §C77–§C103 为准。
- **验证**：`smoke 65/65 PASS`、`token_guard 11/11 PASS`、JS 零报错；产物与 A49E 线上逐字节一致。
- **build**：`ec6cc7da1b0496e09fd5992d5bfcd6f9`（短 `ec6cc7da`）；**成品 MD5**：`09d6f630884084741819a72967769e26`。

## 增量：升版本号 0.8.7h（2026-12-30）

- **触发**：Max 要求 A2E7 线上使用独立版本号，在已同步的 A49E `0.8.7g` 基线上再升一档；仅升版本号，功能 / 视觉 / 数据零变更。
- **本轮改动**：6 处 `0.8.7g → 0.8.7h`（`<title>`、`build-hash` 注释、`APP_VERSION`、`hud-decor.js` 头 / `VERSION` / `SESSION`），`package.json` 与 `build.py` 输出名同步；`<meta name="build">` / `var h=` / `sapfe-version.txt` 重算为 `bef78cc4bc61d251b5975df1453cf05b` / `bef78cc4`。
- **归一化比对**：与 A49E 线上 `0.8.7g` 抹去构建哈希与版本号后逐字节一致（2,635,091 字符），证实仅版本号与构建哈希不同。
- **验证**：`smoke 65/65 PASS`、`token_guard 11/11 PASS`、JS 零报错；源码包解压重建 MD5 一致。
- **build**：`bef78cc4bc61d251b5975df1453cf05b`（短 `bef78cc4`）；**成品 MD5**：`d6e19468d3e34e4f30d1833a3e3283c5`。

## 增量：§C104 Demo 两套体系归位（仍在 0.8.7h，2026-12-30）

- **触发**：Max 实机发现 Radar 抬头里的 `📋 Demo` 与同行 `Last scan` / `Matrix` 字色不一致，尤其赛博明显；明确两套体系——主页 Radar Scan 卡片内 Demo 与 Matrix / Entries · Findings 同档，Radar Last Scan 抬头内 Demo 与抬头其余字同档。
- **根因**：`_radarLastScanView()` 为主页与 Radar 抬头共用真源，§C87 把 `statusColor` 改为 `--text-primary` 修主页时，连带让 Radar 抬头的 Demo 写了 inline `--text-primary`，脱离抬头 `--hdr-note-fg` 体系（赛博暖金 `#F2E6C8`）；三主题均不同色，赛博最跳；字号/字重本身已一致（12px/500）。
- **本轮改动**：`src/view/radar-view.js` `_sectionLastScan` 的 `statusLine` 在 Demo（`isMock`）时不写 inline `color`，由 `.rdr-ls-status` 的 `color:inherit!important` 接管抬头色；Complete / Failed / No Scan Yet 状态语义色不动；主页 `.ckp-radar-v` 与 `statusColor` 不动。`test/smoke.js` 第 73 条改为两套体系各自对比 `font-family / font-size / font-weight / color`。
- **三主题实测**：主页 Demo = Matrix（dark `rgb(230,237,243)`、light `rgb(27,25,19)`、cyber `rgb(241,247,245)`）；Radar 抬头 Demo = 前缀 = Matrix（dark `rgb(232,241,248)`、light `rgb(59,52,40)`、cyber `rgb(242,230,200)`）。
- **验证**：`smoke 65/65 PASS`、`token_guard 11/11 PASS`、JS 零报错；源码包解压重建 MD5 一致。
- **版本口径**：不额外升版，沿用 `0.8.7h`（初版 build `bef78cc4`）；§C104 后重算 build `5fc26800aa886b6e6f70890732677981` / MD5 `1c2aef43c3de0c30e7306392ebdff742`。

## 增量：§C105 手机适配补漏（仍在 0.8.7h，2026-12-30）

- **触发**：Max 要求先修手机适配，Backlog 自查期间。实测手机 390×844 发现 Scanner 弹窗 3 处硬问题：整体右移 16px 出屏、模型下拉被压成 38px、多个控件触摸目标 <40px。
- **根因**：`_makeDraggable().resetPos()` 用 `Math.max(16,(vw-860)/2)` 定左缘，窄屏恒 16px 而 `.scanner-modal` 宽 `100vw`；`.rdr-llm-row1` 的 `vendor-select{flex:1;min-width:0}` 与 API Key / 图标按钮同行被挤压。
- **本轮改动**：只改 `src/view/radar-view.js`（JS 居中按 `modal.offsetWidth` + 手机媒体查询末尾追加补漏样式）与 `test/smoke.js`（新增第 76 条）；内容、数字、23 模块、263 Meta、三主题桌面样式零改动，版本仍为 `0.8.7h`。
- **验证**：`smoke 66/66 PASS`、`token_guard 11/11 PASS`、JS 零报错；弹窗 `l=0 r=390`、模型下拉 `240×40`、`#rdrRun` 40×40 完整在屏内。
- **build**：`7502954c91262962d71a032c65928d79`（短 `7502954c`）；**成品 MD5**：`a2a28a98c8ce23eddb0b714b68fb4c85`。

## 增量：§C106 移除右下角全屏按钮（仍在 0.8.7h，2026-12-30）

- **触发**：Max 要求去掉产品右下角全屏按钮，不需要该功能。
- **本轮改动**：`src/view/app-view.js` 删 `#rdrFullscreen` DOM；`src/controller/app-controller.js` 删 `requestFullscreen` 点击监听；`src/css/style_0.css` 删 `.rdr-fullscreen-btn` 样式并将手机 `.atlas-zoom-ctrl` 从避让位 `right:60px` 恢复 `right:10px`；`test/smoke.js` 新增第 77 条。Scenario Tag 右下不切角造型未动；内容、数字、23 模块、263 Meta、三主题配色零改动，版本仍为 `0.8.7h`。
- **验证**：`smoke 67/67 PASS`、`token_guard 11/11 PASS`、JS 零报错；手机 Atlas 缩放控件 `l=248 r=380 ≤ 390`。
- **build**：`bea375ee64882d2befe23e0da2bc7cce`（短 `bea375ee`）；**成品 MD5**：`db1405a1675818fe93c842b3b7fc05ea`。
