# SAPfe v0.8.7h · A2E7 交接说明

- 日期：2026-12-30 GMT+8
- 线上地址：`https://a2e7c59f807d83c5c.app.workbuddy.host/?sharecode=F2DJL5MPHT`
- 构建哈希：`<meta name="build">` / `sapfe-version.txt` = `bea375ee64882d2befe23e0da2bc7cce`（短 `bea375ee`）
- 成品 MD5：`db1405a1675818fe93c842b3b7fc05ea`（2,750,704 B）
- 源码包：`src/SAPfe_v0.8.7h_source.zip`
- 变更记录：`CHANGELOG_v0.8.7h.md`（并同步登记于 `CHANGELOG_v0.8.7e.md` 末尾）

## 1. 本版来源与血缘

本版以 A49E 线上 `0.8.7g`（build `ec6cc7da`，MD5 `09d6f630884084741819a72967769e26`）为源码基线，升版本号至 `0.8.7h` 并承接 §C104 Demo 两套体系归位；内容、数字、23 模块、263 条 Meta 零改动，商务黑仍为基线。

血缘链：**A49E 0.8.7d（build `b1be32bf`）→ A2E7 0.8.7f（§C77 F3 定稿，build `72533218`）→ 豆包 0.8.7f 全量（MD5 `2df11446`）→ A49E 0.8.7g（build `ec6cc7da`）→ A2E7 0.8.7h（初版 `bef78cc4`，含 §C104 修复 `bea375ee`）**。

初版 `bef78cc4` 与 A49E 线上 `0.8.7g` 归一化（抹去构建哈希与版本号）后逐字节一致；§C104 修复后仅 `src/view/radar-view.js` 一处产品级差异，版本号仍为 `0.8.7h`。

## 2. 承接的增量（§C77–§C103）

| 段号 | 内容 |
|---|---|
| §C77–§C96 | 我方 §C76/§C77 定稿 + 豆包全量：三岗归位、F3 优先级、赛博文字去青与派生亮度带重定、两基石梯形补齐、顶缝归零、灯管刻度静态常驻、Notes 下划线、雷达网格线、Finding 字段按 Meta Schema 排序、`Alt+R` 打开 Scanner、Graph 节点色跟随主题 |
| §C97 / §C99 | Atlas 外围模块 Q 表微调，五大模块 `pp/mm/fi/co/sd` 与连线画法不动；1440×900 真穿线 0、badge 压卡 0；`im-mm→fi` 5.69→13.97px、`co-qm→mm` 7.13→12.23px |
| §C98 / §C100 / §C103 | 手机适配（≤900px）：`#atlasStage` 等比缩放 + 捏合拖拽与 `−/⤢/＋` 控件、Findings 只钉 Entry 列并放开 Decision、触摸目标 ≥40px；撤销 64vh 抽屉恢复全屏侧滑 Codex；修复缩放 `+` 被 `#rdrFullscreen` 压住、Scenario Tag `＋/All` 与全选复选框过小 |
| §C106 | 移除右下角全屏按钮（DOM / 事件 / 样式），手机 Atlas 缩放控件撤销 60px 避让恢复 `right:10px`；Scenario Tag 右下造型保留 |
| §C105 | 手机适配补漏：Scanner 弹窗按实际宽度居中消除 16px 右移；模型下拉独占一行（38px→240px）；关闭 / Verify / Refresh / Run Scan / 扫描类型切换 / Filter / 顶栏搜索 / 全选 label 触摸目标 ≥40px；桌面零变化 |
| §C104 | Demo 两套体系归位：主页 Radar Scan 的 Demo 与 Matrix / Entries · Findings 同为 `.ckp-radar-v`（`--text-primary`）；Radar Last Scan 抬头的 Demo 与 Last scan 前缀 / Matrix 同为抬头体系（`--hdr-note-fg`，赛博暖金 `#F2E6C8`）；三主题字体、字号、字重、字色各自一致 |
| §C101 / §C102 | 赛博 4 灯管 + 碎玻璃拆 5 路跳序轮循，周期 45s、各隔 9s、单次 1.5s（快抖 + 稳亮 + 回落），顺序 Meta → 碎玻璃 → Attention → Module Map → Tag Store；Module Map 左缘线束与灯管同相位启辉；商务黑与素笺零命中 |

内容、数字、23 模块、263 条 Meta 零改动；商务黑仍为基线。

## 3. 构建与验证

```bash
cd /workspace/SAPfe_v0.8.7e
python3 build.py                                    # 只由 build.py 生成 dist/
NODE_PATH=$(npm root -g) node test/smoke.js         # 67/67 PASS
python3 tools/token_guard.py                        # 11/11 PASS
```

`dist/index.html` 与 `dist/SAPfe_v0.8.7h.html` 同内容，MD5 `db1405a1675818fe93c842b3b7fc05ea`；`dist/sapfe-version.txt` = `bea375ee64882d2befe23e0da2bc7cce`。

## 4. 已确认口径

- **smoke 73 / §C87 + §C104**：主页 Demo 走 `--text-primary`（与 Matrix / Entries 值同档）；Radar Last Scan 抬头 Demo 继承 `--hdr-note-fg`（与 Last scan 前缀 / Matrix 同档，赛博暖金 `#F2E6C8`）；两套体系各自统一，不再互相串色。
- **F3 优先级**：详情面板回退 > 关详情面板 > Loader/Scanner 弹窗吞键 > 空闲非主页回主页。
- **`Alt+R`**：与主页 Scan Now 同路径打开 Scanner 对话框。
- **段号口径**：A2E7 此前把「全量合入豆包 §C85–§C96」记作 §C97；A49E 0.8.7g 中 §C97 为「Atlas Q 表微调」。此后统一以 `CHANGELOG_v0.8.7g.md` / `CHANGELOG_v0.8.7h.md` 的 §C77–§C103 为准。
- **文档权威**：项目 MD（Product / Handoff / Backlog / CodingConventions / DataStructure / UIDesign / Testing / StyleAudit / HealthReport 等）仍以 A086 为准；本线维护 CHANGELOG、README 与本交接说明。

## 5. 线上文件清单（A2E7）

| 路径 | 说明 |
|---|---|
| `index.html` | 单文件成品，MD5 `db1405a1675818fe93c842b3b7fc05ea` |
| `launch.html` | 启动页 |
| `sapfe-version.txt` | `bea375ee64882d2befe23e0da2bc7cce`（供 versionGuard 缓存刷新） |
| `src/SAPfe_v0.8.7h_source.zip` | 拆分源码 + `build.py` + 自检 + CHANGELOG + 交接说明 |
| `docs/index.html` | 文档中心索引 |
| `docs/CHANGELOG_v0.8.7h.md` | 本版变更记录 |
| `docs/README_交接_0.8.7h.md` | 本交接说明 |

分享链接 `?sharecode=F2DJL5MPHT` 不变。
