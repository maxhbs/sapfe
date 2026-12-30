[← 文档索引](index.md?sharecode=DDVHGPJTD3)  ·  [← 打开产品应用](/launch.html?sharecode=DDVHGPJTD3)

# Testing.md — 测试总册（唯一事实域：测试）

> **owner**：Max ｜ **定位**：SAPfe 全部测试知识的唯一事实域——方法论 / 工具 / 判定标准 / 结果台账 / 教训 / Max 裁决，一份文件让下一任 PM 零口述接手任一测试域。
> **与 Handoff 的关系**：`Handoff.md` §7 管**时间线**（何时发生了什么），本文件管**"怎么测、测到哪、怎么判"**；测试域内容冲突时，**本文件是唯一权威**。
> **立册**：2026-09-06（pm，Max 拍板；雷达区提示词测试知识自 `Handoff.md` §4.5 / §7 迁入）。
> **2026-12-27 现状核对**：当前质量门 = `npm run check`（build + `test/smoke.js` 40/40，编号至 50 + `tools/token_guard.py` 11 条基线）；当前源码包 `test/` 仅 `smoke.js`，**`test_radar_scan.js` / `.env` / `test_results/` 未随包**，§2 雷达提示词 harness 需按本节重建；Meta 现值 **263 条**（本节旧文 263 条（现）为历史）。

---

## 0. 使用方式（何时读我）

| 场景 | 读哪节 |
| --- | --- |
| 接手任何测试任务 | 先通读本文件 §0/§1，再跳到对应域 |
| 做雷达区提示词测试（当前重点） | §2 全节；跑 scope 看 §2.4，跑 fields 看 §2.5 |
| 开新测试域 | §3（先经 Max 批准再立 section） |
| 只想知道"某天为什么这么定" | §2.7 Max 裁决记录 |

---

## 1. 通用测试纪律（跨测试域，Max 定）

**总目的**：雷达区 LLM scan **每次返回有效值**；测试知识落盘，让下一任 PM **零口述接手**。

**方法论（跨域适用）**：

| 条目 | 内容 |
| --- | --- |
| 覆盖顺序 | 先测五大模块 **fi / co / mm / sd / pp** |
| scope-first | 先磨 entry 集合（scope），再磨字段值（fields） |
| 精确率优先 | 过枚举 / 错挂模块是主要失分因，召回通常尚可 |
| 委派纪律 | 测试和开发**派子 Agent**，主对话只留给与 Max 的沟通（D-021 / Handoff §4.3） |
| 复现性 | **temp 0**（要求可复现的 argmax 行为，采样抖动不能当判据）+ **关键场景连跑两次**的稳定性协议 |

**Meta 的角色（Max 2026-09-06 定）**：
- Meta（`src/data/sapfe-meta.js`，263 条（现））**只是参考，不是标准答案**。判断 scope 以 **PM 自身的 SAP 判断为准**，只有真不确定才翻 Meta 或问 Max。
- 认为 scan 值合理**不补 Meta**——后面 HTML diff 判 **new**，出 finding 后 **Max 决定是否进 Meta**。
- **改 Meta 口径是 Max 的事，PM 不提**（pm 不直接动 `sapfe-meta.js`）。

**委派核实机制**：子 Agent 回报后必查三样——① 文件时间戳；② 关键数值；③ 被声明"未动"文件的 mtime。不轻信口头回报。

---

## 2. 雷达区提示词测试（当前重点域）

### 2.1 目的与两阶段（scope → fields）

- **scope = module × element，没有别的**。`config` / `enhancement` 是两个**基石字段**（产品 UI 即"六要素卡 + 两基石条"），**不是要素、不参与 scope 决定**（Max 2026-09-06）；scope 定下后 scan 再回填 cfg/enh 等字段。

| 阶段 | 测什么 | 身份口径 |
| --- | --- | --- |
| ① scope | 只问 entry 集合：name + module + element | **name 即身份**——LLM 生成的 id 不可靠，对账按 **name+module** 匹配 |
| ② fields | scope 稳了之后测其余 8 字段（lv/par/tc/tb/sub/ref/cfg/enh） | 判定标准见 §2.5 |

### 2.2 改动边界红线

雷达区提示词**只动 `src/view/radar-view.js`**：

| 类别 | 对象 | 位置（radar-view.js） |
| --- | --- | --- |
| 三常量 | `RADAR_ELEMENT_MEANINGS` / `RADAR_MODULE_GLOSSARY` / `RADAR_REFMODULE_SEMANTICS` | :4 / :55 / :80（均 class 外模块顶层） |
| 三注入点 | `_llmMatrixScan`（矩阵扫描）/ `_llmGenerateForModules`（无基线模块）/ `_llmApiCall`（findings + 普通双模式） | :1222 / :1116 / :1507 |

- 三常量与 `_llmMatrixScan` 内联副本**必须逐字一致**（2026-09-06 晨曾发现历史分叉，已同步；改常量必查两处）。
- **其余 11 个 JS + 2 CSS 定型勿动**（除非 Max 另行授权）。违反此边界 = 超出"仅提示词优化"承诺。

### 2.3 工具 harness（含 API key 纪律与配置）

**测试工具 `test_radar_scan.js`**（/workspace/SAPfe 根，零依赖纯 Node；不改任何源码）：
从 `radar-view.js` 正则抽取三常量 + `_llmMatrixScan` systemPrompt 模板，复刻线上口径，直连 siliconflow 调 `deepseek-ai/DeepSeek-V3`（endpoint `https://api.siliconflow.cn/v1`，**temperature 0**），解析返回、校验、落 `test_results/`。

**两种模式**：

| 模式 | 用法 | 产出 |
| --- | --- | --- |
| fields（默认） | `SAPFE_LLM_KEY=... node test_radar_scan.js <mod/el 任意个>`（逐参数按要素码 os/ra/ip/bp/md/td vs 模块码归类；例 `co os fi bp` = modules=[co,fi] elements=[os,bp]） | 全 9 字段 dump + 闸门校验 → `test_results/<scope>.md` |
| scope | `node test_radar_scan.js --scope <mod> <el>`（加载 `sapfe-meta.js` 263 条（现）作基线对账） | matched / missed / extra + 污染标记 → `test_results/<mod>_<el>_scope.md` |

- `ip` 要素遇 ≥2 模块按入参模块字母序**两两配对**（`co fi pp ip` → co-fi / co-pp / fi-pp 三对，不是全库对）。
- **CLI 坑**：mod / el 必须**空格分开两词**（`--scope sd td`）；下划线连写 `--scope sd_td` 会把 `sd_td` 当模块名 → Meta baseline=0 → 全部误报 extra。
- **条数上限**：`ELEMENT_MAX_ENTRIES` 现为**空 `{}`**、`DEFAULT_MAX_ENTRIES=15` 仅作安全截断（userPrompt 要求返回真实存在的全部条目 + 解析后 `slice` 双保险）。历史：td 曾硬限 9（`{td:9}`），Max 2026-09-06 Q1「不要降到 9、真实优先」后撤销（见 §2.6/§2.7）。临时覆盖仅供电探针：`--max=N` 或 `SAPFE_MAX_ENTRIES=N`（定档后勿留）。
- **`SCOPE_MAX_ENTRIES=60`**（test\_radar\_scan.js:342）：scope 枚举上限；mm×bp Meta 基线 40 条曾撞旧上限 40 被截断，2026-09-06 放宽到 60 解除截断。

**harness 架构（scope 模式链路）**：
正则抽三常量 + systemPrompt 模板 → `injectConstants` 注入 → scope 模式将"填 9 字段"指令替换为 **SCOPE PHASE OVERRIDE**（只回 id/module/element/name 四身份字段）→ userPrompt 末尾追加 **FINAL SCOPE GATE**（见 §2.4）→ window 垫片加载 `sapfe-meta.js`（263 条（现））作基线 → 对账（name+module 与 id+module 双匹配 + 污染标记）→ 落 `test_results/<mod>_<el>_scope.md`。

> 闸门现落在 harness userPrompt 末尾（末位服从性，见 §2.6）；将来即 app scope-first 第二段提示词。

**测试配置（TEST\_API\_KEY · 测试专用，Max 2026-09-05 特批，勿用于生产）**：

```
SAPFE_LLM_KEY=
```

（生效：`export SAPFE_LLM_KEY=...` 或写 `/workspace/SAPfe/.env` 后 `node test_radar_scan.js` 读取；本沙箱已落 `.env`。生产 key 绝不落文件，红线①；此 key 仅用于自测扫描，严禁用于生产发布或对外。）

**已知坑（pitfalls，下一任别复现）**：
1. **沙箱自动重启会打断 LLM 调用** → 报 `fetch failed`/超时；直接重跑该场景（测试幂等，不污染基线）。
2. **Artifact 工具本沙箱 403（`path not allowed`）** → 勿走；用「发布为应用」skill 的 `publish.js`。
3. **RADAR 三常量必须放 radar-view.js 模块顶层（class 外）**；曾误放进 class 体内致 `SyntaxError`，移到顶层后 `node --check` 过。
4. **test\_radar\_scan.js 引用 RADAR\_\* 常量必须从源码正则抽取注入脚本作用域**，否则 `ReferenceError`（脚本已内置抽取）。
5. **判活两路径**：发布后 `/` 与 `/SAPfe_v0.8.7c.html` 任一 200 即活；只测后者会误判 404。
6. **构建幂等**：`build.py` 只替换单文件里的 `view/radar-view.js` 块（其余 11 模块字节级保留），MD5 不变=管线可信。

### 2.4 Scope 篇（判定标准 + FINAL SCOPE GATE + 结果台账 + 收官结论）

**看什么**：entry 集合质量——该 mod×el 应该有哪些条目；多出是否真实、漏是否真漏、有无跨要素 / 跨模块污染。

**判定标准：FINAL SCOPE GATE 0–6 条**（权威原文 = `test_radar_scan.js` `buildScopeUserPrompt`，test\_radar\_scan.js:386-394；引用以代码原文为准）：

| # | 闸门 | 核心判据（摘译） |
| --- | --- | --- |
| 0 | **ELEMENT LOCK** | 返回条目的 `element` 必须严格等于所请求要素；禁止改标签塞入外来要素对象（扫 md 时组织单元、扫 os 时主数据、报表、流程等一律 OMIT）。scope = module × element |
| 1 | **MODULE NATIVENESS** | 条目必须为所请求模块**原生**；绝不借用他模块对象（即使相关）。锚点：CO 对象（Cost Center / Profit Center / Internal Order / WBS / Cost Element）永不进 FI scope；FI 对象（G/L Account / Company Code）永不进 CO scope |
| 2 | **os = 顶层组织单元限定** | org unit 划定/框住模块（Controlling Area 之于 CO、Company Code 之于 FI），业务**不过账到它上面**。两类必删：(a) 分组/层级/类别（`<主数据> Group / Hierarchy / Category`）；(b) 主数据对象本身。一个模块顶层组织单元通常 **1~6 个**（CO = Controlling Area + Operating Concern），更多即分组或主数据 |
| 3 | **md = 实例化对象限定** | md 必须是能在前台创建**一个带编号实例**、且业务数据**过账到它上面**的对象类型（Cost Center / Vendor / G/L Account…）。组织单元（Company Code / Business Area / Functional Area / Credit Control Area / Controlling Area / Operating Concern）是 os，永不是 md |
| 4 | **POSTING-TARGET TEST** | 逐条问："过账发生时，它是过账的**目标**，还是只是贴在凭证行上的属性/规则？" md 是目标；SPRO 里配的任何 code / type / key / range / variant / list 只约束或注记过账，**只作为某真实 md 条目的 cfg 字段值存在**——字段值永不是条目，返回即 FAILED |
| 5 | **bp = 用户执行的业务活动** | bp 是模块用户执行的独立业务活动，有自己的 tcode 族，按 SAP 标准活动名命名（命名活动，不是它触碰的主数据）。四类必删：(a) 主数据及其维护；(b) 配置主题与系统自动逻辑（TEST：有没有用户执行的 tcode 族）；(c) 大流程的内部步骤（一个流程一条，步骤是它自身的 tcode）；(d) 纯凭证变体名（return / transfer / credit 侧是同一活动的变体）。SHAPE ANCHOR：bp 集合横跨模块**全活动谱系**，按标准菜单原话命名 |
| 6 | **td = 每凭证族一条 + LANDING TEST** | td 是模块端到端流程产出的**凭证类型**，按标准名命名：无后缀（"Sales Order" 不是 "Sales Order Document"）、无 History/Overview/List/Worklist（那是屏幕不是凭证）。**同显示 tcode = 同族 = 一条**；变体（return / credit / proforma）与父阶段同 tcode，并入父族；绝不按过账方向/步骤拆族。**LANDING TEST**：说出打开该类型一张已存在单据的**唯一标准显示 tcode**，说不出就删。账户行项目/余额显示不是凭证，归账户所有者模块 |

配套约束（同在 buildScopeUserPrompt）：**SAFETY LIMIT**（entries ≤ `SCOPE_MAX_ENTRIES`，少而全对是正确结果）；**NAMING 锚点**——用最短标准名（`"G/L Account"` NOT `"General Ledger Account"`），同一对象恒同名，防改名漂移（对账按 name，此锚点是 name 口径的根）；**FINAL SELF-CHECK**（末位逐条复删：td 过 LANDING TEST、bp 是独立活动，存疑即删）。

**结果台账（Scope 阶段已收官 2026-09-06；原始明细 → `test_results/<场景>_scope.md`）**：

| 场景 | Meta 基线 | 命中 | 漏 | 多出 | 判定 |
| --- | --- | --- | --- | --- | --- |
| `co_os` | 2 | 2 | 0 | 0 | **满分**（召回/精确 100%） |
| `fi_md` | 5 | 5 | 0 | 0 | **满分**，连跑稳定 |
| `co_md` | 6 | 6 | 0 | 1 | 满召回；多出＝WBS Element（真实 CO/PS 主数据，走 diff 判 new） |
| `sd_td` | 5 | 5 | 0 | 7 | **满召回**；7 个多出全为真实 SD 凭证类型：Contract / Scheduling Agreement / Credit Memo / Debit Memo / Proforma Invoice / Return Delivery / Sales Scheduling Agreement |
| `mm_td` | 7 | 5 | 2 | 7 | 漏＝Invoice Receipt（命名漂移↔Invoice Document）/ Goods Receipt（归 bp 口径，见下） |
| `mm_bp` | 20 | 16 | 4 | 2 | 漏＝3 伞条目（Purchasing / Inventory Management / Special Procurement）+ Contracts（命名漂移↔Contract）；多出 2＝Contract / Scheduling Agreement |

- **哨兵机制**：每轮回归重跑已达标场景（Pass 1 达标的 co\_os / fi\_md / co\_md 即哨兵）；Pass 2（td+bp）收官时**三哨兵零回退**。
- **Pass 2 达标**：sd\_td 满召回、mm\_td、mm\_bp 均按上表收敛；精确率优先原则下，剩余差异全部转 finding 口径（见下），不逐条硬磨。

**已知判定（PM 判断，Max 认可的逻辑）**：
1. **bp=活动、td=活动产出的可查单据**：Goods Receipt 是活动 → 归 bp（mm\_bp 命中）；其产出 Material Document → 归 td（mm\_td 命中）。mm\_td "漏" GR **不是回归**——Meta td 基线含 GR 属口径问题，出 finding 由 Max 定。
2. **mm\_bp 三个"伞条目"**（Purchasing / Inventory Management / Special Procurement）是领域名，不是用户执行的活动，模型不返回是对的；以 missing 出 finding，去留 Max 定。
3. **命名漂移走 finding 流程**：Contracts↔Contract（mm\_bp）、Invoice Receipt↔Invoice Document（mm\_td），与 G/L Account 最短名锚点同类。

**收官结论**：闸门定型（FINAL SCOPE GATE 定稿，本轮**产品常量零改动**）；覆盖缺口——pp 未测、ra/ip 未在新闸门下跑、sd/mm 的 os+md 未复测——**不逐格铺满**，fields 阶段顺带验证、发现破口随时回炉。

### 2.5 Fields 篇（判定标准 + 待办）——**⏳ 待起步，下一阶段**

**9 字段闸门**（逐条判，扫描即自检；给定 scope 落 9 字段 name / level / parentName / tcode / table / subModule / refModule / cfg / enh）：

| # | 字段 | 判定 |
| --- | --- | --- |
| 1 | name | 空 → 报错（必填） |
| 2 | 其余 8 字段 | 全空 → 报错（不能只填 name） |
| 3 | level / parentName | 仅对 **bp** 且 level>1 生效：bp>1 层未填 → 报错；填 level2 但 parentName 空 → 报错 |
| 4 | tcode | **os 允许空**，但多数 OS 组织单元实际有配置 tcode（Functional Area=OKBD、Cost Center Hierarchy=OKEON），缺不判 FAIL、仅标 `review`；其余 5 要素（ra/ip/bp/md/td）必须有 |
| 5 | table | **ra 允许空**（Max 09-06：给了也收，**只要值对**）；其余 5 要素必须有 |
| 6 | subModule / refModule | 允许空（非必输）。**refModule 整体非必输**：仅 **os / md** 期望填（最易跨模块归属，填了须合理——os: Vendor→mm、Customer→sd；md: 主模块/归属模块概念）；ra/ip/bp/td 无要求，填了仅判"有无道理"，不合理只记一笔、不当硬错卡掉 |
| 7 | cfg / enh | 允许空；凡有直接相关的给**全量**（enh 必须给精确可查 code，如 SMOD/BADI 实际 id，不能只写描述） |

**特殊规则**：
- **BP tcode（通用规则，非 MM 特例）**：排除的只有 **change / display**（与 create 冗余）；流程实际还有别的操作就有别的 tcode，**全量准确收**（Max 09-06 再澄清，覆盖旧"create-code-only"表述）。
- **MM 盘点（上条典型实例）**：`mm×bp` Physical Inventory → 收 MI01（创建）/ MI04（录入盘点结果）/ MI07（差异过账），排 MI02（改）/ MI03（显示）。MI04/MI07 是该 BP **自身的 tcode**，不是独立 entry（Max 09-06 纠正）。
- **元素归属**：`Company Code` 属 **os**（fi×md 出现即误判）；`Vendor` refModule=**mm**；`Customer` refModule=**sd**（两者均已落 `RADAR_REFMODULE_SEMANTICS`）。

**IP 的 subModule / refModule 语义提案（pm5 2026-09-06，⏳ 待 Max 拍板，未落 prompt）**：
- `module` 字段本身承载集成对两端（DS §1 支持复合：`fi-co` / `fi-sd`），不用 subModule/refModule 重复承载两端。
- **subModule** = 该集成点所在 SAP 官方子模块（FI-GL / SD-BIL / CO-PC / MM-IV）；**refModule** = 归属（home）模块，沿用"配置维护在哪一侧就填哪侧"口径。
- 例：FI-SD 收入科目确定 → module=`fi-sd`, subModule=`SD-BIL`, refModule=`sd`（VKOA 在 SD 侧 IMG）；CO-PP 订单结算 → module=`co-pp`, subModule=`CO-PC`, refModule=`co`；MM-FI 自动科目确定 → module=`mm-fi`, subModule=`MM-IV`, refModule=`mm`（OBYC 在 MM 侧 IMG）。
- 未定点前实测 `fi sd ip` / `co fi pp ip` 的 subModule/refModule 均 0/15 全空。

**试点计划**：**fi\_md / sd\_td 先行**。
**测试阶梯（simple-first）**：L1 = 1 模块+1 要素 → L2 = 2 模块+2 要素 → L3 = ip 两两组合；值经闸门 + 自检判 PASS 再进 diff（**值不对不跑 diff**，Max 原则）。

**已知残留（fields 前期实跑发现，未闭环）**：
- `mm_td` 同码多名：Material Document / Goods Receipt / Goods Issue / Transfer Posting **4 条全挂 `MB03`**（同一物料凭证按移动类型 101/261/301 拆场景），虚占 3 格；
- `fi_td` #8 Customer Balance 的 `table` 错填 `LFC1`（供应商期间余额表，应为 `KNC1`）；
- `fi_ra` #7 配置节点（Financial Statement Version / FSE1）已判应删、提示词未改。

### 2.6 教训库

| # | 教训 | 内容与案例 |
| --- | --- | --- |
| 1 | **点名归零（最重要）** | 点名式黑名单 / 正例清单**反向提高 token 显著性**，模型围着被点名对象编条目。案例：一轮 TD 写明文禁用码清单 → `fi×td` 违规 8→9 且违规码正是被点名的；md 加 10 项正例 → `co×os` 被拉出 6 条主数据污染。补强案例：**Tax Code 曾在提示词被点名约 40 次，temp 0 下 8 个配置节点确定性全回；删例归零后 fi×md 满分**。对策：教学只留概念，排除靠闭合式判据，不列对象名 |
| 2 | **末位服从性** | DeepSeek-V3 只可靠服从提示词**最后位置**的指令块，埋在常量中部的规则形同虚设 → 关键约束必须写进 userPrompt 末尾（FINAL SCOPE GATE 即此） |
| 3 | **收尾自检门在非推理模型上空转** | DeepSeek-V3 无草稿/复核阶段，"生成完再逐条复核"无处落地；起作用的是**白名单占位**——白名单给 N 个码，模型恰好用掉 N 个，编造被挤到尾部 |
| 4 | **条数压力是编造根因，必须脚本侧硬限** | FI 真实"显示单据"码只有 9 个，harness 硬要 15 条 → 尾部编造单据名（Tax / Payment / Dunning / Recurring Entry Document）填格。提示词里写"别给 N 条"（TD COUNT CEILING）**完全无效**，必须 userPrompt + 解析后 `slice` 双保险。后续（Max Q1）：真实优先、撤条数压力，恢复 15 仅安全截断 |
| 5 | **正面锚点有效** | os 给"顶层组织单元 + 典型 1~6 个"的样子（CO = Controlling Area + Operating Concern）；md 数量提示收紧 4–8 |

### 2.7 Max 裁决记录（时间线，只增不删）

| 日期 | 裁决 |
| --- | --- |
| 2026-09-01 | 全局禁 fallback，唯一例外＝雷达初始化 Mock（pm8 落地） |
| 2026-09-05 | TEST\_API\_KEY 特批写进 MD（测试专用 key，严禁用于生产） |
| 2026-09-06 晨 | BP tcode 通用规则＝只排除 change/display，其余实际操作全量收（覆盖旧 create-code-only） |
| 2026-09-06 晨 | ra 的 table 给了也收，只要值对 |
| 2026-09-06 晨 | Company Code 属 os；Vendor refModule=mm；Customer refModule=sd |
| 2026-09-06 | **先 scope 后 fields**（scope-first 方法论定型） |
| 2026-09-06 | **temp 0**（0.05→0，要求可复现 argmax 行为） |
| 2026-09-06 | **name 即身份**（LLM 生成的 id 不可靠，对账按 name+module） |
| 2026-09-06 | Q1 真实优先：有就全量准给、没有空、编更差；不降到 9，条数压力撤销；COMPLETENESS 句（"完整标准集"＝真实存在的 entry）不冲突、不改 |
| 2026-09-06 | Q2 refModule＝主模块/归属模块；整体非必输，仅 os/md 期望填 |
| 2026-09-06 | Q3 提示词不成熟不跑 diff，PM 自判 scan 值（os 仅 SPRO 配、md 前台可建实例；Cost Element=md、Company Code=os） |
| 2026-09-06 | **无黑名单 / 无 fallback**（唯一例外＝雷达初始化 Mock）；md 误分类取 (a) 继续磨提示词，拒 (b) 黑名单兜底 |
| 2026-09-06 | **config / enh 是基石字段、非要素、不参与 scope 决定** |
| 2026-09-06 | **scan 值合理不补 Meta**——HTML diff 判 new，出 finding 后 Max 决定是否进 Meta（pm 不直接动 sapfe-meta.js） |
| 2026-09-06 | **Meta 只是参考不是标准答案**，判断以 PM 为准；改 Meta 口径是 Max 的事，PM 不提 |
| 2026-09-06 | **GR 归 bp（活动）、其产出 Material Document 归 td**；mm\_bp 伞条目（Purchasing / Inventory Management / Special Procurement）不算 bp |

---

## 3. 预留：未来测试域

本文件是**全部测试域的总册**。新测试域（如 UI 回归、构建产物校验、发布后冒烟等）在本节之后**新增顶级 section**（§5、§6…顺延），不另开新 MD。

建议每域按五段组织，保持与 §2 相同骨架：

1. **目的**——该域测什么、总目的句；
2. **方法与工具**——脚本 / 命令 / 配置（含 key 类敏感信息的纪律）；
3. **判定标准**——闸门 / checklist，引用权威原文（代码为准确）；
4. **台账**——结果表格，一行索引一个原始结果文件；
5. **教训**——踩坑与对策。

新增 section 仍须先经 Max 批准（Handoff §8.1 结构变更纪律）。

---

## 4. 与其他 MD 的关系

| 文件 | 关系 |
| --- | --- |
| `Handoff.md` | 时间线 / 机制唯一事实域（§7 执行记录）；测试细节只留指针指向本文件 |
| `Product.md` | 红线唯一权威（§0）；测试不豁免红线 |
| `Backlog.md` | 待办唯一出处；测试产生的待办落那里，本文件只记判定结论与残留 |
| `test_results/` | 原始结果存放处；本文件台账一行索引一个文件，不复制明细 |

SAPfe 交付文档 · 由 Testing.md 渲染
