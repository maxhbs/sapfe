# CHANGELOG · v0.8.7d

- 版本：`0.8.7d`（接 A086 线上 `0.8.7c` 最终态，只换 logo，发布到我方 A49E 原分享链接）
- 发布时间：2026-12-27 GMT+8
- 构建哈希（`<meta name="build">`）：`bda28ca05bfab7b42884c2ea9358dd7d`（短 `bda28ca0`）
- 成品 MD5：`54c518363d79ad56a8a7db7bd7809ef6`
- 基线：A086 线上 `0.8.7c` 最新单文件（build `592d26481fc106af5dc00b32141a0bb4`，成品 MD5 `0e57983a1556ffea308c838fe40b49e7`）。该基线已含素笺精修 §3.22–§3.24、豆包 B「Terminal Deck v1.0」赛博重制层与三主题共用金属铭牌字标；比早先归档的 `0.8.7c` 源码包（build `cc3a3123`）更新，故本版以线上成品为唯一基线。
- **改动范围声明**：本版**只动了顶栏 logo**，其余全部为 `0.8.7c` 源代码，逐字节沿用；无功能、无主题、无数据结构、无文案变更。

## 本版改动

### 1. 顶栏跨主题单 logo：换成提亮 A 档工业金属装甲 SAPFE（唯一改动）
- **用户口径**：「不换 Barlow，就用刚才提亮的 A 选项；logo 再往下缩小一点；其他所有都是 7c 的源代码」。
- **造型来源**：沿用 0.8.7c 的斜切装甲 SAPFE 字母造型（非 Barlow）。以豆包 805 金属铭牌为造型基准，重做表面：冷枪灰厚钢板主体、干净倒角高光勾轮廓、E 上一小块装甲蓝涂装、少量暗红点缀、轻微旧化；去掉微小铆钉/螺栓与细碎划痕，无发光、无霓虹，PBR 金属材质，真透明通道 PNG。
- **提亮 A 档**：中性枪灰中间调 gamma 0.82 提亮（中位 V 98→115），蓝/红涂装几乎不动（gamma 0.93），高光不爆（p95 206）。目的：解决原版在商务黑/赛博暗顶栏上偏闷、与素笺又需兼顾的问题，三主题亮度层级统一；18px 下字形锐利、无白边。
- **三主题共用一张**：`const LOGO_IMG` 全站单一数据源，商务黑 / 素笺 / 赛博三态用同一张透明 PNG，不做主题级滤镜或换图；`<img class="logo-img">` 显示不变。
- **尺寸收小一档**：`.logo-icon img.logo-img` 桌面 `18px → 16px`（宽 78→69.3px）、手机 `13px → 12px`（`@media (max-width:768px)`）；顶栏容器 36px 不变，更贴合 27px 控件节奏、不抢搜索框。
- **残留清理**：删去文件内已无调用的旧蓝底 250×120 logo 字符串（`Z` 改为直接引用 `LOGO_IMG`），消除两份不同 logo 数据；同步更新 `LOGO_IMG` 上方注释描述。
- **版本号**：`<title>`、`build-hash` 注释、`APP_VERSION`、`hud-decor.js` 头与 `VERSION`、`SESSION` 状态行共 6 处 `0.8.7c → 0.8.7d`；注释中「hud-decor.js 未改（沿用 0.8.7c）」为历史沿革说明，保留原样。
- **缓存**：`<meta name="build">` 与移动端自刷 `var h` 重算为新内容哈希，确保 webview 刷新到新 logo。

## 验证
- **差异核对（关键）**：把 `0.8.7d` 与基线 `0.8.7c` 归一化（抹去 PNG base64、build 哈希、版本号、logo 高度与注释）后逐字节比对——`1412671 == 1412671`，**完全一致**，证实除 logo 与版本号外零改动。
- **深色主 token**：10 个 `:root` 块逐块比对与 0.8.7c 完全一致；深色主 `:root`（12899 字符、md5 `d9519cbe`）未动，浅色 `:root.light` 与赛博 `:root.cyber/.hud` 未动。
- **三主题实景**：商务黑 / 素笺 / 赛博切换正常，顶栏 logo 全部生效（显示 16px、宽 69.3px），边缘干净无白边、无残余色块，16px 下字形与倒角高光可辨。
- **离线自包含**：单文件 HTML，零外链，PNG 以 base64 内嵌。

## 状态
- 已合并上线，随 CHANGELOG 与源码包一并推送覆盖我方 A49E 原分享链接（`?sharecode=FZDCMZOPZK` 不变）。

## 增量：启动页回归 + 时长 2s → 3s（2026-12-27 13:00 GMT+8）
- **背景**：0.8.7d 首发沿用的 `launch.html` 是 0.8.7b 蓝底 250×120 旧启动页，且分享链接根路径直接进主界面，用户在 7c 看到的启动页消失。
- **对齐 7c 启动页**：`launch.html` 整体替换为 A086 7c 的暗紫底 C 霓虹战损海报版（185841B，横屏 1440×900 + 竖屏 780×1688 双图，彩虹加载条，`by Max` 黄字，内嵌 Barlow 400），与 7c 视觉一致。
- **时长**：`MIN_SHOW` 由 `2000` → `3000`（最少展示 3 秒后读 `sapfe-version.txt` 跳 `index.html?...`）。
- **首次进入引导**：`index.html` `<head>` 顶部加一段极简脚本，无 `boot=1` 时 `location.replace('launch.html?'+location.search)`；`launch.html` 跳回 `index.html` 时继承 `boot=1`，从而不重复播放、不循环；`boot` 参数仅用于防重播，不影响任何功能。
- **哈希**：`<meta name="build">` 与 `var h` 同步为 `bda28ca0` / `bda28ca05bfab7b42884c2ea9358dd7d`，`sapfe-version.txt` 同步更新，确保移动端 webview 刷新到新版。
- **验证**：本地实测导航链 `0.04s launch.html → 3.06s index.html`，无二次回跳；启动页与 7c 截图一致；归一化比对证实主 HTML 仅启动页引导 + 哈希变动，10 个 `:root` token 块逐块一致，深色主 `:root`（12899 字符、md5 `d9519cbe`）未动。
- **成品 MD5**：`54c518363d79ad56a8a7db7bd7809ef6`；**build**：`bda28ca05bfab7b42884c2ea9358dd7d`。

## 增量：基线对齐 A086 最新 + 赛博条目命中/悬停框统一（2026-12-28 GMT+8）
- **基线覆盖**：7D 工作副本整体换成 A086 最新代码（build `0ced3272`，`src_new.tar.gz` 全套源码 + 成品），`python3 build.py` 可 100% 复现。工业金属装甲 logo（b64 md5 `0f92b58cb0`）、桌面 16px / 手机 12px 尺寸均已在新代码内，无需再套。
- **启动页**：改用新代码原样 `launch.html`——进入后点鼠标/触摸/按键立即进主页，否则 10 秒自动进；撤除旧 7D 的 `boot=1` 引导脚本与 3 秒版 `launch.html`（与新机制冲突）。
- **仅升版本号**：`<title>`、`build-hash` 注释、`APP_VERSION`、`hud-decor.js` 头、`VERSION`、`SESSION` 共 6 处 `0.8.7c → 0.8.7d`；`<meta name="build">` 与 `var h` 重算。
- **赛博条目反馈统一（§C21，唯一一处样式改动）**：只改 `src/css/style_2_theme.css` 赛博段末尾追加的 §C21，全部锁 `:root.cyber:not(.light)` / `:root.hud:not(.light)`，用变量收口、可复用：
  - ① 命中框 `.search-hit` 统一为 `2px 薄荷绿外框 + 薄荷绿18%底`（`--cyber-hit-*`），压过 §C20 第 2 条的静态 inset 内描边，使标准 Codex `.item-card`、RA `.ra-report-item`、宽版 `.scn-step`/`.scn-list-row`/`.scn-hub-node` 命中态一致；
  - ② 条目悬停统一为 `1px 环 + 两层外光 16px@40% / 34px@18%`（`--cyber-entry-hover-*`，业务色 `--c` 优先、兜底薄荷绿，无内晕），合并选择器覆盖上述五类条目。
  - 明确不做：切角（战损、留待后续单独处理）、侧边竖条、选中态角标；不动 JS、业务色、功能逻辑、商务黑、素笺、深色主 `:root`；战损切角、CRT 噪点/扫描线、故障偏移、模块色霓虹、启动页全部保留。
- **验证**：`smoke 40/40 PASS`；Playwright 实测五类条目命中框与悬停框计算样式完全一致；归一化比对证实除版本号、2 处 hash 与 §C21 外与 A086 基线逐字节一致；深色主 `:root`（116 字符、md5 `00e000de`）未动；商务黑/素笺零命中。
- **成品 MD5**：`0e4121a59eaec55f595ea4b2b09f6cbb`；**build**：`f644ae23cf4ba8411fd4d0a46563b1f0`。

## 增量：战损切角分档统一（§C22，2026-12-28 GMT+8）
- **落点**：仅在 `src/css/style_2_theme.css` 赛博段末尾追加 §C22，后置覆盖 §C20 第 14 条（不动原规则），参数集中在 `--cyber-cut-*` 变量，改一次全档生效。
- **卡片两档**：模块/场景档（`.ckp-cap` / `.ckp-chip` / `.module-card`）统一 8px 右下；条目档（`.item-card` / `.ra-report-item` / `.scn-step` / `.scn-list-row` / `.scn-hub-node`）统一 6px 右下，不按条目高度区分，并补齐原无切角的 RA / 宽版步骤卡。
- **面板级收小**：右上大崩边 40 → 22，右下 16~40 → 16~22（`.ckp-zone` 右上22/右下16、`.ckp-tagtags` 与 `.detail-panel` 右下22、`.radar-view` 右下16、`.atlas-graph-wrap` 右上22/右下16），上下有别但不再过大。
- **明确不动**：左缘竖管线、CRT 噪点/扫描线、故障偏移、模块色霓虹、选中态光晕、命中框/悬停框（§C21）、JS、业务色、功能逻辑、商务黑、素笺、深色主 `:root`。
- **验证**：`smoke 40/40 PASS`；Playwright 实测 13 类元素切角生效值与分档一致；其余基线零改动。
- **成品 MD5**：`8d80e4b7e078e9a82728356396877dd7`；**build**：`5655dbbbc391a1a82861143ce0b26085`。

## 增量：战损差异化错落分布（§C23，2026-12-28 GMT+8）
- **落点**：仅在 `src/css/style_2_theme.css` 赛博段末尾追加 §C23，后置覆盖 §C20/§C22，复用已清空的 `::before`（左缘竖管线）/ `::after` 与 `clip-path`，不动基线 / JS。
- **口径**：不做全站统一贴花，按每块面板空间余量各挑一种、各放一处：
  - A 断一格：左缘竖管线普遍铺，但断口按面板错开（Module Map 30%、Meta Stats 55%、Attention 68%、Scenario Tag 24%），不排成一条线；
  - 铆钉（3 颗螺柱点）：Module Map 左下（下方不打紧）；
  - 两级阶梯坡口：Meta Stats 右上（下方挤，只试上面，覆写 §C22 单斜切）；
  - 细划痕（2 道斜痕）：Attention 右下；
  - C 单角 L 形荧光角标：Scenario Tag 右上（该处无切角，不与切角冲突）；
  - Radar Scan 透明无框特例排除。
- **验证**：`smoke 40/40 PASS`；Playwright 实测四面板 `::after` 内容/背景/边框、两级阶梯 `clip-path`、四段断口 mask 全部生效且 Radar Scan 保持无战损；深色主 `:root`（md5 `00e000de`）未动，商务黑/素笺零命中。
- **成品 MD5**：`f5e54e3a6c65e633c5fb6415bafab526`；**build**：`ecb99bd435af579607ddc0cf30d22ad0`。

## 增量：切角大收 + 特色战损加强（§C24，2026-12-28 GMT+8）
- **口径改变**：全站赛博切角几乎全收，只在主页面板留两处；后置覆盖 §C20/§C22/§C23 的 clip-path，不动 .hud-chrome::before 伪元素四角刻线、A 断一格、C 单角 L 角标、CRT、霓虹、基线 / JS。
- **切角只留两处**：Meta Stats（`.ckp-datahealth`）右上加大到 40px、右下不切；Scenario Tag（`.ckp-tagtags`）右下 16px。Attention、Module Map、Radar Scan 及所有条目 / 模块 / 场景卡（`.ckp-cap`/`.ckp-chip`/`.module-card`/`.item-card`/`.ra-report-item`/`.scn-step`/`.scn-list-row`/`.scn-hub-node`）与详情/雷达/Atlas 面板一律 `clip-path:none`。
- **特色战损加强**：Module Map 左下铆钉由 2.4px 三点加粗到 3px 带金属高光环（3 颗）；Attention 右下划痕由 2 道加到 3 道、更亮更长（84×38px）。
- **验证**：`smoke 40/40 PASS`；Playwright 实测两处切角、其余 13 类元素 clip-path:none、两处特色 ::after 生效；深色主 `:root`（md5 `00e000de`）未动，商务黑/素笺零命中。
- **成品 MD5**：`f6605627cdbd3aa475f85a1d53b84cf4`；**build**：`f831ad3642cf55eccbfa03038b957bec`。

## 增量：切角重排 + 划痕移位 + 宽版悬停补齐 + 启动页防滑动跳过（§C25，2026-12-28 GMT+8）
- **启动页**：`launch.html` 去掉 `touchend` 监听，避免手指滑动抬起即误触发进主页；保留 `click` / `Enter`·`Space` 与 10 秒自动进。实测滑动仍停 launch、点击/触摸进 index。
- **条目悬停补齐（§C21 选择器）**：宽版 create 布局的 `.scn-build-card`（34 个）此前未进 §C21 合并选择器，只吃基线钢蓝描边、hover 无光晕；补入后与 `.item-card` / `.ra-report-item` / `.scn-step` / `.scn-list-row` / `.scn-hub-node` 六类 hover 计算样式完全一致（1px 环 + 两层外光 16px@40% / 34px@18%）。
- **切角重排（§C25，后置覆盖 §C24）**：Meta Stats 右上改回两级阶梯切角（48px 宽 / 20px 高，覆写 §C24 的平切）；Attention 右上普通平切角 32px（与 Meta 约 3:2），撤掉原右下划痕；Scenario Tag 右下不切角（避让全屏按钮）、右上放 4 道角度/长度错开的不平行划痕，并与 §C23 的 C 单角 L 角标合入同一 `::after` 保留。
- **验证**：`smoke 40/40 PASS`；Playwright 实测切角/划痕/铆钉生效、`.scn-step` 与 `.scn-build-card` hover 逐项一致、启动页滑动不跳过；深色主 `:root`（md5 `00e000de`）未动，商务黑/素笺零命中。
- **成品 MD5**：`adb5c6fbe850ab4240fbcaae005a4fb3`；**build**：`7ad7b76ddc7e0f31adb7687c7735cbde`。

## 增量：Scenario Tag 左上角小方块串位修复（§C25 补正，2026-12-28 GMT+8）
- **现象**：主页 Scenario Tag 左上角出现一个 14×14 的「框起来的小正方形」，而右上 4 道划痕看不见。
- **根因**：§C23 的 `.ckp-tagtags::after` 遗留 `right:0;top:0;width:14px;height:14px` 与 `border-top/right:2px`；§C25 把 `::after` 重写为铺满面板（`inset:0!important` + 6 条渐变含 C 角标与 4 道划痕）时未清掉遗留的宽高与边框，导致盒子仍锁在 14×14 且被 `inset:0` 的 `left:0` 拉到左上角，形成小正方形框，同时把右上划痕裁没。
- **修复**：只改 `src/css/style_2_theme.css` §C25 的 `.ckp-tagtags::after` 一条规则，补 `width:auto!important;height:auto!important;border:0!important`；左上角小方块消失，右上 C 单角 L 角标 + 4 道不平行划痕正确显示。不动基线 / JS / 深色主 `:root` / 商务黑 / 素笺。
- **复核**：启动页 `launch.html` 实测滑动不误进、点击/触摸立即进、10 秒自动进；切角口径（Meta Stats 右上两级阶梯 48px、Attention 右上平切 32px、Scenario Tag 无切角、其余面板与卡片无切角）全部保持不变；`smoke 40/40 PASS`。
- **成品 MD5**：`20a2b5ee979abbaa6efb260311383f1c`；**build**：`20a2b5ee979abbaa6efb260311383f1c`（8 位短哈希 `20a2b5ee`）。

## 增量：切角/铆钉对调 + 启动页分享链接引导（§C26，2026-12-28 GMT+8）
- **切角/铆钉对调（§C26，后置覆盖 §C25，只改 `style_2_theme.css` 赛博段）**：
  - Meta Stats（`.ckp-datahealth`）右上收掉阶梯切角（`clip-path:none`），改放 **3 颗带金属高光环铆钉**（复用 Module Map 铆钉语汇，右上 `top:11px;right:14px`，补 `left:auto;bottom:auto;border:0` 避开基线 `.ckp-zone::after` 的 `left/bottom/border` 继承）；
  - Attention（`.ckp-attention`）右上改为**两级阶梯切角**（48px 宽 / 20px 高，从 Meta Stats 移来，覆写 §C25 的 32px 平切）；
  - Scenario Tag 划痕 + C 角标、Module Map 左下铆钉、其余面板与所有条目/模块/场景卡无切角，一律保持。
- **启动页根因与修复**：分享链接根路径 `/?sharecode=...` 此前直接返回主应用 `index.html`，从不经过 `launch.html`，用户看到的「一瞬间」是 `index.html` 首屏占位 logo 一闪。现给 `index.html` `<head>` 加引导：URL 带 `sharecode` 且无 `boot` 时 `location.replace('launch.html?'+参数&boot=1)`；`launch.html` 跳回时带 `boot=1` 与 `_=hash`，不循环；裸 `index.html`（自检）直进主界面。
- **启动页防穿透**：`launch.html` 的 `enter()` 加 700ms 保护窗，忽略打开链接那一下穿透的点击/按键；之后点鼠标/触摸/按键立即进，否则 10 秒自动进；`boot=1` 透传防循环。
- **验证**：`smoke 40/40 PASS`；Playwright 实测分享链接首次进停在 launch.html、700ms 内穿透点击被拦、保护窗后点击进 `index.html?boot=1` 无循环；Meta Stats 右上 3 铆钉（left/bottom 归位）、Attention 右上两级阶梯、Scenario Tag/Module Map 保持；深色主 `:root`（md5 `00e000de`）未动，商务黑/素笺/JS/业务色/功能逻辑零改动。
- **成品 MD5**：`4bdcd3db64454ac1cbe3836941c768dc`；**build**：`4bdcd3db64454ac1cbe3836941c768dc`（8 位短哈希 `4bdcd3db`）。

## 增量：Meta Stats 铆钉改斜排 2 颗（§C26 微调，2026-12-28 GMT+8）
- **原因**：Meta Stats 右上原先横排 3 颗铆钉，与 Module Map 左下横排 3 颗方向、数量完全一样，撞车。
- **改动**：只改 `style_2_theme.css` §C26 的 `.ckp-datahealth::after` 一条规则——Meta Stats 右上改 **2 颗沿右上→左下对角线斜排**（`right:12px;top:9px;44×38`，两颗中心 `(36px,7px)` 与 `(8px,31px)`，复用带金属高光环铆钉语汇）；Module Map 左下保持**横排 3 颗**不变。方向与数量双向错开。
- **验证**：`smoke 40/40 PASS`；Playwright 实测两处铆钉排布；深色主 `:root`（md5 `00e000de`）、商务黑、素笺、JS、业务色、功能逻辑零改动。
- **build**：`944403f7840f45eabeba3d96765b0379`（8 位短哈希 `944403f7`）。

## 增量：Meta Stats 铆钉改向左上→右下斜排 + 清 L 形边框（§C26 微调，2026-12-28 GMT+8）
- **原因**：上一版斜排方向为右上→左下（与用户要的切角同向「左上→右下」相反），且 `::after` 继承了基线 `.ckp-zone::after` 的 `border-bottom/left:1px`，在铆钉旁画出一个 L 形线。
- **改动**：只改 `style_2_theme.css` §C26 的 `.ckp-datahealth::after` 一条规则——补 `border:0!important` 清掉 L 形边框；两颗铆钉改为沿左上→右下对角（`(7px,7px)` 与 `(23px,23px)`，容器 `32×32`），距离收紧；Module Map 左下横排 3 颗不变。
- **验证**：`smoke 40/40 PASS`；Playwright 实测无 L 形边框、两颗斜排方向与间距；深色主 `:root`（md5 `00e000de`）、商务黑、素笺、JS、业务色、功能逻辑零改动。
- **build**：`f57e58cca790630285b380109e9421f3`（8 位短哈希 `f57e58cc`）。

## 增量：替换跨主题顶栏 logo（2026-12-28 GMT+8）
- **新 logo 来源**：用户提供的纯白底无水印「SAPFE」工业金属装甲字标（`3168×736`），经纯白底连通域精确抠成真透明通道、清除右下角「豆包 AI 生成」水印（先裁字标 `55,61 → 3126,690` 再补透明边，彻底排除 y≥691 的水印带）、保留 P 方孔 / A 三角 / S·E 开口通透与 E 铆钉高光，等比缩放为 `1040×240` 透明 PNG（约 264KB，4.33:1，与旧版 520×120 同比例、2 倍分辨率）。
- **替换**：`index.html` 内嵌 `const LOGO_IMG` 的 base64 由旧 520×120（124828 字符）替换为新 1040×240（360380 字符），三主题共用同一张；显示尺寸规则不变（桌面 16px / 手机 12px 高，宽按比例自适应：桌面 69×16、手机 52×12）。不动任何基线 / JS / 主题 CSS / 深色主 `:root` / 业务色 / 功能逻辑。
- **效果**：笔画更粗、高光更亮、蓝红点缀更醒目，缩到 16px 时清晰度较旧版高一档；深浅底（商务黑 / 赛博 / 素笺）均可读，无白边、无灰边、无水印。
- **验证**：`smoke 40/40 PASS`；Playwright 实测三主题与手机端 `naturalWidth=1040, naturalHeight=240`、`complete=true`、零 JS 报错；深色主 `:root`（md5 `00e000de`）未动。
- **build**：`4507dc9b07e8ca93fd85ae53777e06eb`（8 位短哈希 `4507dc9b`）。

## 增量：切到新 PM 7e 源码基线（仍名 7d）+ Atlas 卡片淡出提深（2026-12-29 GMT+8）
- **基线说明（避免版本重名）**：本线仍叫 `0.8.7d`，但代码基线整体换用新 PM 线上 `0.8.7e` 拆分源码包（线上 build `29938f88`、成品 MD5 `0d47c478a9ce5f419c7f82b8709ff765`，`python3 build.py` 100% 字节级复现），只把 `build.py` / `package.json` / `src/constants.js` / `src/hud-decor.js` / `index.template.html` 中的版本字面量改回 `0.8.7d`；旧 A49E 7d 线到此为止不再维护，新 PM 7e 线保持 `0.8.7e`。
- **Atlas 默认 23 模块核查结论**：属于三主题共用的 JS 控制器行为，非主题 CSS——`src/controller/app-controller.js` 中 `activeCategories` 默认由 `new Set(["core5"])` 改为 `new Set(k)`（构造器 25、`_toggleAtlasGraph` 192、`toggleAtlasExpand` 245、`_bindHeaderEvents` 465 四处），配合 `src/constants.js:230` 的 `k = ["core5","finance","logistics","industry","cloud"]` 并集去重即 23 模块；`src/css/style_0.css` 与 `src/css/style_2_theme.css` 中 `activeCategories` / `core5` 均 0 命中。`toggleCategory("all")` 内 `new Set(["core5"])` 是全选后再点收回到 Core 5 的切换逻辑，不影响默认。
- **Atlas 选中模块时无集成点卡片淡出提深**：`src/css/style_0.css:7` 的 `.module-card.dimmed` 透明度由 `opacity:.15` 调到 `opacity:.35`（约 2.3 倍），解决「淡到几乎看不见」；仅改这一处，`transform:scale(.92)` / `z-index:1` / 边框 / 连线透明度均不动，仍明显淡于常态（1.0）但文字与位置可读。
- **改动层级**：基线交互样式，三主题（商务黑 / 素笺 / 赛博）一致生效；`style_2_theme.css` 对 `.dimmed` 为 0 覆盖，深色主 `:root`、主题 CSS、业务色、JS 逻辑零改动。
- **验证**：`npm run check` → `smoke 40/40 PASS`、`token_guard 11/11 PASS`（裸值只减不增）。
- **成品 MD5**：`9aaaeeb9cd3deaf909042c4b868b054d`；**build**：`eebe3d25`（`<meta name="build">` 同步）。

## 增量：ESC / F3 快捷键（基线 JS）+ 手机适配待办登记（2026-12-29 GMT+8）
- **ESC = 关闭箭头**：在 `_bindSearchHotkey()` 的 `keydown` 中扩展 `Escape`，按「最上层带关闭箭头浮层优先」依次处理：① `#loaderOverlay.active` → 点 `#loaderCloseBtn`（走 `close()`，清暂存与输入）；② `#scannerOverlay.active` → 点 `#rdrScanClose`（同步 `S.scanOpen=false`）；③ `#detailPanel.open` → `closePanel()`（标准 Codex 与宽版 Codex 共用同一关闭箭头与同一函数）；④ 焦点在全局搜索框时保留原有 blur / 清搜索行为并直接返回。统一走各自关闭按钮的正常路径，状态清理与点击 × 完全一致。
- **F3 = 回退箭头**：完全复用 `#panelBackBtn` 的点击语义——`this.panelStack.length ? this._restorePreviousPanel() : this.closePanel()`。有下钻栈（点 CFG/ENH 配置详情、Codex 条目、宽版 Codex、All Tags / Tag Store 等压栈）时回退一层、保留面板；栈空时等同关闭。因此「宽版点进去回退」并非另一个动作：面板顶部的左箭头是层级回退，× 是一次性关闭整个面板，栈空时两者才重合。F3 只在详情面板打开时拦截浏览器默认行为。
- **改动层级**：基线 JS 控制器 `src/controller/app-controller.js` 单文件，与主题无关，三主题共用；新增 smoke 51 覆盖「F3 栈空关闭 / F3 有栈回退 / ESC 关详情面板·Loader·Scanner」。
- **验证**：`npm run check` → `smoke 41/41 PASS`、`token_guard 11/11 PASS`。
- **成品 MD5**：`fa2787505afac3a5a24ab6892f9e90f2`；**build**：`e37f28b3`（`<meta name="build">` 同步）。
- **待办 / 交接（本次未改）**：用户反馈**当前手机适配不太好、手机上看不清楚**，后续由我方或另一位 PM 专门做手机端适配优化；本版只登记，不动任何手机端 CSS/布局。

## 增量：赛博状态条改半透明全息槽 + 状态色体检校准（§C49，2026-12-29 GMT+8）
- **诊断**：主页 Radar Scan 的 `.ckp-sbar` 由 5 段状态色构成（与雷达区同源，共用 `--c-st-*`）。商务黑基线 `style_0.css:141` 为亮色实色渐变 + 深字 `--on-highlight:#06101F`，对比度 5.68–11.32 无问题；赛博 §C6（957–968 与 1436–1447 两份重复定义，后者生效）把每段压成 `58%→42% 混黑` 暗渐变 + 26% 黑斜纹，却继续用近黑字 `#04120D`，黑字在斜纹区对比仅 **1.10–1.64**，等于不可读。
- **风格取向（用户问「赛博该半透明还是不透明」）**：赛博朋克 / HUD 正统为「底半透明、边实、字亮」，不是全透明，也不是大面积实心色块。状态条作为按占比分段的数据条，若纯半透明底直接套用，各段底色与暗背景差仅 1.2–2.1 会糊成一片，故采用 A 路线：半透明底 + 实心状态色顶条划清分段。
- **§C49 实现（追加在 `style_2_theme.css` 末尾，后置覆盖 §C6，不删旧段）**：
  - `.ckp-sbar` 容器底 `rgba(3,8,7,.72)` + 青色内描边；
  - `.ckp-sbar-seg` 改 `18%→7%` 半透明状态色渐变（透出暗场），`inset 0 3px 0 0 var(--c)` 实心状态色顶条 + 55%/30% 亮色描边 + 28% 外发光；
  - `::after` 由 26% 黑斜纹收为 1px/8px 16% 本色细扫描线（不压暗）；
  - `.ckp-sbar-txt` 改 `#EAF6FF` 亮白 + 暗投影，全档对比 ≥10；
  - 全部色值由既有 `--c` / `--accent` / 亮字锚点派生，未新增硬编码 hex；作用域锁 `:root.cyber` / `:root.hud`，商务黑与素笺零命中。
- **七档状态色体检（与雷达区同步的一组）**：
  - 现状确为硬编码：商务黑 `style_1.css:22–25` 是 IBM Carbon 色族，注释明定「正色直出、不派生：全套不走 `biz()`/`frost()`（派生失真、状态不可辨）」（用户已确认商务黑是自己选的，本次零改动）；赛博 `style_2_theme.css:827–828` 的 7 档 hex 来自豆包 `theme.css v0.8.8`，无派生链；`business()`/`frosted()` 只覆盖模块色 / 六要素 / 分组色，不覆盖状态色。
  - 雷达区作文字对比度（赛博暗底 `#030807`，WCAG ≥4.5 达标）：Unmatched 6.42 ✓、Missing 10.06 ✓、Conflicted 13.98 ✓、Outdated 8.98 ✓、OK 14.54 ✓；**New `#E02864` = 4.47 临界、Unscanned `#46685E` = 3.27 不达标**，且 Unscanned 从商务黑「中性灰」被改成暗灰绿（L34）。
  - 校准两档，改用 `color-mix()` 从既有锚点派生（锁色相、单一真源）：`--c-st-new: color-mix(in srgb, var(--accent-pink) 85%, #EAF6FF)` → 实际 `#E2477B`（H340 不动，对比 **5.19**）；`--c-st-unscanned: color-mix(in srgb, #46685E 78%, #EAF6FF)` → 实际 `#6A8781`（H162≈168，对比 **5.20**）。两档在状态条、六要素胶囊、雷达区同步变清楚。
  - 其余五档色相对商务黑有 5°–24° 的风格化偏移（如 OK 青绿 H161 对齐赛博主色 `--c-num-hl`），可读性均达标，保留豆包赛博风格；如需「全站七档锁定商务黑色相、统一由函数派生」属主题级调色，另案处理。
- **验证**：新增 smoke 52 守护赛博状态条（半透明底 + 3px 实心顶条 + 亮白字）；`npm run check` → `smoke 42/42 PASS`、`token_guard 11/11 PASS`；Playwright 实拍赛博状态条确认「New 37」亮白清晰、洋红顶条与细扫描线分明。
- **成品 MD5**：`78721e7a07dfed9bacd8dce7cf8b068b`；**build**：`ad733787`（`<meta name="build">` 同步）。

## 增量：§C49 撤掉 3px 实心顶条，改暗缝分段灯格（2026-12-29 GMT+8）
- **原因**：上一版用 `inset 0 3px 0 0 var(--c)` 实心顶条划清分段，与 `.ckp-cap` / `.module-card` 的 `border-top-color:var(--mc)`（`style_2_theme.css:73 / 1877`）顶部实色线撞风格；Max 明确否决。
- **改动**：只改 `style_2_theme.css` §C49 两条规则——撤掉顶条；`.ckp-sbar` 加 `padding:2px; gap:2px` 形成段间暗缝；`.ckp-sbar-seg` 改四周 `1px` 本色亮描边 + `18%→9%` 半透明状态色底；亮白字与细扫描线不变。分段靠暗缝 + 描边，与模块卡「顶部色条」语汇彻底区分。
- **验证**：smoke 52 同步改为断言「无顶条 + `gap:2px` + 亮描边 + 亮白字」；`npm run check` → `smoke 42/42 PASS`、`token_guard 11/11 PASS`；Playwright 实拍确认。
- **成品 MD5**：`790db6fdc0f176648d6ca3bc8ad11d2a`；**build**：`3f5e4e06`（`<meta name="build">` 同步）。

## 待办 / 交接：赛博主题配色与形状重构（2026-12-29 登记，本次未改）
- **背景（Max 口径）**：全产品配色体系 = **双色系（TW + IBM）+ 派生函数 + 少量例外色**。状态色 = IBM 正色（正色直出、不派生）；模块色 / 场景色 = TW 正色；六要素 = TW 商务色（`business()`）；模块组 = IBM 磨砂色（`frosted()`）。写死 hex 是双色系正色真源、有政策，非随意硬编码。
- **待办 1 · 赛博状态色函数派生（重构）**：当前 §C0 的赛博 7 档 `--c-st-*` 来自豆包 `theme.css v0.8.8` 硬编码，仅 New / Unscanned 两档本次用 `color-mix()` 从锚点派生提亮。后续按 Max 决定，要么赛博半透明状态条直接用商务黑 IBM 正色（实测 18% 半透明叠暗底白字对比 13.24–15.46，与现赛博色 12.57–15.73 等价，真源统一、少霓虹辨识度），要么在 `ColorDerive` 增加 `cyber()` 从商务黑锚点确定性派生（纯锁色相则回到商务黑色相；带色相偏移规则可复现豆包赛博味）。属主题级重构，待 Max 定参数后实施。
- **待办 2 · 六要素胶囊被豆包改成小方角**：基线 `style_0.css:149` 为 `border-radius:var(--radius-pill)` 胶囊，素笺仅改背景浓度不改形状；唯独豆包 `style_2_theme.css:277` 的 `:root.hud:not(.light) .ckp-el-card{border-radius:3px}` 把赛博改成 3px 方角，与商务黑 / 素笺不一致。待统一回胶囊或明确赛博特例。
- **待办 3 · CFG / ENH 基石条与模块组透明度割裂**：基线 `style_0.css:250–252` 用 `--c-cornerstone` 柠檬黄实底 + 深字。豆包 §C11（1027）/ §C12（1052）把两计时改成「暗槽 + 琥珀字」半透明收束，与状态条同类看不清；Max 临时让另一位 PM 在 §C28（2495）改回亮琥珀实底 `#FFD86B→#F0B83A` + 深墨字 `#1A1204`。同期豆包对模块组 / 模块卡（`.ckp-cap` `#091311` 实底、`.module-card` 沿用 `var(--bg-hover)`、`--c-grp-*` 继承商务黑 IBM 磨砂实色）**完全没改成半透明**，导致「状态条 / 基石条反复调、模块组全不透明」的风格割裂。豆包 §C11/§C12 只对最亮两块做局部暗槽收束，未做全站一致性审查，故逻辑不自洽；待与待办 1 一并统一为赛博半透明规则。
- **待办 4 · 手机适配**：见上一条登记，手机端看不清楚，后续专做适配优化。

## 增量：§C50 两基石 CFG/ENH 主页与标准 Codex 统一（2026-12-29 GMT+8）
- **原因**：主页 Meta Stats 的 `.ckp-cfg-seg` 被 §C28 写死亮琥珀实底 `#FFD86B→#F0B83A` + 深墨字 `#1A1204`；标准 Codex 的 `.config-enh-label` / `.tag-config` 仍走基线 `--c-lab-cfg-bg:#FFD60A26` 半透明柠檬黄 + 亮黄字。两处色源、透明度、字色全对不上；用户要求按 §C49 语汇改半透明并统一。
- **改动**：只改 `style_2_theme.css` 末尾新增 §C50，作用域锁 `:root.cyber:not(.light)` / `:root.hud:not(.light)`：
  - 赛博 `--c-cornerstone` 收回单源 `#FFD166`（与状态色 `--c-st-conflicted` 同源），撤销 §C11 `#6E5314` 暗槽与 §C28 写死渐变；
  - 主页 `.ckp-cfg-seg.cfg/.enh`（保留基线 `clip-path` 梯形）与标准 Codex `.config-enh-label` / `.tag-config` 共用同一条规则：`20%→9%` 半透明琥珀底透出暗场 + `55%` 琥珀亮描边 + `#EAF6FF` 亮白字 + 暗投影；`.gear` 提亮为 `--c-cornerstone`，`.tag-config:hover` 保留点亮反馈；
  - 五组条保留 `--c-grp-*` IBM 磨砂实色、六要素胶囊保留圆角（形状重构另案），商务黑与素笺零命中。
- **验证**：新增 smoke 53 断言主页与标准 Codex 两基石计算样式完全一致（同色源、半透明、亮描边、亮白字）；`npm run check` → `smoke 43/43 PASS`、`token_guard 11/11 PASS`；Playwright 实拍主页 Meta Stats 与标准 Codex CFG 标签确认一致清晰。
- **成品 MD5**：`0d827ebff4a4cd1da67452c27c14dde5`；**build**：`773df687`（`<meta name="build">` 同步）。

## 增量：§C51 六要素统一回胶囊（2026-12-29 GMT+8）
- **原因**：用户指出六要素在语义上都是胶囊；Meta Stats（`.ckp-elbar`）与 Radar Scan（`.rdr-echip` / `.rdr-sc-chip[data-el]`）都是胶囊，唯独 Cockpit 六要素（`.ckp-el-card`）在赛博被豆包 §3.2（`style_2_theme.css:277`）单独改成 `border-radius:3px` 方角，属只追赛博感而破坏基线统一性的局部改动。
- **基线核查**：`style_0.css:149`（`.ckp-el-card`）与 `style_0.css:246`（`.ckp-elbar`）声明逐字相同，同为 `border-radius:var(--radius-pill)` + `color-mix(in srgb,var(--c) 16%,transparent)`；`radar-view.js:4685`（`.rdr-echip`）/ `5008`（`.rdr-sc-chip[data-el]`）同样 `var(--radius-pill)`；`--radius-pill:999px`（`style_1.css:93/259`）。
- **改动**：删除 `style_2_theme.css:277` 的 `.ckp-el-card{border-radius:3px}`；末尾新增 §C51 把 `.ckp-el-card` / `.ckp-elbar` / `.rdr-echip` / `.rdr-sc-chip[data-el]` 四处写在一起统一守护 `border-radius:var(--radius-pill)!important`，只管形状，不改底色 / 描边 / 交互；作用域锁 `:root.cyber` / `:root.hud`，商务黑与素笺零命中。
- **验证**：新增 smoke 54 断言三处圆角均为 `999px`；`npm run check` → `smoke 44/44 PASS`、`token_guard 11/11 PASS`；Playwright 实拍确认赛博 Cockpit 六要素已回胶囊。
- **成品 MD5**：`f38fc87deb18025d99b134210f93a38c`；**build**：`b8a6d1f8`（`<meta name="build">` 同步）。
- **待办 2 已结**：上条「待办 2 · 六要素胶囊被豆包改成小方角」本次解决，其余待办（状态色函数派生重构、模块组透明度割裂、手机适配）仍保留。

## 增量：§C52 删除重复段 + Codex Label 回基线样式与函数派生（2026-12-29 GMT+8）
- **原因**：按赛博体检报告「从简单开始改」——先清重复段、修非赛博必需的随手改动。重复段为 `style_2_theme.css` 1371–1842 共 472 行，与 892–1363 逐行完全一致（§C3–§C19 整块复制两遍），且与夹在其中的 6 行规则无选择器交集，删除后级联结果严格等价；Codex Label（`.tag-tcode` / `.tag-table` / `.tag-submodule`）被豆包 §3.14 抹成青白 `#BFEFF4` + 青边、§C20 叠 10px 小字 RGB 重影、§C0 把 `--radius-sm` 6px→2px 变近直角，均非赛博必需。
- **改动**：
  - 删除 472 行完全重复段（赛博规则 501 → 去重，107 条完全重复规则清零）；
  - `ColorDerive` 新增 `cyber(hex)`（HSL 锁 H，S×0.95、L+0.08、上限 .78，暗房发光档）；`style_1.css:31` 补 4 个 `--c-lab-*-primary` 商务黑正色锚点（同一行，token_guard 行号不变，商务黑视觉零变化）；`main.js` 的 `injectDerivedTokens()` 在赛博主题下由商务黑锚点派生 `--c-lab-*`，切主题先清内联再重算，商务黑/素笺零命中；
  - §C52 收口：Label 样式回商务黑基线 6px 圆角、去青边与 RGB 重影（`.step-num` 故障效果保留）；`--c-lab-*-bg` 由派生色 14% 透明生成；`.gear` 用 `--c-lab-cfg`；`--text-muted` `#4E7568 → #6C9687`（暗底对比 3.66 → 5.71，WCAG 达标）；
  - 模块组五组条（IBM 磨砂实色）按用户要求本轮不动，留后续。
- **验证**：新增 smoke 55 断言四档 Label 色等于 `ColorDerive.cyber(商务黑锚点)`、6px 圆角、无重影、切回商务黑可逆；`npm run check` → `smoke 45/45 PASS`、`token_guard 11/11 PASS`；Playwright 实拍标准 Codex 条目确认 OKA2/OKB9/SMOD 蓝标签清晰。
- **成品 MD5**：`94c339f687f454b555808b9070571db7`；**build**：`38f1ce3b`（`<meta name="build">` 同步）。

## 增量：§C53 一个函数派生全量语义色 + 状态条撤方框斜线（2026-12-29 GMT+8）
- **原因**：按 Max 口径「单说颜色，能派生尽量派生，不行记一笔做例外色（七八个左右）」，且纠正「输入必须是正色」的不准确表述——商务黑自己就有 `direct`（正色直出：模块/场景/状态/Label）、`business`（六要素，S×.60 L×.90）、`frosted`（模块组/表头，S×.45 L 不变）三档，同一个正色靠档位分开，赛博沿用同一档位映射便不会重合。
- **改动**：
  - `src/constants.js`：`ColorDerive.cyber(hex, tier)` 扩展为三档（`direct` / `business` / `frosted`），锁 H 不动、只调 S/L；`direct` 与 §C52 首版 `cyber(hex)` 逐位一致，Label 派生结果零变化；
  - `src/main.js`：`injectDerivedTokens()` 新增 `CYBER_MAP`（53 项 `[目标, 商务黑真源, 档位]`），覆盖状态色 7 / 模块色 23 / 场景色 5 / Label 4 / 六要素 6 / 模块组 5 + 表头棕 + 场景派生线；先一次性采集商务黑真源再统一写入，避免同批读写交叉二次派生；切主题先清内联再重算，商务黑与素笺零命中；
  - `src/css/style_2_theme.css` §C0 删除手写状态色与六要素 `-primary` / 结果色硬编码，只留自足信号色与机柜环境色作例外色；CSS 继承商务黑 `:root` 真源作 JS 失效兜底；
  - §C49 状态条试版二：撤掉外框与每段四周亮描边、撤掉 45° 斜线，只留 2px 暗缝 + 18%→9% 半透明状态色底 + 低强度外晕 + `#EAF6FF` 亮白字与暗投影，验证「不加方框能否看清」。
- **验证**：新增 smoke 56 断言全量语义色等于 `ColorDerive.cyber(商务黑真源, tier)`、七档状态色互不重合、business/direct 档对同母色不重合、切回商务黑可逆；smoke 52 改为断言无方框无斜线；`npm run check` → `smoke 46/46 PASS`、`token_guard 11/11 PASS`；Playwright 实拍赛博主页确认状态条亮白字清晰、无方框无斜线，五组条与六要素胶囊色相保留且提亮。
- **待办**：状态色全量函数派生重构已结；例外色清单（信号青/洋红/琥珀/紫、机柜环境色、基石琥珀、战损 SVG 内嵌色）如后续发现可读性不足再逐档登记；模块组透明度割裂、手机适配仍保留。
- **成品 MD5**：`b1a0cfabe9489f97112157af4ec7b6f1`；**build**：`eda69b68`（`<meta name="build">` 同步）。

## 增量：§C53b 赛博亮度带命名纠偏（2026-12-29 GMT+8）
- **原因**：Max 指出 §C53 的 `direct / business / frosted` 档名容易误导——商务黑的 `business`(S×.60 L×.90) 与 `frosted`(S×.45 L 不变) 是降饱和压暗，赛博这三档是高饱和抬亮，输出规则完全由赛博自定，不需要跟着商务档位走；商务黑只提供真源色相与语义归属。
- **改动**：仅改命名与注释，参数与调色结果逐位不变——`CYBER_TIERS` 改 `bright / mid / soft`（主信号带 / 要素带 / 结构带），`main.js` CYBER_MAP 与 smoke 56 同步；`DERIVE_MAP`（商务黑与素笺的 `business` / `frosted` 方法名）保持不变。
- **验证**：`npm run check` → `smoke 46/46 PASS`、`token_guard 11/11 PASS`，赛博派生色值与 §C53 逐位一致。
- **成品 MD5**：`4cb0a36c42b380ff5295089b18a0c756`；**build**：`43988399`（`<meta name="build">` 同步）。

## 增量：§C55 状态条提浓 + Atlas 淡出提亮（2026-12-29 GMT+8）
- **原因**：Max 验收发现主页 Radar Scan 状态条极淡、而雷达视图状态色清楚，怀疑未统一；根因不是派生色，是呈现浓度——雷达视图直接用 `--c-st-*` 实色文字/色点，主页 `.ckp-sbar-seg` 只用 `18%→9%` 半透明底，叠暗底后状态色几乎不可见。同时 Atlas 23 模块 `.dimmed` 从 `.15` 提到 `.35` 后仍看不清。
- **改动**：
  - `style_2_theme.css` §C49 试版三：`48%→30%` 半透明状态色底（原 `18%→9%`）+ 外晕 `32%`，仍无方框、无斜线、2px 暗缝、`#EAF6FF` 亮白字 + 暗投影；七档白字对比度实测 5.24–7.43（WCAG AA 全达标），与雷达实色状态色视觉同档；
  - `style_0.css:7` `.module-card.dimmed` `opacity:.35 → .60`（基线统一，三主题一致），选中联动时无关模块可读、相关模块仍突出；
  - smoke 52 同步断言底色浓度 `0.48`；派生参数未改，状态色/模块组/六要素色值不变。
- **验证**：`npm run check` → `smoke 46/46 PASS`、`token_guard 11/11 PASS`；Playwright 实拍主页状态条、雷达视图与 Atlas 选中联动（18 个 `.dimmed` 计算 opacity=0.6）确认。
- **成品 MD5**：`7c2ed2e02b7ee096a3082583652eebf6`；**build**：`4d367be7`（`<meta name="build">` 同步）。

## 增量：§C56 模块/场景卡圆角与静态边框回商务黑基线（2026-12-29 GMT+8）
- **原因**：Max 验收发现赛博把 Atlas 模块卡、主页 .ckp-cap / .ckp-chip 压成 2px 近直角，且所有卡片静止态默认叠荧光青内描边（§C20 rgba(78,245,192,.26) + 22px 内晕、§C14.6 青底光），与商务黑「顶彩条=模块色、其余三边中性」冲突——选中模块时相关模块本模块色与绿边混在一起，分不清。
- **改动**：新增 §C56，只作用于 :root.cyber / :root.hud 的三处卡片——圆角回 6px（商务黑 --radius-sm 原值），静态三边边框色回商务黑中性 #2E3945，静态投影回商务黑 --shadow-sm / --ckp-cap-shadow；顶部彩条仍为 --mc / --tc，hover 与选中态按 --mc / --tc 的霓虹反馈不动；面板、全局机柜环境色、商务黑与素笺零改动。
- **验证**：新增 smoke 57 断言三处圆角 6px、三边中性、无静态青描边、顶彩条仍为模块色且切主题可逆；npm run check → smoke 47/47 PASS、token_guard 11/11 PASS；Playwright 实拍赛博 Atlas 选中态（FI 红色本模块光晕，PP/MM/SD/CO 仅顶彩条+中性三边）与主页确认。
- **成品 MD5**：`4df9ef713e41ecb6499e9eeb5e31856c`；**build**：`a20e5f9e`（<meta name="build"> 同步）。

## 增量：§C57 Atlas 相关模块三边本模块色回基线 + dimmed 调 .50（2026-12-29 GMT+8）
- **原因**：Max 验收指出商务黑选中模块时，有集成点的相关模块除顶彩条外三边也带淡而细的本模块色；§C56 为去绿边把 border-*-color 写死 #2E3945，优先级盖掉了基线 .module-card.related.module-* 的三边色，赛博因此缺失。另 dimmed 从 .60 调到 .50。
- **改动**：
  - §C56/§C57：.module-card 只覆 --border-color:#2E3945（不写死 border-*-color），让基线 selected / related / conn-hover.module-* 的三边 color-mix(本模块色 50%, transparent) 按原规则生效；赛博用 §C53 派生色、商务黑用正色，同构不重合；.ckp-cap / .ckp-chip 因 §3.14/§3.21 写死 border-*-color，保留直接覆回 #2E3945；
  - style_0.css:7 .module-card.dimmed opacity .60 → .50（基线统一，三主题一致）。
- **验证**：新增 smoke 58 断言相关模块三边等于各自主题下 color-mix(--c-mod-pp 50%, transparent)、边框宽与商务黑一致、dimmed .50；npm run check → smoke 48/48 PASS、token_guard 11/11 PASS；实拍放大确认 PP 等相关卡三边淡紫/淡派生紫细边与商务黑同构。
- **成品 MD5**：`37f0f6be78ab419c18f01cfd1c9322a3`；**build**：`dbba4bfa`（<meta name="build"> 同步）。

## 增量：§C58 两基石梯形补齐两条斜边线（2026-12-29 GMT+8）
- **原因**：Max 验收指出主页 CFG/ENH 梯形的两条斜边无线，不像完整框。根因是基线 .ckp-cfg-seg / .config-enh-label / .tag-config 用 clip-path 切梯形，§C50 的 box-shadow inset 描边只覆盖水平/垂直直边，切角处无描边。
- **改动**：新增 §C58，改为双层梯形伪元素——::before 用 55% 琥珀画整圈边框，::after 内缩 1px 画 20%→9% 半透明琥珀底，四边（含两斜边）闭合；主页用 --ckp-shape(6px 切角)、标准 Codex 用 --ckp-shape-tag(7.3px 切角)，保持两处统一；hover 点亮仍为实底深墨字；作用域锁 :root.cyber / :root.hud。
- **验证**：smoke 53 改为读取伪元素双层底/边/切角断言主页与标准 Codex 一致；npm run check → smoke 48/48 PASS、token_guard 11/11 PASS；Playwright 实拍主页 .ckp-cfg-bar 确认两条斜边有完整琥珀细线。
- **成品 MD5**：`ff53869e7a35759013a7b5c2e52285e5`；**build**：`948cfca5`（<meta name="build"> 同步）。

## 增量：§C59 两基石 hover 梯形修复 + 六要素统一无外框 + 状态条再提浓（2026-12-29 GMT+8）
- **原因**：Max 验收发现（1）Codex 基石 .tag-config 悬停时变方——§C58 清了宿主 clip-path 后，§C50 的 :hover 仍把实色琥珀加在宿主上，盖住梯形伪元素；（2）Radar Scan 六要素 .ckp-el-card 有外框、Meta Stats 六要素 .ckp-elbar 无外框，前者来自豆包遗留的 :root.hud 单独描边；（3）主页红色 New 状态段仍偏暗，模块组五组条为实色所以更显眼。
- **改动**：
  - §C50/§C59：hover 不再给宿主加 background，点亮交给带 clip-path 的 ::after 梯形（实色琥珀 + 深墨字），梯形形状不变方；
  - style_2_theme.css:85 删除豆包遗留的 :root.hud .ckp-el-card 单独 box-shadow 外框，六要素四处统一走基线胶囊（无外框，采用 Max 更喜欢的 Meta Stats 那套）；
  - §C49 状态条底色 48%→30% 提到 72%→52%、外晕 40%，仍无方框无斜线；派生参数与模块组均未动。
- **验证**：新增 smoke 59 断言六要素两处同款无外框 + 基石 hover 仍为梯形；smoke 52 同步 0.72；npm run check → smoke 49/49 PASS、token_guard 11/11 PASS；Playwright 实拍确认。
- **成品 MD5**：`22cdd44b61f01ed70a5b9bd967e5a60a`；**build**：`f99600fc`（<meta name="build"> 同步）。

## 增量：§C60 两基石真 1px 梯形亮边 + 状态条回半透明档（2026-12-29 GMT+8）
- **原因**：Max 指出两基石与状态条看上去像实体、没有半透明。核查属实：§C58 的 ::before 是整块 55% 琥珀梯形、::after 再叠 20%→9%，两层叠加实际底色约 64%→58%，把容器底纹盖死；§C49 状态条上轮为提亮推到 72%→52%，也已接近实体。
- **改动**：
  - §C60：::before 加 box-sizing:border-box + padding:1px + mask-composite:exclude，只留 1px 梯形描边（含两条斜边）、内部镂空；::after 的 20%→9% 半透明琥珀底直接透出容器底纹，不再叠 55% 实底；hover 实色点亮不变方；
  - §C49 状态条底色定在 54%→36%、外晕 30%（48%→30% 偏暗、72%→52% 近似实体，取中段）。
- **验证**：smoke 52 同步 0.54/0.36；smoke 53 增加 mask-composite:exclude 断言；npm run check → smoke 49/49 PASS、token_guard 11/11 PASS；Playwright 实拍主页基石透出底纹点阵与横纹、Codex 静止态同款暗琥珀半透明底，hover 点亮为实色梯形。
- **成品 MD5**：`95ac365d6cfcb5fa8b963fc6a5683d47`；**build**：`473504bd`（<meta name="build"> 同步）。

## 增量：§C61 顶栏状态逻辑回商务黑同构 + 真直角 + soft 降饱和 + 暗字达标（2026-12-29 GMT+8）
- **原因**：Max 复核指出（1）模块组五组条比状态/模块/六要素更亮更艳，喧宾夺主；（2）商务黑下 banner 的 Atlas / Radar 选中都是青柠实底，点开 Atlas 不变色，而赛博点开后变半透明绿底 + 绿框、里面字看不清，Radar 同样；（3）Grid/Graph 选中色跟 Atlas 撞色、字看不清；（4）小方角改直角更硬核，愿意不跟商务黑。
- **改动**：
  - `src/constants.js`：`CYBER_TIERS.soft` 从 `sMul:.90, lAdd:.01, lTarget:.58, lMax:.66` 降为 `sMul:.52, lAdd:0, lTarget:.52, lMax:.58`；五组条饱和度 89/85/74/44 → 52/49/43/25（商务黑 frosted 44/42/37/22），亮度 57/61/61/56 → 52/56/56/51，不再压过主信号；
  - `src/css/style_2_theme.css` §C61：
    - 顶栏状态逻辑回商务黑同构：Atlas 展开态与 Radar 选中态一律实底 `--sel-color`(#4EF5C0) + `--on-highlight`(#04120D) 深字，点开不再变透明、不加绿框；未选中给深底 `rgba(4,10,9,.74)` + 达标 `--text-secondary` 字，压住五色 banner；Grid/Graph 保留独立实体滑块 `#22E0E8`（与 Atlas 青绿分开）+ 深字，选中态与 Atlas 同逻辑；
    - 直角收口：Banner 上 Atlas/Radar、主页模块/场景卡 `.ckp-cap`/`.ckp-chip`/`.scn-entry`、Atlas 模块卡 `.module-card`、Codex Label `.tag-tcode`/`.tag-table`/`.tag-submodule` 统一 `border-radius:0!important; clip-path:none!important`；六要素胶囊与两基石梯形不动；
    - 暗字收口：§C9/§C19 的 `#4E7568` / `#6F9E90` 硬编码全部改走 `var(--text-muted)` / `var(--text-secondary)`；
  - `test/smoke.js`：smoke 55/57 圆角期望 6px→0px，新增 smoke 60（顶栏实底高对比同构 + 滑块独立 + 直角）、61（soft 降饱和 + 暗字 WCAG 达标 + 无硬编码低对比色）。
- **验证**：`npm run check` → `smoke 51/51 PASS`、`token_guard 11/11 PASS`；Playwright 实拍赛博主页、Atlas 展开态、Atlas 选中模块、Radar 与顶栏放大图，确认 Atlas/Radar 选中实底深字清晰、Grid/Graph 滑块独立、五组条收敛、直角与六要素胶囊分层正常。
- **成品 MD5**：`2bb59ed713170982622008212bbaf1b6`；**build**：`4a10b96b`（<meta name="build"> 同步）。

## 增量：§C62 全站直角收口：小方角清零，仅留胶囊与梯形（2026-12-29 GMT+8）
- **原因**：Max 复核确认赛博下不应再保留 2px/3px/6px 小方角，直角要贯彻到底，几何只剩胶囊与两基石梯形两类例外。
- **改动**：
  - `src/css/style_2_theme.css` §C0 把 `--radius-sm:2px` 收为 `0`，覆盖所有走 token 的次级控件（搜索框、kbd、jsonLoadBtn、Tag chips、Radar 筛选 chip、输入等）；
  - 新增 §C62 收掉绕过 token 的硬编码微圆角（`.ckp-sbar`、`.item-card` / `.detail-panel .item-card`、`.scn-list-row`、`.scn-hub-node`、`::-webkit-scrollbar-thumb`、`.tooltip` / `.toast` / `select`、`.scanner-modal` / `.loader-modal`）；六要素胶囊（999px）、圆形装饰与两基石梯形（`clip-path:var(--ckp-shape*)`）不动，面板装饰切角不动；
  - `test/smoke.js` 新增 smoke 62：扫描主页 / Atlas / Codex / Radar 四视图全部可见元素，断言无非 0 非胶囊圆角 + `--radius-sm:0` + 胶囊与梯形仍在 + 切回商务黑 `--radius-sm:6px` 可逆。
- **验证**：`npm run check` → `smoke 52/52 PASS`、`token_guard 11/11 PASS`；Playwright 实拍确认。
- **成品 MD5**：`8dc0873f086e142346a5447b320974eb`；**build**：`7447b23c`（<meta name="build"> 同步）。

## 增量：§C63 凸起层次恢复 + Atlas 图标修复（2026-12-29 GMT+8）
- **原因**：Max 复核指出（1）Banner Atlas 展开后只剩数字 `5`/`23` 可见、四个组图标隐身；（2）标准/宽版 Codex 条目与主页模块/场景卡在赛博下都「黑成一片」，不像商务黑有明显凸起；商务黑下条目与模块/场景语义分两类、但都有抬高效果。
- **改动**：
  - 健康环**不动**：确认 `--c-st-*` 即 `ColorDerive.cyber(商务黑真源,'bright')` 赛博正色，`opacity:1`、`filter:none`、无半透明、不记例外，继续走函数以便后续统一调整；
  - §C61/§C9 两处 `.category-group.atlas-expanded.active *{color:...!important}` 收窄为 `:is(.category-label,.subnav-item:not(.active))`，不再把 SVG 自身 `color` 打成深墨；四个组图标 `stroke=currentColor` 现跟随 `.subnav-item.active` 的 `--sel-color` 青绿，与数字同色；
  - §C0 新增 `--cyber-card-bg:#152824`，`--ckp-cap-shadow` / `--scn-entry-shadow` 从纯内描边改回商务黑同构的外影 + 赛博青顶高光，`--scn-entry-bg` 从 `#0A1211` 提到 `#1B302A`；
  - §C63 按语义分两类抬高：A 模块/场景级（`.ckp-cap`/`.ckp-chip`/`.module-card`/`.scn-entry`）走 `--cyber-card-bg` + `--ckp-cap-shadow`；B 条目级（标准 `.item-card` 与宽版 `.scn-*` 等 12 类）走 `--scn-entry-bg` + `--scn-entry-shadow`，比 A 再高一档；静态不恢复青描边与内晕。
- **验证**：新增 smoke 63（两类抬高亮度分层 + 外影 + Atlas 四图标亮色 + 健康环无半透明）；`npm run check` → `smoke 53/53 PASS`、`token_guard 11/11 PASS`；Playwright 实拍确认 Atlas 四图标、主页模块/场景卡、标准 Codex 条目凸起清楚。
- **成品 MD5**：`aab163bb9b923b9da011a2987dc3d5f5`；**build**：`04c4cc62`（<meta name="build"> 同步）。

## 增量：§C64 状态条实色还原 + Last Scan 凸起对齐（2026-12-29 GMT+8）
- **原因**：Max 复核（1）雷达区 Last Scan 用与标准 Codex 条目同一套凸起，商务黑下明显，赛博下不明显；（2）状态条要求去掉半透明、还原状态色实际值；（3）追问「六要素横纹」来源与「Meta Stats / Radar Scan 底色不同」是否成立。
- **横纹根因实测**（不改）：`.ckp-dh-body`(Meta Stats) 与 `.ckp-radar-body`(Radar Scan) 的 `backgroundImage` 完全相同（同为 `radial-gradient(circle, rgba(78,245,192,.1) .8px, transparent 1px)` 点阵），并非一侧容器独有。横纹有两层来源：① 全屏 `.hud-scan` CRT 扫描线 `repeating-linear-gradient(0deg, rgba(0,0,0,.16) 0 1px, transparent 1px 3px)`（z-index 41 覆盖全站所有元素）；② `main-canvas` 的 22px 青色网格，仅在半透明元素下透出。旧状态条 54%→36% 半透明 + 72% 暗底透出②，因此看起来像自带横纹；六要素胶囊 16% 半透明同样透出，只是面积小不明显。
- **改动**：
  - 状态条实色还原：§C64 把 `.ckp-sbar-seg` 改为实色 `var(--c)`（`background-image:none`），`.ckp-sbar` 底改不透明 `#030807`，仍留 2px 暗缝、无方框无斜线；字色由 `#EAF6FF` 改为 `#04120D`（5 态对比 7.28–12.03，亮白字在实色上仅 1.45–2.40）；不改 bright 派生、不记例外。
  - §C27 `.rdr-ls` 重定稿：撤掉 §C20 时期的纯内描边，改用 §C63 条目级同一套 `--scn-entry-bg:#1B302A` + `--scn-entry-shadow`（外影 + 顶青高光），保持矩形，与标准/宽版 Codex 凸起同档。
  - `test/smoke.js` 更新 smoke 52 为实色+深字，新增 smoke 64 校验状态条不透明、Last Scan 凸起对齐、两处六要素底色一致与切主题可逆。
- **验证**：`npm run check` → `smoke 54/54 PASS`、`token_guard 11/11 PASS`；Playwright 实拍确认（主页 / 状态条放大 / Radar Last Scan 赛博与商务黑对照）。
- **成品 MD5**：`97b48c4ec9701163ee12ac215ccdf7f2`；**build**：`b926174883808a0097a5024e7b937be4`（<meta name="build"> 同步）。

## 增量：商务黑三卡基线统一 + 次级字提亮 & 赛博 §C65（2026-12-29 GMT+8）
- **原因**：Max 复核指出主页模块 `.ckp-cap`、主页场景 `.ckp-chip`、Atlas 模块 `.module-card` 三处安静态与悬停态效果不一致；商务黑基线本来就是三套写法（场景卡无安静态阴影、悬停三套语言），且主页抬亮后次级字 `#6C9687` 对比掉到 4.23 以下。
- **商务黑基线（真源，只改基线不动素笺专属规则）**：
  - `src/css/style_0.css`：`.ckp-chip` 安静态补 `box-shadow:var(--ckp-cap-shadow)`，与 `.ckp-cap` 凸起同构；**不补顶彩条**（场景类型色仍由 `.ckp-tag-chips` 左竖条承担）。`.ckp-cap:hover` 与 `.ckp-chip:hover` 取并集：变黑 `--sel-bg-dark` + 上浮 2px + 本模块/类型色描边 + 10px 同色光晕 + `--shadow-md` + 主字反白、次级字反白 `opacity:.75`；
  - Atlas `.module-card` **不动**（悬停本就是模块本色，此前看到的蓝色为 CO 等蓝色模块自身）；
  - `src/css/style_1.css`：商务黑 token `--text-secondary:#A3ADB9`、`--text-muted:#95A0AC`（卡片底 `#242B34` 对比 6.28 / 5.37，原 `#8B949E` 仅 4.64；主字 `#E6EDF3` 12.09，层次仍分明）。素笺有独立 `--text-muted:#5B5342` 与 chip 底色/阴影覆写，实测零视觉影响。
- **赛博 §C65（已与商务黑口径对齐定稿）**：`src/css/style_2_theme.css` 追加 §C65，三卡安静态抬到 `--cyber-card-bg:#1B302A`（与条目级 `--scn-entry-bg` 同档）+ 统一阴影 `--ckp-cap-shadow`（双层外影 + 顶青高光 .18）+ 三边中性 `#2E3945`；顶彩条沿商务黑语义：主页模块 2px `--mc`、主页场景不设顶条（类型色走分组左竖条）、Atlas 模块特殊维持 3px 本模块色；悬停态统一 `--sel-bg-dark` + 1px 环 + 28px 内晕 + 10/26/48 三层外光（颜色随各自 `--c-amb-c` 语义色）；次级字 token 提亮 `--text-secondary:#96CDBB`、`--text-muted:#8DBBAE`（在 `#1B302A` 上 7.82 / 6.56）。`.module-card` 只覆 `--border-color`，保住 selected/related/conn-hover 三边本模块色；赛博覆写 `.ckp-chip:hover small` 为 `#EAF6FF`，修掉商务黑基线新增 `var(--text-on-accent)` 在赛博深墨 `#04120D` 压黑底不可见的问题。
- **验证**：`test/smoke.js` 更新 smoke 55/58/63 口径并新增 smoke 65；`npm run check` → `smoke 55/55 PASS`、`token_guard 11/11 PASS`；Playwright 实拍确认商务黑与赛博三卡安静态/悬停态、素笺零影响。
- **成品 MD5**：`901382b6f429fffb6ee3fc24093583b8`；**build**：`c34b170ecf1d59de335632be266d9948`（<meta name="build"> 同步）。

### 增量修订：赛博 §C65 对齐定稿（2026-12-29 GMT+8）
- Max 复核口径：Atlas 模块特殊，安静态顶条维持 3px 本模块色、其余不动；主页场景顶彩条撤掉；三卡悬停光晕（10/26/48 三层，仅颜色随语义色不同）保持不变；次级字与商务黑同档提亮、色相仍走赛博绿系。
- 改动：§C65 取消三卡统一 `border-top-width:2px`，改为 `.ckp-cap` 2px `--mc`、`.ckp-chip` 1px 中性 `#2E3945`（无顶条）、`.module-card` 3px 本模块色；新增赛博 `.ckp-chip:hover .ckp-chip-txt small{color:#EAF6FF!important;opacity:.75!important}`，修黑底黑字；`test/smoke.js` smoke 65 断言同步更新。
- **验证**：`npm run check` → `smoke 55/55 PASS`、`token_guard 11/11 PASS`；Playwright 实拍确认。
- **成品 MD5**：`0f827c35019ea16fd82cae71cf492eb2`；**build**：`8cdfda2a1162ad50ba236a2939226602`（<meta name="build"> 同步）。

### 增量修订：商务黑 Atlas 模块卡两项对齐（2026-12-29 GMT+8）
- Max 复核口径：Atlas 特殊在「尺寸更大 + 选中态放大 + 连线缩放」，但安静态凸起与悬停光晕应与主页两卡同构；「变黑」不统一（Atlas 节点色与 dimmed/related 层次依赖本色）。
- `src/css/style_0.css` 末尾追加商务黑作用域规则（`:root:not(.light):not(.cyber):not(.hud)`，素笺 / 赛博 / HUD 零命中）：
  - 23 个 `.module-card.module-xxx` 补 `--mc:var(--c-mod-xxx)`（与赛博 §C1352 同一映射，商务黑此前 `.module-xxx` 只有 `border-top:3px solid var(--c-mod-xxx)`、无统一 `--mc`）；
  - `.module-card:not(.selected)` 安静态阴影从 `--shadow-sm`（`0 1px 3px` 黑 30%）抬到 `--ckp-cap-shadow`（顶高光白 8% + `0 4px 12px` 黑 50%），与 `.ckp-cap` / `.ckp-chip` 完全一致；
  - `.module-card:hover:not(.selected)` 补 `0 0 10px color-mix(in srgb,var(--mc) 45%,transparent),var(--shadow-md)`，半径/透明度与主页两卡悬停光晕同参数，颜色走本模块色。
  - 3px 顶条、更大尺寸、不变黑、`.selected` 的 `scale(1.3)` + 三边本色与 `--shadow-md`、`.related` / `.dimmed` / `.conn-hover` 全部不动。
- `test/smoke.js`：新增 smoke 66 校验商务黑 Atlas 安静态凸起与悬停光晕同构、选中态不动、素笺赛博零命中；并放宽 smoke 57 / 62 的主题切换等待（300/260ms → 450ms），消除 CSS transition 中间态误报。
- **验证**：`npm run check` → `smoke 56/56 PASS`、`token_guard 11/11 PASS`；Playwright 实拍确认三主题互不影响。
- **成品 MD5**：`1526952f8e89df05f8fe2f01f84b48dd`；**build**：`b1be32bfd5f0cb1ea74718471c9d2eac`（<meta name="build"> 同步）。

## Parked / 待办清单（2026-12-29 汇总，本次只登记未改）
> 口径：项目 MD（README / Product MD / Backlog 等）与素笺自查由另一位 PM 负责；我方只维护源码、HTML、CHANGELOG。以下为 Max 复核后明确搁置、尚未落地的事项。

| # | 事项 | 状态 | 说明 / 口径 |
|---|---|---|---|
| PARK-1 | **手机适配优化** | 未做 | Max 反馈「手机适配不太好、手机上看不清楚」，已登记「后续专做适配优化」；本线不动任何手机端 CSS / 布局 |
| PARK-2 | **赛博模块组透明度割裂** | 未做 | 五组条为 IBM 磨砂实色，与模块卡 / 场景卡 / 两基石透明度不一致；Max「后续再评」，§C52 明确本轮不动 |
| PARK-3 | **赛博整体偏暗剩余方案** | 待确认 | ① 次级字提亮已由 §C65 落地（`#96CDBB` / `#8DBBAE`）；剩余 ② CRT 暗角 `rgba(0,0,0,.55)→.35`、扫描线与竖轨透明度减半；③ 面板底色 `--bg-card:#091311→#0C1A17`、`--bg-card-elevated:#0D1B18→#12241F` 且已抬高的卡/条目顺延一档；④ 备选 `bright` 档 `L+0.08→+0.04`（会连带改健康环）。**等 Max 确认后再动** |
| PARK-4 | **例外色清单可读性复核** | 观察 | 约七八个例外色（信号青 `#4EF5C0`、洋红 `#E02864`、琥珀 `#FFD166`、紫 `#9C7BFF`、机柜环境色、基石琥珀、战损 SVG 内嵌色）；如后续发现可读性不足再逐档登记，不预先扩写 |
| PARK-5 | **素笺主题自查与修订** | 分工 | 由另一位 PM 执行，我方不碰素笺；赛博体检交接文档给出 P01–P16 对应的素笺自查 10 项 |

**刻意不动（非 park，已拍板的设计约束）**：主页各面板战损贴花差异（故意保留）、字体字号字重基本不改、CRT 扫描线氛围层 `.hud-scan`（横纹来源）、赛博全站直角化（仅留胶囊与两基石梯形）。

**已结的历史 park**：六要素胶囊回正（§C51 / §C59）、状态色全量函数派生（§C53 / §C53b）、商务黑与赛博三卡安静态凸起 / 悬停光晕同构（§C65 及商务黑 Atlas 两项对齐）。
