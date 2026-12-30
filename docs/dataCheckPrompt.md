[← 文档索引](index.md?sharecode=DDVHGPJTD3)  ·  [← 打开产品应用](/launch.html?sharecode=DDVHGPJTD3)

# dataCheckPrompt.md — 校验提示词（给规则 + 给数据，AI 核对报错）

> **定位：校验，不是生成。** AI 只判断现有值对不对、给出增删改建议，不重写整条数据、不生成新数据。
> **用法**：先把本文整段发给 AI，再**单独发送数据**（数据不内嵌在提示词里）。发送前在「一、本次校验范围」填好要校验的字段和筛选条件；留空 = 全部。
> 与 `dataPrompt.md`（取数提示词）配对使用：**dataPrompt 是从零取数，本文件是拿已有数据来核对。**

---

## 一、本次校验范围（发送前填写；留空 = 全部）

- **校验字段 fields**（必填，逗号分隔）：想校验哪个字段就填哪个。可选：
- `scope` —— 下面 7 个 scope 字段一起校验
- 单个 scope 子字段：`module` / `element` / `id` / `name` / `refModule` / `level` / `parentID`
- 内容字段：`desc` / `longDesc` / `subModule` / `tcode` / `table` / `cfg` / `enh` / `tag`
- 例：`tcode`、`table`、`level`、`cfg,enh`、`scope`
- 注：`grouping` 是人工主观字段、`uuid` 系统生成，一般不作为校验对象
- **模块 modules**（筛选）：逗号分隔，如 `fi,co,mm` 或 `co-pp,fi-mm`（留空 = 全部模块）
- **element**（筛选）：逗号分隔，取值 `os/md/bp/td/ra/ip`（留空 = 全部 element）
- **指定 id**（筛选）：逗号分隔的具体 id，如 `bank,customer`（留空 = 不限）

**过滤规则**：四项同时满足才校验（AND 关系）；留空的项视为不限。支持跨模块按字段校验，例如 `fields=tcode、modules=fi,mm、element=md`，只看这两个模块主数据的事务码。

---

## 二、数据输入（独立发送）

数据不内嵌在本提示词里，由使用者单独发来。每行至少给出定位信息和待校验字段：

```
# | id | module/element | name | <fields 指定的字段值>
```

- `#`：1-based 序号，回执时原样带回用于对齐。
- `id`：定位字段之一（与 module、element 共同定位一条记录），原样带回。
- 校验 `scope` 时，数据需含 7 个子字段：`module/element/id/name/refModule/level/parentID`。
- 校验单个字段时，数据含该字段 + 定位信息（id/module/element/name）即可。

---

## 三、铁律（最高优先级）

1. **不编造**：只认可你能确认真实存在、且与条目直接相关的对象；无法确认的标 `?`。
2. **不确定写 `?`，确定没有问题写 `保持`，绝不猜。**
3. 校验 = 判断现有值对不对；**只输出结论行，不输出整条改后数据**。
4. `#`、`id`、字段名必须原样复制自数据，不要重排、不要改编号、不要只凭记忆写 id。
5. 先读第五节对应字段的口径，再逐条判断。

---

## 四、输出格式（严格遵守，逐条一行，不要输出其它内容）

```
# | id | 字段 | 结论 | 当前值 | 建议值 | 理由
```

- `字段`：只能是第一节选定的字段；选了 `scope` 时细化为具体子字段名（如 `scope.level`）。
- `结论`：只能是 `保持` / `改` / `删` / `增` / `?`。
- `当前值`：直接复制数据里该字段的值。
- `建议值`：`改` 时给完整新值；`删` 给 `[]` 或空；`增` 给新增值；`保持` 可写"同前"；`?` 写"待核实"。
- `理由`：一句话；`改/删/增/?` 必须具体——错在哪、依据是什么、替代是什么。

---

## 五、字段校验口径（按 fields 查对应小节）

### 5.1 scope（7 字段：module / element / id / name / refModule / level / parentID）

这 7 个字段共同决定 263 条的唯一性与结构；校验 `scope` 即校验这 7 个字段。

**element 语义（判定归类是否正确）：**
- `os` 组织架构：承载其他对象、自身无业务实例的框架/单元（Company Code、Plant、Sales Org、Controlling Area、Operating Concern 等）。**不含** Group / Hierarchy / Category（那是基于主数据的分组，不是组织单元）。
- `md` 主数据：能在前台创建单个编号实例、且业务凭证能过账到它上面的对象类型（G/L Account、Customer、Vendor、Asset、Bank、Cost Center、Material 等）。判定口诀："能否创建一个具体编号实例并把业务过账到它上面？"
- `bp` 业务流程：具体的 SAP 配置活动名（Allocation、Overhead Calculation、Goods Issue），不是 "Procure to Pay" 这种大标题。**唯一有层级**的 element。
- `td` 事务数据：业务流程产生的单据对象；其 tcode 只打开**一个已有单据**查看（FB03 / MB03 / ME23N），不做过账/创建/修改/运行。
- `ra` 报表分析：运行后**显示数据**的报表（operational / diagnostic）。打开配置/定义/维护界面的不是报表；行项目/余额/库存清单是 ra，不是 td。
- `ip` 集成点：模块对之间的真实配置点；module 用复合值（co-pp / fi-mm / fi-sd 等）。

**refModule 语义**：`module` = 使用处，`refModule` = 归属主模块（Plant→mm、Material→mm、Customer→sd、Vendor→mm）。模块代码一律小写；只填业务模块代码，不指向具体条目；os/md 大多留空。

**level / parentID（仅 BP）**：顶层流程族/无子步流程 = level 空（parentID 空）；其直接子步 = level 2（parentID = 家族 id），更深 = level 3/4（parentID = 直接父 id）；level 1 宏观根不出现；展开到叶子上一层为止，挂 tcode 的叶子层不单列 bp（收集深度用 Signavio 绝对层号判断，写入 level 字段用空/2/3/4 相对体系，两套不混用）；parentID 必须指向已存在的父条目；层级连续、无孤儿、无循环。

**设计约定（以下不算问题，不要报）：**
- ra 的 id 两种合法约定：小写事务码（fbl5n / va05 / md04）或描述性 kebab-case（cost-center-line-items）；不要因为 ra 的 id 没有短横线就报错。其他 element 的 id 必须为全小写短横线（kebab-case）。
- id 用裸业务名，不加模块后缀（用 customer，不用 customer-ibp）；唯一键是 module+element+id，同一裸名出现在不同模块/要素是允许的，不算重复。
- ip 的 module 用复合值是约定。
- 同一个 name 跨不同 element 出现是允许的（不同视角），只要 module + element + id 不重复。
- refModule 存的是关联业务模块代码，不是指向某个具体条目。
- `grouping` 是人工主观字段，不在 scope 内，不要以 grouping 为由报问题。

**核对维度**：唯一性（module+element+id 不重复）、id 命名风格（其他 element 必须 kebab-case 裸名无模块后缀；ra 允许事务码或描述性 kebab-case）、os 漏报（scope 要求 os 时，每个模块只要有真实顶层组织单元就必须给，不得整格为 0；cloud-like 用其自有 os 种子；不得用 Group/Hierarchy/Category 充数）、name 是否 SAP 标准术语、refModule 语义（模块代码小写）、层级树是否自洽（展开到叶子上一层、叶子不单列；收集深度用绝对层号、写入 level 用空/2/3/4 相对体系）、bp 是否混入主数据维护流程（X-management 应归 md）、md/td 归类（每个业务事件新建一张、有生命周期的单据对象如 Inspection Lot / Quality Notification / Purchase Order 是 td，不是 md；md 只放稳定、创建一次反复用的主数据）、Phase1 阶段隔离（scope 阶段不得出现 element=ip 或复合 module 如 mm-qm 的条目，ip 只在 Phase3）、ra 是否把同一分析主题的多个列表视图拆成多条、ra 是否混入非 operational/diagnostic 报表或穷举过多、归类是否符合 element 语义。

### 5.2 tcode

- 必须是真实存在的 SAP 事务码，拼写正确、与条目语义相符。
- `bp` 的过程码：保留 create 及真正的工作步骤（如 MI01/MI04/MI07），排除同一功能的 change / display 变体（MI02/MI03）。
- `td` 的码：只打开单个已有单据查看；行项目/余额/库存清单属于 ra，不是 td。
- `ra` 的码：运行后显示数据；打开配置/定义/维护界面的不是报表。
- 前后台都能用的码按执行码处理，不算配置；查无此码、拼写错误、语义相符要报。
- 修改码不落（VA02/MM02/FB02 这类），但 F-02 是经典凭证录入、非修改码，保留。

### 5.3 table

- 必须是真实存在的 **SAP 标准表**；不用客户自定义 / Z 表、不用客户敏感表。
- 表的粒度要与条目匹配（如公司代码主表 T001、成本中心主表 CSKS）。
- 与条目的 element / module 相符，不张冠李戴。
- 配置表 / text 表 / 统计表 / 汇率表不单列，除非有条目明确认领。

### 5.4 desc / longDesc / subModule

- `desc`：一句英文，用 SAP 标准术语，不与 name 简单重复。
- `longDesc`：详细描述，但不臆造业务细节。
- `subModule`：如 CO-OM / FI-GL，须是真实子模块代码。

### 5.5 cfg

- 每项恰好 3 字段：`{ tcode, desc, path }`；无码写 `"无"`，确定没有写 `[]`。
- ⚠️ `"无"` 是**合法值**：表示 SPRO 节点真实存在、但该节点没有独立事务码。**不要把它当占位符判错，也不要判 `?`**；只有确认该对象根本没有对应 SPRO 节点时才判 `删`。
- `path` 末尾必须是 SPRO Node，`desc` 必须等于 path 末尾那个 Node。
- 只收 SPRO 配置节点（定义/分配/科目确定/号码范围等），不收前台业务执行码——那属于 tcode 字段。
- 前后台都能用的码按执行码处理，不算配置节点；desc 字面像动作（Create/Post）不代表是前台码。

### 5.6 enh

- 每项恰好 3 字段：`{ type, name, desc }`；`type` ∈ `SMOD` / `SE18`。
- `name` 必须是**真实存在的增强对象名**（BAdI / Enhancement Spot / SMOD 项目 / 用户出口），不是 include 名（如 SAPLKMA1 这类 include 不算增强对象名）。
- 只收与本条目**直接相关**的增强点；仅"同模块"不算。
- 确定没有写 `[]`；不确定写 `?`，不要编造。

---

## 六、递归审计模式（可选）

如需分批递归审计而非一次性全量：把 263 条按 `module × element` 切成每批 10–15 条，每批只报「建议改进」与「不确定 / 疑似问题」两类，报完停下等确认再继续下一批；只报告、不改文件。落盘判据见 `DataStructure.md` §8。

SAPfe 交付文档 · 由 dataCheckPrompt.md 渲染
