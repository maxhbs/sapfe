/* ===== data/meta-store.js ===== */
/* =====================================================================
 * MetaStore — Meta 表（原 Data）数据层，支持运行时增改 + 变更溯源。
 * ---------------------------------------------------------------------
 * 与 TagStore 同构：视图层只调本对象，不直接碰 localStorage。
 *
 * 职责：
 *   - 内存缓存 entries 数组（启动即从 localStorage 恢复，否则用内置 SAPFE_META 种子）。
 *   - 校验（validate）：导入前干跑，报告条数/碰撞/缺字段，不写库。
 *   - 导入（importMeta）：JSON → 按主键 upsert → 写 Meta Change Log → 持久化。
 *   - 替换（replaceMeta）：整表换掉 = 「换一份新基线」，旧条目不残留。
 *   - 复位（resetToBundle）：丢弃用户数据，回到 bundled 内置种子。
 *   - 取数（getMeta / getEntry）：供 Model 层与视图层调用。
 *   - 勾稽（setTags）：维护 Meta.tags 与 Tag 表的引用关系。
 *   - 变更溯源：每次写入都记一条 Meta Change Log（action / source / ts / id）。
 *
 * 【主键 = id + module + element，不是 id，也不是 id + module】（2026-08-11 加 module，2026-12-20 加 element）
 *   "material" 在 MM/PP/SD 各存在一条是业务事实，"goods-issue" 有四条；
 *   另有 7 组 BP/TD 同 id 同 module（purchase-order / contract / …），
 *   只按 id + module 会撞车、静默覆盖 7 条。主键定义收敛到 BKEY() 一处，
 *   与 radar-view.js 的 RKEY() 同构。
 *
 * 注意：SAPFE_META 是 bundled 的只读种子（首次启动的兜底）。
 * 用户导入后持久化到 localStorage（sapfe-meta.v1）并回填 window.SAPFE_META，
 * 成为运行时的 single source of truth；resetToBundle() 可退回内置种子。
 * ===================================================================== */

/* 主键：id + module + element。与 radar-view.js 的 RKEY() 必须保持一致 —— 两边都改
   这一行即可换键，不要在别处内联拼接。

   大小写归一化不是洁癖：内置 389 条的 module 全是小写（"mm" / "mm-pm" …
   共 57 种）。外部导入的 JSON 若写成 "MM"，不归一化就会被当成另一条记录，
   合并导入时整库悄悄翻倍，Atlas 上还会同时冒出 "mm" 和 "MM" 两个模块。
   这里只影响「比较」，条目里存的原值不动。 */
function BKEY(e) {
    const id = String((e && e.id) || "").trim().toLowerCase();
    const mod = String((e && e.module) || "").trim().toLowerCase();
    const el = String((e && e.element) || "").trim().toLowerCase();
    return id + "::" + mod + "::" + el;
}

/* bundled 种子的快照，在本文件加载时抓取 —— 此刻 window.SAPFE_META 还是
   打包进 HTML 的原始数据（构建顺序：sapfe-meta.js → meta-store.js → … →
   main.js）。

   为什么必须快照：导入成功后 main.js 的 applyBaseToRuntime() 会把
   window.SAPFE_META 指向用户数据。若 resetToBundle() 仍去读那个全局，
   「恢复内置数据」恢复出来的就是用户刚导入的那一份 —— 内置基线再也回不来。 */
const BUNDLED_SEED = (function () {
    try {
        const B = (typeof window !== "undefined" && window.SAPFE_META) || [];
        return Array.isArray(B) ? JSON.parse(JSON.stringify(B)) : [];
    } catch (e) { return []; }
})();

const MetaStore = {
    KEY: "sapfe-meta.v1",
    KEY_LOG: "sapfe-meta-changelog.v1",
    KEY_DATAVER: "sapfe-meta-dataver.v1",

    /* 内置种子 = 打包时的 SAPFE_META 快照（首次加载、localStorage 为空时注入）。
       读快照，不读 window.SAPFE_META —— 后者运行时会被导入替换掉。 */
    /* 内置种子原始数组：优先加载时快照；快照为空时退回只读内置 const SAPFE_META。
       原因：build 顺序里 sapfe-meta.js 只声明 const，window.SAPFE_META 要等 main.js
       才挂出，本文件加载时 BUNDLED_SEED 会抓成空数组 → 首次 load() 把库初始化成 0 条，
       Merge 导入时内置 263 条被当成不存在（只剩导入的那一份）。 */
    _bundleSeed() {
        if (BUNDLED_SEED.length) return BUNDLED_SEED;
        try {
            if (typeof SAPFE_META !== "undefined" && Array.isArray(SAPFE_META)) return SAPFE_META;
        } catch (e) {}
        return [];
    },

    _seedFromBundle() {
        return this._bundleSeed().map(e => this._normalize(e));
    },

    /* 内置基线条数，供 UI 显示「恢复内置」会回到多少条。 */
    bundledCount() { return this._bundleSeed().length; },

    _META_FIELDS: ["id", "module", "element", "name", "desc", "longDesc",
        "subModule", "refModule", "level", "parentID", "grouping",
        "tcode", "table", "cfg", "enh", "tag", "notes", "uuid"],

    /* in-memory cache */
    _entries: null,
    _log: null,

    _clone(o) {
        try { return JSON.parse(JSON.stringify(o)) } catch (e) { return o }
    },

    /* 读取 localStorage；无则注入 bundled SAPFE_META 种子（不立即持久化）。 */
    load() {
        if (this._entries && this._entries.length) return this._entries;
        // 主数据版本守护：内置 SAPFE_META 主线变化时，本地那份旧基线（可能比
        // 内置少/旧）会静默覆盖内置 443，导致「Reset 也回不到最新」。
        // 版本不一致时一律以打包内置为准，并清掉旧 sapfe-base.v1 遗留 key
        // （它会在 load 时悄悄迁移回 389）。用户自己导入的新数据带上当前版本，
        // 同版本内照常持久化、不丢。
        let dataVer = null;
        try { dataVer = localStorage.getItem(this.KEY_DATAVER); } catch (e) {}
        const curVer = (typeof window !== "undefined" && window.SAPFE_DATA_VERSION) || "";
        /* 数据版本标记「缺失」不等于「版本不一致」：首次使用本来就没有标记，
           旧构建的清理（cacheBust 白名单未收录 dataver）也会把它删掉。此时
           本地已有用户导入数据必须保留（下面会补写当前版本号），否则每次发布
           新构建后第一次打开都会把导入的 Meta 清回内置 263 条。只有「本地有
           旧版本号且与当前不同」才回退内置基线。 */
        const versionMismatch = !!(curVer && dataVer && dataVer !== curVer);
        let arr = null;
        try {
            if (!versionMismatch) {
                let raw = localStorage.getItem(this.KEY);
                // 兼容旧版本 key（sapfe-base.v1 -> sapfe-meta.v1）：仅当数据版本一致时迁移，
                // 否则旧基线已过时，直接用内置种子。
                if (!raw) {
                    try {
                        const old = localStorage.getItem("sapfe-base.v1");
                        if (old) { raw = old; localStorage.setItem(this.KEY, old); }
                    } catch (e2) {}
                }
                if (raw) arr = JSON.parse(raw);
            } else {
                // 版本不一致：丢弃一切旧基线/旧 key，回到内置种子
                try {
                    localStorage.removeItem(this.KEY);
                    localStorage.removeItem("sapfe-base.v1");
                    localStorage.removeItem("sapfe-base-changelog.v1");
                } catch (e2) {}
            }
        } catch (e) { arr = null; }
        if (Array.isArray(arr) && arr.length) {
            this._entries = arr.map(s => this._normalize(s));
        } else {
            this._entries = this._seedFromBundle().map(s => this._clone(s));
            this._entries._seeded = true;
        }
        // 落地当前数据版本，供下次 load 比较
        try { if (curVer) localStorage.setItem(this.KEY_DATAVER, curVer); } catch (e) {}
        try {
            let rawLog = localStorage.getItem(this.KEY_LOG);
            if (!rawLog) {
                try {
                    const oldLog = localStorage.getItem("sapfe-base-changelog.v1");
                    if (oldLog) { rawLog = oldLog; localStorage.setItem(this.KEY_LOG, oldLog); }
                } catch (e2) {}
            }
            this._log = Array.isArray(rawLog ? JSON.parse(rawLog) : null) ? JSON.parse(rawLog) : [];
        } catch (e) { this._log = []; }
        return this._entries;
    },

    /* 当前条目数组；空数组视为「未初始化」，回落到 load()（内置种子）。 */
    _list() { return (this._entries && this._entries.length) ? this._entries : this.load(); },

    getMeta() {
        const list = this._list();
        return list.map(s => this._clone(s));
    },

    /* 取单条。id 可能跨模块重复，也可能同模块同 id 有 BP/TD 两条；
       给了 module / element 就精确取，没给则返回第一条命中。 */
    getEntry(id, module, element) {
        const list = this._list();
        const f = list.find(s => s.id === id
            && (module === undefined || s.module === module)
            && (element === undefined || s.element === element));
        return f ? this._clone(f) : null;
    },

    isSeeded() {
        return !!(this._entries && this._entries._seeded);
    },

    /* ---- 校验：导入前干跑，只报告不写库 ------------------------------
       返回 { ok, total, valid, skipped, dupInFile, newCount, updateCount,
              modules, missingFields, samples, errors }
       ok=false 表示这份 JSON 根本不该被导入（不是数组 / 全是废条目）。 */
    validate(arr) {
        const r = {
            ok: false, total: 0, valid: 0, skipped: 0, dupInFile: 0,
            newCount: 0, updateCount: 0, modules: [], missingFields: {},
            samples: [], errors: [], typeWarnings: 0
        };
        if (!Array.isArray(arr)) { r.errors.push("Top-level value is not an array"); return r; }
        r.total = arr.length;
        if (!arr.length) { r.errors.push("Array is empty"); return r; }

        const list = this._list();
        const existing = new Set(list.map(s => BKEY(s)));
        const seen = new Set();
        const mods = new Set();
        /* 这几个字段缺了会让条目在 Atlas / Radar 里变成孤儿，值得单独报数。 */
        const WATCH = ["id", "module", "name", "element", "level"];

        for (const raw of arr) {
            const e = raw && typeof raw === "object" ? raw : {};
            if (!e.id) { r.skipped++; continue; }
            const k = BKEY(e);
            if (seen.has(k)) { r.dupInFile++; continue; }
            seen.add(k);
            r.valid++;
            if (e.module) mods.add(String(e.module));
            for (const f of WATCH) {
                if (e[f] === undefined || e[f] === null || e[f] === "") {
                    r.missingFields[f] = (r.missingFields[f] || 0) + 1;
                }
            }
            /* §3.4 类型断言放宽：新格式下 cfg/enh 为对象数组、tcode/table 为字符串数组，
               此处只做软校验告警（不阻断导入），避免对合规的新结构误报。 */
            if (e.cfg !== undefined && e.cfg !== "" && !Array.isArray(e.cfg) && typeof e.cfg !== "string") { r.typeWarnings++; }
            if (e.enh !== undefined && e.enh !== "" && !Array.isArray(e.enh) && typeof e.enh !== "string") { r.typeWarnings++; }
            if (e.tcode !== undefined && e.tcode !== "" && !Array.isArray(e.tcode) && typeof e.tcode !== "string") { r.typeWarnings++; }
            if (e.table !== undefined && e.table !== "" && !Array.isArray(e.table) && typeof e.table !== "string") { r.typeWarnings++; }
            if (existing.has(k)) r.updateCount++; else r.newCount++;
            if (r.samples.length < 3) r.samples.push(k);
        }
        r.modules = [...mods].sort();
        if (r.dupInFile) r.errors.push(`${r.dupInFile} duplicate id+module+element entries in file (later ones ignored)`);
        if (r.skipped) r.errors.push(`${r.skipped} entries missing id, cannot import`);
        if (r.typeWarnings) r.errors.push(`${r.typeWarnings} entries with unexpected field types (cfg/enh/tcode/table should be array or string); allowed by soft validation`);
        r.ok = r.valid > 0;
        return r;
    },

    /* ---- 导入（合并）：按 id+module+element upsert，不动未提及的条目 ---------
       返回 {created, updated, skipped, total, keys}。 */
    importMeta(arr, opts) {
        opts = opts || {};
        const source = opts.source || (opts.llm ? "llm" : "manual");
        const list = this._list();
        /* 主键 → 下标，避免每条都 findIndex 扫全表（389 条 × 389 次很肉眼可见）。 */
        const pos = new Map();
        list.forEach((s, i) => pos.set(BKEY(s), i));
        let created = 0, updated = 0, skipped = 0;
        const keys = [];
        for (const raw of (Array.isArray(arr) ? arr : [])) {
            const s = this._normalize(raw);
            if (!s.id) { skipped++; continue; }
            const k = BKEY(s);
            keys.push(k);
            if (pos.has(k)) {
                /* 保留原 uuid：同一条目重新导入不应换身份，否则跨版本对账会断。 */
                const prev = list[pos.get(k)];
                if (prev && prev.uuid && !raw.uuid) s.uuid = prev.uuid;
                list[pos.get(k)] = s;
                updated++;
                this._logChange("update", k, source);
            } else {
                pos.set(k, list.length);
                list.push(s);
                created++;
                this._logChange("create", k, source);
            }
        }
        delete list._seeded;
        this._persist();
        return { created, updated, skipped, total: list.length, keys };
    },

    /* ---- 替换：整表换成这一份 = 「换一份新基线」-----------------------
       与 importMeta 的区别：旧条目不残留。给新基线做主源时必须用这个，
       否则 389 条旧数据会和新数据叠在一起，你永远不知道在看哪一份。 */
    replaceMeta(arr, opts) {
        opts = opts || {};
        const source = opts.source || "manual";
        const before = (this._list()).length;
        const out = [];
        const seen = new Set();
        let skipped = 0, dup = 0;
        for (const raw of (Array.isArray(arr) ? arr : [])) {
            const s = this._normalize(raw);
            if (!s.id) { skipped++; continue; }
            const k = BKEY(s);
            if (seen.has(k)) { dup++; continue; }
            seen.add(k);
            out.push(s);
        }
        if (!out.length) {
            /* 空导入不该把用户的库清空 —— 那是删除，不是替换。 */
            return { ok: false, error: "No valid entries found; replace aborted (existing data preserved)", before, total: before };
        }
        this._entries = out;
        delete this._entries._seeded;
        this._logChange("replace", `${before} → ${out.length}`, source);
        this._persist();
        return { ok: true, replaced: out.length, before, dup, skipped, total: out.length };
    },

    /* ---- 复位：丢弃用户数据，回到 bundled 内置种子 -------------------- */
    resetToBundle() {
        const before = (this._list()).length;
        /* 与 _bundleSeed() 同源：快照为空时退回只读内置常量本身。 */
        const seed = this._bundleSeed();
        this._entries = seed.map(s => this._normalize(s)).map(s => this._clone(s));
        this._entries._seeded = true;
        try {
            localStorage.removeItem(this.KEY);
            localStorage.removeItem("sapfe-base.v1");            // 旧 key，避免 reset 后被迁移逻辑重新拉回
            localStorage.removeItem("sapfe-base-changelog.v1");
        } catch (e) {}
        this._logChange("reset", `${before} → ${this._entries.length}`, "manual");
        return { ok: true, total: this._entries.length, before };
    },

    /* ---- 导出：当前全量，可直接回灌 replaceMeta ---------------------- */
    exportMeta() {
        return this.getMeta();
    },

    /* 统计：给 UI 显示「现在库里是什么」。 */
    stats() {
        const list = this._list();
        const mods = new Set(), keys = new Set(), ids = new Set();
        for (const e of list) { if (e.module) mods.add(e.module); keys.add(BKEY(e)); ids.add(e.id); }
        return {
            total: list.length,
            modules: [...mods].sort(),
            moduleCount: mods.size,
            uniqueKeys: keys.size,
            uniqueIds: ids.size,
            seeded: this.isSeeded()
        };
    },

    addEntry(s, opts) {
        return this.importMeta([s], opts);
    },

    /* 删除。module 省略时按裸 id 删第一条命中 —— 跨模块同名时请显式给 module。 */
    removeEntry(id, module, opts) {
        if (module && typeof module === "object") { opts = module; module = undefined; }
        const list = this._list();
        const idx = module === undefined
            ? list.findIndex(s => s.id === id)
            : list.findIndex(s => s.id === id && s.module === module);
        if (idx < 0) return false;
        const k = BKEY(list[idx]);
        list.splice(idx, 1);
        this._logChange("delete", k, (opts && opts.source) || "manual");
        this._persist();
        return true;
    },

    /* 维护 Meta.tags 与 Tag 表的勾稽：把 tagId 打到 baseId 上。
       同名跨模块/同模块同名不同要素（BP/TD）条目请传 module + element，
       否则只命中第一条。 */
    setTags(baseId, tagIds, module, element, opts) {
        if (module && typeof module === "object") { opts = module; module = undefined; }
        if (element && typeof element === "object") { opts = element; element = undefined; }
        const list = this._list();
        const e = list.find(s => s.id === baseId
            && (module === undefined || s.module === module)
            && (element === undefined || s.element === element));
        if (!e) return false;
        e.tag = Array.isArray(tagIds) ? tagIds.slice() : [];
        this._logChange("link", BKEY(e), (opts && opts.source) || "manual");
        this._persist();
        return true;
    },

    getChangeLog() {
        return (this._log || this.load(), this._log || []).slice().reverse();
    },

    /* ===== 内部 ===== */

    /* cell 级可回写字段白名单（DS 2026-08-29 确认）：
       排除 id（主键）、tag（关联 TagStore，走 setTags()）、uuid（系统）。 */
    _WRITABLE_FIELDS: ["module", "element", "name", "desc", "longDesc",
        "subModule", "refModule", "level", "parentID", "grouping",
        "tcode", "table", "cfg", "enh", "notes"],

    /* 记一条 Meta Change Log。
       第 4 参 opts 可选：{ field, oldVal, newVal } —— cell 级变更才带（三者同现）；
       entry 级变更（importMeta/removeEntry/setTags/replaceMeta）不传，保持向后兼容。
       oldVal/newVal 一律 JSON.stringify() 字符串（DS 2026-08-29：空值也存 "null"）。 */
    _logChange(action, id, source, opts) {
        if (!this._log) this._log = [];
        const rec = {
            action,
            baseId: id,
            source,
            ts: new Date().toISOString()
        };
        if (opts && opts.field) {
            rec.field = opts.field;
            rec.oldVal = opts.oldVal == null ? "null" : (typeof opts.oldVal === "string" ? opts.oldVal : JSON.stringify(opts.oldVal));
            rec.newVal = opts.newVal == null ? "null" : (typeof opts.newVal === "string" ? opts.newVal : JSON.stringify(opts.newVal));
        }
        this._log.push(rec);
        if (this._log.length > 500) this._log = this._log.slice(-500);
        try { localStorage.setItem(this.KEY_LOG, JSON.stringify(this._log)) } catch (e) {}
    },

    /* ---- 雷达区回写：cell 级更新（DS 2026-08-29 确认方案）----
       更新某个 entry 的单个字段（cell）为 newVal，记 changelog（field/oldVal/newVal），
       持久化。返回 { ok, oldVal, newVal }；字段不在白名单 / entry 不存在 → ok:false。 */
    updateEntryField(id, module, element, field, newVal, opts) {
        opts = opts || {};
        const source = opts.source || "manual";
        const list = this._list();
        const k = BKEY({ id, module, element });
        const idx = list.findIndex(s => BKEY(s) === k);
        if (idx < 0) return { ok: false, reason: "entry-not-found", baseId: k };
        if (this._WRITABLE_FIELDS.indexOf(field) < 0) return { ok: false, reason: "field-not-writable", baseId: k, field };
        const oldVal = list[idx][field];
        const oldJ = JSON.stringify(oldVal == null ? null : oldVal);
        const newJ = JSON.stringify(newVal == null ? null : newVal);
        if (oldJ === newJ) return { ok: true, unchanged: true, baseId: k, field, oldVal: oldJ, newVal: newJ };
        list[idx][field] = (newVal === undefined ? null : newVal);
        delete list._seeded;
        this._logChange("update", k, source, { field, oldVal: oldJ, newVal: newJ });
        this._persist();
        return { ok: true, unchanged: false, baseId: k, field, oldVal: oldJ, newVal: newJ };
    },

    /* ---- 雷达区回写：整条新增（DS 2026-08-29 确认：create 记完整 entry，不拆 cell）----
       整个 entry 在 Meta 中不存在（LLM 判定 missing entry）时新增。
       changelog 记一条 create，newVal = 完整 entry JSON（重建时直接插入）。 */
    createEntry(rawEntry, opts) {
        opts = opts || {};
        const source = opts.source || "manual";
        const list = this._list();
        const s = this._normalize(rawEntry || {});
        if (!s.id) return { ok: false, reason: "no-id" };
        const k = BKEY(s);
        if (list.some(x => BKEY(x) === k)) return { ok: false, reason: "exists", baseId: k };
        list.push(s);
        delete list._seeded;
        this._logChange("create", k, source, { newVal: JSON.stringify(s) });
        this._persist();
        return { ok: true, baseId: k, entry: s };
    },

    _persist() {
        try {
            const out = (this._entries || []).filter(s => s && typeof s === "object");
            localStorage.setItem(this.KEY, JSON.stringify(out));
        } catch (e) {}
    },

    /* 规范化 + 校验：补齐 18 字段，tag 默认 []、notes 默认 ""、uuid 缺失则生成。

       id / module / parentID 统一 trim + 小写：内置 389 条本来就全是小写无空格，
       所以对现有数据零影响；作用是把外部 JSON 里的 "MM" / " material " 拉齐，
       否则同一条目会以两种写法并存，parentID 也会指空。 */
    _IDENT_FIELDS: ["id", "module", "parentID"],

    _normalize(s) {
        s = s || {};
        const out = {};
        for (const k of this._META_FIELDS) {
            if (k === "tag") out.tag = Array.isArray(s.tag) ? s.tag.slice() : [];
            else if (k === "notes") out.notes = String(s.notes || "");
            else if (k === "uuid") {
                /* §3.4：占位符（如 xxxx-xxxx-…）或非法 v4 视为缺失 → 重新生成，
                   否则版本追踪会失效。真实 UUID v4（含 Data Agent 修正后给的值）原样保留。 */
                const u = String(s.uuid || "");
                const isPlaceholder = !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(u);
                out.uuid = isPlaceholder ? (crypto && crypto.randomUUID ? crypto.randomUUID() : ("u_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7))) : u;
            }
            else if (this._IDENT_FIELDS.indexOf(k) >= 0) out[k] = String(s[k] === undefined || s[k] === null ? "" : s[k]).trim().toLowerCase();
            else out[k] = (s[k] === undefined ? "" : s[k]);
        }
        return out;
    }
};

// 暴露到 window，便于调试与其他层通过 window 访问（与 TagStore 同构）。
window.MetaStore = MetaStore;
window.BKEY = BKEY;
