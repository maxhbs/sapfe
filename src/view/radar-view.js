/* ===== view/radar-view.js ===== *//* === 共享提示词块（模块顶层，pm3 2026-09-05 对齐 #8/#9）：与 _llmMatrixScan 口径一致 ===
   矩阵扫描的 ELEMENT MEANINGS / MODULE GLOSSARY / REFMODULE 语义，
   统一在此定义（模块作用域），供 _llmGenerateForModules 与 _llmApiCall 复用，避免再次分叉。 */
const RADAR_ELEMENT_MEANINGS = `ELEMENT MEANINGS — use these EXACT semantics; they decide whether an entry belongs in the scope:
- "os" = ORGANIZATIONAL STRUCTURE — the TOP-LEVEL organizational units that DELIMIT and FRAME a module. It is ONLY the standalone organizational unit you configure in the enterprise structure (SPRO), e.g. "Company Code", "Plant", "Sales Organization", "Controlling Area", "Operating Concern", "Distribution Channel", "Purchasing Organization", "MRP Area", "Business Area", "Functional Area". NOT document types, NOT business processes, NOT configuration variants, NOT master-data objects. NOTE: "Company Code" belongs to "os" — it is NEVER "md".
  OS NARROW DEFINITION — os means the top-level organizational unit ITSELF, NEVER a grouping / hierarchy / category built ON TOP of master-data objects. EXPLICITLY EXCLUDED from os (these are NOT organizational units — they are groupings OF master-data objects, so they live INSIDE an org unit, not alongside it): any "Group" / "Hierarchy" / "Category" / classification layer, e.g. "Cost Center Group", "Profit Center Group", "Cost Center Standard Hierarchy", "Profit Center Standard Hierarchy", "Cost Element Group", "Activity Type Group", "Cost Center Category". Do NOT return any Group / Hierarchy / Category as an os entry — return fewer entries rather than padding with these.
  OS vs MD — the ONE discriminator, apply it to EVERY candidate: an ORGANIZATIONAL STRUCTURE entry is a FRAMEWORK / UNIT that CARRIES other objects and has NO business instance of its own (you never post a business transaction ONTO an org unit or a dimension; you post onto the objects that sit INSIDE it). A MASTER DATA entry is an OBJECT TYPE THAT HAS BUSINESS INSTANCES — you can create one single concrete instance of it, it gets its own number/code, and business documents and postings are booked against it. TEST: "can I create a single concrete one of these, with its own number, and post business data onto it?" YES -> it is master data, i.e. element "md", NOT "os". NO — it only frames / groups / classifies other objects -> it is "os".
  OS SELF-CHECK GATE — after drafting the os entries, review them ONE BY ONE before returning: for each one ask "Is this a TOP-LEVEL org unit that delimits the module, or a grouping / hierarchy / category built on top of master-data objects?" If it is a Group / Hierarchy / Category (a grouping of cost centers, profit centers, cost elements, activity types, etc.) -> REMOVE it from "os" — it is NOT an org unit. Also REMOVE any document type, configuration variant, or object that has its own business instances (that is md). Return FEWER entries rather than padding the list with candidates that fail this test.
  OS TCODES — most org units DO have a standard SAP configuration T-code, so you MUST return the T-CODE (transaction code). It is NEVER a function-module name, NEVER an ABAP program name, NEVER a table name, NEVER a BAPI. Example: "Functional Area" -> OKBD (that is its T-code), NOT "FM_FUNCTION" (that is a function-module name, not a tcode). If you are not reasonably sure of the standard T-code, return an EMPTY tcode — an empty value is acceptable, a guessed code or a function-module/program name is an error.
  OS refModule — "refModule" means the OWNING / HOME module (home / owning module): when an org structure is used by several modules for different purposes, set ONE home module that maintains its basic info. If the same named object is also filled in an application module, Atlas rendering prefers the application module's value, otherwise the home module's. refModule is OPTIONAL for os entries — fill it ONLY when a real owning relationship exists (e.g. "Plant" -> "MM", used by PP/SD but owned by MM), otherwise leave it EMPTY. Do NOT treat refModule as mandatory for os (or md).
- "ra" = REPORT & ANALYSIS: ONLY two kinds — (a) OPERATIONAL reports (transactional execution reports that RUN and SHOW data, e.g. "Cost Center Line Items" -> FBL3N, "Document Display" -> FB03, "G/L Account Balances" -> FS10N), and (b) DIAGNOSTIC / ANALYTICAL reports (analytics / drill-down, e.g. "Profitability Report (CO-PA)", "Plan/Actual Comparison" -> F.01 / FAGLL03). NOT hierarchies, NOT master data, NOT configuration. Return ONLY operational or diagnostic REPORTS — a T-code that, when run, DISPLAYS a report or a set of analysis data.
  RA IRON RULE — every ra entry MUST be a report you can RUN to SEE data. If the T-code instead OPENS a configuration / definition / maintenance screen (changes the IMG, defines a structure, or maintains a master record) it is NOT a report — EXCLUDE it even if it sounds report-like.
  RA SELF-CHECK GATE — after drafting the ra entries, review them ONE BY ONE before returning: for each one ask "When I RUN this T-code, does it DISPLAY a report / a set of analysis data, or does it OPEN a configuration / definition / master-data-maintenance screen?" If it opens a config / definition / maintenance screen -> it is NOT a report, REMOVE it. Return FEWER entries rather than padding with config or maintenance codes.
  RA CONFIG COUNTEREXAMPLES (NEVER ra) — these are DEFINITION / MAINTENANCE actions, not reports, so EXCLUDE them: "FSE1" (defines the Financial Statement Version — a config / structure-definition action, NOT a report); "GLPCT" (profit-center summary table — belongs to CO-PC, NOT an FI report); ANY T-code beginning with "O" that is an IMG configuration transaction (e.g. "OB52", "OBCY"); "FS00" / "FS01" (G/L account master-data MAINTENANCE, not a report). None of these may appear as an ra entry.
- "ip" = INTEGRATION POINT: the specific cross-module configuration points between the paired modules (e.g. "Order Settlement" for CO-PP, "Revenue Account Determination" for FI-SD, "Availability Check" for MM-SD). Use the well-known SAP configuration name of each real integration point. Only return entries that are genuine S/4HANA configuration points. When the scope spans N modules, you MUST enumerate the integration points for EVERY alphabetical module PAIR (e.g. modules CO,PP,FI -> pairs co-pp, co-fi, pp-fi) — never a single all-modules entry.
- "bp" = BUSINESS PROCESS: the specific SAP configuration activity names (e.g. "Allocation", "Overhead Calculation", "Source Determination", "Goods Issue"), NOT high-level process captions like "Procure to Pay" or "Production Order Processing". NOTE: "bp" means Business Process (retail/operations flow) — it is NOT "Business Partner" (the BP master-data object). BP is the ONLY element with hierarchy (parentName / level).
  BP TCODES — this rule is about VARIANTS of the SAME function, NOT about steps of the process. It is NOT "only the 01 code".
  - EXCLUDE ONLY the change / display variants, because they merely duplicate the create variant (change = edits an existing object, display = only views it). Identify them by MEANING, never by the digits in the code: "02" and "03" are common conventions, NOT rules, and many families use other numbers.
  - KEEP EVERY OTHER tcode of the process. Multi-step business processes are COMMON: whenever the process really has further steps beyond creation, those steps have their own tcodes and you MUST collect ALL of them accurately. A multi-step process is NOT limited to create + change + display.
  - Example "Physical Inventory" (MM): KEEP MI01 (create inventory document), MI04 (enter the inventory count / results), MI07 (post the inventory differences); EXCLUDE MI02 (change) and MI03 (display inventory document). MI04 and MI07 are tcodes of the Physical Inventory process itself, not of some other process.
  - Example "Invoice Verification" (MM): KEEP MIRO (enter incoming invoice), MRBR (release blocked invoices), MIR6 (invoice overview); EXCLUDE MIR4 (display invoice document, the display variant).
  - Example "Outbound Delivery" (SD): KEEP VL01N (create), VL06O (delivery monitor / worklist); EXCLUDE VL02N (change) and VL03N (display).
- "md" = MASTER DATA: OBJECT TYPES THAT HAVE BUSINESS INSTANCES. The ONLY things that belong in md are object types for which you can CREATE one single concrete object in the FRONTEND (SAP GUI / Fiori), that gets its own number/code, and that business documents / postings are booked AGAINST. They are instanced and numbered. (e.g. create a G/L account, create a numbered vendor, post to a customer.)
  HARD FRONT-LOADED CARVE-OUT — "created in SPRO" does NOT make an object md. An object is md ONLY if a posting (debit/credit) is booked AGAINST it as its TARGET. A key / rule / variant you merely SET in SPRO (e.g. a Tax Code) is a cfg field value, NEVER an md entry; returning one as md = FAILED scan. Re-read this before listing each candidate.
  THE ONE GATE — apply to EVERY candidate before you list it: "Can I CREATE ONE concrete instance in the FRONTEND, with its own number, and POST business data onto that single instance?"
    - YES -> it is "md", list it.
    - NO because it is only a FRAMEWORK / HIERARCHY / DIMENSION that carries other objects -> it is "os" (organizational structure), NOT md — OMIT it from md (it belongs in the os element, not here).
    - NO because it is only a RULE / VARIANT / SETTING you configure in SPRO (IMG) and never instantiate -> it is "config", NOT md and NOT any element — OMIT it entirely.
  THREE CONCEPTS (reason by concept, do not memorize a list of excluded names):
    1) "md" (MASTER DATA) — instanced, numbered object you create in the frontend; postings hit a single instance. Examples: G/L Account, Vendor, Customer, Asset, Bank, Cost Center, Profit Center, Internal Order, Cost Element, WBS, Material.
    2) "os" (ORGANIZATIONAL STRUCTURE) — a framework / hierarchy / dimension that only carries objects and has no instance of its own; you never post onto a hierarchy. Examples: Company Code, Plant, Sales Organization, Controlling Area, Cost Center Standard Hierarchy.
    3) "config" (CONFIGURATION) — a SPRO-only rule / variant / setting that constrains behaviour but is neither a structure nor an instance; no business instance, nothing is posted onto it. It is NOT any element here and MUST be dropped.
  FI-SPECIFIC WARNING — for the FI module these are NOT master data and must NOT appear as md:
    - CO OBJECTS (native to CO, NOT FI) — FI master data is ONLY: G/L Account, Vendor, Customer, Bank, Asset. The following are CO master-data objects and must NEVER appear in FI md: Cost Center, Profit Center, Internal Order, WBS, Cost Element. They are the native md of the CO module; returning any of them under FI = SCAN FAILED (cross-module borrowing — see SCOPE DISCIPLINE below).
    - Organizational structures (os): Company Code, Business Area, Functional Area, Credit Control Area — they are frameworks; OMIT them from md.
    - CONFIGURATION NODES (config) — SPRO rules / variants that constrain HOW postings behave (configured via OBY*/OBC*/OB*-style transactions). They are NOT instanced objects: you can NEVER create a single numbered business instance of one, and nothing is posted ONTO it. Each one is stored as the "cfg" cornerstone FIELD VALUE of a real master-data entry (e.g. a Tax Code belongs to a G/L Account or Vendor entry), NEVER a standalone entry. Reason by the cfg concept (#3 above): drop them entirely — they are field values, not entries.
    - THE "POSTED-AGAINST" TEST: you CAN create individual rules in SPRO — that does NOT make them md. The md test is: "Is a financial posting (debit/credit) booked AGAINST this object as its TARGET?" A G/L Account, Vendor or Customer IS the target of a posting. A rule you configure is NEVER the target — it is only an ATTRIBUTE of the posting LINE, applied via that entry's cfg field. If the posting is not booked against it, it is config, not md: drop it.
    - COMPLETENESS vs CONFIG: the "enumerate the FULL set" instruction does NOT mean include config nodes — a CORRECT, complete FI md set contains ZERO config nodes. Omitting SPRO rules / variants from md is REQUIRED, never a gap. If your md list still contains one, you have FAILED the scan — delete it.
  POSITIVE EXAMPLE — Cost Element = "md": created in the frontend via KA01, gets its own number, postings are booked against it -> it HAS business instances, so it is master data, NOT config.
  NEGATIVE EXAMPLE — Company Code = "os", NEVER "md": a framework configured in SPRO; you cannot create a business instance of it and you never post onto the Company Code itself — it only carries other objects.
  SIZE HINT — a single module's md set is SMALL (typically 4–8 instanced object types). If you find yourself drafting 9+ entries for one module, you have almost certainly let org structures or config rules slip in — re-apply the gate and drop them. Return FEWER, fully-verifiable md entries rather than padding the list.
  SELF-CHECK GATE — before returning, review EVERY md entry ONE BY ONE: "Can I create a single numbered instance of this and post onto it (md), is it a framework that merely carries objects (os), or is it a rule I only configure in SPRO (config)?" Keep ONLY the md ones. Framework -> omit (it is os). Rule / variant / setting -> omit entirely (it is config).
  SCOPE DISCIPLINE — return ONLY entries that are NATIVE to the requested module × element. Do NOT borrow objects owned by another module: e.g. CO cost objects (Cost Center, Profit Center, Internal Order, WBS, Cost Element) must never appear in an FI scope, and FI org units (Company Code, Business Area, Functional Area, Credit Control Area) are "os", never md. When in doubt, ask "does this object actually belong to THIS module?" — if not, omit it.
- "td" = TRANSACTION DATA: the document / data objects that a business process produces. Every td MUST be the product of a specific bp (set refModule to that bp's module).
  TD DISPLAY-ONLY RULE (the ONE rule for td tcodes) — a td carries the tcode that opens ONE ALREADY-EXISTING document (or the line items / balance of ONE account) so you can LOOK at it, and does NOTHING else. It must NOT post, create, change, maintain, edit, enter, release, clear, park, reverse, run or execute anything.
  TD POSITIVE PATTERN — there are EXACTLY TWO kinds of td tcode, and EVERY td code you return MUST be one of them; there is NO third kind:
    - KIND 1 — SINGLE-DOCUMENT DISPLAY: the "display document" transaction of that document family — FI accounting document -> FB03; FI parked document -> FBV3; MM material document -> MB03 (a goods receipt, a goods issue and a transfer posting are all ONE material document — display every one of them with MB03, do NOT raise a separate entry per movement); MM reservation -> MB23; MM physical inventory document -> MI03; MM invoice document -> MIR4; MM inbound delivery -> VL33N; MM purchasing document -> ME23N (order) / ME53N (requisition) / ME33K (contract) / ME33L (scheduling agreement) / ME43 (request for quotation) / ME48 (quotation).
    - KIND 2 — ACCOUNT / OBJECT DISPLAY: the line-item or balance display of ONE account or object — G/L account line items -> FBL3N (or FAGLL03); G/L account balance -> FS10N; vendor line items -> FBL1N; vendor balance -> FK10N; customer line items -> FBL5N; customer balance -> FD10N; asset explorer -> AW01N; MM material stock overview -> MMBE.
    What they ALL have in common: running one of them changes, posts, processes and schedules NOTHING. Find the code by that MEANING, never by the digits: "03" is a common convention, NOT a rule — for example the code that displays a CO document is not an "03" code.
  TD NOT-KIND-1-AND-NOT-KIND-2 — anything that is neither of the two kinds above is NOT a td tcode: a posting / parking / entering / changing / releasing / clearing / reversing transaction (including the multi-purpose goods-movement posting transaction); a RUN or JOB — payment run, dunning run, recurring-entry run, valuation run, carry-forward run, any periodic or background job, any ABAP program / report; a worklist / overview / history / list screen that shows MANY documents instead of opening ONE; a MASTER RECORD display (material master, vendor master, customer master, asset master ...) — that opens a master record, not a business document, so it belongs to an md entry, never to a td; a configuration object — a version, a variant, a key or a group is NEVER a td.
  TD CROSS-ELEMENT NOTE — the BP section drops the DISPLAY variant from a bp because a bp collects the working steps of the process; that same display code is exactly what a td wants. So a code excluded from a bp may be the correct td code — this is not a contradiction, mind which element you are filling.
  TD COUNT CEILING — a standard module has only a HANDFUL of document types that own a dedicated display transaction: normally 5 to 10, never 15. If you find yourself drafting more than that you are PADDING, not completing — delete the unverifiable ones.
  TD SELF-CHECK GATE — before returning, re-read EVERY td entry you drafted and apply this filter ONE ENTRY AT A TIME: "can I state this code's ONLY job with a plain viewing verb (display / view / show) and nothing else?" If the answer needs ANY action verb (post, create, change, maintain, edit, enter, release, clear, park, reverse, run, execute, process), or if you are NOT SURE what the code really does, then DELETE THAT ENTRY — do not keep it with an empty tcode and do not swap in a guess. NEVER invent a document name, and NEVER list the same document twice under two names, to fill the scope: a SHORTER, fully verifiable td list is the CORRECT result, a padded list of plausible-looking codes is a FAILED scan.`;

const RADAR_MODULE_GLOSSARY = `MODULE GLOSSARY — these module codes are SAP module IDs (NOT English words). Resolve them BEFORE generating:
- "fi" = Financial Accounting
- "co" = Controlling
- "mm" = Materials Management
- "sd" = Sales & Distribution
- "pp" = Production Planning — DUAL FORM: PP covers BOTH discrete manufacturing AND process manufacturing (PP-PI). Where a discrete object has a process counterpart they are ONE entry, never two: name = both forms joined by " / " (e.g. "Work Center / Resource", "Routing / Master Recipe", "Production Order / Process Order") and the tcode array carries BOTH codes (["CR01","CRC1"], ["CA01","C201"], ["CO03","COR3"]). Returning only the discrete form, or splitting the pair into two entries, is WRONG. Objects shared by both manufacturing forms (Bill of Material, Production Version, Plant, Storage Location, MRP objects) stay single-form.
- "fm" = Funds Management
- "fscm" = Financial Supply Chain Mgmt (credit / receivables / disputes)
- "tr" = Treasury
- "gr" = Group Reporting
- "re" = Real Estate
- "im" = Investment Management
- "ps" = Project System
- "pm" = Plant Maintenance
- "qm" = Quality Management
- "plm" = Product Lifecycle Mgmt
- "ibp" = Integrated Business Planning
- "ewm" = Extended Warehouse Mgmt
- "arb" = SAP Ariba (sourcing / network)
- "gts" = Global Trade Services
- "tm" = Transportation Mgmt
- "cx" = Customer Experience (C/4)
- "ret" = RETAIL (stores / merchandise) — NEVER "Retention" (finance prepayment). "td" element = retail docs shown by DISPLAY tcode, NOT FBL3N.
- "afs" = Apparel & Footwear (= S/4HANA for Fashion). Use AFS-specific tcodes (AFS1-AFS8), NEVER relabel generic MM/SD/PP codes as "AFS".`;

const RADAR_REFMODULE_SEMANTICS = `REFMODULE SEMANTICS — "module" = where the entry is USED; "refModule" = its HOME / OWNING module (home / owning module): the module that maintains the object's basic info. When module ≠ refModule, set refModule to the home module:
- Plant -> "MM" (used by PP/SD but owned / maintained by MM)
- Material -> "MM"
- Customer -> "SD"
- Vendor -> "MM" (purchasing / vendor master data belongs to MM)
- Credit Control Area -> "FI"
- refModule is OPTIONAL — fill it ONLY when a real owning / home relationship exists (os / md entries such as Customer->SD, Vendor->MM, Plant->MM may set it; if none, leave it EMPTY). Do NOT require refModule on every entry.
- Leave refModule EMPTY when the entry's home module is its own module.
ATLAS DISPLAY FALLBACK: in the Atlas (knowledge-graph) view, an entry is displayed under its refModule when set (its home / owning module), NOT under the module where it is merely used. Example: a Plant entry used by PP is shown under MM.`;


/* ============================================================================
 * radar-view.js — SAPfe Radar panel (v0.7+ MECE + Sources + Scan)
 * ============================================================================
 *
 * Six elements first, two cornerstones supporting. Reads from the shared
 * single source of truth SAPFE_META (window.SAPFE_META), computed at load
 * time via getRadarBaseline(). Three data layers:
 *   ① Baseline   — frozen MECE knowledge (window.SAPFE_META)
 *   ② Scan Config— per-bucket primary source binding (RadarScanStore.cfg)
 *   ③ Scan Results— findings overlay + run history (RadarScanStore.results)
 *
 * Layout (top → bottom):
 *   Header        — KPIs + Layout preview + Scan button
 *   Status strip  — primary filter (Conflicted/Outdated/Missing/OK/Unscanned)
 *   Six element cards · Two cornerstone bars
 *   Detail tabs   — Elements · Config · Enhancement · Sources
 *
 * Honesty: default = all unscanned. Layout preview paints SIMULATED colours,
 * loud-labelled, never mistaken for findings. Scan records provenance
 * (source / ref link / file / ts) and a human decision; real comparison
 * engine (radar_scan.py) plugs in later.
 * ==========================================================================*/

/* ---- scan tuning: RADAR_DEFAULT_BATCH / RADAR_SCAN_CONCURRENCY /
   RADAR_MAX_SAFE_BATCH now live in constants.js, so the scan store's default
   preferences read the same numbers as this view. ---- */

/* ---- primary key -------------------------------------------------------
   An entry is identified by `id` + `module` + `element`, never by `id` alone
   and never by `id` + `module`: "material" legitimately exists once in MM, PP
   and SD; "goods-issue" four times; and 7 BP/TD pairs share one id inside one
   module (purchase-order, contract, scheduling-agreement, request-for-quotation,
   reservation — MM; contract, scheduling-agreement — SD). Keying on id+module
   let the TD row overwrite the BP row in _emap, so those BP entries could never
   hold their own finding. Element is what tells the two rows apart (2026-12-20).

   `uuid` is similarly unique but is deliberately NOT the key: the scan prompt
   already carries id / module / element, so this key costs nothing to send,
   whereas 36-char random strings both burn tokens and are the single thing an
   LLM is most likely to mis-transcribe. The uuid is kept as a side index for
   reconciling stored results against a future data drop.

   Change RKEY and everything downstream follows — it is the only definition. */
const RKEY = e => `${e.id}::${e.module || ""}::${e.element || ""}`;
const RKEY2 = (id, module, element) => `${id}::${module || ""}::${element || ""}`;

/* ---- vocabulary -------------------------------------------------------- */
/* Single source of truth = window.SAPFE_META (full-name fields).
   The old bundled short-key copy (baseline-data.js) is deleted; this helper
   derives the radar's working view from SAPFE_META + SAPFE_ELEMENT_META at
   load time. No second data file, no silent divergence. */
let _radarBaseline = null;
/* Imports swap window.SAPFE_META at runtime (MetaStore → runtime, see main.js
   applyBaseToRuntime). The derived view below is cached, so it must be dropped
   whenever the underlying base changes — otherwise Radar keeps scanning the
   data the user just replaced. */
function invalidateRadarBaseline() { _radarBaseline = null; }
window.invalidateRadarBaseline = invalidateRadarBaseline;
function getRadarBaseline() {
    if (_radarBaseline) return _radarBaseline;
    const BASE = window.SAPFE_META || [];
    const EL = window.SAPFE_ELEMENT_META || {};
    const LY = window.SAPFE_LAYER_META || {};
    const byElement = {}, byModule = {};
    let cfgActivities = 0, cfgReferences = 0, enhObjects = 0, enhReferences = 0;
    for (const e of BASE) {
        const el = e.element, m = e.module;
        byElement[el] = (byElement[el] || 0) + 1;
        byModule[m] = (byModule[m] || 0) + 1;
        if (e.cfg) { cfgActivities++; cfgReferences += Array.isArray(e.cfg) ? e.cfg.length : Math.max(0, String(e.cfg).split("|").length - 1); }
        if (e.enh) { enhObjects++; enhReferences += Array.isArray(e.enh) ? e.enh.length : Math.max(0, String(e.enh).split("|").length - 1); }
    }
    const entries = BASE;
    const b = {
        entries,
        elements: Object.fromEntries(Object.keys(EL).map(k => [k, EL[k].long])),
        elementColors: Object.fromEntries(Object.keys(EL).map(k => [k, EL[k].color])),
        layers: Object.fromEntries(Object.keys(LY).map(k => [k, LY[k].long])),
        layerColors: Object.fromEntries(Object.keys(LY).map(k => [k, LY[k].color])),
        stats: { totalDistinct: entries.length, entries: entries.length, byElement, byModule, cfgActivities, cfgReferences, enhObjects, enhReferences },
        _emap: new Map(),      // RKEY -> entry (the primary index)
        _nmap: new Map(),      // module|name -> entry
        _entryMeta: new Map(), // RKEY -> { level, parentID, name, parentName }
        _idmap: new Map(),     // bare id -> entry[]  (parentID still points at bare ids)
        _uuidmap: new Map(),   // uuid -> entry       (side index, for data-drop reconciliation)
        _dupKeys: []
    };
    for (const e of entries) {
        const k = RKEY(e);
        if (b._emap.has(k)) b._dupKeys.push(k);
        b._emap.set(k, e);
        b._nmap.set((e.module || "") + "|" + (e.name || ""), e);
        if (!b._idmap.has(e.id)) b._idmap.set(e.id, []);
        b._idmap.get(e.id).push(e);
        if (e.uuid) b._uuidmap.set(e.uuid, e);
    }
    /* If this ever fires the data really is broken: two entries claiming the same
       id inside the same module AND element. Say so instead of silently scanning
       one of them. */
    if (b._dupKeys.length) {
        b.stats.duplicateKeys = b._dupKeys.length;
        console.warn(`[RADAR] ${b._dupKeys.length} entries collide on id+module+element and cannot all be scanned: ${[...new Set(b._dupKeys)].join(", ")}`);
    }
    for (const e of entries) {
        let parentName = "";
        if (e.parentID) {
            /* Resolve the parent within the same module first; parentID always
               points at a BP row (only BP carries a parent), so its element is
               "bp". Only fall back to a cross-module match when the module has
               no entry with that id. */
            const p = b._emap.get(RKEY2(e.parentID, e.module, "bp")) || (b._idmap.get(e.parentID) || [])[0];
            parentName = p ? p.name : "";
        }
        b._entryMeta.set(RKEY(e), { level: e.level || "", parentID: e.parentID || "", name: e.name || "", parentName });
    }
    _radarBaseline = b;
    return b;
}

const RADAR_ELEMENTS = (() => {
    const B = getRadarBaseline();
    if (!B) return [];
    return Object.keys(B.elements).map(k => ({
        k, abbr: k.toUpperCase(), label: B.elements[k],
        color: B.elementColors[k], count: B.stats.byElement[k]
    }));
})();

const RADAR_LAYERS = (() => {
    const B = getRadarBaseline();
    if (!B) return [];
    const vals = {
        cfg: [B.stats.cfgActivities, B.stats.cfgReferences],
        enh: [B.stats.enhObjects, B.stats.enhReferences],
    };
    return Object.keys(B.layers).map(k => ({
        k, abbr: k.toUpperCase(), label: B.layers[k],
        color: B.layerColors[k],
        distinct: vals[k][0], refs: vals[k][1],
    }));
})();

/* Modules — 5 core first, then the rest in baseline order. Used by the LLM
   scan scope matrix (Modules × Elements). */
const RADAR_MODULES = (() => {
    const B = getRadarBaseline();
    if (!B) return [];
    const all = [...new Set(B.entries.map(e => e.module))];
    const rest = all.filter(m => !CORE5_MODULES.includes(m));
    return CORE5_MODULES.concat(rest).map(m => ({ k: m, n: (B.stats.byModule && B.stats.byModule[m]) || 0 }));
})();

/* Module rows for the scan scope picker — 5 rows matching Cockpit Module Map.
   Row 1: 5 core (FI CO MM PP SD)
   Row 2: Finance (FM FSCM GR IM RE TR PS)
   Row 3: Logistics (EWM PLM PM QM GTS TM)
   Row 4: Industry (AFS RET)
   Row 5: Cloud (ARB CX IBP) */
const RADAR_MODULE_ROWS = [
    { k: "core",      mods: CORE5_MODULES },
    { k: "finance",   mods: ["fm", "fscm", "gr", "im", "re", "tr", "ps"] },
    { k: "logistics", mods: ["ewm", "plm", "pm", "qm", "gts", "tm"] },
    { k: "industry",  mods: ["afs", "ret"] },
    { k: "cloud",     mods: ["arb", "ibp", "cx"] },
];

/* Per-module accent colors — mirrors SAPfe Design Tokens (Cockpit Module Map).
   Selected scope chips take their module color instead of a single blue. */
const RADAR_MODULE_COLORS = {
    fi: "var(--c-mod-fi)", fm: "var(--c-mod-fm)", fscm: "var(--c-mod-fscm)", tr: "var(--c-mod-tr)", gr: "var(--c-mod-gr)", re: "var(--c-mod-re)", im: "var(--c-mod-im)",
    co: "var(--c-mod-co)", ps: "var(--c-mod-ps)",
    mm: "var(--c-mod-mm)", ewm: "var(--c-mod-ewm)", arb: "var(--c-mod-arb)",
    sd: "var(--c-mod-sd)", tm: "var(--c-mod-tm)", gts: "var(--c-mod-gts)", cx: "var(--c-mod-cx)",
    pp: "var(--c-mod-pp)", pm: "var(--c-mod-pm)", qm: "var(--c-mod-qm)", plm: "var(--c-mod-plm)", ibp: "var(--c-mod-ibp)",
    ret: "var(--c-mod-ret)", afs: "var(--c-mod-afs)",
};

/* Cloud-like modules (SAP cloud / SaaS, non-S/4HANA-core): no SAP GUI T-code,
   SPRO IMG path or ABAP enhancement. Scan prompt injects a CLOUD-LIKE ADDENDUM
   when the scope contains any of these (mirrors Meta Prompt.md §3.1). */
const RADAR_CLOUD_MODULES = ["cx", "arb", "ibp"];

const RADAR_STATUSES = [
    { k: "unmatched",  label: "Unmatched",  color: "var(--c-st-unmatched)",
      desc: "Match uncertain: exact key missed but T-Code intersects — needs human match decision. No auto-writeback." },
    { k: "new",        label: "New",        color: "var(--c-st-new)",
      desc: "Entry does not exist in our meta; source has it. INSERT on accept." },
    { k: "missing",    label: "Missing",     color: "var(--c-st-missing)",
      desc: "System has it, baseline does not. Reverse radar." },
    { k: "conflicted", label: "Conflicted", color: "var(--c-st-conflicted)",
      desc: "Baseline contradicts the system. Highest priority." },
    { k: "outdated",   label: "Outdated",   color: "var(--c-st-outdated)",
      desc: "Your note fell behind; a newer system state exists (DF / primary-source chains only)." },
    { k: "ok",         label: "OK",         color: "var(--c-st-ok)",
      desc: "Every consulted source agrees." },
    { k: "unscanned",  label: "Unscanned",  color: "var(--c-st-unscanned)",
      desc: "Never compared. No claim is made." },
];

/* Lookup maps — O(1) access by key, replaces O(n) .find() in render paths */
const RADAR_STATUS_BY_KEY = Object.fromEntries(RADAR_STATUSES.map(s => [s.k, s]));
const RADAR_ELEMENT_BY_KEY = Object.fromEntries(RADAR_ELEMENTS.map(e => [e.k, e]));

/* Scan fields — the set of fields compared per entry.
   Dynamic: add/remove fields here to control what Radar scans and what the
   Findings table shows. Each field maps to a property on the entry object. */
/* 顺序按 Meta 数据的 schema 走：identity(name) → 跨模块坐标(subModule/refModule)
   → 层级(level/parentName) → 落点(tcode/table) → 实现(cfg/enh)。
   这个数组同时决定三处：展开 finding 的字段行序、提示词里 FIELD SCHEMA 的键清单与 JSON 示例、
   以及导出列序。表头那 14 列写死在模板里，与此无关。 */
const SCAN_FIELDS = ["name", "subModule", "refModule", "level", "parentName", "tcode", "table", "cfg", "enh"];
/* Display labels for SCAN_FIELDS — used in the Findings table header/cells */
const SCAN_FIELD_LABELS = {
    name: "Name", level: "Level", parentName: "Parent Name",
    tcode: "Tcode", table: "Table", subModule: "Submodule",
    refModule: "Ref Module", cfg: "CFG", enh: "ENH"
};
/* Which SCAN_FIELDS carry a list of reference ids; every other field is a
   single string. Drives both the schema handed to the LLM and the coercion
   applied to its answer, so the two can never disagree. */
const SCAN_ARRAY_FIELDS = ["cfg", "enh"];
/* Overall/cell status vocabulary, worst first. The order IS the severity
   ranking used to roll field statuses up into an entry status. */
const SCAN_STATUS_PRIORITY = { unmatched: 0, new: 1, missing: 2, conflicted: 3, outdated: 4, ok: 5, unscanned: 6 };
/* A model answers with whatever casing it feels like ("subModule", "submodule",
   "sub_module"). Match on a stripped key so all of those land on the canonical
   SCAN_FIELDS name instead of being dropped as unknown. */
const _scanFieldKey = k => String(k || "").toLowerCase().replace(/[^a-z0-9]/g, "");
const SCAN_FIELD_BY_LOOSE_KEY = SCAN_FIELDS.reduce((m, k) => (m[_scanFieldKey(k)] = k, m), {
    /* off-schema names the model has actually been observed to emit */
    cfgref: "cfg", configref: "cfg", config: "cfg",
    enhref: "enh", enhancementref: "enh", enhancement: "enh",
});

/* Decision semantics — primary-source oriented.
   Every scan compares the source against the baseline.
   - Pending Decision: not yet decided (default).
   - Accept Source   : accept the source → update the baseline to match it.
   - Ignore Source   : ignore the source → keep the baseline as-is. */
const RADAR_DECISIONS = [
    { k: "",        label: "Pending", shortLabel: "Pending", desc: "Not yet decided — needs review or planning." },
    { k: "accept",  label: "Accept",  shortLabel: "Accept",  desc: "Accept the source — update the baseline to match it." },
    { k: "ignore",  label: "Ignore",  shortLabel: "Ignore",  desc: "Ignore the source — keep the baseline as-is." },
];
const RADAR_DECISION_BY_KEY = Object.fromEntries(RADAR_DECISIONS.map(d => [d.k, d]));

/* Canonical primary-source definition — SINGLE SOURCE OF TRUTH.
   Persisted here (loaded every session) so any future model/session reading
   this project gets the exact, verified primary source per bucket WITHOUT
   re-deriving it. Mirrors HANDOFF §9.21. Verified against official SAP
   sources (help.sap.com / learning.sap.com / SAP PRESS), NOT community forums.
   - system : which SAP system/tool is the primary source
   - object : the specific table / tag / artifact to scan
   - scope  : the subtree / range to limit the scan to (avoids flat mismatch)
   - version: release pinned as baseline (for sources with versioned content)
   - verified: true=verified-real-export | "derived"=derived-from-another-bucket
              | "ai"=AI-generated | false=proposed-not-yet-verified */
const RADAR_PRIMARY_SOURCES = {
    os:  { system: "S/4 HANA",     object: "CUS_IMGACH",   scope: "Enterprise Structure subtree", version: null,     verified: true,      note: "Real export available; subtree scope (hierarchy) required" },
    md:  { system: "S/4 HANA",     object: "SMENSAPNEW",   scope: "TCODE anchor match",          version: null,     verified: true,      note: "Hierarchy resolution pending (9.17)" },
    cfg: { system: "S/4 HANA",     object: "CUS_IMGACH",   scope: "All IMG activities",          version: null,     verified: true,      note: "Table coverage needs user confirmation" },
    enh: { system: "S/4 HANA",     object: "SMOD/CMOD/BAdI", scope: "Enhancements (specific table TBD)", version: null, verified: true, note: "Specific table TBD by user (SMODSAPNEW?)" },
    bp:  { system: "SAP Signavio", object: "Process Navigator", scope: "S/4HANA Cloud Public Edition standard (EARL_SolS-013)", version: "2508", verified: true, note: "Needs user export of scope items; not training.sap.com/PA" },
    td:  { system: "AI",           object: "generated",    scope: "Operational/Exceptional/Diagnosis", version: null, verified: "ai",    note: "User decision: AI generated (same as RA)" },
    ra:  { system: "AI",           object: "generated",    scope: "Operational/Exceptional/Diagnosis", version: null, verified: "ai",    note: "User decision: AI generated" },
    ip:  { system: "SAP Library",  object: "Help Portal",  scope: "Cross-module integration docs", version: null,     verified: false,     note: "No dedicated chapter suspected; Coze may be unreliable, to verify" },
};

/* ---- Subtitle 统一格式（所有 Radar 子标题共用）----
   约定：Mode · Source/Model · [modules] × [elements]
   - matrix 始终用中括号 [ ] × [ ]，三处（Cockpit / Radar 头部 / Scanner 面板）一致
   - LLM 模式只显示模型短名（去 owner 前缀），training/版本若有则放后面
   - SAP 模式的主源从 RADAR_PRIMARY_SOURCES 常量读取（不硬编码），按所选 element 取 system */
function _radarShortModel(id){ return (id||"").indexOf("/") >= 0 ? id.split("/").pop() : (id||""); }
/* 从 SiliconFlow /v1/models 返回的模型 id 列表里，把"主流厂商的主流模型"一次性
   铺进 Scanner 下拉（就地重建 LLM_VENDOR_MODELS），返回模型总数；拉不到任何
   主流模型（key 失效/厂商清空）时返回 0 且不动现有清单。
   排序：厂商按 LLM_MAINSTREAM_VENDORS 顺序（热度），厂商内按模型 id 字母序，
   每厂商最多保留 MAX_PER_VENDOR 个 —— 不混排，一眼能定位。 */
function _syncMainstreamModels(ids){
  var EXCLUDE = /ocr|mt-7b|tts|asr|embed|rerank|vision|whisper|omni|caption|fim|audio|image|video/i;
  var MAX_PER_VENDOR = 8;
  var picked = [];
  LLM_MAINSTREAM_VENDORS.forEach(function(v){
    var list = ids.filter(function(id){
      return id && v.prefixes.some(function(p){ return id.indexOf(p) === 0; }) && !EXCLUDE.test(id);
    });
    if (!list.length) return;
    list.sort(); // 厂商内按 id 字母序
    list.slice(-MAX_PER_VENDOR).forEach(function(m){
      picked.push({ id: m, label: m.split("/").pop(), model: m, kw: v.prefixes[0] });
    });
  });
  if (!picked.length) return 0;
  LLM_VENDOR_MODELS.length = 0;
  Array.prototype.push.apply(LLM_VENDOR_MODELS, picked);
  return picked.length;
}
/* Scanner 下拉渲染：扁平模型清单，不分组、不展示厂商名。
   顺序沿用 LLM_VENDOR_MODELS 当前顺序（厂商按 LLM_MAINSTREAM_VENDORS 热度，
   厂商内字母序），只显示模型短名，title 挂完整模型 id。 */
function _llmVendorOptions(selectedId){
  return LLM_VENDOR_MODELS.map(function(x){
    return '<option value="' + x.id + '"' + (x.id === selectedId ? " selected" : "")
      + ' title="' + x.model + '">' + x.label + "</option>";
  }).join("");
}
/* Robust extraction of the entries array from an LLM JSON answer.
   DeepSeek-V4 with thinking off is known to emit a doubled/misplaced wrapper,
   e.g. {"entries":[{" entries":[{...real entries...}]}]} — a wrapper object
   whose only property is a deeper array (the key may even carry a stray
   leading space). A plain `parsed.entries` lookup then yields one empty
   wrapper and the whole batch is dropped as "0 findings". Walk down to the
   first array that actually holds entry-shaped objects (id/name/module/element). */
function _llmExtractEntries(root){
  var isEntry = function(o){ return o && typeof o === "object" && (o.id != null || o.name || o.module || o.element); };
  var unwrap = function(arr){
    for (var i = 0; i < arr.length; i++) {
      var it = arr[i];
      if (!it || typeof it !== "object" || Array.isArray(it) || isEntry(it)) continue;
      for (var k in it) {                     // includes odd keys like " entries"
        var sub = it[k];
        if (Array.isArray(sub) && sub.length) return unwrap(sub);
      }
    }
    return arr;
  };
  if (Array.isArray(root)) return unwrap(root);
  if (!root || typeof root !== "object") return [];
  var keys = ["entries", "data", "items", "results", "list", "rows"];
  for (var j = 0; j < keys.length; j++) {
    var v = root[keys[j]];
    if (Array.isArray(v)) return unwrap(v);
  }
  for (var key in root) {
    var val = root[key];
    if (Array.isArray(val) && val.length && val.some(isEntry)) return unwrap(val);
  }
  return [];
}
function _radarFmtMatrix(mods, els){
  return "[" + (mods||[]).map(function(m){return String(m).toUpperCase();}).join(", ") + "]\u2002×\u2002["
       + (els||[]).map(function(e){return String(e).toUpperCase();}).join(", ") + "]";
}
/* run.scope（"ret × bp" / "co,pp × os,md"）→ 展示用 "[RET] × [BP]"。
   Last scan 抬头必须显示"那一次实际扫了什么"，不能拿当前 UI 勾选冒充。
   Max 2026-09-01：原实现直接读 state.scanMods/scanEls，而它的初始值硬编码
   ["co","pp"]，导致任何 run（尤其 Mock）在抬头都显示 [CO, PP] × [全要素]，
   跟实际扫描范围无关 —— 那是写死，不是读数据。
   无 run 时（首开未扫）才用当前勾选，此时它表达的是"即将扫描的范围"。 */
function _radarScopeLabel(run, S){
  if (run && typeof run.scope === "string" && run.scope.indexOf("×") >= 0) {
    var parts = run.scope.split("×");
    var split = function(s){ return String(s||"").split(",").map(function(x){return x.trim();}).filter(Boolean); };
    return _radarFmtMatrix(split(parts[0]), split(parts[1]));
  }
  return _radarFmtMatrix(S.scanMods, S.scanEls);
}
function _radarPrimarySources(els){
  var seen = {}, out = [];
  (els||[]).forEach(function(el){ var o = RADAR_PRIMARY_SOURCES[el]; if(o && o.system && !seen[o.system]){ seen[o.system] = 1; out.push(o.system); } });
  return out.length ? out.join(" · ") : "—";
}
function _radarSubtitle(mode, sourceRaw, mods, els, training){
  var matrix = _radarFmtMatrix(mods, els);
  if(mode === "llm" || mode === "llm-findings"){
    return "LLM · " + (_radarShortModel(sourceRaw) || "—") + (training ? " · " + training : "") + " · " + matrix;
  }
  return "SAP · " + _radarPrimarySources(els) + " · " + matrix;
}
/* 仅 Mode + Source（不含 matrix，matrix 由调用方单独显示）。
   三处复用：Last scan 区抬头、Scanner 对话框、Details 抬头，杜绝"两个 LLM"套娃（Max 2026-08-29）。 */
function _radarModeSource(mode, sourceRaw, training, els, scanType){
  if(mode === "llm-findings" || scanType === "findings") return "LLM Direct Findings · " + (_radarShortModel(sourceRaw) || "—") + (training ? " · " + training : "");
  if(mode === "llm" || scanType === "standard") return "LLM Standard Scan · " + (_radarShortModel(sourceRaw) || "—") + (training ? " · " + training : "");
  return "SAP · " + _radarPrimarySources(els || []);
}

/* 最后一次扫描的展示信息 —— Cockpit 与 Radar 区共用的单一数据源。
   与 _sectionLastScan 控制台同口径：status(含 failed/seed 判断)、时间戳(UTC 去 T/Z)、
   mode/source、matrix、扫描 entries、findings(c+o+m 不含 OK)。任何一侧取值漂移都在这改。 */
function _radarLastScanView() {
    const S = RadarPanel.state;
    const r0 = RadarScanStore.results();
    // recordRun 用 unshift 保证 runs[0] 永远是最新一次扫描；mock 种子 TS 是固定远期时间，
    // 按时间戳重排会让 mock 永远压过真实扫描，故直接取 runs[0]（Max 2026-09-04 修正）。
    const runs = (r0.runs || []).slice();
    const lastScan = runs[0] || null;
    let statusIcon = "⏳", statusLabel = "No Scan Yet", statusColor = "var(--c-st-unscanned)";
    if (lastScan) {
        /* Max 2026-09-01：去掉 radar-(v1|llm) 这条"Reference baseline"特判 ——
           那两个 runId 是已废弃的上一代种子，_preloadScan 会直接顶替掉；
           任何存在的 run（含 Mock）都按正常状态显示，不再有专属文案。 */
        if (lastScan.failed) { statusIcon = "⚠️"; statusLabel = "Failed"; statusColor = "var(--c-st-missing)"; }
        else { statusIcon = "✅"; statusLabel = "Complete"; statusColor = "var(--c-st-ok)"; }
    }
    const fmtTs = (iso) => {
        const d = new Date(iso);
        if (isNaN(d.getTime())) return iso;
        const p = (n) => String(n).padStart(2, "0");
        return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
    };
    const isFindingsMode = lastScan && lastScan.mode === "llm-findings";
    const _c = RadarScanStore.cfg();
    /* Max 2026-09-01：不再为 Mock/Demo 走专属文案分支。Mock 也是一次正常的
       扫描产物展示，模式/来源一律由 run 自己的 mode/source 决定。 */
    /* Max 2026-09-04：Mock 模式 —— 隐藏 source/timestamp/duration，
       显示 📋 Demo（正常色，不灰调），modeSrcLabel 返回空（Cockpit 隐藏整行）。 */
    let modeSrcLabel;
    let tsText = "";
    const isMock = lastScan && lastScan.mock;
    if (isMock) {
        /* §C87（2026-12-30）Demo 改回内容主字色 --text-primary。
           §C75 当初把它并到表头暖金 --hdr-note-fg，前提是「Demo 属于 Last Scan 表头」。
           但在 RADAR SCAN 里这一行是 .ckp-radar-row：左边标签 "Last scan" 走 --text-muted，
           右边是「值」的位置，与下面 [RET]×[BP]×[9 Fields] / 5 · 37 / 32 同属一类，
           全站「值」一律 --text-primary。Demo 单独是暖金，所以三个主题里都显得跳。
           改回主字色后与同面板其余值完全一致。
           Complete(ok 绿) / Failed(missing 橙) 是真正的状态语义色，不动。 */
        statusIcon = "📋"; statusLabel = "Demo"; statusColor = "var(--text-primary)";
        modeSrcLabel = "";
        tsText = "";
    } else {
        modeSrcLabel = _radarModeSource(lastScan ? lastScan.mode : S.mode, lastScan ? lastScan.source : _c.llmApiModel, lastScan ? lastScan.training : null, S.scanEls, lastScan ? lastScan.scanType : (S.llmFindingsMode ? "findings" : "standard"));
        tsText = lastScan ? fmtTs(lastScan.ts) : "";
    }
    const tally = RadarPanel._tallyFindings((S.elements && S.elements.length) ? "element" : S.layer ? "layer" : undefined);
    /* 字段数：与 _activeScanFields 同口径，不硬编码（Max 2026-09-04 红线 DRY） */
    const _fieldCount = (function() {
        const opts = (S && S.scanOpts) || {};
        if (!S || S.scanFieldMode !== "config-enh") return SCAN_FIELDS.length;
        const norm = k => (opts[k] === true) || (k === "subModule" && opts["submodule"] === true);
        return SCAN_FIELDS.filter(k => norm(k)).length;
    })();
    const comboLabel = _radarScopeLabel(lastScan, S);
    return {
        statusIcon, statusLabel, statusColor, tsText, modeSrcLabel, isMock,
        comboLabel,
        fullMatrix: comboLabel + "\u2002×\u2002[" + _fieldCount + " Fields]",
        entries: lastScan ? (lastScan.entryIds ? lastScan.entryIds.length : (lastScan.scanned || 0)) : 0,
        findings: (tally.new || 0) + (tally.unmatched || 0) + (tally.missing || 0) + (tally.conflicted || 0) + (tally.outdated || 0)
    };
}

/* ---- scan store: 见 src/data/radar-scan-store.js（独立数据层，MVC 的 Model 一侧） ----
   RadarScanStore 已抽到该文件，build.py 在 radar-view.js 之前加载，全局可见。
   视图层只调用 RadarScanStore，不直接碰 localStorage。 */

/* ======================================================================= */
/* ICON / SVG_NS 由 app-view.js 在其顶部全局声明（build.py 拼接顺序在 radar-view.js 之前），
   本文件直接复用全局 ICON 对象，避免重复 const 声明导致的 SyntaxError。 */

const RadarPanel = {
    state: {
        element: null, status: null, layer: null,
        // 只选中“finding 计数>0”的状态（见 _defaultStatuses）。
        // 用户未手动改过时，默认值**每次渲染都重算**——否则首次加载无数据会得到 []，
        // [] 又不是 null，导致扫描产生 finding 后（UnMatch 9 条）再也不会被自动选中
        // （Max 2026-09-01 报的 bug）。用户一旦手动点过，就锁住不再自动变。
        statuses: null,
        _statusesUserSet: false,   // true = 用户手动改过，停止自动默认值
        // Elements 支持多选（与 statuses 同交互），空数组 = 不过滤
        elements: [],
        preview: false, q: "", detailTab: "elements",
        scanOpen: false,
        mode: "llm",
        llmFindingsMode: false,
        llmModel: "DeepSeek-V3",
        llmApiVendor: "deepseek",
        llmTraining: "",
        batchSize: RADAR_DEFAULT_BATCH,
        scanConcurrency: RADAR_SCAN_CONCURRENCY,
        maxTokensK: 20,
        scanCap: 0,   // 0 = 不限；否则本次扫描最多处理的 entry 数
        // SAP per-element source selection: { os: "library", md: "library", td: "library", bp: "library", ip: "library", ra: "library" }
        sapSources: {},
        // LLM scan scope: which modules × elements to run, plus verify option groups.
        // Demo 范围：模块锁定 co+pp，6 要素全选，9 个预定义字段全开
        scanMods: ["co", "pp"],
        scanEls: R.slice(),
        scanOpts: { cfg: true, enh: true, tcode: true, table: true, submodule: true, refModule: true, desc: true, grouping: true, level: true },
        scanFieldMode: "all",
        scopeFirst: false,   /* true = determine scope first, then enrich fields */
        // Two-round workflow: round 1 = scope scan, round 2 = enrich (fill fields
        // on the previous run's entries). enrichOn toggles enrich mode in the dialog.
        enrichOn: false,
        enrichTarget: "all",
        importKind: null, sourcesOpen: false,
        _storageWarnDismissed: false,
        _autoBackupDone: false,
        sel: {},
        sortKey: "element",
        sortDir: "asc",
        expanded: {},
        bpTree: {},
    },
    _prefsLoaded: false,
    _hydratePrefs(force) {
        if (RadarPanel._prefsLoaded && !force) return;
        const p = RadarScanStore.loadScanPrefs();
        this.state.scanMods = p.mods;
        this.state.scanEls = p.els;
        this.state.scanOpts = p.opts;
        this.state.scanFieldMode = p.fieldMode || "config-enh";
        this.state.scopeFirst = p.scopeFirst || false;
        this.state.mode = p.mode || "llm";
        this.state.llmFindingsMode = !!p.llmFindingsMode;
        this.state.llmModel = p.llmModel || "DeepSeek-V3";
        this.state.llmApiVendor = RadarScanStore.cfg().llmApiVendor || _llmVendorByModel(RadarScanStore.cfg().llmApiModel).id;
        this.state.llmTraining = p.llmTraining || "";
        this.state.batchSize = (p.batchSize && p.batchSize !== RADAR_LEGACY_BATCH) ? p.batchSize : RADAR_DEFAULT_BATCH;
        this.state.scanConcurrency = (p.scanConcurrency && p.scanConcurrency >= 1 && p.scanConcurrency <= 5) ? p.scanConcurrency : RADAR_SCAN_CONCURRENCY;
        this.state.sapSources = p.sapSources || {};
        this.state.llmApiKey = p.llmApiKey || "";
        this.state.sapSourceKey = p.sapSourceKey || "s4";
        this._applyFieldMode(this.state);
        RadarPanel._prefsLoaded = true;
    },
    _saveScanPrefs() {
        const S = this.state;
        RadarScanStore.saveScanPrefs({
            mods: S.scanMods, els: S.scanEls, opts: S.scanOpts, fieldMode: S.scanFieldMode, scopeFirst: S.scopeFirst,
            mode: S.mode, llmFindingsMode: S.llmFindingsMode, llmModel: S.llmModel, llmApiVendor: S.llmApiVendor, llmTraining: S.llmTraining,
            maxTokensK: S.maxTokensK, batchSize: S.batchSize, scanConcurrency: S.scanConcurrency, scanCap: S.scanCap, sapSources: S.sapSources, llmApiKey: S.llmApiKey, sapSourceKey: S.sapSourceKey,
        });
        // Dual-storage backup for scope: cfg is more durable on some browsers/file:// setups
        RadarScanStore.saveScope(S.scanMods, S.scanEls);
    },
    /* Apply the verify-field radio mode by bulk-setting scanOpts.
       config-enh = only cfg+enh (slow config layers); all = every structure field. */
    _applyFieldMode(S) {
        if (S.scanFieldMode === "all")
            S.scanOpts = { cfg: true, enh: true, tcode: true, table: true, submodule: true, refModule: true, desc: true, grouping: true, level: true };
        else
            S.scanOpts = { cfg: true, enh: true, tcode: false, table: false, submodule: false, refModule: false, desc: false, grouping: false, level: false };
    },
    /* 复合模块匹配：如 "fi-mm" 拆成 ["fi","mm"]，两端都必须在选中列表里才匹配 */
    _moduleInScope(mod, selectedMods) {
        if (mod && mod.indexOf("-") > 0) {
            const parts = mod.split("-");
            return parts.every(p => selectedMods.includes(p));
        }
        return selectedMods.includes(mod);
    },
    _B() {
        return getRadarBaseline();
    },
    /* 用 scan 的 module+name 在 baseline 中找匹配 entry；找不到返回 null */
    _matchEntry(m, n) {
        const B = this._B();
        if (!B || !B._nmap) return null;
        return B._nmap.get((m || "") + "|" + (n || "")) || null;
    },
    /* Get a single entry's baseline value for a given field key.
       Used by Findings mode to construct the fields object without
       calling _compareFields. */
    _getMetalineValue(e, key) {
        const B = this._B();
        const meta = (B && B._entryMeta && B._entryMeta.get(RKEY(e))) || {};
        const ARRAY_KEYS = new Set(["cfg", "enh"]);
        const ENTRY_PROP = { name: "name", level: "level", tcode: "tcode", table: "table", subModule: "subModule", refModule: "refModule", cfg: "cfg", enh: "enh" };
        if (key === "parentName") return meta.parentName || "";
        if (key === "name") return e?.name || "";
        if (key === "level") return e?.level || meta.level || "";
        const prop = ENTRY_PROP[key];
        if (!prop) return "";
        return ARRAY_KEYS.has(key) ? (e?.[prop] || []) : (e?.[prop] || "");
    },
    /* ---- field-level compare ------------------------------------------------
       给定 Current entry 和 scan返回的字段，逐field比对并生成偏差对象。
       返回 { overallStatus, fields: { fieldKey: { current, scan, status, confidence } } }
       fieldKey = name | level | parentName | tcode | table | subModule | refModule | cfg | enh
       -------------------------------------------------------------------------- */
    _compareFields(e, scanData, defaultConf) {
        const fields = {};
        const conf = defaultConf || "high";
        // 从SCAN_FIELDS动态构建fieldDefs，每个field映射到entry属性和scanData属性
        // 数组字段（cfg/enh）特殊处理
        const ARRAY_KEYS = new Set(["cfg", "enh"]);
        // 字段→entry属性映射，支持动态扩展
        const ENTRY_PROP = { name: "name", level: "level", tcode: "tcode", table: "table", subModule: "subModule", refModule: "refModule", cfg: "cfg", enh: "enh" };
        const SCAN_PROP = { name: "name", level: "level", tcode: "tcode", table: "table", subModule: "subModule", refModule: "refModule", cfg: "cfg", enh: "enh" };
        // parentName需从_entryMeta获取
        const B = this._B();
        const entryMetaVal = (B && B._entryMeta && B._entryMeta.get(RKEY(e))) || {};
        const fieldDefs = SCAN_FIELDS.map(fk => {
            let bv, sv;
            if (fk === "parentName") {
                bv = entryMetaVal.parentName || "";
                sv = (scanData && scanData.parentName) || "";
            } else if (fk === "name") {
                bv = e?.name || "";
                sv = (scanData && scanData.name) || "";
            } else if (fk === "level") {
                // Level: 对 BP 而言第1层本就为空，scan 给 "1" 视为与基线空值等价（Max 2026-08-29）。
                // 归一化：空 / "1" 都映射到 "1"，避免无谓的 missing。
                const norm = (v) => {
                    const s = String(v == null ? "" : v).trim();
                    return (s === "" || s === "1") ? "1" : s;
                };
                bv = norm(e?.level || entryMetaVal.level || "");
                sv = norm((scanData && scanData.level) || "");
            } else {
                bv = ARRAY_KEYS.has(fk) ? (e?.[ENTRY_PROP[fk]] || []) : (e?.[ENTRY_PROP[fk]] || "");
                sv = ARRAY_KEYS.has(fk) ? (scanData?.[SCAN_PROP[fk]] || []) : (scanData?.[SCAN_PROP[fk]] || "");
            }
            return [fk, bv, sv, SCAN_FIELD_LABELS[fk] || fk];
        });
        const statusPriority = ["conflicted", "outdated", "missing", "ok"];
        let overall = "ok";
        const bumpOverall = (s) => {
            if (statusPriority.indexOf(s) < statusPriority.indexOf(overall)) overall = s;
        };
        // cfg/enh 结构化对象数组：按可比键提取成集合再比较（对象感知），
        // 否则 String(obj) 全等会把所有对象判不等（Max 2026-08-29）。
        // cfg 按 PATH（含最终 node）为关键标识：整条 path 去非字母数字后全等才算一致（从严，
        // 因为新版本可能改 path，正是要校验的）；tcode 仅在无 path 时兜底。desc 不参与比较。
        // enh 按 type+name（SMOD=CMOD 归一）。规范化：去非字母数字、小写。
        const _normKey = (v) => String(v == null ? "" : v).toLowerCase().replace(/[^a-z0-9]+/g, "");
        const _cfgEnhKey = (x) => {
            if (x && typeof x === "object") {
                const cfgKey = _normKey(x.path || x.tcode || "");
                // enh type 归一：SMOD 与 CMOD 是同一个东西（Max 2026-08-29），统一为 smod。
                let t = String(x.type || "").toLowerCase().replace(/[^a-z0-9]+/g, "");
                if (t === "cmod") t = "smod";
                const enhKey = (t && x.name) ? (t + ":" + _normKey(x.name)) : _normKey(x.name || "");
                return cfgKey + " " + enhKey;
            }
            return _normKey(x);
        };
        const arrEq = (a, b) => {
            if (a.length !== b.length) return false;
            const as = a.map(_cfgEnhKey).sort();
            const bs = b.map(_cfgEnhKey).sort();
            return as.every((v, i) => v === bs[i]);
        };
        // 模块名 normalize：去连字符/空格/大小写，提取可比 token（"CO-PC-COP" vs
        // "Product Cost Controlling" 这类 SAP 层级别名在比较时先归一化，避免假 conflicted）。
        const _normModName = (v) => String(v == null ? "" : v).toLowerCase().replace(/[^a-z0-9]+/g, "");
        const valEq = (a, b, key) => {
            if (ARRAY_KEYS.has(key)) return arrEq(a, b);
            if (key === "subModule" || key === "refModule") return _normModName(a) === _normModName(b);
            return String(a) === String(b);
        };
        fieldDefs.forEach(([key, bv, sv, label]) => {
            let st;
            const bEmpty = ARRAY_KEYS.has(key) ? !bv.length : !bv;
            const sEmpty = ARRAY_KEYS.has(key) ? !sv.length : !sv;
            if (valEq(bv, sv, key)) st = "ok";
            else if (!bEmpty && !sEmpty) st = "conflicted";
            else if (bEmpty && !sEmpty) st = "missing";    // baseline空、scan有 → baseline缺的
            else st = "conflicted";                           // baseline有、scan空 → HTML无法判过时，标 conflicted（见 Product.md §3.1）
            fields[key] = { key, label, baseline: bv, scan: sv, status: st, confidence: conf };
            bumpOverall(st);
        });
        return { overallStatus: overall, fields };
    },
    /* ==========================================================================
       链路 A：标准 Scan —— 本地 diff（纯前端，无大模型参与）
       --------------------------------------------------------------------------
       大模型只拿到 Matrix，按它自己的理解返回"应该存在什么"；这里负责把返回值与
       Meta 做比对，产出四态 + new + unmatched。规则是确定的、可单测的、每次跑都一样
       （Max 2026-08-29：HTML 执行时没有大模型，diff 必须由程序完成）。

       匹配键 = module + element + Name（BP 再带 Parent Name），T-Code 交集兜底。
       ========================================================================== */

    /* 归一化匹配键：去大小写、去一切非字母数字。
       "Credit Management" / "credit-management" / "CreditManagement" 归一后一致。 */
    _normMatchKey(s) {
        return String(s == null ? "" : s).toLowerCase().replace(/[^a-z0-9]+/g, "");
    },

    /* 名称相似度 0..1：token 集合 Jaccard，叠加"一方完全包含另一方"的加权。
       只用于 fuzzy 分级，不用于直接判定同一条 —— 判定权留给人工。 */
    _nameSimilarity(a, b) {
        const tok = (s) => this._normMatchKey(s)
            ? String(s).toLowerCase().split(/[^a-z0-9]+/).filter(Boolean) : [];
        const ta = tok(a), tb = tok(b);
        if (!ta.length || !tb.length) return 0;
        const sa = new Set(ta), sb = new Set(tb);
        let inter = 0;
        sa.forEach(x => { if (sb.has(x)) inter++; });
        const union = new Set([...sa, ...sb]).size;
        const jac = union ? inter / union : 0;
        // 包含关系加权："Credit Management" vs "Credit Management FIAR" 应算高相似
        const na = this._normMatchKey(a), nb = this._normMatchKey(b);
        const contains = (na && nb && (na.includes(nb) || nb.includes(na))) ? 1 : 0;
        return Math.max(jac, contains ? 0.75 : 0);
    },

    /* 配对模块拆成单模块列表："fi-sd" → ["fi","sd"]；单模块 "fi" → ["fi"]。
       _moduleInScope 的第二参要的是单模块列表，不是配对名。 */
    _modParts(mod) {
        const m = String(mod || "");
        return m.indexOf("-") > 0 ? m.split("-") : [m];
    },

    /* 把大模型返回的一条 entry 匹配到 baseline。
       返回 { entry, tier, via }
         tier "exact" —— 归一化 module+element+Name 命中（BP 还校验 Parent Name）
         tier "fuzzy" —— 名称相似或 T-Code 有交集，**不可信，须人工判定**
         tier "none"  —— baseline 里没有 → 新增候选
       mod/el 为 Matrix 给定的模块与要素，用于收窄候选集。 */
    _matchScanEntry(scanEntry, mod, el) {
        const B = this._B();
        if (!B || !B.entries) return { entry: null, tier: "none", via: "" };
        const name = String((scanEntry && (scanEntry.name || scanEntry.n)) || "");
        const parentName = String((scanEntry && scanEntry.parentName) || "");
        const scanTcodes = (() => {
            const t = scanEntry && (scanEntry.tcode || scanEntry.t);
            const arr = Array.isArray(t) ? t : String(t || "").split(/[,;/]/);
            return new Set(arr.map(x => this._normMatchKey(x)).filter(Boolean));
        })();
        // 候选集：要素一致 + 模块命中。先取模块名完全相等（IP 配对要精确匹配，
        // 不能让 "fi-sd" 的 IP 跑去匹配 "fi" 或 "sd" 单模块条目）；
        // 精确为空时才放宽到"配对各部分都在范围内的"同级条目。
        let cands = B.entries.filter(e => e.element === el && e.module === mod);
        if (!cands.length) {
            const parts = this._modParts(mod);
            cands = B.entries.filter(e => e.element === el && this._moduleInScope(e.module, parts));
        }
        if (!cands.length) return { entry: null, tier: "none", via: "no-candidate-in-scope" };

        const nName = this._normMatchKey(name);
        // 1) 精确：归一化 Name 完全相同（BP 额外要求 Parent Name 一致）
        for (const e of cands) {
            if (this._normMatchKey(e.name) !== nName) continue;
            if (el === "bp") {
                const meta = (B._entryMeta && B._entryMeta.get(RKEY(e))) || {};
                if (parentName && this._normMatchKey(meta.parentName || "") !== this._normMatchKey(parentName)) continue;
            }
            return { entry: e, tier: "exact", via: "name" };
        }
        // 1b) 强包含：归一化名称互相包含（LLM 常在 IP 名后加模块限定，如 "Revenue Account Determination (FI-SD)"）
        //    这种差异不改变同一实体，但升级成 exact 会把本该是 new 的条目静默吸收。
        //    改为 fuzzy：保留匹配但不阻止 new 判定；由人工确认是否为同一实体。
        for (const e of cands) {
            const en = this._normMatchKey(e.name);
            if (en && nName && (en.includes(nName) || nName.includes(en))) return { entry: e, tier: "fuzzy", via: "name-contains" };
        }
        // 2) 模糊：名称相似度阈值（从严），或 T-Code 有交集 → 不可信，交人工
        for (const e of cands) {
            if (this._nameSimilarity(e.name, name) >= 0.8) return { entry: e, tier: "fuzzy", via: "name-similarity" };
        }
        if (scanTcodes.size) {
            for (const e of cands) {
                const et = new Set((Array.isArray(e.tcode) ? e.tcode : String(e.tcode || "").split(/[,;/]/))
                    .map(x => this._normMatchKey(x)).filter(Boolean));
                let hit = false;
                scanTcodes.forEach(x => { if (et.has(x)) hit = true; });
                if (hit) return { entry: e, tier: "fuzzy", via: "tcode-overlap" };
            }
        }
        return { entry: null, tier: "none", via: "no-match" };
    },

    /* 对大模型返回的一批 entry 做完整 diff，产出 findings。
       scanEntries: [{ module?, element, name, parentName?, <字段 scan 值...>, confidence? }]
       matrix:      { modules: [], elements: [], fields: [] }
       返回 { findings: { RKEY|合成key: finding }, stats: { new, missing, conflicted, outdated, unmatched, ok } }

       反向遗漏（baseline 有、大模型没给）→ outdated，由本函数一并产出。 */
    _diffScanToMeta(scanEntries, matrix) {
        const B = this._B();
        const fields = (matrix && matrix.fields && matrix.fields.length) ? matrix.fields : SCAN_FIELDS.slice();
        const els = (matrix && matrix.elements) || [];
        const mods = (matrix && matrix.modules) || [];
        const findings = {};
        const stats = { new: 0, missing: 0, conflicted: 0, outdated: 0, unmatched: 0, ok: 0 };
        const matchedRkeys = new Set();

        /* 多条 scan entry 可能匹配到同一条 baseline entry（例如 "Credit Management"
           精确命中、"Credit Management FI-AR" 又模糊命中同一条）。若不仲裁，后处理的
           那条会覆盖先处理的结果 —— 实测会把一条正常的 diff 结果盖成 unmatched。
           故分三步：先全部匹配 → 再按 RKEY 仲裁（exact 压过 fuzzy）→ 最后生成 finding。
           仲裁中落选的那条不静默丢弃，改用独立键落成 unmatched 交人工看一眼。 */
        const matched = (scanEntries || []).map(se => {
            /* Max 2026-09-02：删除全部猜测式兜底。
               原实现会用 scope 填 module/element（单模块 scope 直填、多模块取 scope 首值），
               那是把模型的漏填"补全"成看似正常的数据 —— 用户看不到模型其实没回答，
               问题被掩盖。原则：OK 的必须来自真实匹配，其余一律暴露。
               唯一保留的恢复：name 在 baseline 里精确命中同名条目时，取该条目的
               module/element —— 这是命中真实数据，不是猜测。 */
            let el = (se.element || se.el || "").trim().toLowerCase();
            let mod = (se.module || se.m || "").trim().toLowerCase();
            if ((!mod || !el) && B && B.entries && B.entries.length) {
                const sName = this._normMatchKey(se.name || se.n || "");
                if (sName) {
                    for (const be of B.entries) {
                        if (this._normMatchKey(be.name) === sName) {
                            if (!mod) { mod = (be.module || "").toLowerCase(); }
                            if (!el) { el = (be.element || "").toLowerCase(); }
                            break;
                        }
                    }
                }
            }
            if (!el || !mod) return { se, el: "", mod: "", m: { tier: "invalid" } };
            return { se, el, mod, m: this._matchScanEntry(se, mod, el) };
        });
        // 仲裁：同一 RKEY 只留一个赢家，exact 优先
        const winner = new Map();
        matched.forEach(x => {
            if (!x.m.entry) return;
            const k = RKEY(x.m.entry);
            const prev = winner.get(k);
            if (!prev || (prev.m.tier === "fuzzy" && x.m.tier === "exact")) winner.set(k, x);
        });

        matched.forEach(x => {
            const { se, el, mod, m } = x;
            /* 模型漏填 module/element、且 baseline 里也没有同名条目可反查 →
               原实现直接 return，静默丢弃（用户完全看不到这条丢了）。
               改为落成一条 unmatched 行暴露到表里，标注原因，让问题可见。 */
            if (m.tier === "invalid") {
                stats.unmatched++;
                const nm = se.name || se.n || "(unnamed)";
                const ikey = "invalid:" + (this._normMatchKey(nm) || ("x" + Math.random().toString(36).slice(2, 8)));
                findings[ikey] = {
                    status: "unmatched", fields: {},
                    decision: "", fieldDecisions: {},
                    note: "Model returned no module/element and baseline has no same-name entry — cannot match; needs manual fill or prompt fix",
                    el: "", m: "", n: nm, name: nm,
                    _invalid: true,
                    ts: new Date().toISOString(),
                };
                return;
            }
            const conf = se.confidence || "high";
            const scanData = {};
            fields.forEach(k => { scanData[k] = (se[k] != null) ? se[k] : ""; });
            const rkey = m.entry ? RKEY(m.entry) : "";
            // 落选者：匹配到了，但同一条 baseline entry 已被更可信的匹配占用
            const lost = rkey && winner.get(rkey) !== x;
            const key = rkey
                ? (lost ? ("dup:" + rkey + ":" + this._normMatchKey(se.name || se.n || "")) : rkey)
                : ("new:" + mod + ":" + el + ":" + this._normMatchKey(se.name || se.n || ""));
            if ((m.tier === "fuzzy" && !lost) || lost) {
                // 不可信匹配：不自动判 missing/outdated，标记为待人工，且禁止自动回写。
                // 但模型返回的 Scan 值必须展示出来（Max 2026-09-05：用户要看到 Scan 值才能 decision）；
                // 故用 _compareFields 生成对比字段，仅 entry 级状态保持 unmatched，cell 级反映真实差异。
                stats.unmatched++;
                const cmp = this._compareFields(m.entry, scanData, conf);
                findings[key] = {
                    status: "unmatched",
                    fields: (cmp && cmp.fields) ? cmp.fields : {},
                    match: { tier: "fuzzy", via: m.via, candidate: m.entry ? m.entry.name : "" },
                    decision: "", fieldDecisions: {},
                    el, m: mod, n: se.name || se.n || "", name: se.name || se.n || "",
                    ts: new Date().toISOString(),
                };
                return;
            }
            if (!m.entry) {
                // baseline 完全没这条 → new → accept 时 INSERT
                stats.new++;
                const flds = {};
                fields.forEach(k => {
                    const sv = Array.isArray(scanData[k]) ? scanData[k] : (scanData[k] || "");
                    const empty = Array.isArray(sv) ? !sv.length : !sv;
                    flds[k] = { key: k, label: SCAN_FIELD_LABELS[k] || k, baseline: "", scan: sv, status: empty ? "ok" : "new", confidence: conf };
                });
                findings[key] = {
                    status: "new", fields: flds,
                    decision: "", fieldDecisions: {},
                    entry: { id: this._normMatchKey(se.name || se.n || ""), module: mod, element: el, name: se.name || se.n || "" },
                    /* Max 2026-09-02：顶层 el/m/n 必须一起写。
                       _findingElements 渲染虚拟 new entry 时读的是 f.m / f.el / f.name
                       （第 2154 行 module: f.m || "", element: f.el || "", name: f.name || _fv("name")），
                       顶层没这三个字段 → Module/Element 列渲染成空，而 Name 靠 fields 兜底却有值
                       —— 表现就是"大模型没回模块和要素"。同时第 2145 行按 f.el 做 element 过滤、
                       第 2148 行按 f.m/f.name 去重，也会因 undefined 把 new 条目误过滤。 */
                    el, m: mod, n: se.name || se.n || "",
                    /* 渲染器（2148/2154）按 f.name 读，生成式分支用的是 n —— 两个都写，
                       避免再出现"一处读 f.name、一处只有 n"的错位。 */
                    name: se.name || se.n || "",
                    ts: new Date().toISOString(),
                };
                return;
            }
            matchedRkeys.add(key);
            const cmp = this._compareFields(m.entry, scanData, conf);
            findings[key] = {
                status: cmp.overallStatus, fields: cmp.fields,
                decision: "", fieldDecisions: {}, ts: new Date().toISOString(),
            };
            if (stats[cmp.overallStatus] != null) stats[cmp.overallStatus]++;
        });

        // 反向：baseline 里有、大模型没返回。
        // 标准 Scan（本函数唯一调用方）：HTML diff 无法语义判断"过时"，
        //   Meta 有值 / Scan 空 → conflicted（非 outdated）。
        //   注：outdated 只在 Direct Finding（LLM 带 Meta 上下文）或 SAP 主源模式下合法。见 Product.md §3.1。
        if (B && B.entries) {
            B.entries.forEach(e => {
                const k = RKEY(e);
                if (matchedRkeys.has(k)) return;
                if (mods.length && !mods.some(m => this._moduleInScope(e.module, this._modParts(m)))) return;
                if (els.length && !els.includes(e.element)) return;
                const flds = {};
                fields.forEach(fk => {
                    const bv = (fk === "cfg") ? (e.cfg || []) : (fk === "enh") ? (e.enh || []) :
                        (fk === "parentName") ? ((B._entryMeta && B._entryMeta.get(k) || {}).parentName || "") :
                        (e[fk] || "");
                    const empty = Array.isArray(bv) ? !bv.length : !bv;
                    /* 这是 entry 级反向填空：baseline 有、但 LLM 完全没匹配到这条 →
                       扫描侧整条无值。按"不兜底、暴露问题"原则，整条进 unmatched
                       （scan 没覆盖到，谈不上"冲突"——conflicted 是两边都有值但不一致）。
                       baseline 值仍留在 Meta 列供人工参考，Scan 列空。 */
                    flds[fk] = { key: fk, label: SCAN_FIELD_LABELS[fk] || fk, baseline: bv, scan: (Array.isArray(bv) ? [] : ""), status: empty ? "ok" : "unmatched", confidence: "high" };
                });
                const worst = Object.values(flds).some(f => f.status === "unmatched") ? "unmatched" : "ok";
                findings[k] = { status: worst, fields: flds, decision: "", fieldDecisions: {}, ts: new Date().toISOString() };
                if (stats[worst] != null) stats[worst]++;
            });
        }
        return { findings, stats };
    },

    /* field → Current entry 反向写入（accept source时调用） */
    _applyFieldToBaseline(e, fieldKey, scanVal) {
        if (!e) return false;
        // fieldKey → entry 属性映射。必须与 entry 的真实字段名一致（subModule/tcode/table），
        // 早期写成 sm/t/tb 是错的：写进了不存在的属性，baseline 内存值其实没变，
        // 全靠后续 applyBaseToRuntime() 兜底；一旦那条路径没跑，表里就会出现"值被清空"的假象
        // （Max 2026-08-29：accept refModule 后 submodule 显示为空）。
        const FIELD_TO_PROP = { name: "name", level: "level", tcode: "tcode", table: "table",
                                subModule: "subModule", refModule: "refModule", cfg: "cfg", enh: "enh" };
        const prop = FIELD_TO_PROP[fieldKey];
        if (!prop) return false;
        // parentName 是派生字段（Meta 无此列），不可写入 baseline。
        // name 是可写列（MetaStore._WRITABLE_FIELDS 含 name）：这里若拒绝写，
        // 就会出现"Meta 已改名、内存 baseline 没改 → 重比后仍是 conflicted"的
        // 半生效状态（Max 2026-08-29），故放行。
        if (fieldKey === "parentName") return false;
        const ARRAY_KEYS = new Set(["cfg", "enh"]);
        // tcode/table 在 baseline 里是数组，但 scan 侧可能给字符串（"KB14N"）或逗号串
        // （"CO11N/CO12"）。写回时统一归一成数组，否则数组字段被塞进字符串，
        // 后续 render 与 compare 都会把它当一个整体值处理。
        const LIST_KEYS = new Set(["tcode", "table"]);
        if (ARRAY_KEYS.has(fieldKey) || LIST_KEYS.has(fieldKey)) {
            if (Array.isArray(scanVal)) e[prop] = scanVal;
            else if (typeof scanVal === "string" && scanVal.trim()) {
                e[prop] = scanVal.split(/[,;/]/).map(s => s.trim()).filter(Boolean);
            } else e[prop] = [];
        } else {
            e[prop] = scanVal;
        }
        return true;
    },
    /* ---- LLM API batch scan ----
       Calls SiliconFlow / DeepSeek API to get real SAP S/4HANA configuration
       data for all entries in scope. Returns a map of entryId → scanData. */
    /* ---- LLM API batch scan (batched + timeout) ----
       Splits `entries` into batches of `batchSize` and calls the SiliconFlow /
       DeepSeek API once PER BATCH, reporting progress through `onProgress`.
       Each call uses an AbortController timeout so a slow / hanging request
       fails fast (returns null) instead of freezing the UI at "Starting...".
       Completed batches are accumulated; a failed batch just falls back to
       local cognition in _doScan. Returns { findings, missingEntries,
       outdatedEntries }. */
    async _llmBatchScan(entries, findingsMode, onProgress) {
        const c = RadarScanStore.cfg();
        const provider = c.llmApiProvider || "siliconflow";
        const apiKey = (c.llmApiKeys && c.llmApiKeys[provider]) || c.llmApiKey;
        const model = _llmVendorByModel(c.llmApiModel).model;
        if (!apiKey) return null;
        const baseUrl = provider === "deepseek"
            ? "https://api.deepseek.com/v1"
            : "https://api.siliconflow.cn/v1";

        /* Batch size guard.
           The output budget is batchLen × ~90 tokens, capped by the user's maxTokensK
           setting (default 20K). Past the safe batch the JSON answer no longer fits,
           comes back truncated, fails to parse and the WHOLE batch is thrown away —
           so an oversized batch is not just slow, it is wasted. Clamp regardless
           of what is stored in prefs or typed into the Size box. */
        const wanted = Math.max(1, Math.floor(this.state.batchSize) || RADAR_DEFAULT_BATCH);
        const batchSize = Math.min(wanted, RADAR_MAX_SAFE_BATCH);
        const maxTokens = ((this.state.maxTokensK && this.state.maxTokensK >= 1) ? this.state.maxTokensK : 20) * 1000;
        if (wanted > RADAR_MAX_SAFE_BATCH) {
            console.warn(`[LLM API] batch size ${wanted} overflows the 8192-token output ceiling (answers would be truncated); clamped to ${RADAR_MAX_SAFE_BATCH}.`);
        }

        const total = entries.length;
        const nBatches = Math.max(1, Math.ceil(total / batchSize));
        const batches = [];
        for (let b = 0; b < nBatches; b++) batches.push(entries.slice(b * batchSize, (b + 1) * batchSize));

        const allFindings = {};
        const allMissing = [];
        const allOutdated = [];
        const batchErrors = [];

        /* Batches are independent, so run a small pool of them in flight instead
           of one-at-a-time. Kept deliberately low to stay inside provider rate
           limits — going wider trades a 429 storm for the time it saves. */
        const CONCURRENCY = Math.min(this.state.scanConcurrency || RADAR_SCAN_CONCURRENCY, batches.length);
        const t0 = Date.now();
        let done = 0, next = 0;
        // 心跳：LLM 思考期间进度条不动，用文字持续告诉用户它还活着
        const report = () => {
            if (!onProgress) return;
            const pct = Math.round((done / nBatches) * 100);
            const secs = Math.round((Date.now() - t0) / 1000);
            onProgress(pct, `Batch ${done}/${nBatches}`, secs);
        };
        report();
        const hb = setInterval(report, 1000);

        const worker = async () => {
            for (;;) {
                const i = next++;
                if (i >= batches.length) return;
                try {
                    const af = this._activeScanFields(this.state);
                    const res = await this._llmApiCall(batches[i], findingsMode, model, baseUrl, apiKey, provider, af, maxTokens);
                    if (res) {
                        if (res.findings) Object.assign(allFindings, res.findings);
                        if (res.missingEntries) allMissing.push(...res.missingEntries);
                        if (res.outdatedEntries) allOutdated.push(...res.outdatedEntries);
                    } else if (res === null) {
                        // _llmApiCall 返回 null = 该 batch 失败（超时/HTTP/解析）。
                        // 收集到 allMissing 外的错误汇总，供 _doScan 显示到对话框。
                        batchErrors.push(`Batch ${i + 1}/${nBatches} failed (timeout or unparseable response)`);
                    }
                } catch (err) {
                    batchErrors.push(`Batch ${i + 1}/${nBatches} exception: ${err && err.message ? err.message : err}`);
                    console.error(`[LLM API] batch ${i + 1}/${nBatches} error:`, err);
                }
                done++;
                report();
            }
        };
        try {
            await Promise.all(Array.from({ length: CONCURRENCY }, worker));
        } finally {
            clearInterval(hb);
        }
        if (onProgress) onProgress(100, `Scanned ${nBatches} batches`, Math.round((Date.now() - t0) / 1000));
        return { findings: allFindings, missingEntries: allMissing, outdatedEntries: allOutdated, batchErrors };
    },

    /* 无基线模块（RET/AFS 等）直接生成：Meta 中完全没有基线 entry，
       无法走「基线 → LLM 比对」流程，因此在 Direct Findings 模式下改由 LLM
       凭 S/4HANA 领域知识直接生成 finding（状态 = new，无佐证）。 */
    async _llmGenerateForModules(mods, els, onProgress) {
        const c = RadarScanStore.cfg();
        const provider = c.llmApiProvider || "siliconflow";
        const apiKey = (c.llmApiKeys && c.llmApiKeys[provider]) || c.llmApiKey;
        const model = _llmVendorByModel(c.llmApiModel).model;
        if (!apiKey) return null;
        const baseUrl = provider === "deepseek"
            ? "https://api.deepseek.com/v1"
            : "https://api.siliconflow.cn/v1";
        const maxTokens = ((this.state.maxTokensK && this.state.maxTokensK >= 1) ? this.state.maxTokensK : 20) * 1000;
        const LLM_TIMEOUT_MS = 120000;
        const af = this._activeScanFields(this.state);
        const schema = this._scanSchema(af);
        const modList = mods.join(", ");
        const elList = els.join(", ");
        // IP 集成点用字母序模块对：从本次无基线模块推导，不凭空编造模块对。
        // _llmGenerateForModules 只收到 mods/els，没有 matrixScope.ipPairs，
        // 修复前 1150/1154 引用未定义的 ipList 会抛 ReferenceError 并被 catch 吞掉。
        const _sortedMods = mods.slice().sort();
        const _ipPairs = [];
        for (let _i = 0; _i < _sortedMods.length; _i++) {
            for (let _j = _i + 1; _j < _sortedMods.length; _j++) {
                _ipPairs.push(_sortedMods[_i] + "-" + _sortedMods[_j]);
            }
        }
        const ipList = _ipPairs.join(", ");
        const systemPrompt = `You are an SAP S/4HANA senior consultant with deep expertise in the following modules: ${modList}.

CRITICAL — NAMING CONVENTION: Integration point (IP) entries use module pairs sorted alphabetically (e.g. "fi-mm"). The element field is always "ip" for integration points.

${RADAR_ELEMENT_MEANINGS}

${RADAR_MODULE_GLOSSARY}

${RADAR_REFMODULE_SEMANTICS}

YOUR TASK: These modules have NO baseline data in our system (we have never recorded them). Based on your S/4HANA expertise, GENERATE the typical configuration items / integration points / data-quality risks that SHOULD exist for these modules across the elements: ${elList}.

For each suggested entry provide:
- "id": a stable lower_snake_case id (e.g. "customer_return_order")
- "module": MANDATORY. The module it belongs to (or the alphabetical module pair for IPs). Must be one of [${modList}${ipList ? ", " + ipList : ""}]. NEVER empty.
- "element": MANDATORY. Must be exactly one of [${elList}]. NEVER empty.
- "name": MANDATORY, NEVER empty or null. Always return the well-known SAP configuration name (e.g. "Revenue Account Determination", "Order Settlement", "Chart of Accounts"). If you truly cannot determine a specific name, use a descriptive fallback "<Module> <Element> <id>" — but this must be extremely rare; an empty name is INVALID and the entry will be rejected.

MANDATORY IDENTITY FIELDS — NON-NEGOTIABLE: every entry MUST contain BOTH a non-empty "module" (from [${modList}${ipList ? ", " + ipList : ""}]) and a non-empty "element" (from [${elList}]). Do NOT omit them, do NOT leave them blank. An entry missing module or element will be DISCARDED. Return them on every single entry.
- "fields": an object where each key is one of [${af.join(", ")}] and each value is { "status": "<new|missing|conflicted|outdated|ok>", "scanValue": "<the recommended S/4HANA value or empty string>" }

Status guidance for generated entries (no baseline exists):
- "new" — a configuration item we should track but do not
- "missing" — a value should exist but is empty
- "conflicted" — a different value should be used
- "ok" — correct as-is (rare for generated entries)
- "outdated" — no longer valid

Return ONLY valid JSON:
{
  "entries": [
    { "id": "<id>", "module": "<module>", "element": "<element>", "name": "<name>",
      "fields": {
${schema.fieldsBlock}
      }
    }
  ]
}
${schema.rules}

Include ALL of the ${af.length} fields for every entry. Do not return missingEntries or outdatedEntries.`;
        const userPrompt = `Generate the typical S/4HANA findings for modules [${modList}] across elements [${elList}]. Return the JSON object.`;
        if (onProgress) onProgress(0, `Generating LLM findings for no-baseline modules [${modList}]...`);
        const res = await this._llmFetch(baseUrl, apiKey, model, systemPrompt, userPrompt, true, [], LLM_TIMEOUT_MS, maxTokens);
        if (onProgress) onProgress(100, `Generated findings for [${modList}].`);
        return res;
    },

    /* ==========================================================================
       链路 A：标准 Scan —— Matrix-only LLM enumeration (no Meta entries sent)
       --------------------------------------------------------------------------
       Per §1.5 / §2, the Matrix (selected modules × elements) is the INPUT to the
       LLM, NOT a filter over Meta. We send only the scope and let the model
       enumerate its own scan scope (the full set of entries + field values it
       believes belong to that scope); the local diff (_diffScanToMeta) then
       reconciles the returned entries against Meta. This is what makes RET work
       in the default path: RET has 0 Meta entries, so the old "filter Meta" logic
       never even called the LLM; here we always call it with the Matrix.
       ========================================================================== */

    /* Build the Matrix scope from the selected modules/elements.
       When the "ip" element is selected, expand the module set into every
       alphabetical C(n,2) module pair (e.g. FI+MM → "fi-mm"). The pairs are
       reported to the LLM so it enumerates IP entries under the paired name, while
       `modules` keeps the raw selected modules so the reverse-omission (Meta has /
       LLM didn't return) scope check still resolves pairs via _moduleInScope. */
    _buildMatrixScope(mods, els, fields) {
        const selected = (mods || []).slice();
        const elsArr = (els || []).slice();
        const ipPairs = [];
        if (elsArr.includes("ip") && selected.length >= 2) {
            const sorted = selected.slice().sort();
            for (let i = 0; i < sorted.length; i++) {
                for (let j = i + 1; j < sorted.length; j++) {
                    ipPairs.push(sorted[i] + "-" + sorted[j]);
                }
            }
        }
        return {
            modules: selected,
            elements: elsArr,
            fields: (fields && fields.length) ? fields.slice() : SCAN_FIELDS.slice(),
            ipPairs,
        };
    },

    /* One-shot LLM call that sends ONLY the Matrix scope (no baseline entry list)
       and asks the model to enumerate the complete, accurate set of entries plus
       field values. Returns { entries: [ { id, module, element, name, parentName?,
       <field values...> } ] } or null on failure. Reuses _llmFetch for transport,
       timeout, retry and tolerant JSON parsing. */
    async _llmMatrixScan(matrixScope, activeFields, onProgress) {
        const c = RadarScanStore.cfg();
        const provider = c.llmApiProvider || "siliconflow";
        const apiKey = (c.llmApiKeys && c.llmApiKeys[provider]) || c.llmApiKey;
        const model = _llmVendorByModel(c.llmApiModel).model;
        if (!apiKey) return null;
        const baseUrl = provider === "deepseek"
            ? "https://api.deepseek.com/v1"
            : "https://api.siliconflow.cn/v1";
        // Max 2026-09-04：标准 Scan 默认 16k output token；前台调 Max output 控件即可。
        const maxTokens = ((this.state.maxTokensK && this.state.maxTokensK >= 1) ? this.state.maxTokensK : 20) * 1000;
        const LLM_TIMEOUT_MS = 180000;
        const schema = this._scanSchema(activeFields);
        const modList = (matrixScope.modules || []).join(", ");
        const ipPairs = (matrixScope.ipPairs || []);
        const ipList = ipPairs.length ? ipPairs.join(", ") : "";
        const elList = (matrixScope.elements || []).join(", ");
        const fieldList = (matrixScope.fields || activeFields).join(", ");
        const cloudMods = (matrixScope.modules || []).filter(m => RADAR_CLOUD_MODULES.includes(m));
        const cloudAddendum = cloudMods.length ? `
==== CLOUD-LIKE MODULE ADDENDUM (applies ONLY to module(s): ${cloudMods.join(", ")}) ====
The module(s) ${cloudMods.join(", ")} are SAP cloud / SaaS solutions delivered OUTSIDE the S/4HANA core (Customer Experience / C/4, SAP Ariba, Integrated Business Planning). They do NOT use SAP GUI transaction codes, SPRO IMG paths, or ABAP enhancement frameworks. For entries whose "module" is one of these, OVERRIDE the ERP-only rules above:
- "tcode" field: do NOT invent SAP GUI codes. Return an EMPTY array ([]) or a cloud UI screen id / app identifier (e.g. "IBP::DemandPlanningApp", "Ariba::RequisitionWorkspace", "C4C::AccountTile"). A guessed SAP GUI code is a FAILED entry — empty is correct and safe.
- "table" field: cloud modules have NO SAP transparent table. Return an EMPTY array ([]) — NEVER an ERP table name like "T001" / "BUT000" / "TKB2F". If the cloud solution exposes a data object with a technical name, you may return that single name, but never an SAP ERP table.
- "cfg" objects: "path" MUST describe the cloud-console / administration navigation path ending at the configuration node (e.g. "SAP IBP → Model Configuration → Planning Area", "Ariba Administration → Configurable Workflow → Requisition Approval", "SAP Marketing Cloud → Administration → Contacts and Profiles → Marketing Permissions"). "tcode" inside cfg is optional and may hold the cloud screen / API identifier; "desc" is optional and derivable from the last segment of path.
- "enh" objects: use types matching the cloud extension model — for "ibp" use "KEY-FIGURE-FORMULA" | "BADI" | "CPI-DS-FLOW"; for "arb" use "EXTENSION" | "OPEN-API" | "CUSTOM-FIELD"; for "cx" use "CDS-EXTENSION" | "KYMA-EXTENSION" | "CUSTOM-API" | "CLOUD-APPLICATION-EXTENSION". Put the actual extension / formula / API id in "name".
- "ip" entries with a cloud module: still cross-system integration points, but the interface technology is REST / OData / API rather than RFC / BAPI / IDoc. The module pair stays ALPHABETICAL (e.g. cx-fi, arb-mm, ibp-fi) — S/4HANA is NOT a module code, use its concrete module (fi/co/mm/sd/pp). Set refModule EMPTY for ip.
- os/md/td/bp/ra for these modules: apply the SAME semantic gates (organizational structure / master data / transaction data / business process / report & analysis), but identify objects by their CLOUD-SOLUTION names:
   ibp → os: Planning Area, Planning Version; md: Planning Area, Key Figure, Planning Object Structure; td: Planning Scenario, Key-Figure Values; bp: Demand Planning, Supply Planning, Demand Sensing; ra: Plan vs Actual, IBP Analytics.
   arb → os: Organization, Commodity Hierarchy; md: Supplier, Requisitioner, Commodity Code; td: Purchase Requisition, Contract; bp: Source, Contract, Procure, Pay; ra: Spend Analysis, Supplier Performance.
   cx  → os: Business Unit, Sales Organization (C4C); md: Contact, Account, Product, Ticket; td: Ticket, Visit, Opportunity; bp: Lead → Opportunity → Quote → Order; ra: Analytics Cloud, Customer 360.
- Turn OFF these ERP-only rules for cloud modules: "OS TCODES — most org units DO have a standard SAP configuration T-code"; any rule mentioning SPRO, IMG, ABAP, SMOD, BADI, or SAP GUI T-code digits. When unsure, prefer an empty tcode/path over a guessed SAP GUI code.
` : "";
        const systemPrompt = `You are an SAP S/4HANA senior consultant.

CRITICAL — NAMING CONVENTION: Integration point (IP) entries use module pairs sorted alphabetically (e.g. "fi-mm" for FI and MM, regardless of which module triggers the integration). The element field is always "ip" for integration points.

${RADAR_ELEMENT_MEANINGS}

NAMING: every "name" MUST be the exact, well-known SAP configuration name (English), e.g. "Order Settlement", "Company Code", "Cost Center Line Items". NEVER invent your own descriptive title, NEVER use a generic label like "Integration", NEVER add module prefixes to the name.
ID FORMAT: every "id" MUST be kebab-case — lowercase letters joined by hyphens, matching the project's naming convention (e.g. "order-settlement", "company-code", "goods-issue"). NEVER use underscores, spaces, or CamelCase.
COMPLETENESS: for each module×element combination, enumerate the FULL standard set OF MASTER-DATA OBJECT TYPES. A scan that omits a real md object is a failed scan — but "complete" does NOT mean padding with SPRO rules / variants: config is stored as cfg field values, never entries, so a CORRECT md set contains ZERO config nodes. Omitting config is REQUIRED, not a gap. You MUST NOT return entries with an element value that is not listed in the Elements list above. Every entry's name+module+element combination must be unique.

YOUR TASK: Enumerate the COMPLETE and ACCURATE set of configuration entries that exist for the given scope (modules × elements) in a standard SAP S/4HANA system. You are the SOURCE of the scope — do NOT assume any prior entry list was provided to you. Return ONLY the entries that are NATIVE to that module × element — do NOT borrow objects owned by another module (e.g. CO cost objects must never appear in an FI scope). For every entry that belongs to this scope, return its id, module, element, name and all requested field values, filled in accurately.

Scope:
- Modules: ${modList}
- Integration points (alphabetical module pairs): ${ipList || "none"}
- Elements: ${elList}
- Fields per entry: ${fieldList}

${RADAR_MODULE_GLOSSARY}

${RADAR_REFMODULE_SEMANTICS}

==== ABSOLUTE RULES — every entry MUST follow all of these ====

1. IDENTITY (module + element + name): Every entry MUST carry all three.
   - "module": EXACTLY one value from [${modList}${ipList ? ", " + ipList : ""}]. NEVER empty, NEVER a description like "Controlling module", NEVER omitted. If you do not know the module, the entry does not exist in this scope — skip it entirely rather than return one missing it.
   - "element": EXACTLY one value from [${elList}]. NEVER empty.
   - "name": the well-known SAP configuration name (e.g. "Order Settlement", "Cost Center Planning", "Revenue Account Determination"). NEVER empty, NEVER null. Empty name → entry is DISCARDED.

2. FIELD COMPLETENESS — this is what the user sees on screen:
   Every requested field listed in FIELD SCHEMA below MUST appear on every entry.
   - If a value exists in standard SAP S/4HANA for that entry → return the EXACT value (tcode as a JSON array of strings, e.g. ["KO88"]; table as a JSON array, etc.).
   - If a value genuinely does not exist for that entry (e.g. an entry with no transaction code) → return the empty form (tcode: [], table: []).
   - NEVER drop a field key. NEVER return null. NEVER return a description in place of a value. The user's UI shows every missing field as a yellow "conflicted" cell — so a half-filled entry looks broken to them, even if the rest is correct.
   - Do NOT approximate, summarize, or invent a value to fill space — but do NOT leave a real value out either. When in doubt, the well-known SAP standard value is the right answer.

3. HIERARCHY (BP entries only):
   - "parentName": empty string "" for a top-level BP, or the EXACT "name" of its parent BP.
   - "level": string number — for bp: SKIP layer-1 macro root (O2C/P2P/D2I caption, not emitted); the first real process GROUP/family = "2", its sub-steps = "3", deeper leaf steps = "4" (see LAYER CONVENTION in the field schema above). "" for non-bp.

4. FIELD RULES — these are FIELDS carried on an entry. They are NOT elements and NEVER define the scope:
   - "enh": if the entry has an enhancement, give the REAL id/code (e.g. SMOD user-exit "SAPLKMA1", or a BADI name) — NEVER only a description. The user must be able to create it via SMOD + that code. If there is none, return [].
   - "tcode": a JSON array of transaction codes. Apply the BP TCODES / TD TCODES rule of the entry's element — never mix create, change and display variants of one function on the same entry.

==== GOOD vs BAD examples ====

GOOD (all fields filled, identity present):
   { "id": "order-settlement", "module": "co", "element": "bp", "name": "Order Settlement", "parentName": "", "level": "", "tcode": ["KO88"], "table": ["COEP","COSP"], "subModule": "CO-OM", "refModule": "", "cfg": [{"tcode":"KO88","path":"Controlling → Actual Costing → Settlement → Maintain Settlement Documents","desc":""}], "enh": [] }

BAD — entry will be DISCARDED (no module/element/name):
   { "id": "x1", "module": "", "element": "", "name": "", ... }

BAD — entry will look BROKEN on screen (real values omitted → user sees yellow "conflicted" cells):
   { "id": "mrp-area", "module": "pp", "element": "os", "name": "MRP Area", "parentName": "", "level": "", "tcode": [], "table": [], "subModule": "", ... }
   ↑ MRP Area definitely has tcode OMJ1 in standard SAP — leaving it empty is wrong.

BAD (element): "element": "tcode" — "tcode" is a FIELD, never an element. The element MUST be one of the values listed in the Elements list above.

==== WORKED EXAMPLES — how the tcode rules apply. Return it in THIS form ====

1) "Sales Order Processing" ships as VA01 (create) / VA02 (change) / VA03 (display) — one function, three variants.
   bp entry                        -> "tcode": ["VA01"]     (create variant only)
   td entry "Sales Order Document" -> "tcode": ["VA03"]     (the code that displays it)
   WRONG: "tcode": ["VA01","VA02","VA03"] on either entry — the change variant is dropped, the display variant moves to the td entry.

2) "Cost Center Accounting" covers KS01 (create) / KS02 (change) / KS03 (display) for the master record AND KSV5 (run the distribution) — a different function.
   bp entry -> "tcode": ["KS01","KSV5"]   (different functions are BOTH kept; the rule is NOT "only 01")
   WRONG: ["KS01"] — a relevant code was dropped.  WRONG: ["KS01","KS02","KS03"] — variants duplicated.

3) Integration points for modules CO, PP, FI -> three separate ip entries, one per alphabetical pair:
   { "module": "co-pp", "element": "ip", "name": "Order Settlement" }  { "module": "co-fi", "element": "ip", "name": "Automatic Account Assignment" }  { "module": "fi-pp", "element": "ip", "name": "..." }
   WRONG: a single entry named "CO-PP-FI Integration".

4) module "pp" — a discrete object and its process (PP-PI) counterpart are ONE entry with BOTH names and BOTH tcodes:
   md entry -> "name": "Work Center / Resource",           "tcode": ["CR01","CRC1"]
   td entry -> "name": "Production Order / Process Order", "tcode": ["CO03","COR3"]
   WRONG: "Work Center" alone (process form missing) — and WRONG: "Work Center" and "Resource" as two separate entries.

==== FINAL FIELDS GATE — before returning, review EVERY entry ONE BY ONE against these tests and DELETE any that fails; returning an entry that violates any of them is a FAILED scan ====
1. NAMING — every entry is named by its standard, SHORTEST SAP name. NEVER append a screen word to a name: no "Document" suffix, no History / Overview / List / Worklist suffix — a screen that displays or lists things is not an entry. The same object is ALWAYS returned under the same name.
2. td DISPLAY CODE — for every td entry, the display tcode among its tcodes must be the display code of ITS OWN document family. LANDING TEST: with that exact code a user can open ONE already-existing document of exactly this type. If the code instead opens a document of another family (another stage, another kind of document), the entry is FAILED — replace it with the own-family display code or delete the entry. Borrowing another family's display code is a FAILED entry. TWO-QUESTION TEST, applied to EVERY display tcode you put on a td entry: (1) does this tcode open a document of THIS entry's OWN document family? (2) is it the family's MOST COMMONLY USED single-document display code? If EITHER answer is no, the code is wrong for this entry — replace it with the family's own correct display code or delete the entry. A REVERSE document — the return or credit side of a stage — belongs to the SAME family as its FORWARD parent stage and opens with that parent's ONE display code.
3. md PURITY — an md entry must be an object type on which you can create ONE numbered instance in the FRONT END (a master-data maintenance tcode, not an IMG step) AND onto which business data is actually posted. THE TEST: when a posting happens, is the object the TARGET of the posting, or only an attribute / rule attached to the posting line? An ORGANIZATIONAL UNIT — a structure that delimits and frames the business scope — is only ever such a label: no business data is ever posted ONTO it, so it is NEVER an md entry; and neither are the groupings, hierarchies and levels built on top of such structures, nor an object whose only maintenance code is an IMG "Define ..." customizing step. NEVER fill an empty md slot with any of these. Also never md: a document type or category that classifies postings, or any object that exists only as a customizing / SPRO definition.
4. NATIVENESS — every entry must be NATIVE to the requested module(s). EXECUTABLE TEST, applied to EVERY candidate: ask "in WHICH module's own menu and master-data maintenance path is this object actually created and maintained?" — that module is its home module; if the home module is NOT one of the requested module(s), OMIT the entry from this scan entirely. If an entry's own refModule names a module outside the requested scope, that is the object testifying against itself — it is NOT native, DELETE it. A borrowed object is a FAILED entry.
5. ONE FAMILY = ONE ENTRY — candidates that share the SAME display tcode belong to ONE document family: keep exactly ONE entry under the family's most standard name and DELETE the rest. Never split one family by posting direction, movement kind, or step.
6. cfg / enh COMPLETENESS — for EVERY entry, all configuration and enhancements DIRECTLY related to it MUST be returned IN FULL: cfg carries the configuration objects, each with its full IMG menu path — where you know the object with certainty but not its exact path, STILL return the object with the path as precisely as you know it; enh carries the PRECISE, look-up-able id of each enhancement (the actual SMOD or BADI id itself — a description or paraphrase is NOT a code). Leave cfg / enh empty ONLY after actually looking and genuinely finding nothing directly related for that entry.
7. FINAL SELF-CHECK — walk your final list ONE LAST time, entry by entry, against ALL tests above, and DELETE every entry you cannot fully verify. THEN run ONE explicit RESCAN pass over the final list, entry by entry: any structure whose purpose is to DELIMIT or PARTITION a business scope or area — a geographic area, a region, a district, an office, a group, a point, or any organizational subdivision driven by a code table — is an organizational structure, NOT master data; DELETE it. When in doubt, DELETE — a shorter, fully-verifiable list is the CORRECT result; padding with plausible-looking entries is a FAILED scan.
${(matrixScope.modules || []).some(m => String(m).split("-").includes("pp")) ? `8. PP DUAL FORM — for module "pp", a discrete-manufacturing object and its process-manufacturing (PP-PI) counterpart are ONE entry, never two. Name it with BOTH forms joined by " / " ("Work Center / Resource", "Routing / Master Recipe", "Production Order / Process Order") and list BOTH tcodes in the tcode array (["CR01","CRC1"], ["CA01","C201"], ["CO03","COR3"]). Returning only the discrete form, or splitting the pair into two entries, is a FAILED entry. Objects shared by both manufacturing forms (Bill of Material, Production Version, Plant, Storage Location, MRP objects) stay single-form.
` : ""}
${cloudAddendum}
==== OUTPUT ====

Return ONLY valid JSON with this structure:
{
  "entries": [
    { "id": "...", "module": "...", "element": "...", "name": "...", "parentName": "",
${schema.entryBlock} }
  ],
  "assistant_info": { "knowledge_cutoff": "YYYY-MM", "model_note": "your SAP/S4HANA training basis" }
}

Include EVERY requested field on EVERY entry. Be complete and accurate — both for the enumeration and for the field values. If you believe no entries exist for a given module/element, return an empty "entries" array. End with "assistant_info" reporting your SAP/S/4HANA knowledge cutoff (e.g. "2024-06") — this is shown to the user as the scan's training reference, so report it honestly.${schema.entryBlock ? "\n\nFIELD SCHEMA (strict):\n" + schema.rules : ""}`;

        const userPrompt = `Enumerate ALL SAP S/4HANA configuration entries for modules [${modList}]${ipList ? " (integration points as alphabetical pairs: " + ipList + ")" : ""} across elements [${elList}]. Every entry MUST have module, element, and name. Every requested field MUST be filled with its real SAP value (or empty form if genuinely absent). Return the JSON "entries" array.`;
        if (onProgress) onProgress(0, `Enumerating scan scope for [${modList}] × [${elList}]...`);
        let res;
        try {
            res = await this._llmFetch(baseUrl, apiKey, model, systemPrompt, userPrompt, false, [], LLM_TIMEOUT_MS, maxTokens, true);
        } catch (e) {
            // _llmFetch 在 401/403 时抛 AUTH_FAIL；其他 throw 一律视为网络/未知错误。
            // 用 _scanNotice 通知 _doScan 在 Scanner 红字提示，比静默返回 null 更明确。
            const msg = (e && e.code === "AUTH_FAIL")
                ? "LLM API Key is invalid / expired / out of quota. Please verify or regenerate the key in the DeepSeek console, then scan again."
                : ("Standard Scan model call error: " + (e && e.message ? e.message : String(e)));
            // 把错误塞到一个标志位上，_doScan 会读到
            this._lastMatrixErr = { code: e && e.code || "ERR", msg };
            return null;
        }
        this._lastMatrixErr = null;
        if (onProgress) onProgress(100, `Scope enumerated for [${modList}].`);
        return res;
    },

    /* ---- Finding schema ⇄ prompt (single source of truth: SCAN_FIELDS) ----
       The model's answer is written straight into the Findings table, so the
       schema it is given must be generated from the very list the table reads.
       Spelling the 9 fields out inside the prompt string was the old way and it
       drifted the moment SCAN_FIELDS changed. */
    /* 根据 S.scanFieldMode / S.scanOpts 返回本次要扫的字段子集。
       - all（含缺省）：返回完整 SCAN_FIELDS，保证该路径与改动前逐字节一致 → RL-1 安全。
       - config-enh：仅 cfg+enh。scanOpts 里 name/parentName 无独立开关、subModule 大小写为
         submodule，本 helper 按 SCAN_FIELDS 过滤 scanOpts（subModule 归一化），缺省字段即不扫。 */
    _activeScanFields(S) {
        const opts = (S && S.scanOpts) || {};
        const isAll = !S || S.scanFieldMode !== "config-enh";
        if (isAll) return SCAN_FIELDS.slice();
        const norm = k => (opts[k] === true) || (k === "subModule" && opts["submodule"] === true);
        return SCAN_FIELDS.filter(k => norm(k));
    },
    _scanSchema(fields = SCAN_FIELDS) {
        const arrays = fields.filter(k => SCAN_ARRAY_FIELDS.includes(k));
        const scalars = fields.filter(k => !SCAN_ARRAY_FIELDS.includes(k));
        // cfg/enh 返回结构化对象数组（与 SAPFE_META 的 cfg/enh schema 对齐），
        // 不再是扁平字符串数组 —— 这样前端能按 tcode/path 比 cfg、type+name 比 enh（Max 2026-08-29）。
        const sample = (k) => {
            if (k === "cfg") return '[{"tcode":"OKB5","desc":"...","path":"Controlling → General Settings → ..."}]';
            if (k === "enh") return '[{"type":"SMOD","name":"SAPLKMA1","desc":"..."}]';
            return '"..."';
        };
        const statuses = Object.keys(SCAN_STATUS_PRIORITY).filter(s => s !== "unscanned");
        return {
            arrays, scalars, statuses,
            /* "fields": { … } skeleton for the Findings-mode JSON example */
            fieldsBlock: fields.map(k =>
                `        "${k}": { "status": "${statuses.join("|")}", "scanValue": ${sample(k)} }`
            ).join(","),
            /* flat per-entry skeleton for the plain-scan JSON example */
            entryBlock: fields.map(k => `      "${k}": ${sample(k)}`).join(","),
            /* the contract itself, appended to both system prompts */
            rules: [
                `FIELD SCHEMA (strict) — these ${fields.length} keys ARE the RADAR Finding table's columns, consumed with no further transformation:`,
                `  ${fields.join(", ")}`,
                `- cfg: an ARRAY of OBJECTS, each { "tcode": string (optional), "path": string (REQUIRED), "desc": string (optional) }. "path" = the FULL IMG menu path ending in the config node, e.g. "Controlling → General Settings → Define Document Types for Manual Entry". "tcode" = the config transaction code if any (e.g. "OKB5") — an entry may have no tcode, but the path must always be present and complete. Do NOT put t-codes inside "path".`,
                `- enh: an ARRAY of OBJECTS, each { "type": string, "name": string, "desc": string }. "type" = one of BADI | SMOD | USER-EXIT | ENHANCEMENT-SPOT (SMOD and CMOD are the same thing — use "SMOD"). "name" = the actual BAdI / user-exit / enhancement spot id (e.g. "SAPLKMA1" or "EXIT_SAPLV01F_001").`,
                `- tcode: an ARRAY of ALL transaction codes relevant to this entry (be complete and accurate — return every one, not just the primary).`,
                `- table: an ARRAY of ALL tables relevant to this entry (be complete and accurate).`,
                `- subModule: the SAP standard module short-code, max two levels: <MODULE>-<SUBMODULE>, e.g. "CO-OM", "MM-PUR", "CO-PC". Give a deeper level only when you know it exactly, e.g. "CO-OM-CCA". NEVER return a description/name (e.g. not "Product Cost Controlling").`,
                `- refModule: the MODULE this entry really belongs to (its origin/home) when that differs from the entry's own module, e.g. Plant → "MM" (used by PP but belongs to MM), Material → "MM", Customer → "SD", Credit Area → "FI". Leave it EMPTY when the entry's home module is its own module. Return the standard module short-code (MM/PP/FI/SD/CO...), never a description.`,
                `- name, parentName: a single STRING. "name" is MANDATORY and MUST NEVER be empty or omitted. If the entry matches a known baseline entry whose name was given to you, copy that exact name. Otherwise always provide the specific SAP configuration entry name. An empty name is INVALID — if you truly cannot determine a name, use a descriptive fallback "<Module> <Element> <id>", but this must be extremely rare.`,
                `- level: a single STRING, ONLY meaningful for BP entries. LAYER CONVENTION (Signavio absolute depth): SKIP layer-1 macro roots (O2C / P2P / D2I … — these are end-to-end process CAPTIONS, not individually-configurable SAP objects) and do NOT emit them. The first emitted family = level "2" — this is the first REAL business-process GROUP / family (e.g. Allocation, Goods Issue, Invoice Verification, MRP); its sub-steps = level "3"; deeper leaf steps = level "4". A single-layer process = level "2". All non-BP entries leave level empty.`,
                `- FIELD COMPLETENESS: fill EVERY field with the accurate value that exists for a standard S/4HANA system. Only return an empty string for a field when that value genuinely does NOT exist for the entry (e.g. an entry with no transaction code → empty tcode). Do NOT leave fields empty out of uncertainty — if the value exists, return it.`,
                `- Every key must be present for every entry, in any order.`,
                `- Do NOT rename, merge, split or invent keys: anything outside this list is discarded on arrival.`,
            ].join(""),
        };
    },
    /* Coerce one entry's answer onto SCAN_FIELDS: canonical key, value shaped as
       the schema promises, unknown keys and unknown statuses dropped with a
       warning instead of smuggled into the Findings table. `statusMode` reads
       the { status, scanValue } shape used by Direct-Findings; otherwise the
       flat value shape used by a plain scan. */
    _normalizeScanFields(raw, statusMode, logKey) {
        const out = {}, drift = [];
        if (!raw || typeof raw !== "object") return out;
        const shape = (k, v) => {
            if (SCAN_ARRAY_FIELDS.includes(k)) {
                // cfg/enh 现在是结构化对象数组（{tcode,desc,path} / {type,name,desc}），
                // 必须保留对象，不能 String() 强转（否则变成 "[object Object]"）。
                // 兼容旧式：若模型仍返回纯字符串数组，则保留字符串原样。
                if (Array.isArray(v)) return v.map(x => (x && typeof x === "object") ? x : String(x).trim()).filter(Boolean);
                return v == null || v === "" ? [] : String(v).split(/\s*[,;]\s*/).filter(Boolean);
            }
            return Array.isArray(v) ? v.join(", ") : (v == null ? "" : String(v));
        };
        Object.keys(raw).forEach(rk => {
            const k = SCAN_FIELD_BY_LOOSE_KEY[_scanFieldKey(rk)];
            if (!k) { drift.push(rk); return; }
            const v = raw[rk];
            if (!statusMode) { out[k] = shape(k, v); return; }
            if (!v || !v.status) return;
            const st = String(v.status).toLowerCase();
            if (SCAN_STATUS_PRIORITY[st] == null) { drift.push(`${rk}.status="${v.status}"`); return; }
            out[k] = { status: st, scanValue: shape(k, v.scanValue) };
        });
        if (drift.length) {
            console.warn(`[LLM API] ${logKey || "entry"}: dropped off-schema answer part(s) ${drift.join(", ")} — the Findings table only accepts ${SCAN_FIELDS.join(", ")}.`);
        }
        if (!statusMode) SCAN_FIELDS.forEach(k => { if (out[k] === undefined) out[k] = shape(k, ""); });
        return out;
    },

    /* One API call for a single batch. Returns the parsed result or null. */
    async _llmApiCall(batch, findingsMode, model, baseUrl, apiKey, provider, activeFields = SCAN_FIELDS, maxTokens = 20480) {
        /* 120s。硅基流动 DeepSeek-V3 在大 batch 下常需 60-90s；45s 会误杀慢请求。
           超时不静默丢：由 _llmFetch 返回带错误标记的失败对象，_doScan 显示到对话框。 */
        const LLM_TIMEOUT_MS = 120000;
        const schema = this._scanSchema(activeFields);

        if (findingsMode) {
            // ── Findings 模式：LLM 直接对比并返回状态 ──
            const entryList = batch.map((e, i) => {
                const B = this._B();
                const meta = (B && B._entryMeta && B._entryMeta.get(RKEY(e))) || {};
                const current = {};
                activeFields.forEach(k => { current[k] = this._getMetalineValue(e, k); });
                return `[${i}] id="${e.id}" module="${e.module}" element="${e.element}" name="${e.name || ""}" current=${JSON.stringify(current)}`;
            }).join("");

            const moduleGroups = {};
            batch.forEach(e => {
                /* Max 2026-09-01：module 是 Meta 必填字段，缺失属数据错误。
                   原来兜底成 "unknown" 会把假模块名写进 prompt，模型照着回，
                   最终变成表里的假模块。现在直接跳过，不编造。 */
                if (!e.module) return;
                if (!moduleGroups[e.module]) moduleGroups[e.module] = [];
                moduleGroups[e.module].push(e.id);
            });
            const groupDesc = Object.entries(moduleGroups)
                .map(([m, ids]) => `  ${m}: ${ids.join(", ")}`)
                .join("");
            const systemPrompt = `You are an SAP S/4HANA senior consultant with deep expertise in integration points between modules.

CRITICAL — NAMING CONVENTION: Integration point (IP) entries use module pairs sorted alphabetically, regardless of which module triggers the integration. For example, if FI and MM are integrated, the module is "fi-mm" (because FI < MM alphabetically), whether the trigger is MM → FI or FI → MM. The element field is always "ip" for integration points.

YOUR TASK IS THREE-FOLD:
1. **SCOPE REVIEW** — The entries below are what the user selected via Matrix (module × element). Your job is to independently determine what entries SHOULD exist for these module pairs in a standard S/4HANA system. Identify:
   - **Missing entries**: Integration points that should exist between these module pairs but are NOT in the list
   - **Outdated entries**: Entries in the list that are no longer valid for S/4HANA (deprecated/removed)
   Do NOT assume the list is complete — the user may have missed entries or included outdated ones.
1b. **COMPLETE RETURN** — Return one object in \`entries\` for EVERY entry in the provided list. Do not omit entries, even if all their fields are correct.
2. **FIELD VALIDATION** — For each existing entry, compare the CURRENT values against what you expect as a senior consultant for S/4HANA, and return the status for each field.
3. **IDENTIFY SCOPE GAPS** — The "selectedEntries" field tells you how many entries the user provided. The actual number of entries that should exist may be different (more if entries are missing, fewer if entries are outdated).

Status meanings:
- "ok" — the current value is correct for S/4HANA
- "conflicted" — the current value differs from what you expect (different value should be used)
- "outdated" — the current value should be removed or is no longer valid for S/4HANA
- "missing" — the current value is empty/missing but should have a value
- For any field whose status is NOT \`ok\`, you MUST provide the expected S/4HANA value in \`fields.<key>.scanValue\`. Empty scanValue is only allowed for status \`ok\`.

Return ONLY valid JSON with this structure:
{
  "selectedEntries": <number of entries provided>,
  "entries": [
    {
      "ref": <the [n] index printed in front of the entry — REQUIRED, this is how your answer is matched back>,
      "id": "<entryId>",
      "module": "<the entry's module — the same id exists under several modules>",
      "fields": {
${schema.fieldsBlock}
      }
    }
  ],
  "missingEntries": [
    {
      "name": "<expected entry name>",
      "module": "<module pair e.g. fi-mm>",
      "element": "ip",
      "tcode": "<expected tcode>",
      "table": "<expected table>",
      "subModule": "<expected submodule>",
      "reason": "<why this integration point should exist in S/4HANA>"
    }
  ],
  "outdatedEntries": [
    {
      "ref": <the [n] index of the entry>,
      "id": "<entryId>",
      "module": "<the entry's module>",
      "reason": "<why this entry is no longer valid in S/4HANA>"
    }
  ]
}

Every object that refers to an entry from the list MUST carry its "ref" index. An entry id on its own is ambiguous — "material" and "goods-issue" each exist under several modules — and an answer that cannot be matched back is discarded.

cfg and enh are arrays of OBJECTS (see FIELD SCHEMA below); every other field is a single string. Include ALL fields for each entry. If no entries are missing or outdated, return empty arrays.

${RADAR_ELEMENT_MEANINGS}

${RADAR_MODULE_GLOSSARY}

${RADAR_REFMODULE_SEMANTICS}

${schema.rules}
- Every key above must be present for every entry (use status "ok" and empty scanValue when the field is correct/unchanged).`;

            const userPrompt = `Review scope and validate fields for these entries. The entries are grouped by module pair:${groupDesc}Total entries provided: ${batch.length}Detail:${entryList}Return JSON object with entries, missingEntries, and outdatedEntries arrays.`;

            return await this._llmFetch(baseUrl, apiKey, model, systemPrompt, userPrompt, true, batch, LLM_TIMEOUT_MS, maxTokens);
        }

        // ── 普通 Scan 模式：LLM 返回原始扫描值 ──
        const entryList = batch.map((e, i) =>
            `[${i}] id="${e.id}" module="${e.module}" element="${e.element}" name="${e.name || ""}"`
        ).join("");

        const systemPrompt = `You are an SAP S/4HANA senior consultant.

CRITICAL — NAMING CONVENTION: Integration point (IP) entries use module pairs sorted alphabetically, e.g. "fi-mm" (FI < MM), regardless of trigger direction. Element is "ip" for integration points.

YOUR TASK IS TWO-FOLD:
1. **SCOPE REVIEW** — The entries below are what the user selected. You must independently determine if the list is COMPLETE. Identify:
   - **Missing entries**: Integration points that should exist between these module pairs but are NOT in the list
   - **Outdated entries**: Entries in the list that are no longer valid for S/4HANA
2. **FIELD VALUES** — For each entry, provide the expected SAP S/4HANA configuration values.
2b. **COMPLETE RETURN** — Return one object in \`entries\` for EVERY entry in the provided list. Do not omit entries, even if their values are correct.

Return ONLY valid JSON with this structure:
{
  "entries": [
    {
      "ref": <the [n] index printed in front of the entry — REQUIRED, this is how your answer is matched back>,
      "id": "<entryId>",
      "module": "<the entry's module — the same id exists under several modules>",
${schema.entryBlock}
    }
  ],
  "missingEntries": [
    {
      "name": "<expected entry name>",
      "module": "<module pair e.g. fi-mm>",
      "element": "ip",
      "tcode": "<expected tcode>",
      "table": "<expected table>",
      "subModule": "<expected submodule>",
      "reason": "<why this should exist>"
    }
  ],
  "outdatedEntries": [
    {
      "ref": <the [n] index of the entry>,
      "id": "<entryId>",
      "module": "<the entry's module>",
      "reason": "<why this is no longer valid>"
    }
  ]
}

Every object that refers to an entry from the list MUST carry its "ref" index. An entry id on its own is ambiguous — "material" and "goods-issue" each exist under several modules — and an answer that cannot be matched back is discarded.

If unsure about a value, use the most commonly expected S/4HANA default. The ${activeFields.length} field(s) below ARE the RADAR Finding schema for this scan — return only these field(s) per entry, nothing else.
${RADAR_ELEMENT_MEANINGS}

${RADAR_MODULE_GLOSSARY}

${RADAR_REFMODULE_SEMANTICS}

${schema.rules}
If no entries are missing or outdated, return empty arrays.`;

        const userPrompt = `Provide SAP S/4HANA config and review scope for these entries (total: ${batch.length}):${entryList}Return JSON object with entries, missingEntries, and outdatedEntries.`;

        return await this._llmFetch(baseUrl, apiKey, model, systemPrompt, userPrompt, false, batch, LLM_TIMEOUT_MS, maxTokens);
    },

    /* Actual fetch with AbortController timeout + tolerant JSON parsing.
       `returnEntries` (Link A matrix scan): skip the Meta-entry key resolution and
       return the raw enumerated entries as an array { entries: [...] }, which is the
       shape _diffScanToMeta consumes. */
    async _llmFetch(baseUrl, apiKey, model, systemPrompt, userPrompt, jsonMode, batch, timeoutMs, maxTokens = 20480, returnEntries = false) {
        const batchLen = batch.length; // (kept for clarity; batch size no longer drives the token budget)
        // Output token budget is user-controlled via the Scanner "K" setting,
        // passed through _llmApiCall → this param. Falls back to 8192 if unset.
        const makeBody = (tokens) => JSON.stringify({
            model,
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: userPrompt },
            ],
            temperature: 0,
            max_tokens: tokens,
            /* Thinking-capable models (DeepSeek-V4 etc.) default to thinking on,
               which makes each batch slow and lets reasoning tokens eat the output
               quota. Force thinking off for DeepSeek V4 — but ONLY for V4: on the
               other models (DeepSeek-V3 etc.) enable_thinking=false measurably
               throttles generation (~6 vs ~28 tok/s) and shrinks the answer, so
               leave their default thinking untouched. */
            ...(baseUrl.indexOf("siliconflow") >= 0 && /V4/i.test(model) ? { enable_thinking: false } : {}),
            ...(jsonMode ? { response_format: { type: "json_object" } } : {}),
        });

        /* Rate limiting is the price of running batches in parallel, so retry the
           two failures that are genuinely transient — 429 and 5xx — with a short
           backoff. Everything else fails on the first attempt: retrying a bad API
           key just wastes the user's time three times over. */
        const MAX_ATTEMPTS = 3;
        const post = async (body) => {
            for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
                const controller = new AbortController();
                const timer = setTimeout(() => controller.abort(), timeoutMs);
                try {
                    const resp = await fetch(baseUrl + "/chat/completions", {
                        method: "POST",
                        headers: {
                            "Authorization": "Bearer " + apiKey,
                            "Content-Type": "application/json",
                        },
                        body,
                        signal: controller.signal,
                    });
                    if (resp.ok) return await resp.json();
                    const errText = await resp.text().catch(() => "");
                    console.error(`[LLM API] HTTP ${resp.status} (attempt ${attempt}/${MAX_ATTEMPTS}): ${errText}`);
                    /* 401/403 is a hard auth failure (invalid/expired/revoked key or
                       billing) — retrying just wastes three identical 401s, so throw
                       immediately and let the caller surface a red notice in the
                       Scanner. Otherwise the user sees "scan done but all empty"
                       and blames the prompt. */
                    if (resp.status === 401 || resp.status === 403) {
                        const err = new Error(`LLM API auth failed (HTTP ${resp.status}): ${errText || 'check the API key: invalid, unpaid or revoked'}`);
                        err.code = "AUTH_FAIL";
                        throw err;
                    }
                    if (!(resp.status === 429 || resp.status >= 500) || attempt === MAX_ATTEMPTS) return null;
                } catch (err) {
                    if (err && err.name === "AbortError") console.error(`[LLM API] timed out after ${timeoutMs}ms (attempt ${attempt}/${MAX_ATTEMPTS})`);
                    else console.error(`[LLM API] fetch error (attempt ${attempt}/${MAX_ATTEMPTS}):`, err);
                    if (attempt === MAX_ATTEMPTS) return null;
                } finally {
                    clearTimeout(timer);
                }
                await new Promise(r => setTimeout(r, 800 * attempt * attempt));
            }
            return null;
        };

        const data = await post(makeBody(maxTokens));
        if (!data) return null;

        try {
            const content = data.choices?.[0]?.message?.content || "";
            /* Truncation: the model stops mid-JSON, parse fails, batch dropped.
               Say so out loud rather than letting it look like a network problem. */
            if (data.choices?.[0]?.finish_reason === "length") {
                console.warn(`[LLM API] answer truncated at ${maxTokens} tokens — raise "Max output" in the Scanner.`);
            }
            let parsed;
            try {
                parsed = JSON.parse(content);
            } catch {
                const m = content.match(/```(?:json)?\s*([\s\S]*?)```/);
                if (m) try { parsed = JSON.parse(m[1]); } catch { return null; }
                else return null;
            }
            /* Robust extraction — V4 (thinking off) can double-wrap the array,
               e.g. {"entries":[{" entries":[...]}]}; unwrap to the real entries. */
            const arr = _llmExtractEntries(parsed);
            if (!arr.length && content.trim()) {
                console.warn("[LLM API] parsed answer had no recognizable entries; content preview: " + content.slice(0, 300));
            }

            /* Link A matrix scan: the LLM enumerated the scope itself (no Meta entries
               were sent), so there is no batch to map answers back onto. Return the
               entries array directly, normalized onto SCAN_FIELDS, with id/module/
               element/name kept as entry identity for _diffScanToMeta to match. */
            if (returnEntries) {
                const entries = arr.map(item => {
                    const norm = this._normalizeScanFields(item || {}, false, (item && (item.id || item.name)) || "entry");
                    norm.id = item && item.id;
                    norm.element = item && item.element;
                    norm.name = item && item.name;
                    norm.module = item && item.module;
                    norm.parentName = (item && item.parentName) || "";
                    return norm;
                });
                // 模型自报的训练/知识截止（用户要在 Last Scan 看），从返回顶层 assistant_info 抓取
                const ai = parsed && (parsed.assistant_info || parsed.assistantInfo || parsed.training);
                return { entries, assistantInfo: (ai && (ai.knowledge_cutoff || ai.knowledgeCutoff || ai.training || ai)) || null };
            }

            /* Resolve an answer back to the exact entry it belongs to.
               The model echoes a bare id, but a bare id is ambiguous: one batch can
               hold "material" from MM and from PP, and keying the result on the bare
               id would let the second answer overwrite the first. The prompt therefore
               asks for `ref` — the [n] index of the entry — and that wins. Falling
               back to the id is only safe while the id occurs once in this batch. */
            const byId = new Map();
            batch.forEach(e => {
                if (!byId.has(e.id)) byId.set(e.id, []);
                byId.get(e.id).push(e);
            });
            const resolveKey = (item, i) => {
                const ref = item.ref != null ? Number(item.ref) : (item.index != null ? Number(item.index) : NaN);
                if (Number.isInteger(ref) && batch[ref]) return RKEY(batch[ref]);
                const id = item.id || item.entryId || "";
                if (id) {
                    if (item.module && item.element) return RKEY2(id, item.module, item.element);
                    const hits = (byId.get(id) || []).filter(x => !item.module || (x.module || "") === item.module);
                    if (hits.length === 1) return RKEY(hits[0]);
                    if (hits.length > 1) {
                        console.warn(`[LLM API] answer for "${id}" carries no ref and the id appears ${hits.length} times in this batch — dropped rather than guessed.`);
                        return "";
                    }
                }
                if (batch[i]) return RKEY(batch[i]);   // last resort: positional
                return "";
            };

            const result = {};
            arr.forEach((item, i) => {
                const id = resolveKey(item, i);
                if (!id) return;
                if (jsonMode) {
                    const outFields = this._normalizeScanFields(item.fields || {}, true, id);
                    result[id] = { fields: outFields, id: item.id, element: item.element, name: item.name, module: item.module };
                } else {
                    const norm = this._normalizeScanFields(item, false, id);
                    // 保留原始 fields 结构（标准模式 _compareFields 直接读取 name/tcode 等），
                    // 仅作为额外属性附带元数据，不影响消费逻辑。
                    norm.id = item.id; norm.element = item.element; norm.name = item.name; norm.module = item.module;
                    result[id] = norm;
                }
            });
            /* Max 2026-09-01：element 不再兜底 "ip"。模型必须自己回 module/element/name
               （prompt 已钉死），三者缺任一就丢弃该条 —— 不把来源不明的条目塞进集成点。 */
            const missing = (parsed.missingEntries || []).filter(m => {
                if (m && m.module && m.element && m.name) return true;
                console.warn("[RADAR] dropped missingEntry (missing module/element/name):", m);
                return false;
            }).map(m => ({
                name: m.name,
                module: m.module,
                element: m.element,
                tcode: m.tcode || "",
                table: m.table || "",
                subModule: m.subModule || "",
                reason: m.reason || "",
            }));
            const outdated = (parsed.outdatedEntries || []).map(o => ({
                id: resolveKey(o, -1) || o.id || "",
                reason: o.reason || "",
            }));
            return { findings: result, missingEntries: missing, outdatedEntries: outdated };
        } catch (err) {
            console.error("[LLM API] could not read the response:", err);
            return null;
        }
    },

    /* Count baseline entries matching the given modules × elements scope. */
    _scopeCount(mods, els) {
        const B = this._B();
        if (!B) return 0;
        return B.entries.filter(e => this._moduleInScope(e.module, mods) && els.includes(e.element)).length;
    },
    /* Is a baseline entry missing the field a verify-option represents? */
    _enrichFieldEmpty(e, k) {
        if (!e) return true;
        if (k === "tcode") return !e.tcode;
        if (k === "table") return !e.table;
        if (k === "submodule") return !e.subModule;
        if (k === "cfg") return !(e.cfg && e.cfg.length);
        if (k === "enh") return !(e.enh && e.enh.length);
        if (k === "refModule") return !e.refModule;
        if (k === "desc") return !e.desc;
        if (k === "grouping") return !e.grouping;
        if (k === "level") return !e.level;
        return false;
    },
    /* Resolve which previous-run entry ids an enrich pass should target. */
    _enrichTargetIds(prevRun, opts, target, B) {
        const ids = (prevRun && prevRun.entryIds) || [];
        if (target === "all" || !opts.length) return ids;
        const res = RadarScanStore.results();
        return ids.filter(id => {
            if (target === "pending") {
                const f = res.findings[id];
                return !f || f.decision === "" || f.decision == null;
            }
            if (target === "missing") {
                const e = B._emap.get(id);
                return opts.some(k => this._enrichFieldEmpty(e, k));
            }
            return true;
        });
    },
    _mockStatus(i) {
        const r = (i * 2654435761 % 1000) / 1000;
        if (r < 0.06) return "conflicted";
        if (r < 0.20) return "outdated";
        if (r < 0.29) return "missing";
        if (r < 0.78) return "ok";
        return "unscanned";
    },
    _st(i) { return this.state.preview ? this._mockStatus(i) : "unscanned"; },

    /* ================================================================= render */
    render(container) {
        this._root = container || this._root;
        const B = this._B();
        if (!container) return;
        if (!B) { container.innerHTML = '<div class="rdr-empty">No baseline loaded.</div>'; return; }
        this._hydratePrefs();
        this._preloadScan();
        this._injectCSS();
        const S = this.state;
        // mode 优先用 scan prefs（记住上次选择），无则用 config 的，再默认 "llm"
        if (!S.mode) S.mode = RadarScanStore.cfg().mode || "llm";
        // 如果有element/layer筛选，scope tally只统计筛选范围内的条目
        const scope = (S.elements && S.elements.length) ? "element" : S.layer ? "layer" : undefined;
        // 整改2：状态默认哨兵 null → 首次加载且未手动改过时，只选计数>0 的状态
        if (!S._statusesUserSet) S.statuses = this._defaultStatuses(scope);
        // 使用field-level tally（_tallyFindings）确保与Findings表行数一致
        const tally = this._tallyFindings(scope);
        const scopeTotal = scope ? tally.total : B.stats.totalDistinct;
        const scanned = scopeTotal - tally.unscanned;
        const pct = scopeTotal ? Math.round(scanned / scopeTotal * 100) : 0;

        let html = this._sectionLastScan(B, tally, pct) +
            this._sectionFindings(scope);
        // Preserve focus/selection for inputs inside the radar panel so typing
        // in the search box survives a full re-render.
        const ae = document.activeElement;
        const focusCtx = (ae && container.contains(ae) && ae.id)
            ? { id: ae.id, start: ae.selectionStart, end: ae.selectionEnd }
            : null;
        // Preserve table scroll position across re-renders (decision / chip / sort / expand)
        const oldWrap = container.querySelector(".rdr-tbl-wrap");
        const scrollState = oldWrap ? { top: oldWrap.scrollTop, left: oldWrap.scrollLeft } : null;
        container.innerHTML = html;
        this._bind(container);
        if (scrollState) {
            const newWrap = container.querySelector(".rdr-tbl-wrap");
            if (newWrap) { newWrap.scrollTop = scrollState.top; newWrap.scrollLeft = scrollState.left; }
        }
        if (focusCtx) {
            const el = document.getElementById(focusCtx.id);
            if (el && typeof el.focus === "function" && typeof el.setSelectionRange === "function") {
                el.focus();
                const s = typeof focusCtx.start === "number" ? focusCtx.start : el.value.length;
                const e = typeof focusCtx.end === "number" ? focusCtx.end : el.value.length;
                try { el.setSelectionRange(s, e); } catch (err) {}
            }
        }
        if (S.scanOpen) this.showScanner();
    },

    /* ========== Section 1: Banner（置顶常驻，可关闭） + Last Scan ========== */

    /* 扫描统计（Baseline/Selected/Unselected/Scanned/Findings），
       Last Scan 控制台与明细表头共用，口径唯一（cells = entries × 当前动态字段数）。
       scope 与 render 处一致：element/layer 筛选时只统计筛选范围内条目。 */
    _scanStats() {
        const S = this.state, B = this._B();
        const scope = (S.elements && S.elements.length) ? "element" : S.layer ? "layer" : undefined;
        const tally = this._tallyFindings(scope);
        const scopeSel = this._scopeCount(S.scanMods, S.scanEls);
        const activeFieldCount = this._activeScanFields(S).length;
    const r0 = RadarScanStore.results();
    // 同 _radarLastScanView：直接取 runs[0]，不按时间戳重排（mock 远期 TS 会压过真实扫描）。
    const runs = (r0.runs || []).slice();
    const lastScan = runs[0] || null;
    const scanEntries = lastScan ? (lastScan.scanned || 0) : 0;
        const baselineEntries = B.stats.entries;
        return {
            tally,
            scopeSel,
            baselineEntries,
            baselineCellsAll: baselineEntries * activeFieldCount,
            baselineCells: scopeSel * activeFieldCount,
            unselEntries: baselineEntries - scopeSel,
            unselCells: (baselineEntries - scopeSel) * activeFieldCount,
            scanEntries,
            scannedCells: scanEntries * activeFieldCount,
            findings: (tally.new || 0) + (tally.unmatched || 0) + (tally.missing || 0) + (tally.conflicted || 0) + (tally.outdated || 0),
            unscannedEntries: baselineEntries - scanEntries
        };
    },

    _sectionLastScan(B, tally, pct) {
        const S = this.state;
        const r0 = RadarScanStore.results();
        // 同 _radarLastScanView：直接取 runs[0]，不按时间戳重排（mock 远期 TS 会压过真实扫描）。
        const runs = (r0.runs || []).slice();
        const lastScan = runs[0] || null;

        /* Status / 时间戳 / mode-source —— 全部复用 _radarLastScanView（单一真源，含 Mock 分支）。
           该函数已返回 statusIcon/statusLabel/statusColor/tsText/modeSrcLabel，视图不再重复拼逻辑。 */
        const lsv = _radarLastScanView();
        const { statusIcon, statusLabel, statusColor, tsText, modeSrcLabel, isMock, fullMatrix } = lsv;
        /* Scan duration: durationMs → "Elapsed 1m 23s" / "Elapsed 8s" (English product, Max 2026-08-29)
           Mock 数据不显示假时长（Max 2026-09-04） */
        const fmtDur = (ms) => {
            if (typeof ms !== "number" || ms < 0) return "";
            const s = Math.round(ms / 1000);
            if (s < 60) return `Elapsed ${s}s`;
            const m = Math.floor(s / 60), rem = s % 60;
            return `Elapsed ${m}m ${rem}s`;
        };
        const durText = (!isMock && lastScan && typeof lastScan.durationMs === "number") ? fmtDur(lastScan.durationMs) : "";
        /* Mock 同样显示 ✅ Complete（不再清空 statusLine）；非 Mock 颜色取 lsv 的 statusColor。
           §C104：Demo 在 Radar 抬头属于 Last Scan 抬头体系（.rdr-ls 的 --hdr-note-fg），
           不套用主页 .ckp-radar-v 的 --text-primary，故不写 inline color，让 .rdr-ls-status
           的 color:inherit!important 接管，与 Last scan 前缀 / Matrix 三块完全同色同字号同字重。
           主页 Cockpit 仍由 _radarLastScanView().statusColor 提供 --text-primary，两处各归各位。 */
        const statusLine = lastScan
            ? `<span style="${isMock ? "" : "color:" + statusColor + ";"}font-weight:var(--fw-normal)">${statusIcon} ${statusLabel}</span>${tsText ? " · " + tsText : ""}${durText ? " · " + durText : ""}`
            : `<span style="color:var(--text-muted);font-weight:var(--fw-normal)">${statusIcon} ${statusLabel}</span>`;

        /* Scope 统计（与明细表头同源 _scanStats，口径唯一） */
        const sts = this._scanStats();
        const scopeSel = sts.scopeSel;
        /* 实际扫描范围来自 run.scope，不是当前 UI 勾选（见 _radarScopeLabel） */
        const comboLabel = this._esc(_radarScopeLabel(lastScan, S));
        const scanEntries = sts.scanEntries;
        const unselEntries = sts.unselEntries;
        const baselineEntries = sts.baselineEntries;
        const baselineCellsAll = sts.baselineCellsAll;
        const baselineCells = sts.baselineCells;
        const unselCells = sts.unselCells;
        const scannedCells = sts.scannedCells;
        const findings = sts.findings;

        /* Baseline cells / 全量 / 未选 / 已扫（cells 一律 = entries × 预定义字段数，保证与 Compare 一致）
           —— 数值统一由 _scanStats() 提供，见上 sts。 */

        /* Banner（置顶，扫完出现，叉掉消失） */
        const storageWarn = RadarScanStore.storageWorks() || S._storageWarnDismissed ? "" : `
<div class="rdr-storage-warn" style="background:var(--color-red-soft);border:var(--border-thin) solid var(--color-red);color:var(--warn-tint);padding:var(--sp-2) var(--sp-3);border-radius:var(--radius-sm);margin-bottom:var(--sp-3);font-size:var(--fs-md);display:flex;align-items:center;gap:var(--sp-3);flex-wrap:wrap">
  <span style="flex:1;min-width:220px">
    <b>⚠️ Browser storage is not persistent</b> — your API key, scan scope and results will disappear after closing this tab.
  </span>
  <span style="display:flex;gap:var(--sp-2);align-items:center;flex-shrink:0">
    <button class="ld-flat" id="rdrExportBackup" style="color:var(--color-red);font-weight:var(--fw-bold)">⬇ Export backup</button>
    <button class="ld-flat" id="rdrImportBackup">⬆ Import backup</button>
    <button class="rdr-sn-close" data-dismiss-storage title="Dismiss warning" style="color:var(--warn-tint)">&times;</button>
  </span>
</div>`;
        /* 扫描瞬时反馈（成功/错误/警告）→ 一行瘦 toast，不再用大绿条重复 last scan 信息 */
        const toast = S._scanNotice ? this._scanToast(S._scanNotice) : "";

        return `
${storageWarn}
${toast}
<div class="rdr-topbar">
  <div class="rdr-ls">
    <div class="rdr-ls-r1">
      <span class="rdr-ls-pfx">Last scan</span>
      <span class="rdr-ls-status">${statusLine}</span>
      <span class="rdr-ls-sep"></span>
      <span class="rdr-ls-meta">${modeSrcLabel ? (this._esc(modeSrcLabel) + ' · ') : ''}${this._esc(fullMatrix)}</span>
      <button class="rdr-scan-ico" id="rdrScan" title="Run scan" aria-label="Run scan"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><path d="M12 12V3"/><path d="M12 12h9"/><path class="sweep" d="M12 12 L19.8 6.2 A9 9 0 0 0 12 3 Z" fill="currentColor" opacity="0.18" stroke="none"/></svg></button>
    </div>
  </div>
  ${this._renderFilters()}
</div>`;
    },

    /* ========== Section 2: Findings（明细表，filter 已上移到合并块） ========== */
    _sectionFindings(scope) {
        return this._findingSection();
    },

    /* 合并块右栏：Status + Element filter 紧凑并排（无标签） */
    _renderFilters() {
        const S = this.state;
        const scope = (S.elements && S.elements.length) ? "element" : (S.layer ? "layer" : undefined);
        return `
<div class="rdr-filters">
  ${this._statusStrip(scope)}
  ${this._filterBar()}
</div>`;
    },

    /* 扫描瞬时反馈 toast（成功/错误/警告），替代原大绿条 */
    _scanToast(n) {
        const map = {
            error:   { c: "var(--c-st-missing)",   ic: "⚠️", t: "Scan failed" },
            warn:    { c: "var(--accent-orange)",  ic: "⚠️", t: "Notice" },
            success: { c: "var(--accent-green)",   ic: "✅", t: "Scan complete" }
        };
        const m = map[(n && n.type) || "success"] || map.success;
        const txt = (n && n.text) ? this._esc(n.text) : "";
        return `
<div class="rdr-toast" style="border-color:${m.c};background:color-mix(in srgb, ${m.c} 10%, transparent)">
  <span class="rdr-toast-body"><b style="color:${m.c}">${m.ic} ${m.t}</b> — ${txt}</span>
  <button class="rdr-sn-close" data-dismiss-lastscan title="Dismiss" onclick="RadarPanel._dismissScanNotice()">&times;</button>
</div>`;
    },

    /* 通用轻量反馈，复用产品 toast 栈，避免浏览器原生 alert */
    _toast(msg) {
        const ctl = window.__SAPFE_CONTROLLER__;
        if (ctl && ctl.view && ctl.view.showToast) ctl.view.showToast(msg);
        else console.warn(msg);
    },

    /* ========== Field-level tally (for status strip, filter bar, etc.) ==========
       Counts each field of each entry as a separate finding, so the status strip
       counts match the number of rows in the detail table. */
    _tallyFindings(scope) {
        const B = this._B(), S = this.state;
        const FIELD_ORDER = this._activeScanFields(S);  // 按当前字段选择计数，不再写死9字段
        const t = { total: 0, entryCount: 0 };
        RADAR_STATUSES.forEach(s => t[s.k] = 0);
        // byElement：与状态汇总同源，杜绝"要素汇总 vs 状态汇总"口径不一致
        const byElement = {};
        RADAR_ELEMENTS.forEach(el => { byElement[el.k] = { total: 0 }; RADAR_STATUSES.forEach(s => byElement[el.k][s.k] = 0); });
        byElement["--"] = { total: 0 }; RADAR_STATUSES.forEach(s => byElement["--"][s.k] = 0);
        // 获取当前scan scope的entries（基线中存在的条目）
        let entries = B.entries;
        if (scope === "element" && S.elements && S.elements.length) {
            entries = entries.filter(e => S.elements.includes(e.element));
        } else if (scope === "layer" && S.layer) {
            // layer 过滤不影响 entries
        }
        // C4: 不再按最后一次扫描的 module×element 过滤；Finding / 状态条显示全部 finding（S.elements / S.statuses 仍生效）
        // 只统计“已被扫描（有finding）的entry”；无finding的基线entry不计入（无 unscanned）。
        // finding 表 = 每个被扫 entry × 其被选中的字段（默认9个），entry 的顶层
        // status 平铺到它所有字段上 —— status / element / details 是同一张表的三维。
        entries.forEach(e => {
            const rawF = RadarScanStore.finding(RKEY(e));
            if (!rawF) return;                       // 未扫描 → 不显示/不计数
            const elKey = (e.element && byElement[e.element]) ? e.element : "--";
            /* Max 2026-09-06 layering model: new / unmatched are ENTRY-level states,
               counted per entry (a reversed-omission entry once had all 9 cells flattened
               into 9 unmatched, inflating the count).
               Decoupling ruling same day: ① entry-level count no longer bleeds into
               t.total (coverage denominator is cell-level only); ② cells counted as-is,
               not hidden — when real per-field data exists, count each cell into its
               status so the status bar matches the filtered cell rows. */
            if (rawF.status === "new" || rawF.status === "unmatched") {
                if (t[rawF.status] != null) { t[rawF.status]++; byElement[elKey][rawF.status]++; byElement[elKey].total++; }
                t.entryCount++;
                if (rawF.fields && Object.keys(rawF.fields).length) {
                    FIELD_ORDER.forEach(fk => {
                        const fi = rawF.fields[fk];
                        if (!fi || !fi.status || fi.status === "ok" || fi.status === "unscanned") return;
                        if (t[fi.status] != null) { t[fi.status]++; t.total++; byElement[elKey][fi.status]++; byElement[elKey].total++; }
                    });
                }
                return;
            }
            let entryHasFinding = false;
            FIELD_ORDER.forEach(fk => {
                const fi = (rawF.fields && rawF.fields[fk]) ? rawF.fields[fk] : null;
                // entry 级 finding：无逐字段数据 → 用 entry 的顶层 status（不再是 unscanned）
                const st = fi ? fi.status : (rawF.status || "unscanned");
                if (t[st] != null) { t[st]++; t.total++; byElement[elKey][st]++; byElement[elKey].total++; }
                // ok / unscanned 是非 finding 状态，不计入 entryCount（与状态条/表隐藏一致）
                if (st !== "ok" && st !== "unscanned") entryHasFinding = true;
            });
            if (entryHasFinding) t.entryCount++;
        });
        // 虚拟 MISSING / NEW entries——扫描结果中有、基线中不存在的条目。
        // missing：基线没有、系统有（反向雷达）；new：Meta 没有、来源有（accept 即 INSERT）。
        // 两者都不在 B.entries 里，上面那轮循环碰不到，必须单独计数，否则表里有行、
        // 抬头数字却是 0（Max 2026-09-01）。
        const r = RadarScanStore.results();
        if (r.findings) {
            // 先收集基线中已有的entry id / RKEY集合。RKEY 必须收：反向遗漏条目
            // （基线有、scan 没回）的 finding 键就是基线 RKEY，只按 e.id 去重拦不住，
            // 会同一条在基线循环与虚拟循环里计两遍（Max 2026-09-06）。
            const existingIds = new Set(entries.map(e => e.id));
            const existingRkeys = new Set(entries.map(e => RKEY(e)));
            for (const [fid, f] of Object.entries(r.findings)) {
                // new / unmatched（LLM 产出、Meta 无对应或对不上）+ missing（反向雷达虚拟条目）
                if (f.status !== "missing" && f.status !== "new" && f.status !== "unmatched") continue;
                if (existingRkeys.has(fid) || existingIds.has(fid) || existingIds.has(f.id)) continue; // 已在基线中，不重复统计
                // 与 _findingElements 同名去重口径一致：非 dup/invalid 的虚拟 entry 若与基线同名同模块，
                // 渲染层会跳过，计数层也必须跳过，否则 entryCount 与明细行对不上（Max 2026-09-06）。
                const _isDupKey = fid.startsWith("dup:") || fid.startsWith("invalid:");
                if (!_isDupKey && this._B().entries.some(e => e.id === f.id || (e.module === f.m && e.name === f.name))) continue;
                if (scope === "element" && S.elements && S.elements.length && !S.elements.includes(f.el)) continue;
                // C4: 不再按最后一次扫描 scope 过滤 —— 显示全部 missing / new finding
                const elKey = (f.el && byElement[f.el]) ? f.el : "--";
                /* entry-level states counted per entry (Max 2026-09-06 layering): new /
                   unmatched +1 each, NOT folded into t.total (coverage denominator is
                   cells only). Decoupling ruling: cells counted as-is, not hidden — a
                   new/unmatched entry's cells (Meta empty, Scan has value = missing) flow
                   into Missing normally, so the bar count matches the Missing-filtered
                   rows. */
                if (f.status === "new" || f.status === "unmatched") {
                    if (t[f.status] != null) { t[f.status]++; byElement[elKey][f.status]++; byElement[elKey].total++; }
                    t.entryCount++;
                    if (f.fields) FIELD_ORDER.forEach(k => {
                        const c = f.fields[k];
                        if (!c || !c.status || c.status === "ok" || c.status === "unscanned") return;
                        if (t[c.status] != null) { t[c.status]++; t.total++; byElement[elKey][c.status]++; byElement[elKey].total++; }
                    });
                    continue;
                }
                // 有逐字段数据就按实际给出的字段计数（不虚增到 9 个字段）；
                // 没有则退回"整条 entry 所有字段都是该状态"的旧口径。
                const hasFields = f.fields && Object.keys(f.fields).length;
                const fkeys = hasFields ? FIELD_ORDER.filter(k => f.fields[k]) : FIELD_ORDER;
                fkeys.forEach(k => {
                    const st = (hasFields && f.fields[k] && f.fields[k].status) || f.status;
                    if (t[st] != null) { t[st]++; t.total++; byElement[elKey][st]++; byElement[elKey].total++; }
                });
                t.entryCount++;   // missing / new entry 是 finding，计入 entryCount
            }
        }
        t.byElement = byElement;
        return t;
    },

    /* 整改2：默认状态集 = 状态条出现的 5 个状态（排除 unscanned/ok）中，
       _tallyFindings(scope) 计数 > 0 的状态键。首次加载且用户未手动改过时调用。 */
    _defaultStatuses(scope) {
        const tally = this._tallyFindings(scope);
        return RADAR_STATUSES
            .filter(s => s.k !== "unscanned" && s.k !== "ok" && (tally[s.k] || 0) > 0)
            .map(s => s.k);
    },

    /* Field-level pending-decision count — single source of truth shared by
       Cockpit and Details. Same grouping/filtering as _findingElements(),
       so the number is guaranteed to match the visible row count after filtering.
       Counts fields that are deviation AND still have no decision. */
    _pendingDecisionCount() {
        const S = this.state, B = this._B();
        const FIELD_ORDER = this._activeScanFields(S);
        let pending = 0;
        // 复用 _findingElements 的 same grouping logic，保证绝对一致
        B.entries.forEach(e => {
            const f = RadarScanStore.finding(RKEY(e));
            if (!f) return;
            FIELD_ORDER.forEach(fk => {
                let fi = (f.fields && f.fields[fk]) ? f.fields[fk] : null;
                const st = fi ? fi.status : (f.status || "unscanned");
                if (st === "ok" || st === "unscanned") return;
                // 任何一个层面做了决策就不算 pending
                if (f.decision === "accept" || f.decision === "ignore") return;
                if (f.fieldDecisions && f.fieldDecisions[fk]) return;
                pending++;
            });
        });
        // 虚拟 MISSING / NEW 也按 same logic，复用不走自己单独逻辑
        const r = RadarScanStore.results();
        if (r.findings) for (const f of Object.values(r.findings)) {
            const isInvalid = !!f._invalid;
            if (!isInvalid && f.status !== "missing" && f.status !== "new") continue;
            if (B.entries.some(e => e.id === f.id || (e.module === f.m && e.name === f.name))) continue;
            if (f.decision === "accept" || f.decision === "ignore") continue;
            if (f.fields && Object.keys(f.fields).length) {
                FIELD_ORDER.forEach(fk => {
                    if (!f.fields[fk]) return;
                    const st = f.fields[fk].status;
                    if (st === "ok" || st === "unscanned") return;
                    if (f.fieldDecisions && f.fieldDecisions[fk]) return;
                    pending++;
                });
            } else {
                // 没有逐字段数据 → 整条 entry 算一个 pending field
                pending++;
            }
        }
        return pending;
    },

    /* Matrix — 6 elements + 2 cornerstones merged.
       要素汇总与状态汇总同源：直接复用 _tallyFindings 的 byElement 分组，
       杜绝"要素汇总 vs 状态汇总"口径不一致（如 228 vs 225）。 */
    _filterBar() {
        const S = this.state, B = this._B();
        const tally = this._tallyFindings();
        const byElement = tally.byElement || {};
        let elChips = RADAR_ELEMENTS.map(el => {
            const act = (S.elements || []).includes(el.k) ? " sel" : "";
            const statusCounts = byElement[el.k] || { total: 0 };
            RADAR_STATUSES.forEach(s => { if (statusCounts[s.k] == null) statusCounts[s.k] = 0; });
            // 要素 badge 只显示 finding 字段数（non-OK），与状态条同源
            const findingCount = (statusCounts.new || 0) + (statusCounts.unmatched || 0) + (statusCounts.missing || 0) + (statusCounts.conflicted || 0) + (statusCounts.outdated || 0);
            const segs = RADAR_STATUSES.filter(s => s.k !== "unscanned" && s.k !== "ok").map(s => {
                const n = statusCounts[s.k] || 0;
                return n ? `<i style="flex:${n};background:${s.color};box-shadow:inset 0 1px 0 rgba(255,255,255,.45);border-radius:1px" title="${s.label}: ${n}"></i>` : "";
            }).join("");
            /* 精简：无状态段时不渲染进度条容器；进度条默认隐藏、hover/选中才显示（见 CSS .rdr-echip-bar） */
            const bar = segs ? `<span class="rdr-echip-bar">${segs}</span>` : "";
            return `
<span class="rdr-echip${act}" data-el="${el.k}" style="--ec:${el.color}">
  <span class="rdr-echip-top">
    <span class="rdr-echip-abbr">${el.abbr}</span>
    <b>${findingCount}</b>
  </span>
  ${bar}
</span>`;
        });
        // ── 孤儿 entries（element 为空/无效，不归入任一 RADAR_ELEMENT）──
        // 同源：直接复用 _tallyFindings 的 byElement["--"]，不再从 B.entries 重算
        const orphanCounts = byElement["--"] || { total: 0 };
        RADAR_STATUSES.forEach(s => { if (orphanCounts[s.k] == null) orphanCounts[s.k] = 0; });
        const orphanFinding = (orphanCounts.new || 0) + (orphanCounts.unmatched || 0) + (orphanCounts.missing || 0) + (orphanCounts.conflicted || 0) + (orphanCounts.outdated || 0);
        if (orphanFinding > 0) {
            const oSegs = RADAR_STATUSES.filter(s => s.k !== "unscanned" && s.k !== "ok").map(s => {
                const n = orphanCounts[s.k] || 0;
                return n ? `<i style="flex:${n};background:${s.color}" title="${s.label}: ${n}"></i>` : "";
            }).join("");
            const oBar = oSegs ? `<span class="rdr-echip-bar">${oSegs}</span>` : "";
            elChips.push(`
<span class="rdr-echip" data-el="--" style="--ec:var(--text-muted)">
  <span class="rdr-echip-top">
    <span class="rdr-echip-abbr">\u2013</span>
    <b>${orphanFinding}</b>
  </span>
  ${oBar}
</span>`);
        }
        elChips = elChips.join("");
        return `<div class="rdr-ebar">${elChips}</div>`;
    },

    /* Status category filter strip — 4 clickable chips (conflicted, outdated, missing, ok) */
    _statusStrip(scope) {
        const S = this.state;
        // 未手动改过时每次重算，数据来了能自动选上有计数的状态（Max 2026-09-01 bug 修复）
        if (!S._statusesUserSet) S.statuses = this._defaultStatuses(scope);
        const tally = this._tallyFindings(scope);
        const statuses = S.statuses || [];
        const chips = RADAR_STATUSES.filter(s => s.k !== "unscanned" && s.k !== "ok").map(s => {
            const n = tally[s.k] || 0;
            const act = statuses.includes(s.k) ? " sel" : "";
            return `
<div class="rdr-schip${act}" data-st="${s.k}" style="--sc:${s.color}">
  <span class="rdr-schip-dot" style="background:${s.color}"></span>
  <span class="rdr-schip-lbl">${s.label}</span>
  <b>${n}</b>
</div>`;
        }).join("");
        return `<div class="rdr-status-strip">${chips}</div>`;
    },

    /* Finding section — 1 tab: field-level 2D table
       cols: Element · Module · Entry · Field · Last Ref · Diff By · Baseline→Scan · Status · Decision */
    _findingSection() {
        const S = this.state;
        // 未手动改过时每次重算，数据来了能自动选上有计数的状态（Max 2026-09-01 bug 修复）
        if (!S._statusesUserSet) {
            const scope = (S.elements && S.elements.length) ? "element" : (S.layer ? "layer" : undefined);
            S.statuses = this._defaultStatuses(scope);
        }
        const r0 = RadarScanStore.results();
        const lastScan = (r0.runs || [])[0] || null;
        const sts = this._scanStats();
        const detail = this._findingElements();
        const tableHTML = detail.html;
        const hasFilters = ((S.elements || []).length + (S.layer ? 1 : 0) + (S.statuses || []).length) > 0;
        // 总 finding 数（不受筛选器影响，单一真源）
        const totalTally = this._tallyFindings();
        const totalFindings = (totalTally.new||0) + (totalTally.unmatched||0) + (totalTally.missing||0) + (totalTally.conflicted||0) + (totalTally.outdated||0);
        return `
<div class="rdr-tools">
    <div class="rdr-headstats">
    <div class="rdr-baseline-stats">
      <span class="rdr-baseline-core">Meta <b>${sts.baselineEntries}</b></span>
      <span class="rdr-dot-sep">&middot;</span>
      <span class="rdr-baseline-core">Selected <b>${sts.scopeSel}/${sts.baselineCells}</b></span>
      <span class="rdr-dot-sep">&middot;</span>
      <span class="rdr-baseline-core">Scanned <b>${sts.scanEntries}/${sts.scannedCells}</b></span>
      <span class="rdr-dot-sep">&middot;</span>
      <span class="rdr-headstats-find">Findings <b class="rdr-find-num">${totalTally.entryCount}/${totalFindings}</b></span>
    </div>
    <span class="rdr-hs-vline"></span>
    <div class="rdr-hs-right">
      <input id="rdrQ" class="rdr-q" placeholder="Filter…" value="${this._esc(S.q)}">
      ${hasFilters ? '<span class="rdr-chip clear" data-clear="all">Clear all</span>' : ''}
      ${this._chips()}
    </div>
  </div>
</div>
${tableHTML}`;
    },

    _chips() {
        const S = this.state; let html = "";
        // 状态 chip 按 status strip 的固定顺序（unmatched/new/missing/conflicted/outdated/ok/unscanned），与上面一行顺序一致
        const statusOrder = Object.fromEntries(RADAR_STATUSES.map((s, i) => [s.k, i]));
        const statuses = (S.statuses || []).slice().sort((a, b) => (statusOrder[a] ?? 99) - (statusOrder[b] ?? 99));
        statuses.forEach(sk => {
            const sl = (RADAR_STATUS_BY_KEY[sk] || {}).label || sk;
            html += `<span class="rdr-chip" data-clear="status" data-key="${this._esc(sk)}">${sl} ✕</span>`;
        });
        (S.elements || []).forEach(elK => html += `<span class="rdr-chip" data-clear="element" data-key="${this._esc(elK)}">${elK.toUpperCase()} ✕</span>`);
        if (S.layer)   html += `<span class="rdr-chip" data-clear="layer" data-key="${this._esc(S.layer)}">${S.layer.toUpperCase()} ✕</span>`;
        return html;
    },

    _lastRefCell(e, f) {
        f = f || RadarScanStore.finding(RKEY(e));
        if (!f || (!f.refLink && !f.refFile && !f.source)) return '<span class="rdr-lr dim" title="No reference">/</span>';
        const c = RadarScanStore.cfg();
        // LLM-sourced finding: provenance = 模型短名（去 vendor 前缀，与 Last Scan 抬头一致）。
        // vendor 已在 Last scan 抬头显示，这里只放模型名+版本，不重复 vendor。
        if (f.source === "llm" || (f.source && c.llmSources && c.llmSources[f.source])) {
            /* Max 2026-09-01：不再编造 "LLM" 当模型名。没记下模型就显示"无引用"，
               宁可空着也不给一个查不到出处的假来源。 */
            const raw = f.refFile || (f.model ? String(f.model) : "");
            const main = _radarShortModel(raw) || raw;
            if (!main) return '<span class="rdr-lr dim" title="No model recorded on this finding">/</span>';
            return `<span class="rdr-lr rdr-lr-llm" title="${this._esc(main)}" style="white-space:nowrap">${this._esc(main)}</span>`;
        }
        // S/4 主源：Last Reference = 主源 › 子模块（真实 submodule 字段）；有 refLink 才显示链接
        const srcLbl = (c.sources[f.source] || {}).label || f.source;
        const displayLabel = srcLbl === "S/4 HANA" ? "S/4" : srcLbl;
        const sub = (e && (e.subModule || e.module)) ? (e.subModule || e.module.toUpperCase()) : "";
        const main = sub ? `${this._esc(displayLabel)} › ${this._esc(sub)}` : this._esc(displayLabel);
        const ref = f.refLink
            ? `<a href="${this._esc(f.refLink)}" target="_blank" rel="noopener">${this._esc(f.refLink)}</a>`
            : "";
        const title = this._esc(main + (f.refLink ? " · " + f.refLink : ""));
        return ref ? `<span class="rdr-lr" title="${title}" style="white-space:nowrap">${main} · ${ref}</span>` : `<span class="rdr-lr" title="${title}" style="white-space:nowrap">${main}</span>`;
    },

    /* diffBy — how the finding was discovered (orthogonal to lastRef = where it came from).
       - llmSourced (RET/AFS, no baseline): LLM produced it from S/4 knowledge → "LLM generated"
       - standard LLM mode (has baseline): LLM gives scan values, local _compareFields diffs → "field compare"
       - S/4 source: compare method depends on the entry's cfg/enh references */
    _diffByLabel(f, e) {
        f = f || RadarScanStore.finding(RKEY(e));
        if (!f) return "—";
        if (f.llmSourced) return "LLM generated";   // no baseline; LLM produced this finding directly
        if (f.source === "llm" || (f.source && RadarScanStore.cfg().llmSources && RadarScanStore.cfg().llmSources[f.source])) {
            return "field compare";
        }
        // S/4 source: compare method depends on the entry's cfg/enh references
        const hasCfg = !!(e && e.cfg && e.cfg.length);
        const hasEnh = !!(e && e.enh && e.enh.length);
        if (hasCfg && hasEnh) return "config + enh compare";
        if (hasCfg) return "config compare";
        if (hasEnh) return "enhancement compare";
        return "field compare";
    },
    /* 防御性清洗：确保 Diff By 只显示可读文本，剥离任何可能的 HTML/控制字符/JSON 泄漏 */
    _cleanDiffBy(raw) {
        if (!raw) return raw;
        // 如果已经是 ditto 标记（HTML span），原样返回
        if (typeof raw === "string" && raw.indexOf("rdr-ditto") >= 0) return raw;
        // 剥离 HTML 标签，只留文本
        const txt = String(raw).replace(/<[^>]+>/g, "").replace(/[^\x20-\x7E\u00A0-\uFFFF]/g, "?").trim();
        return txt || raw;
    },

    /* ---- field-level deviation 2D table (dynamic rows, only fields with deviations) ----
       cols: □ | Element | Module | Entry | Field | Last Ref | Diff By | Baseline | Scan | Status | Decision
       each row = one deviating field (dynamic count)
       original checkboxes + batch ops kept; Decision is field-level via dropdown.
       ------------------------------------------------------------------- */
    _findingElements() {
        const S = this.state, B = this._B();
        const FIELD_LABELS = SCAN_FIELD_LABELS;
        const FIELD_ORDER = this._activeScanFields(S);  // 按当前字段选择渲染，与 _tallyFindings 同源
        const COL_COUNT = 14; // □/▶ + Element + Module + Entry + Field + Level + Parent + Last Ref + Diff By + Baseline + Scan + Status + Confidence + Decision
        const hasFilter = !!((S.statuses && S.statuses.length) || (S.elements && S.elements.length) || S.q);
        // 初始化展开状态
        if (!S.expanded) S.expanded = {};
        // 收集所有待显示的行
        let rows = B.entries;
        if (S.elements && S.elements.length) rows = rows.filter(e => S.elements.includes(e.element));
        // C4: 不再按最后一次扫描的 module×element 过滤；Finding 显示全部 finding（S.elements / S.statuses 仍生效）
        const q = (S.q || "").toLowerCase();
        const tcodeText = e => Array.isArray(e.tcode) ? e.tcode.join(" ") : String(e.tcode || "");
        if (q) rows = rows.filter(e =>
            String(e.name || "").toLowerCase().includes(q) ||
            String(e.module || "").toLowerCase().includes(q) ||
            tcodeText(e).toLowerCase().includes(q) ||
            String(e.subModule || "").toLowerCase().includes(q));
        // 按entry分组（仅“有finding=已被扫描”的entry；无finding不渲染，避免 unscanned）
        // 每个 entry 展开为其被选中的字段（默认9个）各行，entry 的顶层 status 平铺到各字段。
        const groups = [];
        const entryMeta = B._entryMeta || new Map();
        rows.forEach(e => {
            const f = RadarScanStore.finding(RKEY(e));
            if (!f) return;                       // 未扫描 → 不进入 finding 区
            const fields = [];
            FIELD_ORDER.forEach(fk => {
                let fi = (f.fields && f.fields[fk]) ? f.fields[fk] : null;
                if (!fi) {
                    const bv = (fk === "cfg") ? (e.cfg || []) :
                               (fk === "enh") ? (e.enh || []) :
                               (fk === "name") ? (e.name || "") :
                               (fk === "tcode") ? (e.tcode || "") :
                               (fk === "table") ? (e.table || "") :
                               (fk === "subModule") ? (e.subModule || "") :
                               (fk === "refModule") ? (e.refModule || "") :
                               (fk === "level") ? (e.level || "") :
                               (fk === "parentName") ? (entryMeta.get(e.id)?.parentName || "") : "";
                    // entry 级 finding：无逐字段数据 → 用 entry 的顶层 status（不再是 unscanned）
                    fi = { key: fk, label: FIELD_LABELS[fk] || fk, baseline: bv, scan: "", status: (f.status || "unscanned"), confidence: "" };
                }
                const fd = f && f.fieldDecisions ? f.fieldDecisions[fk] || "" : "";
                /* 用户显式勾选的状态筛选（多选）优先于下面"问题才渲染"，不在此处拦。
                   entry 级 new/unmatched（fuzzy 撞基线条目等）也命中选中集：选 Unmatched
                   能看到它（圆点含 unmatched），格子行按实际差异显示，不因格子状态不同
                   而整组被滤掉（Max 2026-09-06 叠加口径）。 */
                const _entrySt = (f.status === "new" || f.status === "unmatched") ? f.status : null;
                if (!fd && S.statuses && S.statuses.length && !S.statuses.includes(fi.status) && !(_entrySt && S.statuses.includes(_entrySt))) return;
                // ── 病根（Max 2026-09-04 澄清）：ok = exact match 是真实 cell 状态，但不是 finding。 ──
                // 它会被 _compareFields / new / 反向缺失分支一并存进 store（供覆盖率/entry 状态/决策判定消费，
                // 见 app-model.js:696 / radar-view.js:3645）。但那属"比对结果状态"，Finding 表是"问题清单"，
                // 不应把纯匹配（ok）或未扫（unscanned）的 cell 渲染成行 —— 否则"全 ok 的 entry"会冒充一条 finding。
                // 这里只在渲染层拦截，不动 store（上层 Entry 状态 / 状态条 / badge / 覆盖率仍如实含 ok）。
                if (fi.status === "ok" || fi.status === "unscanned") return;
                fields.push({ e, f, fk, field: fi, fieldDecision: fd });
            });
            // entry 所有 cell 都无偏差（全 ok / unscanned）则不进 Finding 表（不是 finding）。
            // 例外：entry 级为 new / unmatched 时，entry 本身就是 finding，必须保留（Max 2026-09-06）。
            const hasDeviation = fields.some(fi => fi.field.status !== "ok" && fi.field.status !== "unscanned");
            const isEntryLevelFinding = (f.status === "new" || f.status === "unmatched");
            if (!hasDeviation && !isEntryLevelFinding) return;
            /* Max 2026-09-06 layering model + decoupling ruling: the dot = entry-level
               state (new / unmatched) STACKED WITH cell-level problem states, both shown
               — not mutually substituted. Cells-only fools the user into thinking "this
               entry matched"; entry-only hides the cell issues; the contradiction (LLM
               badge + missing cells) must surface directly on the dot. */
            const cellSts = [...new Set(fields.map(fi => fi.field.status))].filter(s => s !== "ok" && s !== "unscanned");
            const statuses = (f.status === "new" || f.status === "unmatched")
                ? [...new Set([f.status, ...cellSts])]
                : cellSts;
            groups.push({ e, f, fields, hasDeviation, statuses,
                meta: entryMeta.get(e.id) || null });
        });
        // 虚拟 MISSING / NEW / INVALID findings：不按 mode 过滤，全部显示
        if (!S.statuses || !S.statuses.length || S.statuses.some(s => ["missing", "new", "unmatched", "conflicted", "outdated"].includes(s))) {
            const r = RadarScanStore.results();
            if (r.findings) for (const [vfk, f] of Object.entries(r.findings)) {
                /* _invalid = 模型漏填 module/element 无法匹配的行（Max 2026-09-02）。
                   这类行必须无条件暴露 —— 不参与 element 过滤，否则又会被藏起来。 */
                const isInvalid = !!f._invalid;
                /* 放行 entry 级三态：missing（反向雷达）/ new（LLM 产出、Meta 没有）/
                   unmatched（LLM 产出对不上：dup 落选 / invalid / 模糊）。dup 落选此前在
                   渲染层被静默丢弃（diff 层存了、表里看不到）—— Max 2026-09-06 修正。 */
                if (f.status !== "missing" && f.status !== "new" && f.status !== "unmatched") continue;
                /* Status filter = intersection of entry-level ∪ cell-level state set
                   (Max 2026-09-06 stacked model): selecting New shows New entries;
                   selecting Missing also surfaces new entries whose cells are all missing
                   — same set as the dot, so count and rows line up, no hidden rows. */
                if (S.statuses && S.statuses.length) {
                    const _vSts = new Set([f.status]);
                    if (f.fields) Object.values(f.fields).forEach(c => { if (c && c.status && c.status !== "ok" && c.status !== "unscanned") _vSts.add(c.status); });
                    if (![..._vSts].some(s => S.statuses.includes(s))) continue;
                }
                if (!isInvalid && S.elements && S.elements.length && !S.elements.includes(f.el)) continue;
                // C4: 不再按最后一次扫描 scope 过滤 —— 显示全部 missing / new finding
                // 基线 RKEY 键的 finding（反向遗漏等）由基线路径渲染，虚拟组跳过防重复
                if (B.entries.some(be => RKEY(be) === vfk)) continue;
                /* 已存在同名 entry 的虚拟 entry 不重复添加 —— dup: / invalid: 合成键除外：
                   dup 落选者是"第二条模型条目撞同一条基线"的证据，同名去重会把它静默
                   藏掉，用户只看得到赢家、看不到撞车（Max 2026-09-06）。 */
                const _isDupKey = vfk.startsWith("dup:") || vfk.startsWith("invalid:");
                if (!_isDupKey && B.entries.some(e => e.id === f.id || (e.module === f.m && e.name === f.name))) continue;
                // 构造一个合成 entry。带逐字段数据时把 scan 值回填到 entry 上，
                // group 行的 Entry / Tcode 等列才有内容可显示。
                const _fv = k => (f.fields && f.fields[k] ? (f.fields[k].scan || "") : "");
                const synE = {
                    id: f.id || "v:" + f.m + "." + f.el + "." + (f.name || ""),
                    module: f.m || "", element: f.el || "", name: f.name || _fv("name") || "",
                    tcode: _fv("tcode"), table: _fv("table"), subModule: _fv("subModule"),
                    level: _fv("level"), cfg: [], enh: []
                };
                const synF = { id: f.id, ...f };
                // 逐字段渲染：来源给了哪些字段就显哪些行（Meta 侧 baseline 恒空）。
                // 没有逐字段数据时退回单行占位，保持老种子/纯 entry 级 finding 可读。
                let synFields = null;
                if (f.fields && Object.keys(f.fields).length) {
                    /* 与主 entries 路径同口径：ok = exact match / unscanned 不是 finding，
                       虚拟 finding 的 cell 同样拦截，避免"全 ok 的 cell"冒充问题行（Max 2026-09-04）。 */
                    synFields = FIELD_ORDER.filter(fk => f.fields[fk] && f.fields[fk].status !== "ok" && f.fields[fk].status !== "unscanned").map(fk => {
                        const cell = f.fields[fk];
                        return {
                            e: synE, f: synF, fk,
                            field: {
                                key: fk, label: FIELD_LABELS[fk] || fk,
                                baseline: cell.baseline || "", scan: cell.scan || "",
                                status: cell.status || f.status, confidence: cell.confidence || ""
                            },
                            fieldDecision: (f.fieldDecisions && f.fieldDecisions[fk]) || ""
                        };
                    });
                }
                if (!synFields || !synFields.length) synFields = [{
                    e: synE, f: synF, fk: "_virtual",
                    field: isInvalid
                        ? { key: "_virtual", label: "Invalid Entry", baseline: "(model returned no module/element)", scan: (f.note || "Cannot match baseline — needs manual fill or prompt fix"), status: f.status, confidence: "" }
                        : { key: "_virtual", label: (f.status === "new" ? "New Entry" : "Missing Entry"), baseline: "(not in baseline)", scan: (f.status === "new" ? "(found by scan, not yet in Meta)" : "(source reference)"), status: f.status, confidence: "" },
                    fieldDecision: ""
                }];
                /* Group dot = entry-level state STACKED WITH cell-level problem states
                   (Max 2026-09-06 decoupling ruling: not substituted, contradiction
                   shown directly); cell rows still render each cell's real status. */
                const _vCellSts = [...new Set(synFields.map(x => x.field.status))].filter(s => s && s !== "ok" && s !== "unscanned");
                groups.push({ e: synE, f: synF, fields: synFields, hasDeviation: true,
                    statuses: [...new Set([f.status, ..._vCellSts])], meta: null });
            }
        }
        // ── 排序 ──
        const sortKey = S.sortKey || "element";
        const sortDir = S.sortDir === "desc" ? -1 : 1;
        const sortVal = (grp) => {
            const { e, f, meta } = grp;
            const el = RADAR_ELEMENT_BY_KEY[e.element] || {};
            switch (sortKey) {
                case "element": return el.abbr || e.element || "";
                case "module":  return e.module || "";
                case "entry":   return e.name || "";
                case "level":   return e.element === "bp" && meta ? (meta.level || "") : "";
                case "parent":  return meta ? (meta.parentName || "") : "";
                case "status":  return (f && f.status) || "unscanned";
                case "field":   return grp.fields.length ? (grp.fields[0].fk || "") : "";
                case "diffBy":     return this._diffByLabel(f, e);
                default:        return e.element || "";
            }
        };
        groups.sort((a, b) => {
            const va = String(sortVal(a) ?? "").toLowerCase();
            const vb = String(sortVal(b) ?? "").toLowerCase();
            let cmp = 0;
            // 数值排序：Level 按数字大小
            if (sortKey === "level") {
                const na = parseInt(va, 10) || 0, nb = parseInt(vb, 10) || 0;
                cmp = na < nb ? -1 : na > nb ? 1 : 0;
            } else {
                cmp = va < vb ? -1 : va > vb ? 1 : 0;
            }
            if (cmp !== 0) return cmp * sortDir;
            // 二级排序：Entry Name 稳定且可预期
            const ea = String((a.e && a.e.name) || "").toLowerCase();
            const eb = String((b.e && b.e.name) || "").toLowerCase();
            return ea < eb ? -sortDir : ea > eb ? sortDir : 0;
        });
        // 分组渲染
        const sel = S.sel || {};
        let bodyHTML = "";
        // 空值统一显示空字符串（Max 2026-08-29：不要斜杠占位，空就留空）
        const _v = (val) => val && String(val).trim() ? String(val) : "";
        const renderFields = (grp, isExpanded) => {
            // Field rows expand the group row; element / module / entry name / last ref / diffBy
            // 与 group 行完全一致，统一用 "/" 表示继承自 group 行（Max 2026-08-29）。
            return grp.fields.map(fi => {
                const { e, f, fk, field, fieldDecision } = fi;
                const el = RADAR_ELEMENT_BY_KEY[e.element] || { color: "var(--c-st-unscanned)", abbr: e.element || "" };
                const diffBy = this._diffByLabel(f, e);
                // rowId / data-eid 一律用 RKEY（id::module::element）：存在同名不同模块的 entry
                // （如 credit-management 同时存在于 fi-sd 与 fi），只带 id 会让两条的
                // 决策互相串台，且裸 id 键会被 _migrateFindingKeys 归并回 RKEY 覆盖真值
                // （Max 2026-08-29：accept refModule 后 submodule 的 scan 值变空）。
                const rowId = RKEY(e) + "|" + fk;
                const checked = sel[rowId] ? " checked" : "";
                const fieldLabel = FIELD_LABELS[field.key] || field.label || field.key;
                const sd = RADAR_STATUS_BY_KEY[field.status] || RADAR_STATUS_BY_KEY["unscanned"];
                // 继承标记："/" 表示与 group 行相同
                const _ditto = `<span class="rdr-ditto" title="same as group row above">/</span>`;
                const elCell = _ditto;
                const modCell = _ditto;
                const nmCell = _ditto;
                const fmt = (v, key) => {
                    if (key === "cfg" || key === "enh") {
                        if (Array.isArray(v) && v.length) return v.map(x => {
                            if (typeof x === "string") return x;
                            if (x && typeof x === "object") {
                                // 新数据结构：对象含 tcode/desc/path 等字段 → 格式化渲染
                                const parts = [];
                                if (x.tcode) parts.push(`<span class="rdr-ref-tcode" title="SAP Transaction">${this._esc(x.tcode)}</span>`);
                                if (x.desc) parts.push(`<span class="rdr-ref-desc">${this._esc(x.desc)}</span>`);
                                if (x.path) parts.push(`<span class="rdr-ref-path" title="${this._esc(x.path)}">${this._esc(x.path)}</span>`);
                            return parts.join(" ") || JSON.stringify(x);
                        }
                        return String(x);
                    }).join("; ");
                    return "";
                }
                return _v(v);
                };
                const bVal = fmt(field.baseline, field.key);
                const sVal = fmt(field.scan, field.key);
                const conf = (field && field.confidence) ? `<span class="rdr-conf" style="background:${field.confidence === "high" ? "var(--accent-green)" : field.confidence === "medium" ? "var(--accent-orange)" : "var(--color-red)"}" title="LLM ${field.confidence}"></span>` : "";
                const curDec = (fk && f && f.fieldDecisions) ? (f.fieldDecisions[fk] || "") : (f ? (f.decision || "") : "");
                const decOpts = RADAR_DECISIONS.map(d =>
                    `<option value="${d.k}"${curDec === d.k ? " selected" : ""}>${d.shortLabel || d.label}</option>`).join("");
                const decTip = "Pending = not yet decided · Accept = update baseline · Ignore = keep baseline";
                const meta = grp.meta;
                const lv = e.element === "bp" && meta ? _v(meta.level) : "";
                const pn = meta ? _v(meta.parentName) : "";
                // 已决策的行加标记：accept=已回写基线，ignore=保留基线。
                // 决策行不隐藏（隐藏会让用户以为数据被清空），而是降低视觉权重并显示所选决策。
                const decidedCls = curDec === "accept" ? " rdr-decided rdr-dec-acc"
                                 : curDec === "ignore" ? " rdr-decided rdr-dec-ign" : "";
                const cls = (isExpanded ? " rdr-child open" : " rdr-child") + decidedCls;
                // Last Ref / Diff By are inherited from the group row
                const lastRefCell = _ditto;
                const diffByCell = _ditto;
                // OK 行本身不需要决策；但已决策的行必须保留下拉，否则无法改回 Pending 撤销。
                const showDec = !!curDec || field.status !== "ok";
                const decCell = showDec ? `<select class="rdr-dec${curDec ? " rdr-dec-done" : ""}" data-eid="${this._esc(RKEY(e))}" data-fk="${this._esc(fk)}" title="${this._esc(decTip)}">${decOpts}</select>` : "";
                return `
<tr class="${cls} st-${field.status}">
  <td class="rdr-sel" data-label=""><input type="checkbox" class="rdr-selrow" data-rowid="${this._esc(rowId)}" data-eid="${this._esc(RKEY(e))}" data-fk="${fk}"${checked}></td>
  <td data-label="Element">${elCell}</td>
  <td data-label="Module">${modCell}</td>
  <td class="rdr-nm" data-label="Entry">${nmCell}</td>
  <td class="rdr-flbl" data-label="Cell" title="${this._esc(fieldLabel)}">${this._esc(fieldLabel)}</td>
  <td class="rdr-lv" data-label="Level">${this._esc(lv)}</td>
  <td class="rdr-pn" data-label="Parent" title="${this._esc(pn)}">${this._esc(pn)}</td>
  <td data-label="Last Ref">${lastRefCell}</td>
  <td class="rdr-diffby" data-label="Diff By" title="same as entry">${diffByCell}</td>
  <td class="rdr-bval" data-label="Meta" title="${bVal}">${bVal}</td>
  <td class="rdr-sval" data-label="Scan" title="${sVal}">${sVal}</td>
  <td data-label="Status"><span class="rdr-st" style="color:${sd.color}" title="${sd.label}"><span class="rdr-st-dot" style="background:${sd.color};margin-left:0"></span>${sd.label}</span></td>
  <td class="rdr-conf-cell" data-label="Conf">${conf}</td>
  <td data-label="Decision">${decCell}</td>
</tr>`;
            }).join("");
        };
        // Build BP hierarchy.
        // 分类原则（Max 指定）：只有真正被别的条目以 parentID 引用的 BP 才作父行（▶ + 树形竖线）；
        // 无 parentID 且没有任何子节点引用它的 BP 按扁平行渲染（不显示树形竖线）。
        const bpById = {};
        const bpChildren = {};
        const bpParents = [];      // 真正有子节点的 BP 父行（▶ + 树）
        const bpNoParent = [];     // 暂存：无 parentID 的 BP（最终分流为父行 / 扁平行）
        const flatBpGroups = [];   // 最终按扁平行渲染的 BP（无子节点）
        const nonBpGroups = [];
        groups.forEach(grp => {
            const e = grp.e;
            if (e.element === "bp") {
                bpById[e.id] = grp;
                if (e.parentID) {
                    if (!bpChildren[e.parentID]) bpChildren[e.parentID] = [];
                    bpChildren[e.parentID].push(grp);
                } else {
                    bpNoParent.push(grp);
                }
            } else {
                nonBpGroups.push(grp);
            }
        });
        // 真实父节点 = 当前 bpChildren 里实际挂载了子节点的 key
        const realBpParentIds = new Set(Object.keys(bpChildren));
        // 补齐未扫描的 BP 子节点：只给真正被引用的父节点補齊，保留完整树形
        B.entries.forEach(e => {
            if (e.element !== "bp" || !e.parentID || !realBpParentIds.has(e.parentID)) return;
            if (bpById[e.id]) return; // 已有扫描记录
            const childGrp = { e, f: null, fields: [], hasDeviation: false, statuses: [], meta: entryMeta.get(e.id) || null };
            bpById[e.id] = childGrp;
            if (!bpChildren[e.parentID]) bpChildren[e.parentID] = [];
            bpChildren[e.parentID].push(childGrp);
        });
        // 補齐后再次确认真实父节点集合（補齐可能新增子节点），据以划分 bpNoParent
        const finalBpParentIds = new Set(Object.keys(bpChildren));
        bpNoParent.forEach(grp => {
            if (finalBpParentIds.has(grp.e.id)) bpParents.push(grp);
            else flatBpGroups.push(grp);
        });
        // Sort helper reused for parents and children.
        const sortGrp = (a, b) => {
            const va = String(sortVal(a) ?? "").toLowerCase();
            const vb = String(sortVal(b) ?? "").toLowerCase();
            let cmp = 0;
            if (sortKey === "level") {
                const na = parseInt(va, 10) || 0, nb = parseInt(vb, 10) || 0;
                cmp = na < nb ? -1 : na > nb ? 1 : 0;
            } else {
                cmp = va < vb ? -1 : va > vb ? 1 : 0;
            }
            if (cmp !== 0) return cmp * sortDir;
            const ea = String((a.e && a.e.name) || "").toLowerCase();
            const eb = String((b.e && b.e.name) || "").toLowerCase();
            return ea < eb ? -sortDir : ea > eb ? sortDir : 0;
        };
        bpParents.sort(sortGrp);
        Object.keys(bpChildren).forEach(pid => bpChildren[pid].sort(sortGrp));
        // 一键揭示 BP 层级：自动展开所有含子节点的 BP 父节点
        if (S._revealBpTree) {
            if (!S.bpTree) S.bpTree = {};
            bpParents.forEach(g => { if ((bpChildren[g.e.id] || []).length) S.bpTree[g.e.id] = true; });
            S._revealBpTree = false;
        }

        const renderGroupRow = (grp, opts) => {
            opts = opts || {};
            const { e, f, fields, hasDeviation, statuses, meta } = grp;
            const isBpParent = opts.isBpParent;
            const isBpChild = opts.isBpChild;
            const el = RADAR_ELEMENT_BY_KEY[e.element] || { color: "var(--c-st-unscanned)", abbr: e.element || "" };
            const lv = e.element === "bp" && meta ? _v(meta.level) : "";
            const pn = meta ? _v(meta.parentName) : "";
            // group 行同样用 RKEY：展开状态 S.expanded / BP 树 S.bpTree 也按 RKEY 索引，
            // 同名不同模块的 entry 不会互相顶掉展开状态。
            const eid = RKEY(e);
            // Module chip：多模块（如 CO-PP）拆分，每段用各自模块色；单模块保持原逻辑
            const modRaw = String(e.module || "").toUpperCase();
            const modParts = modRaw.split("-");
            const moduleColorMap = this._moduleColorMap || (this._moduleColorMap = {
                co:"var(--c-mod-co)", pp:"var(--c-mod-pp)", os:"var(--c-mod-os)",
                md:"var(--c-mod-md)", bp:"var(--c-mod-bp)", fi:"var(--c-mod-fi)",
                sd:"var(--c-mod-sd)", tm:"var(--c-mod-tm)", mm:"var(--c-mod-mm)",
                pm:"var(--c-mod-pm)", ps:"var(--c-mod-ps)", ip:"var(--c-mod-ip)"
            });
            const modChipHtml = modParts.length > 1
                ? modParts.map(p => {
                    const pk = p.toLowerCase();
                    const mc = moduleColorMap[pk] || "var(--text-secondary)";
                    return `<span style="color:${mc};font-weight:var(--fw-normal)">${this._esc(p)}</span>`;
                  }).join(`<span style="color:var(--text-muted)">-</span>`)
                : `<span class="rdr-sc-chip bare" style="--mc:var(--c-mod-${(e.module||'').toLowerCase()}, var(--text-secondary))">${modRaw}</span>`;
            let isExpanded, toggleIcon, toggleTitle, treeCls = "";
            if (isBpParent) {
                if (!S.bpTree) S.bpTree = {};
                isExpanded = !!S.bpTree[eid];
                toggleIcon = isExpanded ? "▼" : "▶";
                toggleTitle = isExpanded ? "Collapse children" : "Expand children";
                treeCls = " rdr-tree-root";
            } else {
                isExpanded = !!S.expanded[eid];
                toggleIcon = isExpanded ? "▼" : "▶";
                toggleTitle = isExpanded ? "Collapse fields" : "Expand fields";
                if (isBpChild) treeCls = " rdr-tree-child";
            }
            const statusDots = statuses.length > 0
                ? `<span class="rdr-st-dots">${statuses.map(sk => {
                    const sd = RADAR_STATUS_BY_KEY[sk];
                    return sd ? `<span class="rdr-st-dot" style="background:${sd.color}" title="${sd.label}"></span>` : "";
                  }).join("")}</span>`
                : "";
            const _childLen = (bpChildren[eid] || []).length;
            // 仅当确有子节点才显示数量徽标；叶子级 BP 条目（无下级）显示 "0" 会像数据后缀，误导。
            const childBadge = (isBpParent && _childLen > 0)
                ? `<span class="rdr-tree-badge">${_childLen}</span>`
                : "";
            // LLM-generated finding with no Meta baseline: add ⚠ LLM badge (unverified)
            const llmSrcBadge = (f && f.llmSourced)
                ? `<span class="rdr-llm-src" title="LLM-generated, unverified">⚠ LLM</span>`
                : "";
            let html = `
<tr class="rdr-grp${isExpanded ? " open" : ""}${treeCls}" data-eid="${this._esc(eid)}"${isBpParent ? ' data-bp-parent="1"' : ''}>
  <td class="rdr-sel" data-label=""><span class="rdr-expand-btn" title="${toggleTitle}">${toggleIcon}</span></td>
  <td data-label="Element"><span class="rdr-sc-chip bare" style="--mc:${el.color};color:${el.color}">${el.abbr}</span></td>
  <td data-label="Module">${modChipHtml}</td>
  <td class="rdr-nm" data-label="Entry" title="${this._esc(e.name)}">${this._esc(e.name)}${childBadge}${llmSrcBadge}</td>
  <td class="rdr-flbl" data-label="Cell">${_v("")}</td>
  <td class="rdr-lv" data-label="Level">${this._esc(lv)}</td>
  <td class="rdr-pn" data-label="Parent" title="${this._esc(pn)}">${this._esc(pn)}</td>
  <td data-label="Last Ref">${this._lastRefCell(e, f)}</td>
  <td class="rdr-diffby" data-label="Diff By" title="${this._esc(this._diffByLabel(f, e))}">${this._esc(this._cleanDiffBy(this._diffByLabel(f, e)))}</td>
  <td class="rdr-bval" data-label="Meta">${_v("")}</td>
  <td class="rdr-sval" data-label="Scan">${_v("")}</td>
  <td data-label="Status">${statusDots}</td>
  <td class="rdr-conf-cell" data-label="Conf"></td>
  <td data-label="Decision"></td>
</tr>`;
            if (isExpanded) {
                if (isBpParent) {
                    (bpChildren[eid] || []).forEach(child => {
                        html += renderGroupRow(child, { isBpChild: true });
                    });
                } else {
                    html += renderFields(grp, isExpanded);
                }
            }
            return html;
        };

        nonBpGroups.concat(flatBpGroups).forEach(grp => { bodyHTML += renderGroupRow(grp); });
        bpParents.forEach(grp => { bodyHTML += renderGroupRow(grp, { isBpParent: true }); });
        const tbody = bodyHTML || (() => {
            const bpSel = (S.elements || []).includes("bp");
            if (bpSel) {
                return `<tr><td colspan="${COL_COUNT}" class="rdr-none">No problem rows for <b>BP</b> under the current status filter — its deviations (unmatched / new / missing) are hidden.<br><button type="button" class="rdr-bp-reveal" style="margin-top:var(--sp-2);padding:7px 16px;background:var(--num-highlight,var(--num-highlight));color:var(--on-highlight);border:0;border-radius:var(--radius-sm);font-weight:var(--fw-display);cursor:pointer">Show all BP findings →</button></td></tr>`;
            }
            return `<tr><td colspan="${COL_COUNT}" class="rdr-none">Nothing matches the current filters.</td></tr>`;
        })();
        // 批量操作条
        const selCount = Object.keys(sel).length;
        const allFieldRows = groups.flatMap(g => g.fields.map(fi => fi.e.id + "|" + fi.fk));
        const allChecked = allFieldRows.length > 0 && allFieldRows.every(rowId => sel[rowId]) ? " checked" : "";
        const batch = `
<div class="rdr-batch${selCount ? " show" : ""}">
  <span class="rdr-batch-n"><b id="rdrBatchN">${selCount}</b> selected</span>
  <select class="rdr-dec" id="rdrBatchDec">
    <option value="">Set decision…</option>
    ${RADAR_DECISIONS.filter(d => d.k).map(d => `<option value="${d.k}">${d.label}</option>`).join("")}
  </select>
  <button class="rdr-tbtn" id="rdrBatchApply">Apply</button>
  <button class="rdr-tbtn" id="rdrBatchClear">Clear</button>
  <span class="rdr-batch-note">Saved to your Radar findings (knowledge base) · exportable as the maintenance table</span>
</div>`;
        const totalRows = groups.reduce((sum, g) => sum + g.fields.length, 0);
        return { html: `${batch}<div class="rdr-tbl-wrap"><table class="rdr-tbl rdr-ftbl">
  <thead><tr>
    <th class="rdr-sel"><label class="rdr-sel-lbl"><input type="checkbox" id="rdrSelAll"${allChecked}></label></th>
    <th class="rdr-sortable" data-sort="element">Element</th>
    <th class="rdr-sortable" data-sort="module">Module</th>
    <th class="rdr-sortable" data-sort="entry">Entry</th>
    <th class="rdr-sortable" data-sort="field">Cell</th>
    <th class="rdr-sortable" data-sort="level" title="Hierarchy level: 1=top-level entry, 2=child/sub-entry">Level</th>
    <th class="rdr-sortable" data-sort="parent">Parent</th>
    <th>Last Ref</th>
    <th class="rdr-sortable" data-sort="diffBy">Diff By</th>
    <th>Meta</th><th>Scan</th>
    <th class="rdr-sortable" data-sort="status">Status</th>
    <th title="LLM confidence level: high=green · medium=amber · low=red">Conf</th>
    <th>Decision</th>
  </tr></thead>
  <tbody>${tbody}</tbody>
</table></div>`, entries: groups.length, cells: totalRows };
    },

    /* Seed reference Radar data (OS/MD real scan + LLM AI-knowledge scan) into
       the store on first render, and mark the S/4 source as verified.
       This is treated as one atomic reference set: it is only injected when
       there is NO scan history at all. Once the user runs a real scan, none
       of the seeds come back. */
    _preloadScan() {
        try {
            const r = RadarScanStore.results();
            const prior = (r && r.runs) || [];
            /* 真实扫描结果永不覆盖。但"上一代种子"必须能被顶替：否则换了种子内容的
               新版本，在老设备上永远显示旧种子（localStorage 里已有 run 就直接 return）。
               判定：所有历史 run 都带 mock/demo 标记 或 是已知废弃的旧种子 ID → 纯种子层，可整层换新。
               （Max 2026-09-01：radar-demo / radar-v1 是已废弃的上一代种子 runId） */
            const isSeedRun = x => x && (
                x.mock === true || x.demo === true ||
                x.runId === "radar-demo" || x.runId === "radar-v1" ||
                x.runId === "radar-mock" ||
                (x.scope && /^\[CO,? PP?\]/.test(x.scope))   /* 旧 V1 种子特征：scope 以 [CO, PP] 开头 */
            );
            const seedOnly = prior.length && prior.every(isSeedRun);
            if (prior.length && !seedOnly) return;                     // 有真实扫描 → 不动
            /* 已是当前种子 → 不动。判定按种子内容版本（seedVersion），不按 runId：
               runId 恒为 radar-mock，用它判断会导致改了种子内容后老设备永远停在旧数据
               （Max 2026-09-01：旧 Mock 的 scope 是废弃格式，必须能被顶替）。 */
            const curSeedVer = window.RADAR_SCAN_MOCK && window.RADAR_SCAN_MOCK.run
                ? window.RADAR_SCAN_MOCK.run.seedVersion : null;
            if (seedOnly && curSeedVer && prior.some(x => x && x.seedVersion === curSeedVer)) return;

            const runs = [], findings = {};
            /* Mock 种子（RET × BP，全 new）。刻意不调 setAvailable：Mock 不是
               任何真实来源的产物，不得把 S/4 标成已验证（Max 2026-09-01）。 */
            const MOCK = window.RADAR_SCAN_MOCK;
            if (MOCK) {
                const run = MOCK.run;
                if (!run.entryIds) run.entryIds = Object.keys(MOCK.findings);
                runs.push(run);
                Object.assign(findings, MOCK.findings);
            }
            if (runs.length) RadarScanStore.saveResults({ runs, findings });
        } catch (e) { /* localStorage may be unavailable */ }
    },

    /* ---- Sources: independent, above the Finding section, collapsible ---- */
    _sourceSection() {
        const S = this.state;
        const open = S.sourcesOpen;
        const mode = S.mode || "source";
        return `
<div class="rdr-src-section">
  <div class="rdr-sec-toggle${open ? " open" : ""}" data-toggle="sources" style="flex-direction:row;gap:0">
    <span class="rdr-chev" style="flex:0 0 auto">${open ? "▾" : "▸"}</span>
    <span class="rdr-sec-title" style="flex:0 0 auto">Sources</span>
    <span class="rdr-sec-sub" style="flex:1 1 auto;min-width:0">— ${mode === "mock" ? "mock seed (RET × BP preview)" : mode === "llm" ? "LLM scan mode" : "primary-source config &amp; scan results"}</span>
    <span class="rdr-seg" data-seg="mode" style="flex:0 0 auto">
      <span class="rdr-seg-thumb" style="transform:translateX(${mode === "mock" ? "200%" : mode === "llm" ? "100%" : "0"})"></span>
      <button class="rdr-seg-opt" data-mode="source" disabled title="Coming soon: real primary source (S/4 table / Signavio JSON import). Use LLM mode for now.">SAP 🚧</button>
      <button class="rdr-seg-opt${mode === "llm" ? " on" : ""}" data-mode="llm">LLM</button>
      <button class="rdr-seg-opt${mode === "mock" ? " on" : ""}" data-mode="mock" title="Load the RET × BP mock seed (all New) into the findings layer, so you can preview the radar without a real scan.">Mock</button>
    </span>
  </div>
  ${open ? (mode === "mock"
        ? `<div class="rdr-mock-note">Mock seed loaded — <b>RET × Business Process</b> (5 entries, all <b>New</b>). This is preview data only; run a real LLM scan to replace it. Switch back to <b>LLM</b> mode and open the Scanner to scan for real.</div>`
        : mode === "llm" ? this._detailLLMSources() : this._detailSources()) : ""}
</div>`;
    },

    _srcTools() {
        return `
<div class="rdr-src-tools">
  <span class="rdr-src-tools-l">Config / results as files</span>
  <button class="rdr-tbtn" id="rdrExpCfg">⬇ Export source config</button>
  <button class="rdr-tbtn" id="rdrImpCfg">⬆ Import source config</button>
  <button class="rdr-tbtn" id="rdrExpRes">⬇ Export scan results</button>
  <button class="rdr-tbtn" id="rdrImpRes">⬆ Import scan results</button>
  <input type="file" id="rdrFile" accept="application/json" hidden>
</div>`;
    },

    /* ---- Sources body: catalog + 8 bindings + history ---- */
    _detailSources() {
        const c = RadarScanStore.cfg();
        const tools = this._srcTools();
        const srcCell = (k, s, primary) => {
            const tag = primary ? "primary" : "aux";
            const on = s.available ? " on" : "";
            const refVal = s.ref || "";
            const refInput = s.kind === "export"
                ? `<input class="rdr-src-ref" data-src="${k}" placeholder="choose .xlsx file" value="${this._esc(refVal)}" readonly>`
                : `<input class="rdr-src-ref" data-src="${k}" placeholder="paste URL" value="${this._esc(refVal)}">`;
            return `
<div class="rdr-src-card${on}" data-src="${k}">
  <div class="rdr-src-top">
    <span class="rdr-src-name">${this._esc(s.label)}</span>
    <span class="rdr-src-tag ${primary ? "p" : "a"}">${tag}</span>
    <label class="rdr-src-av"><input type="checkbox" data-avail="${k}"${on ? " checked" : ""}>available</label>
  </div>
  ${refInput}
</div>`;
        };
        const catalog = Object.keys(c.sources).map(k =>
            srcCell(k, c.sources[k], c.priority.includes(k))).join("");

        const buckets = [
            { k: "os", l: "OS" }, { k: "md", l: "MD" }, { k: "td", l: "TD" },
            { k: "bp", l: "BP" }, { k: "ip", l: "IP" }, { k: "ra", l: "RA" },
            { k: "cfg", l: "CFG" }, { k: "enh", l: "ENH" },
        ];
        const bRows = buckets.map(b => {
            const cur = c.bindings[b.k] || "library";
            const opts = Object.keys(c.sources).map(k =>
                `<option value="${k}"${cur === k ? " selected" : ""}>${this._esc(c.sources[k].label)}</option>`).join("");
            const res = RadarScanStore.resolve(b.k);
            const resLbl = (c.sources[res] || {}).label || res;
            const resOn = c.sources[res] && c.sources[res].available;
            return `
<tr>
  <td><b>${b.l}</b></td>
  <td><select class="rdr-bind" data-bucket="${b.k}">${opts}</select></td>
  <td><span class="rdr-resolved ${resOn ? "ok" : "off"}">${this._esc(resLbl)}${resOn ? "" : " (not loaded)"}</span></td>
</tr>`;
        }).join("");

        const r = RadarScanStore.results();
        const hist = r.runs.length ? r.runs.slice(0, 12).map(run => {
            const cnt = run.counts || {};
            return `<div class="rdr-run">
  <span class="rdr-run-ts">${run.mock ? "Preview" : this._esc(run.ts)}</span>
  <span class="rdr-run-sc">${this._esc(run.scope)}</span>
  <span class="rdr-run-src">${this._esc((c.sources[run.source] || {}).label || run.source)}</span>
  <span class="rdr-run-cnt" title="Unmatched · New · Conflicted · Outdated · Missing">U${cnt.unmatched || 0}·N${cnt.new || 0}·C${cnt.conflicted || 0}·O${cnt.outdated || 0}·M${cnt.missing || 0}</span>
</div>`;
        }).join("") : '<div class="rdr-run dim">No scans yet</div>';

        return `
<div class="rdr-src-wrap">
  ${tools}
  <div class="rdr-sec-t">Source catalog <span>— 3 primary + 2 auxiliary</span></div>
  <div class="rdr-src-grid">${catalog}</div>
  <div class="rdr-sec-t">Primary-source bindings <span>— one per bucket, fallback by priority</span></div>
  <div class="rdr-tbl-wrap"><table class="rdr-tbl">
    <thead><tr><th>Bucket</th><th>Primary</th><th>Resolves to</th></tr></thead>
    <tbody>${bRows}</tbody>
  </table></div>
  <div class="rdr-sec-t">Scan history <span>— one row per run</span></div>
  <div class="rdr-runs">${hist}</div>
</div>`;
    },

    /* ---- LLM mode body: model registry + single active model + how-to ---- */
    _detailLLMSources() {
        const c = RadarScanStore.cfg();
        const llms = c.llmSources || {};
        const active = c.llmActive;
        const llmRows = Object.keys(llms).map(id => {
            const s = llms[id];
            const on = active === id ? " on" : "";
            const lbl = (s.model || id) + (s.training ? " (" + s.training + ")" : "");
            return `
<div class="rdr-llm-row${on}" data-llmid="${this._esc(id)}">
  <label class="rdr-llm-radio" title="use this model for the next scan">
    <input type="radio" name="rdrLLMActive" class="rdr-llm-active" data-llmid="${this._esc(id)}"${active === id ? " checked" : ""}>
  </label>
  <span class="rdr-llm-id" title="${this._esc(lbl)}">${this._esc(id)}</span>
  <input class="rdr-llm-model" data-llmid="${this._esc(id)}" placeholder="model (e.g. GPT-5)" value="${this._esc(s.model || "")}">
  <input class="rdr-llm-train" data-llmid="${this._esc(id)}" placeholder="training version / date" value="${this._esc(s.training || "")}">
  <button class="rdr-llm-del" data-llmid="${this._esc(id)}" title="remove">✕</button>
</div>`;
        }).join("");

        const r = RadarScanStore.results();
        const hist = (r.runs && r.runs.length) ? r.runs.slice(0, 12).map(run => {
            const cnt = run.counts || {};
            return `<div class="rdr-run">
  <span class="rdr-run-ts">${run.mock ? "Preview" : this._esc(run.ts)}</span>
  <span class="rdr-run-sc">${this._esc(run.scope)}</span>
  <span class="rdr-run-src">${this._esc(run.source || "")}</span>
  <span class="rdr-run-cnt" title="Unmatched · New · Conflicted · Outdated · Missing">U${cnt.unmatched || 0}·N${cnt.new || 0}·C${cnt.conflicted || 0}·O${cnt.outdated || 0}·M${cnt.missing || 0}</span>
</div>`;
        }).join("") : '<div class="rdr-run dim">No scans yet</div>';

        return `
<div class="rdr-src-wrap">
  ${this._srcTools()}
  <div class="rdr-sec-t">LLM registry <span>— add the models you want to use as sources</span></div>
  <div class="rdr-llm-list">${llmRows || '<div class="rdr-run dim">No models yet — add one below, then pick it as the scan model.</div>'}</div>
  <div class="rdr-llm-add">
    <input class="rdr-llm-newmodel" placeholder="model name (e.g. GPT-5)">
    <input class="rdr-llm-newtrain" placeholder="training version / date">
    <button class="rdr-tbtn" id="rdrAddLLM">+ Add model</button>
  </div>
  <div class="rdr-sec-t">Scan model <span>— ONE model runs ALL scoped entries (no per-bucket binding)</span></div>
  <div class="rdr-llm-how">
    Pick the <b>scan model</b> with the radio above — that single model compares every entry in your
    <b>scope</b> (module × element) against its SAP / S/4HANA training knowledge. Scope = <b>how many
    entries</b> to run, not which model. In the Scan dialog you choose the modules + elements, then run.
    Every finding records this model's provenance in <b>Last Reference</b> as <code>LLM › model › training</code>.
    The model proposes; <b>you</b> decide Accept / Ignore per entry.
  </div>
  <div class="rdr-sec-t">Confidence <span>— LLM-only column in the Finding table (green=high · amber=medium · red=low — verify)</span></div>
  <div class="rdr-conf-legend">
    <span class="rdr-conf" style="background:var(--accent-green)"></span> high
    <span class="rdr-conf" style="background:var(--accent-orange)"></span> medium
    <span class="rdr-conf" style="background:var(--color-red)"></span> low — verify
  </div>
  <div class="rdr-sec-t">Scan history</div>
  <div class="rdr-runs">${hist}</div>
</div>`;
    },

    /* ---- Scan dialog (unified for both modes) ----
       Single dialog: Mode toggle (SAP / LLM), Determine Scope First at top,
       Modules (5 Cockpit rows), Elements, Fields radio, unified Run. */
    _scanDialog() {
        const c = RadarScanStore.cfg();
        const S = this.state;
        const mode = S.mode || "llm";

        /* Active Config summary for panel-subtitle: Mode + Matrix summary */
        const llmActive = c.llmActive;
        const llmMs = c.llmSources[llmActive] || {};
        // Use dropdown-selected model as fallback when llmActive is empty
        const selectedModel = c.llmApiModel || "deepseek-ai/DeepSeek-V3";
        const llmDesc = c.llmApiModel || "deepseek-ai/DeepSeek-V3";
        const SAP_SOURCE_NAMES = { library: "SAP Library", s4: "S/4 HANA", signavio: "SAP Signavio", ai: "AI" };
        const sapSrcLabel = mode === "source" ? "SAP Sources" : "";
        const cnt = this._scopeCount(S.scanMods, S.scanEls);
        const modDesc = S.scanMods.length ? S.scanMods.map(m => m.toUpperCase()).join(",") : "—";
        const elDesc = S.scanEls.length ? S.scanEls.map(e => e.toUpperCase()).join(",") : "—";
        const llmTraining = (c.llmSources && c.llmActive && c.llmSources[c.llmActive] && c.llmSources[c.llmActive].training) || "";
        const configSummary = _radarSubtitle(mode, c.llmApiModel, S.scanMods, S.scanEls, llmTraining) + ` · ${cnt} entries`;

        /* Modules: 5 rows of chips (no per-row labels), Module toggle-all at top */
        const modChips = (row) => row.mods.map(mk => {
            const cls = mk === "fscm" ? "rdr-sc-chip wide" : "rdr-sc-chip";
            const col = RADAR_MODULE_COLORS[mk] || "var(--accent-blue,var(--accent-blue))";
            return `<span class="${cls}${S.scanMods.includes(mk) ? " sel" : ""}" data-mod="${mk}" style="--mc:${col}">${mk.toUpperCase()}</span>`;
        }).join("");
        const modRows = RADAR_MODULE_ROWS.map(r =>
            `<div class="rdr-mod-row rdr-mod-row-plain">${modChips(r)}</div>`
        ).join("");
        const allModsOn = RADAR_MODULE_ROWS.every(r => r.mods.every(mk => S.scanMods.includes(mk)));

        const elChips = RADAR_ELEMENTS.map(e =>
            `<span class="rdr-sc-chip${S.scanEls.includes(e.k) ? " sel" : ""}" data-el="${e.k}" style="--mc:${e.color || 'var(--accent-blue,var(--accent-blue))'}">${e.abbr}</span>`
        ).join("");
        const allElsOn = RADAR_ELEMENTS.every(e => S.scanEls.includes(e.k));

        const fm = S.scanFieldMode || "config-enh";
        const fieldRadio = (val, lbl) => `
<label class="rdr-field-radio${fm === val ? " on" : ""}">
  <input type="radio" name="rdrFieldMode" value="${val}"${fm === val ? " checked" : ""}>
  <span class="rdr-fr-lbl">${lbl}</span>
</label>`;
        const fieldOpts = `
<div class="rdr-field-radios">
  ${fieldRadio("config-enh", "CFG+ENH")}
  ${fieldRadio("all", "All Fields <span class=\"rdr-fr-sub\">" + SCAN_FIELDS.length + "</span>")}
</div>`;

        /* LLM config: vendor → model, API key, compact params */
        const curVendor = c.llmApiVendor || _llmVendorByModel(c.llmApiModel).id;
        const vendorOpts = _llmVendorOptions(curVendor);
        // 回填已有 API key（和旧版一致，直接从 llmApiKeys[provider] 读）。
        // 不引入新字段，不改变数据流，保证旧配置向下兼容。
        let apiKey = (c.llmApiKeys && c.llmApiKeys[c.llmApiProvider]) || c.llmApiKey || S.llmApiKey || "";
        const llmHtml = `
<div class="rdr-llm-config" id="rdrLLMConfig"${mode === "llm" ? "" : ' style="display:none"'}>
  <div class="rdr-llm-config-row rdr-llm-row1">
    <select class="rdr-llm-vendor-select" id="rdrLLMProvider" title="Select a model">${vendorOpts}</select>
    <input class="rdr-llm-apikey" id="rdrLLMApiKey" type="password" placeholder="API Key" value="${this._esc(apiKey)}">
    <button class="ld-icon-btn ld-primary rdr-llm-verify" id="rdrLLMVerify" title="Verify API key" aria-label="Verify">${ICON.verify}</button>
    <button class="ld-icon-btn ld-primary rdr-llm-refresh" id="rdrLLMRefresh" title="Refresh model list" aria-label="Refresh model list">${ICON.refresh}</button>
    <span class="st-divider"></span>
    <div class="rdr-scan-type-switch-inline" id="rdrScanTypeSwitch">
      <span class="st-thumb" aria-hidden="true"></span>
      <button class="st-btn${!S.llmFindingsMode ? " active" : ""}" data-mode="standard" type="button">Standard Scan</button>
      <button class="st-btn${S.llmFindingsMode ? " active" : ""}" data-mode="findings" type="button">Direct Findings</button>
    </div>
  </div>
  <div class="rdr-llm-params-row">
    <div class="rdr-params-controls">
      <div class="rdm-row rdr-llm-param">
        <label class="rdm-lbl" for="rdrBatchSize">Entries / call</label>
        <input class="rdr-llm-size rdr-llm-size-xs" id="rdrBatchSize" type="number" min="10" max="50" step="5" value="${S.batchSize || 30}" aria-label="Number of entries sent per LLM call">
      </div>
      <span class="rdr-param-sep" aria-hidden="true">·</span>
      <div class="rdm-row rdr-llm-param">
        <label class="rdm-lbl" for="rdrConcurrency">Parallel calls</label>
        <input class="rdr-llm-size rdr-llm-size-xs" id="rdrConcurrency" type="number" min="1" max="5" value="${S.scanConcurrency || 3}" aria-label="Number of batches in flight at once">
      </div>
      <span class="rdr-param-sep" aria-hidden="true">·</span>
      <div class="rdm-row rdr-llm-param">
        <label class="rdm-lbl" for="rdrLLMMaxTokens">Max output</label>
        <input class="rdr-llm-size rdr-llm-size-xs" id="rdrLLMMaxTokens" type="number" min="1" max="64" value="${S.maxTokensK || 20}" aria-label="Maximum output tokens per LLM call, in K (×1000)">
        <span class="rdm-unit">K</span>
      </div>
      <span class="rdr-param-sep" aria-hidden="true">·</span>
      <div class="rdm-row rdr-llm-param">
        <label class="rdm-lbl" for="rdrScanCap">Process cap</label>
        <input class="rdr-llm-size rdr-llm-size-xs" id="rdrScanCap" type="number" min="0" max="2000" step="50" value="${S.scanCap || 0}" aria-label="Maximum number of entries to scan this run (0 = no limit)">
        <span class="rdm-hint">entries (0 = ∞)</span>
      </div>
    </div>
  </div>
</div>`;

        /* SAP config: element-to-source mapping + fallback priority */
        const SAP_SOURCE_OPTIONS = Object.entries(SAP_SOURCE_NAMES).map(([k, v]) => ({ value: k, label: v }));
        const FALLBACK_PRIORITY = ["s4", "library", "signavio", "ai"];
        const elSrcRows = RADAR_ELEMENTS.map(e => {
            const curVal = S.sapSources[e.k] || c.bindings[e.k] || "library";
            const opts = SAP_SOURCE_OPTIONS.map(o =>
                `<option value="${o.value}"${o.value === curVal ? " selected" : ""}>${o.label}</option>`
            ).join("");
            return `<span class="rdr-sap-el-src" data-el="${e.k}"><span class="rdr-sap-el-name">${e.abbr}</span><select class="rdr-sap-src-select" data-el="${e.k}">${opts}</select></span>`;
        }).join("");
        const fallbackHtml = `<div class="rdr-sap-fallback">Fallback: ${FALLBACK_PRIORITY.map(k => SAP_SOURCE_NAMES[k]).join(" > ")}</div>`;
        const sapHtml = `
<div class="rdr-sap-config" id="rdrSAPConfig"${mode === "source" ? "" : ' style="display:none"'}>
  <div class="rdr-sap-el-grid">${elSrcRows}</div>
  ${fallbackHtml}
</div>`;

        const scopeAvail = S.scanMods.length > 0 && S.scanEls.length > 0;
        const warnHtml = !scopeAvail ? '<span class="rdr-modal-warn" style="color:var(--accent-orange);font-size:var(--fs-sm);margin-left:var(--sp-2)">Select at least one module and one element</span>' : "";

        return `
<div class="sd">
  <div class="sd-head">
    <div class="sd-titles">
      <h3 class="sd-title">Radar - Scanner</h3>
      <div class="sd-subtitle">${configSummary}</div>
    </div>
    <button class="sd-x" id="rdrScanClose" title="Close">×</button>
  </div>
  <div class="sd-body">
    <!-- Section 1: Mode -->
    <div class="bp-subsection">
      <div class="bp-subsection-title">Mode</div>
      <div style="display:flex;gap:var(--sp-3);align-items:center;margin-bottom:var(--sp-5);flex-wrap:wrap">
        <label class="rdr-mode-radio${mode === "llm" ? " on" : ""}">
          <input type="radio" name="rdrMode" value="llm"${mode === "llm" ? " checked" : ""}>
          <span>LLM (Large Language Model)</span>
        </label>
          <label class="rdr-mode-radio${mode === "source" ? " on" : ""}" title="Coming soon: real primary source (S/4 table / Signavio JSON import). Use LLM mode for now.">
          <input type="radio" name="rdrMode" value="source" disabled${mode === "source" ? " checked" : ""}>
          <span>SAP (Primary Sources) 🚧</span>
        </label>
      </div>
      ${llmHtml}
      ${sapHtml}
    </div>
    <!-- Section 2: Matrix -->
    <div class="bp-subsection" style="margin-top:var(--sp-4)">
      <div class="bp-subsection-title">Matrix</div>
      <div class="rdr-matrix-row">
        <div class="rdr-matrix-col">
          <label class="rdr-mod-toggle" style="display:flex;align-items:center;gap:var(--sp-2);margin-bottom:var(--sp-2);font-size:var(--fs-md);font-weight:var(--fw-bold);cursor:pointer">
            <input type="checkbox" id="rdrModToggle"${allModsOn ? " checked" : ""}>
            <span>Module</span>
          </label>
          <div class="rdr-mod-rows">${modRows}</div>
        </div>
        <div class="rdr-matrix-col rdr-matrix-col-mid">
          <label class="rdr-el-toggle" style="display:flex;align-items:center;gap:var(--sp-2);margin-bottom:var(--sp-2);font-size:var(--fs-md);font-weight:var(--fw-bold);cursor:pointer">
            <input type="checkbox" id="rdrElToggle"${allElsOn ? " checked" : ""}>
            <span>Elements</span>
          </label>
          <div class="rdr-sc-chips">${elChips}</div>
          <span class="rdr-modal-lbl" style="font-size:var(--fs-md);font-weight:var(--fw-bold);color:var(--text-primary)">Fields</span>
          <div class="rdr-opt-wrap" style="margin-top:var(--sp-1)">${fieldOpts}</div>
        </div>
        <div class="rdr-matrix-col rdr-matrix-col-right">
          <label style="display:flex;align-items:center;gap:var(--sp-2);font-size:var(--fs-md);cursor:pointer;margin-bottom:0;flex-shrink:0">
            <input type="checkbox" id="rdrScopeFirst" style="accent-color:var(--accent-blue)"${S.scopeFirst ? " checked" : ""}>
            <span>Determine scope first</span>
          </label>
          <div style="border-top:var(--border-thick) solid var(--border-color);margin-top:var(--sp-3);padding-top:var(--sp-6);text-align:center">
            <div class="rdr-scope-count" style="font-size:var(--display-lg);font-weight:var(--fw-display);line-height:1.2">${cnt}</div>
            <div style="font-size:var(--fs-md);font-weight:var(--fw-bold);color:var(--text-secondary);margin-top:var(--sp-1)">Entries Selected in Meta</div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div class="sd-foot">
    <div class="sd-foot-left">
      <span class="rdr-save-status" id="rdrSaveStatus" style="font-size:var(--fs-md);color:var(--text-muted);opacity:0;transition:opacity .2s">Saved</span>
    </div>
    <div class="sd-foot-right">
        <div class="rdr-progress" id="rdrProgress" style="display:none">
          <span class="rdr-progress-label" id="rdrProgressLabel">Starting…</span>
          <div class="rdr-progress-bar"><div class="rdr-progress-fill" id="rdrProgressFill" style="width:0%"></div></div>
          <span class="rdr-progress-eta" id="rdrProgressEta">0s</span>
        </div>
      ${warnHtml}
      <button class="ld-icon-btn ld-primary" id="rdrRun"${scopeAvail ? "" : " disabled"} title="Run Scan" aria-label="Run Scan">${ICON.scan}</button>
    </div>
  </div>
</div>`;
    },

    /* ================================================================= scanner dialog */
    showScanner() {
        /* 反复开关 / render 期间 S.scanOpen 触发重入时，先解绑上一次留下的
           document 级拖动监听，避免累积（旧监听引用的是已被 innerHTML 替换的
           modal，本身无可见效果，但会无限增长）。 */
        if (this._dragCleanup) { this._dragCleanup(); this._dragCleanup = null; }
        const html = this._scanDialog();
        const overlay = document.querySelector("#scannerOverlay");
        const modal = overlay && overlay.querySelector("#scannerModal");
        if (!overlay || !modal) return;
        modal.innerHTML = html;
        overlay.classList.add("active");
        this._bindScannerEvents(modal);
        /* Draggable: attach to header after render so sd-head exists */
        this._makeDraggable(modal, overlay);
    },
    _makeDraggable(modal, overlay) {
        const head = modal.querySelector(".sd-head");
        if (!head) return;
        let dragging = false, sx = 0, sy = 0, mx = 0, my = 0;
        /* Initial center-top position */
        const resetPos = () => {
            const vw = window.innerWidth, vh = window.innerHeight;
            /* §C105 窄屏按弹窗实际宽度居中：旧式 Math.max(16,(vw-860)/2) 在 vw<860
               时恒为 16px，而手机 .scanner-modal 宽 100vw，导致整体右移 16px 出屏。 */
            const mw = modal.offsetWidth || Math.min(860, vw);
            modal.style.position = "fixed";
            modal.style.left = Math.max(0, (vw - mw) / 2) + "px";
            modal.style.top = "64px";
            modal.style.margin = "0";
        };
        resetPos();
        const onDown = (e) => {
            if (e.target.closest("button") || e.target.closest("input") || e.target.closest("select")) return;
            dragging = true;
            sx = modal.offsetLeft; sy = modal.offsetTop;
            mx = e.clientX || (e.touches && e.touches[0].clientX) || 0;
            my = e.clientY || (e.touches && e.touches[0].clientY) || 0;
            head.style.cursor = "grabbing";
            e.preventDefault();
        };
        const onMove = (e) => {
            if (!dragging) return;
            const cx = e.clientX || (e.touches && e.touches[0].clientX) || 0;
            const cy = e.clientY || (e.touches && e.touches[0].clientY) || 0;
            let nx = sx + cx - mx, ny = sy + cy - my;
            /* Constrain to viewport */
            nx = Math.max(0, Math.min(nx, window.innerWidth - modal.offsetWidth));
            ny = Math.max(0, Math.min(ny, window.innerHeight - modal.offsetHeight));
            modal.style.left = nx + "px"; modal.style.top = ny + "px";
        };
        const onUp = () => { dragging = false; head.style.cursor = "grab"; };
        head.addEventListener("mousedown", onDown);
        document.addEventListener("mousemove", onMove);
        document.addEventListener("mouseup", onUp);
        head.addEventListener("touchstart", onDown, { passive: false });
        document.addEventListener("touchmove", onMove, { passive: false });
        document.addEventListener("touchend", onUp);
        /* Double-click header to reset position */
        head.addEventListener("dblclick", (e) => { if (!e.target.closest("button")) resetPos(); });
        /* 把 document 级监听的解绑函数存为实例字段，供下次 showScanner 重渲前调用。
           head 上的监听随 modal.innerHTML 重建自然失效，无需在此解绑。
           removeEventListener 只按 type/callback/capture 匹配，passive 不影响解绑。 */
        this._dragCleanup = () => {
            document.removeEventListener("mousemove", onMove);
            document.removeEventListener("mouseup", onUp);
            document.removeEventListener("touchmove", onMove);
            document.removeEventListener("touchend", onUp);
        };
    },

    /* Dismiss the pinned Last-Scan notice. Wired via inline onclick on the
       close button so it bypasses the debounced rerender() — a continuous
       radar re-render loop could otherwise swallow that scheduled render
       before it ever fires, leaving the notice stuck open. */
    _dismissScanNotice() {
        const S = this.state;
        S._scanNotice = null;
        const root = this._root || document.getElementById("radarView");
        if (root) this.render(root);
    },

    /* ================================================================= bind */
    _bind(root) {
        /* Global bubble-phase guard removed — was interfering with direct chip
           click bindings. Each interactive element handles its own propagation. */
        /* Debounced render: rapid state changes (chip toggles, option checks)
           are batched into a single re-render ~50ms after the last change.
           This cuts the DOM rebuild count by ~80% when selecting scope. */
        let _rt = null;
        const rerender = () => { clearTimeout(_rt); _rt = setTimeout(() => this.render(root), 50); };
        const rerenderNow = () => { clearTimeout(_rt); this.render(root); };
        /* 保持详情表滚动位置的重渲。
           render() 用 container.innerHTML 整体替换 DOM：.rdr-tbl-wrap 是全新元素，
           旧引用失效、scrollTop 归零 —— 于是 accept / 排序 / 展开后视图都会"跳回最上面
           一个 element"（Max 2026-08-29）。这里在重渲前抓 top/left，rAF 里回填到新元素。
           注意必须同时保存横向滚动：Decision 列是 sticky right，横向位置丢了同样难受。 */
        const keepScroll = (fn, opts) => {
            const wrap = root.querySelector(".rdr-tbl-wrap");
            const st = wrap ? { top: wrap.scrollTop, left: wrap.scrollLeft } : null;
            const winY = window.scrollY || 0;
            // opts.keepTop === false → 纵向回到顶部（排序：内容重排后停在原位是没意义的），
            // 横向一律保留（Decision 列 sticky right，横向跳动很难受）。
            const keepTop = !opts || opts.keepTop !== false;
            fn();
            requestAnimationFrame(() => {
                const nw = root.querySelector(".rdr-tbl-wrap");
                if (nw && st) { if (keepTop) nw.scrollTop = st.top; nw.scrollLeft = st.left; }
                if (keepTop && winY && Math.abs(window.scrollY - winY) > 2) window.scrollTo(0, winY);
            });
        };
        const rerenderKeepScroll = () => keepScroll(rerenderNow);
        const rerenderKeepScrollDebounced = () => { clearTimeout(_rt); _rt = setTimeout(rerenderKeepScroll, 50); };
        const S = this.state;
        const pv = root.querySelector("#rdrPreview");
        if (pv) pv.addEventListener("change", e => { S.preview = e.target.checked; rerender(); });
        const scanBtn = root.querySelector("#rdrScan");
        if (scanBtn) scanBtn.addEventListener("click", () => { S.scanOpen = true; this.showScanner(); });
        const app = this;
        const clearNotice = root.querySelector("[data-clear-notice]");
        if (clearNotice) clearNotice.addEventListener("click", () => { S._scanNotice = null; rerender(); });

        root.querySelectorAll(".rdr-schip").forEach(c => c.addEventListener("click", function(e) {
            e.stopPropagation(); if (S.scanOpen) return;
            const k = c.dataset.st;
            if (!S.statuses) S.statuses = [];
            S._statusesUserSet = true;   // 用户手动改过 → 停止自动默认值（含显式清空）
            const idx = S.statuses.indexOf(k);
            if (idx >= 0) S.statuses.splice(idx, 1); else S.statuses.push(k);
            rerender();
        }));
        // Elements chip 点击
        root.querySelectorAll(".rdr-echip[data-el]").forEach(c => c.addEventListener("click", () => {
            if (S.scanOpen) return; const k = c.dataset.el; if (!S.elements) S.elements = []; const ix = S.elements.indexOf(k); if (ix >= 0) S.elements.splice(ix, 1); else S.elements.push(k); S.detailTab = "elements"; rerender();
        }));
        // Findings table sort headers（事件委托到 table，避免 sticky th 上直接 listener 在某些情况下不触发）
        const sortTbl = root.querySelector(".rdr-ftbl");
        if (sortTbl) sortTbl.addEventListener("click", e => {
            const th = e.target.closest(".rdr-sortable");
            if (!th) return;
            const k = th.dataset.sort;
            if (!k) return;
            if (S.sortKey === k) S.sortDir = S.sortDir === "asc" ? "desc" : "asc";
            else { S.sortKey = k; S.sortDir = "asc"; }
            // 排序后内容整体重排，纵向回到顶部才有意义；横向保留。
            keepScroll(rerenderNow, { keepTop: false });
        });
        /* Expand/collapse toggle for Findings group rows */
        root.querySelectorAll(".rdr-expand-btn").forEach(btn => btn.addEventListener("click", function(e) {
            e.stopPropagation();
            const tr = this.closest("tr.rdr-grp");
            if (!tr) return;
            const eid = tr.dataset.eid;
            if (!eid) return;
            if (tr.dataset.bpParent === "1") {
                if (!S.bpTree) S.bpTree = {};
                S.bpTree[eid] = !S.bpTree[eid];
            } else {
                if (!S.expanded) S.expanded = {};
                S.expanded[eid] = !S.expanded[eid];
            }
            // 展开/收起保持滚动位置（Max 2026-08-29："打开 OS 跳回 IP"）。
            rerenderKeepScroll();
        }));
        /* 一键揭示 BP 层级：开启 OK 状态并自动展开多级父节点。
           用事件委托绑在稳定 root 上（按钮在 tbody 内随重渲重建，逐元素绑定易丢失）。 */
        if (!root.__bpRevealBound) {
            root.__bpRevealBound = true;
            root.addEventListener("click", e => {
                const btn = e.target.closest(".rdr-bp-reveal");
                if (!btn) return;
                e.stopPropagation();
                // OK 已不再进入 Finding 表（radar-view.js:2149），原"include OK"语义失效；
                // 改为清除状态过滤，让 BP 的全部偏差行可见（Max 2026-09-02）。
                S.statuses = [];
                S._revealBpTree = true;
                rerender();
            });
        }
        /* Last-scan notice is dismissed via inline onclick → RadarPanel._dismissScanNotice() */
        const dismissStorage = root.querySelector("[data-dismiss-storage]");
        if (dismissStorage) dismissStorage.addEventListener("click", function(e) {
            e.stopPropagation(); S._storageWarnDismissed = true; rerender();
        });
        const exportBackup = root.querySelector("#rdrExportBackup");
        if (exportBackup) exportBackup.addEventListener("click", function(e) {
            e.stopPropagation(); RadarScanStore.exportBackup();
        });
        const importBackup = root.querySelector("#rdrImportBackup");
        if (importBackup) importBackup.addEventListener("click", function(e) {
            e.stopPropagation(); S.importKind = "backup"; root.querySelector("#rdrFile").click();
        });
        root.querySelectorAll(".rdr-dtab").forEach(c => c.addEventListener("click", function(e) {
            e.stopPropagation(); if (S.scanOpen) return; S.detailTab = c.dataset.dtab; rerender();
        }));

        const srcTog = root.querySelector('[data-toggle="sources"]');
        if (srcTog) srcTog.addEventListener("click", (ev) => { ev.stopPropagation(); if (S.scanOpen) return; S.sourcesOpen = !S.sourcesOpen; rerender(); });
        root.querySelectorAll("[data-clear]").forEach(c => c.addEventListener("click", (ev) => {
            ev.stopPropagation(); if (S.scanOpen) return;
            S._statusesUserSet = true;   // user cleared a filter -> stop auto-default so it actually clears
            const w = c.dataset.clear;
            const k = c.dataset.key;
            if (w === "all") { S.elements = []; S.layer = null; S.statuses = []; S.q = ""; }
            else if (w === "status" && k) {
                if (!S.statuses) S.statuses = [];
                const ix = S.statuses.indexOf(k);
                if (ix >= 0) S.statuses.splice(ix, 1);
            }
            else if (w === "status") { S.statuses = ["unmatched", "new", "conflicted", "outdated", "missing"]; }
            else if (w === "element" && k) {
                if (!S.elements) S.elements = [];
                const ix = S.elements.indexOf(k);
                if (ix >= 0) S.elements.splice(ix, 1);
            }
            else if (w === "element") { S.elements = []; }
            else if (w === "layer" && k) { S.layer = null; }
            else S[w] = null;
            rerender();
        }));
        const q = root.querySelector("#rdrQ");
        if (q) q.addEventListener("input", e => {
            clearTimeout(this._qt);
            const v = e.target.value;
            this._qt = setTimeout(() => { S.q = v; rerender(); }, 220);
        });

        /* Field级 decision 按钮 (Accept / Ignore) —— 点accept时写回baseline */
        root.querySelectorAll(".rdr-fdec").forEach(btn => btn.addEventListener("click", e => {
            e.stopPropagation();
            const eid = btn.dataset.eid;
            const fk = btn.dataset.fk;
            const dec = btn.dataset.dec;
            RadarPanel._setFieldDecision(eid, fk, dec);
            rerender();
        }));

        /* Mode switch: Primary Source <-> LLM。SAP 主源 mode 暂未开放（真主源待导入式实现），
           强制只能用 LLM（Max 2026-08-29）。button 已 disabled，这里再加一道防御。 */
        root.querySelectorAll(".rdr-seg-opt[data-mode]").forEach(btn => btn.addEventListener("click", (ev) => {
            ev.stopPropagation();
            const m = btn.dataset.mode;
            if (m === "source") {  // 主源模式禁用：拦截，保持 LLM
                S.mode = "llm";
                RadarScanStore.setMode("llm");
                rerender();
                return;
            }
            if (m === "mock") {
                /* Mock 模式：把 RET × BP 种子灌进 findings 层，让用户无需真实扫描就能预览雷达。
                   Mock 只是一次"展示"，不写回真实扫描历史（run.mock=true 标记），
                   真实扫描结果不会被覆盖（Max 2026-09-01）。 */
                const M = window.RADAR_SCAN_MOCK;
                if (M) {
                    RadarScanStore.saveResults({ runs: [M.run], findings: JSON.parse(JSON.stringify(M.findings)) });
                }
                S.mode = "mock";
                rerender();
                return;
            }
            if (m === (RadarScanStore.cfg().mode || "source")) return;
            RadarScanStore.setMode(m);
            S.mode = m;
            rerender();
        }));


        /* LLM registry interactions */
        root.querySelectorAll(".rdr-llm-active").forEach(rb => rb.addEventListener("change", e => {
            if (e.target.checked) { RadarScanStore.setLLMActive(rb.dataset.llmid); rerender(); }
        }));
        const addLLM = root.querySelector("#rdrAddLLM");
        if (addLLM) addLLM.addEventListener("click", () => {
            const m = root.querySelector(".rdr-llm-newmodel");
            const t = root.querySelector(".rdr-llm-newtrain");
            if (!m || !m.value.trim()) return;
            RadarScanStore.addLLM(m.value.trim(), t ? t.value.trim() : "");
            rerender();
        });
        root.querySelectorAll(".rdr-llm-model, .rdr-llm-train").forEach(inp => inp.addEventListener("change", e => {
            const id = inp.dataset.llmid;
            const field = inp.classList.contains("rdr-llm-model") ? "model" : "training";
            RadarScanStore.setLLM(id, field, e.target.value);
        }));
        root.querySelectorAll(".rdr-llm-del").forEach(b => b.addEventListener("click", () => {
            RadarScanStore.removeLLM(b.dataset.llmid);
            rerender();
        }));

        /* Sources panel interactions */
        root.querySelectorAll("[data-avail]").forEach(cb => cb.addEventListener("change", e => {
            const k = cb.dataset.avail;
            const inp = root.querySelector(`.rdr-src-ref[data-src="${k}"]`);
            RadarScanStore.setAvailable(k, e.target.checked, inp ? inp.value : "");
            rerender();
        }));
        root.querySelectorAll(".rdr-src-ref").forEach(inp => inp.addEventListener("change", e => {
            const k = inp.dataset.src;
            const cb = root.querySelector(`[data-avail="${k}"]`);
            RadarScanStore.setAvailable(k, cb ? cb.checked : false, e.target.value);
        }));
        root.querySelectorAll(".rdr-bind").forEach(sel => sel.addEventListener("change", e => {
            RadarScanStore.setBinding(sel.dataset.bucket, e.target.value); rerender();
        }));
        // 必须带 data-eid 且不带 data-fk：#rdrBatchDec（批量决策下拉）也用了 .rdr-dec 类，
        // 不限定的话选一次批量决策就会以 eid=undefined 调 _setDecision，
        // 往 findings 里塞一个 "undefined" 键的垃圾记录。
        root.querySelectorAll(".rdr-dec[data-eid]:not([data-fk])").forEach(sel => sel.addEventListener("change", e => {
            this._setDecision(sel.dataset.eid, e.target.value); rerenderKeepScrollDebounced();
        }));

        /* batch decision: select rows, then apply one decision to all */
        const refreshBatch = () => {
            const n = Object.keys(this.state.sel || {}).length;
            const lbl = root.querySelector("#rdrBatchN"); if (lbl) lbl.textContent = n;
            const bar = root.querySelector(".rdr-batch"); if (bar) bar.classList.toggle("show", n > 0);
        };
        const selAll = root.querySelector("#rdrSelAll");
        if (selAll) selAll.addEventListener("change", e => {
            root.querySelectorAll(".rdr-selrow").forEach(cb => {
                const rowId = cb.dataset.rowid;
                if (!rowId) return;
                if (e.target.checked) (this.state.sel = this.state.sel || {})[rowId] = true;
                else if (this.state.sel) delete this.state.sel[rowId];
                cb.checked = e.target.checked;
            });
            refreshBatch();
        });
        root.querySelectorAll(".rdr-selrow").forEach(cb => cb.addEventListener("change", e => {
            if (!this.state.sel) this.state.sel = {};
            const rowId = cb.dataset.rowid;
            if (!rowId) return;
            if (e.target.checked) this.state.sel[rowId] = true; else delete this.state.sel[rowId];
            refreshBatch();
        }));
        const batchApply = root.querySelector("#rdrBatchApply");
        if (batchApply) batchApply.addEventListener("click", () => {
            const dec = (root.querySelector("#rdrBatchDec") || {}).value || "";
            if (!dec) return;
            Object.keys(this.state.sel || {}).forEach(rowId => {
                // rowId = "eid|fk" 或 "eid|_entry"（entry级）
                const pipe = rowId.indexOf("|");
                const eid = pipe > -1 ? rowId.slice(0, pipe) : rowId;
                const fk = pipe > -1 ? rowId.slice(pipe + 1) : "";
                if (fk && fk !== "_entry") this._setFieldDecision(eid, fk, dec);
                else this._setDecision(eid, dec);
            });
            this.state.sel = {};
            rerenderKeepScrollDebounced();
        });
        const batchClear = root.querySelector("#rdrBatchClear");
        if (batchClear) batchClear.addEventListener("click", () => { this.state.sel = {}; rerender(); });

        /* Field-level decision dropdown change */
        root.querySelectorAll(".rdr-dec[data-fk]").forEach(sel => sel.addEventListener("change", e => {
            const eid = sel.dataset.eid, fk = sel.dataset.fk, dec = e.target.value;
            this._setFieldDecision(eid, fk, dec);
            rerenderKeepScrollDebounced();
        }));

        /* Group row expand/collapse toggle: BP parents toggle child tree;
           other groups toggle their own field rows. */
        root.querySelectorAll(".rdr-grp").forEach(grp => grp.addEventListener("click", e => {
            if (e.target.closest("input,select,button,option,.rdr-expand-btn")) return;
            const eid = grp.dataset.eid;
            if (!eid) return;
            if (grp.dataset.bpParent === "1") {
                this.state.bpTree = this.state.bpTree || {};
                this.state.bpTree[eid] = !this.state.bpTree[eid];
            } else {
                this.state.expanded = this.state.expanded || {};
                this.state.expanded[eid] = !this.state.expanded[eid];
            }
            rerender();
        }));

        /* export / import config & results */
        const expCfg = root.querySelector("#rdrExpCfg");
        if (expCfg) expCfg.addEventListener("click", () => this._exportData("config"));
        const impCfg = root.querySelector("#rdrImpCfg");
        if (impCfg) impCfg.addEventListener("click", () => { S.importKind = "config"; root.querySelector("#rdrFile").click(); });
        const expRes = root.querySelector("#rdrExpRes");
        if (expRes) expRes.addEventListener("click", () => this._exportData("results"));
        const impRes = root.querySelector("#rdrImpRes");
        if (impRes) impRes.addEventListener("click", () => { S.importKind = "results"; root.querySelector("#rdrFile").click(); });
        /* Mock 装载已迁到 Mode 段的 Mock 选项（见上方 data-mode="mock" 处理）。 */
        const fileInp = root.querySelector("#rdrFile");
        if (fileInp) fileInp.addEventListener("change", e => {
            this._importData(e.target.files[0], rerender); e.target.value = "";
        });
    },

    /* ================================================================= bind scanner dialog */
    _bindScannerEvents(container) {
        const S = this.state;
        const app = this;
        // Close buttons
        const scanClose = container.querySelector("#rdrScanClose");
        if (scanClose) scanClose.addEventListener("click", () => { S.scanOpen = false; const o = document.querySelector("#scannerOverlay"); if (o) o.classList.remove("active"); });
        // Backdrop click closes
        const overlay = document.getElementById("scannerOverlay");
        if (overlay) {
            // #scannerOverlay 是稳定节点，每次 showScanner 都会走到这里；先解绑上一次
            // 的 handler 再绑，避免累积。S = this.state 为同一实例，行为不变。
            if (this._scannerOverlayClick) overlay.removeEventListener("click", this._scannerOverlayClick);
            this._scannerOverlayClick = e => { if (e.target === overlay) { S.scanOpen = false; overlay.classList.remove("active"); } };
            overlay.addEventListener("click", this._scannerOverlayClick);
        }
        // Helper: brief "Saved" indicator
        const _flashSaveStatus = () => {
            const el = container.querySelector("#rdrSaveStatus");
            if (!el) return;
            el.style.opacity = "1";
            clearTimeout(this._saveStatusTimer);
            this._saveStatusTimer = setTimeout(() => { el.style.opacity = "0"; }, 900);
        };
        // Helper: update scope info (count, warn, run btn) + subtitle
        const _updateScopeInfo = () => {
            const cntEl = container.querySelector(".rdr-matrix-col-right > div:last-child > div:first-child");
            if (cntEl) cntEl.textContent = app._scopeCount(S.scanMods, S.scanEls);
            const warnEl = container.querySelector(".rdr-modal-warn");
            if (warnEl) warnEl.style.display = (S.scanMods.length === 0 || S.scanEls.length === 0) ? "" : "none";
            const runBtn = container.querySelector("#rdrRun");
            if (runBtn) runBtn.disabled = !(S.scanMods.length > 0 && S.scanEls.length > 0);
            const sub = container.querySelector(".sd-subtitle");
            if (sub) {
                const c2 = RadarScanStore.cfg();
                const llmA = c2.llmActive, llmM2 = c2.llmSources[llmA] || {};
                const llmD = c2.llmApiModel || "deepseek-ai/DeepSeek-V3";
                const ml = S.mode === "llm" ? (S.llmFindingsMode ? `LLM (Findings) · ${llmD}` : `LLM · ${llmD}`) : "SAP · Sources";
                const md = S.scanMods.length ? S.scanMods.map(m => m.toUpperCase()).join(",") : "—";
                const ed = S.scanEls.length ? S.scanEls.map(e => e.toUpperCase()).join(",") : "—";
                sub.textContent = `${ml} · ${md} × ${ed}: ${app._scopeCount(S.scanMods, S.scanEls)} entries`;
            }
        };
        // Module toggle-all checkbox
        const modToggle = container.querySelector("#rdrModToggle");
        if (modToggle) modToggle.addEventListener("change", function(e) {
            e.stopPropagation();
            const allMods = RADAR_MODULE_ROWS.flatMap(r => r.mods);
            const allOn = allMods.every(mk => S.scanMods.includes(mk));
            if (allOn) { S.scanMods.length = 0; }
            else { allMods.forEach(mk => { if (!S.scanMods.includes(mk)) S.scanMods.push(mk); }); }
            app._saveScanPrefs(); _flashSaveStatus();
            container.querySelectorAll(".rdr-sc-chip[data-mod]").forEach(ch => {
                ch.classList.toggle("sel", S.scanMods.includes(ch.dataset.mod));
            });
            _updateScopeInfo();
        });
        // Module chips
        container.querySelectorAll(".rdr-sc-chip[data-mod]").forEach(ch => ch.addEventListener("click", function(e) {
            e.stopPropagation();
            const k = this.dataset.mod, i = S.scanMods.indexOf(k);
            if (i >= 0) S.scanMods.splice(i, 1); else S.scanMods.push(k);
            app._saveScanPrefs(); _flashSaveStatus();
            this.classList.toggle("sel", S.scanMods.includes(k));
            const allMods = RADAR_MODULE_ROWS.flatMap(r => r.mods);
            const mt = container.querySelector("#rdrModToggle");
            if (mt) mt.checked = allMods.every(mk => S.scanMods.includes(mk));
            _updateScopeInfo();
        }));
        // Element chips
        container.querySelectorAll(".rdr-sc-chip[data-el]").forEach(ch => ch.addEventListener("click", function(e) {
            e.stopPropagation();
            const k = this.dataset.el, i = S.scanEls.indexOf(k);
            if (i >= 0) S.scanEls.splice(i, 1); else S.scanEls.push(k);
            app._saveScanPrefs(); _flashSaveStatus();
            this.classList.toggle("sel", S.scanEls.includes(k));
            const et = container.querySelector("#rdrElToggle");
            if (et) et.checked = RADAR_ELEMENTS.every(el => S.scanEls.includes(el.k));
            _updateScopeInfo();
        }));
        // Elements toggle-all checkbox
        const elToggle = container.querySelector("#rdrElToggle");
        if (elToggle) elToggle.addEventListener("change", function(e) {
            e.stopPropagation();
            const allEls = RADAR_ELEMENTS.map(el => el.k);
            const allOn = allEls.every(k => S.scanEls.includes(k));
            if (allOn) { S.scanEls.length = 0; }
            else { allEls.forEach(k => { if (!S.scanEls.includes(k)) S.scanEls.push(k); }); }
            app._saveScanPrefs(); _flashSaveStatus();
            container.querySelectorAll(".rdr-sc-chip[data-el]").forEach(ch => {
                ch.classList.toggle("sel", S.scanEls.includes(ch.dataset.el));
            });
            _updateScopeInfo();
        });
        // Field mode radio
        container.querySelectorAll(".rdr-field-radio").forEach(lb => lb.addEventListener("click", e => {
            e.stopPropagation(); const inp = lb.querySelector("input"); if (!inp || !inp.checked) return;
            S.scanFieldMode = inp.value;
            app._applyFieldMode(S);
            app._saveScanPrefs(); _flashSaveStatus();
            container.querySelectorAll(".rdr-field-radio").forEach(rl => rl.classList.toggle("on", rl.querySelector("input") === inp));
        }));
        // Scope-first checkbox
        const sfCb = container.querySelector("#rdrScopeFirst");
        if (sfCb) sfCb.addEventListener("change", e => { e.stopPropagation(); S.scopeFirst = e.target.checked; app._saveScanPrefs(); _flashSaveStatus(); });
        // Mode radio pills (excludes the scan-type radios inside #rdrFindingsRow)
        container.querySelectorAll(".rdr-mode-radio:not(.rdr-scanmode) input").forEach(rb => rb.addEventListener("change", e => {
            e.stopPropagation();
            const m = e.target.value;
            if (m === S.mode) return;
            S.mode = m;
            app._saveScanPrefs(); _flashSaveStatus();
            container.querySelectorAll(".rdr-mode-radio").forEach(lbl => lbl.classList.toggle("on", lbl.querySelector("input").checked));
            const llmCfg = container.querySelector("#rdrLLMConfig");
            const sapCfg = container.querySelector("#rdrSAPConfig");
            if (llmCfg) llmCfg.style.display = m === "llm" ? "" : "none";
            if (sapCfg) sapCfg.style.display = m === "source" ? "" : "none";
            _updateScopeInfo();
        }));
        // Scan type toggle buttons (pill switch)
        container.querySelectorAll("[id^='rdrScanTypeSwitch'] .st-btn").forEach(btn => btn.addEventListener("click", e => {
            e.stopPropagation();
            const mode = btn.dataset.mode;
            S.llmFindingsMode = (mode === "findings");
            // Update all scan type switches (inline + standalone)
            container.querySelectorAll("[id^='rdrScanTypeSwitch']").forEach(sw => {
                sw.querySelectorAll(".st-btn").forEach(b => b.classList.toggle("active", b.dataset.mode === mode));
                sw.classList.toggle("findings", mode === "findings");
            });
            app._saveScanPrefs(); _flashSaveStatus();
        }));
        // LLM vendor select — resolves to the vendor's current default model
        const llmProvider = container.querySelector("#rdrLLMProvider");
        if (llmProvider) llmProvider.addEventListener("change", e => {
            e.stopPropagation();
            const v = _llmVendorById(e.target.value);
            const cfg = RadarScanStore.cfg();
            cfg.llmApiVendor = v.id;
            cfg.llmApiModel = v.model;
            S.llmApiVendor = v.id;
            S.llmModel = v.label;
            RadarScanStore.saveCfg(cfg);
            app._saveScanPrefs(); _flashSaveStatus();
        });
        // API key persist
        const _persistKey = (v) => {
            S.llmApiKey = v;
            const cfg = RadarScanStore.cfg();
            const prov = cfg.llmApiProvider || "siliconflow";
            if (cfg.llmApiKeys) cfg.llmApiKeys[prov] = v; else cfg.llmApiKey = v;
            RadarScanStore.saveCfg(cfg);
            app._saveScanPrefs(); _flashSaveStatus();
        };
        const llmKey = container.querySelector("#rdrLLMApiKey");
        if (llmKey) {
            // 聚焦自动全选：输入框常被预填旧 key，若直接输入/粘贴会追加拼接成脏 key，
            // 导致校验 401。聚焦全选后输入即替换，从根上杜绝拼接。
            llmKey.addEventListener("focus", e => { e.stopPropagation(); e.target.select(); });
            llmKey.addEventListener("change", e => { e.stopPropagation(); _persistKey(e.target.value); });
            llmKey.addEventListener("input", e => { e.stopPropagation(); _persistKey(e.target.value); });
        }
        // Verify button — shows ✓/✗ on the button itself
        const llmVerify = container.querySelector("#rdrLLMVerify");
        if (llmVerify) llmVerify.addEventListener("click", async e => {
            e.stopPropagation();
            const key = (container.querySelector("#rdrLLMApiKey") || {}).value || "";
            _persistKey(key);
            const _setBtn = (ok) => {
                llmVerify.innerHTML = ok ? ICON.verify_check : ICON.verify_cross;
                llmVerify.style.color = ok ? "var(--accent-green)" : "var(--color-red)";
                llmVerify.style.borderColor = ok ? "var(--accent-green)" : "var(--color-red)";
            };
            if (!key) { _setBtn(false); return; }
            llmVerify.innerHTML = ICON.verify_spinner;
            llmVerify.style.color = "";
            llmVerify.style.borderColor = "";
            try {
                const cfg = RadarScanStore.cfg();
                const provider = cfg.llmApiProvider || "siliconflow";
                const baseUrl = provider === "deepseek" ? "https://api.deepseek.com/v1" : "https://api.siliconflow.cn/v1";
                const model = _llmVendorByModel(cfg.llmApiModel).model;
                const resp = await fetch(baseUrl + "/chat/completions", {
                    method: "POST",
                    headers: { "Authorization": "Bearer " + key, "Content-Type": "application/json" },
                    body: JSON.stringify({
                        model,
                        messages: [
                            { role: "system", content: "You verify API connectivity." },
                            { role: "user", content: "Reply with exactly the word: ok" },
                        ],
                        temperature: 0,
                        max_tokens: 16,
                        ...(baseUrl.indexOf("siliconflow") >= 0 && /V4/i.test(model) ? { enable_thinking: false } : {}),
                    }),
                });
                if (resp.ok) {
                    const data = await resp.json().catch(() => null);
                    if (data && data.choices && data.choices[0] && data.choices[0].message) {
                        // 验证成功：key 已通过 _persistKey 保存到 llmApiKeys[provider]，
                        // 下次打开自动回填（和旧版一致，不引入新字段）。
                        _setBtn(true);
                    } else {
                        _setBtn(false);
                    }
                } else {
                    _setBtn(false);
                }
            } catch (err) {
                _setBtn(false);
                console.error("[RADAR] verify failed:", err);
            }
        });
        // Refresh model list — pull mainstream models from SiliconFlow and rebuild the dropdown
        const llmRefresh = container.querySelector("#rdrLLMRefresh");
        if (llmRefresh) llmRefresh.addEventListener("click", async e => {
            e.stopPropagation();
            const key = (container.querySelector("#rdrLLMApiKey") || {}).value || "";
            const _setRef = (ok, spin) => {
                llmRefresh.innerHTML = spin ? ICON.verify_spinner : ICON.refresh;
                llmRefresh.style.color = spin ? "" : (ok ? "var(--accent-green)" : "var(--color-red)");
                llmRefresh.style.borderColor = spin ? "" : (ok ? "var(--accent-green)" : "var(--color-red)");
            };
            if (!key) { _setRef(false); return; }
            _setRef(null, true);
            try {
                const resp = await fetch("https://api.siliconflow.cn/v1/models?type=text&sub_type=chat", {
                    headers: { "Authorization": "Bearer " + key },
                });
                if (!resp.ok) { _setRef(false); return; }
                const data = await resp.json().catch(() => null);
                if (!data || !Array.isArray(data.data) || !data.data.length) { _setRef(false); return; }
                const ids = data.data.map(m => m && m.id).filter(Boolean);
                const prevModel = RadarScanStore.cfg().llmApiModel; // 记住当前所选，重建后尽量保留
                if (!_syncMainstreamModels(ids)) { _setRef(false); return; }
                // 按当前排序重建下拉；原模型已不在清单则落回第一项
                const keep = LLM_VENDOR_MODELS.find(x => x.model === prevModel) || LLM_VENDOR_MODELS[0];
                const sel = container.querySelector("#rdrLLMProvider");
                if (sel) sel.innerHTML = _llmVendorOptions(keep.id);
                // 同步写回配置（后续扫描直接使用新模型）
                const curV = _llmVendorById(keep.id);
                const cfg = RadarScanStore.cfg();
                cfg.llmApiVendor = curV.id;
                cfg.llmApiModel = curV.model;
                S.llmApiVendor = curV.id;
                S.llmModel = curV.label;
                RadarScanStore.saveCfg(cfg);
                app._saveScanPrefs();
                _setRef(true);
            } catch (err) {
                _setRef(false);
                console.error("[RADAR] refresh models failed:", err);
            }
        });
        // SAP source dropdowns
        container.querySelectorAll(".rdr-sap-src-select").forEach(sel => sel.addEventListener("change", e => {
            e.stopPropagation();
            const el = sel.dataset.el;
            if (el) { S.sapSources[el] = sel.value; app._saveScanPrefs(); _flashSaveStatus(); }
        }));
        // Max tokens
        const llmK = container.querySelector("#rdrLLMMaxTokens");
        if (llmK) llmK.addEventListener("change", e => {
            e.stopPropagation();
            S.maxTokensK = Math.min(32, Math.max(1, parseInt(e.target.value) || 20));
            e.target.value = S.maxTokensK;
            app._saveScanPrefs(); _flashSaveStatus();
        });
        // Batch size (entries per call)
        const bsInput = container.querySelector("#rdrBatchSize");
        if (bsInput) bsInput.addEventListener("change", e => {
            e.stopPropagation();
            S.batchSize = Math.min(50, Math.max(10, parseInt(e.target.value) || 30));
            e.target.value = S.batchSize;
            app._saveScanPrefs(); _flashSaveStatus();
        });
        // Concurrency (parallel batches)
        const concInput = container.querySelector("#rdrConcurrency");
        if (concInput) concInput.addEventListener("change", e => {
            e.stopPropagation();
            S.scanConcurrency = Math.min(5, Math.max(1, parseInt(e.target.value) || 3));
            e.target.value = S.scanConcurrency;
            app._saveScanPrefs(); _flashSaveStatus();
        });
        // Max entries cap (0 = no limit)
        const capInput = container.querySelector("#rdrScanCap");
        if (capInput) capInput.addEventListener("change", e => {
            e.stopPropagation();
            S.scanCap = Math.min(2000, Math.max(0, parseInt(e.target.value) || 0));
            e.target.value = S.scanCap;
            app._saveScanPrefs(); _flashSaveStatus();
        });
        // Run Scan button
        const runBtn = container.querySelector("#rdrRun");
        if (runBtn) runBtn.addEventListener("click", () => {
            const radarRoot = document.querySelector("#radarView");
            const rerenderRadar = () => {
                S.scanOpen = false;
                const o = document.querySelector("#scannerOverlay");
                if (o) o.classList.remove("active");
                if (radarRoot) app.render(radarRoot);
            };
            app._doScan(rerenderRadar);
        });
        // Initialize scan type switch thumb position
        container.querySelectorAll("[id^='rdrScanTypeSwitch']").forEach(sw => {
            sw.classList.toggle("findings", !!S.llmFindingsMode);
        });
    },

    _setDecision(eid, decision) {
        const r = RadarScanStore.results();
        let f = r.findings[eid] || RadarScanStore.finding(eid);
        if (!f) {
            const B = this._B();
            const e = B._emap.get(eid);
            if (!e) return;
            f = { source: RadarScanStore.resolve(e.element), ts: new Date().toISOString() };
        }
        f.decision = decision;
        f.ts = f.ts || new Date().toISOString();
        r.findings[eid] = f;
        RadarScanStore.saveResults(r);
    },
    /* field级 decision：
         accept → 用scan值覆盖 baseline对应 field（走 MetaStore.updateEntryField，cell 级 + changelog）
         ignore → 不动 baseline，只记录 fieldDecision
         ""     → 清除 fieldDecision
       field级decision不依赖entry级decision，互相独立。
       完成后同步更新：
         1) MetaStore（持久化 + Change Log）—— 回写闭环（Max 2026-08-29）
         2) baseline entry 对应 field 值（内存即时同步）
         3) finding.fieldDecisions[fk]
         4) 重新比对该entry所有fields刷新status（因为baseline变了）
       整个 entry 不在 baseline（Add 场景，虚拟 missing entry）→ MetaStore.createEntry */
    _setFieldDecision(eid, fk, decision) {
        const B = this._B();
        const r = RadarScanStore.results();
        // OK 字段不需要决策（Max 2026-08-29）。非空 decision 直接忽略；空 decision 用于清除旧 decision。
        if (decision) {
            const f0 = (r.findings && r.findings[eid]) || RadarScanStore.finding(eid);
            if (f0 && f0.fields && f0.fields[fk] && f0.fields[fk].status === "ok") return;
        }
        // eid 一律应为 RKEY（id::module::element）。_emap 按 RKEY 索引，直接命中即为唯一正确 entry。
        // 裸 id 只作为旧数据/旧调用方的兜底：此时 _idmap 可能命中多条（同名不同模块），
        // 取到的那条不保证是用户点的那条 —— 这正是 credit-management(fi-sd / fi) 串台的根源，
        // 仅用于不中断旧调用，新路径不应走到这里。
        let e = (B._emap && B._emap.get(eid)) || null;
        if (!e && B._idmap) {
            const byId = B._idmap.get(eid);
            if (byId && byId.length) e = byId[0];
        }
        let f = (r.findings && r.findings[eid]) || RadarScanStore.finding(eid);
        // 兼容：findings 的 key 是 RKEY，裸 id 查不到时用 _idmap 拼 RKEY 再查
        if (!f && e) f = r.findings && r.findings[RKEY(e)] || null;
        // ---- Add 场景：entry 在 baseline 不存在（LLM 判 missing entry）----
        if (!e && decision === "accept" && f) {
            /* Max 2026-09-01：element 不再兜底成 "ip" —— 那会把一条来源不明的条目
               硬塞进集成点要素。缺 module/element 的 finding 无法定位，拒绝写入 Meta。 */
            if (!f.m || !f.el) {
                this._toast("Cannot add this entry: the scan result is missing its module or element.");
                return;
            }
            const entry = { id: f.id || f.n || "", module: f.m, element: f.el, name: f.n || "" };
            SCAN_FIELDS.forEach(k => {
                const scan = f.fields && f.fields[k] && f.fields[k].scan;
                if (scan == null) return;
                if (k === "cfg" || k === "enh") entry[k] = Array.isArray(scan) ? scan : [];
                else entry[k] = scan;
            });
            if (window.MetaStore) {
                const res = MetaStore.createEntry(entry, { source: "llm" });
                if (res && res.ok && window.applyBaseToRuntime) window.applyBaseToRuntime();
            }
        }
        // 1. 如果是 accept → 写回 baseline（MetaStore 持久化 + 内存即时同步）
        if (decision === "accept" && e && f && f.fields && f.fields[fk]) {
            const scanVal = f.fields[fk].scan;
            this._applyFieldToBaseline(e, fk, scanVal);
            // 持久化到 MetaStore（cell 级 + Change Log），并刷新 runtime baseline
            const metaField = (fk === "parentName") ? null : fk;  // parentName 是派生字段，Meta 无此列
            if (metaField && window.MetaStore) {
                MetaStore.updateEntryField(e.id, e.module, e.element, metaField, scanVal, { source: "llm" });
                if (window.applyBaseToRuntime) window.applyBaseToRuntime();
            }
        }
        // 2. 构造/补全 finding 结构（保证能存fieldDecisions）
        if (!f) {
            if (!e) return;
            f = {
                source: RadarScanStore.resolve(e.element),
                el: e.element, m: e.module, n: e.name,
                status: "unscanned", fields: {},
                ts: new Date().toISOString(),
            };
        }
        f.fieldDecisions = f.fieldDecisions || {};
        f.fieldDecisions[fk] = decision || "";
        f.ts = new Date().toISOString();
        // 3. accept 后重算字段级 status —— 只动被决策的那一个字段。
        //
        //    为什么不再整体重建 fields：accept 只改写了这一个字段的 baseline，
        //    其余字段的 baseline / scan 都没被碰过。而旧实现要把全部字段的 scan
        //    投影成一份 scanData 再整体重比，投影的 key 必须和 entry 属性严格对齐
        //    —— 一旦对不上（历史上就有过 subModule→sm / tcode→t / table→tb 的错映射），
        //    未决策字段的 scan 会被静默填成 baseline 值甚至空串。用户看到的现象就是
        //    "accept 了 refModule，submodule 的 scan 值却没了"（Max 2026-08-29）。
        //    改成单点重算后，accept(refModule) 在结构上不可能影响 subModule。
        //
        //    [PM6] Findings 不可变原则（Product.md §3.1）：
        //    一次 scan 做完 diff 形成 finding 后，finding 的原始状态固定不变。
        //    accept 回写只该动 pending decision 数，不该让 findings 总数减少。
        //    故：若重算结果为 ok（baseline 已被改写成 scan 值的必然结果），
        //    则保留 diff 时的原始状态，不翻成 ok。
        if (decision === "accept" && e && f.fields && f.fields[fk]) {
            const origStatus = f.fields[fk].status;  // 保存 diff 时的原始状态
            // 只喂这一个字段的 scan 值；其余字段算出来的结果一概丢弃。
            const scanData = { [fk]: f.fields[fk].scan };
            const cmp = this._compareFields(e, scanData,
                (f.fields[fk] && f.fields[fk].confidence) || f.confidence || "high");
            if (cmp && cmp.fields && cmp.fields[fk]) {
                // 就地合并：保留原对象上的 key/label/confidence 等，只刷新比对结果
                Object.assign(f.fields[fk], cmp.fields[fk]);
            }
            // findings 不可变：如果重算变成 ok（baseline 已被同步），恢复原始状态
            if (f.fields[fk].status === "ok" && origStatus !== "ok") {
                f.fields[fk].status = origStatus;
            }
            // entry 级 status 由各字段重新汇总（不能用 cmp.overallStatus：
            // scanData 只有一个字段，其余字段会被当成 scan 缺失而误判 outdated）。
            const _prio = ["conflicted", "outdated", "missing", "unscanned", "ok"];
            let overall = "ok";
            Object.values(f.fields).forEach(x => {
                const i = _prio.indexOf(x && x.status);
                const j = _prio.indexOf(overall);
                if (i >= 0 && i < j) overall = x.status;
            });
            f.status = overall;
        }
        if (!r.findings) r.findings = {};
        // 一律按 RKEY 落键。若 eid 是旧版的裸 id，换成 RKEY，并顺手删掉历史遗留的裸 id 键：
        // 那个键会在下次加载时被 _migrateFindingKeys 归并回 RKEY，从而用旧对象覆盖刚写入的真值。
        const storeKey = (e && RKEY(e)) || eid;
        if (storeKey !== eid) { r.findings[storeKey] = f; delete r.findings[eid]; }
        else r.findings[eid] = f;
        RadarScanStore.saveResults(r);
    },

    /* Max 2026-08-30：扫描进行中锁定 Scanner 所有配置输入。
       原因：_doScan 已先快照本次扫描配置（3123-3126），锁定时改了不会影响结果，
       却会让 UI 显示与实际扫描配置不符，误导用户。故扫描期间一律禁用。
       rdrRun 已隐藏、rdrScanClose 保留可点（让用户能关对话框），其余全锁。 */
    _lockScanInputs() {
        const overlay = document.querySelector("#scannerOverlay");
        const radarView = document.querySelector("#radarView");
        if (overlay) overlay.classList.add("rdr-scanning");
        if (radarView) radarView.classList.add("rdr-scanning");
        const root = overlay || radarView;
        if (!root) return;
        root.querySelectorAll("input, select, button, textarea").forEach(el => {
            if (el.id === "rdrRun" || el.id === "rdrScanClose") return;
            if (el.type === "file") return;
            el._scanLockPrev = el.disabled;
            el.disabled = true;
        });
    },

    /* 与 _lockScanInputs 配对：恢复扫描前各控件 disabled 状态。
       用 _scanLockPrev 还原（而非一律 enabled），避免覆盖 SAP 模式 radio 本就 disabled 的语义。 */
    _unlockScanInputs() {
        const overlay = document.querySelector("#scannerOverlay");
        const radarView = document.querySelector("#radarView");
        if (overlay) overlay.classList.remove("rdr-scanning");
        if (radarView) radarView.classList.remove("rdr-scanning");
        const root = overlay || radarView;
        if (!root) return;
        root.querySelectorAll("input, select, button, textarea").forEach(el => {
            if (el._scanLockPrev !== undefined) {
                el.disabled = el._scanLockPrev;
                delete el._scanLockPrev;
            }
        });
        /* restore run button + stop progress pulse */
        const runBtn = root.querySelector("#rdrRun");
        const prog = root.querySelector("#rdrProgress");
        if (runBtn) runBtn.style.display = "";
        if (prog) { prog.style.display = "none"; prog.querySelector(".rdr-progress-bar")?.classList.remove("busy"); }
    },

    async _doScan(rerender) {
        const B = this._B(), S = this.state, c = RadarScanStore.cfg();
        const mode = S.mode || "source";
        const findingsMap = {};
        const activeFields = this._activeScanFields(S);
        // 提升到函数作用域：LLM 模式分支在 try 块内给 llmApiResponse 赋值，
        // 收尾逻辑（try 外）需要读取其 batchErrors，故在此预声明。
        let llmApiResponse = null;
        // 函数级 training：LLM 分支内赋值，run 对象与 Last scan 区需读取（Max 2026-08-29：Source 要带 training）
        let llmTraining = "";
        // Scan duration: shown in Last scan area as "Elapsed Xs/Xm" (Max 2026-08-29)
        const _scanStart = Date.now();

        /* Persist the API key right before the scan in case the user typed it
           and immediately hit Run Scan without blurring / clicking Verify. */
        const keyInput = document.querySelector("#rdrLLMApiKey");
        if (keyInput && keyInput.value) {
            S.llmApiKey = keyInput.value;
            const cfg = RadarScanStore.cfg();
            const prov = cfg.llmApiProvider || "siliconflow";
            if (cfg.llmApiKeys) cfg.llmApiKeys[prov] = keyInput.value; else cfg.llmApiKey = keyInput.value;
            RadarScanStore.saveCfg(cfg);
            this._saveScanPrefs();
        }

        /* Show progress bar, hide Execute button */
        const root = document.querySelector("#scannerOverlay") || document.querySelector("#radarView");
        const runBtn = root && root.querySelector("#rdrRun");
        const prog = root && root.querySelector("#rdrProgress");
        const progFill = root && root.querySelector("#rdrProgressFill");
        const labelEl = root && root.querySelector("#rdrProgressLabel");
        if (runBtn) runBtn.style.display = "none";
        if (prog) { prog.style.display = "flex"; prog.querySelector(".rdr-progress-bar")?.classList.add("busy"); }
        /* Max 2026-08-30：锁定 Scanner 全部配置输入，扫描中禁止修改（见 _lockScanInputs） */
        this._lockScanInputs();
        const etaEl = root && root.querySelector("#rdrProgressEta");
        const updateProgress = (pct, label, secs) => {
            if (progFill) progFill.style.width = pct + "%";
            if (labelEl && label) labelEl.textContent = label;
            if (etaEl) etaEl.textContent = (typeof secs === "number" ? secs : "--") + "s";
        };
        updateProgress(0, "Starting...", 0);
        /* 心跳：matrix 模式只发一次长 API 调用，没有分批心跳，这里统一保活读秒 */
        const _t0 = Date.now();
        const _hb = setInterval(() => {
            if (etaEl) etaEl.textContent = Math.round((Date.now() - _t0) / 1000) + "s";
        }, 1000);

        let scanned = 0;
        let scanError = null;
        let scopeStr = "", sourceLbl = "", runMode = "manual";
        let scanType = "standard";

        /* Scope-first mode: only run module/element/id/name — 4 fields to
           determine scope size. Otherwise run all selected fields (per radio). */
        const mods = S.scanMods, els = S.scanEls;
        const entries = B.entries.filter(e => this._moduleInScope(e.module, mods) && els.includes(e.element));
        // 无基线模块：所选模块在 Meta 中完全没有 entry（如 RET/AFS）
        const noBaselineMods = mods.filter(m => !B.entries.some(e => this._moduleInScope(e.module, [m])));
        // 可选扫描上限（Max entries 控件；0 = 不限）
        const _cap = (this.state.scanCap && this.state.scanCap > 0) ? Math.floor(this.state.scanCap) : 0;
        const scanEntries = _cap ? entries.slice(0, _cap) : entries;

        try {
        if (mode === "llm") {
            const active = c.llmActive;
            const ms = c.llmSources[active] || {};
            // modelName 必须是真实模型名（绝不用 sources 的 key，那不是模型名）。
            // Max 2026-09-01：取不到就直接失败，不再编造 "LLM" —— 那会让 run.source
            // 记下一个不存在的模型，Last scan / Last Ref 全线显示假来源。
            const modelName = ms.model || c.llmApiModel;
            if (!modelName) throw new Error("No model configured. Open Sources and set the model before scanning.");
            llmTraining = ms.training || "";
            const refFile = modelName + (llmTraining ? " · " + llmTraining : "");

            /* ---- LLM scan dispatch -------------------------------------------------
               Direct Findings (链路 B, S.llmFindingsMode): send our values + Matrix,
               LLM does the diff itself — kept untouched for this branch.
               Standard Scan (链路 A, default): send ONLY the Matrix, LLM enumerates its
               own scan scope, local _diffScanToMeta reconciles against Meta. */
            if (S.llmFindingsMode) {
            llmApiResponse = await this._llmBatchScan(scanEntries, true, updateProgress);
            const llmApiResults = llmApiResponse ? (llmApiResponse.findings || llmApiResponse) : null;
            const llmMissing = llmApiResponse ? (llmApiResponse.missingEntries || []) : [];

            // 处理 LLM 发现的缺失条目，创建 missing 状态的 finding
            llmMissing.forEach(m => {
                /* Max 2026-09-01：module 已在 prompt 里钉死为必填。模型没回就丢弃该条，
                   不再编造 "unknown" 混进 finding 表。 */
                if (!m.module) return;
                const mid = "llm-missing-" + m.module + "-" + (m.name || "").replace(/\s+/g, "-").toLowerCase();
                if (findingsMap[mid]) return; // 去重
                const mFields = {};
                activeFields.forEach(k => {
                    const bv = "";
                    let sv = "", st = "missing";
                    if (k === "name") { sv = m.name; st = "missing"; }
                    else if (k === "tcode") { sv = m.tcode; st = "missing"; }
                    else if (k === "table") { sv = m.table; st = "missing"; }
                    else if (k === "subModule") { sv = m.subModule; st = "missing"; }
                    mFields[k] = { key: k, label: SCAN_FIELD_LABELS[k] || k, baseline: bv, scan: sv, status: st, confidence: "medium" };
                });
                findingsMap[mid] = {
                    status: "missing",
                    fields: mFields,
                    decision: "",
                    fieldDecisions: {},
                    note: m.reason || "LLM identified as missing integration point",
                    source: "llm", model: modelName, refFile,
                    ts: new Date().toISOString(),
                    /* module/element/name 已在上游 _llmFetch 过滤过（缺任一即丢弃），此处直取 */
                    el: m.element, m: m.module, n: m.name,
                    scanMode: S.scopeFirst ? "scope" : "full",
                };
                scanned++;
            });

            scanEntries.forEach((e, idx) => {
                // 1. LLM 模式只认 LLM API 返回。HTML 内无 AI，本地认知生成器
                //    (_realCognitionScanData 已删除，Max 2026-08-29：假源不得存在)
                //    绝不能在 LLM 模式下冒充模型结果。LLM 未返回 → 该 entry 保持 unscanned，不回填。
                const apiResult = llmApiResults ? llmApiResults[RKEY(e)] : null;
                const scanDataRaw = apiResult;
                const scanData = scanDataRaw || {
                    name: (e.name || ""),
                    tcode: (e.tcode || ""),
                    table: (e.table || ""),
                    subModule: (e.subModule || ""),
                    cfg: (e.cfg || []),
                    enh: (e.enh || []),
                    refModule: (e.refModule || ""),
                    level: (e.level || ""),
                };
                const noModelAnswer = S.llmFindingsMode && llmApiResults && !apiResult;
                // 2. field级比对
                let cmp;
                if (S.llmFindingsMode && apiResult && apiResult.fields) {
                    // Findings 模式：直接使用 LLM 返回的状态
                    cmp = { overallStatus: "ok", fields: {} };
                    let worstPrio = SCAN_STATUS_PRIORITY.unscanned;
                    activeFields.forEach(k => {
                        const lf = apiResult.fields[k];
                        if (lf && lf.status) {
                            const st = lf.status;
                            const sv = lf.scanValue != null ? lf.scanValue : "";
                            const bv = this._getMetalineValue(e, k);
                            cmp.fields[k] = {
                                key: k, label: SCAN_FIELD_LABELS[k] || k,
                                baseline: bv, scan: sv,
                                status: st, confidence: "high",
                            };
                            if ((SCAN_STATUS_PRIORITY[st] || SCAN_STATUS_PRIORITY.unscanned) < worstPrio) worstPrio = SCAN_STATUS_PRIORITY[st] || SCAN_STATUS_PRIORITY.unscanned;
                        } else {
                            cmp.fields[k] = {
                                key: k, label: SCAN_FIELD_LABELS[k] || k,
                                baseline: "", scan: "",
                                status: "unscanned", confidence: "",
                            };
                        }
                    });
                    cmp.overallStatus = Object.keys(SCAN_STATUS_PRIORITY).find(k => SCAN_STATUS_PRIORITY[k] === worstPrio) || "ok";
                } else {
                    const defaultConf = "high";
                    cmp = scanDataRaw ? this._compareFields(e, scanData, defaultConf)
                                            : { overallStatus: "unscanned", fields: {} };
                    // 仅保留 active 字段（与 SAP Source 模式 line 25575 同逻辑）
                    Object.keys(cmp.fields).forEach(k => { if (!activeFields.includes(k)) delete cmp.fields[k]; });
                }
                // 3. 无认知数据时，fields留空结构
                if (!scanDataRaw) {
                    activeFields.forEach(k => {
                        if (!cmp.fields[k]) cmp.fields[k] = { key: k, baseline: "", scan: "", status: "unscanned", confidence: "" };
                    });
                }
                // 4. 组装finding
                const f = {
                    status: cmp.overallStatus,
                    fields: cmp.fields,          // ← field级偏差
                    decision: "",                // entry级decision
                    fieldDecisions: {},          // ← field级decision
                    note: noModelAnswer ? "No model answer for this entry (batch failed or omitted) — left unscanned, not back-filled with local data." : "",
                    confidence: cmp.overallStatus === "missing" ? "medium" : "high",
                    source: "llm", model: modelName, refFile,
                    ts: new Date().toISOString(),
                    el: e.element, m: e.module, n: e.name,
                    scanMode: S.scopeFirst ? "scope" : "full",
                };
                // 合并：保留未选字段的既有真实状态，避免整体覆盖掉之前 name/tcode 等
                const _existing = RadarScanStore.finding(RKEY(e));
                if (_existing && _existing.fields) {
                    Object.keys(_existing.fields).forEach(k => {
                        if (!activeFields.includes(k) && f.fields[k] == null) f.fields[k] = _existing.fields[k];
                    });
                }
                findingsMap[RKEY(e)] = f;
                scanned++;
                // 进度由分批扫描（updateProgress per batch）驱动，这里不再重复更新，避免进度条回跳。
            });
            // 处理 LLM 发现的过时条目（在 entries 处理之后，覆盖 findingsMap 中的状态）
            const llmOutdated = llmApiResponse ? (llmApiResponse.outdatedEntries || []) : [];
            llmOutdated.forEach(o => {
                const targetId = o.id;
                if (targetId && findingsMap[targetId]) {
                    findingsMap[targetId].status = "outdated";
                    findingsMap[targetId].note = (findingsMap[targetId].note ? findingsMap[targetId].note + "; " : "") + (o.reason || "LLM identified as outdated");
                    // 将字段状态也标记为 outdated（除非是 conflicted 或 missing）
                    if (findingsMap[targetId].fields) {
                        Object.values(findingsMap[targetId].fields).forEach(f => {
                            if (f.status && f.status !== "conflicted" && f.status !== "missing") {
                                f.status = "outdated";
                            }
                        });
                    }
                }
            });
            scopeStr = mods.join(",") + " × " + els.join(",");
            sourceLbl = modelName;   // training 单独存 run.training，由 _radarModeSource 统一拼（避免重复）
            // 无基线模块（RET/AFS 等）：Direct Findings 模式下由 LLM 直接生成 finding
            if (S.llmFindingsMode && noBaselineMods.length > 0) {
                try {
                    const genRes = await this._llmGenerateForModules(noBaselineMods, els, updateProgress);
                    if (genRes && genRes.findings) {
                        Object.entries(genRes.findings).forEach(([id, apiResult]) => {
                            if (findingsMap[id]) return; // 去重
                            const cmp = { overallStatus: "new", fields: {} };
                            activeFields.forEach(k => {
                                const lf = apiResult.fields && apiResult.fields[k];
                                if (lf && lf.status) {
                                    const st = lf.status;
                                    const sv = lf.scanValue != null ? lf.scanValue : "";
                                    cmp.fields[k] = { key: k, label: SCAN_FIELD_LABELS[k] || k, baseline: "", scan: sv, status: st, confidence: "high" };
                                } else {
                                    cmp.fields[k] = { key: k, label: SCAN_FIELD_LABELS[k] || k, baseline: "", scan: "", status: "unscanned", confidence: "" };
                                }
                            });
                            const m = (apiResult.module || (id.split("::")[1]) || "");
                            const eid = (apiResult.id || id.split("::")[0] || "");
                            /* Max 2026-09-01：module / element / name 已在 prompt 里钉死为必填。
                               原来兜底 els[0] / "ip" / 用 id 冒充 name，会把条目塞进一个它不
                               属于的要素、或给出一个不存在的名字。模型没回就丢弃这条，
                               不进 finding 表 —— 雷达是预警工具，宁缺勿假。 */
                            const el = apiResult.element;
                            const nm = apiResult.name;
                            if (!m || !el || !nm) {
                                console.warn("[RADAR] dropped generated entry (missing module/element/name):", id, apiResult);
                                return;
                            }
                            findingsMap[id] = {
                                status: "new",
                                fields: cmp.fields,
                                decision: "",
                                fieldDecisions: {},
                                note: "LLM-generated (no Meta baseline, unverified): review before accept",
                                confidence: "high",
                                source: "llm", llmSourced: true, model: modelName, refFile,
                                ts: new Date().toISOString(),
                                el, m, n: nm,
                                scanMode: S.scopeFirst ? "scope" : "full",
                            };
                            scanned++;
                        });
                    }
                } catch (err) {
                    console.error("[LLM API] generative call failed:", err);
                }
            }
            } else {
                /* ---- 链路 A：标准 Scan —— 只发 Matrix，本地 diff ----
                   Per §1.5 / §2：Matrix 是输入，不是 Meta 过滤器。即使所选模块在 Meta
                   中 0 entry（如 RET），也照常把 Matrix 交给 LLM，由它枚举 scan scope，
                   再与本地产的 Meta 做 diff → 全部落 new。 */
                const matrixScope = this._buildMatrixScope(mods, els, activeFields);
                const scanRes = await this._llmMatrixScan(matrixScope, activeFields, updateProgress);
                if (scanRes && scanRes.assistantInfo) llmTraining = scanRes.assistantInfo; // 模型自报训练/知识截止，覆盖配置值
                if (!scanRes) {
                    // 优先用 _llmMatrixScan 抛上来的具体错误（认证 / 网络）—— 比通用话术更明确
                    const _mErr = this._lastMatrixErr;
                    S._scanNotice = { type: _mErr && _mErr.code === "AUTH_FAIL" ? "error" : "warn", text: _mErr ? _mErr.msg : "Standard Scan could not get a result from the model. Please check that the LLM API Key is valid, the network is reachable, or retry later (the model may be rate-limiting)." };
                }
                if (scanRes && scanRes.entries && scanRes.entries.length) {
                const diff = this._diffScanToMeta(scanRes.entries, matrixScope);
                // C9: 链路 A 下让 scanCap 真正生效 —— 限制本次产出的 finding 数量（仅取前 N 个 key）。
                // 不做改动的是链路 B（Direct Findings）：那条线在 3414-3415 已用 scanCap 限制输入 entries。
                if (S.scanCap > 0) {
                    const _capped = {};
                    Object.keys(diff.findings).slice(0, S.scanCap).forEach(k => { _capped[k] = diff.findings[k]; });
                    diff.findings = _capped;
                }
                Object.keys(diff.findings).forEach(k => {
                        const f = diff.findings[k];
                        f.source = "llm";
                        f.model = modelName;
                        f.refFile = refFile;
                        f.scanMode = S.scopeFirst ? "scope" : "full";
                        f.confidence = f.confidence || "high";
                        /* LLM 凭空产出、Meta 无对应 → 标 llmSourced（无佐证）。
                           只对合成键（new: / dup: / invalid:）打标 —— 基线 RKEY 键的
                           unmatched 是「反向遗漏」（Meta 有、模型没回），那条是 Meta 的，
                           不是 LLM 生成的；打上 ⚠LLM 会让用户以为模型凭空编造了它
                           （Max 2026-09-06：Operating Concern / Storage Location 误标案例）。 */
                        if ((f.status === "new" || f.status === "unmatched")
                            && (k.startsWith("new:") || k.startsWith("dup:") || k.startsWith("invalid:"))) f.llmSourced = true;
                        // 合并：保留未选字段的既有真实状态（与 findings 分支同逻辑）
                        const _existing = RadarScanStore.finding(k);
                        if (_existing && _existing.fields) {
                            Object.keys(_existing.fields).forEach(fk => {
                                if (!activeFields.includes(fk) && f.fields[fk] == null) f.fields[fk] = _existing.fields[fk];
                            });
                        }
                        findingsMap[k] = f;
                    });
                    scanned += Object.keys(diff.findings).length;
                }
            }
            scopeStr = mods.join(",") + " × " + els.join(",");
            sourceLbl = modelName;   // training 单独存 run.training，由 _radarModeSource 统一拼（避免重复）
            runMode = S.llmFindingsMode ? "llm-findings" : "llm";
        scanType = S.llmFindingsMode ? "findings" : "standard";
        } else {
            /* SAP 主源模式（Meta 跟 Meta 自己比 / 假认知生成器）已被移除。
               Max 2026-08-29：主源就是 Meta，不该有这个假比较 mode；真主源（S/4 表 /
               Signavio JSON 导入）待后续作为导入式真主源线实现。当前直接提示用户用 LLM。 */
            S._scanNotice = { type: "warn", text: "SAP primary-source scan is not available yet (Meta is the baseline — no self-compare needed). Switch to LLM mode to scan." };
            // 不产出任何 finding，保持基线现状
            scopeStr = mods.join(",") + " × " + els.join(",");
            sourceLbl = "Meta";
            runMode = "manual";
        }
        } catch (e) {
            scanError = e;
            console.error("[RADAR] scan failed:", e);
            S._scanNotice = { type: "error", text: "Scan failed: " + (e && e.message ? e.message : String(e)) };
        }

        try {
        const counts = { conflicted: 0, outdated: 0, missing: 0, ok: 0 };
        Object.values(findingsMap).forEach(f => { if (counts[f.status] != null) counts[f.status]++; });
        /* cell-level counts: 遍历每个finding的field-level status */
        const cellCounts = { conflicted: 0, outdated: 0, missing: 0, ok: 0, unscanned: 0 };
        Object.values(findingsMap).forEach(f => {
            if (f.fields) Object.values(f.fields).forEach(fi => {
                if (cellCounts[fi.status] != null) cellCounts[fi.status]++;
            });
        });

        const run = {
            runId: "r-" + Date.now(),
            ts: new Date().toISOString(),
            durationMs: Date.now() - _scanStart,   // 扫描耗时（Max 2026-08-29：Last scan 区显示）
            scope: scopeStr,
            source: sourceLbl,
            training: llmTraining,   // 模型训练版本（Max 2026-08-29：Last scan / Last Ref 需带 training）
            counts,
            cellCounts,
            mode: runMode,
            scanType,
            scopeFirst: !!S.scopeFirst,
            scanned,
            failed: !!scanError,
            entryIds: Object.keys(findingsMap),
            verifyOptions: mode === "llm"
                ? Object.keys(S.scanOpts).filter(k => S.scanOpts[k]) : undefined,
        };
        RadarScanStore.recordRun(run, findingsMap);
        this._saveScanPrefs();

        // Verify the run actually persisted. 原实现把不匹配当 fatal error 提前 return，
        // 导致 Scanner 不关闭、Radar 不刷新（表现：扫描完 stuck、时间戳旧）。
        // PM4 2026-08-29 改为仅提示 warning，不阻断后续关闭与重渲染。
        try {
            const savedRun = (RadarScanStore.results().runs || [])[0];
            if (!savedRun || savedRun.runId !== run.runId) {
                S._scanNotice = { type: "warn", text: "Scan saved to memory; persistence verification skipped. If you close the tab and results are gone, use 'Export Backup'." };
            }
        } catch (verifyErr) { /* ignore */ }

        // Storage not persistent: Surface a one-line notice pointing at the manual Export Backup button.
        if (!RadarScanStore.storageWorks() && !S._autoBackupDone) {
            S._autoBackupDone = true;
            S._scanNotice = { type: "warn", text: "Note: browser storage is not persistent on this device — use 'Export Backup' to keep your scan results safe." };
        }
        // If the scan completed but produced only unscanned findings, the LLM
        // source likely returned nothing usable — tell the user explicitly (R-L3).
        const _anyReal = Object.values(findingsMap).some(f => f && f.status && f.status !== "unscanned");
        if (Object.keys(findingsMap).length > 0 && !_anyReal) {
            S._scanNotice = { type: "warn", text: "Scan ran but produced no comparable results (all entries left unscanned). Check your LLM API key / network." };
        }
        // LLM 批处理失败汇总：显示到对话框，不再只打 console（PM4 2026-08-29）
        // 注意：batchErrors 是 _llmBatchScan 的局部变量，必须从返回值取，
        // 不能在 _doScan 作用域直接引用（会导致 ReferenceError 中断收尾，
        // 表现为 Scanner 不撤出、雷达区不刷新、时间戳不更新）。
        const batchErrors = llmApiResponse ? (llmApiResponse.batchErrors || []) : [];
        if (batchErrors && batchErrors.length) {
            // 认证失败优先用更明确的文案（覆盖通用批次错误汇总）
            const _isAuth = batchErrors.some(s => /认证失败|AUTH_FAIL|401|403/.test(s));
            S._scanNotice = { type: "error", text: _isAuth
                ? "LLM API Key is invalid / expired / out of quota. Please verify or regenerate the key in the DeepSeek (or corresponding vendor) console, then scan again."
                : `LLM call failed for ${batchErrors.length} batch(es): ${batchErrors.slice(0, 3).join("; ")}${batchErrors.length > 3 ? "..." : ""}` };
        }

        /* Max 2026-09-06：扫描完成 → 状态过滤回到自动默认（本次有计数的状态全选），
           不残留用户上次手选的过滤 —— 刚扫完第一眼看到的行数就是本次全貌。 */
        S._statusesUserSet = false;
        // Progress complete —— 用 try/finally 确保无论前面设了什么 notice，
        // Scanner 对话框一定关闭、Radar 区一定重渲染。
        updateProgress(100, "Complete!");
        // Brief delay so user sees 100% before auto-close
        await new Promise(r => setTimeout(r, 400));
        rerender();
        // 15秒后自动清除通知
        setTimeout(() => {
            if (S._scanNotice) { S._scanNotice = null; rerender(); }
        }, 15000);
        } finally {
            /* 心跳清理：否则扫描结束后定时器仍在跑，读秒持续跳动 */
            if (_hb) clearInterval(_hb);
            /* Max 2026-08-30：无论扫描成功/失败/异常，恢复 Scanner 配置输入（与 _lockScanInputs 配对） */
            this._unlockScanInputs();
            /* Max 2026-09-02：无论扫描成功/失败/异常，Scanner 对话框必须关闭。
               原实现把 close 放在 try 内部，一旦 recordRun/rerender 抛错就会跳过 → 卡在 scanner。
               移入 finally 保证永远执行。 */
            S.scanOpen = false;
            try {
                const o = document.querySelector("#scannerOverlay");
                if (o) o.classList.remove("active");
            } catch (e) {}
        }
    },

    _esc(s) {
        return String(s == null ? "" : s).replace(/[&<>"]/g,
            x => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[x]));
    },

    /* ---- config / results file export-import ---- */
    _exportData(kind) {
        const data = kind === "config" ? RadarScanStore.cfg() : RadarScanStore.results();
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        const stamp = new Date().toISOString().slice(0, 10);
        a.href = url;
        a.download = kind === "config" ? `sapfe-scanconfig-${stamp}.json` : `sapfe-scanresults-${stamp}.json`;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    },
    _importData(file, rerender) {
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            try {
                const obj = JSON.parse(reader.result);
                if (this.state.importKind === "config") {
                    const m = RadarScanStore.cfg();
                    if (obj.sources) Object.assign(m.sources, obj.sources);
                    if (obj.bindings) Object.assign(m.bindings, obj.bindings);
                    if (obj.priority) m.priority = obj.priority;
                    if (obj.aux) m.aux = obj.aux;
                    RadarScanStore.saveCfg(m);
                } else if (this.state.importKind === "backup") {
                    const ok = RadarScanStore.importBackup(obj);
                    if (!ok) { this._toast("Import failed: not a valid SAPfe backup file"); return; }
                    RadarPanel._prefsLoaded = false;
                    this._hydratePrefs(true);
                } else {
                    const r = RadarScanStore.results();
                    if (Array.isArray(obj.runs)) r.runs = obj.runs;
                    if (obj.findings) Object.assign(r.findings, obj.findings);
                    RadarScanStore.saveResults(r);
                }
                rerender();
            } catch (err) {
                this._toast("Import failed: not valid JSON (" + err.message + ")");
            }
        };
        reader.readAsText(file);
    },

    /* ================================================================== css */
    _injectCSS() {
        if (document.getElementById("rdrCSS")) return;
        const s = document.createElement("style");
        s.id = "rdrCSS";
        s.textContent = `
.rdr-empty{padding:var(--sp-6);text-align:center;color:var(--text-secondary)}
/* ---- 顶部控制台：Last Scan 独立 panel + 下方状态/筛选条 ---- */
.rdr-topbar{display:flex;flex-direction:column;gap:var(--sp-4);margin-top:var(--sp-2)}
/* Last Scan：独立卡片面板 */
.rdr-ls{background:var(--bg-hover);border:var(--border-thin) solid var(--border-color);border-radius:var(--radius-sm);padding:var(--sp-2) var(--sp-3);display:flex;flex-direction:column;gap:var(--sp-1);min-width:0;box-shadow:var(--scn-entry-shadow)}
.rdr-ls-r1{display:flex;align-items:center;gap:var(--sp-3);min-width:0;font-size:var(--fs-lg)}
.rdr-ls-status{font-weight:var(--fw-normal);flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rdr-ls-meta{font-weight:var(--fw-normal);white-space:nowrap}
/* Last scan 三块（前缀 / 状态 / 矩阵）字号字距拉齐：同为 --fs-lg，前缀不再放大加字距 */
.rdr-ls-pfx{font-size:var(--fs-lg);font-weight:var(--fw-bold);letter-spacing:normal;color:var(--text-primary);flex:0 0 auto}
/* 竖线常量：雷达区所有竖分隔线统一此样式（Meta行Findings与Filter之间、状态条与要素栏之间） */
.rdr-vline{width:1px;align-self:stretch;background:var(--border-color);margin:0 var(--sp-2);flex:0 0 auto}
.rdr-ls-sep{width:1px;align-self:stretch;background:var(--border-color);margin:0 var(--sp-2);flex:0 0 auto}
/* SVG 扫描图标按钮（置于 Last Scan 右上，hover 扇形旋转，更"雷达味"） */
.rdr-scan-ico{flex:0 0 auto;margin-left:auto;display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;padding:0;border-radius:var(--radius-sm);border:var(--border-thin) solid var(--accent-blue);color:var(--accent-blue);background:transparent;cursor:pointer;transition:var(--transition)}
.rdr-scan-ico:hover{background:var(--accent-blue);color:var(--text-on-accent)}
.rdr-scan-ico:active{transform:translateY(1px)}
.rdr-scan-ico:focus-visible{outline:2px solid color-mix(in srgb,var(--accent-blue) 50%,transparent);outline-offset:2px}
.rdr-scan-ico .sweep{transform-origin:12px 12px}
.rdr-scan-ico:hover .sweep{animation:rdr-spin 1.4s linear infinite}
@keyframes rdr-spin{to{transform:rotate(360deg)}}
/* Filter 行：透明（卡片框已上移到 .rdr-topbar），status 4 + element 6 等宽平铺占满，两组间竖线分隔 */
.rdr-filters{display:flex;align-items:stretch;gap:var(--sp-2);min-width:0}
/* 扫描瞬时反馈 toast（替代大绿条） */
.rdr-toast{display:flex;align-items:center;gap:var(--sp-3);border:var(--border-thin) solid var(--border-color);border-radius:var(--radius-sm);padding:var(--sp-2) var(--sp-3);margin-bottom:var(--sp-3);font-size:var(--fs-md);line-height:1.45}
.rdr-toast-body{flex:1;min-width:0;color:var(--text-primary)}.rdr-toast-body b{font-weight:var(--fw-normal)}
/* scan toast 复用 .rdr-sn-close（下方保留） */
.rdr-sn-close{flex-shrink:0;background:none;border:none;font-size:var(--display-sm);cursor:pointer;color:var(--text-secondary);padding:0 var(--sp-1);line-height:1;border-radius:var(--radius-sm);transition:var(--transition)}
.rdr-sn-close:hover{background:var(--bg-hover);color:var(--text-primary)}

/* ---- Element filter chips（紧凑横向胶囊，保留分段状态条） ---- */
.rdr-ebar{display:flex;flex-wrap:nowrap;flex:1;gap:var(--sp-2);align-items:center;margin-bottom:0;min-width:0;border-left:var(--border-thin) solid var(--border-color);padding-left:var(--sp-3)}
.rdr-echip{display:flex;align-items:center;justify-content:center;gap:var(--sp-1);flex:1;min-width:0;border:var(--border-thin) solid var(--border-color);border-radius:var(--radius-pill);padding:var(--sp-1) var(--sp-2);background:transparent;cursor:pointer;transition:var(--transition);overflow:hidden}
.rdr-echip:hover{border-color:var(--ec,var(--accent-blue,var(--accent-blue)));background:color-mix(in srgb,var(--ec,var(--accent-blue,var(--accent-blue))) 6%,transparent)}
.rdr-echip.sel{border-color:var(--ec,var(--accent-blue,var(--accent-blue)));background:color-mix(in srgb,var(--ec,var(--accent-blue,var(--accent-blue))) 12%,transparent);box-shadow:inset 0 0 0 1px var(--ec,var(--accent-blue,var(--accent-blue)))}
.rdr-echip-top{display:inline-flex;align-items:center;gap:var(--sp-1)}
.rdr-echip-abbr{font-size:var(--fs-md);font-weight:var(--fw-bold);letter-spacing:.03em;color:var(--ec,var(--text-primary))}
.rdr-echip b{font-size:var(--fs-md);font-weight:var(--fw-bold);font-variant-numeric:tabular-nums;line-height:1;color:var(--text-primary)}
.rdr-echip-bar{display:none;height:6px;border-radius:var(--radius-sm);overflow:hidden;background:color-mix(in srgb,var(--c-st-unscanned) 16%,transparent);flex:0 1 46px;min-width:18px}
.rdr-echip-bar i{display:block;height:100%}
/* 精简：进度条默认隐藏，hover/选中才显示（与 _filterBar 空条不渲染配套） */
.rdr-echip:hover .rdr-echip-bar,.rdr-echip.sel .rdr-echip-bar{display:flex}
/* ---- Compact filter bar (elements) ---- */
/* 旧 .rdr-scan 已改为 .rdr-scan-btn（合并块头部） */
.rdr-tgl{display:flex;align-items:center;gap:var(--sp-2);font-size:var(--fs-md);font-weight:var(--fw-bold);color:var(--text-secondary);
  border:var(--border-thin) dashed var(--border-color);border-radius:var(--radius-sm);padding:var(--sp-2) var(--sp-3);cursor:pointer;user-select:none}
.rdr-tgl.on{color:var(--accent-orange);border-color:var(--accent-orange);background:color-mix(in srgb,var(--accent-orange) 8%,transparent)}
.rdr-tgl input{cursor:pointer;accent-color:var(--accent-orange)}
/* Max 2026-08-30：扫描进行中禁用 Scanner 全部配置输入，置灰提示（_lockScanInputs 触发） */
#scannerOverlay input:disabled, #scannerOverlay select:disabled, #scannerOverlay textarea:disabled{opacity:.45;cursor:not-allowed}

.rdr-status-strip{display:flex;flex-wrap:nowrap;gap:6px;overflow-x:auto;flex:1 1 0;margin-bottom:0;min-width:0}
.rdr-schip{display:flex;align-items:center;justify-content:flex-start;gap:var(--sp-1);flex:1 1 0;min-width:0;border:var(--border-thin) solid var(--border-color);border-radius:var(--radius-sm);padding:var(--sp-1) var(--sp-2);background:var(--bg-card);font-size:var(--fs-md);
  cursor:pointer;transition:var(--transition);position:relative;overflow:hidden}
.rdr-schip:hover{border-color:var(--sc);background:var(--bg-hover)}
.rdr-schip.sel{border-color:var(--sc);background:var(--bg-hover);box-shadow:inset 0 0 0 1px var(--sc);z-index:2}
.rdr-schip-top{display:flex;align-items:center;gap:var(--sp-1);margin-bottom:var(--sp-1)}
.rdr-schip-dot{width:10px;height:10px;border-radius:var(--radius-sm);flex:0 0 10px}
.rdr-schip-lbl{font-size:var(--fs-md);font-weight:var(--fw-bold);letter-spacing:.02em;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rdr-schip b{font-size:var(--fs-md);font-weight:var(--fw-bold);font-variant-numeric:tabular-nums;line-height:1;flex:0 0 auto}
.rdr-schip-bar{height:5px;border-radius:var(--radius-sm);background:color-mix(in srgb,var(--c-st-unscanned) 16%,transparent);overflow:hidden}
.rdr-schip-bar i{display:block;height:100%;border-radius:var(--radius-sm);transition:width .3s}
/* filters 已并入 .rdr-filters（合并块右栏） */

.rdr-sec-t{font-size:var(--fs-md);font-weight:var(--fw-bold);letter-spacing:.02em;
  color:var(--text-secondary);margin:var(--sp-3) 0 var(--sp-3)}
.rdr-sec-t span{font-weight:var(--fw-normal);letter-spacing:.02em;opacity:.75}

/* sources: independent collapsible section above detail */
.rdr-src-section{margin:var(--sp-1) 0 var(--sp-2);border:var(--border-thin) solid var(--border-color);border-radius:var(--radius-sm);overflow:hidden;background:var(--bg-panel,var(--bg-card))}
.rdr-sec-toggle{display:flex;align-items:center;gap:var(--sp-3);padding:var(--sp-3) var(--sp-3) var(--sp-3) var(--sp-2);cursor:pointer;user-select:none;transition:var(--transition)}
.rdr-sec-toggle:hover{background:var(--bg-hover)}
.rdr-chev{font-size:var(--display-sm);color:var(--accent-blue);width:20px;text-align:center;font-weight:var(--fw-display);margin-left:-var(--sp-2)}
.rdr-sec-title{font-size:var(--fs-xl);font-weight:var(--fw-bold);letter-spacing:.02em}
.rdr-sec-sub{font-size:var(--fs-md);color:var(--text-secondary);opacity:.75;font-weight:var(--fw-normal)}
.rdr-src-section .rdr-src-wrap{padding:var(--sp-1) var(--sp-3) var(--sp-3)}

/* mode switch — sliding segmented control (Primary Source / LLM) */
.rdr-seg{position:relative;display:inline-flex;background:var(--bg-card);border:var(--border-thin) solid var(--border-color);
  border-radius:var(--radius-sm);padding:var(--sp-1);flex:0 0 auto;min-width:200px}
.rdr-seg-thumb{position:absolute;top:3px;bottom:3px;left:3px;width:calc(50% - 3px);
  background:var(--accent-blue-strong);border-radius:var(--radius-sm);z-index:0;
  transition:transform .22s cubic-bezier(.4,0,.2,1)}
.rdr-seg-opt{position:relative;z-index:1;flex:1;border:none;background:transparent;color:var(--text-secondary);
  font-size:var(--fs-md);font-weight:var(--fw-bold);padding:var(--sp-2) var(--sp-3);border-radius:var(--radius-sm);cursor:pointer;white-space:nowrap;transition:var(--transition);text-align:center}
.rdr-seg-opt.on{color:var(--text-on-accent)}
.rdr-seg[data-seg="etarget"] .rdr-seg-thumb{width:calc(33.33% - 3px)}
.rdr-seg[data-seg="mode"] .rdr-seg-thumb{width:calc(33.33% - 3px)}
.rdr-mock-note{padding:var(--sp-3);border:var(--border-thin) dashed var(--border-color);border-radius:var(--radius-sm);
  background:var(--bg-card);color:var(--text-secondary);font-size:var(--fs-md);line-height:1.5}.rdr-mock-note b{font-weight:var(--fw-normal)}
.rdr-seg-sm{min-width:160px}
/* Enrich — inline with Model row */
.rdr-model-row{display:flex;align-items:center;gap:var(--sp-2);flex-wrap:wrap}
.rdr-enrich-inline{display:inline-flex;align-items:center;gap:var(--sp-1);margin-left:auto;font-size:var(--fs-md);font-weight:var(--fw-bold);
  cursor:pointer;color:var(--accent-blue,var(--accent-blue));white-space:nowrap;padding:var(--sp-1) var(--sp-2);border:var(--border-thin) solid var(--border-color);
  border-radius:var(--radius-sm);background:transparent;transition:var(--transition)}
.rdr-enrich-inline:hover{background:color-mix(in srgb,var(--accent-blue) 8%,transparent)}
.rdr-enrich-inline input{accent-color:var(--accent-blue,var(--accent-blue));width:12px;height:12px;cursor:pointer}
.rdr-enrich-lbl{color:inherit}
.rdr-enrich-detail{margin-top:var(--sp-2);padding:var(--sp-2) var(--sp-3);border:var(--border-thin) solid var(--border-color);border-radius:var(--radius-sm);
  background:color-mix(in srgb,var(--accent-blue) 4%,transparent);display:flex;flex-direction:column;gap:var(--sp-2)}
.rdr-enrich-prev{font-size:var(--fs-md);font-weight:var(--fw-bold);color:var(--text-secondary)}
/* LLM registry */
.rdr-llm-list{display:flex;flex-direction:column;gap:var(--sp-2);margin-bottom:var(--sp-2)}
.rdr-llm-row{display:flex;align-items:center;gap:var(--sp-2)}
.rdr-llm-id{font-size:var(--fs-md);font-weight:var(--fw-bold);color:var(--text-secondary);width:38px;flex:0 0 38px}
.rdr-llm-model,.rdr-llm-train{flex:1;min-width:0;border:var(--border-thin) solid var(--border-color);border-radius:var(--radius-sm);
  padding:var(--sp-2) var(--sp-2);font-size:var(--fs-md);background:var(--bg-card);color:var(--text-primary)}
.rdr-llm-del{border:none;background:transparent;color:var(--text-secondary);cursor:pointer;font-size:var(--fs-xl);padding:var(--sp-1) var(--sp-2)}
.rdr-llm-del:hover{color:var(--color-red)}
.rdr-llm-add{display:flex;gap:var(--sp-2);margin-bottom:var(--sp-1)}
.rdr-llm-newmodel,.rdr-llm-newtrain{flex:1;min-width:0;border:var(--border-thin) solid var(--border-color);border-radius:var(--radius-sm);padding:var(--sp-2) var(--sp-2);font-size:var(--fs-md);background:var(--bg-card);color:var(--text-primary)}
.rdr-llm-how{font-size:var(--fs-md);color:var(--text-secondary);line-height:1.55;border:var(--border-thin) dashed var(--border-color);border-radius:var(--radius-sm);padding:var(--sp-3) var(--sp-3)}
.rdr-llm-how code,.rdr-llm-how b{color:var(--text-primary)}.rdr-llm-how b{font-weight:var(--fw-normal)}
.rdr-llm-how code{background:color-mix(in srgb,var(--c-st-unscanned) 14%,transparent);border-radius:var(--radius-sm);padding:var(--sp-1) var(--sp-2);font-size:var(--fs-md)}
.rdr-lr-llm{color:inherit;font-weight:var(--fw-normal)}

/* collapse/expand group rows */
.rdr-grp{cursor:pointer}
.rdr-grp:hover{background:var(--bg-hover)}
.rdr-grp td{vertical-align:middle}
.rdr-expand-cell{width:28px;padding:var(--sp-1);text-align:center;vertical-align:middle}
.rdr-expand-btn{display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;
  border-radius:var(--radius-sm);font-size:var(--fs-md);cursor:pointer;color:var(--text-secondary);
  background:transparent;border:none;transition:var(--transition);user-select:none}
.rdr-expand-btn:hover{background:var(--bg-hover);color:var(--text-primary)}
/* BP 树根展开箭头：用中性色，不再用青柠 --num-highlight（那条色是"关键数字 OK"语义，
   会让所有 BP 根箭头看起来像"全绿/OK"，误导用户。Max 2026-09-01 修正） */
.rdr-tree-root .rdr-expand-btn{color:var(--text-secondary)}
.rdr-tree-root .rdr-expand-btn:hover{color:var(--text-primary);background:var(--bg-hover)}
.rdr-tree-badge{font-size:var(--fs-xs);font-weight:var(--fw-bold);color:var(--text-muted);margin-left:var(--sp-2);padding:var(--sp-1) var(--sp-2);border-radius:var(--radius-sm);background:var(--bg-hover);letter-spacing:.02em}
/* BP 多层树形连接线：复用 root 既有分组树线 token（--c-line-l2/l3 色 · --bl-2 宽），
   仅层级偏移不同（root/frow 主轴 L1=11px · child 支线 L2=18px），消除三套不同粗细 / 透明度的竖线 */
.rdr-tree-root td:first-child{position:relative}
.rdr-tree-root td:first-child::before{content:"";position:absolute;left:11px;top:0;bottom:50%;width:var(--bl-2);background:var(--c-line-l2)}
.rdr-tree-child td:first-child{padding-left:var(--sp-7);position:relative}
.rdr-tree-child td:first-child::before{content:"";position:absolute;left:18px;top:0;bottom:0;width:var(--bl-2);background:var(--c-line-l3)}
.rdr-tree-child td:first-child::after{content:"";position:absolute;left:18px;top:50%;width:var(--sp-4);height:1px;background:var(--c-line-l3)}
.rdr-tree-child:hover td:first-child::before,
.rdr-tree-child:hover td:first-child::after{background:var(--accent-blue,var(--accent-blue))}
/* 展开 entry 后的 field 行：左缩进 + 关联竖线延伸到所有 field（与 root 同主轴 11px，复用 --c-line-l2 色） */
.rdr-tbl tbody tr.rdr-frow td.rdr-sel{position:relative;padding-left:var(--sp-6)}
.rdr-tbl tbody tr.rdr-frow td.rdr-sel::before{content:"";position:absolute;left:11px;top:0;bottom:0;width:var(--bl-2);background:var(--c-line-l2)}
.rdr-tbl tbody tr.rdr-frow:hover td.rdr-sel::before{background:var(--accent-blue,var(--accent-blue))}
.rdr-child{display:none}
.rdr-child.open{display:table-row}
/* 展开后的 field 行与父 Entry 行的视觉归属：只首列（rdr-sel）左边线框起来（Max 2026-08-29：
   不要给每列都加竖线，反而看不清）。group 行展开时也加同一根竖线，从三角按钮开始
   贯穿一整组（group 行 + 所有 child 行视觉上是同一组） */
.rdr-grp.open td:first-child,
.rdr-child.open td:first-child{border-left:var(--sel-w) solid var(--sel-color);}
/* ditto marker: element / module / entry name / last ref / diffBy repeat within the same group */
.rdr-ditto{color:var(--text-muted);font-style:italic;text-align:center;user-select:none;display:inline-block;width:100%}
.rdr-lv{font-size:var(--fs-md);font-weight:var(--fw-bold);text-align:center;color:var(--text-secondary)}
.rdr-pn{font-size:var(--fs-md);color:var(--text-secondary);max-width:140px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}

.rdr-tools{display:flex;flex-direction:column;gap:var(--sp-2);align-items:stretch;flex-wrap:wrap;margin:var(--sp-3) 0}
/* 明细表头统计行：Meta 段（左，点分隔+Findings后竖线+chips） + Filter（右对齐） */
.rdr-headstats{display:flex;align-items:center;gap:var(--sp-2);flex-wrap:wrap;font-size:var(--fs-md);color:var(--text-secondary)}
.rdr-headstats b{color:var(--text-primary);font-weight:var(--fw-display);font-variant-numeric:tabular-nums}
.rdr-headstats-find{font-weight:var(--fw-normal)}
.rdr-headstats-find .rdr-find-num{font-size:var(--fs-xl);color:var(--c-num-hl);text-shadow:0 2px 0 color-mix(in srgb,var(--c-num-hl) 40%,#000),0 -1px 0 color-mix(in srgb,var(--c-num-hl) 75%,#fff);font-weight:var(--fw-bold)}
.rdr-baseline-stats{display:flex;align-items:center;gap:0 var(--sp-1);flex:0 1 auto;min-width:0}
.rdr-baseline-core{flex-shrink:0;white-space:nowrap}
/* Meta 行圆点分隔符（·）—— Meta/Selected/Scanned/Findings 之间用圆点，与右侧 Filter 用竖线隔开 */
.rdr-dot-sep{color:var(--text-muted);font-weight:var(--fw-normal);margin:0 var(--sp-1);flex:0 0 auto}
.rdr-hs-vline{width:1px;align-self:stretch;background:var(--border-color);margin:0 var(--sp-2);flex:0 0 auto}
.rdr-hs-right{display:flex;align-items:center;gap:var(--sp-2);margin-left:auto;flex:0 1 auto;white-space:nowrap}
.rdr-hs-right .rdr-chip.clear{white-space:nowrap}
.rdr-hs-sp{display:none}
.rdr-dtabs{display:flex;gap:var(--sp-1);margin-right:var(--sp-2)}
.rdr-dtab{font-size:var(--fs-md);font-weight:var(--fw-bold);padding:var(--sp-2) var(--sp-3);border-radius:var(--radius-sm);cursor:pointer;
  color:var(--text-secondary);border:var(--border-thin) solid var(--border-color);transition:var(--transition)}
.rdr-dtab.sel{background:var(--sel-color);color:var(--text-on-accent);border-color:var(--sel-color)}
.rdr-dtab:hover:not(.sel){background:var(--bg-hover)}
.rdr-q{flex:0 1 260px;max-width:320px;min-width:140px;padding:var(--sp-2) var(--sp-3);border-radius:var(--radius-sm);border:var(--border-thin) solid var(--border-color);
  background:var(--bg-card);color:var(--text-primary);font-size:var(--fs-md);outline:none}
.rdr-q:focus{border-color:var(--accent-blue,var(--accent-blue))}
.rdr-chip{font-size:var(--fs-md);font-weight:var(--fw-bold);padding:var(--sp-1) var(--sp-3);border-radius:var(--radius-sm);cursor:pointer;
  border:var(--border-thin) solid var(--accent-blue,var(--accent-blue));color:var(--accent-blue,var(--accent-blue));
  background:color-mix(in srgb,var(--accent-blue) 10%,transparent);letter-spacing:.04em;transition:var(--transition)}
.rdr-chip:hover{background:color-mix(in srgb,var(--accent-blue) 20%,transparent)}
.rdr-chip.clear{border-color:var(--border-color);color:var(--text-secondary);background:transparent}
.rdr-chip.clear:hover{border-color:var(--color-red);color:var(--color-red);background:color-mix(in srgb,var(--color-red) 8%,transparent)}
.rdr-tbl-wrap{border:var(--border-thin) solid var(--border-color);border-radius:var(--radius-sm);overflow:auto;max-height:72vh;background:var(--bg-card);min-width:0}
.rdr-tbl-wrap .rdr-ftbl{min-width:auto;width:100%;table-layout:fixed}
/* 14 列：规范化字段只跟字宽并居中；Name 可长；最左收最窄 */
.rdr-ftbl colgroup,.rdr-ftbl thead{display:table-header-group}
.rdr-ftbl th:nth-child(1),.rdr-ftbl td:nth-child(1){width:34px;padding-left:calc(var(--sp-1)/2);padding-right:calc(var(--sp-1)/2);text-align:center;vertical-align:middle!important}
.rdr-ftbl th:nth-child(2),.rdr-ftbl td:nth-child(2){width:56px;text-align:center;white-space:nowrap;padding-left:var(--sp-1);padding-right:var(--sp-1)}
.rdr-ftbl th:nth-child(3),.rdr-ftbl td:nth-child(3){width:48px;text-align:center;white-space:nowrap;padding-left:var(--sp-1);padding-right:var(--sp-1)}
.rdr-ftbl th:nth-child(4),.rdr-ftbl td:nth-child(4){width:auto;min-width:160px}
.rdr-ftbl th:nth-child(5),.rdr-ftbl td:nth-child(5){width:60px;text-align:center;white-space:nowrap;padding-left:var(--sp-1);padding-right:var(--sp-1)}
.rdr-ftbl th:nth-child(6),.rdr-ftbl td:nth-child(6){width:40px;text-align:center;white-space:nowrap;padding-left:var(--sp-1);padding-right:var(--sp-1)}
.rdr-ftbl th:nth-child(7),.rdr-ftbl td:nth-child(7){width:84px;text-align:center;white-space:nowrap;padding-left:var(--sp-1);padding-right:var(--sp-1)}
.rdr-ftbl th:nth-child(8),.rdr-ftbl td:nth-child(8){width:120px}
.rdr-ftbl th:nth-child(9),.rdr-ftbl td:nth-child(9){width:100px}
.rdr-ftbl th:nth-child(10),.rdr-ftbl td:nth-child(10){width:160px}
.rdr-ftbl th:nth-child(11),.rdr-ftbl td:nth-child(11){width:140px}
.rdr-ftbl th:nth-child(12),.rdr-ftbl td:nth-child(12){width:92px;text-align:center;white-space:nowrap;padding-left:var(--sp-1);padding-right:var(--sp-1);vertical-align:middle!important}
.rdr-ftbl th:nth-child(13),.rdr-ftbl td:nth-child(13){width:52px;text-align:center;white-space:nowrap;padding-left:var(--sp-1);padding-right:var(--sp-1);vertical-align:middle!important}
/* Decision 列 sticky 到右侧，避免横向滚动后看不到；th 表头灰底、td 继承父行背景 */
.rdr-ftbl th:nth-child(14),.rdr-ftbl td:nth-child(14){width:110px;position:sticky;right:0;z-index:3}
.rdr-ftbl th:nth-child(14){z-index:4;background:var(--wide-header);color:var(--wide-header-fg);
  box-shadow:var(--shadow-sm),inset 0 -1px 0 var(--border-color)}
/* 关键列 nowrap+ellipsis：避免长内容撑高整行（Max 2026-08-29 "所有行变宽"） */
/* 手机适配（Max 2026-09-06）：窄屏只冻结 Entry 一列（贴左固定），其余列全部放出来横向滑。
   之前冻结 4 列占了近 300px，剩余可滑区仅 ~60px 几乎滑不动；现在滚动区是整屏宽。
   表格恢复自然宽度（min-width:max-content），保证 Baseline/Scan/Status/Decision 都能滑到。 */
@media (max-width: 760px){
  .rdr-tbl-wrap .rdr-ftbl{ table-layout:fixed; width:auto; min-width:max-content; }
  .rdr-tbl-wrap{ overflow-x:auto; max-height:64vh; -webkit-overflow-scrolling:touch; touch-action:pan-x pan-y; }
  .rdr-ftbl td:nth-child(4),.rdr-ftbl th:nth-child(4){ position:sticky; left:0; z-index:6; background:var(--bg-card); box-shadow:2px 0 0 var(--border-color); width:120px; min-width:120px; max-width:120px }
  .rdr-ftbl thead th:nth-child(4){ background:var(--wide-header); color:var(--wide-header-fg); }
  /* 手机端只钉 Entry 一列：取消 Decision 右侧冻结，把可滑区还给 Meta / Scan / Status */
  .rdr-ftbl th:nth-child(14){ position:sticky; right:auto; z-index:2 }
  .rdr-ftbl td:nth-child(14){ position:static; right:auto; z-index:auto }
  /* 窄屏筛选条各占整行并换行：原两条并排把状态胶囊压到 27px、要素胶囊 20px，文字全裁 */
  .rdr-filters{flex-direction:column;align-items:stretch;gap:var(--sp-2)}
  .rdr-status-strip{flex-wrap:wrap;overflow:visible}
  .rdr-schip{flex:1 1 calc(33.333% - 4px);min-width:96px;min-height:36px}
  .rdr-ebar{display:grid;grid-template-columns:repeat(3,1fr);gap:var(--sp-2);border-left:none;padding-left:0;flex:none;min-height:0}
  .rdr-echip{min-height:36px}
}
.rdr-ftbl td.rdr-nm,.rdr-ftbl td.rdr-flbl,.rdr-ftbl td.rdr-lv,.rdr-ftbl td.rdr-pn,
.rdr-ftbl td.rdr-lr,.rdr-ftbl td.rdr-diffby,.rdr-ftbl td.rdr-bval,.rdr-ftbl td.rdr-sval{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
/* cfg/enh 行的 Meta/Scan 允许 wrap 显示完整 path/tcode（Max 2026-08-29 "看不到 cfg 细节"） */
.rdr-ftbl td.rdr-cell-wrap{white-space:normal;word-break:break-word;overflow:visible;line-height:1.4}
.rdr-tbl{width:100%;border-collapse:collapse;font-size:var(--fs-md)}.rdr-tbl td b,.rdr-tbl th{font-weight:var(--fw-normal)}.rdr-storage-warn b{font-weight:var(--fw-normal)}
/* Entry 组行 → 11px 主色（--fs-md=11px，--fw-normal=500，与产品全站 Barlow 一致） */
.rdr-tbl tbody tr.rdr-grp td{font-size:var(--fs-md);font-weight:var(--fw-normal);color:var(--text-primary)}
/* Cell 级字段行 → 11px 主色（--fs-md=11px，与 Entry 组行同级；Max 2026-09-01：去掉黄底高亮，cell 文字统一 primary） */
.rdr-tbl tbody tr.rdr-child td{color:var(--text-primary);font-family:var(--font-sans);font-size:var(--fs-md);font-weight:var(--fw-normal)}
/* Finding 表头：IBM 灰派生表头底（--wide-header，与 tag store matrix 表头同源）
   + 底部强分隔线 + 居中文字 */
.rdr-tbl thead th{position:sticky;top:0;z-index:2;
  text-align:center;padding:var(--sp-2) var(--sp-3);font-size:var(--fs-md);font-weight:var(--fw-bold);letter-spacing:.09em;
  color:var(--wide-header-fg);border:var(--border-thin) solid var(--border-color);white-space:nowrap;
  background:var(--wide-header);
  box-shadow:inset 0 -1px 0 var(--border-color);
  text-transform:none}
.rdr-tbl td{padding:var(--sp-2) var(--sp-3);border:var(--border-thin) solid var(--border-color);vertical-align:top;color:var(--text-primary);line-height:1.45}
/* Entry 级组行（含 Element tag + Module）：微底色区分 */
.rdr-tbl tbody tr.rdr-grp:hover{background:var(--bg-hover)}
.rdr-tag{font-size:var(--fs-xs);font-weight:var(--fw-bold);color:var(--text-on-accent);padding:var(--sp-1) var(--sp-2);border-radius:var(--radius-sm);letter-spacing:.05em;white-space:nowrap}
/* Finding 表内 Element/Module pill — 复用 scanner rdr-sc-chip 风格，紧凑适配窄列。
   Entry 级行 11px（--fs-md），与 Entry name 同级 */
.rdr-ftbl .rdr-sc-chip{font-size:var(--fs-md);font-weight:var(--fw-bold);padding:var(--pad-aggr);border-radius:var(--radius-sm);
  border:var(--border-thin) solid var(--mc,var(--border-color));color:var(--mc,var(--text-secondary));
  min-width:0;text-align:center;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center;line-height:1.4}
/* 整改3：Finding 表 Element/Module 芯片“去框留色”——去掉边框与底色，仅保留彩色文字 */
.rdr-ftbl .rdr-sc-chip.bare{border:none;background:transparent}
.rdr-lay{font-size:var(--fs-xs);font-weight:var(--fw-bold);letter-spacing:.05em;padding:var(--sp-1) var(--sp-2);border-radius:var(--radius-sm);border:var(--border-thin) solid}
.rdr-lay.enh{color:var(--text-secondary);border-color:color-mix(in srgb,var(--color-gray) 40%,transparent)}
.rdr-nm{max-width:300px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rdr-dev{font-size:var(--fs-md);font-weight:var(--fw-normal);color:var(--text-primary);font-family:var(--font-sans);white-space:nowrap}
.rdr-dev.dim{color:var(--text-secondary);opacity:.5}
.rdr-dev.d-conflicted{color:var(--c-st-conflicted)}
.rdr-dev.d-outdated{color:var(--c-st-outdated)}
.rdr-dev.d-missing{color:var(--c-st-missing)}
.rdr-tbl code{font-size:var(--fs-md);background:var(--bg-hover);padding:var(--sp-1) var(--sp-2);border-radius:var(--radius-sm);white-space:nowrap}
.rdr-ti{max-width:340px}
.rdr-ti em{display:block;font-style:normal;font-size:var(--fs-md);color:var(--text-secondary);opacity:.72;margin-top:var(--sp-1);line-height:1.35}
.rdr-st{display:inline-flex;align-items:center;gap:var(--sp-1);font-size:var(--fs-md);font-weight:var(--fw-normal);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
/* Cell 级状态：只留文字，去掉前面的小圆点（entry 级的独立圆点保留） */
.rdr-st .rdr-st-dot{display:none}
/* Entry 级状态圆点（直接在 <td> 内，不在 .rdr-st 内）：确保可见且足够大 */
.rdr-ftbl td > .rdr-st-dot{display:inline-block;width:9px;height:9px;border-radius:var(--radius-circle);flex-shrink:0;box-shadow:var(--shadow-sm);vertical-align:middle}
/* 多状态圆点用 flex 容器，确保彼此有清晰间距（不再粘连），垂直居中于单元格 */
.rdr-ftbl td > .rdr-st-dots{display:inline-flex;align-items:center;justify-content:center;gap:var(--sp-1);vertical-align:middle;height:100%;min-height:1em}
.rdr-ftbl td > .rdr-st-dots > .rdr-st-dot{display:inline-block;width:9px;height:9px;border-radius:var(--radius-circle);flex-shrink:0;box-shadow:var(--shadow-sm);vertical-align:middle}
.rdr-conf{display:inline-block;width:9px;height:9px;border-radius:var(--radius-circle);vertical-align:middle;flex-shrink:0;box-shadow:var(--shadow-sm)}
.rdr-conf-cell{text-align:center;vertical-align:middle}
.rdr-conf-cell .rdr-conf{margin-left:0}
.rdr-none{text-align:center;padding:var(--sp-6);color:var(--text-secondary)}.rdr-none b{font-weight:var(--fw-normal)}
.rdr-more{font-size:var(--fs-md);color:var(--text-secondary);text-align:center;padding:var(--sp-2)}
.rdr-lr{display:inline-block;max-width:100%;font-size:var(--fs-md);line-height:1.4;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;vertical-align:middle}
.rdr-lr b{font-weight:var(--fw-display)}
.rdr-lr.dim{color:var(--text-secondary);opacity:.5}
.rdr-lr a{color:var(--accent-blue,var(--accent-blue));word-break:break-all}
.rdr-diffby{font-size:var(--fs-md);color:var(--text-secondary);max-width:110px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rdr-miss{background:color-mix(in srgb,var(--c-st-missing) 7%,transparent)}
.rdr-miss:hover{background:color-mix(in srgb,var(--c-st-missing) 12%,transparent)}
.rdr-dec{width:100%;font-size:var(--fs-md);padding:var(--sp-1) var(--sp-2);border-radius:var(--radius-sm);border:var(--border-thin) solid var(--accent-blue);
  background:var(--bg-card);color:var(--text-primary)}
/* 已决策的行：不隐藏（隐藏会让用户以为 scan 值被清空），而是整行降权 + 标记去向。
   accept → 绿条：scan 值已写回基线；ignore → 灰条：基线保持不动。改回 Pending 即撤销。 */
.rdr-ftbl tr.rdr-decided .rdr-bval,.rdr-ftbl tr.rdr-decided .rdr-sval{opacity:.55}
.rdr-ftbl tr.rdr-dec-acc .rdr-sval{box-shadow:inset 3px 0 0 var(--accent-green)}
.rdr-ftbl tr.rdr-dec-ign .rdr-bval{box-shadow:inset 3px 0 0 var(--text-muted)}
.rdr-dec-done{font-weight:var(--fw-bold);border-color:var(--accent-blue);color:var(--accent-blue)}

/* ---- field级偏差表（合并 Elements / Config / Enhancement） ---- */
.rdr-ftbl thead th{font-size:var(--fs-md);font-weight:var(--fw-bold);letter-spacing:normal;padding:var(--sp-2) var(--sp-2);
  color:var(--wide-header-fg);border:var(--border-thin) solid var(--border-color);white-space:nowrap;
  background:var(--wide-header);
  box-shadow:inset 0 -1px 0 var(--border-color)}
.rdr-ftbl .rdr-sortable{cursor:pointer;user-select:none;transition:var(--transition)}
.rdr-ftbl .rdr-sortable:hover{color:var(--accent-blue,var(--accent-blue));background:color-mix(in srgb,var(--accent-blue) 6%,transparent)}
.rdr-ftbl td{padding:calc(var(--sp-1)/2) var(--sp-2);font-size:var(--fs-md);vertical-align:middle;height:30px;box-sizing:border-box}
.rdr-ftbl .rdr-flbl{font-weight:var(--fw-bold);color:var(--accent-blue);white-space:nowrap}
/* Cell 列（第5列）左对齐（不含表头） */
.rdr-ftbl tbody td:nth-child(5){text-align:left}
.rdr-ref-tcode{color:var(--c-lab-tcode);font-weight:var(--fw-display);cursor:pointer}
.rdr-ref-desc{color:var(--text-primary)}
.rdr-ref-path{color:var(--text-secondary);font-size:var(--fs-xs)}
.rdr-ftbl .rdr-bval{font-family:var(--font-sans);font-size:var(--fs-md);color:var(--accent-blue);border-radius:var(--radius-sm);padding:var(--sp-1) var(--sp-2)}
.rdr-ftbl .rdr-sval{font-family:var(--font-sans);font-size:var(--fs-md)}
.rdr-frow.st-conflicted .rdr-sval{color:var(--c-st-conflicted);background:color-mix(in srgb,var(--c-st-conflicted) 10%,transparent);border-radius:var(--radius-sm);padding:var(--sp-1) var(--sp-2)}
.rdr-frow.st-missing .rdr-sval{color:var(--c-st-missing);background:color-mix(in srgb,var(--c-st-missing) 10%,transparent);border-radius:var(--radius-sm);padding:var(--sp-1) var(--sp-2)}
.rdr-frow.st-outdated .rdr-bval{color:var(--c-st-outdated);background:color-mix(in srgb,var(--c-st-outdated) 10%,transparent);border-radius:var(--radius-sm);padding:var(--sp-1) var(--sp-2)}
.rdr-frow.st-new .rdr-sval{color:var(--c-st-new);background:color-mix(in srgb,var(--c-st-new) 10%,transparent);border-radius:var(--radius-sm);padding:var(--sp-1) var(--sp-2)}
.rdr-frow.st-unmatched .rdr-sval{color:var(--c-st-unmatched);background:color-mix(in srgb,var(--c-st-unmatched) 10%,transparent);border-radius:var(--radius-sm);padding:var(--sp-1) var(--sp-2)}
.rdr-frow.st-ok .rdr-bval, .rdr-frow.st-ok .rdr-sval{background:transparent;color:var(--text-primary)}
.rdr-frow.st-unscanned td{opacity:.55}
.rdr-fdecs{display:flex;gap:var(--sp-1);align-items:center;flex-wrap:wrap;min-width:120px}
.rdr-fdec{border:var(--border-thin) solid var(--border-color);background:var(--bg-card);color:var(--text-secondary);
  font-size:var(--fs-md);font-weight:var(--fw-bold);padding:var(--sp-1) var(--sp-2);border-radius:var(--radius-sm);cursor:pointer;transition:var(--transition);white-space:nowrap}
.rdr-fdec:hover{border-color:var(--accent-blue,var(--accent-blue));color:var(--accent-blue,var(--accent-blue))}
.rdr-fdec.sel{border-color:transparent;box-shadow:0 0 0 1px var(--overlay-dim),inset 0 -1px 0 var(--overlay-dim);font-weight:var(--fw-display)}
.rdr-fde-cur{font-size:var(--fs-xs);font-weight:var(--fw-bold);letter-spacing:.04em;color:var(--text-secondary);margin-right:var(--sp-1);font-style:normal;opacity:.7}

.rdr-src-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:var(--sp-3);margin-bottom:var(--sp-2)}
.rdr-src-tools{display:flex;gap:var(--sp-2);align-items:center;flex-wrap:wrap;margin-bottom:var(--sp-3)}
.rdr-src-tools-l{font-size:var(--fs-md);font-weight:var(--fw-bold);color:var(--text-secondary);letter-spacing:.06em;margin-right:var(--sp-1)}
.rdr-tbtn{font-size:var(--fs-md);font-weight:var(--fw-bold);padding:var(--sp-2) var(--sp-3);border-radius:var(--radius-sm);cursor:pointer;
  border:var(--border-thin) solid var(--border-color);background:var(--bg-card);color:var(--text-primary);transition:var(--transition)}
.rdr-tbtn:hover{border-color:var(--accent-blue,var(--accent-blue));color:var(--accent-blue,var(--accent-blue))}
.rdr-src-card{border:var(--border-thin) solid var(--border-color);border-radius:var(--radius-sm);padding:var(--sp-3) var(--sp-3);background:var(--bg-card)}
.rdr-src-card.on{border-color:var(--sel-color);background:var(--sel-color-soft)}
.rdr-src-top{display:flex;align-items:center;gap:var(--sp-2);margin-bottom:var(--sp-2);flex-wrap:wrap}
.rdr-src-name{font-size:var(--fs-md);font-weight:var(--fw-bold);flex:1}
.rdr-src-tag{font-size:var(--fs-xs);font-weight:var(--fw-bold);padding:var(--sp-1) var(--sp-2);border-radius:var(--radius-sm);letter-spacing:.04em}
.rdr-src-tag.p{background:color-mix(in srgb,var(--accent-green) 15%,transparent);color:var(--color-green)}
.rdr-src-tag.a{background:color-mix(in srgb,var(--c-st-unscanned) 18%,transparent);color:var(--text-secondary)}
.rdr-src-av{font-size:var(--fs-md);font-weight:var(--fw-bold);display:flex;align-items:center;gap:var(--sp-1);cursor:pointer;color:var(--text-secondary)}
.rdr-src-ref{width:100%;padding:var(--sp-2) var(--sp-2);border-radius:var(--radius-sm);border:var(--border-thin) solid var(--border-color);
  background:var(--bg-hover);color:var(--text-primary);font-size:var(--fs-md);outline:none}
.rdr-src-ref:focus{border-color:var(--accent-blue,var(--accent-blue))}
.rdr-bind{font-size:var(--fs-md);padding:var(--sp-2) var(--sp-2);border-radius:var(--radius-sm);border:var(--border-thin) solid var(--border-color);
  background:var(--bg-card);color:var(--text-primary)}
.rdr-resolved{font-size:var(--fs-md);font-weight:var(--fw-bold)}
.rdr-resolved.ok{color:var(--color-green)}
.rdr-resolved.off{color:var(--text-secondary);opacity:.6}
.rdr-runs{display:flex;flex-direction:column;gap:var(--sp-1);max-height:220px;overflow:auto}
.rdr-run{display:flex;gap:var(--sp-3);align-items:center;font-size:var(--fs-md);padding:var(--sp-2) var(--sp-3);border:var(--border-thin) solid var(--border-color);
  border-radius:var(--radius-sm);background:var(--bg-card);flex-wrap:wrap}
.rdr-run.dim{color:var(--text-secondary);opacity:.6;justify-content:center;border-style:dashed}
.rdr-run-ts{color:var(--text-secondary)}
.rdr-run-sc{font-weight:var(--fw-display)}
.rdr-run-src{color:var(--accent-blue,var(--accent-blue))}
.rdr-run-cnt{margin-left:auto;font-variant-numeric:tabular-nums;color:var(--text-secondary)}

.rdr-modal-lbl{font-size:var(--fs-md);font-weight:var(--fw-bold);color:var(--text-secondary);min-width:64px;padding-top:var(--sp-2);flex:0 0 auto}
.rdr-sc-chips{display:flex;flex-wrap:wrap;gap:var(--sp-2);justify-content:flex-start;align-content:flex-start;width:100%}
.rdr-sc-chip{font-size:var(--fs-md);font-weight:var(--fw-bold);padding:var(--pad-aggr);border-radius:var(--radius-sm);cursor:pointer;
  border:var(--border-thin) solid var(--border-color);color:var(--text-secondary);transition:var(--transition);min-width:40px;text-align:center}
.rdr-sc-chip.wide{min-width:48px}
.rdr-sc-chip[data-el]{border-radius:var(--radius-pill)}
@media(hover:hover){.rdr-sc-chip:hover{border-color:var(--accent-blue,var(--accent-blue));color:var(--accent-blue,var(--accent-blue))}}
.rdr-sc-chip.sel{border:var(--border-thin) solid var(--mc,var(--accent-blue,var(--accent-blue)));color:var(--mc,var(--accent-blue,var(--accent-blue)));font-weight:var(--fw-bold);background:transparent;box-shadow:0 0 10px color-mix(in srgb,var(--mc,var(--accent-blue,var(--accent-blue))) 30%,transparent),inset 0 0 6px color-mix(in srgb,var(--mc,var(--accent-blue,var(--accent-blue))) 12%,transparent)}
.rdr-sc-chip[data-el="ra"].sel{border-color:var(--c-el-ra);color:var(--c-el-ra)}
.rdr-btn{background:none;border:none;cursor:pointer;font-size:var(--fs-xl);font-weight:var(--fw-normal);padding:var(--sp-2) var(--sp-3);color:var(--text-secondary);border-radius:var(--radius-sm);transition:var(--transition)}
.rdr-btn:hover{background:var(--bg-hover);color:var(--text-primary)}
.rdr-btn:disabled{opacity:.4;cursor:not-allowed}
.rdr-btn.sec{color:var(--text-secondary)}
.rdr-btn.sec:hover{color:var(--accent-blue,var(--accent-blue))}
.rdr-btn.primary,.rdr-btn.rdr-btn-primary{color:var(--accent-blue);font-weight:var(--fw-display)}
.rdr-btn.primary:hover,.rdr-btn.rdr-btn-primary:hover{color:var(--accent-blue-soft-text)}
/* Execute button — restyled to ld-flat (no solid box); see .ld-flat / .ld-primary */
#rdrRun{padding:var(--sp-2) var(--sp-4)}
.rdr-modal-warn{font-size:var(--fs-md);color:var(--accent-orange)}

/* top-of-panel last-scan line */
.rdr-lastscan{font-size:var(--fs-md);font-weight:var(--fw-bold);color:var(--text-secondary);margin-top:var(--sp-1);letter-spacing:.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.rdr-lastscan b{color:var(--text-primary);font-variant-numeric:tabular-nums}

/* row selection + batch decision —— checkbox 列宽与 th:nth-child(1) 统一，header/body 居中对齐 */
.rdr-sel{text-align:center;vertical-align:middle!important;padding-left:calc(var(--sp-1)/2)!important;padding-right:calc(var(--sp-1)/2)!important}
.rdr-sel-lbl{display:inline-flex;align-items:center;justify-content:center;gap:0;white-space:nowrap;line-height:1;height:100%}
.rdr-sel input{accent-color:var(--accent-blue,var(--accent-blue));cursor:pointer;width:14px;height:14px;flex-shrink:0;vertical-align:middle}
/* 表头全选 checkbox：inline-flex + line-height:1 使其中线比同排表头文字高约 3px，
   用 translateY 下移对齐（Max 2026-09-04：表头 checkbox 略高）。仅作用于 thead 内的全选框。 */
.rdr-ftbl thead .rdr-sel-lbl input{transform:translateY(3px)}
.rdr-sel-total{display:inline;font-size:var(--fs-xs);font-weight:var(--fw-bold);color:#fff;line-height:1;white-space:nowrap}
.rdr-batch{display:none;align-items:center;gap:var(--sp-3);flex-wrap:wrap;margin-bottom:var(--sp-3);
  border:var(--border-thin) solid var(--sel-color);background:var(--sel-color-soft);
  border-radius:var(--radius-sm);padding:var(--sp-3) var(--sp-3)}
.rdr-batch.show{display:flex}
.rdr-batch-n{font-size:var(--fs-md);font-weight:var(--fw-bold);color:var(--text-secondary);white-space:nowrap}
.rdr-batch-n b{font-size:var(--fs-3xl);color:var(--accent-blue,var(--accent-blue));font-variant-numeric:tabular-nums;margin-right:var(--sp-1);font-weight:inherit}
.rdr-batch-note{font-size:var(--fs-md);color:var(--text-secondary);opacity:.72;margin-left:auto;text-align:right;max-width:46%}

/* LLM registry: active model highlight */
.rdr-llm-row.on{border-color:var(--sel-color);background:var(--sel-color-soft)}
.rdr-llm-radio{display:flex;align-items:center;justify-content:center;width:18px;flex:0 0 18px;cursor:pointer}
.rdr-llm-radio input{accent-color:var(--accent-blue,var(--accent-blue));cursor:pointer;width:14px;height:14px}
.rdr-conf-legend{display:flex;align-items:center;gap:var(--sp-2);font-size:var(--fs-md);color:var(--text-secondary);margin-bottom:var(--sp-3);padding:0 var(--sp-1)}
.rdr-conf-legend .rdr-conf{margin:0 var(--sp-1) 0 0}
.rdr-conf-legend .rdr-conf + span{margin-right:var(--sp-3)}

/* LLM scan dialog: scope matrix + verify options */
.rdr-mod-chips{max-height:128px;overflow-y:auto;padding:var(--sp-1)}
.rdr-opt-wrap{display:flex;gap:var(--sp-4);flex-wrap:wrap}
.rdr-opt-group{display:flex;flex-direction:column;gap:var(--sp-2);border:var(--border-thin) solid var(--border-color);border-radius:var(--radius-sm);padding:var(--sp-2) var(--sp-3);background:var(--bg-card)}
.rdr-opt-gt{font-size:var(--fs-md);font-weight:var(--fw-bold);letter-spacing:.05em;color:var(--text-secondary);margin-bottom:var(--sp-1)}
.rdr-opt{display:flex;align-items:center;gap:var(--sp-2);font-size:var(--fs-md);font-weight:var(--fw-bold);cursor:pointer;color:var(--text-primary)}
.rdr-opt input{accent-color:var(--accent-blue,var(--accent-blue));cursor:pointer;width:14px;height:14px}

/* scan scope: module rows (5 rows, checkbox header per row) */
.rdr-mod-rows{display:flex;flex-direction:column;gap:var(--sp-2);padding:0}
.rdr-mod-row{display:flex;align-items:center;gap:var(--sp-2)}
.rdr-row-cb{display:flex;align-items:center;justify-content:center;width:18px;height:18px;flex:0 0 auto;cursor:pointer}
.rdr-row-cb input{accent-color:var(--accent-blue,var(--accent-blue));cursor:pointer;width:16px;height:16px;margin:0}
.rdr-mod-chips{display:flex;flex-wrap:wrap;gap:var(--sp-1);flex:1}
.rdr-sc-chip.wide{min-width:48px}
/* Module rows without per-row checkboxes (plain chips only) */
.rdr-mod-row-plain{display:flex;align-items:center;gap:var(--sp-2);flex-wrap:wrap;padding:var(--sp-1) 0}
.rdr-mod-row-plain .rdr-sc-chip{font-size:var(--fs-md);padding:var(--pad-aggr);min-width:32px;flex-shrink:0}
.rdr-mod-row-plain .rdr-sc-chip.wide{min-width:40px}
/* Module toggle-all checkbox */
.rdr-mod-toggle input{accent-color:var(--accent-blue,var(--accent-blue));cursor:pointer;width:14px;height:14px;margin:0}
/* Elements toggle-all checkbox — 同 Module，沿用全局钢蓝 accent（修复：原先缺规则→浏览器默认色，与旁边 Module 不一致） */
.rdr-el-toggle input{accent-color:var(--accent-blue,var(--accent-blue));cursor:pointer;width:14px;height:14px;margin:0}
/* SAP source: element-to-source mapping + fallback */
.rdr-sap-el-grid{display:flex;flex-wrap:wrap;gap:var(--sp-2) var(--sp-3);margin-bottom:var(--sp-2)}
.rdr-sap-el-src{display:inline-flex;align-items:center;gap:var(--sp-1);font-size:var(--fs-md);font-weight:var(--fw-bold);color:var(--text-secondary);white-space:nowrap}
.rdr-sap-el-name{color:var(--text-primary);font-weight:var(--fw-display)}
.rdr-sap-src-select{font-size:var(--fs-md);font-weight:var(--fw-bold);padding:var(--sp-1) var(--sp-2);border-radius:var(--radius-sm);border:var(--border-thin) solid var(--border-color);background:var(--bg-card);color:var(--text-primary);font-family:inherit;cursor:pointer}
.rdr-sap-fallback{font-size:var(--fs-xs);color:var(--text-muted);padding:var(--sp-1) 0 0;border-top:var(--border-thin) solid var(--border-color);margin-top:var(--sp-1)}
/* Element chips same size as module chips */
.rdr-matrix-col-mid .rdr-sc-chip{font-size:var(--fs-md);padding:var(--pad-aggr);min-width:32px}

/* Mode radio pills */
.rdr-mode-radio {
  display: inline-flex;
  align-items: center;
  gap:var(--sp-2);
  cursor: pointer;
  padding:var(--sp-2) var(--sp-3);
  border-radius:var(--radius-sm);
  border:var(--border-thin) solid var(--border-color);
  background: var(--bg-card);
  font-size:var(--fs-md);
  font-weight:var(--fw-bold);
  color: var(--text-secondary);
  transition: var(--transition);
}
.rdr-mode-radio.on {
  color: var(--sel-color);
  background: var(--accent-blue-soft);
}
/* Scan type radios (Standard/Direct): 不加边框，只用色+底色区分选中态 */
.rdr-mode-radio.rdr-scanmode {
  border:var(--border-thin) solid transparent;
}
.rdr-mode-radio.rdr-scanmode.on {
  /* 不加边框或下划线，与上方 Mode 的 LLM/SAP 切换风格一致 */
}
.rdr-mode-radio input { accent-color: var(--accent-blue,var(--accent-blue)); }
/* 模式标签旁的"驱动方式"小标签（如 Standard Scan 旁的 LLM） */
.rdr-mode-chip{font-size:var(--fs-xs);font-weight:var(--fw-bold);letter-spacing:.04em;
  padding:var(--sp-1) var(--sp-2);border-radius:var(--radius-pill);
  background:color-mix(in srgb,var(--accent-blue) 14%,transparent);color:var(--accent-blue);
  border:var(--border-thin) solid color-mix(in srgb,var(--accent-blue) 35%,transparent);line-height:1.2}
/* Findings mode checkbox */
.rdr-mode-checkbox {
  display: inline-flex;
  align-items: center;
  gap:var(--sp-1);
  font-size:var(--fs-md);
  font-weight:var(--fw-bold);
  cursor: pointer;
  color: var(--text-secondary);
  transition: var(--transition);
}
.rdr-mode-checkbox.on {
  color: var(--sel-color);
}
.rdr-mode-checkbox input { accent-color: var(--accent-blue,var(--accent-blue)); }
/* LLM config */
.rdr-llm-config { display: flex; flex-direction: column; gap:var(--sp-2); flex: 1; }
.rdr-llm-config-row { display: flex; gap:var(--sp-2); align-items: center; flex-wrap: wrap; }
/* Standard Scan / Direct Findings 行：与上方参数行同距，无横线 */
.rdr-llm-df-row { border-top: none !important; }
.rdr-scan-mode-radios { display: flex; gap: var(--sp-4); align-items: center; }
.rdr-llm-config-row select,
.rdr-llm-config-row input {
  padding:var(--sp-2) var(--sp-2);
  border-radius:var(--radius-sm);
  border:var(--border-thin) solid var(--border-color);
  background: var(--bg-card);
  color: var(--text-primary);
  font-size:var(--fs-md);
  font-family: inherit;
}
.rdr-llm-row1 { flex-wrap: nowrap; }
.rdr-llm-model-select { flex: 1 1 130px; min-width: 0; }
.rdr-llm-apikey { flex: 1 1 140px; min-width: 0; max-width: 260px; font-family: var(--font-mono); }
.rdr-llm-apikey-status { font-size:var(--fs-md); font-weight:var(--fw-bold); white-space: nowrap; }
.rdr-llm-hint { font-size:var(--fs-md); color: var(--text-muted); }
/* SAP summary */
.rdr-sap-summary { font-size:var(--fs-md); color: var(--text-secondary); padding:var(--sp-2) 0; }
/* Matrix horizontal row */
.rdr-matrix-row { display: flex; gap:var(--sp-4); align-items: flex-start; margin-bottom:var(--sp-3); }
.rdr-matrix-col { flex: 1; min-width: 0; display: flex; flex-direction: column; gap:var(--sp-2); }
.rdr-matrix-col:nth-child(2) { flex: 1; }
.rdr-matrix-col:last-child { flex: 0 0 auto; min-width: 120px; }
/* Progress bar — 状态字靠左自然排，bar/eta 紧凑靠右，留足 label 横向空间避免截断 */
.rdr-progress { display: flex; align-items: center; gap:var(--sp-3); flex: 1 1 auto; min-width: 220px; }
.rdr-progress-label { flex: 1 1 auto; min-width: 0; font-size:var(--fs-md); font-weight:var(--fw-normal); color:var(--text-primary); white-space:normal !important; word-break:break-word; overflow:visible !important; text-overflow:clip !important; max-width:none !important }
.rdr-progress-bar { flex: 1 1 auto; max-width:200px; min-width:80px; height: 12px; background: var(--bg-hover); border-radius:var(--radius-sm); overflow: hidden; position: relative; box-shadow: inset 0 0 0 1px var(--border-color); }
.rdr-progress-eta { flex: 0 0 auto; min-width:32px; font-variant-numeric: tabular-nums; font-size:var(--fs-md); color:var(--text-primary); text-align:right }
/* 真放不下时（label 太长）才允许换行 */
@media (max-width: 720px) {
    .rdr-progress-label { white-space:normal; max-width:100% }
}
.rdr-progress-fill { height: 100%; background: linear-gradient(90deg, var(--accent-blue), var(--accent-blue-strong)); border-radius:var(--radius-sm); transition: width .35s ease; position: relative; box-shadow: 0 0 8px color-mix(in srgb,var(--accent-blue) 35%,transparent); }
.rdr-progress-fill::after { content: ""; position: absolute; top: 0; left: 0; right: 0; bottom: 0; background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,.18) 50%, transparent 100%); animation: progressShine 1.5s ease-in-out infinite; }
@keyframes progressShine { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
/* 扫描中：不确定进度流动高亮 */
.rdr-progress-bar.busy::before { content:""; position:absolute; top:0; bottom:0; left:0; width:40%; background:linear-gradient(90deg, transparent, rgba(255,255,255,.3), transparent); animation: rdrIndeterminate 1.4s ease-in-out infinite; z-index:1; border-radius:var(--radius-sm); }
@keyframes rdrIndeterminate { 0% { transform: translateX(-130%); } 100% { transform: translateX(330%); } }
/* 读秒：独立大号显示 */
.rdr-progress-eta { font-size:22px; font-weight:var(--fw-bold); color:var(--text-primary); font-variant-numeric:tabular-nums; letter-spacing:.04em; min-width:48px; text-align:center; line-height:1; }
/* verify field mode: plain inline radio pair (no box) */
.rdr-field-radios{display:flex;gap:var(--sp-5);flex-wrap:wrap}
.rdr-field-radio{display:flex;align-items:center;gap:var(--sp-2);cursor:pointer;transition:var(--transition)}
.rdr-field-radio.on .rdr-fr-lbl{color:var(--sel-color)}
.rdr-field-radio input{accent-color:var(--accent-blue,var(--accent-blue));cursor:pointer;width:14px;height:14px;flex:0 0 14px}
.rdr-fr-sub{font-size:var(--fs-xs);color:var(--text-muted);margin-left:var(--sp-1);font-weight:var(--fw-normal)}
.rdr-fr-lbl{font-size:var(--fs-md);font-weight:var(--fw-bold);color:var(--text-secondary)}
/* mode row: segmented control + inline scope-first toggle */
.rdr-mode-row{justify-content:space-between;align-items:center;flex-wrap:wrap;gap:var(--sp-3)}
.rdr-sf-inline{display:flex;align-items:center;gap:var(--sp-2);cursor:pointer;font-size:var(--fs-md);font-weight:var(--fw-bold);
  color:var(--text-secondary);white-space:nowrap;user-select:none}
.rdr-sf-inline input{accent-color:var(--accent-blue,var(--accent-blue));cursor:pointer;width:14px;height:14px}
.rdr-sf-inline.on,.rdr-sf-inline:has(input:checked){color:var(--text-primary)}

/* ================= 手机端适配（Max 2026-09-01） =================
   目标：窄屏下雷达区可读可用 —— 抬头折行、明细表收掉低优先列并可横滑、
   Scanner 弹窗全宽、扫描矩阵三列改竖排、Footer 进度不挤压读秒。
   只在 <=760px 生效，桌面端一行不变。 */
@media(max-width:760px){
  /* ===== 雷达区：手机端卡片化，杜绝横向滑动 ===== */
  /* Last scan 抬头：竖排，扫描按钮独占一行靠右 */
  .rdr-topbar{gap:var(--sp-2)}
  .rdr-ls{padding:var(--sp-3)}
  .rdr-ls-r1{flex-wrap:wrap;gap:var(--sp-2);row-gap:var(--sp-2);align-items:flex-start}
  .rdr-ls-pfx{flex:0 0 100%;font-size:var(--fs-lg)}
  .rdr-ls-status,.rdr-ls-meta{flex:1 1 auto;white-space:normal;line-height:1.5}
  .rdr-ls-sep{display:none}
  .rdr-scan-ico{margin-left:auto;width:40px;height:40px;flex:0 0 auto}
  .rdr-lastscan{white-space:normal;overflow:visible;text-overflow:clip;line-height:1.5}
  .rdr-headstats{gap:var(--sp-1) var(--sp-3);width:100%}
  /* 明细表：手机端保留与桌面端一致的横向表格（容器可横滑），不再卡片化，避免"改坏" */
  .rdr-tbl-wrap{overflow:auto;max-height:68vh;-webkit-overflow-scrolling:touch}
  /* 工具按钮行：折行不溢出 */
  .rdr-src-tools{gap:var(--sp-1);flex-wrap:wrap}
  .rdr-src-tools .rdr-tbtn{flex:1 1 auto}
  /* Scanner 弹窗：全宽全高，内容不再被 860px 固定宽挤出屏幕 */
  .scanner-modal{width:100%;max-width:100vw;max-height:92vh;border-radius:0}
  .sd-body{padding:var(--sp-3)}
  /* 扫描矩阵：Modules / Elements / Fields 三列竖排 */
  .rdr-matrix-row{flex-direction:column;gap:var(--sp-3)}
  .rdr-matrix-col:last-child{min-width:0;width:100%}
  .sd-foot{display:flex;align-items:center;gap:var(--sp-3);padding:var(--sp-2) var(--sp-3);justify-content:space-between}
  .sd-foot-left{flex:0 0 auto}
  .sd-foot-right{display:flex;align-items:center;gap:var(--sp-3);flex:1 1 auto;justify-content:flex-end}
  /* Footer 进度（窄屏）：让状态字允许换行 */
  .rdr-progress-label{white-space:normal}
  .rdr-progress-bar{max-width:none}
  .rdr-progress-eta{font-size:20px;min-width:44px}
  /* ===== Scanner 手机端精细适配（Max 2026-09-04） ===== */
  /* Mode 选择（LLM / SAP）：竖排，全宽 */
  .sd-body .bp-subsection:first-child > div:first-child{flex-direction:column;align-items:stretch}
  .sd-body .bp-subsection:first-child > div:first-child .rdr-mode-radio{width:100%}
  /* LLM 配置行：换行，vendor select + API key 全宽 */
  .rdr-llm-row1{flex-wrap:wrap;gap:var(--sp-2)}
  .rdr-llm-row1 .rdr-llm-vendor-select{flex:1;min-width:0;width:auto}
  .rdr-llm-row1 .rdr-llm-apikey{flex:1 1 100%;min-width:0}
  .rdr-llm-row1 .rdr-llm-verify{flex:0 0 28px}
  .rdr-llm-row1 .rdr-llm-refresh{flex:0 0 28px}
  .rdr-llm-row1 .rdr-llm-apikey-status{flex:0 0 auto}
  /* LLM 参数行：2列网格，每项紧凑 */
  .rdr-params-controls{display:grid;grid-template-columns:1fr 1fr;gap:var(--sp-2);width:100%}
  .rdr-param-sep{display:none}
  .rdr-llm-param{flex:1;min-width:0}
  .rdr-llm-param .rdm-lbl{min-width:auto;font-size:var(--fs-sm)}
  .rdr-llm-size-xs{width:40px}
  .rdr-llm-param .rdm-hint{font-size:var(--fs-sm)}
  .rdm-unit{font-size:var(--fs-sm)}
  /* Scan type 选择（Standard / Direct Findings）：竖排 */
  .rdr-scan-mode-radios{flex-direction:column;align-items:stretch;width:100%}
  .rdr-scan-mode-radios .rdr-scanmode{width:100%}
  /* Fields 选择：横排两列不换行 */
  .rdr-field-radios{flex-wrap:nowrap;gap:var(--sp-2)}
  .rdr-field-radio{flex:1;min-width:0}
  .rdr-field-radio .rdr-fr-lbl{font-size:var(--fs-sm)}
  .rdr-fr-sub{font-size:var(--fs-xs)}
  /* Module 行：芯片更紧凑 */
  .rdr-mod-row-plain{gap:var(--sp-1);padding:var(--sp-1) 0}
  .rdr-mod-row-plain .rdr-sc-chip{min-width:28px;font-size:var(--fs-sm);padding:var(--sp-1) var(--sp-2)}
  .rdr-sc-chip.wide{min-width:36px;font-size:var(--fs-sm)}
  /* Element chips：紧凑 */
  .rdr-sc-chips{gap:var(--sp-1)}
  .rdr-sc-chips .rdr-sc-chip{min-width:28px;font-size:var(--fs-sm);padding:var(--sp-1) var(--sp-2)}
  /* Matrix 列标题 + 复选框：不乱 */
  .rdr-matrix-col label{font-size:var(--fs-sm)}
  .rdr-matrix-col label input{width:12px;height:12px}
  .rdr-matrix-col .rdr-mod-toggle label{font-size:var(--fs-sm)}
  /* Scope First + 计数区域：紧凑 */
  .rdr-matrix-col-right > div:last-child{padding-top:var(--sp-3)}
  .rdr-scope-count{font-size:var(--fs-xl) !important}
  .rdr-matrix-col-right > div:last-child > div:last-child{font-size:var(--fs-sm)}
  /* 底部：扫描按钮不挤 */
  .sd-foot{gap:var(--sp-2);padding:var(--sp-2)}
  .sd-foot-right{gap:var(--sp-2)}
  .rdr-progress-label{font-size:var(--fs-sm)}
  /* ===== §C105 手机适配补漏：Scanner 弹窗与雷达工具行控件可读可点（三主题通用） ===== */
  /* 模型下拉独占一行，避免被 API Key 与图标按钮压成 38px */
  .rdr-llm-row1 .rdr-llm-vendor-select{flex:1 1 100%;height:40px;min-height:40px}
  .rdr-llm-row1 .rdr-llm-apikey{flex:1 1 auto;min-width:0;height:40px;min-height:40px}
  .rdr-llm-row1 .rdr-llm-verify,.rdr-llm-row1 .rdr-llm-refresh{flex:0 0 40px;width:40px;height:40px;min-height:40px}
  /* 弹窗关闭、扫描类型切换、Run Scan：触摸目标补齐 40px */
  .scanner-modal .sd-x{width:40px;height:40px;min-width:40px;min-height:40px}
  .rdr-scan-type-switch-inline .st-btn{min-height:40px}
  /* 页脚右区不撑破视口，Run Scan 完整落在 390px 内 */
  .sd-foot,.sd-foot-right{min-width:0}
  .sd-foot-right{flex:1 1 0}
  .sd-foot-right #rdrRun{flex:0 0 40px;width:40px;height:40px;min-width:40px;min-height:40px}
  /* 雷达工具行与顶栏搜索、全选标签：触摸目标补齐 40px */
  .rdr-q{height:40px;min-height:40px}
  .header-search-input{height:40px;min-height:40px}
  .rdr-sel-lbl{min-height:40px;display:flex;align-items:center;padding:0 var(--sp-1)}
  .rdr-sel-lbl input{width:18px;height:18px}
}
`;
        document.head.appendChild(s);
    }
};

window.RadarPanel = RadarPanel;

