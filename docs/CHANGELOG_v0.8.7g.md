# CHANGELOG · v0.8.7g

- 版本：`0.8.7g`（接 A49E `0.8.7g` 最新源码，A2E7 线上同步版；主线自 A49E `0.8.7d` 链式演进）
- 发布时间：2026-12-30 GMT+8
- 构建哈希（`<meta name="build">` / `sapfe-version.txt`）：`ec6cc7da`（完整 `ec6cc7da1b0496e09fd5992d5bfcd6f9`）
- 成品 MD5：`09d6f630884084741819a72967769e26`，2,750,297 B（`dist/index.html` == `dist/SAPfe_v0.8.7g.html`）
- 血缘链：**A49E（我方 `0.8.7d`，build `b1be32bf…`）→ A2e7（WB 另一位 PM，`0.8.7f`，定稿 build `72533218…`）→ 豆包（`0.8.7f` 增量，MD5 `2df11446…`）→ A49E `0.8.7g`（build `ec6cc7da`）→ 本版 A2E7 同步版（产品 HTML 逐字节一致）**

## 本版来源与还原方式

A49E 线上 `0.8.7g` 为最新主线源码，本版以 A49E `src/SAPfe_v0.8.7g_source.zip` 为唯一源码基线，`python3 build.py` 重建产物与 A49E 线上 `index.html` 逐字节一致（MD5 `09d6f630884084741819a72967769e26`），仅按 A2E7 已确认口径同步 `test/smoke.js` 第 73 条断言与文档/版本号说明，产品源码零改动。

上游 A49E 的还原方式（保留备查）：豆包只交付单 HTML，无拆分源码。以 A2e7 `0.8.7f` 完整源码包为底，按 `_build_order.txt` / `_css_map.txt` 的拼接顺序把豆包交付 HTML 精确还原成拆分源码，再升级版本号。**还原后未经升版的重建产物与豆包交付 HTML 除 `<meta name="build">`（A2e7 未刷新，仍为 `c214c054…`）外逐字节一致**，保证零遗漏、零夹带。

上游 0.8.7g 实际改动源文件 8 个：
- `src/css/style_0.css`（§C98/§C100/§C103 手机适配与触摸目标补漏）
- `src/css/style_1.css`（§C90 Graph 连线/徽标三档 token）
- `src/css/style_2_theme.css`（§C77–§C93、§C101/§C102 赛博灯管轮循与线束启辉）
- `src/constants.js`（Q 表坐标 §C97/§C99、Atlas 舞台尺寸）
- `src/view/app-view.js`（`#atlasStage` 包裹层）
- `src/view/radar-view.js`（手机 Findings 固定 Entry 列）
- `src/controller/app-controller.js`（Atlas 缩放/手势与 fit 逻辑）
- `src/hud-decor.js`（版本号 0.8.7g）

## 承接的增量（§C77–§C96）

| 段号 | 内容 |
|---|---|
| §C77 | 赛博文字三档去青，改中性 `#F1F7F5 / #A9B4B1 / #8F9794` |
| §C78 | `ColorDerive.cyber` 亮度带重定 + `sMin` 无彩例外，废弃旧 `S_CYB/L_CYB/L_CYB_MAX` |
| §C79 | 两基石梯形补齐斜边：撤 §C60 矩形 mask 环，回双层梯形 + 几何内缩 |
| §C80–§C85 | 屏扫降频、左管线坏灯管启辉、梯形悬停方角光晕等 |
| §C86–§C90 | 图例色回 `var()`、连线三档 token、徽标底 token、浅色纸面去玻璃珠、Radar Demo 字色 |
| §C91 | 灯管两两同闪 / 屏扫 14s 与灯管解耦 / 碎玻璃放大+偶发电弧 / 顶缝三主题归零 / 顶栏刻度去掉 / 面板左缘灯管刻度静态常驻（`opacity:.24` + 每 14px 伸出 5px 齿）/ banner 两个信号灯圆点去掉 / Module Map 左下三颗铆钉去掉 / Meta Stats 铆钉回 backslash 对角 / Attention 右上三齿崩落+断面亮线+崩屑 / Notes 词下划线；三处战损回 7f 原样 |
| §C92 | 素笺 banner 红日终版：`left:65% / top:5px / 13×13`（原 16px），离开山脊线 |
| §C93 | 雷达 Finding 表单元格网格线，三主题各一档，横线比竖线重一档 |
| §C94 | `SCAN_FIELDS` 改为 Meta schema 序：`name, subModule, refModule, level, parentName, tcode, table, cfg, enh`（纯展示层，提示词与展开子行同步派生，不影响 7 档判定） |
| §C95 | `Alt+R` 由「切到雷达区」改为「与主页 Scan Now 同路径打开 Scanner 对话框」 |
| §C96 | `_bindScenarioGraph` 节点色改调用时读 token，切主题即时跟随（与 `_bindModuleGraph` 对齐） |

## 我方测试适配

- `test/smoke.js` 49：补验 `Alt+R` 打开 Scanner 并关闭弹窗，避免遮挡后续 hover 用例。
- `test/smoke.js` 53 / 55 / 65 / 67 / 69：更新为 §C77 / §C79 之后的新口径断言（中性字色、双层梯形实底、canvas 透底），保留原有验证意图。
- `test/smoke.js` 73：按 A2E7 已确认的 §C87 口径，雷达区 Demo 字色走 `--text-primary`（与同面板其余「值」同档），不要求赛博下与 Last Scan Header 派生暖金 `#F2E6C8` 同色；只改自检断言，不动产品 HTML。
- `tools/token_baseline.json`：§C90 在 `style_1.css` 插入 3 行注释造成 2 条注释裸值行号 +3（11 条总数不变、无新增裸值），刷新行号基线。

## A2E7 接手说明（2026-12-30）

- 段号口径：A2E7 此前把「全量合入豆包 §C85–§C96」记作 §C97；A49E 0.8.7g 中 §C97 指「Atlas Q 表微调」。本版及后续统一以 0.8.7g 的 **§C77–§C103** 编号为准。
- 产品源码与 A49E 线上 `0.8.7g` 逐字节一致；仅同步 A2E7 已确认的 smoke 73 断言与本项目 MD 文档。
- 上线链接不变：`https://a2e7c59f807d83c5c.app.workbuddy.host/?sharecode=F2DJL5MPHT`。

## §C97 Atlas Q 表微调（五大模块与连线画法不动）

按完整 72 条无向边拓扑（覆盖全部 23 模块），只微调 7 个外围模块的 `angle / r_base`，消除真实穿线与 badge 压卡：

| 模块 | 原 `angle / r_base` | 新 `angle / r_base` | 改动 |
|---|---|---|---|
| `im` | `78.5 / 548.7` | `77.5 / 532.2` | −1.0° / −3.0% |
| `fm` | `188.6 / 647.9` | `189.6 / 677.1` | +1.0° / +4.5% |
| `re` | `170.2 / 644.3` | `172.2 / 644.3` | +2.0° |
| `afs` | `320.6 / 635.2` | `321.6 / 635.2` | +1.0° |
| `qm` | `216.9 / 498.3` | `217.9 / 513.2` | +1.0° / +3.0% |
| `pm` | `186.2 / 406.7` | `186.7 / 402.6` | +0.5° / −1.0% |
| `ps` | `346.7 / 536.0` | `345.2 / 519.9` | −1.5° / −3.0% |

- 1440×900 实测：真穿线 0、badge 压卡 0（改前 `fm-mm` badge 压 `pm`），剩 3 条 ≤3.7px 贴角；用户点名的 `co-qm/mm`、`im-ps/ewm`、`im-mm/fi` 全部清零。
- 1280×800 / 1024×768：真穿线 0（改前 1 / 5）；1920×1080 维持 0；900×700 矮窗口仍受 `T(F)` 缩放系数挤压（10 条），但越界 0、重叠 0。
- 五大模块 `pp/mm/fi/co/sd` 与 `renderConnections` 连线画法均未改动。

## §C98 手机适配（≤900px，桌面零影响）

按用户拍板：Atlas 保留环形图 + 卡片等比缩小（不列表化），Findings 表固定首列 + 横滚（不卡片化）。

- **Atlas 舞台整体等比缩放**：`#cardGridArea` 新增包裹层 `#atlasStage`；桌面 `position:absolute;inset:0` 与容器同尺寸，坐标、卡片、连线、badge 完全沿用原逻辑（1440×900 下 0 穿线、0 压卡不变）。≤900px 时舞台固定逻辑尺寸 `1440×830`（与桌面 1440×900 视口同缩放档，§C97 的 7 行 Q 表微调在手机上同样生效），卡片宽高按 `--atlas-scale=.692` 等比缩，标签字号不二次缩保证可辨；guides / SVG 连线 / badge 随舞台 transform 同步缩放对齐。
- **手势缩放与平移**：右下角 `− / ⤢ / ＋` 40×40 控件 + 双指捏合缩放 + 单指拖拽平移（默认可读档 zoom≈0.57、画布居中，`⤢` 一键全图适配），拖拽后抑制误触点击。
- **Radar Findings 表**：≤760px 保持 Entry 列 `sticky left:0`（宽收至 120px），取消 Decision 列右侧冻结，把可滑区还给 Meta / Scan / Status；表头垂直 sticky 保留。
- **触摸目标 ≥40px**：≤768px 顶栏按钮、Atlas Grid/Graph 切换与搜索清除键统一补可点区至 ≥40×40，图标视觉尺寸不动。
- **Codex 详情底部半屏抽屉**：≤768px 由全屏右滑改为 `64vh` 底部上滑抽屉，打开后上半屏仍可见 Atlas 连线与高亮，保留 `safe-area-inset-bottom`。

实测 390×844：三主题均无整页横向溢出、无 JS 报错、可点按钮 <32px 数为 0、23 张卡全部渲染、真实穿线 0；1440×900 桌面舞台尺寸与缩放档与改前完全一致。

## §C99 Atlas 贴角二次微调（用户点名 IM/FI、QM/MM）

§C97 已让 72 条拓扑真穿线归零，但用户反馈 1440 桌面下 `im-mm` 仍擦着 `fi` 角、`co-qm` 仍擦着 `mm` 角；实测最小间距分别为 **5.69px / 7.13px**（线宽 1.5px + 卡片边框使肉眼贴角）。只微调 2 行 Q 表，五大模块与连线画法仍不动：

| 模块 | §C97 `angle / r_base` | §C99 `angle / r_base` | 改动 |
|---|---|---|---|
| `im` | `77.5 / 532.2` | `75.0 / 510.9` | −2.5° / −4.0% |
| `qm` | `217.9 / 513.2` | `219.3 / 513.2` | +1.4° / 半径不动 |

- 1440×900 实测：`im-mm→fi` **5.69 → 13.97px**、`co-qm→mm` **7.13 → 12.23px**；真穿线 0、badge 压卡 0、越界 0、重叠 0。
- 1920×1080：真穿线 0、badge 0；1280×800：真穿线 0、badge 1（与 §C97 持平）；1024×768：真穿线 0、badge 2（新增 `qm-sd→pp` 计数点压卡，五大不动的几何约束下无法兼得）；390×844：真穿线 0、badge 0。
- 仍余 3 处内环贴角 `fm-mm→pm` 2.42px、`co-fm→pm` 3.57px、`pm-pp→mm` 3.72px：均由五大模块间连线决定，不动五大模块时不能进一步拉开。

## §C100 撤销手机端 Codex 64vh 底部抽屉

用户反馈手机屏幕小、64vh 抽屉反而压缩了标准 Codex 的可读区，并要求把内容上下滑。§C98 把 Codex 改为底部抽屉属于自行加项，现撤销 ≤768px 的抽屉规则，恢复豆包版 ≤900px 的**全屏侧滑 Codex**（`width:100vw`、`top:44px`、`height:calc(100vh - 44px)`、`right:-100vw → 0`）；§C98 其余手机适配（Atlas 舞台等比缩放 + 手势/控件、Findings 固定 Entry 列并放开 Decision、触摸目标 ≥40px）全部保留。

- 390×844 实测：打开标准 Codex 后 `x=0, y=44, w=390, h=800, bottom=844`，无横向溢出、无 JS 报错。

## §C101 赛博灯管 / 碎玻璃：5 路跳序轮循 + 1.5s 启辉

用户反馈：单次 0.5s 来不及看清；Attention + Module Map、Meta + Tag Store 两两同闪制造了不存在的配对联动；希望加碎玻璃一起 5 路轮循，且「跳着来，不要老顺时针，上面动一块下面动一块」。

- **拆成 5 路独立相位**，周期统一 17s，每 3.4s 触发一处，严格上下交错、左右跳跃：`Meta Stats(上中, t=0.0s)` → `碎玻璃 Tag::after(下右, 3.4s)` → `Attention(上右, 6.8s)` → `Module Map(下左, 10.2s)` → `Tag Store(下右, 13.6s)`（用户 2026-12-30 调整：Meta 先来、Attention 第三）。`animation-delay` 分别为 `-14.62s / -11.22s / -7.82s / -4.42s / -1.02s`（触发点仍在 86%=14.62s）。
- **单次从 0.54s / 0.31s 拉到 1.5s**（86%→94.8%）：前 ~0.3s 保留镇流器快抖，中段 ~1.0s 稳定高亮留出反应时间，尾段 ~0.2s 回落到 `.24` 暗态；长静默不变，不会变成呼吸灯。碎玻璃同步纳入 17s 周期，保留断口爆白质感，稳亮段压到 2.2 不刺眼。
- 静态刻度与暗态 `.24` 不动；`prefers-reduced-motion` 碎玻璃兜底补 `!important` 生效；作用域锁 `:root.cyber / :root.hud`，商务黑与素笺实测均为 `animation:none` 零命中。
- 浏览器内 Web Animations 采样实测亮起窗口：`Meta 0.4–1.2s / 碎玻璃 3.6–4.6s / Attention 7.2–8.0s / Module Map 10.6–11.4s / Tag Store 14.0–14.8s`，无重叠、无两两同闪；无 JS 报错。

## §C102 拉长静默间隔 + Module Map 线束同步启辉

用户反馈 §C101 每 3.4s 一处、每处 1.5s，安静只剩 1.9s，整屏一直在闪；并希望 Module Map 闪时左边沿那根特意挂的电线一起亮。

- **历史节奏核对**：§C83 基线灯管 `17s` 周期、四块各错约 `4.25s`、单次 `0.54s`；§C91（改前上线版）两组两两同闪、组距 `8.5s`、单次 `0.54s`，碎玻璃独立 `9s` 周期、单次 `0.31s`——静默占比高。
- **周期 17s → 45s，5 路各隔 9s**：保住 §C101 的 1.5s「快抖 + 稳亮 + 回落」可读时长，每处亮 1.5s 后安静 **7.5s**（接近 §C91 的 8.5s 组距），顺序不变：`Meta(0.0s) → 碎玻璃(9.0s) → Attention(18.0s) → Module Map(27.0s) → Tag Store(36.0s)`。触发点移至 90%（40.5s），`animation-delay` 为 `-40.5 / -31.5 / -22.5 / -13.5 / -4.5s`；四条灯管 `:before` 与碎玻璃 `::after`、线束 `::after` 全部显式锁 `45s` 周期，避免沿用基线 17s 造成相位错位。
- **Module Map 线束同步启辉**：`::after` 第 2 层 SVG 线束（左下沿左边沿的两股电线 + 两端端子）经 `@property --wire-arc` 注入 `brightness(var(--wire-arc))`，新增 `@keyframes moduleWireArc`，与 Module Map 左缘灯管同周期同相位（`-13.5s`）同步通电感亮；编号贴与铆钉同处装饰层仅轻微顺势提亮。零新增 DOM、不改图形。
- 浏览器内 45s 全周期采样：亮起窗口 `Meta 0.3–1.3s / 碎玻璃 9.1–10.4s / Attention 18.3–19.3s / Module Map 灯管 27.3–28.3s + 线束 27.1–28.3s / Tag Store 36.3–37.3s`，段间静默 **7.6–7.9s**；`prefers-reduced-motion` 对碎玻璃与线束均加 `!important` 兜底；商务黑与素笺实测 `animation:none` 零命中；无 JS 报错。

## §C103 手机端「点不了 / 难点到」体检补漏

对 390×844 / 375×667 / 360×640 三视口 × 三主题 × 首页/Atlas/Codex/Radar 做遮挡与小目标体检，并用真实点击逐项复核。无整页横向溢出、无 JS 报错，Codex 全屏、Findings 固定首列与横滚均正常；定位并修复 4 处真实可点性问题：

- **Atlas 缩放 `+` 完全点不到**：右下角全局全屏按钮 `#rdrFullscreen`（`z-index:900`）压住 `atlas-zoom-ctrl` 的 `+`（`z-index:30`）。≤900px 将缩放控件整体左移至 `right:60px`，与全屏按钮并排不重叠；全屏按钮位置、首页与雷达视图均不动。
- **Scenario Tag 的 `＋` / `All` 按钮仅 24×22px**：≤768px 补可点区至 `40×40`，图标视觉尺寸不动。
- **Findings 全选复选框与 label 仅 14×14px**：≤768px 将 `.rdr-sel-lbl` 补至 `40×40` 居中，复选框视觉尺寸不动。

实测三视口下上述 6 个控件（zoom `− / ⤢ / ＋`、`＋ / All`、全选）全部真实点击成功、均 40×40；`npm run check` 64/65 PASS、`token_guard` 11/11 PASS。

## 验证

- `python3 build.py` → MD5 `09d6f630884084741819a72967769e26`（2,750,297 B），build `ec6cc7da`
- `NODE_PATH=$(npm root -g) node test/smoke.js` → **65/65 PASS**
- `python3 tools/token_guard.py` → **11/11 PASS**
- 与 A49E 线上 `index.html` 逐字节比对：**一致**

**已确认口径（smoke 73）**：§C87 将雷达区 Demo 字色改为 `--text-primary` 后，赛博下 Demo 为 `#F1F7F5`，Last Scan Header 仍是派生暖金 `#F2E6C8`；商务黑、素笺两者一致。沿用 A2E7 已确认的 §C87 口径（Demo 走 `--text-primary`），产品 HTML 不做额外改动。

## 未改 / 边界

- 不更新项目 MD（README / Product MD / Backlog 等），只维护源码、HTML、CHANGELOG。
- 素笺由另一位 PM 负责；本版未改素笺视觉口径（除承接上游已有的红日与网格线）。
- PARK-1~PARK-5 维持原登记，未落地。
