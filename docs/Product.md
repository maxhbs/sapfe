[← 文档索引](index.md?sharecode=DDVHGPJTD3)  ·  [← 打开产品应用](/launch.html?sharecode=DDVHGPJTD3)

# Product（产品宪法 · 最高优先）

> **地位**：产品定义 / 红线 / 领域模型 / 交付定义的最高权威。**不是运行手册**（见 `Handoff.md` RUNBOOK）、**不是编码规则**（见 `Coding Conventions.md` IR-1~8）。
> **MECE 原则**：每份 MD 只管一件事，别处只引用不重述；本文件不写技术实现细节（留给 Agent 与代码）。
> **当前锚点**：**v0.8.7c（2026-12-27，build `0ced3272`，MD5 `0d49f4a8…`；默认主题赛博；`smoke 40/40` + `token_guard 11/11`）**；历史锚点 2026-09-04 pm1（v0.8.5）。**线上链接按 D-028 一律不写进 MD**（发布域名随沙箱 / PM 轮换必变，写了只会留下一堆过期地址误导后续会话）——**链接由 PM 在对话里直接报给 Max**；发布通道与「判活须两路径都测」的方法见 `Handoff.md` §1 与 `Backlog.md` `P-GOV-01`。
> **沟通方式**：Max 以语音为主，ASR 可能误识别 → 碰不懂就问（红线①），不盲做。
> **维护者**：见 `Handoff.md` 头部「MD 维护权」声明（唯一事实源，别处不重述）。

---

## §0 红线与质量门（唯一权威，动作前必过）

> 红线 = Max 亲定要求，**共 5 条**，触碰即停。交付纪律（单HTML/版本/备份/链接）**不是红线**，见 §6。

### §0.1 红线表

| # | 红线 | 内容（Max 原话拆解） |
| --- | --- | --- |
| ① | **诚实·准确·完整·不理解就问** | 不编造 SAP 事实 / 不改语义 / 不静默降级 / 不谎称完成 / 不伪造 / 不静默丢弃或截断数据；**碰不懂的就问 Max，不假装懂、不盲目执行（先理解再动手）** |
| ② | **无回归·解耦** | 改一处不坏他处视图（历史踩坑：改 A 坏 B） |
| ③ | **UI 一致性** | 沿用产品 design token / Coze 风格，不另起一套 |
| ④ | **软件工程** | 复用 + MVC 分层；硬编码改动须上报 Max |
| ⑤ | **交接连续性·不得失联** | 8 份交接物（6 MD + 线上 HTML + 源码）须保持最新可接手；上下文濒临耗尽须**提前移交子 Agent 或显式申请续接**；**绝不 0 交接突然崩断**（见 D-021/D-022；前任 PM 单跑 UI 一天耗尽上下文失联，即触此线）。**并含项目看板 / 动态保鲜**——触发条件逐行勾 `Handoff.md` **§2.1 细则**（看板 5 条触发 + 动态 6 条触发 + 反例）；**交付物上线 / MD5 变更 / 触犯纪律 → 必须发动态，沉默即二次违规**（2026-08-30 因漏更被 Max 纠正后补此款） |

### §0.2 开工前自检（动作前默出）

1. 已按 `Handoff` RUNBOOK 顺序读：Handoff(索引+RUNBOOK) → Product §0 → Coding(IR) → Backlog。
2. 有没有碰不懂的概念/需求？→ **问 Max，不盲做**（红线①）。
3. 是不是费上下文任务（大规模改 UI、全代码库扫描等）？→ **拆子 Agent**（决策 D-021），不单线程死磕榨干上下文。
4. 红线①~⑤ 能否逐条说出？

### §0.3 完成前 DoD 检查表（标"完成"前必过）

- [ ] 验证不过不发布：真跑 `build.py` + Playwright smoke，确认产物可用。
- [ ] 硬编码零容忍：新增裸值须**显式上报 Max**，静默合入 = 违规。`tools/token_guard.py` 已随包（基线 11 条，只减不增），`npm run check` 会跑；不得谎称脚本已过（红线①）。
- [ ] 冒烟通过：真跑 `npm run check`（构建 + `test/smoke.js` 40/40 + token_guard），见 `Handoff.md` §4.2。
- [ ] 无回归（改 A 不坏 B）。
- [ ] 不谎称完成（红线①）。
- [ ] 不遗留未交接状态（红线⑤）：停手前 8 份交接物（6 MD + HTML + 源码）须最新可接手；绝不 0 交接突然崩断（D-022）。
- [ ] 版本号只 Max 定（R5）。

### §0.4 AC 标准（验收标准，集中此处；Backlog 每条引用不重复写）

- **可验证**：有可跑的验证步骤（构建/测试/smoke），非主观描述。
- **用户可见**：以 Max 视角的行为变化为准，对照基准视图（Atlas + 标准 Codex）。
- **关键 AC 示例**：UI 改动须对照 Atlas + 标准 Codex 基准；数据改动须不破坏 Meta 表契约。

---

## §1 一句话 & 定位

- **是什么**：Max 20 年 SAP 经验的个人知识工具 —— **知识图谱（Atlas + Codex）+ 智能预警（Radar）+ 主页（Cockpit）**，单 HTML、零后端、离线可用。
- **版本**：总体 **v0.8**（未达 1.0，因多处仍不符合要求）。**不拆每视图完成度**——状态随 Backlog 推进，不在此维护百分比。
- **当前状态一句话**：Atlas / Codex 成熟；Tag Store（宽版 Codex 承载场景）收尾中；Radar（唯一联网）待做，且技术债较多，可能先重构。

---

## §2 四大视图（MECE peer，各视图同等重要）

| 视图 | 中文名 | 角色 / 成熟度 | 说明 |
| --- | --- | --- | --- |
| **Atlas** | 知识图谱 | 模块知识图谱；最早由 Coze 完成，**成熟** | 知识图谱主视图 |
| **Codex** | 详情页 | 一个 Container 两种形态；**成熟** | **标准版**（固定，承接 Atlas 模块点击展开详情）+ **宽版**（自适应，当前承载场景 = Tag Store）。宽版目前用来承接"场景"，每个场景 = 一个 Tag |
| **Radar** | 智能预警 | **唯一联网视图**；待做、技术债多 | 线上扫描比本地数据，标出异常/需关注项。**两大子功能仍不完善**：① 大模型提示词工程 ② findings 写回 Meta 基线。Tag Store 收尾后做，可能先重构 |
| **Cockpit** | 主页 | 展示壳，功能性弱；**稳定** | 聚合各视图重要信息、导航到各视图 |

> **纠正**：Radar 不是"灵魂功能"——各视图同等重要，Radar 仅因"唯一联网"而特殊。

---

## §3 领域模型：6 要素 + 2 基石（SAP 模块知识框架）

> Max 定义的"熟练掌握一个 SAP 模块"所需知识点；6 要素串起来 = 熟练掌握该模块。

### §3.0 模块定义（23 模块全集，Max 知识框架的模块范围）

| 类别 | 模块 | 说明 |
| --- | --- | --- |
| 核心5 | fi/co/mm/sd/pp | 财务/控制/物料/销售/生产，模型懂，不注 |
| 冷门 | ret | RETAIL 零售，易误为 Retention（预收） |
| 冷门 | afs | APPAREL & FOOTWEAR = S/4HANA for Fashion，老叫法 |
| 偏财务 | fm/fscm/tr/re | 基金管理/财务供应链/资金管理/不动产 |
| 行业 | ewm/gts/tm/qm/pm/ps/plm/ibp/cx | 扩展仓储/全球贸易/运输/质量/工厂维护/项目/产品生命周期/业务计划/客户体验 |
| 待校正 | gr/im/arb | Group Reporting / Investment Management / SAP Ariba（已确认） |

**六要素**（OS / MD / TD / BP / IP / RA）：
- **OS** 组织结构 · **MD** 主数据 · **TD** 交易数据 · **BP** 业务流程
- **IP** 集成点：两模块之间；Meta 表中以"模块-模块"横杠表示、按字母序（如 `CO-PP`，约 6 个集成点须全列）；它不属于单一模块
- **RA** 报表与分析：当前进产品的有**常用类** + **诊断类**

**两基石**（串于 6 要素，每个要素各有）：**Configuration（配置）** + **Enhancement（增强）**。

**要素判定规则补充（pm1 2026-09-04 校准）**：
- **TD（交易数据）**：原缺定义，补 —— TRANSACTION DATA = BP 产出的数据对象。tcode 只收"显示该单据/凭证"的码（**按语义判断，不写死 03**；既能过账又能查看的多功能码不算显示码）；无标准显示码则留空不编。每个 TD 必是某 BP 的产物，其 `refModule` 指向所属 BP 模块。
- **BP（业务流程）**：同一功能 create/change/display 变体族**只留 create**（按语义，不写死 02）；其他直接相关码全留。
- **IP（集成点）**：跨 N 个模块须拆成 C(N,2) 条（CO/PP/FI → CO-PP、CO-FI、PP-FI），**绝不跨全部绑一条**。
- **enh（增强）**：是**字段**不是要素，不参与 scope 确定（归属两基石，见上）。

**Meta 表** = 基础信息单一源：每行 = 某模块某要素 + 名称 + 用到的 T-code / Table / Configuration 等（字段 Schema 见 `Data Structure.md`）。当前内嵌 389 条（Atlas 基础），非上限。

> 注："ACP" 为语音误识别，实为 **SAP**。

### §3.1 Radar 领域模型：Entry / Cell / 状态判定（PM6 接手补，2026-08-31）

> 雷达区是 Max 定义的 **Entry / Cell 两层比对模型**。PM4 日志只写了"链路 A/B 两分支"，未写清 Entry 与 Cell 的边界、也未写清 `outdated` 的合法性来源。本条为产品级权威定义，代码须对齐（债务见 `Backlog.md`）。

**Entry（Meta 表一行）** = 由「模块 + 要素(Element) + 名称(Name)」唯一确定。扫描先定 **scope**：按模块+要素给大模型，大模型回的是该 scope 内的 **entry 行数**（与 Meta 在 scope 内的 entry 行数比对），先不管单元格内容。

**Cell（Entry 内的一个字段格）** = tcode / config / table 等具体内容。scope 定完后，扫描结果与 Meta 在每个 cell 上逐格比，有差异即生成一条 **finding**（落到 finding 表为一行：前三列 Module/Element/Name，Field 列填字段名，再往后填值/状态）。

**两层比对**：① **Entry 级**——Meta entry ↔ Scan entry 对齐，差几行就是几行没对上；② **Cell 级**——匹配上的 entry 内部逐格 diff。所以 **finding 数 >> entry 数是正常的**（一个 entry 多个 cell 差异 = 多条 finding）。

**两条扫描子模式（LLM 模式下的分支）**：
- **标准 Scan（链路 A）**：只把 scope + fields 给 LLM，不传 Meta；回来 **HTML 本地 diff**。HTML 无法判断"信息是否过时"。
- **Direct Finding（链路 B）**：把 Meta 表也传给 LLM，LLM 有全上下文，能判 `outdated` vs `conflicted`。
- **SAP 主源模式（未做）**：HTML 拿主源（通常最新）比，也能判 `outdated`。

**状态判定规则（代码须对齐）**：
| 层级 | 情形 | 标准 Scan（HTML diff） | Direct Finding / SAP 主源 |
|---|---|---|---|
| Entry 级 | Scan entry 在 Meta 完全无匹配，LLM 确信该有 | `new` | `new` |
| Entry 级 | Scan entry 相似/拿不准，或 Meta 有但 Scan 整行未返 | `unmatched` | `unmatched` |
| Cell 级 | Meta 格有值、Scan 格空 | `conflicted`（HTML 不能判过时） | LLM 判 `outdated`/`conflicted` |
| Cell 级 | Meta 格空、Scan 格有值 | `missing` | `missing` |
| Cell 级 | 值不同 | `conflicted` | LLM 判 |

**核心红线**：**`outdated` 只可能来自 Direct Finding（LLM 带 Meta 上下文）或 SAP 主源；标准 Scan 的 HTML diff 永远不出 `outdated`**（HTML 无语义判断能力）。cell 级 Meta 空/Scan 有即 `missing`（唯一命名，无别名）。

**状态层级语义澄清（pm1 2026-09-04 校准）**：
- **Entry 级只有 `new` 与 `unmatched` 两种**：`new` = 模型确信该有、Meta 完全无匹配；`unmatched` = 疑似、拿不准（含模糊匹配 / 反向填空）。两者都是"行级别"判断——这一行在 Meta 里有没有对应。
- **Cell 级 `missing`/`conflicted`/`outdated` 判的是"匹配上的行里某格对不对"**，不是"行存不存在"。行已对上后，再逐格比字段。
- **finding 表的 entry 行是包着它自身 cell 行的 group**：一个 entry 下挂多条 cell 级 finding（所以 finding 数 >> entry 数）。

**accept / ignore 语义（pm1 2026-09-04 校准，对所有 finding 统一）**：
- **Meta 作基线，Scan/Source 来比**——这一语义对一切 finding 通用，不分标准 Scan 还是 Direct Finding。
- **`accept` = 以 Scan 值为准覆盖 Meta；`ignore` = 保留 Meta 原值。**
- 不按 entry/cell 级分流，也不按 `new`/`unmatched`/`conflicted`/`missing` 分流——统一一套语义。
- **反向填空（Meta 有值、Scan 为空）时 `accept` 即"以空覆盖"**，是统一语义的预期结果，非 bug。

**Findings 不可变性（PM6 接手确认）**：对任意一次 scan，diff 完成形成 finding 表后，**findings 总数即固定**。回写（accept/ignore）只应影响 **Pending Decisions**（已决策行从待决清单消失），**绝不可改变 findings 总数**——即决策写回 baseline(MetaStore) + 记 decision 标记，但保留该 field 在 scan-diff 时的原始状态，不翻成 `ok`。

---

## §4 用户画像 & 协作

### §4.1 视觉风格

- **统一**：沿用 Coze 最初设计语言，**保持到 v1.0**；v1.0 后可整套重设计。
- 具体色值 / 状态色 / token → 写在 `UI Design.md` 的 design tokens，**不在此文件**。
- 风格一点一滴凑会割裂产品，禁止。

### §4.2 沟通方式

- Max 以**语音**为主，ASR 可能误识别 → **碰不懂就问（红线①），不盲做、先理解再动手**。
- 语音识别与理解有冲突时，停下问 Max，不要硬猜。

### §4.3 偏好分流（决定"要不要你拍板"）

- **NEEDS PM INPUT（只 Max 拍板）**：纯个人喜好类 UI、业务取舍。
- **READY（自动跑）**：能说清 spec 的功能，进自主循环，不占用 Max 时间。

---

## §5 单一事实源 & 数据契约

- **Meta 表** = 基础信息 SSOT；**场景表** = Tag；各域唯一表不旁路（这是事实，非红线）。
- 字段 Schema / 契约 → `Data Structure.md`（唯一权威）。
- 数据改动须不破坏 Meta 表契约（AC 关键项）。

---

## §6 交付定义（交付纪律，**非红线**）

> 这些约束要守，但属"交付规范"层级，不列入 §0 红线。

- **单 HTML 交付**：交付物 = 单 HTML、零后端。
- **线上唯一永久链接**：强制单一交付链接，**不每 PM 重建**。
  > ⚠️ **现机制无法真正满足本条**：发布链接域名 = `a` + `md5(沙箱 runtimeId)[0:16]`，沙箱重建即换域，已产生多个历史链接。
  > 📌 **当前链接不写进 MD（D-028，Max 拍板）——由 PM 在对话里直接报给 Max**。已产生链接的情况详见 `Handoff.md` §1，治理缺口登记在 `Backlog.md` `P-GOV-01`（✅ 已拍板：**不修机制，MD 一律不写具体域名**）。
- **版本号只 Max 定**：当前 v0.8；升版须 Max 确认（R5）。
- **大版本前备份**：结构性 / 大版本改动前自动快照；**小改动错了直接改回，不每次备份**（Max 原话）。
- **文件持久化**：本地为主；交付 / 交接前上传项目盘且须**最新最准**（Max 不大看项目盘，但交接时必须准确）。

---

## §7 待 Max 拍板（parked + OPEN DECISIONS）

### OPEN DECISIONS 索引（当前空）

> 需 Max 口述拍板的事项集中显式列出；当前无待决项（历史条目均已完成）。

### parked（方向性，未启动）

- **Radar 重构 vs 续做**：待 Tag Store 收尾后定；技术债见 PM2 技术债笔记。

---

## §8 接手 / 续跑指令

→ 指针 `Handoff.md` §1 RUNBOOK（新 PM 第一件事、上下文预算三防线、灾难恢复）。
→ 本文件不重述运行流程。

SAPfe 交付文档 · 由 Product.md 渲染
