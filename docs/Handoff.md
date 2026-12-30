[← 文档索引](index.md?sharecode=DDVHGPJTD3)  ·  [← 打开产品应用](/launch.html?sharecode=DDVHGPJTD3)

# Handoff.md — SAPfe 运行总纲（master）

> **owner**：Max ｜ **MD 维护权**：**AI 助手（2026-12-27 起，Max 指令接手；历史维护者 pm1/pm3/pm5/pm8）**｜**本行是 MD 维护权的唯一事实源，别处不重述** ｜ **最后核验**：2026-12-27（当前 = **v0.8.7c / build `0ced3272` / MD5 `0d49f4a8…`**；默认赛博主题；`smoke 40/40` + `token_guard 11/11`；逐条变更见 `CHANGELOG_v0.8.7c.md`，本版交接见 `README_交接_0.8.7c.md`）｜历史核验：2026-09-01 pm8（v0.8.3）、2026-09-04 pm1（v0.8.5）、2026-09-05 pm3（v0.8.5 接管）、2026-12-15（数据清洗收尾）

> ⚠️ **2026-12-27 现状校正（以本段为准；下文 2026-08~09 的历史命令/路径/数字已过时）**
> - **当前版本**：`v0.8.7c`，`<meta name="build">` = `0ced327243a3378969dc636ad702951b`，成品 MD5 = `0d49f4a865724240a8431bcc0be9a1af`（线上 `sapfe-version.txt` 同值）。
> - **当前源码**：`/workspace/SAPfe_v0.8.7c/`（唯一事实源 `src/`；14 个 JS + 3 个 CSS，见 §4 模块地图）；`python3 build.py` 输出 `dist/index.html`、`dist/SAPfe_v0.8.7c.html`、`dist/launch.html`。
> - **当前质量门**：`npm run check` = `python3 build.py` + `node test/smoke.js`（**40/40 PASS**，检查编号至 50）+ `python3 tools/token_guard.py`（**脚本已补回**，基线 11 条，只减不增）。旧文「token_guard 不存在」「16 项冒烟」已作废。
> - **当前发布**：A086 由 `.cloudstudio` 直接静态托管 `/workspace/deploy-086`（8086 端口），改文件即上线；同步清单见 §1「发布（现行）」。平时只更 A086，**大版本或 Max 明确说才推 GitHub**（见 §1.1）。
> - **当前主题**：默认进入赛博（每次打开默认赛博主页，不记上次主题；Alt+T 三态 商务黑→素笺→赛博）；赛博基线 = 豆包2（只保留 Max 确认差异：去白雾、六要素要素色、IP 药丸模块色、战损只切右下、Alt 快捷键）。
> - **文档实况**：逐条变更在 `CHANGELOG_v0.8.7c.md`（权威），本版交接在 `README_交接_0.8.7c.md`，`docs/index.html` 为交付文档索引页。
> **地位**：流程 / RUNBOOK / 状态总控 / **索引（§3 文件索引）**。**不是规则文件**——红线唯一权威在 `Product.md` §0，编码规则唯一权威在 `Coding Conventions.md`（IR-1~8）。任何智能体处理 SAPfe **先读本文件（索引+RUNBOOK），再按 §3 索引读 `Product.md` → `Coding Conventions.md` → `Backlog.md`**。
> **沟通方式**：Max 用**语音**沟通，语音识别（ASR）可能误识别。指令含义不清或疑似误识别时，PM **必须停下向 Max 确认，绝不猜测后执行**（关联 R1 不编造 / LL-3 不谎称完成）。
> 当前锚点与 PM1 UI 更新待同步状态见 `Product.md` 头部。
> 旧版全文（2026-08-25，含全部执行细节）已归档：`backups/md_v0_20260827/Handoff.md`。

---

## 1. RUNBOOK：新 PM 第一件事（目标 5 分钟零口述进循环）

| 步 | 动作 | 通过标准 |
| --- | --- | --- |
| 1 | 读**本文件（Handoff）**：§3 文件索引（每份 MD 负责什么）+ §1 RUNBOOK + §2 上下文纪律 + §5 灾难恢复 | 拿到地图：知道去哪找什么、怎么启动、什么必须停下问 Max |
| 2 | 读 `Product.md`，重点 **§0 红线自检**（5 条红线 + 开工前/完成前 checklist） | §0.2 六条开工自检能默出——红线紧跟导航之后，不延迟 |
| 3 | 读 `Coding Conventions.md`（唯一编码权威，IR-1~8 + 例外表） | 记住：UI 数值只进 token、token 只在 `:root` 一处、发版前三步质量门 |
| 4 | 读 `Backlog.md` | 知道该做什么；一眼看到 OPEN DECISIONS / parked = 必须问 Max 的边界 |
| 5 | **接手自检（LL-2 口径，验证不过不干活）** | 见下 |
| 6 | **登记看板 / 动态**（开工建卡或改状态；触发 D-026 四类事件即发动态） | 照 **§2.1 细则**逐行勾；**不登记 = 违反红线⑤**（2026-08-30 因漏更被 Max 纠正后新增此步） |
| 7 | 进入自主循环（§2） | — |

**接手自检清单**：

```
cd /workspace/SAPfe_v0.8.7c                    # 唯一事实源（src/ + build.py）
python3 build.py                                # 期望输出 MD5 0d49f4a865724240a8431bcc0be9a1af、build 0ced3272
cat /workspace/deploy-086/sapfe-version.txt     # 期望同 MD5 → 线上与本地一致（LL-2）
npm run check                                   # 期望 smoke 40/40 PASS + token_guard 11/11 PASS
```

> **发布（现行，2026-12-27）**：线上 A086 = `/workspace/deploy-086`，由宿主机 `.cloudstudio` 以 `python3 -m http.server 8086` 静态直读（改文件即时生效，无需发布命令）。每次发版同步：`index.html`、`SAPfe_v0.8.7c.html`、`sapfe-version.txt`（=`md5sum index.html`）、`docs/CHANGELOG_v0.8.7c.md`、`docs/README_交接_0.8.7c.md`、`docs/index.html`、`SAPfe_src_v0.8.7c.full.tar.gz`（替换其中 `dist/`、`src/`、`test/`、CHANGELOG、README）。同步前先备份 `index.html.pre-*` / `sapfe-version.txt.pre-*`。
> **发布约定（历史，2026-08~09，已不适用）**：曾走「发布为应用」Skill（`/workspace/deliver`、`tdrive`、`publish.js`），仅作历史记录保留。
> **判活**：`/index.html?sharecode=…` 与 `/SAPfe_v0.8.7c.html?sharecode=…` 两路径任一 200；以 `sapfe-version.txt` 的 MD5 为准。链接按 D-028 不写进 MD，由助手在对话里报。

---

## 1.1 发 GitHub 流程（2026-12-27 起，唯一出处）

| 项 | 约定 |
|---|---|
| 仓库 | `https://github.com/maxhbs/sapfe`（分支 `main`；Pages 由根 `index.html` 跳 `dist/launch.html`） |
| 令牌 | `/root/.sapfe/token`（PAT；只在命令里读，**不写进任何文件或提交**） |
| 推送时机 | **平时只更 A086**；只有大版本或 Max 明确说「传 GitHub」才推 |
| 提交说明 | **一律英文**（全产品无中文） |
| 推哪些 | `src/` 改动、`dist/index.html`、`test/smoke.js`（及本次改到的其它源文件 / README） |
| 不推哪些 | `CHANGELOG_*.md`、`README_交接_*.md`、`docs/`（仓库没有，只在 A086 的 `docs/` 与源码包）；`dist/SAPfe_v0.8.7c.html`（仓库 `dist/` 只放 `index.html`、`launch.html`） |
| 作者 | `git -c user.name="Max" -c user.email="max@users.noreply.github.com" commit ...` |

```bash
rm -rf /tmp/sapfe-push
T=$(cat /root/.sapfe/token)
git clone -q "https://x-access-token:$T@github.com/maxhbs/sapfe.git" /tmp/sapfe-push
cd /tmp/sapfe-push
diff -rq /workspace/SAPfe_v0.8.7c/src src          # 先确认只拷本次改动的文件
cp /workspace/SAPfe_v0.8.7c/src/css/style_2_theme.css src/css/style_2_theme.css
cp /workspace/SAPfe_v0.8.7c/test/smoke.js test/smoke.js
cp /workspace/SAPfe_v0.8.7c/dist/index.html dist/index.html
git status --short && git add <上面列出的文件>
git -c user.name="Max" -c user.email="max@users.noreply.github.com" commit -m "English subject

- English bullet"
git push origin main
rm -rf /tmp/sapfe-push
```

推完核对：`curl -s -H "Authorization: token $T" "https://api.github.com/repos/maxhbs/sapfe/commits?per_page=1"` 看最新 sha 与提交说明；并确认仓库 `dist/index.html` 的 build 与 A086 `sapfe-version.txt` 对应同一版。最近一次：`72e7fd4`（`Release v0.8: cyber battle-damage theming and visual refinements`，对外 tag `v0.8`，build `29fac38e`，md5 `68e35afa…`，与线上站点同版本；前一次 `791f4fb`，build `406ea084`，md5 `794f6137…`）。

---

## 2. 自主运行循环（含上下文纪律，机制化）

> 完整协议见 `Product.md` §0/§8。用户原话：「我只要你们后面能够自己跑起来，不用我一直再跟你们聊天就行。有点偏差是没问题的，后面就调。」

**每个推进单元**：

```
读 Product §0 自检（30 秒）→ 读 Backlog 取活（优先 spec 已定稿项）
  → 1 行方案 sketch（留痕，不阻塞）→ 实现（遵循 IR / MVC / 不硬编码）
  → 自测（build + 受影响路径 smoke）→ 落盘（Backlog 状态 + 本文件 §执行记录）
  → 触红线或遇 Product.md §7 OPEN DECISIONS → 停，写清阻塞，等 Max
  → 循环
```

**上下文预算三防线（D-021/D-022 的强制落地，2026-08-27 机制化——前任 PM 单跑 UI 一整天上下文耗尽失联的事故防线）**：

| 防线 | 规则 |
| --- | --- |
| **① 识别** | 费上下文任务 = 批量 UI 改动 / 全库审计 / 逐文件比对 / 长输出解析 / 大规模重构。**此类任务一律拆给子 Agent，主对话只做设计 + 监控 + 结果回收**（D-021） |
| **② 节奏** | 每完成一个推进单元自问：本单元是否连续 3 轮以上在读长文档/长输出？是 → 下一个单元立即改委派子 Agent，不再自己硬跑 |
| **③ 兜底** | 预估上下文剩余不足 → **立即 handoff**：落盘本文件 §执行记录 + Backlog 状态 + 最新快照，主动告知 Max（D-022），不硬撑到失联 |

**硬编码违规上报（2026-08-27 Max 新增要求）**：
- 出现**任何新增裸值** → 不许静默合入；必须在 digest/回复里向 Max 显式列出（如"本轮新增裸值：……"）。

> ⚠️ 裸值守门脚本 `tools/token_guard.py` **现已补回**（2026-12 起随包，基线 11 条，`npm run check` 里跑；2026-09-01~12 期间曾缺失）。
> **规则本身继续有效**，只是检测手段改为人工 `grep` 比对（见 §4.1）。
> - 例外必须 Max 批准并记入 `Coding Conventions.md` §三。
> - **发生了硬编码但没让 Max 知道 = 违规**（R7 级）。

**其他纪律**：
- **偏差 OK + 记一笔**：偏离预期做下去 + Backlog 记 deferred，不回头问。用户说"先这样/记一笔" = known-issue，不阻塞。
- **digest 节奏**：每完成 3–5 项或遇阻塞产出 digest——做了什么 / 偏离什么 / 卡在哪 / 下一步。
- **发布与回退**：每次构建带内容哈希副本；结构性改动前快照 `backups/`（强制，替代"先问再备份"）。

**PM 操作总纲（WorkBuddy 四模块，D-026）**：任务=对话线程 / 资源=项目盘上传（凭证时有故障，暂以本地 `/workspace` 为准）/ 看板=feature 级大任务块（4 态：待开始→进行中→完成，暂停可插；`完成` 须与 `Backlog.md` ✅ 对齐，防双源漂移）/ 动态=值得 Max 知会的消息（重大决策·红线变更·交付物变化·阻塞风险）。看板/动态纪律详 D-026。

### §2.1 看板 / 动态更新细则（D-026 强制落地｜**2026-08-30 PM4 补**，红线⑤ 的落地手段）

> **为什么立此节**：D-026 只定义了「看板=feature 级大任务块 / 动态=值得知会的消息」，**但没有触发条件表** ——
> 2026-08-30 实测：动态已**两天未更**（最新停在 8-28）、看板**缺当前焦点任务**（只有"Radar 技术债收口"，无"Radar 双链路开发"）。
> Max 原话「老是忘」。自此**以本表为准：可勾选、可追责**。未更新 = 违反**红线⑤**（交接连续性·不得失联）。

**看板**（feature 级大任务块，4 态：待开始 / 进行中 / 暂停 / 完成）

| 触发事件 | 动作 | 时限 |
| --- | --- | --- |
| 接手新 feature（开工） | 建卡 → 状态`进行中`；描述含**范围 / 验收 / 约束** | 开工前 |
| feature 完成并验收 | 状态`完成`；描述补**验收证据**（MD5 / 测试结果） | 验收当场 |
| 卡住等 Max 或等依赖 | 状态`暂停`；描述写清**阻塞原因** | 卡住当时 |
| 阻塞解除复工 | 状态`进行中` | 复工当时 |
| 发现看板与 `Backlog.md` 状态不一致 | **立即对齐**（`完成` 须与 `Backlog.md` ✅ 对齐，防双源漂移） | 发现当时 |

**动态**（D-026 四类：**重大决策 · 红线变更 · 交付物变化 · 阻塞风险**）

| 触发事件 | 动作 | 时限 |
| --- | --- | --- |
| 交付物变化（版本上线 / MD5 变更 / 交付目录变化） | 发一条，含**验证结果与链接** | 发布当场 |
| 重大决策拍板**或决策变更** | 发一条 | 决策当时 |
| **触犯红线 / 纪律违规**（如违反 D-021） | 发一条，**写自省与今后口径** | 发现当时 |
| 出现阻塞风险（P0 定时炸弹、硬顺序依赖、等拍板项） | 发一条 | 发现当时 |
| 维护权 / 分工变更 | 发一条 | 变更当时 |
| 每日凌晨自查 | 当日有实质推进且未发过 → 补一条进度播报 | 每日凌晨 |

**反例（不建 / 不发，防流水账）**

- 看板**不**放细粒度任务（单个函数改动、单次测试）与每日琐碎改动
- 动态**不**报流水账（修 typo、跑测试、本地小改未上线）
- **判据**：**Max 需要知道才能做决策、或才能放心** → 发；否则 → 只落 MD

**两条易错口径**

- **链接**：动态**可以且应该**写发布链接（D-028 仅约束「MD 不写域名」；动态是给 Max 看的通道，不写等于让他猜）
- **工具**：看板 `mcp__wb-issues__todo_*` ｜ 动态 `mcp__wb-issues__project_message_*`

**每日自查纪律（MD 持续保鲜，不等交接）**：
- **触发**：① Max 主动提醒；或 ② **每天凌晨** PM 自行总结当日工作。
- **动作**：回顾当日做了什么 → 判断 6 份 MD（及 `UI Design` / 源码 / HTML）是否需更新 → 该改即改，**不要拖到最终交接才补**。
- **更新范围含 HTML**：产品文件（`SAPfe_v0.8.7c.html` + `src/`）的改动也计入——功能 / 文案 / 配色等任何落地变更，MD 须同步。
- **本地优先**：现阶段 HTML 暂放本地 `/workspace` 即可（不强制每次推项目盘 / 线上）；但 MD 与看板 / 动态须随工作实时保鲜。

---

## 3. 文件索引（MECE：各管一事，唯一事实域）

| 文件 | 唯一事实域（此处说了算，别处只指针） |
| --- | --- |
| **`Product.md`** | 产品契约、**红线唯一权威（§0）**、完成度、用户画像、数据契约、交付定义、parked/OPEN DECISIONS |
| **`Coding Conventions.md`** | **编码规则唯一权威**（IR-1~8 + 例外表 + 加 token 标准步骤） |
| **`Handoff.md`**（本文件） | RUNBOOK、自主循环机制、技术栈/构建/测试、反推与灾难恢复、决策索引、执行记录 |
| **`Data Structure.md`** | Schema v3（18 字段）、4 表结构、扫描闭环、主源、Data Template |
| **`UI Design.md`** | Design Tokens 明细、模块/要素/场景色、四大视图 as-built、UI 复盘决策 |
| **`Backlog.md`** | 待办唯一出处（P0-P2 / F-UI / P-UI 系列）、版本路线图 |
| **`Testing.md`** | 测试唯一事实域（方法论/工具/判定标准/台账/教训/Max 裁决；Handoff 只留指针） |
| **`CHANGELOG_v0.8.7c.md`** | 版本逐条变更（权威） |
| **`README_交接_0.8.7c.md`** | 本版交接：发布流程 / 线上与版本 / 赛博口径现状 |
| `docs/index.html` | 交付文档索引页（版本徽章、本次更新、文档卡片） |
| 开发件 | 源码 `/workspace/SAPfe_v0.8.7c/src/`（14 JS + 3 CSS）+ `build.py`；产物 `dist/index.html`（= `SAPfe_v0.8.7c.html`）+ `dist/launch.html`；线上 `/workspace/deploy-086/` |

> 旧规则标签（`C1–C9` / `RL*` / `LL*` / `Rx` 在 Handoff 的历史文本）已收敛：红线 → `Product.md` §0；编码 → `Coding Conventions.md`。冲突时一律以后者为准。
> 旧"代码铁律 C1–C9"（PM4 起草）已被 IR 覆盖：C1-C3→IR-1/2/3、C4/C8→IR-1、C5→RL-1/LL-2/3、C6→R6/R7、C7→R1、C9→D-021/D-022；历史全文见备份 `md_v0_20260827/Handoff.md`。

---

## 4. 技术栈 / 构建 / 测试

**技术栈**（唯一详版在此，`Product.md` 只指针）：
- 纯原生 JS（ES5 风格）：无框架、无构建依赖；JS 按 `src/_build_order.txt` 顺序拼接，CSS 按 `src/_css_map.txt` 注入。
- 手写 CSS（CSS 变量驱动主题）：基线 token 在 `src/css/style_1.css` 的 `:root`（深）+ `:root.light`（浅）；布局/组件在 `src/css/style_0.css`；赛博主题在 `src/css/style_2_theme.css`（`:root.cyber` / `:root.hud`，§C0–§C20）。
- localStorage 持久化（扫描结果 + 布局偏好 + 扫描配置）；零后端；MVC（Model `app-model.js` / View `app-view.js`+`radar-view.js` / Controller `app-controller.js`）。
- 构建：`python3 build.py` 零依赖，输出 `dist/index.html` + `dist/SAPfe_v0.8.7c.html`（同字节）+ `dist/launch.html`，注入内容派生 build hash。

**`src/` 模块地图（2026-12-27 实测：14 JS + 3 CSS）**：

```
src/_preamble.js  _build_order.txt  _css_map.txt
src/constants.js                    # token 派生 tokenColor()、模块配色、Atlas 布局、i18n
src/data/sapfe-meta.js              # SAPFE_META 263 条（schema v3，18 字段含 uuid）
src/data/sapfe-meta.baseline.js / .draft.js / .extra.js
src/data/radar-scan-mock.js         # 首开 Mock 种子
src/data/radar-scan-store.js        # RadarScanStore
src/data/tag-store.js               # TagStore（Scenario→Tag）
src/data/meta-store.js              # MetaStore
src/model/app-model.js              # 加载/转换/查询/搜索
src/view/view-assets.js             # 内联 SVG/图标等静态资产
src/view/app-view.js                # Header/Atlas/Cockpit/Tag + GraphEngine（含连线集成点数字）
src/view/radar-view.js              # RadarPanel：六要素+比对+Sources+决策+LLM 扫描
src/controller/app-controller.js    # 事件路由 + 主题 + Alt 快捷键（S/A/R/T/C/L）
src/hud-decor.js                    # 赛博 HUD 装饰层
src/main.js                         # bootstrap
src/css/style_0.css / style_1.css / style_2_theme.css
build.py  index.template.html  launch.html  dist/  test/smoke.js  tools/token_guard.py
```

### 4.1 质量门命令（发版前统一跑，IR-7；日常小改只验受影响路径）

```
npm run check     # = python3 build.py + node test/smoke.js + python3 tools/token_guard.py
```

- **`build.py`**：拼回单文件 → `dist/index.html`（同时写 `dist/SAPfe_v0.8.7c.html`、复制 `dist/launch.html`）。
- **`test/smoke.js`**：Playwright 冒烟，当前 **40/40 PASS**（检查编号到 50；桌面 1440×900 + 手机 390×844 两档）。
- **`tools/token_guard.py`**：**已补回**（2026-09-01 曾缺失，现随包）；基线 `tools/token_baseline.json` 11 条，**只减不增**。新增裸值 → FAIL；`--baseline` 重建须先说明理由。
- 发版口径：三项全绿；构建哈希与 `sapfe-version.txt` 一致；同步清单见 §1「发布（现行）」。

### 4.2 冒烟测试 `test/smoke.js`（2026-09-01 新增，雷达区专项）

**环境**：`playwright-core` 已装（`package.json` devDependencies），浏览器用沙箱预置 Chromium，
**不下载浏览器包**：

```
/root/.cache/ms-playwright/chromium-1208/chrome-linux64/chrome
```

换沙箱后若目录不存在：`npx playwright install chromium`，或改 `test/smoke.js` 顶部 `CHROME` 常量。

**实现要点（后来者勿踩）**：
- **必须走 http，不能用 `file://`**——`file://` 下页面 fetch 本地 `sapfe-version.txt` 会触发
CORS 报错，被误判成"页面有 JS 错误"。脚本内置极简静态服务（随机端口）规避。
- **雷达 CSS 是运行时注入的**（`radar-view.js` 末尾 `document.head.appendChild(style)`），
所以测样式必须在页面跑起来后测；改 `dist/` 里的静态 CSS 副本**不生效**。
- **截断类断言必须在窄容器下测**：宽容器里文字不溢出，`scrollWidth <= clientWidth` 恒真 → 假通过。
脚本对桌面(560px)/手机(360px)两种宽度分别断言，并同时查 `white-space` / `text-overflow`。
- **改完测试要自证有牙齿**：强行注入回归 CSS 看它是否报错。第一版就因容器太宽而假通过过。

**早期 16 项检查清单（2026-09-01 版，仅作历史；现行 `smoke 40/40`、编号至 50，以 `test/smoke.js` 为准）**：

| # | 检查项 | 怎么判 |
| --- | --- | --- |
| 1 | 页面加载无 JS 报错 | `pageerror` + `console.error` 均为 0 |
| 2 | 雷达区渲染 | body 含 `Last scan` |
| 3 | Mock 标识 | body 含 `Mock · Meta` |
| 4 | Mock 时间 | body 含 `9999-12-31` |
| 5 | 桌面进度条 `white-space` 非 nowrap | computed style |
| 6 | 桌面进度条文字完整可见 | `scrollWidth <= clientWidth` |
| 7 | 缺 module/element 条目被丢弃 | `_diffScanToMeta` 灌 4 条（1 正常 / 缺 el / 缺 mod / 全缺），断言后 3 条零泄漏 |
| 8 | 正常条目仍被处理 | findings 数 > 0 |
| 9 | 手机端无 JS 报错 | 同 1，iPhone 390×844 |
| 10 | 手机端雷达区可见 | body 含 `Last scan` |
| 11 | 手机端 Mock 标识 | body 含 `Mock · Meta` |
| 12 | 手机端 9999-12-31 | body 含 `9999-12-31` |
| 13 | 手机端无横向溢出 | `scrollWidth <= clientWidth` |
| 14 | 手机进度条 `white-space` 非 nowrap | computed style |
| 15 | 手机进度条未启用省略号 | `text-overflow !== ellipsis` |
| 16 | 手机进度条文字完整可见 | `scrollWidth <= clientWidth` |

**覆盖范围声明（别高估）**——能测：JS 报错 / 渲染 / Mock 显示 / 进度条截断 / module-element 丢弃逻辑 / 手机布局溢出。
**测不了**：真机视觉效果、Max 手机浏览器缓存、真实 LLM 联网返回。

### 4.3 测试委派纪律（Max 2026-09-01 指令）

**主对话不亲自跑测试**——测试是费上下文任务，交给子 Agent 跑，主对话只做设计与解读结果（IR-9 / 红线⑤）。
委派时给子 Agent 的任务描述须包含：① 跑 `npm run check`；② 逐项回报 `npm run check` 结果（当前 smoke 40/40）；
③ 有 FAIL 时贴出实测值（不要只说"失败了"）；④ **只报告，不改代码**（改代码回主对话决策）。

### 4.4 数据注入法（测试关键，勿用 `_handleJSONImport`）

```
// 在 page.evaluate() 中执行：
const c = window.__SAPFE_CONTROLLER__;
const kind = c._detectPayloadKind(data, 'replace');
const incoming = (kind.rows||[]).filter(x => x && (x.id || x.name));
window.TagStore._tags = [];                          // replace: 先清空
window.TagStore.importTags(incoming, { source: 'manual' });
// 然后才 _openWideCodex(id) 或 _handleAllTags(...)
```

- 门禁要点：全视图冒烟 0 console error；截图目视核对；改动触及核心能力（API/扫描）→ 真触发一次请求；cockpit↔场景↔back 往返正常；All Tags 多级返回正常。

---

### 4.5 雷达区提示词自测运行手册（pm3 2026-09-05 立，Max 授权；2026-09-06 瘦身为指针）

**定位**：让 PM（含 pm3 自己）能**零口述、全自动**地跑雷达扫描提示词测试 → 读结果 → 改 prompt → 重建 → 发布，闭环落地。**完整运行手册已于 2026-09-06 全部迁入 `docs/Testing.md` §2（测试唯一事实域），本节只留红线要点。**

**改动边界（红线，要点保留；全文 → `Testing.md` §2.2）**：雷达区提示词**只动 `src/view/radar-view.js`**——三常量（`RADAR_ELEMENT_MEANINGS` / `RADAR_MODULE_GLOSSARY` / `RADAR_REFMODULE_SEMANTICS`，模块顶层 class 外）+ 三注入点（`_llmMatrixScan` / `_llmGenerateForModules` / `_llmApiCall`）；三常量与 `_llmMatrixScan` 内联副本必须**逐字一致**；**其余 11 个 JS + 2 CSS 已定型，勿动**（除非 Max 另行授权）。违反此边界 = 超出"仅提示词优化"承诺。

**测试专用 key（TEST\_API\_KEY，Max 2026-09-05 特批，严禁用于生产）**：配置与用法 → `Testing.md` §2.3（本沙箱已落 `/workspace/SAPfe/.env`）。

> **📌 完整运行手册 / 方法论 / 闸门 / 台账 / 教训 / Max 裁决 → `docs/Testing.md`（2026-09-06 立，本节细节已全部迁入）。**

---

## 5. 反推 & 灾难恢复（硬流程，网盘通道老坏，必留）

**背景**：交接包可能只有 Handoff 文档 + 成品 HTML、没有 `src/`。最新 HTML 的 `<script>` 内保留了原始文件横幅注释（`/* ===== constants.js ===== */`），可据此反推。

```
# 灾难恢复（沙箱被清、只剩交付物时）：
# 首选项目盘（tdrive）——它是耐久存储，且不依赖会轮换的线上域名：
#   tdrive: 目录 UcblUAiFzqng → 下载 SAPfe_v0.8.7c.html（或 `SAPfe_src_v0.8.7c.full.tar.gz` 直接拿源码；A086 `docs/` 同目录）
cd /workspace/SAPfe_v0.8.7c
# 将取回的 HTML 置于本目录（live_app.html）后执行：
python3 _recover.py        # 反推 src/ + build.py + index.template.html
python3 build.py           # 字节级复原
```

**反推方法**：① 抽 2 个 `<style>` 块 → 2 个 CSS；② 按 JS 模块横幅切回 12 个源文件（边界连续无重叠）；③ 字符串替换注入点 → `index.template.html`；④ 零依赖 `build.py` 拼接回单 HTML。
**关键坑**：JS 用 `"".join(js_parts)` 零分隔拼接（`"\n".join` 会在边界多插 `\n`，破坏字节级一致）。
**验证口径**：反推产物 vs 线上 HTML **字节级 MD5 一致** + 构建幂等 + 各模块语法通过。
v0.8.2 已验证此闭环：初版 `repo/` 经 `build.py` 复现 MD5 `1588e7a2…` 与线上逐字节一致（2026-08-27 PM2 首验）；同日晚，PM 未交接的最新本地构建 `e58934dd`/`2becb08c` 经 `_recover.py` 反编译回 `repo/`，`build.py` 重建 MD5 `2becb08c…` **逐字节一致**，12 模块 `node --check` 全过。反编译脚本：`/workspace/SAPfe/_recover.py`。

---

## 6. 决策索引（D-001 ~ D-030）

> 已拍板条目只增不删。摘要为一行式；完整原文见备份 `md_v0_20260827/Handoff.md` §历史决策。

| ID | 标题 | 状态 |
| --- | --- | --- |
| D-001 ~ D-015 | 多对话架构 / 项目盘 / Git / 状态外化 / 活文档 AI 写 / DoD 落盘 / 接口契约 / 短周期轮换 / 启动包 / 暂不建 Skills / 三关口 / 决策权下放 / 红线机制 / 可逆性 / 决策前置 | 已拍板 |
| D-016 | User Profile 与宪法冲突以宪法为准 | 可逆自决·待复核 |
| D-017 | 项目专属红线 R-11/R-12 | R-12 已并入 RL-2；R-11 维持草案 |
| D-018 | Max 校准红线 RL-1/2/3（基准=Atlas+标准 Codex） | **已拍板（最高）** |
| D-019 | R1-R7 升级"已确认" | 已拍板 |
| D-020 | 质量门改"重门+轻门" | 已拍板 |
| **D-021** | **主对话只做设计+监控，开发走独立子 Agent（不占主对话上下文）** | **已拍板（见 §2 三防线）** |
| **D-022** | **上下文上限预警 + 主动 handoff** | **已拍板（见 §2 三防线）** |
| D-023 | 雷达静默 fallback 事故 → LL-1/2/3 + 唯一链接 | 已拍板 |
| D-024 | 交接文档整合为 5 个 MECE 主文件（2026-08-15） | 已拍板 |
| D-025 | 颜色例外色 + 预留候选色：单一定义归 `UI Design.md` §2.1，别处只指针（铁律＝例外色永不进 `DERIVE_MAP`、预留色未启用禁止引用） | 已拍板 |
| D-026 | WorkBuddy 四模块用法（任务=对话 / 资源=上传 / 看板=大任务块 / 动态=值得知会的消息）+ 每日凌晨自查纪律（MD 含 HTML 持续保鲜，不拖到交接） | 已拍板 |
| **D-028** | **线上链接不写进 MD**（Max 2026-08 拍板）：发布域名 = `a`+`md5(沙箱 runtimeId)[0:16]`，每换 PM / 沙箱必换域名，固定不下来（Max 原话：「我是希望固定的，但每次换 PM 都得给一个新的链接，所以也就固定不下来」）。因此 **6 份 MD 一律不记录具体域名**，链接由 PM 在对话里直接报给 Max；MD 只写发布通道与交付约定。⚠️ 配套坑：旧链接**不会消失**、只会冻结在发布那一刻，且应用可能挂在根路径——**判活必须 `/` 与 `/SAPfe_vX.html` 两路径都测**（当前 X = **0.8.5**） | 已拍板 |
| **D-027** | **Hub 布局规则（2026-08-28 Max 口述拍板）**：① In 靠左 / Out 靠右为主，排不下再依次往 45° → 上下走；② 页签之间、页签与箭头**零 overlap**；③ 布局**先算后画、不写死尺寸**，密度低时横向往里收 + 纵向铺开（"两个椭圆"）；④ In/Out **双磨砂色**，且必须 `ColorDerive.frosted(正色)` 派生，禁止手写 hex | 已拍板 |
| **D-029** | **发布节奏（2026-12-27 Max 定）**：日常只更 A086；大版本或 Max 明确说「传 GitHub」才推；GitHub 提交说明一律英文；流程见 §1.1 | 已拍板 |
| **D-030** | **赛博基线 = 豆包2（光影版）**：只保留 Max 确认的差异（去白雾、六要素要素色底、IP 药丸模块色、战损只切右下、Alt+S/A/R/T/C/L 快捷键）；其余按豆包2 原值；基线 `style_0/style_1` 不动 | 已拍板 |

---

## 7. 执行记录（滚动窗口：只留最近版本相关，旧的归档）

> 2026-08-15 ~ 08-24 的全部执行细节（UI 颜色 token 统一、Label 配色、模块色单点统一、Graph 视图实现细节等）已归档至 `backups/md_v0_20260827/Handoff.md`；**仍然有效的结论**已回填各 MD：颜色事实 → `UI Design.md`，待办 → `Backlog.md`，红线 → `Product.md` §0。

### 2026-08-24｜v0.8.2 发布（PM5/PM6，线上现行版）

- 宽版 Codex 默认 Obsidian 场景图谱（通用 GraphEngine，Atlas 模块图复用）+ Atlas 内 Obsidian 选项；两处 bug 修复（图谱回退空白 / Scanner 图标 iOS 塌缩）；图标全量补 SVG 固有尺寸。
- 发布满足 LL-2：线上 title `SAPfe v0.8.2` / MD5 `1588e7a2`，与本地构建一致。

### 2026-08-27｜PM2 接手（本轮）

- **基线验证通过**：线上 `1588e7a2` = 本地 `SAPfe_v0.8.2.html`；源码 `repo/`（Max 提供的 COS 链接解包）经 `build.py` **字节级复现**线上版 → `repo/` 即 v0.8.2 权威源。
- **雷达技术债定位（TD-R1~R7）**：核心 = **无官方源抓取层**（"比对官方主源"实为 LLM 离线自评）+ 真实引擎 `radar_scan.py` 未接入 + 默认 SIMULATED 颜色。详 `/workspace/SAPfe/PM2_接手笔记_雷达技术债.md`。
- **MD 体系整理（Max 授权"先开始整理"）**：Handoff 708 行 → 精简为 RUNBOOK+指针+机制；红线归位 `Product.md` §0 收敛成 checklist；旧版全文归档 `backups/md_v0_20260827/`。**PM1 UI 更新已改未发布**（线上仍 v0.8.2），待 PM1 交付细节后由 PM2 核验同步。
- 治理问题与整理方案：`PM2_治理问题_待整理清单.md` / `PM2_MD调整方案_无缝交接设计.md`。

### 2026-08-28｜PM3 接手：TagStore Hub 布局重构（本轮，**已发布**）

- **决策**：Hub 布局规则由 Max 拍板为 **D-027**（见 §6），落地于 `app-controller.js` `_layoutHubNodes()`（密度感知"两个椭圆"、In 左/Out 右零 overlap）+ `main.css` `.scn-hub-radial`（自适应 viewBox）+ `design-tokens.css` In/Out **双磨砂色**（经 `ColorDerive.frosted()` 注入）。
- **源码改动**：commit `85f9767`→HEAD（明细见 git log）。核心 = Hub 自适应布局 + 双磨砂色。
- **验收（DoD）**：产物 `SAPfe_v0.8.2.html` MD5 `7c532b09`；Playwright 实测容器 1059px、1280×800 与 1440×900 一致，3 档密度（4/6/10 节点）均 **0 页签重叠 / 0 箭头穿页签 / 0 文字截断**。
- **发布**：交付目录 `/workspace/deliver`（约定见 §1），线上根=`交付索引页`、`/SAPfe_v0.8.2.html` 逐字节一致（LL-2 满足）。**链接按 D-028 不写进 MD**，已对话告知 Max。
- **项目盘覆盖同步**：推至 **2026-08-29 凌晨**执行（Max 指令），见 `Backlog.md` 明早待办；本地 `/workspace/deliver` 已就绪。
- **待 Max 定夺**：低密度"往里收"与"in 尽量靠左"张力，当前折中（4 节点左留 95px）；要更贴边则 `densityScale` 下限 `0.72`→`1.0`。
- **待 UI 出 MD（刻意未动手）**：LIS / Matrix 两处根因已定位，归 `Backlog.md` P-UI-13 / P-UI-14，等 UI 的 MD 再改，避免返工。
- **宽版 Codex 自适应（P-UI-15，已收敛至全布局统一）**：**List/Matrix/Swimlane/Hub 四布局全部**按 details 区自适应（2026-08-29 按 Max 要求收敛，原仅 List/Matrix）。统一三区域容器 `.wcx-meta`/`.wcx-details`/`.wcx-notes`（notes `margin-top:auto` 贴底）；JS 注入 `wide-${layoutKey}` 让 CSS 对四布局生效。规则 `width:fit-content` + `min-width:var(--codex-panel-w)` + `max-width:min(1100px,100vw-40px)`；间距走 root token `.wcx-meta/.wcx-notes`→`--sp-2`(8px)，`.scn-meta` 宽版覆盖 `padding-bottom:--sp-2`（去掉原硬编码 12px）。**收敛**：删 `--codex-min-content:468px`，改 `--codex-panel-w:500px`（= 标准 Codex 面板宽，单一事实源，引用不硬编码；min 跟着它、max=1100）。验收见 `Backlog.md` P-UI-15；UI 决策落 `UI Design.md` §3。产物最终 MD5 `4b032da8`（契约 15/15 通过；Hub 内部几何经 `_fitHub` 双 rAF 重构 + 横轴优先/椭圆两档修正，细节见 `Backlog.md` P-UI-15 收尾注）。

### 2026-08-30｜PM4 整合 PM3 源码包（8-29 22:57 重传版）

- **背景**：PM3 将源码与产物推至项目盘（8-29 22:57），与本沙箱 PM4 分支分叉。整合前快照 `backups/repo_pre_merge_20260830_整合前/`。
- **方法**：以 `backups/repo_pre_p0fix_20260829_000157/`（8-29 00:01，与盘上版在 `main.js` / `app-model.js` / `sapfe-meta.js` / `tag-store.js` 上字节相同）为**共同祖先**做三方比对 —— `diff(祖先, 本地)` = PM4 改动，`diff(祖先, 盘上)` = PM3 改动。
- **结论**：17 个文件中 8 个相同、7 个单向改动可直接采用、**2 个"冲突"实为零重叠**：
- `radar-view.js`：PM3 仅改 **1 行**（Cockpit 大数字 5 层 `text-shadow` → 2 层浮雕），PM4 改 1096 行 → 采纳其 1 行。
- `main.css`：PM4 改 `.rdr-llm-*`（Scanner 配置区），PM3 改 `.scn-hub-*` / `.wcx-*`（Hub + 宽版 Codex），**选择器零重叠** → 并集（740 + 99 = 839 行）。
- **改动落点**：`design-tokens.css` / `app-view.js` 用盘上（PM3 `_fitHub` 重构 + `--hub-*` token）；`radar-view.js` / `constants.js` / `app-controller.js` / `radar-scan-store.js` / `meta-store.js` / `build.py` 用本地（PM4）；`main.css` 并集。
- **验收（DoD）**：产物 `SAPfe_v0.8.3.html` MD5 **`3e38faed`**；13 模块 `node --check` 全过；三视图（atlas/cockpit/radar）切换 0 console error；Hub 实测 `--hub-circle-r=44px`、中心圆 88px、`material_ledger` 6 节点（与 PM3 记录一致，视觉零回归）；Radar 回归：accept 隔离 8/8、同名 entry 交叉不串台、本地 diff 单测 18/18。脚本 `tests/smoke_merge_20260830.js`。
- **⚠️ 待办（不阻塞）**：`build.py` **不更新 `<meta name="build">`**（硬编码 `e58934dd`）、`sapfe-version.txt` 缺失 → 版本校验形同虚设。修复前**必须先修 `main.js` KEEP 白名单正则**（见 `Backlog.md`），否则一修 build hash 就会清空用户数据。

### 2026-08-30 深夜｜PM5 接手（新沙箱）：源码恢复 + KEEP 修复（本轮）

- **接手与恢复**：PM4 当夜失联，Max 传 HTML + 给线上链接。`_recover.py`（按 §5 重写，合成样例先行自测）反推 `repo/`：build 两次幂等、**产物 MD5 == 线上 `/`（HTTP 200）== Max 上传件 `7f3a008c`，字节级一致**；11 JS + 2 CSS 全过 node --check。`/SAPfe_v0.8.3.html` 404（应用挂根路径，两路径判活规则再次命中）。本 `repo/` 即唯一权威源，已打包 `/workspace/deliver/SAPfe_src_v0.8.3.7f3a008c.tar.gz`。
- **基线勘误**：文档旧记 `3e38faed` 为被覆盖的中间构建；线上现行 = `7f3a008c`（title 仍 v0.8.3）。**PM4 深夜段进度超文档**（已回填 `Backlog.md`）：#3 完成（`RADAR_STATUSES` 已 7 档含 new/unmatched @ radar-view.js:173，`_diffScanToMeta` 已接入 `_doScan` @ :3668）、A3 完成（IP 字母序 C(n,2) 提示词 @ :887-1208）、A5 完成（Direct Findings 独立行 :2582）、`data/radar-llm-v1.js` 已删（LLM 运行时逻辑保留）。A1/A4 待对 PM4 笔记核意图（笔记随失联暂缺）。
- **P-GOV-03 前半（KEEP 修复）**：键名审计坐实两处错杀风险——TagStore 实键 `sapfe-tags.v0815`（KEEP 误写 `sapfe-tags.v1`）、RadarScanStore 实键 `sapfe.scanresults.v2`（误写 `.v1`），一旦清理分支激活即清空用户 Tag/扫描结果。修复 `main.js` KEEP：改按实键、旧键名一并保留（防未知遗留）、补 `sapfe_build_v1`。单测从改后源码抽真值：15 keep + 7 wipe 全过；`node --check` 过。**后半（build hash 机制）不动**，守硬顺序。新构建 `74483017`（未发布）。
- **环境限制**：本沙箱无 tdrive / wb-issues（看板/动态工具不可用），状态以 MD 为准；
  ~~playwright 未装，冒烟门禁待装后补跑~~ → **已于 2026-09-01 闭环**：`playwright-core` 已装 + 沙箱预置 Chromium，
  冒烟脚本 `repo/test/smoke.js`（16 项）可用，命令 `npm run check`。详见 §4.2。
- **发布（Max 当轮授权）**：KEEP 修复版以标准名 `SAPfe_v0.8.3.html` 上线（Max 指令文件名不带后缀，版本号仍 v0.8.3），源码包同行发布；线上 `/`、`/SAPfe_v0.8.3.html`、tar.gz 实测 200，MD5 与本地逐字节一致（应用 `74483017…` / 源码包 `ebaa358a…`）。本沙箱无 PM4 发布记录 → **新链接**（D-028 不写入 MD，已在对话报 Max）；旧链接冻结 `7f3a008c` 不动。发布目录修订见 §1；`deliver/archive/` 留存旧基线原件。

### 2026-08-31｜pm7：Radar 明细表 UI 整治 + 彩虹环（已发布）

- 雷达 Finding 明细表多轮 UI 修复（表头/展开行底色、字号收敛 11px、Element/Module 分色、竖线常量、Decision 边框）；Cockpit 彩虹环改 `@property --ring-angle` 自转（对齐 PM4 v0.8.3a）。**未引新 token**，全部复用既有。
- 验收：`build.py` 幂等 + `node --check` 过 + 关键改动落产物；线上 `/` 与 `/SAPfe_v0.8.3.html` 两路径 200。
- 硬编码上报（IR-1）：引入裸 `#fff` ×3（表头文字 + 勾选计数），无 white-on-brown token，待 Max 调色收编（见 `UI Design.md` §5）。
- 待 Max：明细表色值明日调色定稿；雷达区字体/字号/字重清单待阅。
- 沙箱事件（与产品无关）：Genie IDE 预览多次"自动重启失败"，已修沙箱配置，未触产品产物。

### 2026-09-01｜pm7：雷达规则澄清 + 两项产品决策落 Backlog（未动代码）

- **提示词打磨（已发 `93848eb`）**：标准扫描回到只给 scope+fields；不急着判 OK，逐字段 exact match 才 OK；模型自报 training 抓回显示在 Last Scan 抬头（不在行项目）。OK 判定 `_compareFields`（radar-view.js:532）从紧，空值/不符一律暴露。
- **两项决策记 Backlog 待办 #6 / #7**（按 §8.1 MECE，未动代码）：① Meta 内嵌演进路线（🅿️ 待讨论：389=首次内迁，雷达补全至 ~1000；内嵌过大需导出桥；当前 389 内嵌保持不变直到 Max 换值）；② 雷达 Findings 过滤规则 firm（仅 exact match 判 OK，OK/unscanned 两档可隐藏，其余一律暴露哪怕判错）。
- 回写可信度已勘（`radar-view.js:3386`→`meta-store.js:347`）：accept 落 MetaStore+ChangeLog 正确，但仅 localStorage 无导出；`parentName` 接受不持久为缺口（派生字段无列）。

### 2026-09-01｜pm8：Mock 种子定型 + 去兜底 + 自动化冒烟（已发 `dd2f7374`）

- **What/Why（Max 指令）**：① 全局禁 fallback（唯一例外＝首开 Mock 展示）；② Mock 走正常链路、不写死；③ 改完由子 Agent 跑测试，主对话不跑；④ 先对齐 MD 再动手。
- **Change（代码）**：
- `src/data/radar-scan-mock.js`（新建，取代已删的 `radar-scan-results.js`/`RADAR_SCAN_V1` 92 条）：RET×BP 5 条全 `new`，`seedVersion` 现为 `ret-bp-3`（**改种子内容必须 bump**，否则老设备 localStorage 里旧种子永远不被顶替——这是"手机上还是老 COPP"的根因）；`run.ts = "9999-12-31T23:59:59Z"`（Max 指定远期时间）。
- `radar-view.js`：① Last scan 抬头加 `Mock · Meta` 标识（仅 `run.mock` 为真时显示）；② 抬头 scope 改读 `run.scope`，不再拿 UI 勾选冒充（原硬编码 CO+PP 是 bug）；③ `_diffScanToMeta` 删掉 `els.length===1 ? els[0] : ""` 兜底，模块/要素缺失的条目直接丢弃不生成 finding；④ 进度条 `.rdr-progress-label` 去 `nowrap/ellipsis`；⑤ 扫描 prompt 加 MANDATORY 字段示例。
- **Change（文档，本轮主职）**：`Handoff.md` §4 重写为 4.1 质量门 / 4.2 冒烟测试 / 4.3 委派纪律 / 4.4 数据注入；`§7` 本条记录。勘误 9 处：`tools/token_guard.py` **不存在**（`Handoff`/`Coding`/`Product`/`UIDesign` 四处引用全改人工比对）、`src/js/` 路径层不存在（5 处）、`radar-scan-results.js` 已删（3 处）、"playwright 未装"已闭环（`Backlog` #4）。
- **交接物刷新**（红线⑤）：`deliver/SAPfe_v0.8.3.html` 原为今晨旧构建 `27ab3c12`，已刷为线上现行 `dd2f7374`；源码包原缺失（沙箱轮换丢失），已重建 `deliver/SAPfe_src_v0.8.3.dd2f7374.tar.gz`。**8 份交接物现已齐备**（6 MD + HTML + 源码包）。
- **DoD**：`npm run check` 过（`build.py` + `test/smoke.js` 16 项全 PASS）。

### 2026-09-04｜pm1：雷达扫描提示词领域规则校准 + 产物带版本号（已发 `f7853034`）

- **What/Why（Max 指令）**：雷达扫描提示词补领域规则，消除模型把多功能事务码当显示码、RET×TD 漂成 Retention、AFS×BP 幻觉通用码等问题；产物文件名带版本号，便于回溯。
- **Change（提示词 / 领域模型）**：
- 补 **TD 要素定义**（TRANSACTION DATA = BP 产出的数据对象；tcode 只收显示该单据/凭证的码，按语义不写死 03；每个 TD 必是某 BP 产物，refModule 指向其 BP 模块）。
- **BP/TD 事务码按语义不写死编号**：同一功能 create/change/display 变体族只留 create；多功能码不算显示码。
- **enh 归位字段**（是字段不是要素，不参与 scope 确定）；修正示例要素值。
- **模块表 23 个**（ret/afs 消歧：RETAIL 零售 / APPAREL & FOOTWEAR；fm/fscm/tr/re 偏财务；ewm/gts/tm/qm/pm/ps/plm/ibp/cx 行业；gr/im/arb 待校正）。
- **refModule 语义**（主模块归属 + Atlas 显示回退逻辑；例 Plant/Material/Customer/Credit Control Area）——代码 424 处引用，已落 v0.8.5。
- **Change（构建）**：`build.py` 从 `constants.js` 读 `APP_VERSION`，产物输出同字节版本化副本 `SAPfe_v0.8.5.html`（实测 live title `SAPfe v0.8.5`、build `f7853034`）。
- **DoD**：线上 `/` 与 `/SAPfe_v0.8.5.html` 两路径 200（实际挂在根路径）；构建幂等、模块表与 refModule 经代码核验在 v0.8.5 生效。
- **待做（未闭环）**：雷达扫描另两处提示词 `_llmGenerateForModules` / `_llmApiCall` 仍是旧口径，待同步（见 `Backlog.md` #8）。
- **pm1（refModule 待做，H7）**：雷达提示词加 refModule 语义——MD 侧已补（本记录 + `Product.md` §3.0 / 要素判定规则）；代码侧主模块归属 + Atlas 显示回退逻辑待闭环验证（Backlog #9）。

### 2026-09-05｜pm3（接手）：#8 提示词同步 + #9 refModule 语义块补（新构建 `47d1dedb`）

- **What/Why（接 PM1 review）**：PM1 复核指出 refModule 那行此前被误标 ✅——424 处只是字段（SCAN\_FIELDS），语义块从没写进代码；且 `_llmGenerateForModules`/`_llmApiCall` 两处提示词仍是旧口径（缺 23 模块表 / BP·TD 按语义 / refModule 语义）。
- **Change（代码）**：`radar-view.js` 顶层新增三个共享常量 `RADAR_ELEMENT_MEANINGS` / `RADAR_MODULE_GLOSSARY` / `RADAR_REFMODULE_SEMANTICS`（与 `_llmMatrixScan` 口径一致），注入 `_llmGenerateForModules`、`_llmApiCall`（findings + 普通双模式）、`_llmMatrixScan` 三处提示词；`_llmGenerateForModules` 补注入 `schema.rules`（此前完全缺字段/refModule 规则）。
- **DoD**：`node --check` 过；重建 HTML 字节级可复现（反编译→重装 MD5 与线上 `f7853034` 一致，验证管线可信）；新内容哈希 `47d1dedb`。**未升版本号**（红线：版本只 Max 定）。
- **遗留（#9 代码侧）**：Atlas 渲染层（`app-view.js`）仍按 `module` 分组、未消费 `refModule` 做显示回退——属显示设计决策，待 PM1 给规格，不盲改。

### 2026-09-05｜pm3（续，msg-20）：雷达自测运行手册 + 构建脚本 + 重发（`47d1dedb` 未变）

- **What/Why（Max msg-20）**：让下一任 PM 零口述接手雷达区测试；沉淀踩坑 + 一键跑测→改提示词→重建→发布闭环；确认代码改动仅提示词优化。
- **Change（基础设施）**：
- 新增 `build.py`（/workspace 根）：只把单文件构建里的 `view/radar-view.js` 块替换为 `src/view/radar-view.js`，其余 11 模块字节级保留；幂等验证 MD5 回 `47d1dedb`（`--check` 报字节一致）。曾一度因插入多余换行致 `6a3b46a9` 漂移，已修正为 `START+src` 直拼。
- `Handoff.md` §4.5 新增「雷达区提示词自测运行手册」：改动边界 / `test_radar_scan.js` 用法 / P1–P9 计划 / test-card / 6 条已知坑 / 自动化闭环 8 步。
- **Change（代码）**：本轮**无**——`radar-view.js` 提示词相对 #8/#9 交付版未改（即 msg-20 前已落地的三常量 + 三注入点）。代码改动严格限于提示词优化，与 Max 约定一致。
- **DoD**：`node --check` 过；`build.py` 幂等 MD5=`47d1dedb`；重发后两路径 200；链接对话报 Max（D-028 例外行已刷新）。
- **遗留**：P3+（fi×td / mm×td 等）待跑，继续打磨提示词。

### 2026-09-05｜pm（接手）：abc 线上反编译 + 接管发布（新链接 a63b3078…）

- **What/Why（Max「全盘接手」）**：需在本沙箱拥有可编辑源码与可控线上；abc（`47d1dedb`，含 #8/#9 提示词三常量）为权威基线，a61（`988c0278`，缺三常量）为回退版不采用。
- **Change（代码/基础设施）**：按 §5 从 abc 线上 HTML 反推 `src/`（11 JS + 2 CSS，含 `radar-view.js` 顶层 `RADAR_ELEMENT_MEANINGS` / `RADAR_MODULE_GLOSSARY` / `RADAR_REFMODULE_SEMANTICS` 三常量）+ `index.template.html` + `build.py`；新建 `_recover.py`；11 模块 `node --check` 全过。本轮**未改任何提示词/逻辑**（仅建立管线 + 接管发布）。
- **DoD**：`build.py --check` 重建 MD5 与 abc 逐字节一致（`47d1dedba517955af1a039eb5a4e61d2`）；发布新链接 `/` 与 `/SAPfe_v0.8.5.html` 两路径 200、内容 MD5 同 abc；版本号保持 v0.8.5（`build` meta `f7853034…` 不变）。
- **链接（D-028 例外行特许，对话亦报）**：<https://a63b3078bac2819c7.app.workbuddy.link>

### 2026-09-05 夜｜pm（接手）：雷达自测 harness 重建 + L1 四场景实跑（未动 prompt）

- **What/Why（Max「全盘接手」+ 今夜目标）**：让模型按格式返回全量准确 scan 值；按 §4.5 测试阶梯 L1 从 1 模块+1 要素起步，先看 scan 值再决定 diff（Max 原则：值不对不跑 diff）。
- **Change（基础设施）**：重写 `test_radar_scan.js`（pm5 重建，零依赖纯 Node）：从 `radar-view.js` 抽三常量 + `_llmMatrixScan` 模板注入、复刻 `_scanSchema` 9 字段、直连 siliconflow `deepseek-ai/DeepSeek-V3`（temperature 0.05）、健壮解析（JSON.parse→``` ``json 围栏→unwrap 嵌套/异名 key）、实现 §4.5「字段闸门」、**dump 全 9 字段**（name/lv/par/tc/tb/sub/ref/cfg/enh，原仅 5 字段缺 name/cfg/enh）、落 ```test\_results/.md`。测试专用 key 落`.env` + §4.5「测试配置」段（Max 特批，勿用于生产）。
- **实跑 L1（子 Agent 派跑，主对话留上下文）**：
- `co×os`：15 条 gate 15/15 PASS；OS tcode 可空豁免正确；观察 `Functional Area` 返 `FM_FUNCTION`（非标，真实应为 OKBD）。
- `fi×td`：15 条 gate 15/15 PASS，但 **8/15 违反 TD 显示码铁律**（过账/创建/运行码当显示码）。
- `mm×td`：15 条 gate 15/15 PASS，**8/15** 同违规（MIGO/MB22/MI04/MIRO/ME47/ME67 误当显示码）。
- `fi×bp`：15 条 gate 15/15 PASS，违规 1 条（FB03 display 未收敛到 create FB01）。
- **结论**：**格式/结构全量准确（9 字段、闸门全 PASS），语义准确性未达标**——TD 要素"多用途码误判"仍普遍（fi×td / mm×td 各 53% 违规），即 P3 担心的点。按 Max 原则**今晚不动 `radar-view.js` 提示词**，打磨留明日。
- **DoD**：harness 调通 + 4 场景 test-card 落 `test_results/`；版本号未变（v0.8.5，基线 `47d1dedb` 不动）。
- **待做（明日）**：① 打磨 TD tcode 提示词——硬性约束 td.tcode 只收 display 码（建 post/change/run/MIGO 排除清单 + parked/held 显示专用白名单 FBV3）；② 补跨模块 td 用例验证 refModule 回填（当前全空因 home=fi/mm 合规，无真实跨模块样本）；③ BP create-only 收敛后校验（fi×bp #3）；④ 之后按 L2（2 模块+2 要素）→ L3（ip 两两组合）推进。

### 2026-09-05 夜续｜pm（接手）：L1+L2+L3 续跑 + harness 参数解析修复（未动产品 prompt）

- **What/Why（Max「继续跑」，目标明早看到每次 scan 返回有效值）**：扩展场景覆盖、修测试基建 bug；语义打磨仍留明日（守「值不对不跑 diff」）。
- **Change（测试基建）**：`test_radar_scan.js` 参数解析由"位置成对"改为"按已知要素码(os/ra/ip/bp/md/td)vs 模块码识别"——偶数多模块 IP 不再错把模块当要素（如 `co fi pp ip` 曾解析成 modules=[co,pp] 把 fi 当要素）。纯测试工具改动，未触产品 `radar-view.js`。
- **实跑（子 Agent 派跑，主对话留上下文）**：
- `mm×bp`：15/15 gate；BP 收敛 OK，但 **MI04/MI07 漏收**（违反 MM 特殊规则），MI02/MI03 正确排除。
- `fi×ra`：15/15 gate；1 违规（`Financial Statement Version`/FSE1 配置节点混入）；table 被 15/15 硬填（ra 本可空）。
- `fi×md`：**最大语义缺口**——15/15 gate，但仅 ~5/15 真主数据，约 10/15 是配置/IMG 节点（Fiscal Year Variant/Chart of Accounts/Tax Code/Posting Key…）混入。
- `fi sd ip`：fi-sd 对覆盖；subModule/refModule 全空(0/15)、混入单模块 FI 配置、#14 错挂 CO。
- `co fi pp ip`：解析修复后正确枚举三对 co-fi/co-pp/fi-pp；但模型仍只吐 CO 单模块条目，三对实质未覆盖、两端模块未体现。
- **总判断**：结构层每次 scan 均全量有效（9 字段、无空壳、无解析失败）；**语义层普遍未达标**——TD 显示码、MD 混配置、IP 单模块、OS 准确性（co×os 已见 `FM_FUNCTION` 应为 OKBD）、BP MI04/MI07。
- **明早待你拍板的不确定点（子 Agent 记录）**：
  1. `mm×bp` 的 MI04/MI07 是作为独立 entry 新增，还是作为 related tcode 并入 Physical Inventory？建议独立 entry（name=录入盘点结果/差异过账，sub=MM-IM）。
  2. 是否把"MM 特殊规则 / IP 两端模块"下沉为 harness 硬 gate（避免误报 15/15 PASS）？建议是。
  3. `fi×ra` 的 #7 删还是换成真实 FSV 报表条目？table 字段对 ra 是否保留？
  4. `fi×md` 的 #1 Company Code（组织单元 vs 广义主数据）、#6 Vendor ref=mm / #7 Customer ref=sd 口径？
  5. IP 的 subModule/refModule 是否应承载"集成对两端模块"（当前 schema 定义不对齐）？
- **DoD**：7 场景（co×os/fi×td/mm×td/fi×bp/mm×bp/fi×ra/fi×md/fi sd ip/co fi pp ip）test-card 全落 `test_results/`；harness 参数解析修复并回归通过；版本号未变（v0.8.5，基线 `47d1dedb` 不动）。

### 2026-09-06 晨｜pm5：雷达提示词三轮打磨（首次动产品 prompt）+ Max 裁决落地

- **What/Why**：Max 昨夜裁决 5 条（BP 多步流程 tcode 通用规则 / ra table 只求值对 / Company Code 属 os / Vendor→mm / IP 语义待定），并要求"明早看到每次 scan 都返回有效值"。故首次动产品提示词，三轮迭代到语义达标。
- **Change（产品 `radar-view.js`，只改三常量 + `_llmMatrixScan` 内联副本）**：
  1. **TD 显示码**：删明文禁用清单 → 闭合式正向白名单（KIND 1/KIND 2）+ 按**形态**排除（过账/暂存/修改/清账/冲销、run/job/程序、工作清单、主记录显示、配置对象）+ 收尾自检门；MM 侧白名单扩容（ME43/ME48/VL33N/MMBE，MB03 统一收货发货转储不按移动各起一条）。
  2. **BP 多步流程 tcode**：改写为"**只排除 change/display，其余实际操作步骤全量收**"（Max 纠正旧 create-only），补 Physical Inventory（MI01+MI04+MI07，排除 MI02/MI03）、Invoice Verification（MIRO+MRBR+MIR6）、Outbound Delivery（VL01N+VL06O）三例。
  3. **os / md 互斥判别**：两段各复述同一口诀——md = **有业务实例**的对象（可创建单个、有编号、能挂过账）；os = **承载对象的框架/层级/维度**（不会把一笔业务过账到一个层次结构）。撤掉 md 的 10 项正例与 os 的点名式排除。
  4. **OS tcode**：必须给 T-code，**禁止**函数模块名/程序名/表名，无把握留空（修好 `FM_FUNCTION`→`OKBD`）。
  5. **refModule**：补 `Vendor -> "MM"`。
  6. **基建发现**：`_llmMatrixScan` 仍内联 ELEMENT MEANINGS 与 GLOSSARY 副本（历史 #8/#9 分叉**未修干净**），本轮已同步，两处逐字一致。
- **Change（测试基建 `test_radar_scan.js`）**：新增按要素条目上限 `ELEMENT_MAX_ENTRIES = { td: 9 }`（默认 15），支持 `--max=N` / `SAPFE_MAX_ENTRIES=N` 覆盖；userPrompt 写 HARD LIMIT + 解析后 `slice` 双保险。
- **DoD**：fi×td / mm×td **9 条 9 条全清、0 违规、0 编造**；co×os 污染 0/15；fi×md 真主数据 9/15；mm×bp 守住 MI01+MI04+MI07。`node --check` 全模块通过，`python3 build.py` 成功（dist MD5 `3e9eb52f…`，版本号仍 v0.8.5）。
- **未发布**：按"值不对不发布"原则，IP / RA 未打磨完，**未推线上**；待 Max 定夺。
- **COMPLETENESS 已解决（Max 09-06 澄清 Q1）**：产品 `radar-view.js:1270` 的 `COMPLETENESS: … enumerate the FULL standard set. A scan that omits standard entries is a failed scan.` Max 确认**不冲突**——"完整标准集"= 真实存在的 entry（真实 2 个就列 2 个），它只说"别漏真实有的"，不强制条数；且 `_llmMatrixScan` 的 userPrompt（`:1371`）已是"real value or empty form"，与 Max 意图逐字一致。TD 编造根因是测试脚本硬要 15 条（已撤），非此句。故**不改 COMPLETENESS**。

---

### 2026-09-06 续｜pm5：Max 再澄清（Q1/Q2/Q3）+ 第五轮打磨

- **What/Why**：Max 澄清三点——① Q1 真实优先：有就全量准给、没有空、编更差；不知 15 条来源、不要降到 9。② Q2 refModule=主模块/归属模块（多模块共用同 object 时维护基本信息，应用模块填了优先用其字段、否则用主模块；os/md 非必输）。③ Q3 提示词不成熟时不跑 diff，PM 自判 scan 值：os 仅 SPRO 配、md 前台可建实例；Cost Element=md、Company Code=os；那 5 个（Tax Code/Payment Method/Document Type/Fiscal Year Variant/Chart of Accounts）是配置非 md。
- **Change（测试 `test_radar_scan.js`）**：恢复 `ELEMENT_MAX_ENTRIES={}`、`DEFAULT_MAX_ENTRIES=15`（仅安全截断）；userPrompt 改"return ALL genuinely-existing entries, do NOT invent to reach a number, fewer is correct, empty array if none"（撤掉条数压力）。
- **Change（产品 `radar-view.js` 三常量 + `_llmMatrixScan` 内联副本同步）**：md 段加**三向划分**（md/os/config）+ **显式排除配置清单**（Tax Code/Payment Method/Document Type/Fiscal Year Variant/Chart of Accounts/Posting Key/Number Range/Field Status Variant）+ Cost Element=md 正例 + Company Code=os 反例 + 决定性 config 自检门；os 段 refModule 澄清为主模块/归属模块、非必输。
- **DoD/结果（自判，未发布）**：
- `fi×ra`：15/15 全真报表，FSE1/GLPCT/FS00 类配置动作**清零** ✅（RA 铁律生效；本轮补跑了第四轮漏的 fi\_ra）。
- `co×os`：10/10 全真组织结构（层次/组/类别），**0 md 污染**；refModule **0/10 全空**（正确——均 CO 自有结构、无跨模块归属要记）✅。
- `fi×md`：9/15 有效 md（G/L/Vendor/Customer/Asset/Bank/Cost Center/Profit Center/Internal Order/WBS）+ **6 误判**（Tax Code/Payment Method/Document Type/Fiscal Year Variant/Chart of Accounts 当 config、Company Code 当 os）；Cost Element 漏 ❌。
- 哨兵 `fi×td`/`mm×td` 9/9 零违规码、`mm×bp` 15 零违规码，md/os 改动**未波及** td/bp ✅。
- **关键发现**：md 段提示词已写硬（三向+排除清单+自检门），但 **DeepSeek-V3 先验太强**，仍把 config 当 md 返回——属**模型能力限制**，非提示词没写（fi\_ra/co\_os 同款写法已生效，证明写法对、仅 md 这一要素模型不服从）。
- **未发布**：守"值不对不发布"，fi×md 仍不达标，未推线上；版本仍 v0.8.5。
- **md 误分类处置（Max 09-06 拍板）**：取 **(a) 继续磨提示词**，拒 **(b) 黑名单兜底**。理由：产品无黑名单、无 fallback（唯一例外＝雷达初始化 Mock），本质靠提示词让模型自分清 md/os/config；不在产品/测试编排除清单。

### 2026-09-06 续｜pm：scope 优先测试法落地（`--scope` 模式首跑）

- **What/Why（Max 09-06 定方法论）**：磨提示词分两步——**先测 scope 再测字段**。新增 `test_radar_scan.js --scope <mod> <el>`：加载 `sapfe-meta.js` 作基线、只问 entry 集合（不填字段）、与 Meta 对账（matched/missed/extra + 污染标记），落 `test_results/<scope>_scope.md`。
- **首跑结论（核心）**：问题在**精确率非召回**——模型过枚举。
- `fi×md`：Meta 基 5（Customer/G/L/Vendor/Bank/Asset）/ 模型 12；召回 5/5，多出 7（CO 主数据 Cost Center/Profit Center/Internal Order/WBS 错挂 FI + FI 组织单元 Functional Area/Business Area/Credit Control Area 当 md）。
- `mm×td`：Meta 基 7 / 模型 16；召回 6/7，多出 10（过账类 Goods Issue/Transfer Posting/Reservation 违显示规则 + SD 交货错挂 MM）。
- **待磨要素**：md（模块归属 + FI 配置 carve-out）、td（仅显示 + 模块边界）最需磨；召回尚可先不动。
- **基建发现**：app 内 "Determine scope first" 复选框（`radar-view.js:3202`）仅记 `scanMode` 标志，`_activeScanFields`（:1429）不读 `scopeFirst` → **未真正收窄请求**（仍发全 9 字段）。测试脚本自己控 scope，不依赖它。
- **未发布 / 未改 prompt**：本任务只建测试能力 + 跑测；提示词打磨待 Max 看结果后定。

### 2026-09-06 续｜pm：Pass 1（os+md scope）打磨达标

- **结果（temp 0，各场景连跑两次稳定）**：`co×os` 2/2 满分（从 22% 精确率）；`fi×md` 5/5 满分（从 42%，配置节点/CO 对象/组织单元三类污染清零）；`co×md` 6/6 命中，唯一多出＝WBS Element（真实 CO/PS 主数据，走 diff 判 new）。
- **验证有效的方法论（后续 td/bp 打磨沿用）**：
  1. **末位闸门**：DeepSeek-V3 只服从提示词**最后位置**的指令块，埋在常量中部的规则形同虚设 → 关键约束写进 userPrompt 末尾（harness 的 `FINAL SCOPE GATE`，将来即 app scope-first 第二段提示词）。
  2. **点名归零（最重要）**：常量里每出现一个对象名都是对模型的"返回邀请"——排除清单点名 = 反向启动。Tax Code 被点名 ~40 次时 8 个配置节点全漏，点名归零后 fi×md 满分。教学只留概念 + 末位一条测试。
  3. **ELEMENT LOCK**：scope = module × element（Max 定），返回条目 element 必须严格等于所请求要素，禁止改标签塞入。
  4. **过账目标测试**：md = 过账以其为目标；SPRO 规则/变式只是贴在凭证行上的属性（cfg 字段值），永不是条目。
  5. **正面锚点**：os 给"顶层组织单元 + 典型 1~6 个"的样子（CO = Controlling Area + Operating Concern）；md 数量提示收紧 4–8。
- **测试口径**：`callLLM` temperature 0.05 → **0**（"每次 scan 有效"要求可复现的 argmax 行为；0.05 抖动会让单次采样当不了判据）。
- **Max 拍板补充**：scan 值合理**不补 Meta**——HTML diff 判 new、出 finding 后 Max 决定是否进 Meta（pm 不直接动 `sapfe-meta.js`）。**name 即身份**：scope 返回 id/module/element/name，identity 靠 name（LLM 生成的 id 与 Max 的对不上，这是当初选 name 弃 id 的原因）；对账按 name+module 匹配，提示词要求"最短标准名"（G/L Account 而非 General Ledger Account，防改名漂移）。

### 2026-09-06｜pm：scope 阶段收官 + `docs/Testing.md` 立册 + §4.5 瘦身

- **scope 阶段收官**：6 场景（co\_os / fi\_md / co\_md / sd\_td / mm\_td / mm\_bp）+ 3 哨兵零回退，FINAL SCOPE GATE 定型，产品常量零改动；已知判定（GR 归 bp / 伞条目不算 bp / 命名漂移走 finding）记 `Testing.md` §2.4。
- **`docs/Testing.md` 立册**（Max 拍板）：测试唯一事实域（方法论 / 工具 / 判定标准 / 台账 / 教训 / Max 裁决），雷达区提示词测试独立 section + 未来测试域预留结构；§3 文件索引加行；§4.5 细节全部迁入、瘦身为指针。
- **下一步**：fields 阶段（试点 fi\_md / sd\_td；判定标准 → `Testing.md` §2.5，标注待起步）。

---

### 2026-12-27｜v0.8.7c 现状（AI 助手维护）

- **版本**：0.8.7c，build `0ced3272`，MD5 `0d49f4a8…`；`smoke 40/40` + `token_guard 11/11`。
- **当日**：赛博回调（六要素/IP 语义色、战损只切右下）→ 六要素选中光环改回豆包2 → Alt 快捷键组（S/A/R/T/C/L）→ 标准 Codex 条目去左竖条 → 赛博基线统一回豆包2（hover 外光三层/常态内光）→ 全站去左竖条 + Atlas 模块卡内晕对齐 + 六要素选中去框线/光影 → 推 GitHub `f500142c`。
- **现状口径**：默认主题赛博；基线 `style_0/style_1` 未动；赛博只改 `style_2_theme.css`；共用绘制仅剩待办一处：图连线数字气泡（`app-view.js` 1993–2003，仍为基线硬编码配色）。
- **文档**：`CHANGELOG_v0.8.7c.md` 第 1–27 条；`README_交接_0.8.7c.md`；本轮校正了本文件 2026-08~09 的过期路径/数字，并新增 §1.1 GitHub 流程、D-029/D-030。

## 8. 如何更新本 handoff

- **MD 维护权归 AI 助手**（2026-12-27 起，Max 指令；此前为 pm1/pm3/pm5/pm8 轮流维护）；本批 9 份 MD 由助手负责保持与代码/线上一致。**对 tdrive 项目盘的任何写操作必须先展示变更、经 Max 确认**（本地 `/workspace` 写入无需确认）。
- **原地更新**，不建带时间戳副本；每次实质更新改顶部"最后核验"。
- **MECE 不重复**：红线只在 `Product.md` §0；编码规则只在 `Coding Conventions.md`；技术栈/构建/测试只在本文；场景数量/完成度只在 `Product.md`；UI 决策只在 `UI Design.md`；数据模型只在 `Data Structure.md`；待办只在 `Backlog.md`。
- **执行记录滚动**：只留最近版本相关；归档前提是"仍然有效的结论已回填各 MD"。
- **不臆造**：所有 SAP 事实 / 数字 / 红线措辞照抄源文件，不编造、不"润色"出新断言。
- tdrive 位置：活跃根 `NwKTSGouDmmK`；本 Handoff 文件夹 `NfHtIclsAluj`（归档子目录 `Archive/`）。同步纪律见 `Product.md` §4.6（D7）。

### 8.1 MD 写作纪律（PM2 2026-08-28 立，强制；完整原文 → `backups/MD维护规则_PM2_20260828.md`）

**定位**：交接 MD = 给下一任 5 分钟零口述接手。只存 **结论 / 决策 / 事实映射**，不存思考过程 / 试错流水。判断：下一任读到这段能否直接干活？能 = 合格；要先听你讲"当时怎么想的"才懂 = 流水账。

**更新落点（MECE · 唯一事实域）**：改任何事实前先定位归属文件，只改那一处，别处只指针不重述：

| 事实类型 | 唯一归属 |
| --- | --- |
| 红线 / 质量门 | `Product.md` §0 |
| 编码规则 / token 步骤 | `Coding Conventions.md` |
| 技术栈 / 构建 / 测试 / 运行总纲 | 本文（Handoff） |
| 场景数量 / 完成度 / 产品决策 | `Product.md` |
| UI / 颜色 / 字体 / 交互 | `UI Design.md` |
| 数据模型 / schema | `Data Structure.md` |
| 待办 / Backlog 条目 | `Backlog.md` |

**改动动作 → 落点（免推断漂移）**：改颜色/字体/间距 → `UI Design.md`；改 token/派生链 → `UI Design.md` §2.1 + `src/css/style_1.css`；改编码规则 → `Coding Conventions.md`；改构建/测试/运行 → 本文 §4；改场景/完成度 → `Product.md`；加/关待办 → `Backlog.md`；改数据 schema → `Data Structure.md`；改某 MD 自身 owner/核验日期 → 该 MD 顶部元信息 + 本文 §8。

**怎么写（每段答四问）**：① 是什么（What）② 为什么（Why，引 Max 指令/事实，不编造）③ 改了什么（Change，文件/函数/token 带路径）④ 怎么验收（DoD）。**严禁**：试错过程（"先试 A 不对又试 B"）、讨论轮次、"我和 Max 来回"、中间态/废弃方案、情绪/状态、与别处重复的铺垫。**过程去哪**：试错/迭代 → git commit message 或 `backups/`，绝不进交接 MD。

**体量 / 真实性**：原地更新，不建带时间戳副本；执行记录滚动（§7 只留最近版本，旧细节归档前先把有效结论回填各 MD）；**删比加重要**，过时/重复直接删；数字（MD5/行号/token）须来自代码或产物，不得凭记忆；tdrive 项目盘写操作须先展示变更、经 Max 确认（本地 `/workspace` 无需确认）。

**结构变更须经 Max 批准（PM3 2026-08-28 补）**：6 份 MD 即全部权威源，各自 MECE、各有 section。**新增 MD 或新增 section（含本文新增子条款）必须先经 Max 同意**，不得自行开。在现有 section 内增补条目（如本 § 内加一条规则）可直接落，但仍须遵循"一处一事实、别处只指针"。

**规则自身会陈旧（应用前先自检）**：ownership / 维护权条款随项目推进会失效。改动时顺手核对顶部「最后核验 / owner / 维护权」元信息，过期就改，不把 stale 条文当真理。

---

*本文件是 SAPfe 运行总纲（master）。与 `Product.md` / `Coding Conventions.md` / `Data Structure.md` / `UI Design.md` / `Backlog.md` 各自独立、合起来覆盖项目全貌（MECE）。*

SAPfe 交付文档 · 由 Handoff.md 渲染
