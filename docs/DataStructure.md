[← 文档索引](index.md?sharecode=DDVHGPJTD3)  ·  [← 打开产品应用](/launch.html?sharecode=DDVHGPJTD3)
> 最后更新：2026-12-27 核对（`src/data/sapfe-meta.js` 263 条 / schema v3 / 18 字段未变，路径未变；最近实质修订仍为 2026-12-20：主键 `id::module::element`、grouping 改名、tag 5 条、tcode/table 字段层收尾）
> ⚠️ 本文档已据代码实测重写；旧版（schema v2 / `SAPFE_BASELINE` / 16 字段 / `baseline-data.js`）作废。
> 📌 DS 2026-08-27 版 Schema 仅作参考：其 Meta 多值字段（tcode/table/cfg/enh）仍写旧"分隔字符串"格式，与代码实测的 `array`/`object[]`（v0.7.6 起）**不符，以代码为准**；其 Tags 表字段比本文更全，见 §2 校准说明。
> 场景（scenario）实例数量由 `TagStore` 数据驱动。**内嵌种子 `_SEED` 仅 5 个**（每类型一个模板：process/create/impact/diagnostic/comparison）；运行时可导入（Max 已导出验证 29 个，**非内嵌**，待 Max 提供）。详见 `Product.md` §3。

---

## 1. 主表 `SAPFE_META`（schema v3，18 字段）

全局对象 `window.SAPFE_META`，由 `src/data/sapfe-meta.js` 生成。**263 条，全部带 `uuid`**。

> 数据结构演变：原单表 16 字段 → 改名 **Meta**、删 1 字段（`scenario`）、加 3 字段（`tag`/`notes`/`uuid`）、重排顺序 → **现 18 字段**。原表不再是唯一真理，拆分为下面 §2 的 4 表结构。

### 字段（顺序即代码实际存储顺序）

| # | 字段键 | 含义 | 说明 |
| --- | --- | --- | --- |
| 1 | `id` | ID | 唯一标识，全小写短横线裸业务名（如 `repost-line-items`、`customer`），不加模块后缀（不写 `customer-ibp`）；唯一性由 module+element+id 保证 |
| 2 | `module` | Module（主模块） | fi/co/mm/pp/sd + ewm/plm/pm/qm/gts/tm/ps/im/arb/cx/ibp/ret/afs；复合如 `co-fm` / `fi-co` |
| 3 | `element` | Element（要素） | os/md/td/bp/ip/ra |
| 4 | `name` | Name（条目名） | 如 "Repost Line Items" |
| 5 | `desc` | Description | 一句话描述 |
| 6 | `longDesc` | Long Description | 详细描述，补充 `desc` |
| 7 | `subModule` | Submodule | 如 CO-OM / FI-GL |
| 8 | `refModule` | Ref Module | 跨模块引用时填源模块（模块代码小写，如 mm/sd/fi） |
| 9 | `level` | Level | 仅 BP 有效：顶层流程族/无子步流程留空，直接子步=2、更深=3/4；展开到叶子上一层，挂 tcode 的叶子层不单列（收集深度用 Signavio 绝对层号，写入本字段用空/2/3/4 相对体系，不混用）；其他留空 |
| 10 | `parentID` | Parent ID | 仅 BP 且 level≥2 必填（指向直接父 BP 的 id）；顶层流程族/无子步流程留空 |
| 11 | `grouping` | Group | 按模块：CO=Planning/Posting/Closing、FI=Posting/Closing、PP=Planning/Control；RA 走通用分析分组（Operational/Analytical/Diagnostic/General） |
| 12 | `tcode` | TCode | `string[]`，如 `["KB11N"]`（v0.7.6 起，详见 §6.1） |
| 13 | `table` | Table | `string[]`，如 `["COEP","COBK"]` |
| 14 | `cfg` | Config Refs | `object[]`，每项 `{ tcode, desc, path }` |
| 15 | `enh` | Enhancement Refs | `object[]`，每项 `{ type, name, desc }` |
| 16 | `tag` | Tag | 关联 TagStore 的 scenario/tag（v0.7.6 新增），**类型为 `string[]`，存 Tag ID 数组**，如 `["month_end_closing", "co_period_end_closing"]`；当前 5 条已填（ckm3 / cofc / cogi / vfx3 等标签） |
| 17 | `notes` | Notes | 自由备注（v0.7.6 新增） |
| 18 | `uuid` | UUID | 唯一标识（v0.7.6 新增）；系统生成，仅作辅助对账，**不作主键**（主键见下方主键规则） |

### 主键规则（2026-12-20 校准）

- **唯一键 = `module` + `element` + `id`**。`id` 单独、`id + module` 都不唯一：内置 263 条中，同一 module 下 BP 与 TD 同 id 的有 7 组（例如 mm 下 `purchase-order` 的 bp/td 各占一行）；§8.1 也以 `module + element + id` 为唯一键。
- **代码主键字符串 = `id::module::element`**（`module` 大小写不敏感；`element` 缺省时为空串）。`MetaStore.BKEY()` 与 `radar-view.js` 的 `RKEY()` 同构，只在各自一处定义，下游全部跟随。`id` 放最前是为了兼容旧键 `id::module`：新键以旧键为前缀，设备里已有的旧 Finding 读取时补一段 element 即可迁移。
- **`uuid` 不作主键**：263 条均为合法 UUID v4 且唯一，但扫描提示词不回传 uuid（36 位随机串耗 token 且易被模型抄错），因此只作辅助对账；2026-08-11 的「D2 = 方案 A 以 uuid 为主键」「自然主键 = id + module」表述作废。

---

## 2. 数据模型（4 表 + RADAR 独立存储）

**4 张业务表 = Meta 主表 + Meta 变更日志 + Tags 表 + Tags 变更日志**（即 Max 所说的"Meta 和它的 changelog、Tags 和它的 changelog"）。RADAR scan-results 为独立的扫描结果 / Finding 存储，不计入"4 表"业务模型。

| 表（store） | 文件 | 导出 / 持久化键 | 作用 | 核心对象字段 |
| --- | --- | --- | --- | --- |
| **Meta 主表** | `sapfe-meta.js` → `meta-store.js` | `window.SAPFE_META`；持久化 `sapfe-meta.v1` | 基础信息单一源（Atlas 基础），263 条 | 见 §1（18 字段，array 格式） |
| **Meta 变更日志** | `meta-store.js` | `window.MetaStore`；日志键 `sapfe-meta-changelog.v1` | Meta 每次变更溯源 | 📌 **结构以 DS 2026-08-29 确认版为准**（取代 08-27 中间定义，见下方 §2.1）：`action`(update/create/delete/link/replace)/`baseId`(id::module::element)/`field`?(cell 级可选)/`oldVal`?/`newVal`?/`source`(llm/manual/import/…)/`ts`。08-27 版的 `timestamp/userId/targetId/oldValue/newValue` 命名与 `action:accept/ignore/edit/scan/generate` 枚举**不再采用**（DS 2026-08-29 确认复用 update/create + source 区分来源；`userId` 单机无意义；`targetId`→`baseId`；`oldValue/newValue`→`oldVal/newVal`） |
| **Tags / Scenario 表** | `tag-store.js` | `window.TagStore`；持久化 `sapfe-tags.v0815` | 宽版 Codex（Tags Store）承接对象 | Header（所有类型共有）：`id`/`name`/`type`/`layout`/`modules`/`description`/`frequency`/`complexity`/`importance`/`bestPractice`/`notes`/`createdAt`/`updatedAt` + 元数据 `KEY`/`KEY_LOG`/`_SEED`；Items（按 type）：`process`/`setup`→`steps:[{tcode,description,module}]`；`impact`/`diagnostic`→`tcodes:[{tcode,description}]`；`comparison`→`matrix:{dimensions,rows}` |
| **Tags 变更日志** | `tag-store.js`（内部） | 日志键 `sapfe-tag-changelog.v1` | TagStore 每次写入记一条 | 📌 **结构以 DS 2026-08-27 为准**：`timestamp`/`userId`/`action`(create/edit/delete/generate/ai\_regenerate)/`targetId`/`field`/`oldValue`/`newValue`/`source`(manual/ai-llm) |
| **RADAR scan-results（Finding 表）** | ~~`radar-scan-results.js`~~ → **`radar-scan-mock.js`**（2026-09-01 改名并重写；旧 `RADAR_SCAN_V1` 92 条已整块删除） / `radar-scan-store.js` | `window.RADAR_SCAN_MOCK`（种子）· `RadarScanStore`（持久化） | 扫描结果 / Finding，雷达区数据源 | `runs[]` + `findings{ <entryKey>: {status, decision, note, source, confidence, el, m, fields{...}, ts} }`；种子仅 RET×BP 5 条全 `new`，走正常渲染与统计链路 |

- **TagStore.type** ∈ `process` / `create` / `impact` / `diagnostic` / `comparison`（5 类各一色，见 `UI Design.md` §2.8 `SCENARIO_TYPE_COLORS`）；`layout` = 宽版 Codex 泳道内容。✅ 实测代码用 `create`（非 `setup`），与 DS 2026-08-27 版一致。
- **MetaStore** 是 M2（Scan ⑤ 写回 Meta）的落点——写回功能当前**未做（暂缓）**，届时 Accept 的变更经此处落库。
- **RADAR** 即 Max 说的"Finding 表 / 内表"，Finding 区的数据源；既是客户端 compare 的产物，也是 F4b（LLM 直回 Finding）的承接处。

### 2.1 Meta 变更日志 Schema（DS 2026-08-29 确认版）

> 2026-08-29：雷达区「回写」功能需要 cell 级（字段级）变更追溯，PM4 提出扩展方案，DS 评审通过。
> 本版**取代** 2026-08-27 的中间定义（字段命名与 action 枚举见上表注释）。

```
{
  action:  "update" | "create" | "delete" | "link" | "replace",
  baseId:  "id::module::element",        // 主键 = id::module::element（BKEY / RKEY 同构）
  field:   "cfg" | "enh" | "tcode" | "table" | "subModule" | "refModule" | "level" | "name" | "desc" | "longDesc" | "element" | "module" | "parentID" | "grouping" | "notes",  // 可选：cell 级变更才带
  oldVal:  "…",                 // 可选：旧值，JSON.stringify() 字符串（空值存 "null"）
  newVal:  "…",                 // 可选：新值，JSON.stringify() 字符串
  source:  "llm" | "manual" | "import" | "…",
  ts:      "2026-08-29T11:00:00.000Z"
}
```

**约定**（DS 2026-08-29 逐条确认）：

1. **cell 级 action 复用 `update/create`**，不新增 accept 枚举；来源用 `source: "llm"` 区分。理由：action 描述"数据操作类型"，source 描述"触发来源"。
2. **oldVal / newVal 一律存 JSON.stringify() 字符串**（cfg/enh 是对象数组，JSON 直接序列化；空值也存 `"null"`），不加 schema 版本。
3. **field 限定为 Meta 可回写字段**：排除 `id`（主键）、`tag`（关联 TagStore，走 `setTags()`）、`uuid`（系统），实际 15 个可回写字段。
4. **create 记一条完整 entry，不拆 cell**（重建时直接插入）；**update 按 cell 粒度**（字段级更新）。
5. entry 级写入路径（`importMeta` / `removeEntry` / `setTags` / `replaceMeta`）保持 entry 级记录，不带 field 三件套；老记录零影响。

> 雷达基线由 `getRadarBaseline()` 从 `SAPFE_META` **实时计算**，不另存短键/镜像（Single Source of Truth = `SAPFE_META`）。

---

## 3. 扫描闭环（5 步）

```
① Scope   选 modules × elements × fields        → Scan 对话框
② Run     执行扫描（真 LLM·SAP 已接，§5.16 并发池优化） → 产出结果集
③ Compare 结果集 vs 基线 → 逐条 status/deviation        → Elements tab ✅ / Config·Enh 见下
④ Decide  看偏差，逐条 Accept/Ignore（可批量）           → 仅 Elements tab ✅ / Config·Enh 无 UI
⑤ Apply   把 Accept 的写回基线（MetaStore）             → ❌ 未做（暂缓，见 M2 / Backlog）
```

- **F4b（新增选项，待 F4a 提示词优化后做）**：把 Meta 发往 LLM，让其比对后**直接回传一个 Finding**，落入 RADAR Finding 表/区（内表），跳过 ③ 的客户端 compare。与现模式并存，作为扫描流程的开关选项。
- 现状缺口同旧文档：Config/Enhancement tab 不显示 scan 结果、无决策控件；全盘 Accept（Elements）不碰 Config/Enh。该缺口在 M3（Config/Enh 对比）**已被负责人认定无人认领、砍掉**；如需重提须负责人另行指示。

---

## 4. 主源（Sources 面板）

- 数据源在 Sources 面板配（S/4 HANA / SAP Library / SAP Signavio / PA / training.sap.com），Scan 对话框只显示已配源；缺源时对话框内提示。
- LLM 模式：单一活动模型（`llmActive`）跑全 scope。
- 真扫描不在工具内跑：用户 export S/4 表 / 跑 LLM Template 后 import。

### 当前主源状态

| Bucket | 主源 | 确定度 |
| --- | --- | --- |
| OS | S/4 · `CUS_IMGACH`（Enterprise Structure 子树） | ✅ |
| MD | S/4 · `SMENSAPNEW` | ✅ |
| cfg | S/4 · `CUS_IMGACH` | ✅ |
| enh | S/4 · SMOD/CMOD/BAdI | ✅ |
| TD | 由 BP 推导 | ⏳ |
| BP | SAP Signavio Process Navigator | ✅ |
| RA | AI 生成 | ✅ |
| IP | AI 生成（CHM 不成立） | ⚠️ |

### BP 双版本策略

| 版本 | 来源 | 用途 |
| --- | --- | --- |
| **BP-经验版** | Max 按 20 年经验整理 | 贴合实际工作，直接匹配基线 |
| **BP-Signavio版** | 从 Signavio 爬的 scope items | 补充官方流程视角 |

---

## 5. Data Decision 汇总

| 决策 | 状态 | 备注 |
| --- | --- | --- |
| LLM 单模型跑全量 scope | ✅ | 不按 bucket 绑定 |
| Decision：Pending / Accept / Ignore | ✅ | Accept = 更新基线；Ignore = 保留基线 |
| BP 双版本并列展示 | ✅ | 互相参照 |
| Scope-first 两阶段（抗截断） | ✅ | 先定 scope → 再 enrich 字段 |
| **主键 = id::module::element（BKEY / RKEY 同构）；uuid 不作主键** | ✅ 2026-12-20 | 2026-08-11 的 id+module 有 7 组 BP/TD 撞键，补 element 维；数据零改 |
| **Scan ⑤ 写回 Meta（M2）** | ⏸ 暂缓 | 雷达区整体未完，小问题多，后续做 |
| **Config/Enh 对比（M3）** | 🗑 砍掉 | 负责人不认领该需求，疑似过时矩阵项 |

---

## 6. Data Template（可填格式，18 字段）

数据规模：263 条 entries，已封顶不再扩张。

```
{
  "id": "repost-line-items",
  "module": "co",
  "element": "bp",
  "name": "Repost Line Items",
  "desc": "Repost primary costs and revenues",
  "longDesc": "Changes the cost assignment of posted line items (e.g. change cost center or order)",
  "subModule": "CO-OM",
  "refModule": "",
  "level": "",
  "parentID": "",
  "grouping": "Posting",
  "tcode": ["KB11N"],
  "table": ["COEP", "COBK"],
  "cfg": [
    {
      "tcode": "OKB5",
      "desc": "Define Transaction Variants for Reposting",
      "path": "Controlling → General Settings → User Settings → Define Document Types for Manual Entry"
    }
  ],
  "enh": [
    {
      "type": "SMOD",
      "name": "SAPLKMA1",
      "desc": "CO document reprocessing"
    }
  ],
  "tag": [],
  "notes": "",
  "uuid": "<unique-uuid>"
}
```

**模块缩写**：FI / CO / MM / PP / SD + EWM / PLM / PM / QM / GTS / TM / PS / IM / ARB / CX / IBP / RET / AFS
**要素缩写**：OS / MD / TD / BP / IP / RA

### 6.1 多值字段格式变更说明（v0.7.6）

| 字段 | 旧格式 | 新格式（v0.7.6） |
| --- | --- | --- |
| `tcode` | 分隔符字符串，如 `"KSU5/KSW5"` | `string[]`，如 `["KSU5", "KSW5"]` |
| `table` | 斜杠分隔字符串，如 `"COBK/COEP"` | `string[]`，如 `["COEP", "COBK"]` |
| `cfg` | 管道/分号分隔字符串，如 `"KSU1\|定义; KSU5\|执行"` | `object[]`，如 `[{ "tcode", "desc", "path" }]` |
| `enh` | 管道/分号分隔字符串，如 `"SMOD\|RKA1R000\|描述"` | `object[]`，如 `[{ "type", "name", "desc" }]` |
| `tag` | 无（旧版留空串 `""`） | `string[]`，存 Tag ID 数组，当前 5 条已填 |
| `uuid` | 无 | `string` 新增；263 条均有值，其中 223 条历史遗留非标准格式已于 2026-12-18 全部修正为合法 UUID v4，263 条 uuid 现均合法且唯一；仅作辅助对账，不作主键（主键 = id::module::element） |

⚠️ 导入模板 / 导入逻辑须按新格式解析（由执行层按 `SAPfe_data_template.json` 新格式改代码）；旧版 `Data_Structure_and_Scenarios.md` 已废弃。

### LLM 扫描 Template

可移植资产 `specs/data/llm-scan-template.md`：定义扫哪些 bucket、每条比什么字段、deviation 状态（ok/outdated/conflicted/missing/unscanned）、输出格式、红线（不许编 TCODE、不确定标 low、必须带 provenance、声明是训练知识非 live 系统、用户决定）。

> ⚠️ **F4a 提示词优化待做**：负责人认为现提示词可能不够准确，Scan 结果是否真能与 Meta 比对存疑，须重看（见 Backlog / AUTONOMY 任务 A4）。

---

## 7. 已固化数据 & 持久化

| 数据 | 位置 | 说明 |
| --- | --- | --- |
| 主数据（263 条） | `src/data/sapfe-meta.js` → `window.SAPFE_META` | 18 字段 + uuid |
| Tag / Scenario | `src/data/tag-store.js` → `window.TagStore` | 宽版 Codex 承接 |
| Meta 变更日志 | `src/data/meta-store.js` → `window.MetaStore` | M2 写回落点 |
| Radar 扫描结果 | `src/data/radar-scan-store.js` → `RadarScanStore`（`localStorage` 键 `sapfe.scanresults.v2`）；种子 `src/data/radar-scan-mock.js` → `window.RADAR_SCAN_MOCK` | Finding 表（旧 `radar-scan-results.js` / `window.RADAR` 已于 2026-09-01 删除） |
| S/4 三表 | `data/s4-exports/` | CUS\_IMGACT / CUS\_ACTOBJ / CUS\_IMGACH |
| Scan 偏好 | localStorage `sapfe.scanprefs.v1` | scopeFirst / mode 等 |

> ⚠️ **运行时持久化限制（F2 轻量口径，2026-08-11 确认）**：扫描结果 / API key 存于浏览器 `localStorage`，**按"浏览器 + 域名"隔离，无后端**。单浏览器内跨刷新正常；**换浏览器/设备会丢失**（回落到内置种子 `window.RADAR_SCAN_MOCK`，旧名 `RADAR_SCAN_V1` 已废弃）。
> - 跨浏览器搬运用 Scanner 内 **⬇ Export / ⬆ Import** JSON（A1 已交付，Header 导入/导出对话框）。
> - 真正自动跨浏览器同步需后端，破单 HTML 形态红线（R3），不在当前范围。

---

*本文件是 SAPfe 数据模型权威文档（artifact）。与 `Product.md` / `UI Design.md` / `Backlog.md` / `Handoff.md` 互相独立但合起来覆盖项目全貌。v0.7.6 起数据层为 4 表结构（Meta + TagStore + MetaStore + RADAR），以 `SAPFE_META` 为唯一事实源。*

---

## 8. 落盘判据（收不收 / 挂哪行）

> 取数提示词（`dataPrompt.md`）负责"向 AI 取回数据"，校验提示词（`dataCheckPrompt.md`）负责"拿数据核对"，本节负责"候选拿到后怎么落盘"。三件事相互独立，共用本节口径与主库。

### 8.1 通用原则

- `?` = 待确认，`[]` = 确定没有，**不乱编**；MECE 不重不漏。
- 唯一键 = `module + element + id`（不是 `module + id`）。element 六类：`os/md/bp/td/ra/ip`；复合 module 字母序（如 `fi-mm`、`pp-sd`）。代码里同一维度的字符串键是 `id::module::element`（见 §1 主键规则）。
- 表 / Tcode / CFG / ENH 一律挂到**某一条本体字段**，不嵌进别的字段内部；无落点时不收，只提示 scope 不足需新开一行。

### 8.2 按 element 分工决定收不收

- `MD` 收创建码；`BP` 收执行 / 过账码；`TD` 收显示码（只打开一个已有单据）；`RA` 收报表 / 行项目 / 余额 / 清单显示码；`IP` 收跨模块执行码；`OS` 收配置码。

### 8.3 Tcode 专项

- 修改码不落（VA02 / MM02 / ME22N / ME52N / KA06 / KE52 这类），但**不机械按"02 结尾"**——F-02 是经典凭证录入，保留。
- 配置 Tcode 除 OS 外不收（cfg 字段已处理）；Group / Hierarchy、Shipment、IBD、Listing exclusion 无条目不收。
- ECC 淘汰且有 N 版替代的不落（ME21/22/23、VF05）；无 N 版替代的（MB1A/B/C/T）保留。
- PR 释放 ME54N / ME55 / ME55N 不收；变式码不堆（一个流程留一个，reverse 可留）。
- 清账码就近并入收付款行：F-32 → `incoming-payment`，F-44 → `outgoing-payment`。
- RA 收窄为"标准分析报表 + 行项目/清单显示"两类。

### 8.4 Table 专项

- 单据类 Header + Item 成对收（VBAK+VBAP、EKKO+EKPO、LIKP+LIPS、VBRK+VBRP 等）；有计划行再加 Schedule Line（VBEP）。
- 共用主数据按模块 view 收（MM 侧 MARA/MARC/MBEW/MARD；PP 侧 MARA/MARC/MBEW；SD 侧 MARA/MVKE）。
- RA 保留它读取的表（即使已写在 TD/BP 上仍照写）；BP/IP 只有"专属主表"才填，纯流程节点不收。
- 配置表 / text 表 / 统计表 / 汇率 / House bank / Sales area / 模式名不收。

### 8.5 CFG 专项

- 配置的真实 name 是主角，Tcode / path 只是辅助；path 末尾必须是 SPRO Node，`desc` = path 末尾 Node。
- 无码写 `"无"`（合法值，SPRO 节点存在但无独立码），确定没有写 `[]`。
- 共识不是准入门槛；单家来源（DS / GLM）可采。不收 Consolidation / Repetitive / Cash Management / New GL。

### 8.6 ENH 专项

- 每项 `{ type, name, desc }`，type ∈ `SMOD` / `SE18`；name 必须是真实增强对象名，不是 include 名。
- 只收与条目直接相关的增强点；不确定写 `?`，确定没有写 `[]`，不编造。

SAPfe 交付文档 · 由 DataStructure.md 渲染
