/* ===== data/radar-scan-mock.js ===== */
/* 首开 Mock 种子 —— 唯一用途：本地没有任何扫描历史时，让雷达区有几条可见的
   Finding 可供演示与自测。这是产品里唯一被允许的"预置数据"，其他任何地方都
   不得凭空造值（Max 2026-09-01：全局禁止 fallback 假数据）。

   选材 RET（Retail）× BP（Business Process）：RET 在 SAPFE_META 里一条条目都没有，
   所以来源侧给出的每个值都是"我们没有、来源有" —— 状态一律 new（accept 即 INSERT）。
   baseline 全为空正是这个语义本身，不是数据缺失。

   run 的形状与真实扫描产物完全一致（见 radar-view._doScan 里的 run 构造）：
   scope 用 "mods × els" 小写逗号格式、source 是真实模型名、counts/cellCounts
   在下面按 findings 实算而非写死 —— Mock 只是"一次扫描的展示"，走的是同一条
   渲染与统计链路，显示层不再对它做任何特判。

   一旦用户跑过一次真实扫描，这份种子就不再回来（见 radar-view._preloadScan）。 */
(function () {
    const TS = "9999-12-31T23:59:59";   // Mock 固定远期时间（Max 2026-09-01）；不带 Z 即按本地时间解析，北京时间显示 9999-12-31 23:59，无需 UTC 换算
    const MODEL = "DeepSeek-V3";          // 与正常 LLM 扫描的 run.source 同口径（真实模型名）
    const TRAINING = "2024-07";           // 与正常扫描的 run.training 同口径（模型知识截止）
    const LABELS = {
        name: "Name", level: "Level", parentName: "Parent Name",
        tcode: "Tcode", table: "Table", subModule: "Submodule", refModule: "Ref Module"
    };
    /* 逐字段 cell：baseline 恒空（Meta 无此条目），scan 为来源给出的值 → new */
    const mkFields = (vals, conf) => {
        const out = {};
        Object.keys(vals).forEach(k => {
            const v = vals[k];
            if (v === "" || v == null) return;
            out[k] = {
                key: k, label: LABELS[k] || k,
                baseline: "", scan: v,
                status: "new", confidence: conf || "medium"
            };
        });
        return out;
    };
    const rows = [
        /* ---- RET · Business Process（核心零售流程） ---- */
        ["ret-promotion-management", "bp", "Promotion Management", {
            name: "Promotion Management", level: "2", parentName: "Retail Pricing",
            tcode: "WAK1 / WAK2 / WAK3", table: "WAKH", subModule: "Promotion"
        }, "medium"],
        ["ret-allocation-table", "bp", "Allocation Table Processing", {
            name: "Allocation Table Processing", level: "2", parentName: "Merchandise Distribution",
            tcode: "WA01 / WA02 / WA03", subModule: "Merchandise Distribution", refModule: "mm"
        }, "medium"],
        ["ret-pos-inbound", "bp", "POS Inbound Processing", {
            name: "POS Inbound Processing", level: "2", parentName: "POS Interface",
            tcode: "WPMA / WPMI", subModule: "POS Interface", refModule: "sd"
        }, "medium"],
        ["ret-replenishment", "bp", "Replenishment Processing", {
            name: "Replenishment Processing", level: "2", parentName: "Merchandise Distribution",
            tcode: "WRF1 / WRF2 / WRF3", table: "WRPL", subModule: "Replenishment", refModule: "mm"
        }, "medium"],
        ["ret-returns", "bp", "Retail Returns Processing", {
            name: "Retail Returns Processing", level: "2", parentName: "Sales Processing",
            tcode: "VR01 / VR02", table: "VKRM", subModule: "Returns", refModule: "sd"
        }, "medium"],
    ];

    const findings = {};
    const entryIds = [];
    rows.forEach(([id, el, name, vals, conf]) => {
        const key = id + "::ret";
        entryIds.push(key);
        findings[key] = {
            id: id, name: name, el: el, m: "ret",
            status: "new", decision: "", source: "llm", refFile: MODEL, refLink: "", ts: TS,
            fields: mkFields(vals, conf)
        };
    });

    /* counts / cellCounts 按 findings 实算 —— 与 _doScan 中真实扫描的统计口径逐字一致，
       不写死数字（写死会在改数据后与表格显示打架）。 */
    const counts = { conflicted: 0, outdated: 0, missing: 0, ok: 0, unmatched: 0, new: 0 };
    const cellCounts = { conflicted: 0, outdated: 0, missing: 0, ok: 0, unscanned: 0, new: 0 };
    Object.keys(findings).forEach(k => {
        const f = findings[k];
        if (counts[f.status] != null) counts[f.status]++;
        if (f.fields) Object.keys(f.fields).forEach(fk => {
            const st = f.fields[fk].status;
            if (cellCounts[st] != null) cellCounts[st]++;
        });
    });

    window.RADAR_SCAN_MOCK = {
        run: {
            runId: "radar-mock",
            /* 种子内容版本：_preloadScan 拿它跟已存的种子比对，不同就整层换新。
               改动本文件的数据内容时必须 bump，否则老设备永远停在旧种子。 */
            seedVersion: "ret-bp-6",
            ts: TS,
            durationMs: 8300,
            scope: "ret × bp",             // 与 _doScan 的 scopeStr 同格式：mods.join(",") + " × " + els.join(",")
            source: MODEL,
            training: TRAINING,
            counts: counts,
            cellCounts: cellCounts,
            mode: "llm",
            scopeFirst: false,
            scanned: rows.length,
            failed: false,
            /* 种子层身份标记：仅供 _preloadScan 判断"这层可以被新种子整体顶替"，
               显示层绝不读它做特殊文案（Max 2026-09-01）。 */
            mock: true,
            entryIds: entryIds
        },
        findings: findings
    };
})();
