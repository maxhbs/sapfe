/* ===== data/radar-scan-store.js ===== */
/* =====================================================================
 * RadarScanStore — 扫描配置 / 结果的数据层（MVC 的 Model 一侧）
 * ---------------------------------------------------------------------
 * 从 radar-view.js 抽出，作为独立数据层，职责单一：localStorage 读写 +
 * 内存缓存。视图层只调用本对象，不直接碰 localStorage。
 *
 * 缓存策略：cfg() / results() 解析后缓存；任何写入（saveCfg/saveResults）
 * 同步刷新缓存，避免每次 render 都 JSON.parse 大块 localStorage。
 * ===================================================================== */
const RadarScanStore = {
    KEY_CFG: "sapfe.scanconfig.v1",
    KEY_RES: "sapfe.scanresults.v2",
    KEY_PREFS: "sapfe.scanprefs.v1",
    /* in-memory cache (invalidated on write) */
    _cfgCache: null,
    _resCache: null,

    _defaultCfg() {
        return {
            mode: "source",
            priority: ["library", "s4", "signavio"],
            aux: ["pa", "training"],
            sources: {
                library:  { label: "SAP Library",   kind: "web",    available: false, ref: "" },
                s4:       { label: "S/4 HANA",       kind: "export", available: false, ref: "" },
                signavio: { label: "SAP Signavio",   kind: "web",    available: false, ref: "" },
                pa:       { label: "PA Curriculum", kind: "web", available: false, ref: "" },
                training: { label: "training.sap.com", kind: "web",  available: false, ref: "" },
            },
            // bindings mirror RADAR_PRIMARY_SOURCES (kept for resolve() fallback)
            bindings: { os: "s4", md: "s4", td: "bp", bp: "signavio",
                        ip: "library", ra: "library", cfg: "s4", enh: "s4" },
            // LLM mode: the model's training knowledge is the source.
            // ONE model runs ALL scoped entries — there is no per-bucket LM binding.
            // llmActive = the single model id used for the next LLM scan.
            llmSources: {},
            llmActive: "",
            // (legacy) per-bucket binding kept for backward-compat import only.
            llmBindings: { os: "", md: "", td: "", bp: "", ip: "", ra: "", cfg: "", enh: "" },
            // LLM API config for real LLM scan (SiliconFlow / DeepSeek)
            llmApiProvider: "siliconflow",
            llmApiKey: (typeof DEFAULT_LLMAPI_KEY !== "undefined") ? DEFAULT_LLMAPI_KEY : "",
            llmApiVendor: "deepseek",
            llmApiModel: "deepseek-ai/DeepSeek-V3",
            // Provider-specific API keys — auto-selected based on llmApiProvider.
            // Set DEFAULT_LLMAPI_KEY at the top of this file to pre-fill your key.
            // Falls back to "" (empty) if not defined.
            llmApiKeys: {
                siliconflow: (typeof DEFAULT_LLMAPI_KEY !== "undefined") ? DEFAULT_LLMAPI_KEY : "",
                deepseek: (typeof DEFAULT_LLMAPI_KEY !== "undefined") ? DEFAULT_LLMAPI_KEY : "",
            },
        };
    },
    _defaultRes() { return { runs: [], findings: {} }; },

    /* Storage health probe — returns true if localStorage writes survive a
       round-trip. Browsers in private mode / some in-app WebViews drop writes. */
    storageWorks() {
        if (this._storageWorks != null) return this._storageWorks;
        try {
            const k = "__sapfe_storage_test__";
            const v = Date.now().toString();
            localStorage.setItem(k, v);
            const ok = localStorage.getItem(k) === v;
            localStorage.removeItem(k);
            this._storageWorks = ok;
            return ok;
        } catch (e) { this._storageWorks = false; return false; }
    },

    /* Full backup / restore — used when localStorage is not persistent (some
       in-app browsers / private mode drop it after closing). Export includes
       config, results and scan preferences in a single JSON file. */
    exportBackup() {
        const payload = {
            version: "sapfe-backup-v1",
            savedAt: new Date().toISOString(),
            cfg: this.cfg(),
            results: this.results(),
            prefs: this.loadScanPrefs(),
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `sapfe-backup-${new Date().toISOString().slice(0, 19).replace(/[:T]/g, "-")}.json`;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        return payload;
    },
    importBackup(obj) {
        if (!obj || obj.version !== "sapfe-backup-v1") return false;
        try {
            if (obj.cfg) {
                const c = Object.assign(this._defaultCfg(), obj.cfg);
                this.saveCfg(c);
            }
            if (obj.results) {
                const r = { runs: Array.isArray(obj.results.runs) ? obj.results.runs : [], findings: obj.results.findings || {} };
                this.saveResults(r);
            }
            if (obj.prefs) {
                const p = Object.assign(this._defaultPrefs(), obj.prefs);
                this.saveScanPrefs(p);
            }
            return true;
        } catch (e) { return false; }
    },

    cfg() {
        if (this._cfgCache) return this._cfgCache;
        try {
            const d = this._defaultCfg();
            let s = JSON.parse(localStorage.getItem(this.KEY_CFG) || "null");
            if (!s) {
                // 兜底：从 window.name 恢复（跨 origin 导航持久化）
                try {
                    const wn = JSON.parse(window.name || "{}");
                    if (wn._sapfe_cfg) {
                        s = wn._sapfe_cfg;
                        try { localStorage.setItem(this.KEY_CFG, JSON.stringify(s)); } catch(e3) {}
                    }
                } catch(wnErr) {}
            }
            if (!s) { this._cfgCache = d; return d; }
            s.sources = Object.assign(d.sources, s.sources || {});
            s.bindings = Object.assign(d.bindings, s.bindings || {});
            s.llmSources = Object.assign(d.llmSources, s.llmSources || {});
            s.llmBindings = Object.assign(d.llmBindings, s.llmBindings || {});
            s.llmActive = s.llmActive || d.llmActive;
            s.llmApiProvider = s.llmApiProvider || d.llmApiProvider;
            s.llmApiKey = s.llmApiKey || d.llmApiKey;
            s.llmApiVendor = s.llmApiVendor || d.llmApiVendor;
            s.llmApiModel = s.llmApiModel || d.llmApiModel;
            // 旧配置无 vendor 时，按现有 model id 反推厂商；若 model 也不认识则落回 DeepSeek。
            if (!s.llmApiVendor || s.llmApiVendor === d.llmApiVendor) {
                const v = _llmVendorByModel(s.llmApiModel);
                s.llmApiVendor = v.id;
                if (!LLM_VENDOR_MODELS.some(x => x.model === s.llmApiModel)) s.llmApiModel = v.model;
            }
            s.llmApiKeys = Object.assign({}, d.llmApiKeys, s.llmApiKeys || {});
            s.priority = s.priority || d.priority;
            s.aux = s.aux || d.aux;
            s.mode = s.mode || d.mode;
            this._cfgCache = s;
            return s;
        } catch (e) { const d = this._defaultCfg(); this._cfgCache = d; return d; }
    },
    setMode(m) { const c = this.cfg(); c.mode = m; this.saveCfg(c); },
    /* Scan scope preferences — persisted so the last scope/options survive a
       page reload. Modules × elements + verify option groups + simulate flag. */
    _defaultPrefs() {
        return {
            // Demo 范围：模块锁定 co+pp，6 要素全选，9 个预定义字段全开
            mods: ["co", "pp"],
            els: R.slice(),
            opts: { cfg: true, enh: true, tcode: true, table: true, submodule: true, refModule: true, desc: true, grouping: true, level: true },
            fieldMode: "all",
            scopeFirst: false,
            mode: "llm",
            llmFindingsMode: false,
            llmModel: "DeepSeek-V3",
            llmApiVendor: "deepseek",
            llmTraining: "",
            // Shared with the view via constants.js — a local literal here is how
            // the view's 50 and the store's 25 drifted apart in the first place.
            batchSize: RADAR_DEFAULT_BATCH,
            maxTokensK: 8,   // output token budget in K (×1000) per LLM call
            scanCap: 0,      // 0 = 不限；否则本次扫描最多处理的 entry 数
            sapSources: {},
            llmApiKey: "",
            sapSourceKey: "s4",
        };
    },
    loadScanPrefs() {
        try {
            const d = this._defaultPrefs();
            const s = JSON.parse(localStorage.getItem(this.KEY_PREFS) || "null");
            if (!s) {
                // 兜底：从 window.name 恢复（跨 origin 导航持久化）
                try {
                    const wn = JSON.parse(window.name || "{}");
                    if (wn._sapfe_prefs) {
                        s = wn._sapfe_prefs;
                        try { localStorage.setItem(this.KEY_PREFS, JSON.stringify(s)); } catch(e3) {}
                    }
                } catch(wnErr) {}
            }
            // Fallback to config-backed scope if prefs are missing/empty (dual storage)
            let cfgScope = null;
            if (!s || !Array.isArray(s.mods) || !s.mods.length || !Array.isArray(s.els) || !s.els.length) {
                try {
                    const c = JSON.parse(localStorage.getItem(this.KEY_CFG) || "null") || {};
                    if (Array.isArray(c.scanMods) && c.scanMods.length && Array.isArray(c.scanEls) && c.scanEls.length) {
                        cfgScope = { mods: c.scanMods, els: c.scanEls };
                    }
                } catch (e) {}
            }
            if (!s) return cfgScope ? Object.assign(d, cfgScope) : d;
            return {
                mods: (Array.isArray(s.mods) && s.mods.length) ? s.mods : (cfgScope ? cfgScope.mods : d.mods),
                els: (Array.isArray(s.els) && s.els.length) ? s.els : (cfgScope ? cfgScope.els : d.els),
                opts: Object.assign(d.opts, s.opts || {}),
                fieldMode: s.fieldMode || d.fieldMode,
                scopeFirst: !!s.scopeFirst,
                mode: s.mode || "llm",
                llmFindingsMode: !!s.llmFindingsMode,
                llmModel: s.llmModel || "DeepSeek-V3",
                llmApiVendor: s.llmApiVendor || _llmVendorByModel(s.llmModel).id,
                llmTraining: s.llmTraining || "",
                batchSize: (s.batchSize && s.batchSize !== RADAR_LEGACY_BATCH) ? s.batchSize : d.batchSize,
                maxTokensK: (s.maxTokensK && s.maxTokensK >= 1) ? s.maxTokensK : 8,
                scanCap: (s.scanCap && s.scanCap >= 0) ? Math.min(2000, s.scanCap) : 0,
                sapSources: s.sapSources || {},
                llmApiKey: s.llmApiKey || "",
                sapSourceKey: s.sapSourceKey || "s4",
            };
        } catch (e) { return this._defaultPrefs(); }
    },
    saveScanPrefs(p) {
        try { localStorage.setItem(this.KEY_PREFS, JSON.stringify(p)); } catch (e) {}
        // 兜底持久化：window.name 跨导航存活（合并写入，避免覆盖 res/cfg）
        try {
            const b = JSON.parse(window.name || "{}");
            b._sapfe_prefs = p; b._ts = Date.now();
            window.name = JSON.stringify(b);
        } catch(e2) {}
    },
    saveScope(mods, els) {
        const c = this.cfg();
        c.scanMods = mods;
        c.scanEls = els;
        this.saveCfg(c);
    },
    addLLM(model, training) {
        const c = this.cfg();
        c.llmSources = c.llmSources || {};
        const n = Object.keys(c.llmSources).length + 1;
        const id = "llm" + n;
        c.llmSources[id] = { model: model || "", training: training || "" };
        this.saveCfg(c);
        return id;
    },
    setLLM(id, field, val) {
        const c = this.cfg();
        if (c.llmSources && c.llmSources[id]) { c.llmSources[id][field] = val; this.saveCfg(c); }
    },
    /* The single model that runs the next LLM scan. Replaces the old
       per-bucket binding — one model, all scoped entries. */
    setLLMActive(id) {
        const c = this.cfg();
        c.llmActive = (c.llmSources && c.llmSources[id]) ? id : "";
        this.saveCfg(c);
    },
    removeLLM(id) {
        const c = this.cfg();
        if (!c.llmSources) return;
        delete c.llmSources[id];
        if (c.llmBindings) Object.keys(c.llmBindings).forEach(k => { if (c.llmBindings[k] === id) c.llmBindings[k] = ""; });
        this.saveCfg(c);
    },
    setLLMBinding(bucket, id) {
        const c = this.cfg();
        c.llmBindings = c.llmBindings || {};
        c.llmBindings[bucket] = id;
        this.saveCfg(c);
    },
    saveCfg(c) {
        this._cfgCache = c;
        try { localStorage.setItem(this.KEY_CFG, JSON.stringify(c)); } catch (e) {}
        // 兜底持久化：window.name 跨导航存活（合并写入，避免覆盖 res/prefs）
        try {
            const b = JSON.parse(window.name || "{}");
            b._sapfe_cfg = c; b._ts = Date.now();
            window.name = JSON.stringify(b);
        } catch(e2) {}
    },
    setAvailable(key, avail, ref) {
        const c = this.cfg();
        if (c.sources[key]) { c.sources[key].available = !!avail; if (ref != null) c.sources[key].ref = ref; }
        this.saveCfg(c);
    },
    setBinding(bucket, src) {
        const c = this.cfg(); c.bindings[bucket] = src; this.saveCfg(c);
    },
    resolve(bucket) {
        const c = this.cfg();
        const primary = c.bindings[bucket] || "library";
        if (c.sources[primary] && c.sources[primary].available) return primary;
        for (const k of c.priority) if (c.sources[k] && c.sources[k].available) return k;
        for (const k of c.aux) if (c.sources[k] && c.sources[k].available) return k;
        return primary;
    },
    /* Findings were keyed on the bare entry id, then on `id::module`. Both are
       lossy: an entry is identified by id + module + element. Seven BP/TD pairs
       share an id inside one module (purchase-order, contract, …), so id::module
       let the TD row overwrite the BP row and the BP row could never hold its
       own finding. The key is now `id::module::element`; the data is untouched.
       Results saved by an older build are upgraded on read:
         bare id            -> the single entry it can only mean (ambiguous = dropped)
         id::module         -> the entry the old _emap resolved to: the LAST match in
                               source order, because Map.set overwrote earlier duplicates
         id::module::element -> already current, left untouched
       Synthetic keys (new:/invalid:/dup:…) and keys that match no baseline entry
       (mock RET rows) are left exactly as they are. */
    _migrateFindingKeys(r) {
        if (!r || !r.findings || r._keys === "id::module::element") return r;
        const BASE = (typeof window !== "undefined" && window.SAPFE_META) || [];
        if (!BASE.length) return r;                 // data not loaded yet — retry next read
        const byId = new Map();
        BASE.forEach(e => {
            if (!byId.has(e.id)) byId.set(e.id, []);
            byId.get(e.id).push(e);
        });
        const byIdMod = (id, mod) => (byId.get(id) || []).filter(e => (e.module || "") === (mod || ""));
        /* Upgrade one stored key. Returns "" when the key must be left as-is. */
        const upgrade = (k) => {
            if (!k) return "";
            if (k.includes("::")) {
                const parts = k.split("::");
                if (parts.length !== 2) return "";  // 3-part (current) or synthetic dup:… key
                const hits = byIdMod(parts[0], parts[1]);
                return hits.length ? RKEY(hits[hits.length - 1]) : "";
            }
            if (k.indexOf(":") >= 0) return "";     // new:/invalid: synthetic key
            const hits = byId.get(k) || [];
            return hits.length === 1 ? RKEY(hits[0]) : "";
        };
        const out = {}; let moved = 0, dropped = 0;
        for (const [k, v] of Object.entries(r.findings)) {
            if (!k.includes("::") && k.indexOf(":") < 0) {
                const hits = byId.get(k) || [];
                if (hits.length > 1) { dropped++; continue; }   // ambiguous bare id — dropped as before
            }
            const nk = upgrade(k);
            if (nk && nk !== k) { out[nk] = v; moved++; }
            else out[k] = v;
        }
        if (moved || dropped) {
            console.info(`[RADAR] upgraded stored findings to id::module::element keys — ${moved} re-pointed, ${dropped} dropped as ambiguous.`);
        }
        r.findings = out;
        r._keys = "id::module::element";
        (r.runs || []).forEach(run => {
            if (Array.isArray(run.entryIds)) {
                run.entryIds = run.entryIds.map(id => upgrade(id) || id);
            }
        });
        // 仅当 key 确有升级（moved/dropped）时，单向写回最新结果。
        // 不触发兜底污染：迁移是正向升级，不会用旧值覆盖真值。
        if (moved || dropped) {
            r._ts = Date.now();
            this._resCache = r;
            try { localStorage.setItem(this.KEY_RES, JSON.stringify(r)); } catch (e) { /* read-only storage */ }
            try {
                const b = JSON.parse(window.name || "{}");
                b._sapfe_radar_res = r; b._ts = r._ts;
                window.name = JSON.stringify(b);
            } catch(e2) {}
        }
        return r;
    },

    /* 取 window.name 兜底中的 scan results（只读，绝不反向写回 localStorage）。
       返回 { r, ts } 或 null。ts 用于与时间戳权威判定比较。 */
    _wnResults() {
        try {
            const wn = JSON.parse(window.name || "{}");
            const r = wn._sapfe_radar_res;
            if (r && r.findings) return { r, ts: wn._ts || 0 };
        } catch (e) {}
        return null;
    },
    results() {
        if (this._resCache) return this._resCache;
        try {
            const lsRaw = localStorage.getItem(this.KEY_RES);
            const ls = lsRaw ? JSON.parse(lsRaw) : null;
            const lsTs = (ls && ls._ts) || 0;
            const wn = this._wnResults();
            const wnTs = wn ? wn.ts : 0;
            // 时间戳权威判定：localStorage 与 window.name 取 _ts 更新的那份。
            // localStorage 为空时，仅当 window.name 有数据才用其兜底（只读，不回写）。
            let r = null;
            if (ls && ls.findings) {
                r = (wnTs > lsTs) ? wn.r : ls;
            } else if (wn) {
                r = wn.r;
            }
            if (!r) r = this._defaultRes();
            r = this._migrateFindingKeys(r);
            // 加载时清理历史空壳（已有 localStorage 中可能残留的纯壳记录）
            r.findings = this._sanitizeFindings(r.findings || {});
            this._resCache = r;
            return this._resCache;
        } catch (e) { const d = this._defaultRes(); this._resCache = d; return d; }
    },
    saveResults(r) {
        r = r || this._defaultRes();
        r._ts = Date.now();                 // 时间戳权威标记（读取时用于判定最新）
        this._resCache = r;
        try { localStorage.setItem(this.KEY_RES, JSON.stringify(r)); } catch (e) {}
        // 兜底持久化：window.name 跨导航存活（合并写入，避免覆盖 cfg/prefs）。
        // 注意：这是单向写，results() 只读 window.name，不会反向写回 localStorage，
        // 避免旧/种子数据在兜底分支覆盖真实扫描结果（PM4 P0 修复 2026-08-29）。
        try {
            const b = JSON.parse(window.name || "{}");
            b._sapfe_radar_res = r; b._ts = r._ts;
            window.name = JSON.stringify(b);
        } catch(e2) {}
    },
    finding(id) { return this.results().findings[id] || null; },
    /* Cockpit Accept/Ignore: write a decision onto a finding and persist.
       A finding is "pending" until its decision is set (accept/ignore); once
       set it drops out of the cockpit's pending Top-findings list. */
    setFindingDecision(id, decision) {
        const r = this.results();
        if (!r.findings[id]) {
            // Minimal shell so an out-of-band decision still survives a reload.
            r.findings[id] = {
                status: "unscanned",
                decision: "",
                ts: new Date().toISOString()
            };
        }
        r.findings[id].decision = decision;
        r.findings[id].ts = r.findings[id].ts || new Date().toISOString();
        this.saveResults(r);
        return r.findings[id];
    },
    recordRun(run, findingsMap) {
        const r = this.results();
        r.runs.unshift(run);
        // Each new scan replaces the active findings layer so the Radar view
        // reflects only the latest run. Run history is still kept in r.runs.
        r.findings = this._sanitizeFindings(findingsMap || {});
        if (r.runs.length > 50) r.runs.length = 50;
        this.saveResults(r);
    },
    /* 清理"空记录"：既没有 status、也没有 fields、也没有 el/m 的纯壳记录
       （常见于 Cockpit 越界 Accept/Ignore 写入的占位壳）。这些记录既不参与
       状态汇总也不参与要素汇总，却会污染计数，故在加载与落盘时剔除。
       注意：种子数据（RADAR_SCAN_MOCK）可以是扁平 schema（status+el 平铺、无
       fields），不属于"空记录"，绝不删除。 */
    _sanitizeFindings(map) {
        if (!map || typeof map !== "object") return map || {};
        const out = {};
        let removed = 0;
        for (const [k, f] of Object.entries(map)) {
            if (!f || typeof f !== "object") { removed++; continue; }
            const hasStatus = !!f.status;
            const hasFields = f.fields && typeof f.fields === "object" && Object.keys(f.fields).length;
            const hasEl = !!f.el || !!f.m;
            // 纯壳：三项皆无 → 丢弃
            if (!hasStatus && !hasFields && !hasEl) { removed++; continue; }
            out[k] = f;
        }
        if (removed) console.warn(`[RadarScanStore] removed ${removed} empty finding record(s)`);
        return out;
    },
};

