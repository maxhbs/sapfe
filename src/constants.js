/* ===== constants.js ===== */
// ======== Default LLM API Key (pre-fill for convenience) =========
// Set your key here to avoid re-entering it every time.
// Leave empty ("") to require manual input each session.
var DEFAULT_LLMAPI_KEY = "";  // 默认留空：不内置任何密钥，使用时由用户在雷达区自行输入

// SAPfe constants: design tokens, module colors, Atlas layout, i18n keys

/**
 * SAP 5 core modules — Atlas group "core5" (FI CO MM PP SD).
 * Single source of truth. Previously duplicated as a literal in 6 places
 * (constants.js G.core5, radar-scan-store defaults, app-model simpleIntegration,
 * radar-view RADAR_MODULES / RADAR_MODULE_ROWS / scanMods) — consolidated here.
 */
const CORE5_MODULES = ["fi", "co", "mm", "pp", "sd"];

/* ---- Radar scan tuning (single source of truth) ------------------------
   These numbers decide how long a full scan takes. They were originally
   "one batch of 100, one at a time", which was both slow AND lossy: 100 entries
   ask the model for ~9000 output tokens against an 8192 ceiling, so the JSON came
   back truncated and the whole batch was discarded after minutes of waiting.
   Smaller batches fit the budget; a small parallel pool hides the latency.

   They live here, not in radar-view.js, because the scan store's default
   preferences need the same number: while the view said 50 and the store said
   25, a fresh profile silently scanned in batches of 25 and the speed-up never
   reached anyone who had not typed a size by hand. */
const RADAR_DEFAULT_BATCH = 50;      // entries per API call (max that fits the 8192-token budget)
const RADAR_SCAN_CONCURRENCY = 5;    // batches in flight (higher concurrency = lower wall-clock time)
const RADAR_MAX_SAFE_BATCH = 50;     // hard ceiling: past this the answer is truncated and the batch wasted
/* 100 was the old default and it truncated every answer, so a stored copy of it
   is a bug carried forward, not a user preference. */
const RADAR_LEGACY_BATCH = 100;

/**
 * Build version. Rendered as a badge next to the logo so the running build is
 * self-identifying — without it there is no way to tell v0.7.3a from v0.7.5 in
 * the browser (the Cockpit layout is identical between the two).
 * build.py rewrites this line from the dist filename; do not edit by hand.
 */
const APP_VERSION = "0.8.7h";
window.APP_VERSION = APP_VERSION;

/**
 * LLM 厂商 → 默认模型映射。这是"首开兜底清单"：用户点 Scanner 的"刷新模型列表"
 * 后，下拉会被线上主流模型整体重建（见 radar-view.js _syncMainstreamModels），
 * 静态清单不再参与动态排序。model 为实际 API model id；id 用于 UI 下拉与配置持久化；
 * kw 为平台 owner 前缀，同步时用于按厂商分组。
 */
const LLM_VENDOR_MODELS = [
    { id: "deepseek",     label: "DeepSeek-V3",         model: "deepseek-ai/DeepSeek-V3",          kw: "deepseek-ai/" },
    { id: "deepseek-v4f", label: "DeepSeek-V4-Flash",   model: "deepseek-ai/DeepSeek-V4-Flash",    kw: "deepseek-ai/" },
    { id: "glm-45air",    label: "GLM-4.5-Air",         model: "zai-org/GLM-4.5-Air",             kw: "zai-org/" },
    { id: "zhipu",        label: "GLM-5.2",             model: "zai-org/GLM-5.2",                 kw: "zai-org/" },
    { id: "moonshot",     label: "Kimi-K2.6",           model: "Pro/moonshotai/Kimi-K2.6",        kw: "moonshotai/" },
    { id: "qwen-9b",      label: "Qwen3.5-9B",          model: "Qwen/Qwen3.5-9B",                  kw: "Qwen/" },
    { id: "qwen-35b",     label: "Qwen3.6-35B-A3B",     model: "Qwen/Qwen3.6-35B-A3B",            kw: "Qwen/" },
    { id: "tencent",      label: "Hunyuan-A13B-Instruct", model: "tencent/Hunyuan-A13B-Instruct", kw: "tencent/" },
];
/* 国内主流厂商 → SiliconFlow 模型 id 前缀。顺序即"受欢迎程度"，Scanner 下拉按此排：
   厂商排前、厂商内按字母序，不混排。静态兜底清单与 _syncMainstreamModels 重建清单
   都遵循此顺序。刷新时只认这些厂商，其余（免费、小众/已下线）一律不进清单。 */
const LLM_MAINSTREAM_VENDORS = [
    { label: "DeepSeek",      prefixes: ["deepseek-ai/"] },
    { label: "Zhipu GLM",     prefixes: ["zai-org/"] },
    { label: "Kimi Moonshot", prefixes: ["moonshotai/", "Pro/moonshotai/"] },
    { label: "Qwen Tongyi",   prefixes: ["Qwen/"] },
    { label: "Hunyuan",       prefixes: ["tencent/"] },
    { label: "MiniMax",       prefixes: ["MiniMaxAI/"] },
    { label: "Baidu ERNIE",   prefixes: ["baidu/"] },
    { label: "StepFun",       prefixes: ["stepfun-ai/"] },
    { label: "ByteDance Doubao", prefixes: ["ByteDance-Seed/"] },
];
function _llmVendorById(id) { return LLM_VENDOR_MODELS.find(v => v.id === id) || LLM_VENDOR_MODELS[0]; }
function _llmVendorByModel(model) {
    return LLM_VENDOR_MODELS.find(v => v.model === model)
        || LLM_VENDOR_MODELS.find(v => (model || "").toLowerCase().includes(v.id))
        || LLM_VENDOR_MODELS[0];
}

/**
 * 业务要素（element）长名与配色。
 * 原 bundled 在 baseline-data.js 的 elements/elementColors，现归位到 constants 作为 UI 元数据。
 * 雷达与其他视图从此读这里，不再依赖隐藏的短键数据文件。
 */
const SAPFE_ELEMENT_META = {
    os: { long: "Organizational Structure", color: "var(--c-el-os)" },
    md: { long: "Master Data", color: "var(--c-el-md)" },
    td: { long: "Transaction Data", color: "var(--c-el-td)" },
    bp: { long: "Business Process", color: "var(--c-el-bp)" },
    ip: { long: "Integration Point", color: "var(--c-el-ip)" },
    ra: { long: "Reporting & Analytics", color: "var(--c-el-ra)" }
};
window.SAPFE_ELEMENT_META = SAPFE_ELEMENT_META;

/** 图层（layer）：cfg=配置，enh=增强。同样从 baseline 迁来。 */
const SAPFE_LAYER_META = {
    cfg: { long: "Configuration", color: "var(--c-el-cfg)" },
    enh: { long: "Enhancement", color: "var(--c-el-enh)" }
};
window.SAPFE_LAYER_META = SAPFE_LAYER_META;

    // 模块配色：唯一真源是 design-tokens.css 的 --c-mod-* token。
    // Canvas 无法直接读 CSS 变量，故启动时从 token 读取一次，避免颜色写两遍（单点受控）。
    function tokenColor(name) {
        return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    }
    const S = (() => {
        const mods = ["fi", "co", "mm", "sd", "pp", "fm", "fscm", "tr", "gr", "re",
                      "im", "ps", "pm", "qm", "plm", "ibp", "ewm", "arb", "gts",
                      "tm", "cx", "ret", "afs"];
        const m = {};
        for (const k of mods) m[k] = tokenColor(`--c-mod-${k}`);
        return m;
    })(),
    SCENARIO_TYPE_COLORS = {
        process: "var(--c-scn-process)",
        create: "var(--c-scn-create)",
        impact: "var(--c-scn-impact)",
        diagnostic: "var(--c-scn-diagnostic)",
        comparison: "var(--c-scn-comparison)"
    },
    X = {
        fi: "fi",
        co: "co",
        mm: "mm",
        sd: "sd",
        pp: "pp",
        fm: "fi",
        fscm: "fi",
        tr: "fi",
        gr: "fi",
        re: "fi",
        im: "fi",
        ps: "co",
        pm: "pp",
        qm: "pp",
        plm: "pp",
        ibp: "pp",
        ewm: "mm",
        arb: "mm",
        gts: "sd",
        tm: "sd",
        cx: "sd",
        ret: "ret",
        afs: "afs"
    },
    Y = {
        fi: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v16"></path> <path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"></path></svg>',
        co: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"></path><path d="M18 17V9"></path><path d="M13 17V5"></path><path d="M8 17v-3"></path></svg>',
        mm: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>',
        sd: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>',
        pp: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16h.01"></path> <path d="M16 16h.01"></path> <path d="M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z"></path> <path d="M8 16h.01"></path></svg>',
        fm: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"></path><path d="M22 12A10 10 0 0 0 12 2v10z"></path></svg>',
        fscm: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>',
        tr: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 18v-7"></path> <path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"></path> <path d="M14 18v-7"></path> <path d="M18 18v-7"></path> <path d="M3 22h18"></path> <path d="M6 18v-7"></path></svg>',
        gr: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5z"></path><path d="M2 17l10 5 10-5"></path><path d="M2 12l10 5 10-5"></path></svg>',
        re: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>',
        ps: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="16" y="16" width="6" height="6" rx="1"></rect> <rect x="2" y="16" width="6" height="6" rx="1"></rect> <rect x="9" y="2" width="6" height="6" rx="1"></rect> <path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"></path> <path d="M12 12V8"></path></svg>',
        pm: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>',
        qm: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"></rect> <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path> <path d="m9 14 2 2 4-4"></path></svg>',
        ewm: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11"></path> <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z"></path> <path d="M6 13h12"></path> <path d="M6 17h12"></path></svg>',
        tm: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>',
        gts: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>',
        arb: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m11 17 2 2a1 1 0 1 0 3-3"></path> <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"></path> <path d="m21 3 1 11h-2"></path> <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"></path> <path d="M3 4h8"></path></svg>',
        ibp: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle> <circle cx="12" cy="12" r="6"></circle> <circle cx="12" cy="12" r="2"></circle></svg>',
        cx: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>',
        ret: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l1-5h16l1 5"></path><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"></path><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"></path><path d="M9 21v-5a3 3 0 0 1 6 0v5"></path></svg>',
        afs: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23"></path></svg>',
        plm: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path></svg>',
        im: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>'

    },
    H = {
        os: {
            title: "Organization Structure",
            badge: "OS",
            badgeClass: "badge-os"
        },
        md: {
            title: "Master Data",
            badge: "MD",
            badgeClass: "badge-md"
        },
        td: {
            title: "Transaction Data",
            badge: "TD",
            badgeClass: "badge-td"
        },
        bp: {
            title: "Business Process",
            badge: "BP",
            badgeClass: "badge-bp"
        },
        ip: {
            title: "Integration Points",
            badge: "IP",
            badgeClass: "badge-ip"
        },
        ra: {
            title: "Reports & Analytics",
            badge: "RA",
            badgeClass: "badge-ra"
        }
    },
    R = ["os", "md", "td", "bp", "ip", "ra"],
    G = {
        core5: {
            label: "5",
            modules: CORE5_MODULES,
            color: "var(--c-grp-core)"
        },
        finance: {
            label: "Finance",
            modules: ["fi", "co", "fm", "fscm", "tr", "gr", "re", "ps", "im"]
        },
        logistics: {
            label: "Logistics",
            modules: ["mm", "sd", "pp", "ewm", "tm", "gts", "pm", "qm", "plm"]
        },
        industry: {
            label: "Industry",
            modules: ["ret", "afs"]
        },
        cloud: {
            label: "Cloud",
            modules: ["ibp", "arb", "cx"]
        }
    },
    k = ["core5", "finance", "logistics", "industry", "cloud"],
    J = [{
        module: "sd",
        element: "bp",
        id: "sales-order",
        grouping: "Sales Order",
        level: "1",
        parentID: "",
        name: "Sales Order Processing",
        desc: "Process sales orders",
        longDesc: "",
        tcode: "VA01/VA02/VA03",
        table: "VBAK/VBAP",
        subModule: "SD-SLS-SO",
        refModule: "",
        tag: "",
        cfg: "VOV8|Define Sales Document Types|SD → Sales → Sales Documents → Define Sales Document Types; VOV5|Define Item Categories|SD → Sales → Sales Documents → Define Item Categories",
        enh: "SE19|SD_SALES_ITEM|Sales item enhancement"
    }, {
        module: "sd",
        element: "bp",
        id: "pricing",
        grouping: "Pricing",
        level: "1",
        parentID: "",
        name: "Pricing Procedure",
        desc: "Define pricing procedures for sales",
        longDesc: "",
        tcode: "V/08",
        table: "T683/T683S",
        subModule: "SD-BF-PR",
        refModule: "",
        tag: "",
        cfg: "V/08|Maintain Pricing Procedures|SD → Basic Functions → Pricing → Define and Assign Pricing Procedures; V/07|Define Condition Types|SD → Basic Functions → Pricing → Define Condition Types",
        enh: "SE19|PRICING_AUTH|Pricing authorization"
    }, {
        module: "mm",
        element: "bp",
        id: "purchasing",
        grouping: "Purchasing",
        level: "1",
        parentID: "",
        name: "Purchasing Process",
        desc: "Manage purchase orders",
        longDesc: "",
        tcode: "ME21N/ME22N/ME23N",
        table: "EKKO/EKPO",
        subModule: "MM-PUR",
        refModule: "",
        tag: "",
        cfg: "OMH5|Define Purchasing Groups|MM → Purchasing → Define Purchasing Groups",
        enh: ""
    }, {
        module: "fi",
        element: "os",
        id: "company-code",
        grouping: "",
        level: "",
        parentID: "",
        name: "Company Code",
        desc: "Define company codes",
        longDesc: "",
        tcode: "OX02",
        table: "T001",
        subModule: "FI-GL",
        refModule: "",
        tag: "",
        cfg: "OX02|Define Company Code|Enterprise Structure → Definition → Financial Accounting → Define Company Code",
        enh: ""
    }, {
        module: "co",
        element: "ra",
        id: "s_alr_87013611",
        grouping: "Operational",
        level: "",
        parentID: "",
        name: "Cost Center Report",
        desc: "Cost center actual/variance report",
        longDesc: "",
        tcode: "S_ALR_87013611",
        table: "CSKS/CSL2",
        subModule: "CO-CCA",
        refModule: "",
        tag: "",
        cfg: "",
        enh: ""
    }],
    /* Logo bitmap: read once from the inline <img class="logo-img"> that the static
       header markup already ships, then cached. This used to be a second, byte-for-byte
       identical copy of that ~100KB base64 JPEG, doubling the logo's cost in this file. */
    /* Logo: single source of truth as a string. The static <header> img is wiped by
       the shell render, so the old DOM-lookup Z() returned "" and the logo never showed.
       renderHeader() consumes this directly. */
    Z = () => "data:image/png;base64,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",
    Q = {
        pp   : { ring: "center", angle:  268.3, r_base:  229.4 },
        mm   : { ring: "center", angle:  193.5, r_base:  249.2 },
        fi   : { ring: "center", angle:  124.9, r_base:  266.5 },
        co   : { ring: "center", angle:   57.6, r_base:  259.0 },
        sd   : { ring: "center", angle:  345.7, r_base:  236.0 },
        gts  : { ring: "outer", angle:   25.9, r_base:  611.8 },
        tm   : { ring: "inner", angle:  123.1, r_base:  575.7 },
        fscm : { ring: "inner", angle:  302.1, r_base:  506.3 },
        fm   : { ring: "outer", angle:  189.6, r_base:  677.1 },
        re   : { ring: "outer", angle:  172.2, r_base:  644.3 },
        arb  : { ring: "outer", angle:  137.8, r_base:  682.8 },
        pm   : { ring: "inner", angle:  186.7, r_base:  402.6 },
        qm   : { ring: "inner", angle:  219.3, r_base:  513.2 },
        afs  : { ring: "outer", angle:  321.6, r_base:  635.2 },
        ibp  : { ring: "inner", angle:  275.9, r_base:  408.5 },
        plm  : { ring: "inner", angle:  201.5, r_base:  541.5 },
        im   : { ring: "inner", angle:   75.0, r_base:  510.9 },
        tr   : { ring: "inner", angle:  258.1, r_base:  434.4 },
        gr   : { ring: "outer", angle:   44.0, r_base:  766.9 },
        ps   : { ring: "inner", angle:  345.2, r_base:  519.9 },
        ewm  : { ring: "inner", angle:   37.2, r_base:  428.1 },
        ret  : { ring: "inner", angle:   60.8, r_base:  535.4 },
        cx   : { ring: "inner", angle:  153.4, r_base:  572.9 },
    },
    y = {
        center: 200,
        inner: 420,
        outer: 620
    };

    /* 模块色真源在 --c-mod-*，S 是启动时读一次的快照。浅/深切换必须原地刷新，
       否则 Cockpit IP 伙伴 pill / Canvas 会一直拿到深色的高亮正色（浅底对比 1.06~2.3）。 */
    function refreshModuleColors() {
        for (const k of Object.keys(S)) S[k] = tokenColor(`--c-mod-${k}`);
    }
    window.refreshModuleColors = refreshModuleColors;

function T(F) {
    if (!F) return {};
    const st = document.getElementById("atlasStage"),
        e = st ? st.offsetWidth : F.offsetWidth,
        o = st ? st.offsetHeight : F.offsetHeight,
        t = e * .42,
        n = o * .48,
        i = Math.min(e, o) / 1200,
        r = {};
    for (const [s, l] of Object.entries(Q)) {
        const c = l.r_base * i,
            u = l.angle * Math.PI / 180;
        r[s] = {
            x: t + c * Math.cos(u),
            y: n + c * Math.sin(u)
        }
    }
    return r
}

function q(F) {
    const e = T(F);
    for (const [o, t] of Object.entries(e)) {
        const n = document.querySelector(".module-" + o);
        n && (n.style.left = t.x + "px", n.style.top = t.y + "px")
    }
    if (F) {
        const st = document.getElementById("atlasStage"),
            o = st ? st.offsetWidth : F.offsetWidth,
            t = st ? st.offsetHeight : F.offsetHeight,
            n = o * .45,
            i = t * .48,
            a = Math.min(o, t) / 1200,
            r = document.getElementById("guideCenter");
        if (st) st.style.setProperty("--atlas-scale", String(a));
            s = document.getElementById("guideInner"),
            l = document.getElementById("guideOuter");
        if (r) {
            const c = y.center * a * 2;
            r.style.width = c + "px", r.style.height = c + "px", r.style.left = n + "px", r.style.top = i + "px"
        }
        if (s) {
            const c = y.inner * a * 2;
            s.style.width = c + "px", s.style.height = c + "px", s.style.left = n + "px", s.style.top = i + "px"
        }
        if (l) {
            const c = y.outer * a * 2;
            l.style.width = c + "px", l.style.height = c + "px", l.style.left = n + "px", l.style.top = i + "px"
        }
    }
    return e
}
const _ = Object.keys(Q),
    W = "sapfe-lang";
let D = "en";
const ee = {
        loading: {
            en: "Loading SAPfe data..."
        },
        backToCockpit: {
            en: "Back to Cockpit"
        },
        searchPlaceholder: {
            en: "Search Tcode, keyword, tag..."
        },
        back: {
            en: "Back"
        },
        toggleTheme: {
            en: "Toggle light/dark"
        },
        loadJson: {
            en: "Load custom JSON"
        },
        viewCockpit: {
            en: "Cockpit"
        },
        viewRadar: {
            en: "Radar"
        },
        viewAtlas: {
            en: "Atlas"
        },
        viewCodex: {
            en: "Codex"
        },
        viewWideCodex: {
            en: "Wide Codex"
        },
        exportHtml: {
            en: "⬇ Export App"
        },
        exportSource: {
            en: "⬇ Export Source"
        },
        exportHtmlTitle: {
            en: "Download the single-file SAPfe.html (offline-runnable)"
        },
        exportSourceTitle: {
            en: "Download full source archive (for continuing dev in a new conversation)"
        },
        exporting: {
            en: "Exporting…"
        },
        exported: {
            en: "✓ Downloaded"
        },
        exportFailed: {
            en: "Export failed: "
        },
        networkError: {
            en: "Network error: "
        },
        serverReturned: {
            en: "Server returned "
        },
        qDataHealth: {
            en: "Meta Stats"
        },
        qRadarScan: {
            en: "Radar Scan"
        },
        qTags: {
            en: "Tags"
        },
        qModuleMap: {
            en: "Module Map"
        },
        qCoverage: {
            en: "Element Coverage"
        },
        qIP: {
            en: "Integration Points"
        },
        health: {
            en: "Health"
        },
        entries: {
            en: "Entries"
        },
        modules: {
            en: "Modules"
        },
        elements: {
            en: "Elements"
        },
        modulesUncovered: {
            en: " modules uncovered"
        },
        elementsEmpty: {
            en: " elements empty"
        },
        critical: {
            en: "Critical"
        },
        warning: {
            en: "Warning"
        },
        minor: {
            en: "Minor"
        },
        issues: {
            en: "issues"
        },
        runRadarScan: {
            en: "Run Radar Scan"
        },
        noIssues: {
            en: "No issues found"
        },
        issuesByModule: {
            en: "Issues by Module"
        },
        gapsByElement: {
            en: "Gaps by Element"
        },
        lastScan: {
            en: "Last scan: "
        },
        never: {
            en: "Never"
        },
        overall: {
            en: "Overall:"
        },
        noIntegrationData: {
            en: "No integration data"
        },
        ipCountSuffix: {
            en: " integration points,"
        },
        ipPointUnit: {
            en: " integration point(s)"
        },
        connections: {
            en: " connections"
        },
        cfgEnh: {
            en: "CFG / ENH"
        },
        cfg: {
            en: "CFG"
        },
        enh: {
            en: "ENH"
        },
        openCodex: {
            en: "Open Codex"
        },
        diagnosticSteps: {
            en: "Diagnostic Steps"
        },
        commonIssues: {
            en: "Common Issues"
        },
        steps: {
            en: "Steps"
        },
        layout: {
            en: "Layout"
        },
        colWidths: {
            en: "Col widths"
        },
        rowHeights: {
            en: "Row heights"
        },
        reset: {
            en: "Reset"
        },
        noData: {
            en: "No data"
        },
        noEntriesFor: {
            en: "No embedded %s entries"
        },
        pleaseLoad: {
            en: "Please"
        },
        noCfgEnh: {
            en: "No configuration or enhancement details"
        },
        importJson: {
            en: "Import JSON Data"
        },
        tabFile: {
            en: "File"
        },
        tabPaste: {
            en: "Paste"
        },
        dropJson: {
            en: "Drop JSON file here or click to browse"
        },
        acceptJsonOnly: {
            en: "Accepts .json files only"
        },
        pasteHint: {
            en: `Paste your JSON array here...

Example:
[
  {"module": "fi", "element": "bp", "id": "...", ...},
  ...
]`
        },
        cancel: {
            en: "Cancel"
        },
        importBtn: {
            en: "Import"
        },
        formatHint: {
            en: "Format: Array of objects with module, element, id, name, desc, tcode, cfg, enhancement, etc."
        },
        error: {
            en: "Error"
        },
        integration: {
            en: "Integration"
        }
    },
    oe = {
        Core5: {
            en: "Core5"
        },
        Finance: {
            en: "Finance"
        },
        Logistics: {
            en: "Logistics"
        },
        Industry: {
            en: "Industry"
        },
        Cloud: {
            en: "Cloud"
        }
    },
    te = {
        fi: {
            en: "Financial Accounting"
        },
        co: {
            en: "Controlling"
        },
        mm: {
            en: "Materials Management"
        },
        sd: {
            en: "Sales & Distribution"
        },
        pp: {
            en: "Production Planning"
        },
        fm: {
            en: "Funds Management"
        },
        fscm: {
            en: "Financial Supply Chain Management"
        },
        tr: {
            en: "Treasury"
        },
        gr: {
            en: "Group Reporting"
        },
        re: {
            en: "Real Estate"
        },
        im: {
            en: "Investment Management"
        },
        ps: {
            en: "Project System"
        },
        pm: {
            en: "Plant Maintenance"
        },
        qm: {
            en: "Quality Management"
        },
        plm: {
            en: "Product Lifecycle Management"
        },
        ibp: {
            en: "Integrated Business Planning"
        },
        ewm: {
            en: "Extended Warehouse Management"
        },
        arb: {
            en: "Ariba"
        },
        gts: {
            en: "Global Trade Services"
        },
        tm: {
            en: "Transportation Management"
        },
        cx: {
            en: "Customer Experience"
        },
        ret: {
            en: "IS-Retail"
        },
        afs: {
            en: "IS-Fashion"
        }
    },
    ie = {
        os: {
            en: "Organization Structure"
        },
        md: {
            en: "Master Data"
        },
        td: {
            en: "Transaction Data"
        },
        bp: {
            en: "Business Process"
        },
        ip: {
            en: "Integration Point"
        },
        ra: {
            en: "Reporting & Analytics"
        }
    },
    ae = {
        Planning: {
            en: "Planning"
        },
        Posting: {
            en: "Posting"
        },
        Closing: {
            en: "Closing"
        },
        Costing: {
            en: "Costing"
        },
        Profitability: {
            en: "Profitability"
        },
        "Period-End Closing": {
            en: "Period-End Closing"
        },
        "Actual Posting": {
            en: "Actual Posting"
        },
        Control: {
            en: "Control"
        },
        Operational: {
            en: "Operational"
        },
        Analytical: {
            en: "Analytical"
        },
        Diagnostic: {
            en: "Diagnostic"
        },
        General: {
            en: "General"
        },
        GL: {
            en: "GL"
        },
        AR: {
            en: "AR"
        },
        AP: {
            en: "AP"
        },
        AA: {
            en: "AA"
        },
        BL: {
            en: "BL"
        }
    },
    re = {
        fi: {
            en: "External financial reporting, general ledger (ACDOCA), accounts payable, accounts receivable, and asset accounting."
        },
        co: {
            en: "Overhead cost management, product cost planning, actual costing (Material Ledger), and margin analysis."
        },
        mm: {
            en: "Operational procurement, inventory management, material valuation, and logistics invoice verification."
        },
        sd: {
            en: "Order-to-cash processing, pricing, availability check (ATP / aATP), shipping, and billing."
        },
        pp: {
            en: "Demand management, MRP, bills of material (BOM), routings, and shop floor production execution."
        },
        fm: {
            en: "Budget planning, active availability control, and tracking of fund commitments and expenditures."
        },
        fscm: {
            en: "Credit management, collections management, dispute management, and in-house cash operations."
        },
        tr: {
            en: "Cash and liquidity management, debt and investment instruments, and financial market risk hedging."
        },
        gr: {
            en: "Financial consolidation, intercompany reconciliation and elimination, and statutory group financial statements."
        },
        re: {
            en: "Commercial and corporate real estate management and lease accounting compliance (IFRS 16 / ASC 842)."
        },
        im: {
            en: "Capital expenditure (CapEx) budgeting, appropriation requests, investment programs, and settlement."
        },
        ps: {
            en: "Work breakdown structures (WBS), project scheduling, resource planning, and project cost settlement."
        },
        pm: {
            en: "Preventive maintenance, technical object and equipment management, and maintenance work order execution."
        },
        qm: {
            en: "Quality planning, inspection lot processing, quality notifications, and supplier quality control."
        },
        plm: {
            en: "Product structure management, recipe/formulation management, engineering change control, and product compliance."
        },
        ibp: {
            en: "Cloud supply chain planning for S&OP, demand forecasting, response and supply, and inventory optimization."
        },
        ewm: {
            en: "High-volume warehouse operations, slotting, wave management, and automated material flow control."
        },
        arb: {
            en: "Cloud business network for strategic sourcing, supplier collaboration, guided buying, and procure-to-pay."
        },
        gts: {
            en: "Customs management, sanctioned party list screening, import/export compliance, and trade preference."
        },
        tm: {
            en: "Freight order management, carrier selection, route optimization, and freight cost settlement."
        },
        cx: {
            en: "Cloud portfolio covering SAP Commerce Cloud, Sales Cloud, Service Cloud, and Customer Data Cloud."
        },
        ret: {
            en: "Omnichannel retail solution supporting merchandise management, assortment planning, store replenishment, and POS integration."
        },
        afs: {
            en: "End-to-end solution managing retail, wholesale, and manufacturing with style-color-size grids, seasons, and segmentation."
        }
    },
    off = {
        fi: {
            en: "Financial Accounting"
        },
        co: {
            en: "Controlling"
        },
        mm: {
            en: "Materials Management"
        },
        sd: {
            en: "Sales and Distribution"
        },
        pp: {
            en: "Production Planning and Control"
        },
        fm: {
            en: "Funds Management"
        },
        fscm: {
            en: "Financial Supply Chain Management"
        },
        tr: {
            en: "Treasury and Risk Management"
        },
        gr: {
            en: "SAP S/4HANA Finance for group reporting"
        },
        re: {
            en: "SAP S/4HANA for contract, lease, and real estate management"
        },
        im: {
            en: "Investment Management"
        },
        ps: {
            en: "Project System"
        },
        pm: {
            en: "Plant Maintenance"
        },
        qm: {
            en: "Quality Management"
        },
        plm: {
            en: "Product Lifecycle Management"
        },
        ibp: {
            en: "SAP Integrated Business Planning for Supply Chain"
        },
        ewm: {
            en: "SAP Extended Warehouse Management"
        },
        arb: {
            en: "SAP Ariba"
        },
        gts: {
            en: "SAP Global Trade Services"
        },
        tm: {
            en: "SAP Transportation Management"
        },
        cx: {
            en: "SAP Customer Experience"
        },
        ret: {
            en: "SAP S/4HANA Retail for merchandise management"
        },
        afs: {
            en: "SAP S/4HANA for fashion and vertical business"
        }
    },
    L = {
        en: {}
    },
    N = {
        en: {}
    };

function B(F, e) {
    return F ? typeof F == "string" ? F : F[e] || F.en || "" : ""
}

function p(F) {
    const e = ee[F];
    return B(e, D)
}

function se(F) {
    if (!F) return "";
    const e = ae[F];
    return B(e, D)
}

function le(F) {
    return B(te[F], D)
}

function de(F) {
    return B(oe[F], D)
}

function ue(F) {
    return B(ie[F], D)
}

function z(F) {
    return B(re[F], D)
}

function fo(F) {
    return B(off[F], D)
}

function pe() {
    return L.en
}

function ge(F) {
    return (N.en)[F] || null
}

function me() {
    return w.slice()
}

function Ae() {
    return "en"
}


/* ===== color-derive.js =====
 * SAPfe 颜色派生函数（HSL 色相锁定法）
 * 由正色派生商务色 / 磨砂色；保持 H 不动，只调 S/L。
 * 移植自 color_derivation_new.py（方法B）。纯 ES5 兼容（无箭头/const 之外的高阶语法）。
 * 参数（与 Python 一致）：
 *   S_BIZ,L_BIZ = 0.60,0.90  // 商务：S×0.60，L×0.90（降饱和+微压暗，稳重商务）
 *   S_FRO,L_FRO = 0.45,1.00  // 磨砂：S×0.45，L 保持正色原值（只降饱和=雾面实色，绝不发白）
 * 用法：
 *   var biz  = ColorDerive.business("#ef4444"); // -> "#C54F4F"
 *   var fro  = ColorDerive.frosted("#60A5FA");  // -> "#8AA9D0"
 */
(function (global) {
  "use strict";

  var S_BIZ = 0.60, L_BIZ = 0.90;
  var S_FRO = 0.45, L_FRO = 1.00;

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  // "#RRGGBB" -> [r,g,b] in 0..1
  function hx(hex) {
    hex = hex.replace("#", "");
    return [
      parseInt(hex.substr(0, 2), 16) / 255,
      parseInt(hex.substr(2, 2), 16) / 255,
      parseInt(hex.substr(4, 2), 16) / 255
    ];
  }

  // [r,g,b] in 0..1 -> "#RRGGBB"
  function rh(rgb) {
    function to2(c) {
      var v = Math.round(clamp(c, 0, 1) * 255);
      var s = v.toString(16);
      return s.length === 1 ? "0" + s : s;
    }
    return "#" + to2(rgb[0]) + to2(rgb[1]) + to2(rgb[2]);
  }

  // rgb(0..1) -> hls；返回 [h,l,s]，h/s/l 均在 0..1
  function rgbToHls(r, g, b) {
    var max = Math.max(r, g, b), min = Math.min(r, g, b);
    var l = (max + min) / 2;
    var h, s;
    if (max === min) { h = 0; s = 0; }
    else {
      var d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        default: h = (r - g) / d + 4;
      }
      h /= 6;
    }
    return [h, l, s];
  }

  // hls(0..1) -> rgb(0..1)
  function hlsToRgb(h, l, s) {
    var r, g, b;
    if (s === 0) { r = g = b = l; }
    else {
      function hue2rgb(p, q, t) {
        if (t < 0) t += 1;
        if (t > 1) t -= 1;
        if (t < 1 / 6) return p + (q - p) * 6 * t;
        if (t < 1 / 2) return q;
        if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
        return p;
      }
      var q = l < 0.5 ? l * (1 + s) : l + s - l * s;
      var p = 2 * l - q;
      r = hue2rgb(p, q, h + 1 / 3);
      g = hue2rgb(p, q, h);
      b = hue2rgb(p, q, h - 1 / 3);
    }
    return [r, g, b];
  }

  function business(hex) {
    var c = hx(hex);
    var hls = rgbToHls(c[0], c[1], c[2]);
    return rh(hlsToRgb(hls[0], clamp(hls[1] * L_BIZ, 0, 1), clamp(hls[2] * S_BIZ, 0, 1)));
  }

  function frosted(hex) {
    var c = hx(hex);
    var hls = rgbToHls(c[0], c[1], c[2]);
    return rh(hlsToRgb(hls[0], clamp(hls[1] * L_FRO, 0, 1), clamp(hls[2] * S_FRO, 0, 1)));
  }

  /* 赛博暗房发光档（2026-12-29；§C78 重定亮度带 2026-12-30）
     —— 借鉴商务黑的两条政策，但换掉实现方式，原因如下。
     商务黑是「纯乘法」：business = S×0.60 L×0.90（降饱和+微压暗，稳重），
                        frosted  = S×0.45 L×1.00（只降饱和=雾面实色，绝不发白）。
     它够用，是因为商务黑从不需要跨类比亮度——状态是细条、模块组是色带，靠位置和面积分语义。
     赛博不行：状态条要和模块色带同屏争注意力，纯乘法下 #42BE65 绿(L.50)×1.00 = L.50，
     反而暗于 #0f62fe 蓝(L.53)×1.00 = L.53，物理上就不可能做出「状态最亮」。
     所以赛博保留 blend-to-target（把每类色拉进一个窄亮度带 = 分带），
     只把商务黑那套「饱和递减」哲学搬过来，按 信号 → 结构 的方向重排三档：
       bright  sMul 1.00 = 不降饱和，母色多艳就多艳（等同商务黑未降档的正色）
       mid     sMul 0.85 = 略收，仍属可读语义色
       soft    sMul 0.38 = 比商务黑 frosted 的 0.45 更狠，因为它要退成背景而非前景
     三档亮度带实测严格不重叠：
       bright  L .588–.720（状态 7 / 模块 23 / 场景 5 / Label 4）
       mid     L .482–.575（六要素）
       soft    L .420–.447（模块组 / 表头 / 结构）
     ---- 为什么 bright 只提到 .66-.72 而不是更亮 ----
     sRGB 里「更亮」和「更鲜艳」是互斥的：同一色相能承载的最大色度约等于 1-|2L-1|，
     L 越接近 0.5 上限越高。第一版曾把 bright 硬拉到 L.74，结果 ok 绿的 chroma 从 124
     掉到 69、23 条模块线全变成马卡龙粉——色相还在，但"活着"的感觉没了。
     所以这一档只做温和提亮（lBlend .55，不是 .85 的硬拉），把亮度的活交给 soft 去压：
     只要 soft 压到 .42，bright 停在 .60-.72 就足够跳出来，且保住母色 90% 的色度。 */
  var CYBER_TIERS = {
    bright: { sMul: 1.00, lBlend: 0.55, lTarget: 0.66, lMax: 0.72, sMin: 0.10 },
    mid:    { sMul: 0.85, lBlend: 0.70, lTarget: 0.52, lMax: 0.58 },
    soft:   { sMul: 0.38, lBlend: 0.80, lTarget: 0.40, lMax: 0.45 }
  };
  function cyber(hex, tier) {
    var c = hx(hex);
    var hls = rgbToHls(c[0], c[1], c[2]);
    var r = CYBER_TIERS[tier] || CYBER_TIERS.bright;
    /* 无彩例外（sMin）：S 低于门限的母色（灰/近灰）不承载色相信号，
       不能跟着 bright 一起被拉到 L.74——否则 unscanned #8D8D8D 会成为整张表最亮的色，
       语义从「最弱的未扫描」翻成「最强的待处理」。色相即信号，无色相者不进信号带：原样返回。 */
    if (r.sMin && hls[2] < r.sMin) return rh(c);
    var s = clamp(hls[2] * r.sMul, 0, 1);
    var l = clamp(hls[1] * (1 - r.lBlend) + r.lTarget * r.lBlend, 0, r.lMax);
    return rh(hlsToRgb(hls[0], l, s));
  }

  /* 素笺宣纸派生档（2026-12-29）：与 cyber() 同构，锁 H 不动、降 S、压 L，
     并按档位目标对比度自适应迭代，保证任意色相在纸底 / 反白上均达 WCAG AA。
       ink  = 语义文字 / Label / 六要素（对纸底 ≥ 6.0，使 16% 叠底胶囊仍 ≥ 4.5）
       seal = 状态 / 模块 / 场景 / 状态条实色（对反白 --on-highlight ≥ 4.6）
       wash = 模块组 / 表头 / 结构（对纸底 ≥ 3.0）
     目标底色取自素笺纸色板常量；输入只借商务黑 :root 真源，不另写主题色。 */
  var SUJIAN_TIERS = {
    /* 三档强度严格递减：seal(一档 状态/模块/场景) 最饱和最深 > ink(二档 六要素/Label)
       > wash(三档 模块组/结构)。wash 明显降饱和退后，避免实色条比六要素胶囊更跳。 */
    ink:  { sMul: 0.64, lBlend: 0.75, lTarget: 0.35, lMax: 0.42, bg: "#F9F4E4", minCR: 6.0 },
    seal: { sMul: 0.78, lBlend: 0.80, lTarget: 0.30, lMax: 0.40, bg: "#FBF7EC", minCR: 4.6 },
    wash: { sMul: 0.36, lBlend: 0.60, lTarget: 0.47, lMax: 0.54, bg: "#F9F4E4", minCR: 3.0 }
  };
  function relLum(rgb) {
    var a = rgb.map(function (v) {
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2];
  }
  function contrast(rgb1, rgb2) {
    var a = relLum(rgb1), b = relLum(rgb2);
    return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  }
  function sujian(hex, tier) {
    var c = hx(hex);
    var hls = rgbToHls(c[0], c[1], c[2]);
    var r = SUJIAN_TIERS[tier] || SUJIAN_TIERS.ink;
    var s = clamp(hls[2] * r.sMul, 0, 1);
    var l = clamp(hls[1] * (1 - r.lBlend) + r.lTarget * r.lBlend, 0, r.lMax);
    var bg = hx(r.bg);
    while (l > 0.06 && contrast(hlsToRgb(hls[0], l, s), bg) < r.minCR) l -= 0.005;
    return rh(hlsToRgb(hls[0], l, s));
  }

  /* §C72 表头 / Notes / Last Scan 强调色派生档（2026-12-29；§C74 赛博恢复调用）：
     锁 H 不动、降 S、压 L 到深色底带，使表头底可来自强调色母色，而非手写灰底；
     tier 3 柔底生效（≤0.28），tier 2 深底备用。
     §C74 定稿：商务黑枪色 #55616C 与素笺磨砂黄 #CBBE79 走固定例外色；
     赛博青绿 #4EF5C0 → headerAccent(色, 3) = #2d6251 + #F2E6C8（CR 5.69）。 */
  var HEADER_ACCENT_TIERS = {
    2: { sMul: 0.55, lBlend: 0.85, lTarget: 0.18, lMax: 0.22 },
    3: { sMul: 0.42, lBlend: 0.85, lTarget: 0.24, lMax: 0.28 }
  };
  function headerAccent(hex, tier) {
    var c = hx(hex);
    var hls = rgbToHls(c[0], c[1], c[2]);
    var r = HEADER_ACCENT_TIERS[tier] || HEADER_ACCENT_TIERS[2];
    var s = clamp(hls[2] * r.sMul, 0, 1);
    var l = clamp(hls[1] * (1 - r.lBlend) + r.lTarget * r.lBlend, 0, r.lMax);
    return rh(hlsToRgb(hls[0], l, s));
  }

  /* §C78（2026-12-30）：原先导出的 S_CYB / L_CYB / L_CYB_MAX 三个全局常量已随三档重定废弃。
     它们只服务「bright 走相对提亮 min(L+.08, .78)」那条旧分支，而该分支已被 per-tier 系数
     完全取代，公式里再没人读。留着导出会让后来者误以为亮度上限还能单独调——要调请直接改
     CYBER_TIERS 的 lTarget / lMax。 */
  var ColorDerive = {
    S_BIZ: S_BIZ, L_BIZ: L_BIZ, S_FRO: S_FRO, L_FRO: L_FRO,
    CYBER_TIERS: CYBER_TIERS,
    SUJIAN_TIERS: SUJIAN_TIERS, HEADER_ACCENT_TIERS: HEADER_ACCENT_TIERS,
    business: business,
    frosted: frosted,
    cyber: cyber,
    sujian: sujian,
    headerAccent: headerAccent
  };

  // 浏览器：挂到 window；Node(校验脚本)：挂到 module.exports
  if (typeof module !== "undefined" && module.exports) {
    module.exports = ColorDerive;
  } else {
    global.ColorDerive = ColorDerive;
  }
})(typeof window !== "undefined" ? window : this);
