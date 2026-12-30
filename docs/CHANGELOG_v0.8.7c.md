# CHANGELOG · v0.8.7c

- 版本：`0.8.7c`（接 `0.8.7b` 最终态，发布到 A086 链接）
- 最新更新时间：2026-12-27 GMT+8
- 构建哈希（`<meta name="build">`）：`0ced327243a3378969dc636ad702951b`（短 `0ced3272`）
- 成品 MD5：`0d49f4a865724240a8431bcc0be9a1af`
- 内置数据版本 `BUILD_HASH`：`1aa60bc6662b74f249997e575693ab05`（沿用 0.8.7，仅用于判定内置 Meta 数据版本，不随每次发布变动）
- 基线：另一条开发线 `0.8.7b` 最终态（构建哈希 `6f3f1be5c8d9179c7a27ac1c38736f5b`，成品 MD5 `8d6a19d47e69885712312fc10e3d308f`）。动手前已核对：对方线上 `index.html` = 源码包 `dist/index.html` = 本包 `python3 build.py` 重建产物，MD5 一致，`npm run check` 38/38 + token_guard 11/11 全过。

## 本版改动

### 27. 全站去左竖条 + 六要素选中去框线/光影 + Atlas 模块卡与主页对齐（22:45 / 23:05 两次增量）
- **左竖条（3px）全站移除**：主页模块卡 `.ckp-cap:hover`、场景卡 `.ckp-chip:hover` 与 `.ckp-chip.active/.selected`、Atlas 模块卡 `.module-card:hover`、Atlas 页签 `.avs-btn` / 子导航 `.subnav-item`、Codex 条目卡 `.item-card:hover` 一律不加 3px 左竖条——竖线只留给 BP Level 1/2 等层级语义；强调只用描边 + 光晕。
- **光晕全部保留（豆包口径）**：主页模块卡 hover `0 0 0 1px 85% + inset 0 0 28px -4px 72% + drop-shadow 10/26/48`；场景卡 hover `0 0 0 1px 70% + inset 28px -4px 68% + 14/34/58`；场景卡选中 `0 0 0 1px 55% + 18px 50% + 42px 22%` 不变。
- **Atlas 模块卡与主页对齐**：`.module-card:hover` 补回 `inset 0 0 28px -4px 72%`（此前 22:26 当成"豆包2 没有"删了），现与 `.ckp-cap:hover` 逐项一致（1px 环 85% + 内晕 28/-4 72% + 外光 10/26/48，仅无左竖条；文字发光仍为豆包2 的 `.card-label` 单层 10px 85%）。
- **六要素选中去框线/光影**：`.section-tab.active[data-elem]` 的 `box-shadow` 全部改为 `none`——22:45 先去掉豆包2 的 1px 内环、保留豆包1 底部 2px `#4EF5C0` 绿线；用户指出选中仍见"框"，23:05 把底部绿线也一并去掉，只留要素色底（`--tab-el-c`）+ 深色字 `#04120D`，无任何框线/内环/绿线/外发光。
- **验证**：`npm run check` smoke 40/40（第 50 项：四类卡片 hover 均无 3px 竖条 + Atlas 模块卡含 28/-4 内晕 + 六要素选中 `box-shadow` 为 `none`）+ token_guard 11/11；浏览器 computed 核对四项 filter 层数（cap/chip/module-card 均 3 层 drop-shadow）；最终构建哈希 `0ced3272`，成品 MD5 `0d49f4a865724240a8431bcc0be9a1af`。
- **说明**：仅更新 A086，未推 GitHub（按大版本节奏）。

### 26. 赛博基线统一：hover 外光/常态内光/Atlas 卡回到豆包2数值（22:26 增量）
- **口径**：赛博基线 = 豆包2 `theme.css`（光影版）原值；只保留用户明确要求的差异：去白雾（hover 铺底渐变改深色底）、六要素要素色底、IP 药丸模块色、战损切角、快捷键（JS）。其余我自行加的强化一律撤回。
- **hover 外光恢复豆包2 三层/原半径**（切角 `clip-path` 会裁 `box-shadow`，故用 `drop-shadow` 等效还原）：
  - 主页模块卡 `.ckp-cap:hover`：`10px 80% / 26px 55% / 48px 34%`（第三层 `--mc 60% + #7B5BFF` 34%）；1px 环 `85%`。
  - 场景卡 `.ckp-chip:hover`：`14px 62% / 34px 40% / 58px 30%`（第三层 `--tc 55% + #00D5F0` 30%）；1px 环 `70%`。
  - Atlas 模块卡 `.module-card:hover`：`10/26/48` 三层；移除我加的 `inset 3px` 左竖条与内晕（豆包2 无）；`.card-badge` 额外发光删除，`.card-label` 恢复单层 `10px 85%`。
  - 条目卡 `.detail-panel .item-card:hover`：外光 `16px 40% + 34px 18%` 两层（豆包2 原值），移除内晕；1px 环 `38%`。
- **常态**：主页模块卡底边内光回 `inset 0 0 0 1px .10 + inset 0 -16px 20px -20px .55`（豆包2 原值）；场景卡常态 `box-shadow:none`（豆包2 原值）。
- **页签/子导航**：`.avs-btn` / `.subnav-item` 移除我加的切角、3px 左竖条、外光（豆包2 无，仅保留 §C9 的选中底色与 1px 内环）；§C20 第 7 条只保留 `title-mode.active`。
- **验证**：`npm run check` smoke 40/40 + token_guard 11/11；浏览器 computed 核对四类 hover 的 `filter` 层数/半径与豆包2 一致、Atlas 卡无 3px 竖条、模块卡常态 `.55`、场景卡常态 none。
- **说明**：仅更新 A086，未推 GitHub（按大版本节奏）。

### 25. 新增 Alt+C 回主页快捷键（21:22 增量）
- **快捷键**：`Alt+C` 回主页——与点击左上角 logo（`#logoIcon`）一致：先关闭详情面板，再 `switchView("cockpit")`；在 Atlas / Radar / 详情面板打开时均可用。
- **实现**：`src/controller/app-controller.js` 的 `_bindSearchHotkey` 内新增 `KeyC` 分支（沿用 `ev.code` 物理键位、排除 AltGr/长按/输入法组合）。
- **验证**：`npm run check` smoke 40/40（第 49 项已含 `C=cockpit`）+ token_guard 11/11；构建哈希 `1195b158`，成品 MD5 `29881636e8d9a8a5083059d0d767abce`。
- **说明**：仅更新 A086 线上，未推 GitHub（按大版本节奏）。

### 24. 标准 Codex 条目悬停去掉额外左竖条（21:06 增量）
- **范围**：只改标准 Codex 条目卡 `.item-card:hover`——去掉此前 §C19 额外加的 `inset 3px 0 0 0` 左竖条，强调只保留豆包2 的绿色描边 + 内晕 + 外晕；竖线留给 BP 的 Level 1/2 等层级语义，不混用。
- **保留**：模块卡 `.ckp-cap`、场景卡 `.ckp-chip`（hover/选中）、Atlas 页签 `.avs-btn`、子导航 `.subnav-item` 的左竖条是豆包2 原设计，全部恢复保留；`style_0/style_1` 基线未动。
- **六要素确认**：选中态外圈为豆包2 `theme.css` 原参数（`inset 0 -2px 0 #4EF5C0` + `inset 0 0 0 1px rgba(78,245,192,.45)`），未用豆包1 的 `#22E0E8`；底色为赛博自身要素色。
- **验证**：`npm run check` smoke 40/40（第 50 项检查条目卡无 3px 竖条）+ token_guard 11/11；浏览器计算样式核对 `.item-card:hover` 无 3px inset、`.ckp-cap:hover` / `.ckp-chip:hover` 仍保留 3px 左竖条。

### 23. 六要素选中光环改回豆包2样式 + Alt 快捷键组（20:53 增量）
- **六要素选中态**：按豆包2（光影版 `theme.css`）的赛博光环改回：`box-shadow: inset 0 -2px 0 #4EF5C0, inset 0 0 0 1px rgba(78,245,192,.45)`，去掉上一版额外加的 1px 外绿环 + 外发光；底色仍恢复为赛博自己的六要素色（§C0 / 派生 `--c-el-*`），不用豆包1霓虹版的 `#22E0E8` 青色。
- **快捷键**：新增 Alt+S 聚焦搜索框（保留 ⌘/Ctrl+K 备用）、Alt+A 进入 Atlas/折叠（同 #atlasLabel 点击）、Alt+R Radar、Alt+T 主题三态循环、Alt+L 打开 Loader 导入弹窗；按 `ev.code` 物理键位识别（兼容 macOS Option），AltGr（带 Ctrl）不触发，长按/输入法组合不触发。
- **验证**：`npm run check` smoke 39/39（新增第49项覆盖 5 个 Alt 快捷键）+ token_guard 11/11；本地截图核对选中态只保留底部绿线与内环，无外发光；基线 `style_0/style_1` 未动。

### 22. 赛博风格回调：六要素/药丸保留语义色 + 战损只切右下（20:45 增量）
- **问题**：上一版六要素选中态外圈写成白环+同色微光，赛博荧光环丢失，观感接近商务黑实色块；IP 药丸未选只有中性灰框；战损每块面板切了右上/右下/左下三处，缺角过多。
- **六要素**：选中态底色沿用赛博自己的要素色（§C0 / 派生 `--c-el-*`，不取商务黑、不改基线），外层恢复赛博荧光绿环 + 外发光 + 底部绿线（对齐豆包旧版 `:root.hud .section-tab.active` 的「保留底色 + 加光晕」做法）；未选/悬停仍是暗槽。
- **IP 药丸**：外框始终使用 partner 模块色（未选 42% 透明、hover 70% + 微光、选中实边 + 同色环/外发光），底色保持暗底。
- **战损切角**：主页 `.ckp-zone`/`.ckp-tagtags`、模块卡 `.ckp-cap` 与 Atlas `.module-card`、场景卡 `.ckp-chip`、详情面板 `.detail-panel`、Radar `.radar-view`（左侧上下两角均恢复）、Atlas Graph `.atlas-graph-wrap` 全部恢复左下角，只保留右下切角；面板右上避让切角保留。基线 `style_0/style_1` 未动。
- **验证**：`npm run check` smoke 38/38 + token_guard 11/11；本地 1280×900 截图核对六要素底色带绿环、IP 药丸 CO/MM/SD/PP 各自模块色外框、主页/详情面板左下完整。

### 21. 标准 Codex：六要素选中底色 + IP 模块药丸恢复基线语义色（20:10 增量）
- **问题**：赛博 §C17 把六要素激活 tab 压成统一暗槽（只剩绿线），并把 IP 分区 `.ip-partner-pill` 的边框/底色/选中环全部写死成荧光绿，模块色（CO 蓝 / MM 黄 / SD 绿 / PP 紫）被盖住。
- **六要素底色**：激活 tab 按 `data-elem` 取基线 `--c-el-os/md/td/bp/ip/ra`（OS 红 / MD 蓝 / TD 黄 / BP 紫 / IP 绿 / RA 粉），文字 `#1C2228`，赛博只保留外圈细框与同色微光。
- **IP 模块药丸**：外框/底色跟随节点自带的 `--pill-color` / `--pill-bg` / `--pill-count-bg`；未选回 `--bg-secondary` + `--border-color` 暗底，hover 用模块色 55% 边框 + 模块色 12% 底，选中用模块色实边 + 1px 同色环 + 微光。
- **范围**：只改 `src/css/style_2_theme.css` 赛博段 §C17；其余交互高亮（钢蓝）与详情面板外框的绿色暂不动，留待后续讨论。
- **验证**：`npm run check` 38/38 + token_guard 11/11；实测赛博六要素激活底色与商务黑同组色相，IP 四个药丸 `CO #60A5FA / MM #fde047 / SD #10b981 / PP #8B5CF6`（边框与底色均按模块）。

### 20. 启动页：点击进入 + 进度条 4px + 10 秒自动进入（19:27 增量）
- **进入方式**：取消 3 秒自动跳转，改为**点击画面任意位置 / 按回车或空格立即进入主页**；若 **10 秒无人点击**则自动进入。页面不显示任何“点击进入”提示文字，仅整页 `cursor:pointer`。
- **进度条**：宽 `min(240px,52vw)` 的横条由 **2px → 4px**（圆角同步 2px→4px），位置不动。
- **文件**：`launch.html`、`dist/launch.html`、`test/smoke.js`（第 43 项改写：1.2s 不自动跳 → 点击进入 → 10s 自动进 → `.bar` 4px）。
- **验证**：`npm run check` smoke 38/38 + token_guard 11/11；GitHub Pages 实测 1.5s 停在启动页、点击后进入 `index.html?_=hash`、不点击 10s 后自动进入。
- **发布**：GitHub 提交 `92e6e74`。

### 19. 图标/标题定稿 + 根跳转页清理 + GitHub Pages 上线（18:40–19:10 增量）
- **favicon**：中间经历「蓝底 SF → 小写 s → 中国红底白色小写 m」，最终定稿**中国红 `#C8102E` 底 + 白色小写 `m`**（SVG data-URI，32×32）；写入 `launch.html`、`index.template.html`（随构建进入 `dist/index.html`）以及仓库根 `index.html`。
- **标签页标题**：`SAPfe v0.8.7c` → `SAPfe` → 最终 **`SAPfe v0.8`**（主页、启动页、根跳转页统一；`APP_VERSION` 仍为 `0.8.7c`，仅对外标题缩写）。
- **根 `index.html`（仓库专属跳转页）**：删除兜底链接「进入 SAPfe」（避免跳转前闪一下文字），只保留 0 秒 meta refresh 到 `dist/launch.html`。
- **GitHub**：仓库 `maxhbs/sapfe`（公开，33 个文件，最小可运行集），Pages 上线 `https://maxhbs.github.io/sapfe/`；根入口 → `dist/launch.html` → 主页。
- **文件**：`launch.html`、`index.template.html`、`dist/index.html`、`dist/launch.html`；工作区 `deploy-086` 同步备份 `index.html.pre-v08_20261227_1937`、`launch.html.pre-v08_20261227_1937`。

### 18. 字标换豆包 805（金属铭牌＋能量蓝）+ 启动页签名贴近字带（11:40 增量）
- **顶栏字标**：由豆包 804 换为 805（金属铭牌＋暗红漆线＋克制的能量蓝，彩度 9.2 vs 804 的 16.1；去"豆包 AI 生成"水印、抠透明白底含字内空腔、去白边＋羽化）。三主题共用同一张，尺寸再缩一档：桌面 **18px**（宽 78px，原 804 的 20px）、手机 ≤768 **13px**（宽 56px，原 14px），均明显小于搜索框 30px，中心线仍对齐（桌面 y=26，手机 y=19/22）。
- **启动页签名上移**：`by Max` 与四色进度条由 `bottom:14vh`（手机 10vh）提到 **34vh（手机 50vh）**，紧贴 801 字带光晕下沿、不再沉在底部；字带与启动图本身未改。
- **验证**：`npm run check` smoke 38/38 + token_guard 11/11；启动页与三主题顶栏 1440×900 / 390×844 无切字、无溢出、0 JS 报错。

### 17. 三主题共用字标（豆包 786）+ 启动页整屏霓虹海报（豆包 801）+ 首屏占位统一（11:05 增量）
- **顶栏字标**：由文字 `SAPFE` + 三套主题特效（描边/渐变/多层 drop-shadow）改为**一张透明底金属字图**（豆包 786，轻战损，裁掉"豆包 AI 生成"水印、抠透明白底含 A 三角空腔、边缘羽化去白边）。三主题共用同一资产，不再各自叠滤镜；旧 `.logo-word` 相关特效规则全部不再命中。尺寸：桌面高 **24px**（宽 101px，原 30px/127px），手机 ≤768 高 **17px**（宽 72px，原 22px/93px），容器高度不变、中心线仍对齐（桌面 y=26，手机 y=19.5 / 22.5）。
- **启动页改为整屏霓虹海报**：采用豆包 801（1440×900，暗紫底渐变 + 居中彩虹霓虹金属字，字约占画面 44% 宽 / 27% 高，比 791 的 69% 收敛）。清除右下角"AI生成"胶囊标记（按行取两侧底色插值回填）。桌面/横屏整屏 `object-fit:cover` 铺满、去掉原蓝色径向渐变与圆角投影卡片；手机竖屏（16:9 原图 cover 会切字）改用同源合成图：紫底渐变延展 + 居中字带羽化，字宽约 59vw。底部进度条改四色霓虹渐变、`by Max` 由 12px 调到 14px（手机 13px），与缩小后的字标成比例。
- **首屏占位（boot-logo）**：`index.template.html` 的占位图由旧 787 图卡换成 801 整图，底色改暗紫渐变、去掉圆角阴影，避免启动页跳转瞬间闪回旧画面。
- **验证**：`npm run check` smoke 38/38 + token_guard 11/11；启动页与三主题顶栏在 1440×900 / 1280×900 / 1024×768 / 390×844 / 375×667 均无切字、无溢出，0 JS 报错。

### 16. 豆包 A 素笺第二批（§3.28–§3.29 + 窄屏太阳，08:52 增量）
- **来源**：`SAPFE-交接包(2).zip`（豆包 A 更新）。与上一包逐文件比对：**只有 `给WB/theme.css` 变动**（+§3.28、§3.29 及 820px 太阳开关），`hud-decor.js`、4 张 PNG、`01-必读-给WB.md`（除一句窄屏太阳说明）均未变。赛博内容未动，仍用豆包 B 的 Terminal Deck 层。
- **§3.28 标准 Codex 条目悬停**：基线的 `.item-card:hover` 是硬编码青色（border + inset 2px 青条 + 18px 青外发光），又被 §1 的静态纸线规则以更高权重压掉 → 六要素里除 RA 外 hover 无反应。新增 `:root.light .detail-panel .item-card:hover, .ra-report-item:hover`：纸面提亮 `#FBF6E8` + 朱砂细边 `rgba(138,38,32,.55)` + inset 3px 朱条 + 轻投影，走 border/inset/background，不产生位移。实测 hover 前 `border rgb(201,186,150)` / 无朱条 → hover 后 `rgba(138,38,32,.55)` / `inset 3px 0`，0 JS 报错。
- **§3.29 Comparison 矩阵表头与差异格**：表头 `.scn-matrix thead th / .scn-mrow-h / .scn-mx-corner` 由 `--wide-header` 灰（`#8d8d8d`）改纸色 `#F2EAD6` + 墨字 `#3B3428` + 朱砂下边线 `rgba(138,38,32,.26)`；差异格 `--mx-diff-bg` 由 `--c-scan-note` 30% 土黄改淡墨 `rgba(58,52,44,.13)` + 深墨字 `#2A2418` + 左侧 `inset 2px` 朱砂线。作用域锁 `.scn-matrix`，不动全局 `--wide-header`（`.rdr-ftbl` 两列还把它当刻意灰列用）。实测 30 格中 17 格为 diff，computed 值全部生效。
- **窄屏太阳开关**：`@media (max-width:820px)` 由"10×10 落在山脚"（实为贴 header 底边的淡红小点）改为 `:root.light #header .hdr-sun{display:none!important}`，只留山脊；桌面（>820）太阳仍在 56% 山脊上方。实测：桌面 light 太阳 block `x806 y12 16×16`，390 light 太阳 none + 小山路 block，cyber/dark 隐藏。
- **待确认（竖线风格）**：§3.29 差异格在淡墨底之外加了左侧朱砂竖线（"朱笔点格"），与基线 diff 格只加底色的写法不同。已同时渲染对照：A 豆包原版（底 13% + 左线）/ B 去线只留底 13% / C 去线底 20%，待用户选后再定稿（当前线上为 A）。
- **验证**：`npm run check` smoke 38/38 + token_guard 11/11；三态 / 手机 390 无溢出、0 JS 报错。

### 15. 豆包 B 赛博重制层（Terminal Deck）+ 商务黑宽版条目强调色（23:25 增量）
- **赛博整层替换**：合入豆包 B `给WB-赛博(1).zip` 的 `theme-cyber.css`（§C0–§C18，504 行）于 `style_2_theme.css` 末尾后置覆盖旧赛博；纯 CSS、无位图/零外链；顶栏五色光带改纯渐变（§C18）。`hud-decor.js` 未改（仅版本号差异，沿用 0.8.7c）。
- **WB 补丁（赛博 token 缺口）**：新层 §C0 未定义 `--scn-entry-bg`、`--wide-header` 系，宽版 Codex 条目/矩阵会沿用商务黑蓝灰块；按赛博终端语汇补 `--scn-entry-bg:#0A1211`、矩阵表头暗底薄荷字。
- **商务黑宽版 Codex 强调色补齐**：基线新增 `.scn-hub-node:hover`（Impact 辐射节点）与 `.scn-list-row:hover`（Diagnostic 列表行）→ `border-color:var(--accent-blue); box-shadow:var(--scn-entry-shadow)`，与既有 `.scn-step:hover` / `.scn-build-card:hover` 同一语言；三主题自动取各自强调色（商务黑 #5C97C9 / 素笺 #8A2620 / 赛博 #4EF5C0）。Comparison 矩阵本身为表格行，已有整行 `accent-blue-soft` 悬停底，未加卡片描边。
- **验证**：smoke 38/38 + token_guard 11/11；商务黑/素笺/赛博三态与手机 390 无溢出、0 JS 报错；赛博首页/雷达/图谱/标准 Codex/宽版四类场景截图核对。


### 14. 豆包 A 素笺精修第一批（§3.22–§3.27，22:45 增量）
- **来源**：`SAPFE-交接包(1).zip`（豆包 A，素笺更新版）。逐文件比对上一包：仅 `theme.css` 有变化（+§3.22–§3.27 共 68 行）；`hud-decor.js` 与 4 张 PNG（logo/banner 素笺/赛博）哈希与上一包完全一致；`给WB/01-必读-给WB.md` 无变化。按约定赛博不采用此包内容（本包赛博与在用的一版字节一致，无影响）。
- **§3.22 纸纹**：`:root.light body` 铺两层交叉纤维渐变（0deg/90deg，alpha .017/.013）+ 顶部极淡提亮，`background-attachment:fixed`；顶栏不铺纹（`background-image:none`，同时去掉了 §1 素笺 header 那条渐变底线，与豆包预览计算值一致）。
- **§3.23 压印推广**：`.ckp-zone-title / .panel-title / .rdr-tbl thead th / .all-scn-group-h / .section-tab / .ckp-sbar-txt` 加 `text-shadow: 0 -.4px rgba(27,25,19,.085), 0 .4px rgba(255,255,255,.72)`。
- **§3.24 账簿数字**：原样合入（`font-variant-numeric: tabular-nums` + 背景画格线），但**两个选择器在我方 DOM 均不存在**：`.stat-num` 全库无匹配，`.rdr-tbl td b` 我方表格行内无 `<b>`（仅空态提示 `<b>BP</b>` 会命中）。实测我方主页大读数类名是 `.ckp-dh-big`，把 76% 格线套上去会压到 263 字脚（像删除线），未擅自改名启用，待用户决定是否改线位后映射。
- **§3.25 薄界栏**：雷达表头 `#F2EAD6` 底 + `inset 0 -1px 0 rgba(138,38,32,.20)` 朱砂压边；`td` 边框收到 `rgba(192,177,142,.58)`；偶数行 `rgba(199,183,150,.085)`；Tag Store 分组框 `1px rgba(192,177,142,.72)` + 6px 圆角、组头 `rgba(138,38,32,.20)` 底边（实测 1074 宽无溢出）。
- **§3.26 状态点压饱和**：`.ckp-cap-dots{filter:saturate(.68) contrast(.98)}`。
- **§3.27 朱砂收量**：豆包已撤回实验规则，仅留注释（未启用 `.tone-ink`）。
- **验证**：`npm run check` smoke 38/38 + token_guard 11/11；三态泄漏测试：商务黑 header/body/表头不受影响，赛博 banner/网格/表头不变；素笺桌面与手机 390 零溢出、0 JS 报错。


### 13. 顶栏字号升一档 + 控件统一 30（token）+ Atlas 视图切换放大 + Last scan 抬头着色（22:10 增量）
- **顶栏字号**：Atlas 字与 Radar 字 `--fs-lg`(12) → `--fs-xl`(14)，用现有字号 token，未新增字号档。
- **顶栏控件高度 token 化**：新增 `--ctl-h: 30px`（`style_1.css` 结构区），搜索框 / Atlas 组 / 雷达按钮统一引用；搜索框 27→30、Atlas 组 27→30、雷达按钮由内容撑 27.2 改为显式 30。logo（字标 19 / 容器 36）与主题按钮（27）不放大，只靠 flex 居中与前三件保持同一水平线。三态实测：搜索 / Atlas / 雷达均 `y=11 h=30`，中心线全部 y=26。
- **Atlas 视图 Grid/Graph 胶囊**：`.avs-btn` 字号 `--fs-sm`(10)→`--fs-lg`(12)（实测原为 10，不是 11）；内距 `2px 6px`→`4px 10px`、`min-width 52→58`，胶囊整体由 112×26 → 124×32，thumb 同步 58×24。
- **Last scan 未见特殊样式**：实测 `--fs-lg`(12)、字重 500、Barlow、无字距/无缩放/无 text-transform；"看起来大"是因为它独占 50px 宽（9 个字符，Atlas 27 / Radar 30）、又孤立在 1392 宽卡片里，周围表格/筛选是 10–11px。本次尺寸不动，只做抬头着色。
- **Last scan 抬头（第三版，定稿）**：抬升手法保留宽版 Codex 的精致阴影（`--scn-entry-shadow` 外投影+顶部内高光），底色/边框改回标准 Codex 条目灰：`background: var(--bg-hover)`、`border: var(--border-color)`（不再混强调蓝）。商务黑实测 `#242B34`（与 `.item-card` 同色）、素笺随主题落暖灰，三态与手机 390 无溢出。
- **验证**：`npm run check` smoke 38/38 + token_guard 11/11（基线行号随新增 token 行平移，已刷新）；三态顶栏中心线 y=26 全部齐平、Atlas/雷达 14px、Last scan 12px 不变。


### 12. 双竖线修复 + 顶栏统一 27px（21:40 增量）
- **双竖线（豆包 12-26 交接包 §3.18.1 修复）**：原 `:root.hud:not(.light) .ckp-chip{border-left…}` 是全站规则，把主页每个 chip 也撑出 3px，和容器 `.ckp-tag-chips` 那根叠成双线。新版收窄为 `.all-scn-grid .ckp-chip` 与 `.all-scn .ckp-chip`（Tag Store 内才生效）。实测：主页 chip 左框 1px、容器 3px（一根）；Tag Store 卡片 3px。已合入。
- **顶栏高度统一 27px（基线改动，不跟主题走）**：搜索框 30→27、Atlas 组 29→27、主题按钮 24→27；雷达按钮 27、JSON 按钮 27 本来就是 27。现在 1440 桌面三态下 搜索/Atlas/雷达/主题/JSON 均为 `y=13 h=27`（雷达 y=12 因内部 1px 边框），字标 19px 居中（y=17，中心 26.5）。
- **banner 未换**：豆包新给的 `banner-赛博.png` 是 2368×180 原件，之前内嵌的 4320×159 在 2x 屏实测更锐（拉普拉斯方差 36.3 vs 6.5），故继续用旧的；`logo-*.png` 为备用，我方用文字字标不改。
- **验证**：smoke 38/38 + token_guard 11/11；三态/手机 390 无溢出、0 JS 报错、0 外链。


### 11. 赛博 banner 补回 8 层叠加 + 字标字体内嵌 + 顶栏高度回退（21:20 增量）
- **banner「糊」的根因**：上一版换 §3.12 时只留了底图 1 层，把豆包原有的 8 层叠加（左右压暗、底部渐隐、两团径向光晕、32px 彩虹带、2.5px 白高光线、底色）一并删了；豆包预览清晰正是靠这 8 层「细线」。本次原样补回 9 层，仅把第 1 层位图从外链换成本地 data URI（4320×159，分辨率高于预览的 2368×180）。仍锁 `:root.cyber:not(.light)`。
- **logo 清晰度**：豆包预览用的是 Chakra Petch 700（外链 woff2，Google OFL 开源、9.9KB）。下载后以 `@font-face` data URI 内嵌（零外链），并在 `.logo-word` 字体栈前加 `"Chakra Petch"`（三主题 + 商务黑）。`document.fonts` 实测 `Chakra Petch 700: loaded`。
- **顶栏高度回退**：此前给搜索框与 Atlas 组加的 `height:36px` 撤销，恢复基线原值（搜索 30、Atlas 组 29、雷达 27、主题 24、JSON 27，与豆包预览逐项一致）。logo 仍 36px 容器、字标 19px。
- **验证**：smoke 38/38 + token_guard 11/11；三态顶层背景层数（商务黑 1、素笺 3、赛博 9 组 11 段）符合预期；手机 390 零溢出；0 JS 报错 0 外链。


### 10. 赛博 banner 换成豆包本地内嵌 PNG（21:00 增量）
- **问题**：此前按零外链纪律剔除豆包外链位图，赛博 banner 只剩纯 CSS 渐变自绘光束，压在 53px 顶栏上糊成色带。
- **改法**：豆包 `SAPFE-主题交付.zip` 固化了本地 `banner-赛博.png`（4320×159 @3x，带深底霓虹束）。转成 data URI 内嵌进 `style_2_theme.css` 的 §3.12，替换原渐变自绘；零外链、离线可跑、单文件自包含。仍锁 `:root.cyber:not(.light)`，商务黑零命中。
- **未动**：双竖线 bug 等豆包修复，本轮不改；素笺 banner（SVG 山脊+CSS 太阳）与三套字标维持不变；另三张 PNG（logo-素笺/赛博、banner-素笺）为备用素材不接（我方字标是文字节点、素笺是自适应 DOM 版，更清晰）。
- **验证**：smoke 38/38 + token_guard 11/11；三态两视口 banner 对账通过、sticky 保留、手机 390 零溢出、0 JS 报错、0 外链。


### 9. 豆包 v0.8.18 主题层全量 + banner + 字标（20:22 增量）
- **主题层**：换入豆包 `SAPfe-theme-layer-v0.8.18` 的 `theme.css`（§0/§1/§2/§3.1–§3.20，645 行）。这段补齐上次缺的赛博 45 个自足 token（解决「赛博除主页外全是商务黑」断层），并修掉赛博主页切角/刻度尺/场景卡竖线丢失/彩虹环不立体等验收问题；Radar 表、Codex 详情、Atlas、Tag Store 补齐同一套青描边/发光语汇。
- **我方红线裁剪**（未改豆包设计）：① 剔除 3 处 `media.doubao.com` 外链 banner 图，保留纯 CSS 自绘光束兜底；② 剔除 §3.18.4 两条 `.all-scn-group` 的 padding/border（唯一动几何规则）；③ 不引外链字体 Chakra Petch，字标回退内嵌 Barlow；④ 全部主题规则锁 `:root.cyber/.hud/.light`，商务黑零命中。
- **banner**：接入豆包 `banner-片段-给WB.md` 的 HTML（`<i class="hdr-sun">` + 桌面 1440×53 / 手机 390×45 两套山脊 SVG）+ CSS；`#header` 去掉 `position:relative` 保住我方 sticky 吸顶。素笺山+日轮、赛博霓虹束、商务黑无山无日轮，实测与豆包对账表逐格一致。
- **字标 logo**：商务黑旧 PNG 换成文本字标 `<span class="logo-word">SAPFE</span>`，商务黑补单色基线、素笺朱砂压印、赛博双色渐变+霓虹描边；SVG 墨色用 `var(--text-primary)` 不新增裸值。
- **装饰层**：换入豆包 `hud-decor.js`（`config.text:false`，默认只注入图形、不再有底部 `NEURAL MESH / 0x08F2` 文字行），版本号改回 `0.8.7c`。
- **验证**：smoke 38/38 + token_guard 11/11；三态两视口 banner 对账全过、sticky 保留、四种宽版布局三态宽度一致、手机 390 零溢出、0 JS 报错、0 外链。


### 8. 顶栏元素高度对齐（18:41 增量，基线改动）
- **问题**：商务黑基线下 logo 图 36px、搜索框 30px、Atlas 按钮组 29.2px，虽垂直中心同为 26px（居中），但上下边缘参差，视觉像「不在一条线」。三态实测数值一致，确认是基线属性、非主题层引入。
- **改法**：`.header-search-input` 与 `.category-group` 各补 `height:36px`，与 `.logo-icon` 的 36px 对齐；不动 logo（后续将换新）、不改 header 总高（仍 53px）、不新增 token、不碰主题层。
- **验证**：三态下 logo / 搜索框 / Atlas 组均 `y=8 h=36` 上下齐平，smoke 38/38 + token_guard 11/11 全过。


### 1. 承接 0.8.7b 最终态（27 节增量）
- 0.8.7b 由另一条开发线在 2026-12-25 17:45 至 12-26 00:40 之间迭代 27 批：回退六要素栏修复、模块元数据补齐（`re` 23 条 + `off` 官方全称）、产品体检 A 类修复（文案事故 / 原生弹窗清零 / 分组图标 SVG / 标签体系归位 / 条目卡间距）、手机端「自然适配」、图标与视觉整理（Tag 经典斜角标签、健康环回归并对齐 RA、Module Map 悬停黑底白字、Last scan 三块拉齐）、全站字体统一 Barlow、搜索定位修复（含 IP 条目 49/49）、六要素空态文案统一 + Import 按钮。
- 逐项明细见同包 `CHANGELOG_v0.8.7b.md`。

### 2. 版本号 0.8.7b → 0.8.7c
- `<title>`、build-hash 注释、`APP_VERSION`、`package.json` 的 `version`、`build.py` 输出文件名 `dist/SAPfe_v0.8.7c.html` 同步为 `0.8.7c`。
- 发布到 A086 原分享链接，链接不变；链接内 APP 显示版本号同步为 `0.8.7c`。

### 3. 未改（刻意保持）
- 深色 `:root` 主 token 块与 0.8.7a 逐字节一致（12815 字符，md5 `ee07f16f308ca193e556c9639a3da424`）。
- 浅色 token 与色相、宽版灰例外 `#384555`、Attention 规则池与 3 行封顶、API key 空串、内嵌数据（263 条）均未动。
- 功能与视觉相对 0.8.7b 无任何改动（仅版本号）。

### 5. 六要素空态改版（09:47 增量，版本号沿用 0.8.7c）
- **三行结构**：施工图标（彩色 emoji 🚧，32px、行高 1；原线性 SVG 路障已移除）→ 说明行 `No embedded %s entries` → `Please` + `Import` 按钮同一行。
- **文案**：`noEntriesFor` 去掉 `, please load them though`；新增 `pleaseLoad`（`Please`）；按钮文案复用 `importBtn`。
- **字号统一**：说明行与 `Please` 均 `--fs-xl`（14px）；`Please` 所在容器原未设字号会继承 16px，现已对齐；按钮沿用 `--fs-sm`（10px）既有规范。字体全站 Barlow，无新增字体。
- **留白**：`.empty-state.empty-entries` 上下 padding 60px → 30px/32px；图标与说明行间距 `--sp-4`（16px）；说明行与 `Please + Import` 行间距 `--sp-2`（8px）；`p` 外边距归零，整体高度 163px。
- **覆盖**：OS / MD / TD / BP / RA / IP 六要素空态统一走 `_emptyEntries()`（已实测 PM 六个要素一致：图标 32px、图标→文字 16px、文字→按钮行 8px、文字/Please 均 14px、按钮 10px，0 JS 报错）。
- 改动文件：`src/constants.js`、`src/view/view-assets.js`、`src/view/app-view.js`、`src/css/style_0.css`；深色/浅色 token 未动，裸值仍 11 条。

### 6. 板块标题全大写 + Scan Now 对齐标题（11:25 增量，版本号沿用 0.8.7c）
- **板块标题全大写**：`.ckp-zone-title` 加 `text-transform:uppercase`（一处生效覆盖 5 个板块：RADAR SCAN / MODULE MAP / META STATS / ATTENTION / SCENARIO TAG），字距 `.2px` → `.8px`，字号字重维持 16px / 700；不改 JS 文案，不影响搜索与复制。
- **Scan Now 对齐标题**：`.ckp-ring-txt b` 由 `--display-sm` 18px / `--fw-normal` 500 改为 `--fs-3xl` 16px / `--fw-heading` 700，与板块标题完全一致，解决「Scan Now」比标题大且与「Radar Scan」难区分的问题。
- **实测**：5 个标题 16px / 700 / 0.8px 字距，桌面与手机均无换行、无溢出（Scenario Tag 头行仍 26px 高）；环内两行 16px / 700；0 JS 报错。
- 改动文件：`src/css/style_0.css` 两处；未新增 token、未改颜色，裸值仍 11 条。

### 7. 宽版 Codex 头部不撑宽面板（15:45 增量，版本号沿用 0.8.7c）
- **问题**：导入长 `description` 的 diagnostic 场景（如 `ukm_my_dcds`）时，宽版 Codex 面板被顶部 `.panel-subtitle` 撑到 666px，而 details 区按条目 `fit-content` 只有 532px（条目列表 500px），三区域居中导致条目左右各留白约 83px。
- **修法**：`.detail-panel.wide .panel-header` 加 `width:0;min-width:100%`，复用同面板 `.wcx-meta/.wcx-notes` 已有的「不贡献 fit-content 宽度、又铺满最终面板宽」写法，长副标题在面板内容区内自然折行，不再撑宽面板。零新增 token、零硬编码。
- **实测**：UKM 面板 666→533px，头部与 details 均 532px、条目 500px 左右齐平；swimlane 1100 / hub 925 / matrix 535 四种布局头部与 details 均对齐；手机端 390 零溢出；0 JS 报错，smoke 38/38 + token_guard 11/11。
- 改动文件：`src/css/style_0.css` 一处（P-UI-15 区块内）。

### 4. 已知待办（不属本版）
- 浅色残留低对比（宽版 `scn-mod` 3.54 / `scn-notes-body` 3.68 / `tag-tcode` 3.8；Cockpit 9–10px 小字 4.0–4.4）：用户同意修，排在下一轮。
- 0 值组 2px 色点：用户明确不修。
- 数据层更新：等对方全部数据更新一版后再接。

### 7. 三主题切换（16:47 增量，版本号沿用 0.8.7c）
- **三态循环**：右上角主题按钮（`#themeToggle`）由两态改三态，默认商务黑 `🌙` → 素笺 `☀️`（`.light`）→ 赛博 `⚡`（`.cyber.hud`）→ 商务黑；`localStorage.sapfe-theme` 存 `dark / light / cyber`，刷新记忆。控制器新增 `_readTheme()` / `_applyTheme(state)`，`_bindThemeEvents()` 与 init 共用同一入口。
- **主题来源**：豆包交付 v0.8.8（`theme.css` + `hud-decor.js`），以我方 0.8.7c 为底叠加，不采纳其整页 HTML。
  - `src/css/style_2_theme.css`（新增，经 `_css_map.txt` + `index.template.html` 挂载）：仅取豆包 `theme.css` 的 §1 安全层（纯颜色/背景/阴影/伪元素装饰），§2 结构依赖层（字标/banner DOM）未引入；2 处豆包外链 banner 图层剔除、保留顶栏纯 CSS 渐变光带，零外链、离线可跑。
  - `src/hud-decor.js`（新增，经 `_build_order.txt` 挂在 `main.js` 前）：赛博态注入 6 个 `pointer-events:none` 装饰层，靠 MutationObserver 监听 html class + `sapfe:themechange` 事件自动 refresh，商务黑/素笺不注入、切走主动移除；底部状态行版本号对齐 `0.8.7c`。
- **作用域纪律**：`style_2_theme.css` 每条规则均以 `:root.cyber` / `:root.hud` / `:root.light` 开头，商务黑（无主题 class）零命中、一行不改；素笺/赛博主题内风格化（标题字距 `.15em`、字标字体、赛博等宽数字）按口径放行，不改任何对象位置与尺寸。
- **token_guard 白名单⑤**：`style_2_theme.css` 为外部交付的独立主题皮肤层（整层即颜色定义，与 `:root` 设计 token 同性质），限定单文件豁免，其余文件仍守「只减不增」；裸值基线与实测均 11 条。
- **验证**：`smoke 38/38 + token_guard 11/11`；三态切换、刷新记忆、四种布局（cogi/period_end_closing/material_ledger/strategy_group）三态面板宽度一致、手机 390 三态零溢出、0 JS 报错、0 外链。
- **未做（本轮口径）**：字标与 banner、顶栏行高基线差异、主题自身低对比（豆包 §6.1 / §4 所列）留待合完后一起看。

### 8. 赛博(2) 灯管格栅 + 交互霓虹（2026-12-27 增量，版本号沿用 0.8.7c）
- **来源**：豆包 B `给WB-赛博(2).zip`（`theme.css` §C0–§C19，三层合一单文件）；只取赛博段，替换 `src/css/style_2_theme.css` 第 787 行起的旧 §C0–§C18，末尾 WB 合并补丁（`--scn-entry-bg` 等宽版 Codex token）保留。
- **§C18 顶栏五色带 V3「灯管格栅」**：五色仍为青→紫→洋红→橙→绿，改为满高色带叠 3px 斜纹格栅（`background-blend-mode:multiply`）压暗成工业灯管，顶边一线 10% 高光，两端同底色遮罩保证字标与 Atlas/Radar 可读，下沿渐隐；6 层纯渐变，零外链位图。
- **§C19 交互霓虹（新增）**：静态低光，霓虹只在 hover / 选中时点燃。覆盖主页 Module Map `.ckp-cap`、主页 / Tag Store 场景卡 `.ckp-chip` 与分组 `.ckp-tag-grp`、Atlas Grid `.module-card`、顶栏视图切换 `.title-mode`、Codex 条目卡 `.item-card` 与 IP 药丸 `.ip-partner-pill`。只用 `box-shadow / border-color / background-image`，零几何位移。
- **接入修正**：§C19 的 39 条选择器原写成 `:root.cyber:not(.light), :root.hud:not(.light) SEL{...}`，逗号前半段会无条件命中 `<html>` 根元素导致整页常亮霓虹背景。已规范为 `:root.cyber:not(.light) SEL, :root.hud:not(.light) SEL{...}`；实测赛博态根元素 `background-image:none`、`box-shadow:none`。
- **验证**：smoke 38/38 + token_guard 11/11；三主题浏览器实测（商务黑/素笺顶栏 0 层、零赛博泄漏；赛博顶栏 6 层 + multiply 生效、hover 模块卡霓虹正常点亮）；桌面 1440 与手机 390 零溢出、0 JS 报错。构建哈希 `592d2648`，index MD5 `0e57983a1556ffea308c838fe40b49e7`。
- **交接文档同步**：`docs/index.html`「本次更新」补赛博(2) 一条并把构建哈希由 `d3603a7a` 更新为 `592d2648`；`sapfe-version.txt` 更新为当前 index MD5；新增 `docs/赛博精致化建议_20261227.md`（赛博拟升默认主题的精修清单：主页 vs Atlas 缺角分析 + P0/P1/P2 + 分工边界）；源码包 `SAPfe_src_v0.8.7c.full.tar.gz` 重打。

### 9. 取 A49E 两处改动（2026-12-27 增量，版本号沿用 0.8.7c）
- 来源：`https://a49e6a784153c88bb.app.workbuddy.host`（0.8.7d，构建 `bda28ca0`）。7d 整版不采纳，只取两处：
  1. **新 logo**：`src/view/view-assets.js` 的 `LOGO_IMG` 换为 A49E 版金属铭牌（520×120 RGBA，去暗化、对比更清晰，b64 124828 字符）；尺寸同步 A49E：桌面 18→16px、手机 13→12px（`src/css/style_0.css`）。三主题共用。
  2. **启动页 3 秒**：`launch.html` 的 `MIN_SHOW` 2000→3000（2s→3s）。
- **逐字节核验**：相对上一版线上（`592d2648`），`index.html` 仅以上 logo 图 + 两处尺寸 + build hash 变化，`launch.html` 仅 `MIN_SHOW` 一处字符变化，其余零改动。
- **验证**：smoke 38/38 + token_guard 11/11；桌面 16px / 手机 12px 均小于搜索框 30px，无溢出、0 JS 报错。构建哈希 `fead4613`，index MD5 `0ad5f0456914af27eb6521d1061fa604`。

### 10. 赛博 §C19 对齐 + 去白雾（2026-12-27 增量，版本号沿用 0.8.7c）
- **范围**：只改 `src/css/style_2_theme.css` 的 §C19 一段（102→142 行），商务黑、素笺、基线 CSS 与任何 JS/HTML 业务逻辑零改动；Atlas Graph 与所有 canvas 不动；顶栏 V3 灯管格栅不动。
- **去白雾**：删掉主页 `.ckp-cap:hover` 的两层铺底渐变与 `inset 0 0 26px -6px var(--mc)` 大范围内发光、场景卡 `.ckp-chip:hover` 的斜向铺底渐变；卡底统一压到 `var(--sel-bg-dark)`（`#030807`，接近商务黑纯黑），只留描边 + `inset 3px 0` 左竖条 + 4 层彩色外光晕 + 子元素发光，hover 不再泛白起雾。
- **对齐**：Atlas Grid `.module-card`、Atlas 页签 `.avs-btn` / `.subnav-item` 补齐与主页模块卡一致的 6px 右下切角（`clip-path` + `border-radius:2px`）；`.module-card:hover` .box-shadow 与主页 `.ckp-cap:hover` 逐字同构（模块自身色 `--mc`），补 `.card-label` 与 `.card-badge` 同步发光；页签/分类页签补 hover 与 active 的左竖条 + 外光晕；Codex `.item-card:hover` 补左竖条与深色底。
- **顺手修**：§C19 的 `.ckp-chip.active/.selected` 规则原残留裸 `:root.cyber:not(.light)` 逗号笔误，规范为四段各自带选择器。
- **验证**：smoke 38/38 + token_guard 11/11；浏览器实测主页 `.ckp-cap:hover`、场景卡、Atlas `.module-card:hover` 三者 `background:rgb(3,8,7)`、`background-image:none`、box-shadow 结构一致、均带 6px 切角，0 JS 报错。构建哈希 `aa2ccf12`，index MD5 `f722380e58de773aa80dd27683fb01a5`。

### 11. 赛博 §C19 去白雾不减霓虹（2026-12-27 增量，版本号沿用 0.8.7c）
- **问题**：§10 补 6px 右下切角（`clip-path`）后，`box-shadow` 外光晕整圈被裁掉，同时删掉了内发光，导致主页/Atlas hover 只剩描边＋左竖条，观感接近商务黑、丢失「丰富霓虹」。
- **根因**：`clip-path` 会裁掉元素盒外的 `box-shadow` 外发光；白雾（铺底半透明渐变＋大面积内发光）与霓虹并非必须捆绑。
- **修法**（仍只改 §C19 一段）：外光晕改用 `filter: drop-shadow()` 三层沿切角轮廓投射（6px/18px/40px，含紫 `#7B5BFF` 混色边，不被 clip-path 裁）；内发光改为贴边衰减 `inset 0 0 28px -4px color-mix(--mc 72%)`（不铺满卡面、不发白）；卡底仍压 `var(--sel-bg-dark)`（#030807）。主页 `.ckp-cap`、Atlas `.module-card`、场景卡 `.ckp-chip`、Codex `.item-card`、Atlas 页签统一此口径，transition 补 `filter .18s`。
- **验证**：smoke 38/38 + token_guard 11/11；放大实拍 FI 卡彩色外光晕沿切角清晰扩散、卡底干净不发黑泛白、左竖条与切角完整；0 JS 报错。构建哈希 `f0d37a1b`，index MD5 `b2a902aab45421c58d29606e071eb9a3`。

### 12. 赛博 §C20 放开尺度·赛博终端氛围强化（2026-12-27 增量，版本号沿用 0.8.7c）
- **范围**：只追加 `src/css/style_2_theme.css` 的 §C20 一段（后置覆盖，§C0–§C19 一行不动），商务黑、素笺、基线 CSS 与任何 JS/HTML 业务逻辑零改动；Atlas Graph 与所有 canvas 不动。
- **定位**：丰富霓虹 / 放开尺度版，赛博优先辨识度、不向商务收敛。分层口径：面板 .ckp-zone 保留 L 角标 + 左侧高压管线（§C3）并加微光；卡片级（业务卡片 / Codex 条目 / 页签 / 浮层）统一 6px 右下切角 + 稳定低强度青轮廓辉光；hover 沿用 §C19 模块色霓虹，选中态用"实线常亮 + 常亮角标"与 hover 区分。
- **落地条目**：(1) body 叠加内联 SVG 灰度噪点 + 抬高扫描纹/24px 竖轨/288px 导引与画布点阵透明度，CRT 噪点+细网格肉眼可感知；(2) 卡片统一 6px 右下切角 + 静态青轮廓辉光；(3) 分割线/刻度线荧光青 + 柔和外发光、面板角标与边缘微光；(4) §C18 V3 灯管格栅强化通透发光、两端遮罩减弱但保住按钮可读；(5) `.tag-tcode`/`.tag-table`/`.step-num` 静态 RGB 红青故障偏移、hover 加强，正文不加；(7) 已有 active 态（场景卡/页签/顶栏切换）改实线常亮 + 常亮角标，与 hover 临时扩散光区分（三类核心卡 DOM 无选中态，不动 JS 故不加）；(8) body::after 慢速横向 CRT 扫描线动画 14s/轮线性下移、无频闪，支持 prefers-reduced-motion；(9) 全局滚动条 + tooltip/toast/select/scanner-modal/loader-modal 统一 HUD 荧光边线 + 切角。
- **硬性约束**：FI 红 / CO 蓝等模块业务色（--mc）始终优先、静态青轮廓只作低强度底不覆盖标识色；正文对比度保持；管线描边、边角电光本轮不开发。
- **验证**：smoke 38/38 + token_guard 11/11；浏览器实测噪点 1 层、扫描线 cyber-crt-scan 14s、主页/Atlas 卡片 6px 切角、Tcode 故障 KA01 生效；hover 三处（主页 FI 红 / 场景 CO 蓝 / Atlas PP 紫）模块色霓虹保留、卡底 rgb(3,8,7) 无白雾；商务黑/素笺噪点 0 层、扫描线 none、零赛博泄漏；桌面 1440 与手机 390 零溢出、0 JS 报错。构建哈希 `347aab68`，index MD5 `$MD5`。

### 13. 赛博 §C20 移除废土锈斑层，只留战损（2026-12-27 增量，版本号沿用 0.8.7c）
- **范围**：只改 `src/css/style_2_theme.css` 的 §C12/§C13/§C14 注释与 `::after` 锈斑规则，商务黑、素笺、基线 CSS 与任何 JS/HTML 业务逻辑零改动；Atlas Graph 集成点数字 JS 修复仍按报备未执行。
- **定位**：用户明确「只要战损、不要废土、不要太多元素」。此前战损（真切角 + 细划痕）与废土（边沿橙褐锈斑氧化 `rgba(186,96,40,…)`）混在一起，锈斑铺在 `.ckp-cap` / `.ckp-chip` / `.ckp-zone` / `.module-card` / `.detail-panel` / `.radar-view` / `.atlas-graph-wrap` 等全部卡片边沿，数量一多即泛黄。
- **改动**：清空全部锈斑 radial-gradient 层；`.ckp-zone` / `.ckp-tagtags` / `.detail-panel` 的 `::after` 只留细划痕 SVG；`.module-card` / `.radar-view` / `.atlas-graph-wrap` / `.ckp-cap` / `.ckp-chip` 的 `::after` 设 `content:none;background:none`；真切角（§C14 全部 `clip-path` + `drop-shadow`）、划痕 SVG、霓虹、管线均不动。
- **验证**：smoke 38/38 + token_guard 11/11；构建哈希 `78595b68`，index MD5 `814b236b9cc217a0eb73374bf801c729`；主页实测黄色锈斑清空、切角与划痕保留。

### 14. 赛博 §C20 移除细划痕，只留真切角（2026-12-27 增量，版本号沿用 0.8.7c）
- **范围**：只改 `src/css/style_2_theme.css` 的 §C12/§C13/§C14 注释与 `::after` 划痕规则，商务黑、素笺、基线 CSS 与任何 JS/HTML 业务逻辑零改动；Atlas Graph 集成点数字 JS 修复仍按报备未执行。铆钉/崩口锯齿/裂纹/掉漆均未加（用户看过对比图后否掉）。
- **定位**：用户明确「划痕没什么必要，都是在同一个地方画」，且上一轮仅出对比图未落地，线上仍残留 3 处细划痕 SVG（`d8b98a`，位于 `.ckp-zone` / `.ckp-tagtags` / `.detail-panel` 的 `::after`）。
- **改动**：把上述 3 处 `::after` 连同全站其余 `::after` 一律设 `content:none!important;background:none!important`；细划痕 SVG 全部清空，真切角（§C14 全部 `clip-path` + `drop-shadow`）、霓虹、管线均不动。至此战损层只剩「真切角」一种元素，无锈斑、无划痕、无废土。
- **验证**：smoke 38/38 + token_guard 11/11；构建哈希 `bfdd5eee`，index MD5 `62987d233ab72759b7b7ba3c17f71192`；源码 `d8b98a` 0 命中。

### 15. 赛博 §C11 去掉四角 L 角标/电光点 + 启动页签名（2026-12-27 增量，版本号沿用 0.8.7c）
- **范围**：只改 `src/css/style_2_theme.css` §C11 `::before`（赛博段）与 `launch.html` 签名文本，商务黑、素笺、基线 CSS 与任何 JS/HTML 业务逻辑零改动；Atlas Graph 集成点数字 JS 修复仍按报备未执行。
- **定位**：用户指出主页各板块右下角切角斜边内侧残留一横一竖两条白线。根因是 §C11 `::before` 的四角 L 角标（`#E4FFF5` 18px）+ 四角电光点画在原矩形顶点，与 §C14 真切角 `clip-path` 未对齐，切角后残留短白线。
- **改动**：按方案 A 移除 §C11 `::before` 的 8 条电光 radial-gradient 与 8 条 L 角标 linear-gradient，只保留左缘竖管线（1px 白亮芯 + 2px 青描边 + 14px 接头刻度 + 外晕）；`launch.html` 签名 `by Max` → `by Max & Vizec`（Barlow 700、16px、字距 2px、`#FDE047` 不变）。
- **验证**：smoke 38/38 + token_guard 11/11；构建哈希 `244ecc5e`，index MD5 `6ab1041f2e48cf6a168fa5971fd1481b`；右下角白线清空、左缘管线保留。

### 16. 启动页签名字间距改回 normal（2026-12-27 增量，版本号沿用 0.8.7c）
- **范围**：只改 `launch.html` 的 `.tag` 一条 `letter-spacing:2px` → `normal`，其余样式（Barlow 700 / 16px / `#FDE047` / 位置 / 动画）与所有 CSS/JS/HTML 业务逻辑零改动。
- **定位**：用户对比 0/1/2px 三档后选 `normal`。此前 `2px` 偏展示感，`normal` 即 CSS 默认（等同 0），签名更收敛。
- **验证**：smoke 38/38 + token_guard 11/11；构建哈希 `244ecc5e`（index 未变），launch.html MD5 `02c998c848009dace08d489d6ec2635a`。

### 17. 启动页补 favicon（2026-12-27 增量，版本号沿用 0.8.7c）
- **范围**：只改 `launch.html` 的 `<head>` 一行，加与主页同款 favicon（蓝底 SF 的 SVG data-URI）；`dist/index.html` 未变（md5 仍 `6ab1041f2e48cf6a168fa5971fd1481b`，构建 `244ecc5e`）。
- **定位**：GitHub Pages 打开时浏览器标签页左上角显示默认空白图标（像文件夹）。原因：`launch.html` 和根跳转页都没有设置 favicon，只有主页面有。
- **验证**：smoke 38/38 + token_guard 11/11；`dist/launch.html` md5 `1874436532f32fee586278de7a55fbd9`；线上 launch.html 已含 `rel="icon"`。
