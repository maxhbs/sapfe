/* ===== model/app-model.js ===== */
/**
 * SAPfe Model Layer (AppModel).
 *
 * Owns all data + business logic. View and Controller read state from here;
 * neither writes to data directly. Responsibilities:
 *   - Load raw data (embedded `window.__SAPFE_META__` → fetch fallback → J fallback)
 *   - Build derived indexes: moduleData (module → sections → tree of entries),
 *     integrationData / simpleIntegration (module-pair IP counts)
 *   - Public read API: getAllModules / getCore5Modules / getCategoryModules /
 *     getModuleIPs / getIntegration / getModuleCount / getRadarData /
 *     searchInModule / globalSearch / findCodexByTcode
 *   - Cockpit aggregations: getCockpitRadar / getCockpitHealth /
 *     getCockpitModuleMap / getCockpitCoverage / getCockpitIP
 *   - Scan trigger: runScan() (delegates to RadarScanStore for persistence)
 *
 * Theme + lastScanTime also live here as session-level state.
 */
class AppModel {
    constructor() {
        this.rawData = [], this.moduleData = {}, this.integrationData = {}, this.simpleIntegration = {}, this.allModules = new Set, this.theme = "dark", this.lastScanTime = null
    }
    async loadData() {
        if (window.__SAPFE_META__ && Array.isArray(window.__SAPFE_META__)) this.rawData = window.__SAPFE_META__, console.log("[Model] using embedded data:", this.rawData.length, "records");
        else try {
            const e = await fetch("SAPfe_data.json");
            if (!e.ok) throw new Error("HTTP " + e.status);
            this.rawData = await e.json()
        } catch (e) {
            console.warn("[Model] fetch failed, using fallback data:", e.message), this.rawData = J
        }
        this._buildModuleData(), this._buildIntegrationData(), this._updateIPCounts(), this.lastScanTime = new Date
    }
    _buildModuleData() {
        const e = {};
        for (const t of this.rawData) t.module && (t.module.includes("-") || this.allModules.add(t.module));
        const o = Object.keys(S);
        for (const t of o) this.allModules.add(t);
        for (const t of this.allModules) {
            const n = this.rawData.filter(a => a.module === t),
                i = {};
            for (const a of R) {
                const r = n.filter(s => s.element === a);
                i[a] = {
                    ...H[a],
                    items: this._buildTree(r),
                    count: r.length
                }
            }
            e[t] = {
                name: this._getModuleName(t),
                fullName: this._getModuleFullName(t),
                color: S[t] || "var(--text-muted)",
                parent: X[t] || t,
                sections: i
            }
        }
        this.moduleData = e
    }
    _buildTree(e) {
        const o = [],
            t = {};
        for (const n of e) {
            const i = {
                id: n.id || n.name,
                name: n.name || "",
                desc: n.desc || "",
                longDesc: n.longDesc || "",
                tcode: n.tcode || "",
                table: n.table || "",
                subModule: n.subModule || "",
                grouping: n.grouping || "",
                level: n.level || 1,
                parentID: n.parentID || "",
                children: [],
                tag: n.tag || "",
                cfg: n.cfg || "",
                enh: n.enh || "",
                element: n.element,
                module: n.module,
                refModule: n.refModule || ""
            };
            t[i.id] = i
        }
        for (const n of e) {
            const i = n.id || n.name;
            n.parentID && t[n.parentID] ? t[n.parentID].children.push(t[i]) : (!n.parentID || n.parentID === "") && (!t[i].parentID || t[i].parentID === "") && o.push(t[i])
        }
        for (const n of Object.values(t)) n.children.length > 0 && (n.hasChildren = !0);
        return o
    }
    _buildIntegrationData() {
        const e = this.rawData.filter(n => n.element === "ip"),
            o = {};
        for (const n of e) {
            const i = n.module;
            o[i] || (o[i] = []);
            const a = this._parsePipeString(n.cfg),
                r = this._parsePipeString(n.enh);
            o[i].push({
                id: n.id,
                name: n.name,
                tcode: n.tcode || "",
                table: n.table || "",
                desc: n.desc || "",
                tag: n.tag || "",
                subModule: n.subModule || "",
                hasDrill: a.length > 0 || r.length > 0,
                cfgEntries: a,
                enhEntries: r
            })
        }
        this.integrationData = {};
        for (const [n, i] of Object.entries(o)) {
            const a = n.split("-"),
                [r, s] = a,
                l = {
                    modules: [r, s],
                    title: `${this._getModuleName(r)} ↔ ${this._getModuleName(s)} ${p("integration")}`,
                    points: i
                };
            this.integrationData[n] = l, this.integrationData[`${s}-${r}`] = l
        }
        this.simpleIntegration = {};
        for (const [n, i] of Object.entries(this.integrationData)) {
            const [a, r] = i.modules, s = CORE5_MODULES.includes(a) && CORE5_MODULES.includes(r), l = a === "im" || r === "im", c = {
                count: i.points.length,
                tier: s || l ? "strong" : "medium"
            };
            this.simpleIntegration[n] = c, this.simpleIntegration[`${r}-${a}`] = c
        }
    }
    _updateIPCounts() {
        var e, o;
        for (const t of this.allModules) {
            const n = this.getModuleIPs(t),
                i = n.reduce((a, r) => a + r.count, 0);
            (o = (e = this.moduleData[t]) == null ? void 0 : e.sections) != null && o.ip && (this.moduleData[t].sections.ip.count = i, this.moduleData[t].sections.ip.items = n.map(a => ({
                id: a.key,
                name: `${a.partnerName} ${p("integration")}`,
                desc: `${a.count}${p("ipPointUnit")}`,
                partner: a.partner,
                partnerName: a.partnerName,
                partnerColor: a.partnerColor,
                count: a.count,
                points: a.points,
                isIP: !0
            })))
        }
    }
    _parsePipeString(e) {
        if (Array.isArray(e)) {
            // 新格式：对象数组 → 统一内部形态 {tcode,title,path,type,name}
            // 同时保留 type(name 可输入的 T-code) 与 name(真实对象码)，供 ENH 显示
            return e.map(o => ({
                tcode: (o && (o.tcode || o.name)) || "",
                title: (o && (o.desc || o.title)) || "",
                path: (o && o.path) || "",
                type: (o && o.type) || "",
                name: (o && o.name) || ""
            })).filter(o => o.tcode || o.title || o.name)
        }
        return !e || !String(e).trim() ? [] : String(e).split(";").map(o => {
            const t = o.trim().split("|");
            return {
                tcode: (t[0] || "").trim(),
                title: (t[1] || "").trim(),
                path: (t[2] || "").trim()
            }
        }).filter(o => o.tcode || o.title)
    }
    /* 数组感知：把 cfg/enh(object[])、tcode/table(string[]) 或旧管道字符串统一
       拍平成一段可供 includes / toLowerCase 的检索文本，避免对数组调字符串方法崩溃。 */
    _fieldText(e) {
        if (Array.isArray(e)) return e.map(o => o == null ? "" : typeof o === "object" ? Object.values(o).join(" ") : String(o)).join(" ");
        return e == null ? "" : String(e)
    }
    /* 数组感知计数：数组取长度，旧管道字符串按 ";" 切分计数。 */
    _fieldCount(e) {
        if (Array.isArray(e)) return e.length;
        const t = String(e || "").trim();
        return t ? t.split(";").filter(o => o.trim()).length : 0
    }
    getModuleIPs(e) {
        const o = [],
            t = new Set;
        for (const [n, i] of Object.entries(this.integrationData)) {
            if (!i.modules.includes(e)) continue;
            const a = i.modules[0] === e ? i.modules[1] : i.modules[0];
            t.has(a) || (t.add(a), o.push({
                key: n,
                partner: a,
                partnerName: this._getModuleName(a),
                partnerColor: S[a] || "var(--text-muted)",
                count: i.points.length,
                points: i.points
            }))
        }
        return o.sort((n, i) => i.count - n.count), o
    }
    getIntegration(e) {
        return this.integrationData[e] || null
    }
    getModuleCount(e) {
        const o = this.moduleData[e];
        return o ? R.reduce((t, n) => t + o.sections[n].count, 0) : 0
    }
    refresh() {
        this._buildModuleData(), this._buildIntegrationData(), this._updateIPCounts()
    }
    findCodexByTcode(e) {
        if (!e) return null;
        const o = me();
        let t = o.find(i => i.tcode === e);
        if (t) return t;
        const n = e.split("/");
        if (n.length > 1) {
            for (const i of n)
                if (t = o.find(a => a.tcode === i), t) return t
        }
        return null
    }
    getAllModules() {
        return [...this.allModules]
    }
    getCore5Modules() {
        return CORE5_MODULES.slice()
    }
    getCategoryModules(e) {
        var o;
        return ((o = G[e]) == null ? void 0 : o.modules) || []
    }
    searchInModule(e, o) {
        const t = o.toLowerCase(),
            n = [],
            i = this.moduleData[e];
        if (!i) return n;
        for (const a of R) {
            const r = i.sections[a];
            this._searchItems(r.items, e, a, t, n)
        }
        return n
    }
    _searchItems(e, o, t, n, i) {
        for (const a of e) {
            let r = 0;
            a.name && a.name.toLowerCase().includes(n) && (r += 10), a.tcode && this._fieldText(a.tcode).toLowerCase().includes(n) && (r += 8), a.desc && a.desc.toLowerCase().includes(n) && (r += 5), a.table && this._fieldText(a.table).toLowerCase().includes(n) && (r += 6), a.subModule && a.subModule.toLowerCase().includes(n) && (r += 4), a.cfg && this._fieldText(a.cfg).toLowerCase().includes(n) && (r += 3), a.enh && this._fieldText(a.enh).toLowerCase().includes(n) && (r += 3), r > 0 && i.push({
                item: a,
                score: r,
                moduleId: o,
                elemKey: t
            }), a.children && this._searchItems(a.children, o, t, n, i)
        }
    }
    globalSearch(e, t) {
        const o = e.toLowerCase(),
            scope = t || "all",
            result = [];
        let allow = null;
        if (scope !== "all") {
            const scopeMap = {
                tcode: ["tcode"],
                module: ["module"],
                element: ["element"],
                tag: ["tags"],
                config: ["cfg", "enh"]
            };
            allow = scopeMap[scope] || []
        }
        const hit = (f, v, w) => {
            if (!v) return 0;
            if (allow !== null && !allow.includes(f)) return 0;
            return String(v).toLowerCase().includes(o) ? w : 0
        };
        for (const n of this.rawData) {
            let i = 0;
            i += hit("name", n.name, 10), i += hit("tcode", this._fieldText(n.tcode), 8), i += hit("tags", this._fieldText(n.tags), 7), i += hit("desc", n.desc, 5), i += hit("table", this._fieldText(n.table), 6), i += hit("subModule", n.subModule, 4), i += hit("cfg", this._fieldText(n.cfg), 3), i += hit("enh", this._fieldText(n.enh), 3), i += hit("module", n.module, 2), i += hit("element", n.element, 2), i > 0 && result.push({
                item: n,
                score: i
            })
        }
        return result.sort((n, i) => i.score - n.score), result
    }

    getRadarData() {
        var e;
        const o = CORE5_MODULES,
            t = [...this.allModules].filter(a => !o.includes(a)),
            n = [...o, ...t],
            i = {};
        for (const a of n) {
            i[a] = {};
            for (const r of R) i[a][r] = 0
        }
        for (const a of this.rawData) {
            const r = a.module,
                s = a.element;
            if (s === "ip")
                for (const l of n)(r === l || r.startsWith(l + "-") || r.endsWith("-" + l)) && (i[l][s] = (((e = i[l]) == null ? void 0 : e[s]) || 0) + 1);
            else i[r] && R.includes(s) && i[r][s]++
        }
        return {
            core5: o,
            extModules: t,
            counts: i
        }
    }
    runScan() {
        return this.lastScanTime = new Date, this.getCockpitRadar()
    }
    getCockpitRadar() {
        const {
            core5: e,
            extModules: o,
            counts: t
        } = this.getRadarData(), n = [...e, ...o], i = {
            critical: ["os", "md", "td"],
            warning: ["bp", "ra"]
        }, a = {};
        for (const u of R) a[u] = 0;
        let r = 0,
            s = 0,
            l = 0;
        const c = [];
        for (const u of n) {
            const d = t[u] || {};
            let K = 0;
            for (const A of R)(d[A] || 0) === 0 && (K++, a[A] = (a[A] || 0) + 1, i.critical.includes(A) ? r++ : i.warning.includes(A) ? s++ : l++);
            const m = R.reduce((A, U) => A + (d[U] || 0), 0);
            c.push({
                module: u,
                name: this._getModuleName(u),
                color: S[u] || "var(--text-muted)",
                gaps: K,
                total: m
            })
        }
        return c.sort((u, d) => d.gaps - u.gaps || u.total - d.total), {
            total: r + s + l,
            critical: r,
            warning: s,
            minor: l,
            elemGaps: a,
            byModule: c
        }
    }
    getCockpitHealth() {
        const e = this.getAllModules(),
            o = R;
        let t = this.rawData.length,
            n = 0,
            i = 0;
        const a = new Set,
            r = new Set;
        for (const d of this.rawData) {
            n += this._fieldCount(d.cfg);
            i += this._fieldCount(d.enh);
            const m = String(d.module).split("-")[0];
            S[m] && a.add(m), R.includes(d.element) && r.add(d.element)
        }
        const s = a.size,
            l = r.size,
            c = e.length > 0 ? Math.round(s / e.length * 100) : 0,
            /* 健康环分档色 5 档（2026-09-09）：0-20 紫 / 20-40 红 / 40-60 橙 / 60-80 黄 / 80-100 绿。
               统一取 :root 状态色 --c-st-*，与 Cockpit / Radar 状态色同源，换族只改那一处。
               （原为 3 档且未被消费，健康环一直硬编码绿色，故收敛到此处为唯一真源。） */
            u = c < 20 ? "var(--c-st-unmatched)" : c < 40 ? "var(--c-st-new)" : c < 60 ? "var(--c-st-missing)" : c < 80 ? "var(--c-st-conflicted)" : "var(--c-st-ok)";
        return {
            totalRecords: t,
            configs: n,
            enhancements: i,
            ALL_MODS: e.length,
            ELEMENTS: o.length,
            modCovered: s,
            elemCovered: l,
            healthPct: c,
            ringColor: u,
            modMissing: e.length - s,
            elemMissing: o.length - l
        }
    }
    getCockpitModuleMap() {
        return [{
            label: "Core5",
            mods: CORE5_MODULES
        }, {
            label: "Finance",
            mods: ["fm", "fscm", "gr", "im", "re", "tr", "ps"]
        }, {
            label: "Logistics",
            mods: ["ewm", "plm", "pm", "qm", "gts", "tm"]
        }, {
            label: "Industry",
            mods: ["afs", "ret"]
        }, {
            label: "Cloud",
            mods: ["arb", "cx", "ibp"]
        }].map(e => ({
            label: de(e.label),
            mods: e.mods.map(o => ({
                id: o,
                name: this._getModuleName(o),
                color: S[o] || "var(--text-muted)",
                // Bug B fix: use rawData DIRECT count, NOT getModuleCount()
                // (the tree sum inflates e.g. FI to 72; rawData base-module
                // count is the honest "entries captured" number).
                count: this.getModuleEntryCount(o)
            }))
        }))
    }
    /* Direct rawData entry count for a module id (base module match only).
       Replaces the inflated getModuleCount() tree sum for Cockpit display. */
    getModuleEntryCount(e) {
        const id = String(e).split("-")[0];
        let c = 0;
        for (const d of this.rawData)
            if (String(d.module).split("-")[0] === id) c++;
        return c
    }
    /* Per-group entry sums (Core5/Finance/Logistics/Industry/Cloud) computed
       from rawData. Used by Cockpit "Attention → Lowest coverage group"
       (dynamic) and "modules with zero entries" rows. */
    getCockpitGroupEntrySums() {
        const groups = [{
            label: "Core5",
            mods: CORE5_MODULES
        }, {
            label: "Finance",
            mods: ["fm", "fscm", "gr", "im", "re", "tr", "ps"]
        }, {
            label: "Logistics",
            mods: ["ewm", "plm", "pm", "qm", "gts", "tm"]
        }, {
            label: "Industry",
            mods: ["afs", "ret"]
        }, {
            label: "Cloud",
            mods: ["arb", "cx", "ibp"]
        }];
        return groups.map(g => {
            let sum = 0;
            const zeroMods = [];
            for (const m of g.mods) {
                const c = this.getModuleEntryCount(m);
                sum += c;
                if (c === 0) zeroMods.push(m.toUpperCase())
            }
            return {
                label: g.label,
                mods: g.mods,
                sum,
                zeroMods
            }
        })
    }
    /* Core5 (FI+CO+MM+PP+SD) rawData entry sum — Cockpit "Attention" row. */
    getCockpitCore5EntrySum() {
        const core5 = ["fi", "co", "mm", "pp", "sd"],
            s = new Set(core5);
        let n = 0;
        for (const d of this.rawData)
            if (s.has(String(d.module).split("-")[0])) n++;
        return n
    }
    /* Count of ALL modules (from getAllModules) that have zero rawData entries. */
    getZeroEntryModuleCount() {
        let c = 0;
        for (const m of this.getAllModules())
            if (this.getModuleEntryCount(m) === 0) c++;
        return c
    }
    /* Cockpit v2 Tag Tags data.
       - tag name = pe() RAW string (the alias key), truncated by the view.
       - related entries = rawData entries whose base module ∈ tag.modules
         (real, computed — no entry→tag linkage exists yet, so module
         membership is the honest proxy).
       - modules / elements = distinct among those entries (fallback to the
         tag's declared modules when no entries match).
       - when pe() has no data the result is empty; the view renders its own
         empty state, so no mockup example names are invented here. */
    getTagTagsData() {
        const scen = pe(),
            keys = Object.keys(scen);
        return keys.map(k => {
            const alias = scen[k],
                obj = ge(alias) || null,
                mods = obj && obj.modules ? obj.modules : [];
            let entries = 0;
            const elemSet = new Set;
            if (mods.length) {
                const modSet = new Set(mods.map(m => String(m).toLowerCase()));
                for (const d of this.rawData) {
                    if (!R.includes(d.element)) continue;
                    const bm = String(d.module).split("-")[0];
                    if (modSet.has(bm)) {
                        entries++;
                        elemSet.add(d.element)
                    }
                }
            }
            return {
                name: k,
                fallback: !1,
                alias,
                entries,
                modules: mods,
                elements: [...elemSet],
                sample: !1
            }
        })
    }
    getScene(e) {
        return (window.TagStore && TagStore.getScene(e)) || null
    }
    getCockpitCoverage() {
        const e = R,
            o = {
                os: "var(--c-el-os)",
                md: "var(--c-el-md)",
                td: "var(--c-el-td)",
                bp: "var(--c-el-bp)",
                ip: "var(--c-el-ip)",
                ra: "var(--c-el-ra)"
            },
            t = this.getAllModules(),
            n = {},
            i = {};
        for (const s of e) n[s] = new Set, i[s] = 0;
        for (const s of this.rawData) {
            if (!e.includes(s.element)) continue;
            const l = String(s.module).split("-")[0];
            S[l] && (i[s.element]++, n[s.element].add(l))
        }
        const a = e.map(s => {
                const l = n[s].size,
                    c = t.length ? Math.round(l / t.length * 100) : 0,
                    u = [...n[s]].map(K => this._getModuleName(K)),
                    d = u.slice(0, 3).join(", ") + (u.length > 3 ? ` +${u.length-3}` : "");
                return {
                    key: s,
                    name: ue(s),
                    color: o[s],
                    pct: c,
                    covered: l,
                    total: t.length,
                    entries: i[s],
                    modStr: d
                }
            }),
            r = a.length ? Math.round(a.reduce((s, l) => s + l.pct, 0) / a.length) : 0;
        return {
            elements: a,
            avg: r
        }
    }
    getCockpitIP() {
        const e = this.rawData.filter(i => i.element === "ip"),
            o = {};
        for (const i of e) {
            const a = i.module || "?";
            o[a] || (o[a] = []), o[a].push(i)
        }
        const t = Object.keys(o).sort((i, a) => o[a].length - o[i].length),
            n = t.map(i => {
                const a = o[i],
                    r = i.split("-"),
                    s = r[0] || "?",
                    l = r[1] || "";
                return {
                    pair: i,
                    from: s,
                    to: l,
                    fromColor: S[s] || "var(--text-muted)",
                    toColor: S[l] || "var(--text-muted)",
                    count: a.length,
                    name: (a[0].grouping || a[0].name || "").trim()
                }
            });
        return {
            total: e.length,
            connections: t.length,
            pairs: n
        }
    }
    /* ---------- Cockpit v3 spec getters ---------- */
    getEntryCount() {
        return this.rawData.length
    }
    getFindingCount() {
        const r = RadarScanStore.results(),
            run = r.runs && r.runs[0];
        if (run && run.entryIds) return run.entryIds.length;
        return Object.keys(r.findings || {}).length
    }
    getModuleTotal() {
        return this.getAllModules().length
    }
    getElementCount() {
        return R.length
    }
    getElementCounts() {
        return this.getCockpitCoverage().elements
    }
    /* 扫描区要素计数：按最近一次扫描的 entryIds 实际覆盖统计（与 "Last scan"
       的 entries 同源同口径）。避免雷达区头部显示 92 条扫描、下面要素条却用
       全目录 389 条口径而"对不上"。findings 带 el 字段，按 el 汇总即可。 */
    getScanElementCounts() {
        const r = RadarScanStore.results(),
            run = r.runs && r.runs[0],
            ids = (run && run.entryIds) || [];
        const o = {
            os: "var(--c-el-os)", md: "var(--c-el-md)", td: "var(--c-el-td)",
            bp: "var(--c-el-bp)", ip: "var(--c-el-ip)", ra: "var(--c-el-ra)"
        };
        const cnt = {};
        R.forEach(el => cnt[el] = 0);
        for (const id of ids) {
            const f = r.findings[id];
            if (f && f.el && cnt[f.el] != null) cnt[f.el]++
        }
        return R.map(el => ({
            key: el,
            name: ue(el),
            color: o[el],
            entries: cnt[el]
        }))
    }
    getStatusBreakdown() {
        const r = RadarScanStore.results(),
            run = r.runs && r.runs[0],
            ids = (run && run.entryIds) || Object.keys(r.findings || {}),
            st = {
                ok: 0,
                missing: 0,
                outdated: 0,
                conflicted: 0,
                new: 0,
                unmatched: 0
            };
        for (const id of ids) {
            const f = r.findings[id];
            if (f && st[f.status] != null) st[f.status]++
        }
        return st
    }
    getPendingDecisions() {
        const r = RadarScanStore.results(),
            run = r.runs && r.runs[0],
            ids = (run && run.entryIds) || Object.keys(r.findings || {}),
            out = [];
        for (const id of ids) {
            const f = r.findings[id];
            if (f && f.decision !== "accept" && f.decision !== "ignore") out.push({
                id,
                finding: f
            })
        }
        return out
    }
    getLastScan() {
        const r = RadarScanStore.results(),
            run = r.runs && r.runs[0];
        if (!run) return {
            status: "No scan",
            time: "",
            mode: "",
            source: ""
        };
        return {
            status: "Complete",
            time: this._fmtScanTime(run.ts),
            mode: run.demo ? "Demo" : (run.mode || "LLM"),
            source: run.source || "SAP"
        }
    }
    _fmtScanTime(e) {
        if (!e) return "";
        const d = new Date(e),
            pad = n => String(n).padStart(2, "0");
        if (isNaN(d.getTime())) return String(e);
        return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`
    }
    getScanHistory(e = 3) {
        const r = RadarScanStore.results();
        return (r.runs || []).slice(0, e)
    }
    getTrend() {
        const r = RadarScanStore.results(),
            runs = (r.runs || []).slice().reverse();
        if (!runs.length) {
            // fallback: seed a flat line when no history
            return [0, 0, 0, 0, 0]
        }
        return runs.map(run => {
            const ids = run.entryIds || [],
                st = run.counts || {};
            // prefer ok count; if absent compute from findings
            if (st.ok != null) return st.ok;
            let ok = 0;
            for (const id of ids) {
                const f = r.findings[id];
                if (f && f.status === "ok") ok++
            }
            return ok
        })
    }
    getModule(e) {
        const md = this.moduleData[e];
        if (!md) return null;
        const cov = {};
        for (const el of R) cov[el] = (md.sections[el] && md.sections[el].count) || 0;
        return {
            id: e,
            abbr: this._getModuleName(e),
            name: md.fullName || md.name,
            color: (RADAR_MODULE_COLORS && RADAR_MODULE_COLORS[e]) || md.color,
            // Module Map 与标准 Codex 统一口径：IP 集成点两端各计一次（双算）
            entryCount: this.getModuleCount(e),
            coverage: cov
        }
    }
    getEntriesByGroup() {
        return this.getCockpitGroupEntrySums()
    }
    getModulesTouched() {
        const h = this.getCockpitHealth(),
            e = this.getAllModules();
        return {
            pct: h.healthPct,
            covered: h.modCovered,
            total: e.length,
            color: h.ringColor
        }
    }
    getConfigSplit() {
        const h = this.getCockpitHealth(),
            sum = h.configs + h.enhancements,
            total = sum || 1;
        return {
            config: h.configs,
            enhancement: h.enhancements,
            /* 两者都为 0（如只导入了无 cfg/enh 的条目）时各占一半，避免两段 flex:0 挤成一条 */
            configPct: sum ? Math.round(h.configs / total * 100) : 50,
            enhPct: sum ? Math.round(h.enhancements / total * 100) : 50
        }
    }
    /* Meta 入库数据合规检查（只查已入库的 this.rawData，导入时挡掉的不记、不查）。
       三条结构性规则，供 Cockpit Attention 向 GitHub 使用者暴露数据质量：
       1) cfg 对象缺 path；2) 非 OS 条目缺 tcode（含 IP，BP 按子树口径）；
       3) BP 写了 level 却没写 parentID（或反之）——两者必须成对。
       返回 { cfgPath, tc, bpPair } 计数，另附命中 id 便于后续下钻。 */
    getMetaCompliance() {
        const A = this.rawData || [];
        const has = v => Array.isArray(v) ? v.length > 0 : (v !== undefined && v !== null && String(v).trim() !== "");
        const tcOf = x => {
            let n = has(x.tcode) ? x.tcode.length : 0;
            for (const c of (x.cfg || [])) if (c && c.tcode) n++;
            return n;
        };
        const byId = {};
        for (const x of A) byId[x.id] = x;
        const children = {};
        for (const x of A) if (x.parentID) (children[x.parentID] = children[x.parentID] || []).push(x.id);
        const subtreeHasTc = (id, seen) => {
            seen = seen || new Set();
            if (seen.has(id)) return false;
            seen.add(id);
            const x = byId[id];
            if (!x) return false;
            if (tcOf(x) > 0) return true;
            return (children[id] || []).some(c => subtreeHasTc(c, seen));
        };
        const cfgPath = [], tc = [], bpPair = [];
        for (const x of A) {
            for (const c of (x.cfg || [])) if (!c || !c.path || !String(c.path).trim()) { cfgPath.push(x.id); break; }
            if (x.element !== "os" && !subtreeHasTc(x.id)) tc.push(x.id);
            if (x.element === "bp" && has(x.level) !== has(x.parentID)) bpPair.push(x.id);
        }
        return { cfgPath, tc, bpPair };
    }
    /* Tag 入库数据合规检查（只查已入库的 TagStore.getTags()，导入后数据）。
       三条结构性规则，供 Cockpit Attention 暴露场景质量：
       1) type↔layout 对应；2) seq 连续唯一 + dependsOn 指向有效 seq；
       3) matrix dimensions[].cells 长度 = objects 长度。
       返回命中 id 数组，便于后续下钻。 */
    getTagCompliance() {
        const list = (window.TagStore && TagStore.getTags()) || [];
        const M = { process: "swimlane", create: "swimlane", impact: "hub", diagnostic: "list", comparison: "matrix" };
        const typeLayout = [], seqDep = [], matrixCells = [];
        const seqOf = x => (x && x.seq != null ? x.seq : (x && x.order));
        for (const s of list) {
            const id = s.id || s.name || "";
            if (M[s.type] && s.layout && M[s.type] !== s.layout) typeLayout.push(id);
            const items = [].concat(
                Array.isArray(s.steps) ? s.steps : [],
                Array.isArray(s.tcodes) ? s.tcodes : [],
                (s.hub && Array.isArray(s.hub.nodes)) ? s.hub.nodes : []
            );
            let bad = false;
            if (items.length) {
                const seqs = items.map(seqOf);
                const sorted = seqs.slice().sort((a, b) => a - b);
                if (!sorted.every((v, i) => v === i + 1) || new Set(seqs).size !== seqs.length) bad = true;
                const set = new Set(seqs);
                for (const it of items) {
                    for (const d of ((it && it.dependsOn) || [])) {
                        const step = (d && typeof d === "object") ? d.step : d;
                        if (!set.has(Number(step))) { bad = true; break; }
                    }
                }
            }
            if (bad) seqDep.push(id);
            if (s.layout === "matrix" && s.matrix && Array.isArray(s.matrix.objects)) {
                const no = s.matrix.objects.length;
                for (const dim of (s.matrix.dimensions || [])) {
                    if ((dim.cells || []).length !== no) { matrixCells.push(id); break; }
                }
            }
        }
        return { typeLayout, seqDep, matrixCells };
    }
    getAttentionItems() {
        const items = [];
        const pending = this.getPendingDecisions();
        if (pending.length) {
            items.push({
                title: `${pending.length} need decision`,
                desc: "Missing / Conflict from last scan",
                sourceType: "radar",
                sourceLabel: "Radar"
            })
        }
        const zero = this.getZeroEntryModuleCount();
        if (zero) {
            items.push({
                title: `${zero} modules not embedded`,
                desc: "No embedded entries",
                sourceType: "loader",
                sourceLabel: "Import"
            })
        }
        const comp = this.getMetaCompliance();
        if (comp.cfgPath.length) {
            items.push({
                title: `${comp.cfgPath.length} missing cfg path`,
                desc: "Config object without SPRO path",
                sourceType: "meta",
                sourceLabel: "Meta"
            })
        }
        if (comp.tc.length) {
            items.push({
                title: `${comp.tc.length} missing tcode`,
                desc: "Non-OS entries without tcode (incl. IP)",
                sourceType: "meta",
                sourceLabel: "Meta"
            })
        }
        if (comp.bpPair.length) {
            items.push({
                title: `${comp.bpPair.length} unpaired BP level`,
                desc: "BP level / parentID must be paired",
                sourceType: "meta",
                sourceLabel: "Meta"
            })
        }
        const tg = this.getTagCompliance();
        if (tg.typeLayout.length) {
            items.push({
                title: `${tg.typeLayout.length} type/layout mismatch`,
                desc: "Tag type must match layout",
                sourceType: "tag",
                sourceLabel: "Tags"
            })
        }
        if (tg.seqDep.length) {
            items.push({
                title: `${tg.seqDep.length} broken seq/dependsOn`,
                desc: "Tag seq not contiguous or dependsOn dangling",
                sourceType: "tag",
                sourceLabel: "Tags"
            })
        }
        if (tg.matrixCells.length) {
            items.push({
                title: `${tg.matrixCells.length} matrix cell mismatch`,
                desc: "Matrix cells length must equal objects",
                sourceType: "tag",
                sourceLabel: "Tags"
            })
        }
        /* Attention 不扩高、不挤占 Tag Tags：固定最多显示 MAX 行，
           超出用一条 "+N more" 省略号收尾，行数恒定、区块高度不变。 */
        const MAX = 3;
        if (items.length > MAX) {
            return items.slice(0, MAX - 1).concat([{
                more: true,
                title: `+${items.length - (MAX - 1)} more`,
                desc: "See data details",
                sourceType: "more",
                sourceLabel: ""
            }]);
        }
        return items
    }
    /* Cockpit Tag Tags 数据源 → TagStore（替代旧硬编码 L.en/N.en）。
       导入文件后 TagStore 内容变化，Cockpit 重渲即自动刷新。 */
    getTags() {
        const list = (window.TagStore && TagStore.getTags()) || [];
        return list.map(s => {
            const type = s.type || "process";
            return {
                id: s.id,
                name: s.name,
                type,
                typeColor: SCENARIO_TYPE_COLORS[type] || SCENARIO_TYPE_COLORS.process,
                modules: s.modules || [],
                modulesStr: (s.modules || []).join(" · ") || "—"
            }
        })
    }
    _getModuleName(e) {
        return {
            fi: "FI",
            co: "CO",
            mm: "MM",
            sd: "SD",
            pp: "PP",
            fm: "FM",
            fscm: "FSCM",
            tr: "TR",
            gr: "GR",
            re: "RE",
            im: "IM",
            ps: "PS",
            pm: "PM",
            qm: "QM",
            plm: "PLM",
            ibp: "IBP",
            ewm: "EWM",
            arb: "ARB",
            gts: "GTS",
            tm: "TM",
            cx: "CX",
            ret: "RET",
            afs: "AFS"
        } [e] || e.toUpperCase()
    }
    _getModuleFullName(e) {
        return le(e)
    }
    _getModuleSubtitle(e) {
        return z(e)
    }
}


