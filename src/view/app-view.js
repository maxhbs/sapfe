/* ===== view/app-view.js ===== */
/**
 * SAPfe View Layer (AppView).
 *
 * Pure rendering + DOM access. Holds NO business state — `this.model` is
 * injected by main.js so render methods can read model state directly.
 * Controller calls render* methods; View never calls back into Controller
 * (events bubble up via DOM, Controller binds them).
 *
 * Layout regions owned:
 *   - #header          → renderHeader, updateCategoryUI
 *   - #atlasView       → renderAtlasCards, applyAtlasFilter, renderConnections
 *   - #detailPanel     → renderModulePanel, renderSectionContent, renderCodexEntry,
 *                        renderWideCodex, renderDrillDown, showPanel/hidePanel
 *   - #cockpitView     → renderCockpit (+ _cockpit*HTML helpers)
 *   - #searchResultsView, #radarView (radar-view.js owns its own render)
 *   - Overlays: #loadingOverlay, #loaderOverlay, #toastContainer
 *
 * Helpers prefixed `_` are private to the class (cfg/enh tag rendering,
 * title-case, hex→rgba, escaping, etc.).
 */
class AppView {
    constructor() {
        this.app = document.getElementById("app"), this._buildDOM()
    }
    _buildDOM() {
        this.app.innerHTML = `
      <div id="loadingOverlay">
        <div class="loading-spinner"></div>
        <p class="loading-text">${p("loading")}</p>
      </div>
      <header class="header" id="header"></header>
      <main class="main-canvas">
        <div class="search-results-view" id="searchResultsView"></div>
        <div class="radar-view" id="radarView"></div>
        <div class="cockpit-view" id="cockpitView"></div>
        <div class="canvas-container" id="atlasView">
          <div class="atlas-view-switch" id="atlasViewSwitch">
            <span class="avs-thumb" aria-hidden="true"></span>
            <button class="avs-btn active" data-mode="cards" type="button">Grid</button>
            <button class="avs-btn" data-mode="obsidian" type="button" title="Module Graph">Graph</button>
          </div>
          <div class="card-grid-area" id="cardGridArea">
            <div class="atlas-stage" id="atlasStage">
              <div class="circle-guide" id="guideCenter"></div>
              <div class="circle-guide" id="guideInner"></div>
              <div class="circle-guide" id="guideOuter"></div>
              <svg class="connections-svg" id="connectionsSvg" xmlns="http://www.w3.org/2000/svg">
                <g id="connectionLines"></g>
                <g id="connectionBadges"></g>
              </svg>
              <div id="moduleCards"></div>
            </div>
          </div>
          <div class="atlas-graph-wrap" id="atlasGraphWrap" hidden>
            <canvas id="atlasGraphCanvas" class="atlas-graph-canvas"></canvas>
            <div class="atlas-graph-tip" id="atlasGraphTip" hidden></div>
            <div class="atlas-graph-hint">Drag nodes · Scroll to zoom · Click modules for details · Nodes = modules · Edges = IP integration points (thicker + brighter = more points)</div>
          </div>
        </div>
        <div class="mobile-category-nav mobile-only" id="mobileCategoryNav"></div>
        <div class="mobile-modules mobile-only" id="mobileModules"></div>
      </main>
      <div class="overlay" id="overlay"></div>
      <div class="detail-panel" id="detailPanel"></div>
      <div class="config-popup-overlay" id="configPopupOverlay"><div class="config-popup"></div></div>
      <div class="loader-overlay" id="loaderOverlay"><div class="loader-modal"></div></div>
      <div class="loader-overlay" id="scannerOverlay"><div class="loader-modal scanner-modal" id="scannerModal"></div></div>
      <div class="loader-overlay" id="confirmOverlay"></div>
      <div class="toast-container" id="toastContainer"></div>
    `
    }
    /**
     * Build hash/stamp read from <meta name="build"> injected by build.py.
     * build.py now injects an 8-char content hash (filename also contains it),
     * so the badge shows the short hash. This makes a cached page immediately
     * identifiable — the version alone can't do that, since consecutive builds
     * share a version number.
     */
    _buildStamp() {
        try {
            const m = document.querySelector('meta[name="build"]');
            const h = (m && m.content) || "";
            return h && h.indexOf("@@") !== 0 ? "#" + h.slice(0, 8) : "";
        } catch (o) {
            return "";
        }
    }
    renderHeader(e) {
        document.getElementById("header").innerHTML = `
      <i class="hdr-sun"></i>
      <svg class="hdr-mtn" viewBox="0 0 1440 53" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="sapfeRidge" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0"   stop-color="var(--text-primary)" stop-opacity=".17"/>
            <stop offset=".55" stop-color="var(--text-primary)" stop-opacity=".06"/>
            <stop offset="1"   stop-color="var(--text-primary)" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <path class="mtn-r1" d="M0 53 L82 26 L150 37 L246 20 L338 34 L448 23 L560 39 L680 24 L800 41 L922 26 L1044 38 L1166 27 L1288 41 L1386 31 L1440 36 L1440 53Z" fill="url(#sapfeRidge)"/>
        <path class="mtn-r2" d="M0 53 L118 38 L240 44 L380 34 L520 44 L660 37 L800 45 L940 38 L1080 45 L1220 39 L1360 45 L1440 40 L1440 53Z" fill="var(--text-primary)" opacity=".07"/>
      </svg>
      <svg class="hdr-mtn-s" viewBox="0 0 390 45" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="sapfeRidgeS" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0"   stop-color="var(--text-primary)" stop-opacity=".18"/>
            <stop offset=".55" stop-color="var(--text-primary)" stop-opacity=".07"/>
            <stop offset="1"   stop-color="var(--text-primary)" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <path class="mtn-r1" d="M0 45 L26 32 L52 36 L86 27 L118 33 L152 28 L188 35 L222 29 L258 35 L292 31 L326 37 L358 32 L390 35 L390 45Z" fill="url(#sapfeRidgeS)"/>
        <path class="mtn-r2" d="M0 45 L40 39 L80 41 L126 36 L172 41 L218 37 L264 41 L310 37 L354 41 L390 39 L390 45Z" fill="var(--text-primary)" opacity=".08"/>
      </svg>
      <div class="header-content">
        <div class="logo-section">
          <div class="logo-brand">
            <div class="logo-icon" id="logoIcon" title="${p("backToCockpit")}">
              <img class="logo-img" src="${LOGO_IMG}" alt="SAPFE">
            </div>
          </div>
        </div>
        <div class="header-search" id="headerSearch">
          <div class="header-search-field">
            <span class="header-search-icon">${ICON.search}</span>
            <input type="text" class="header-search-input" id="globalSearchInput" placeholder="${p("searchPlaceholder")}" />
            <button class="header-search-clear" id="searchClearBtn">×</button>
            <kbd class="header-search-kbd" aria-hidden="true">⌘K</kbd>
          </div>
        </div>
        <div class="header-right">
          <div class="mode-switcher">
            <div class="category-group atlas-collapsed" id="categoryGroup">
              <span class="category-label" id="atlasLabel">${p("viewAtlas")}</span>
              <span class="subnav-item active" id="subCore5" data-cat="core5" title="Core 5">5</span>
              <span class="subnav-item" id="subFinance" data-cat="finance" title="Finance">${ICON.grpFinance}</span>
              <span class="subnav-item" id="subLogistics" data-cat="logistics" title="Logistics">${ICON.grpLogistics}</span>
              <span class="subnav-item" id="subIndustry" data-cat="industry" title="Industry">${ICON.grpIndustry}</span>
              <span class="subnav-item" id="subCloud" data-cat="cloud" title="Cloud">${ICON.grpCloud}</span>
              <span class="subnav-item toggle-all" id="subToggleAll" data-cat="all">${e}</span>
            </div>
            <span class="title-divider"></span>
            <span class="title-mode" id="titleCockpit" style="display:none;">${p("viewCockpit")}</span>
            <span class="title-mode" id="titleRadar">${p("viewRadar")}</span>
            <span class="title-mode" id="titleCodex" style="display:none;">${p("viewCodex")}</span>
          </div>
          <button class="json-load-btn" id="jsonLoadBtn" title="${p("loadJson")}">📂<span class="custom-dot"></span></button>
          <button class="theme-toggle" id="themeToggle" title="${p("toggleTheme")}">🌙</button>
        </div>
      </div>
    `
    }
    updateCategoryUI(e) {
        var o;
        k.forEach(n => {
            const i = document.getElementById("sub" + n.charAt(0).toUpperCase() + n.slice(1));
            i && i.classList.toggle("active", e.has(n))
        });
        const t = k.every(n => e.has(n));
        (o = document.getElementById("subToggleAll")) == null || o.classList.toggle("active", t)
    }
    renderAtlasCards(e) {
        const o = document.getElementById("moduleCards");
        let t = "";
        for (const n of _) {
            const i = e[n],
                a = `module-card${CORE5_MODULES.includes(n)?" core5":""} module-${n}`,
                r = i ? R.reduce((c, u) => c + i.sections[u].count, 0) : 0,
                s = i ? i.name : n.toUpperCase();
            t += `<div class="${a}" data-module="${n}">
        <div class="card-label">${s}</div>
        <div class="card-badge${r===0?" no-data":""}">${r}</div>
      </div>`
        }
        o.innerHTML = t
    }
    applyAtlasFilter(e) {
        document.querySelectorAll(".module-card").forEach(t => {
            const n = t.dataset.module;
            t.style.display = e.includes(n) ? "" : "none"
        });
        const o = document.getElementById("cardGridArea");
        q(o)
    }
    renderConnections(e, o, t) {
        var n;
        const i = document.getElementById("connectionLines"),
            a = document.getElementById("connectionBadges");
        for (; i.firstChild;) i.removeChild(i.firstChild);
        for (; a.firstChild;) a.removeChild(a.firstChild);
        if (!e) return;
        const r = this._lastPositions;
        if (!r || !r[e]) return;
        const s = ((n = o[e]) == null ? void 0 : n.color) || S[e] || "var(--c-lab-tcode)",
            l = "http://www.w3.org/2000/svg";
        for (const [c, u] of Object.entries(t)) {
            const d = c.split("-");
            if (d.length !== 2) continue;
            const [K, m] = d;
            if (K !== e && m !== e) continue;
            const A = K === e ? m : K,
                U = r[e],
                g = r[A];
            if (!U || !g) continue;
            const f = document.querySelector(`.module-${e}`),
                C = document.querySelector(`.module-${A}`);
            if (f && f.style.display === "none" || C && C.style.display === "none") continue;
            const h = u.count > 0,
                M = document.createElementNS(l, "line");
            if (M.setAttribute("x1", U.x), M.setAttribute("y1", U.y), M.setAttribute("x2", g.x), M.setAttribute("y2", g.y), M.setAttribute("stroke", s), M.setAttribute("stroke-width", "1.5"), M.setAttribute("stroke-opacity", h ? "0.9" : "0.5"), h || M.setAttribute("stroke-dasharray", "6,4"), M.setAttribute("data-key", c), M.style.pointerEvents = "none", M.style.transition = "stroke-opacity 0.3s", i.appendChild(M), h) {
                const b = (U.x + g.x) / 2,
                    V = (U.y + g.y) / 2,
                    I = document.createElementNS(l, "g");
                I.style.cursor = "pointer", I.style.pointerEvents = "all", I.setAttribute("data-key", c);
                const P = document.createElementNS(l, "circle");
                P.setAttribute("cx", b), P.setAttribute("cy", V), P.setAttribute("r", "12"), P.setAttribute("fill", s), P.setAttribute("stroke", "var(--on-highlight)"), P.setAttribute("stroke-width", "1");
                const v = document.createElementNS(l, "text");
                v.setAttribute("x", b), v.setAttribute("y", V), v.setAttribute("text-anchor", "middle"), v.setAttribute("dominant-baseline", "central"), v.setAttribute("fill", "var(--text-on-accent)"), v.setAttribute("font-size", "11"), v.setAttribute("font-weight", "700"), v.setAttribute("font-family", "inherit"), v.textContent = u.count, I.appendChild(P), I.appendChild(v), a.appendChild(I)
            }
        }
    }
    clearConnections() {
        const e = document.getElementById("connectionLines"),
            o = document.getElementById("connectionBadges");
        if (e)
            for (; e.firstChild;) e.removeChild(e.firstChild);
        if (o)
            for (; o.firstChild;) o.removeChild(o.firstChild)
    }
    setLastPositions(e) {
        this._lastPositions = e
    }
    renderModulePanel(e, o, activeSection) {
        const t = o[e],
            n = document.getElementById("detailPanel"),
            i = t ? t.name : e.toUpperCase(),
            a = t ? t.fullName : e,
            r = t ? t.color : "var(--color-gray)";
        // 标准模块面板必须清掉宽版残留的 wide 类（含 wide-list/hub/matrix/swimlane）：
        // 进过宽版后切视图/关闭再开标准面板时，closePanel 只清 wide、switchView/hidePanel 不清，
        // 残留会让标准面板变宽/缩放（B2）。此处是标准面板的统一入口，一处收敛。
        n.classList.remove("wide", "wide-list", "wide-matrix", "wide-hub", "wide-swimlane");
        n.innerHTML = `
      <div class="panel-header">
        <div class="panel-header-top">
          <div class="panel-title" id="panelTitle">
            <div class="icon" style="color:${r}">${Y[e]||""}</div>
            <div>
              <h3 title="${this._escapeAttr(fo(e))}">${i}${t?" — "+a:""}</h3>
              <span></span>
            </div>
          </div>
          <div class="item-card-tags">
            <button class="back-btn" id="panelBackBtn" title="${p("back")}">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>
            </button>
            <button class="close-btn" id="panelCloseBtn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18"/><path d="M6 6l12 12"/></svg>
            </button>
          </div>
        </div>
        <div class="panel-subtitle" id="panelSubtitle">${this._getModuleSubtitle(e)}</div>
      </div>
      <div class="section-tabs" id="sectionTabs"></div>
      <div class="mobile-section-tabs" id="mobileSectionTabs"></div>
      <div class="section-content" id="sectionContent"></div>
    `, t && this._renderSectionTabs(e, t, activeSection || "ip")
    }
    _renderSectionTabs(e, o, activeSection) {
        const t = document.getElementById("sectionTabs"),
            n = document.getElementById("mobileSectionTabs");
        let i = "",
            a = "";
        for (const r of R) {
            const s = o.sections[r],
                l = r === activeSection ? " active" : "";
            i += `<button class="section-tab${l}" data-elem="${r}">${s.badge}<span class="tab-count">${s.count}</span></button>`, a += `<button class="mobile-section-tab${l}" data-elem="${r}">${s.badge}<span class="tab-count">${s.count}</span></button>`
        }
        t.innerHTML = i, n.innerHTML = a
    }
    /* 六要素空态统一模板：同一句式 + 指向 Loader 的导入按钮（IP 不再单独写文案） */
    _emptyEntries(badge) {
        return `<div class="empty-state empty-entries"><div class="empty-state-ico" aria-hidden="true">🚧</div><p>${p("noEntriesFor").replace("%s", badge)}</p><div class="empty-state-act"><span>${p("pleaseLoad")}</span><button class="empty-state-cta" data-open-loader="1">${p("importBtn")}</button></div></div>`
    }
    renderSectionContent(e, o, t, n) {
        const i = t[e];
        if (!i) return;
        const a = i.sections[o],
            r = document.getElementById("sectionContent");
        if (!a) {
            r.innerHTML = `<div class="empty-state"><p>${p("noData")}</p></div>`;
            return
        }
        if (o === "ip") {
            r.innerHTML = this._renderIPSection(e, n, t);
            return
        }
        const s = a.items || [];
        if (s.length === 0) {
            r.innerHTML = this._emptyEntries(a.badge);
            return
        }
        const l = o === "ra",
            c = s.some(d => d.grouping);
        let u = '<div class="section-block animate-in">';
        if (c) {
            const d = {};
            for (const f of s) {
                const C = f.grouping || "General";
                d[C] || (d[C] = []), d[C].push(f)
            }
            const K = {
                    fi: ["Posting", "Closing"],
                    co: ["Planning", "Posting", "Closing"],
                    pp: ["Planning", "Control"]
                },
                m = ["Planning", "Posting", "Closing"],
                A = l ? ["Operational", "Analytical", "Diagnostic", "General"] : K[e] || m,
                U = Object.keys(d).sort((f, C) => {
                    const h = A.indexOf(f),
                        M = A.indexOf(C);
                    return (h === -1 ? 999 : h) - (M === -1 ? 999 : M)
                }),
                g = {
                    "FI-GL": 1,
                    "FI-AR": 2,
                    "FI-AP": 3,
                    "FI-AA": 4,
                    "FI-BL": 5,
                    "CO-OM": 1,
                    "CO-PC": 2,
                    "CO-PC-ACT": 3,
                    "CO-PA": 4,
                    "PP-MRP": 1,
                    "PP-SFC": 2,
                    "PP-CRP": 3,
                    "PP-COP": 4
                };
            for (const f of U) {
                u += `<div class="${l?"ra-group":"bp-subsection"}"><div class="${l?"ra-group-title":"bp-subsection-title"}">${se(f)}</div>`;
                const C = d[f].sort((h, M) => {
                    if (l) return String(h.tcode || "").localeCompare(String(M.tcode || ""));
                    const b = g[h.subModule] || 99,
                        V = g[M.subModule] || 99;
                    return b - V || (h.subModule || "").localeCompare(M.subModule || "")
                });
                for (const h of C) u += this._renderItem(e, o, h, {
                    isRA: l
                });
                u += "</div>"
            }
        } else
            for (const d of s) u += this._renderItem(e, o, d, {
                isRA: l
            });
        u += "</div>", r.innerHTML = u
    }
    /* 🩺 图标动态化：仅当该 T-code 本身就是一个独立场景(Tag)时显示，
       点击链到宽版 Codex 该场景。按场景名称精确匹配（如 COGI / COFC / VFX3 / CKM3），
       不再匹配场景 tcodes[] 中的步骤 tcode（否则 CM01、CO03、MB1A 等排查步骤会误挂到 COFC 等场景）。 */
    _findScenarioByTcode(t) {
        if (!t) return null;
        const key = String(t).toUpperCase();
        const list = (window.TagStore && TagStore.getTags) ? TagStore.getTags() : (this.model && this.model.getTags ? this.model.getTags() : []);
        for (const s of (list || [])) {
            if (String(s.name || "").toUpperCase() === key) return s;
        }
        return null;
    }
    _renderItem(e, o, t, n = {}) {
        const {
            isChild: i = !1,
            isRA: a = !1
        } = n, r = t.children && t.children.length > 0 ? t.children : [], s = t.name || "", l = this._renderTcodeTags(t.tcode), c = t.subModule ? `<span class="tag-submodule">${t.subModule}</span>` : "", rm = this._refModulePill(t), u = this._renderCfgEnhTags(t), d = this._renderTableTags(t.table);
        let K = t.desc || "";
        if (t.tcode) {
            const m = /\s*[-–]\s*[A-Z0-9\/]+\s*$/;
            K = K.replace(m, "").trim()
        }
        if (a) {
            const tcScalar = this._scalarTcode(t.tcode);
            const scn = this._findScenarioByTcode(tcScalar);
            const A = scn ? `<button class="tag-codex" data-tcode="${this._escapeAttr(tcScalar||"")}" data-scenario="${this._escapeAttr(scn.id||"")}" title="Open in Wide Codex">🩺</button>` : "";
            return `<div class="ra-report-item" data-item-id="${t.id||""}"><div class="item-card-title-group">${l}<span class="item-card-title ra-report-name">${s}</span>${rm}${c}${A}</div></div>`
        }
        if (r.length > 0) {
            const m = `grp-${e}-${o}-${t.id}`,
                A = r.map(g => this._renderItem(e, o, g, {
                    isChild: !0
                })).join(""),
                U = `<svg class="ip-collapse-arrow" id="${m}-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>`;
            return `<div class="ip-collapsible-group" data-item-id="${t.id||""}">
        <div class="ip-collapsible-header">
          <div class="ip-header-top">
            <div class="item-card-title-group">
              <span class="item-card-title">${s}</span>${rm}${c}
            </div>
            <div class="item-card-tags">${u}</div>
          </div>
          <div class="item-card-desc-row">
            <span class="desc-left">${K?`<span class="desc-text">${K}</span>`:""}${l}${d}</span>
            ${U}
          </div>
        </div>
        <div class="ip-collapsible-body" id="${m}">${A}</div>
      </div>`
        }
        return `<div class="item-card${i?" item-card-child":""}" data-item-id="${t.id||""}">
      <div class="item-card-header">
        <div class="item-card-title-group">
          <span class="item-card-title">${s}</span>${rm}${c}
        </div>
        <div class="item-card-tags">${u}</div>
      </div>
      ${K||l||d?`<div class="item-card-desc-row"><span class="desc-left">${K?`<span class="desc-text">${K}</span>`:""}${l}${d}</span></div>`:""}
    </div>`
    }
    _renderCfgEnhTags(e) {
        let o = e.cfg,
            t = e.enh;
        if (Array.isArray(o)) o = JSON.stringify(o);
        if (Array.isArray(t)) t = JSON.stringify(t);
        o = o || "";
        t = t || "";
        return (!o || !o.trim()) && e.cfgEntries && e.cfgEntries.length && (o = JSON.stringify(e.cfgEntries)), (!t || !t.trim()) && e.enhEntries && e.enhEntries.length && (t = JSON.stringify(e.enhEntries)), this._buildCfgEnhButton(o, t, e.name)
    }
    _buildCfgEnhButton(e, o, t) {
        const n = e && String(e).trim(),
            i = o && String(o).trim();
        if (!n && !i) return "";
        let a = p("cfgEnh");
        return n && !i && (a = p("cfg")), !n && i && (a = p("enh")), `<button class="tag-config" data-cfg="${this._escapeAttr(String(n||"").trim())}" data-enh="${this._escapeAttr(String(i||"").trim())}" data-item-name="${this._escapeAttr(t||"")}"><span class="gear">${ICON.gear}</span> ${a}</button>`
    }
    /* 数组感知渲染：tcode/table 在旧格式是字符串，在新格式是 string[]。
       数组时每个元素渲染成独立 <span class="tag-tcode">，与 spec §3.2 一致。 */
    _renderTcodeTags(e) {
        if (Array.isArray(e)) return e.map(t => `<span class="tag-tcode">${(t == null ? "" : String(t)).replace(/</g, "&lt;")}</span>`).join("");
        return e ? `<span class="tag-tcode">${this._escapeAttr(String(e))}</span>` : ""
    }
    _renderTableTags(e) {
        if (Array.isArray(e)) return e.map(t => `<span class="tag-table">${(t == null ? "" : String(t)).replace(/</g, "&lt;")}</span>`).join("");
        return e ? `<span class="tag-table">${this._escapeAttr(String(e))}</span>` : ""
    }
    /* refModule 标签：复用宽版 Codex 的 module pill 配色（--color-<mod>），放在 subModule 左边。
       仅对 refModule 非空的条目渲染。 */
    _refModulePill(e) {
        const v = e && String(e.refModule || "").trim();
        if (!v) return "";
        return this._scnModChip(v);
    }
    /* 把可能是 string[] 的 tcode 归一成标量：用于 title 属性 / Codex 查找等
       只接受单值的场景（取第一个，或管道串回退）。 */
    _scalarTcode(e) {
        if (Array.isArray(e)) return e.length ? String(e[0]) : "";
        return e == null ? "" : String(e)
    }
    _escapeAttr(e) {
        return e.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }
    _renderCodexEntryHTML(e) {
        const o = (e.steps || []).map((r, s) => `<li><span class="step-num">${s+1}</span><span>${r}</span></li>`).join(""),
            t = (e.modules || []).map(r => `<span class="tag-submodule">${r}</span>`).join(""),
            n = (e.configs || []).map(r => `<span class="tag-config"><span class="gear">${ICON.gear}</span> ${r}</span>`).join(""),
            i = (e.devs || []).map(r => `<span class="tag-config"><span class="gear">${ICON.gear}</span> ${r}</span>`).join(""),
            a = "codex-detail-steps";
        return `<div class="section-block animate-in">
      <div class="codex-entry">
        <div class="codex-entry-header" style="cursor:default;">
          <div class="codex-entry-title-row">
            <span class="tag-tcode">${e.tcode}</span>
            <h4>${e.title}</h4>
          </div>
          <div class="codex-entry-desc">${e.desc||""}</div>
          <div class="codex-modules">${t}</div>
        </div>
        <div class="codex-steps-toggle" data-target="${a}">
          <svg class="ip-collapse-arrow" id="${a}-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
          <span>${p("diagnosticSteps")}</span>
        </div>
        <div class="codex-steps" id="${a}">
          <ol>${o}</ol>
          ${n||i?`<div class="codex-tags">${n}${i}</div>`:""}
        </div>
      </div>
    </div>`
    }
    renderCodexEntry(e) {
        const o = document.getElementById("detailPanel");
        if (!o) return;
        o.classList.remove("wide");
        const t = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="18" height="18"><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"></path><path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"></path><circle cx="20" cy="10" r="2"></circle></svg>';
        o.innerHTML = `
      <div class="panel-header">
        <div class="panel-header-top">
          <div class="panel-title" id="panelTitle">
            <div class="icon" style="background:linear-gradient(135deg,var(--accent-purple) 0%,var(--color-purple) 100%);color:var(--text-on-accent)">${t}</div>
            <div><h3>${e.tcode}</h3><span>${p("viewCodex")}</span></div>
          </div>
          <div class="item-card-tags">
            <button class="back-btn visible" id="panelBackBtn" title="Back">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>
            </button>
            <button class="close-btn" id="panelCloseBtn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18"/><path d="M6 6l12 12"/></svg>
            </button>
          </div>
        </div>
        <div class="panel-subtitle" id="panelSubtitle">${e.title}</div>
      </div>
      <div class="section-content" id="sectionContent"></div>
    `;
        const n = document.getElementById("sectionContent");
        n && (n.innerHTML = this._renderCodexEntryHTML(e));
        const i = document.getElementById("sectionTabs");
        i && (i.style.display = "none");
        const a = document.getElementById("mobileSectionTabs");
        a && (a.style.display = "none")
    }
    renderWideCodex(e, o) {
        const t = document.getElementById("detailPanel");
        if (!t) return;
        const n = o.getScene(e);
        if (!n) return;
        const type = n.type || "process",
            typeColor = SCENARIO_TYPE_COLORS[type] || SCENARIO_TYPE_COLORS.process,
            typeName = type.charAt(0).toUpperCase() + type.slice(1),
            mods = (n.modules || []).map(m => this._scnModChip(m)).join(""),
            attr = this._scnAttrs(n).join("");
        // 仅当某个 tag 精确匹配「其它场景的 id 或 name」时才可点（能钻进该场景）；
        // 否则（如仅被别的场景挂为 tag、本身不是场景）渲染为不可点（灰、无手型）。
        const _others = ((window.TagStore && TagStore.getTags) ? TagStore.getTags() : (this.model.getTags ? this.model.getTags() : [])).filter(s => s.id !== n.id),
            _reach = new Set();
        for (const s of _others) {
            _reach.add(String(s.id || "").toLowerCase());
            _reach.add(String(s.name || "").toLowerCase())
        }
        const tagChips = (n.tags && n.tags.length) ? n.tags.map(t => {
            const act = _reach.has(String(t).toLowerCase());
            return act
                ? `<button type="button" class="tag-chip" data-tagfilter="${this._esc(t)}" title="Show scenarios tagged #${this._esc(t)}">#${this._esc(t)}</button>`
                : `<span class="tag-chip tag-chip-off" title="No linked scenario for #${this._esc(t)}">#${this._esc(t)}</span>`
        }).join("") : "";
        // 按场景类型路由到专属布局（布局 spec）：
        // Process/Setup → Swimlane，Impact → Hub，Diagnostic → List，Comparison → Matrix
        const LAYOUT_BY_TYPE = { process: "swimlane", setup: "swimlane", create: "swimlane", impact: "hub", diagnostic: "list", comparison: "matrix" };
        const layoutKey = LAYOUT_BY_TYPE[type] || n.layout || "swimlane";
        let body = "";
        switch (layoutKey) {
            case "hub": body = this._renderScnHub(n); break;
            case "list": body = this._renderScnList(n); break;
            case "matrix": body = this._renderScnMatrix(n); break;
            case "swimlane":
            default:
                body = (type === "create") ? this._renderScnBuild(n) : this._renderScnSwimlane(n)
        }
        const notes = n.notes && n.notes.trim() ? `<div class="scn-notes">
        <div class="scn-notes-head" data-target="scnNotes"></div>
        <div class="scn-notes-body" id="scnNotes">${this._esc(n.notes)}</div>
      </div>` : "";
        t.innerHTML = `
      <div class="panel-header">
        <div class="panel-header-top">
          <div class="panel-title" id="panelTitle">
            <div><h3>${this._esc(n.name)}</h3></div>
            <span class="type-badge" style="--tc:${typeColor}">${typeName}</span>
          </div>
          <div class="item-card-tags">
            <button class="back-btn visible" id="panelBackBtn" title="Back">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>
            </button>
            <button class="close-btn" id="panelCloseBtn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18"/><path d="M6 6l12 12"/></svg>
            </button>
          </div>
        </div>
        <div class="panel-subtitle" id="panelSubtitle">${this._esc(n.description || "")}</div>
      </div>
      <div class="section-content wide-codex-content wide-${layoutKey}" id="sectionContent">
        <div class="wcx-meta"><div class="scn-meta">${mods}${attr}${tagChips}</div></div>
        <div class="wcx-details">${body}</div>
        ${notes ? `<div class="wcx-notes">${notes}</div>` : ""}
      </div>
    `, t.classList.remove("wide-list","wide-matrix","wide-hub","wide-swimlane"), t.classList.add("wide", "wide-" + layoutKey);
        layoutKey === "hub" && this._fitHub(t);
        const s = document.getElementById("sectionTabs");
        s && (s.style.display = "none");
        const l = document.getElementById("mobileSectionTabs");
        l && (l.style.display = "none"), this.showPanel()
    }
    /* 模块 chip 统一出口：条目内、场景抬头(scn-meta)、标准 Codex refModule 全部复用同一 class/配色，
       底色跟随所在区域 token(--scn-entry-bg)，模块色只用于文字。 */
    _scnModChip(m) {
        const v = String(m == null ? "" : m).trim();
        if (!v) return "";
        return `<span class="scn-mod" style="--mc:${this._scnModColor(v)}">${this._esc(v).toUpperCase()}</span>`
    }
    _scnModColor(c) {
        const k = String(c || "").toLowerCase(),
            known = ["fi", "co", "mm", "sd", "pp", "fm", "fscm", "tr", "gr", "re", "im", "ps", "pm", "qm", "plm", "ibp", "ewm", "arb", "gts", "tm", "cx", "ret", "afs"];
        if (known.includes(k)) return "var(--color-" + k + ")";
        // 带后缀的模块（如 im-fi / im-co / sd-bp）回退到主模块前缀色，与同系模块共享配色，避免兜底成蓝
        const base = k.split("-")[0];
        return known.includes(base) ? "var(--color-" + base + ")" : "var(--accent-blue)"
    }
    _scnAffMods(s) {
        const arr = (s && s.affects && s.affects.length) ? s.affects : [];
        const seen = [];
        const out = [];
        for (const a of arr) {
            const m = (typeof a === "string") ? a : (a && a.module ? a.module : "");
            if (m && !seen.includes(m)) { seen.push(m); out.push(this._scnModChip(m)); }
        }
        if (!out.length) return "";
        return `<span class="scn-aff-arrow">❯</span>${out.join("")}`;
    }
    _scnAttrs(n) {
        const out = [];
        n.importance && out.push(`<span class="scn-attr">Importance · <b>${this._esc(n.importance)}</b></span>`);
        n.complexity && out.push(`<span class="scn-attr">Complexity · <b>${this._esc(n.complexity)}</b></span>`);
        n.impactScope && out.push(`<span class="scn-attr">Impact · <b>${this._esc(n.impactScope)}</b></span>`);
        n.frequency && out.push(`<span class="scn-attr">Freq · <b>${this._esc(n.frequency)}</b></span>`);
        n.bestPracticeRef && out.push(`<span class="scn-attr">BP · <b>${this._esc(n.bestPracticeRef)}</b></span>`);
        return out
    }
    _scnStepCard(s, idx, hideMod) {
        const mod = (!hideMod && s.module) ? this._scnModChip(s.module) : "";
        return `<div class="scn-step">
        <div class="scn-step-desc">${this._esc(s.description || "")}</div>
        <div class="scn-card-foot">
          <span class="tag-tcode" title="Open Codex">${this._esc(s.tcode || "")}</span>
          ${mod}
          ${this._scnAffMods(s)}
        </div>
      </div>`
    }
    _renderScnSwimlane(n) {
        const steps = n.steps || [];
        // 列头/行头严格取数据自带的 Header.modules；不补 steps[].module（缺失即数据填错，修数据而非代码兜底）
        let mods = (n.laneModules && n.laneModules.length) ? n.laneModules.slice() : [];
        if (!steps.length) return this._renderNoData("steps", n.tcodes);
        const dir = (n.direction === "row" || n.direction === "column") ? n.direction : "column";
        const lanes = mods.map(m => {
            const items = steps.filter(s => s.module === m).slice().sort((a, b) => (a.order || 1e9) - (b.order || 1e9));
            if (!items.length) return `<div class="scn-lane" style="--mc:${this._scnModColor(m)}">
          <div class="scn-lane-h" style="--mc:${this._scnModColor(m)}">${this._esc(m).toUpperCase()}</div>
          <div class="scn-lane-body"><div class="scn-empty">—</div></div>
        </div>`;
            // 先按 group（阶段）归组；同一 module lane 内出现多个 group 时显示 group header。
            const _grpKey = s => String(s.group != null && s.group !== "" ? s.group : s.parallelGroup != null && s.parallelGroup !== "" ? s.parallelGroup : "");
            const _hasGroup = items.some(s => _grpKey(s) !== "");
            const _multiGroup = _hasGroup;
            const _groups = [];
            let i = 0;
            while (i < items.length) {
                let j = i;
                const _pg = _grpKey(items[i]);
                while (j < items.length && _grpKey(items[j]) === _pg) j++;
                const grp = items.slice(i, j);
                const cards = grp.map(s => this._scnStepCard(s, s.order, true)).join("");
                _groups.push(_multiGroup ? `<div class="scn-lane-group" data-grp="${this._esc(_pg)}">${cards}</div>` : cards);
                i = j;
            }
            const _flowSvg = `<svg class="scn-flow" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" title="next step"><path d="M12 5v14M5 12l7 7 7-7" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
            const html = _groups.join(_flowSvg);
            return `<div class="scn-lane" style="--mc:${this._scnModColor(m)}">
          <div class="scn-lane-h" style="--mc:${this._scnModColor(m)}">${this._esc(m).toUpperCase()}</div>
          <div class="scn-lane-body">${html}</div>
        </div>`;
        }).join("");
        return `<div class="scn-swim scn-swim-${dir}">${lanes}</div>`
    }
    _renderScnBuild(n) {
        const steps = n.steps || [];
        // 列头/行头严格取数据自带的 Header.modules；不补 steps[].module（缺失即数据填错，修数据而非代码兜底）
        let mods = (n.laneModules && n.laneModules.length) ? n.laneModules.slice() : [];
        if (!steps.length) return this._renderNoData("steps", n.tcodes);
        // Header 级 moduleOrientation 对所有“按模块分组”的布局生效（不只 swimlane）：
        // horizontal(row) → 模块作行头（左侧），卡片横向铺开；vertical(column) → 模块作列头（顶部），卡片竖向堆叠。
        const dir = (n.direction === "row" || n.direction === "column") ? n.direction : "column";
        const _grpKey = s => String(s.group != null && s.group !== "" ? s.group : s.parallelGroup != null && s.parallelGroup !== "" ? s.parallelGroup : "");
        const _renderModCards = (m, d) => {
            const items = steps.filter(s => s.module === m).slice().sort((a, b) => (a.order || 1e9) - (b.order || 1e9));
            const _hasGroup = items.some(s => _grpKey(s) !== "");
            const _multiGroup = _hasGroup;
            const groups = [];
            let i = 0;
            while (i < items.length) {
                let j = i;
                const _pg = _grpKey(items[i]);
                while (j < items.length && _grpKey(items[j]) === _pg) j++;
                const grp = items.slice(i, j);
                const cards = grp.map(s => this._scnBuildCard(s, s.order, true)).join("");
                groups.push(_multiGroup ? `<div class="scn-build-grp" data-grp="${this._esc(_pg)}">${cards}</div>` : cards);
                i = j;
            }
            const _grpArrow = '<svg class="scn-flow" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" title="next step"><path d="M12 5v14M5 12l7 7 7-7" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
            return groups.join(d === "row" ? _grpArrow : "");
        };
        if (dir === "row") {
            const rows = mods.map(m => `<div class="scn-build-row" style="--mc:${this._scnModColor(m)}">
          <div class="scn-build-row-h">${this._esc(m).toUpperCase()}</div>
          <div class="scn-build-row-body">${_renderModCards(m, dir)}</div>
        </div>`).join("");
            return `<div class="scn-build">
        <div class="scn-build-rows">${rows}</div>
      </div>`;
        }
        const cols = mods.map(m => `<div class="scn-build-col" style="--mc:${this._scnModColor(m)}">
          <div class="scn-build-col-h">${this._esc(m)}</div>
          <div class="scn-build-col-body">${_renderModCards(m, dir)}</div>
        </div>`).join("");
        return `<div class="scn-build">
        <div class="scn-build-cols">${cols}</div>
      </div>`
    }
    _scnBuildCard(s, idx, hideMod) {
        const mod = (!hideMod && s.module) ? this._scnModChip(s.module) : "";
        return `<div class="scn-build-card">
        <div class="scn-step-desc">${this._esc(s.description || "")}</div>
        <div class="scn-card-foot">
          <span class="tag-tcode" title="Open Codex">${this._esc(s.tcode || "")}</span>
          ${mod}
          ${this._scnAffMods(s)}
        </div>
      </div>`
    }
    _renderScnPipeline(n) {
        const raw = (n.steps && n.steps.length) ? n.steps : (n.tcodes || []);
        if (!raw.length) return this._renderNoData("steps", []);
        const items = raw.slice().sort((a, b) => (a.order || 1e9) - (b.order || 1e9));
        const nodes = items.map((it, i) => {
            const mod = it.module ? this._scnModChip(it.module) : "";
            const dep = (it.dependsOn && it.dependsOn.length)
                ? `<span class="scn-dep">↳ after ${this._esc(it.dependsOn.map(d => "#" + d.step + (d.type === "soft" ? " (soft)" : "")).join(", "))}</span>` : "";
            return `<div class="scn-pnode">
          <div class="scn-pnode-card">
            <span class="tag-tcode" title="Open Codex">${this._esc(it.tcode || "")}</span>
            <span class="scn-step-desc">${this._esc(it.description || "")}</span>
            ${mod}
            ${dep}
            ${this._scnAffectsChips(it.affects)}
          </div>
        </div>${i < items.length - 1 ? '<div class="scn-plink">↓</div>' : ""}`;
        }).join("");
        return `<div class="scn-pipeline">
        ${nodes}
      </div>`
    }
    _renderScnList(n) {
        const raw = (n.tcodes && n.tcodes.length) ? n.tcodes : (n.steps || []);
        if (!raw.length) return this._renderNoData("items", []);
        const items = raw.slice().sort((a, b) => (a.order || 1e9) - (b.order || 1e9));
        // 数据携带 group / grouping 时，按该值把 Item 聚到带小标题的分组里
        const _grpOf = it => it.group || it.grouping || "";
        const _row = it => {
            const mod = it.module ? this._scnModChip(it.module) : "";
            return `<div class="scn-list-row">
          <div class="scn-step-desc">${this._esc(it.description || it.desc || "")}</div>
          <div class="scn-card-foot">
            <span class="tag-tcode" title="Open Codex">${this._esc(it.tcode || "")}</span>
            ${mod}
            ${this._scnAffMods(it)}
          </div>
        </div>`;
        };
        let body;
        if (items.some(it => _grpOf(it))) {
            const map = {};
            for (const it of items) (map[_grpOf(it)] = map[_grpOf(it)] || []).push(it);
            body = Object.keys(map).sort((a, b) => a.localeCompare(b)).map(k => `<div class="scn-list-grp">
          <div class="scn-list-grp-h">${this._esc(k.name || k)}</div>
          ${map[k].map(_row).join("")}
        </div>`).join("");
        } else {
            body = items.map(_row).join("");
        }
        return `<div class="scn-list">${body}</div>`
    }
    _renderScnHub(n) {
        const h = n.hub;
        if (!h) {
            const grp = this._scnAffectsByModule(n);
            return grp.length ? `<div class="scn-aff-mods">${grp.map(([mod, items]) => `
          <div class="scn-aff-mod" style="--mc:${this._scnModColor(mod)}">
            <div class="scn-aff-mod-h" style="color:${this._scnModColor(mod)}">${this._esc(mod)}</div>
            <div class="scn-aff-items">${items.map(a => `<div class="scn-aff-item">
              <span class="scn-aff-cfg">${this._esc(a.config || "")}</span>
              ${a.effect ? `<span class="scn-aff-eff">${this._esc(a.effect)}</span>` : ""}
            </div>`).join("")}</div>
          </div>`).join("")}</div>` : `<div class="scn-empty">No impact detail</div>`;
        }
        // Hub 辐射图：由内容(details)决定容器宽。核心规则：
        // 1. IN 占左侧半平面，OUT 占右侧半平面；每侧 N 个节点时，90° 顶点固定放 1 个，
        //    其余按 90°*k/N 向水平方向等分展开（0~90 不含端点）。
        // 2. 半径 R 由“最长页签放 90°、相邻节点不 overlap”反推：
        //    最小角间隔 = 90/N 度；相邻节点中心距 >= max(W,H)+margin；
        //    R = clearance / (2*sin(minStep/2))。
        // 3. 容器宽 = max(中心圆, 2*(R+节点半宽)+padding)，再 clamp 到 [--codex-panel-w, 1100]。
        // 4. SVG 与 DOM 节点使用同一套真实像素坐标（不再用 viewBox 缩放），彻底消除错位。
        // 渲染后 _fitHub 会实测节点尺寸并微调位置与连线。
        const inArr = h.incoming || [], outArr = h.outgoing || [];
        const centerName = this._esc(n.name);
        const nodeHtml = (x, dir, i) => {
            const desc = x.desc || x.description || x.name || x.tcode || "";
            const title = this._esc(desc);
            const tcodeChip = (x.tcode) ? `<span class="tag-tcode">${this._esc(x.tcode)}</span>` : "";
            const modVal = x.module || (Array.isArray(x.affectedModules) && x.affectedModules[0]) || "";
            const modChip = modVal ? this._scnModChip(modVal) : "";
            // title 原生 tooltip：name 单行 ellipsis 截断时悬浮可看完整 Description
            return `<div class="scn-hub-node scn-hub-node-${dir}" data-dir="${dir}" data-i="${i}" title="${title}">
          <span class="scn-hub-name">${title}</span>
          <span class="scn-hub-foot">${tcodeChip}${modChip}${this._scnAffMods(x)}</span>
        </div>`;
        };
        const incNodes = inArr.map((x, i) => nodeHtml(x, "in", i)).join("");
        const outNodes = outArr.map((x, i) => nodeHtml(x, "out", i)).join("");
        const svg = `<svg class="scn-hub-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="ahIn" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M7,4.5 L0,1 L0,8 Z" fill="var(--c-scn-impact-in)"/></marker>
          <marker id="ahOut" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M7,4.5 L0,1 L0,8 Z" fill="var(--c-scn-impact-frosted)"/></marker>
        </defs>
        ${(h.incoming || []).map((_, i) => `<line class="scn-hub-line" data-dir="in" data-i="${i}" stroke="var(--c-scn-impact-in)" stroke-width="2.5" marker-end="url(#ahIn)"/>`).join("")}
        ${(h.outgoing || []).map((_, i) => `<line class="scn-hub-line" data-dir="out" data-i="${i}" stroke="var(--c-scn-impact-frosted)" stroke-width="2.5" marker-end="url(#ahOut)"/>`).join("")}
      </svg>`;
        const center = `<div class="scn-hub-circle"><span class="scn-hub-name">${centerName}</span></div>`;
        return `<div class="scn-hub-radial" data-fit="hub">${svg}${center}${incNodes}${outNodes}</div>`
    }
    /* Hub 后处理：实测节点尺寸，按 Max 的"横轴优先 + 象限等分"算法重算坐标与连线（2026-08-29 对齐）。
       规则：
       - 最长 IN 放 180°（左水平横轴），最长 OUT 放 0°（右水平横轴）。IN 永远不占纵轴。
       - 去掉横轴那 1 个后，每侧（IN左/OUT右）剩余节点平分上下。
       - OUT：若某半（上或下）剩余 ≥3，则该半在 90°/-90° 纵轴放 1 个，其余进象限；否则全进象限。
       - IN：从不进纵轴，全部进象限（IN 上限 7 → 单象限最多 3 → 用大椭圆）。
       - 象限内 k 个 → 90° 分 (k+1) 等份，页签落 step,2·step,…,k·step。k=1→45°/k=2→30°/k=3→22.5°。
       - 宽版 Codex 宽度要铺开利用：半径按"实际相邻页签最小角间距"反推，使页签间距 ≥ 页签宽 + comfort；
         页签多 → 半径大、面板宽（用满宽版宽度，不挤在标准宽）；页签少 → 半径小、面板窄（自适应）。
         小椭圆/大椭圆是角度密度档，不放不下就切档，而是加大半径疏散。
       - **真椭圆 Rx ≠ Ry**：宽版 Codex 宽大高小——水平方向铺开利用宽度（Rx 大），垂直方向紧凑（Ry 小）。页签位置 (Cx+Rx·cos a, Cy-Ry·sin a)；箭头沿近似径向 (cos a,-sin a) 从光晕外伸到内边缘前。
       - 宽版 Codex 高度固定：Hub 高度 ≤ 面板可视高度 − header − meta（notes 随面板滚动），center 居中。
       - 中心圆 120px（半径 60）+ 6px 光晕：箭头起点在光晕外，末端到页签内边缘前留距。
       - line 匹配用节点原始 data-i。
       - 容量上限 OUT≤9、IN≤7，超出 console.warn 不保证不重叠。 */
    _fitHub(panel) {
        if (!panel) return;
        const radial = panel.querySelector('.scn-hub-radial[data-fit="hub"]');
        if (!radial) return;
        const nodeLen = n => ((n.querySelector('.scn-hub-name') || {}).textContent || '').length;
        const inArr = [...radial.querySelectorAll('.scn-hub-node-in')].sort((a, b) => nodeLen(b) - nodeLen(a));
        const outArr = [...radial.querySelectorAll('.scn-hub-node-out')].sort((a, b) => nodeLen(b) - nodeLen(a));
        const svg = radial.querySelector('.scn-hub-svg');
        if (!svg) return;
        const inN = inArr.length, outN = outArr.length;
        if (inN > 7 || outN > 9) {
            console.warn(`[Hub] Too many tabs IN=${inN}(<=7) / OUT=${outN}(<=9); layout may overlap, please trim the data`);
        }
        // 中心圆几何从 design-token 读取（单一事实源，与 CSS .scn-hub-circle 共用，
        // 改尺寸时只动 design-tokens.css 的 --hub-circle-r / --hub-glow，勿在此硬编码）。
        const root = document.documentElement;
        const cs = getComputedStyle(root);
        const px = v => parseFloat(cs.getPropertyValue(v)) || 0;
        const circ = px('--hub-circle-r') || 44;   // 中心圆半径（CSS .scn-hub-circle = 2*--hub-circle-r，实际直径 88px）
        const glow = px('--hub-glow') || 6;        // 中心圆光晕厚度（box-shadow 外扩）
        const maxW = px('--hub-max-w') || 1100;    // Hub 容器自适应上限（须 == .detail-panel.wide 上限）
        const minW = px('--codex-panel-w') || 500; // 标准 Codex 面板宽下限
        const pad = 6;
        const comfort = 24;         // 页签间舒适间距（铺开利用宽版宽度）
        const minArrow = 36;        // 箭头最小可见长度
        const arrowTail = 6;        // 箭头末端到页签内边缘的留距（小一点箭头更贴近页签，视觉上"对得上"）（不戳进页签）
        const arrowHeadGap = 6;     // 箭头起点距光晕外缘的留距
        radial.style.width = '';
        radial.style.height = '';

        // 一侧的角度序列（度，以"横轴向外为 0°、纵轴为 90°"，上半为正、下半为负）：
        //   rem = 该侧去掉横轴那 1 个后剩余数；平分上下；该半 >=3 时借纵轴 1 个（仅 OUT，IN 永不借纵轴）。
        //   象限内 k 个 → 90° 分 (k+1) 等份，落在 step,2·step,…,k·step（不含端点 0/90）。
        const sideAngles = (rem, isIn) => {
            const up = Math.ceil(rem / 2), lo = Math.floor(rem / 2);
            const upVert = (up >= 3) && !isIn;        // 上半借纵轴（仅 OUT）
            const loVert = (lo >= 3) && !isIn;        // 下半借纵轴（仅 OUT）
            const qup = upVert ? up - 1 : up;
            const qlo = loVert ? lo - 1 : lo;
            const quad = k => {
                if (k <= 0) return [];
                const st = 90 / (k + 1);              // k=1→45 / k=2→30 / k=3→22.5
                return Array.from({ length: k }, (_, i) => st * (i + 1));
            };
            const ang = [];
            if (upVert) ang.push(90);
            quad(qup).forEach(a => ang.push(a));
            if (loVert) ang.push(-90);
            quad(qlo).forEach(a => ang.push(-a));
            return ang;
        };

        const inRem = Math.max(0, inN - 1);
        const outRem = Math.max(0, outN - 1);
        const inAngDeg = sideAngles(inRem, true);    // IN 象限角（横轴为 0）
        const outAngDeg = sideAngles(outRem, false);  // OUT 象限角（横轴为 0）
        // 绝对角度：OUT 横轴=0°、IN 横轴=180°；象限角加到对应横轴侧。
        const outAbs = [0, ...outAngDeg].map(d => d * Math.PI / 180);          // 含横轴 0°
        const inAbs = [180, ...inAngDeg.map(d => 180 - d)].map(d => d * Math.PI / 180); // 含横轴 180°
        // 同侧相邻页签的最小角间距（决定铺开半径；单页签侧用 360 兜底）
        const minGapDeg = arr => {
            const degs = arr.map(a => a * 180 / Math.PI).sort((a, b) => a - b);
            if (degs.length < 2) return 360;
            let m = 360;
            for (let i = 1; i < degs.length; i++) m = Math.min(m, degs[i] - degs[i - 1]);
            return m;
        };
        const minStep = Math.min(minGapDeg(outAbs), minGapDeg(inAbs));

        const apply = () => {
            // 1. 量节点真实尺寸
            const sizes = new Map();
            let maxW0 = 80, maxH0 = 44;
            [...inArr, ...outArr].forEach(n => {
                const r = n.getBoundingClientRect();
                sizes.set(n, { w: r.width, h: r.height });
                maxW0 = Math.max(maxW0, r.width);
                maxH0 = Math.max(maxH0, r.height);
            });
            const maxHWi = maxW0 / 2, maxHH = maxH0 / 2;

            // 2. 可用高度 = 面板可视高度 - header - meta（Hub 优先铺开用满可视区）
            const headerBox = panel.querySelector('.panel-header');
            const metaBox = panel.querySelector('.wcx-meta');
            const usedH = (headerBox ? headerBox.offsetHeight : 0) +
                          (metaBox ? metaBox.offsetHeight : 0);
            const H_avail = Math.max(300, panel.clientHeight - usedH - 10);
            const Rx_max = maxW / 2 - maxHWi - pad;
            const Ry_max = H_avail / 2 - maxHH - pad;

            // 3. 椭圆半轴：内容驱动的"真椭圆"函数（Max 2026-08-29 晚）：
            //    - Ry（垂直半轴）尽量小：中心圆上方不为不存在的 90° 节点留空白——只取
            //      垂直错开所需（needRy）与 R_min 的较大者，使纵轴方向节点贴近中心圆。
            //    - Rx（水平半轴）尽量铺开：横轴(0°/180°)节点离得远些，逆时针转上去离得近些，
            //      利用宽版宽度形成明显椭圆。Rx ≥ 1.5×Ry 强制椭圆比，clamp 到 Rx_max。
            //    - 每对节点：水平错开 (Rx·dCos ≥ wSum/2) ∪ 垂直错开 (Ry·dSin ≥ hSum/2) 任一即可。
            const all = [];
            inArr.forEach((n, i) => { if (i < inAbs.length) all.push({ n, a: inAbs[i] }); });
            outArr.forEach((n, i) => { if (i < outAbs.length) all.push({ n, a: outAbs[i] }); });
            const maxInnerOff = Math.max(0, ...all.map(({ n, a }) => {
                const s = sizes.get(n);
                return (s.w / 2) * Math.abs(Math.cos(a)) + (s.h / 2) * Math.abs(Math.sin(a));
            }));
            const arrowStart = circ + glow + arrowHeadGap;
            const R_min = arrowStart + minArrow + arrowTail + maxInnerOff;
            let needRx = R_min, needRy = R_min;
            for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) {
                const s1 = sizes.get(all[i].n), s2 = sizes.get(all[j].n);
                const wSum2 = (s1.w + s2.w) / 2 + comfort;
                const hSum2 = (s1.h + s2.h) / 2 + comfort;
                const dCos = Math.abs(Math.cos(all[i].a) - Math.cos(all[j].a));
                const dSin = Math.abs(Math.sin(all[i].a) - Math.sin(all[j].a));
                const needX = dCos > 0 ? wSum2 / dCos : Infinity;
                const needY = dSin > 0 ? hSum2 / dSin : Infinity;
                if (needX < needY) needRx = Math.max(needRx, needX);
                else needRy = Math.max(needRy, needY);
            }
            let Ry = Math.max(R_min, Math.min(needRy, Ry_max));
            // 椭圆比：Rx 至少 1.5×Ry（横轴远、纵轴近），再满足水平错开需求
            let Rx = Math.max(needRx, Ry * 1.5, R_min);
            Rx = Math.min(Rx, Rx_max);
            if (Rx < R_min) Rx = R_min;
            // 安全微调：若某对两方向都重叠（斜角投影），外扩（先扩短轴 Ry 再 Rx）
            const ellipsePos = (Rx_, Ry_) => all.map(({ n, a }) => {
                const s = sizes.get(n);
                return { x: Rx_ * Math.cos(a), y: -Ry_ * Math.sin(a), w: s.w, h: s.h, a };
            });
            const anyBadOverlap = (Rx_, Ry_) => {
                const pos = ellipsePos(Rx_, Ry_);
                for (let i = 0; i < pos.length; i++) for (let j = i + 1; j < pos.length; j++) {
                    const p = pos[i], q = pos[j];
                    const dx = Math.abs(p.x - q.x), dy = Math.abs(p.y - q.y);
                    if (dx < (p.w + q.w) / 2 && dy < (p.h + q.h) / 2) return true;
                }
                return false;
            };
            let safety = 60;
            while (anyBadOverlap(Rx, Ry) && safety-- > 0) {
                if (Ry <= Ry_max) Ry += 4; else Rx += 4;
                if (Rx > Rx_max) Rx = Rx_max;
            }
            if (anyBadOverlap(Rx, Ry)) console.warn('[Hub] Constrained; tab edges may touch');

            // 4. 容器尺寸
            let W = Math.max(minW, Math.min(maxW, Math.ceil(2 * (Rx + maxHWi + pad))));
            let H = Math.ceil(2 * (Ry + maxHH + pad));
            const Rx_eff = Math.min(Rx, (W / 2) - maxHWi - pad);
            const Ry_eff = Math.min(Ry, (H / 2) - maxHH - pad);
            radial.style.width = W + 'px';
            radial.style.height = H + 'px';
            svg.setAttribute('width', W);
            svg.setAttribute('height', H);
            svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
            const Cx = W / 2, Cy = H / 2;

            // 5. 放节点 + 画线（箭头两端留距）
            const place = (arr, abs, dir) => {
                arr.forEach((n, i) => {
                    if (i >= abs.length) return;
                    const a = abs[i];
                    const s = sizes.get(n);
                    const x = Cx + Rx_eff * Math.cos(a);
                    const y = Cy - Ry_eff * Math.sin(a);
                    n.style.left = x + 'px';
                    n.style.top = y + 'px';
                    const line = radial.querySelector(`.scn-hub-line[data-dir="${dir}"][data-i="${n.getAttribute('data-i')}"]`);
                    if (!line) return;
                    const dx = Math.cos(a), dy = -Math.sin(a);
                    // 椭圆上该角度的半径（用于算内边缘距离）
                    const Ra = Math.sqrt((Rx_eff * dx) ** 2 + (Ry_eff * dy) ** 2);
                    const innerOff = (s.w / 2) * Math.abs(dx) + (s.h / 2) * Math.abs(dy);
                    const innerEdgeR = Ra - innerOff;
                    // 箭头末端到页签内边缘统一留距 arrowTail：node 远→箭头长、node 近→箭头短，间隙恒定等距
                    const endR = innerEdgeR - arrowTail;
                    if (dir === 'out') {
                        const x1 = Cx + arrowStart * dx, y1 = Cy + arrowStart * dy;
                        const x2 = Cx + endR * dx, y2 = Cy + endR * dy;
                        line.setAttribute('x1', x1.toFixed(1)); line.setAttribute('y1', y1.toFixed(1));
                        line.setAttribute('x2', x2.toFixed(1)); line.setAttribute('y2', y2.toFixed(1));
                    } else {
                        const x1 = Cx + endR * dx, y1 = Cy + endR * dy;
                        const x2 = Cx + arrowStart * dx, y2 = Cy + arrowStart * dy;
                        line.setAttribute('x1', x1.toFixed(1)); line.setAttribute('y1', y1.toFixed(1));
                        line.setAttribute('x2', x2.toFixed(1)); line.setAttribute('y2', y2.toFixed(1));
                    }
                });
            };
            place(inArr, inAbs, 'in');
            place(outArr, outAbs, 'out');
        };
        requestAnimationFrame(() => { apply(); requestAnimationFrame(apply); });
    }
    _renderScnMatrix(n) {
        const m = n.matrix || { dimensions: [], rows: [] };
        if (!m.dimensions || !m.dimensions.length) return `<div class="scn-empty">No matrix defined</div>`;
        // 列头 = dimensions（对比维度）；行头 = rows[].name（选项）；单元格 = rows[].cells
        let head = '<tr><th class="scn-mx-corner"></th>';
        for (const d of m.dimensions) head += `<th>${this._esc(d)}</th>`;
        head += "</tr>";
        // 差异高亮：以首个 object 为基准，与它不同的单元格高亮。
        // column：object 作列头 → 逐行与同行首列(cells[0])比较（含首行）；
        // row：object 作行头 → 首行作基准行，后续各行逐格与首行同列比较。
        const orient = m.orientation === "row" ? "row" : "column";
        const baseRow = orient === "row" && m.rows.length ? (m.rows[0].cells || []) : null;
        let rows = "";
        m.rows.forEach((r, ri) => {
            const cells = (r.cells || []).slice(0, m.dimensions.length);
            rows += `<tr><th class="scn-mrow-h">${this._esc(r.name || "")}</th>`;
            cells.forEach((c, ci) => {
                const ref = orient === "row" ? (baseRow ? baseRow[ci] : undefined) : cells[0];
                const diff = (orient === "column" || ri > 0) && ref !== undefined && c !== ref;
                rows += `<td class="${diff ? "scn-mx-diff" : ""}">${this._esc(c)}</td>`;
            });
            rows += "</tr>"
        });
        return `<div class="scn-matrix-wrap">
        <table class="scn-matrix"><thead>${head}</thead><tbody>${rows}</tbody></table>
      </div>`
    }
    _scnMetrics(n) {
        const card = (label, val, hot) => `
        <div class="scn-metric${hot ? " scn-metric-hot" : ""}">
          <span class="scn-metric-label">${this._esc(label)}</span>
          <span class="scn-metric-val">${this._esc(val || "—")}</span>
        </div>`;
        const m = [
            card("Importance", n.importance),
            card("Complexity", n.complexity),
            card("Impact", n.impactScope),
            card("Frequency", n.frequency),
        ];
        if (n.bestPracticeRef) m.push(`<div class="scn-metric scn-metric-bp"><span class="scn-metric-label">Best Practice</span><span class="scn-metric-val">${this._esc(n.bestPracticeRef)}</span></div>`);
        if (n.status && n.status !== "active") m.push(card("Status", n.status, true));
        return `<div class="scn-metrics">${m.join("")}</div>`
    }
    _scnAffectsByModule(n) {
        const map = new Map();
        const add = list => {
            for (const a of (list || [])) {
                const mod = String(a.module || "").toUpperCase();
                if (!mod) continue;
                if (!map.has(mod)) map.set(mod, []);
                map.get(mod).push(a);
            }
        };
        if (n.affects) add(n.affects);
        for (const t of (n.tcodes || [])) add(t.affects);
        const order = (n.modules || []).map(m => m.toUpperCase());
        return [...map.entries()].sort((a, b) => {
            const ia = order.indexOf(a[0]), ib = order.indexOf(b[0]);
            return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
        });
    }
    _scnAffectsChips(affects) {
        if (!affects || !affects.length) return "";
        const mods = [];
        for (const a of affects) if (a.module && !mods.includes(a.module)) mods.push(a.module);
        if (!mods.length) return "";
        return `<span class="scn-aff-inline">Affects:${mods.map(m => `<span class="scn-aff-arrow">❯</span><b style="color:${this._scnModColor(m)}">${this._esc(m)}</b>`).join(" ")}</span>`;
    }
    _renderScnImpact(n) {
        const tcodes = n.tcodes || [];
        const entry = tcodes.length
            ? tcodes.map(t => `<div class="scn-impact-entry">
            <span class="tag-tcode" title="Open Codex">${this._esc(t.tcode)}</span>
            <span class="scn-step-desc">${this._esc(t.description || "")}</span>
          </div>`).join("")
            : `<div class="scn-empty">No configuration entry</div>`;
        const grouped = this._scnAffectsByModule(n);
        const affHtml = grouped.length ? grouped.map(([mod, items]) => `
          <div class="scn-aff-mod" style="--mc:${this._scnModColor(mod)}">
            <div class="scn-aff-mod-h" style="color:${this._scnModColor(mod)}">${this._esc(mod)}</div>
            <div class="scn-aff-items">
              ${items.map(a => `<div class="scn-aff-item">
                <span class="scn-aff-cfg">${this._esc(a.config || "")}</span>
                ${a.effect ? `<span class="scn-aff-eff">${this._esc(a.effect)}</span>` : ""}
              </div>`).join("")}
            </div>
          </div>`).join("")
            : `<div class="scn-empty">No impact detail</div>`;
        const scope = n.impactScope ? `<div class="scn-impact-scope">Scope · <b>${this._esc(n.impactScope)}</b></div>` : "";
        const note = (n.notes && n.notes.trim())
            ? `<div class="scn-impact-note">${this._esc(n.notes)}</div>`
            : "";
        return `<div class="scn-impact">
        <div class="scn-impact-col">
          <div class="scn-impact-col-h">Configuration Entry</div>
          <div class="scn-impact-list">${entry}</div>
        </div>
        <div class="scn-aff-arrow" aria-hidden="true">❯</div>
        <div class="scn-impact-col scn-impact-col-fx">
          <div class="scn-impact-col-h">Affected modules & functions</div>
          ${scope}
          <div class="scn-aff-mods">${affHtml}</div>
          ${note}
        </div>
      </div>`
    }
    _renderNoData(label, fb) {
        if (fb && fb.length) {
            const rows = fb.map(it => `<div class="scn-row">
            <span class="tag-tcode" title="Open Codex">${this._esc(it.tcode)}</span>
            <span class="scn-step-desc">${this._esc(it.description || "")}</span>
          </div>`).join("");
            return `<div class="scn-list">${rows}</div>`
        }
        return `<div class="scn-empty">No ${this._esc(label)}</div>`
    }
    _renderIPSection(e, o, t) {
        const n = o.getModuleIPs(e);
        if (!n || n.length === 0) return this._emptyEntries("IP");
        let i = '<div class="section-block animate-in">';
        return i += '<div class="ip-partner-pills">', n.forEach((a, r) => {
            i += `<div class="ip-partner-pill${r===0?" active":""}" data-partner="${a.partner}"
        style="--pill-color:${a.partnerColor};--pill-bg:${this._hexToRgba(a.partnerColor,.12)};--pill-count-bg:${this._hexToRgba(a.partnerColor,.2)};">
        <span class="pill-name">${a.partnerName}</span>
        <span class="pill-count">${a.count}</span>
      </div>`
        }), i += "</div>", i += '<div class="ip-detail-area" id="ipDetailArea">', n[0] && (i += n[0].points.map(a => this._renderIPPoint(a)).join("")), i += "</div>", i += "</div>", i
    }
    _renderIPPoint(e) {
        const o = this._renderTcodeTags(e.tcode),
            t = this._renderTableTags(e.table),
            n = this._renderCfgEnhTags(e);
        let i = e.desc || "";
        if (e.tcode) {
            const a = /\s*[-–]\s*[A-Z0-9\/]+\s*$/;
            i = i.replace(a, "").trim()
        }
        return `<div class="item-card" data-item-id="${e.id||""}">
      <div class="item-card-header">
        <div class="item-card-title">${e.name}</div>
        <div class="item-card-tags">${n}</div>
      </div>
      <div class="item-card-desc-row"><span class="desc-left">${i?`<span class="desc-text">${i}</span>`:""}${o}${t}</span></div>
    </div>`
    }
    _hexToRgba(e, o) {
        const t = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(e);
        return t ? `rgba(${parseInt(t[1],16)},${parseInt(t[2],16)},${parseInt(t[3],16)},${o})` : `rgba(92,151,201,${o})`
    }
    _toTitleCase(e) {
        return e ? e.replace(/\b\w/g, o => o.toUpperCase()) : ""
    }
    _parseCfgEnh(e) {
        // 统一内部形态 {tcode,title,path,type,name}；数组或 JSON 字符串保留 type/name，
        // 旧管道字符串(name|title|path;...) 继续兼容。
        const norm = o => ({
            tcode: (o && (o.tcode || o.name)) || "",
            title: (o && (o.desc || o.title)) || "",
            path: (o && o.path) || "",
            type: (o && o.type) || "",
            name: (o && o.name) || ""
        });
        const pick = arr => arr.map(norm).filter(o => o.tcode || o.title || o.name);
        if (Array.isArray(e)) return pick(e);
        const raw = e == null ? "" : String(e).trim();
        if (raw.charAt(0) === "[") {
            try {
                const arr = JSON.parse(raw);
                if (Array.isArray(arr)) return pick(arr)
            } catch (_) {}
        }
        return !raw ? [] : raw.split(";").map(o => {
            const t = o.trim().split("|");
            return {
                tcode: (t[0] || "").trim(),
                title: (t[1] || "").trim(),
                path: (t[2] || "").trim()
            }
        }).filter(o => o.tcode || o.title)
    }
    showView(e) {
        const o = document.getElementById("atlasView"),
            t = document.getElementById("cockpitView"),
            n = document.getElementById("radarView"),
            i = document.getElementById("searchResultsView");
        switch ([o, t, n, i].forEach(a => a && a.classList.remove("active")), e) {
            case "atlas":
                o == null || o.classList.add("active");
                break;
            case "cockpit":
                t == null || t.classList.add("active");
                break;
            case "radar":
                n == null || n.classList.add("active");
                break;
            case "search":
                i == null || i.classList.add("active");
                break
        }
    }
    showPanel() {
        var e, o;
        (e = document.getElementById("detailPanel")) == null || e.classList.add("open");
        // Atlas 视图（含 Obsidian 图谱）下 codex 为并排浮层，不需要也不应激活全屏遮罩：
        // 否则 overlay 会盖住 canvas，吞掉图谱内后续节点的点击（点第 2 个模块无反应）。
        // 仅 Cockpit 等底层视图弹 codex 时才激活 overlay（用于遮背景 + 点遮罩关面板）。
        const cur = window.__SAPFE_CONTROLLER__ && window.__SAPFE_CONTROLLER__.currentView;
        (o = document.getElementById("overlay")) == null || (cur === "atlas" ? o.classList.remove("active") : o.classList.add("active"))
    }
    hidePanel() {
        var e, o;
        (e = document.getElementById("detailPanel")) == null || e.classList.remove("open"), (o = document.getElementById("overlay")) == null || o.classList.remove("active")
    }
    renderCockpit(e) {
        const o = document.getElementById("cockpitView");
        if (!o) return;
        o.innerHTML = `
      <div class="ckp-grid">
        <div class="ckp-col ckp-col-left">
          <section class="ckp-zone ckp-radarscan" id="ckpitRadarZone">${this._cockpitRadarInner(e)}</section>
          <section class="ckp-zone ckp-modulemap" id="ckpitModuleMapZone">${this._cockpitModuleMapInner(e)}</section>
        </div>
        <div class="ckp-col ckp-col-right">
          <div class="ckp-top-row">
            <section class="ckp-zone ckp-datahealth" id="ckpitDataHealthZone">${this._cockpitDataHealthInner(e)}</section>
            <section class="ckp-zone ckp-attention" id="ckpitAttentionZone">${this._cockpitAttentionInner(e)}</section>
          </div>
          <section class="ckp-zone ckp-tagtags" id="ckpitTagsZone">${this._cockpitTagsInner(e)}</section>
        </div>
      </div>`;
        this._afterCockpitRender(o);
    }
    _afterCockpitRender(container) {
        const groups = container.querySelectorAll(".ckp-tag-chips");
        groups.forEach(g => {
            if (!g) return;
            const more = g.querySelector(".ckp-tag-more");
            if (more) more.remove();
            if (g.scrollHeight <= g.clientHeight + 1) return;
            const chips = Array.from(g.querySelectorAll(".ckp-chip"));
            const target = Math.max(20, g.clientHeight - 30);
            let removed = 0;
            for (let i = chips.length - 1; i >= 0 && g.scrollHeight > target; i--) {
                chips[i].remove();
                removed++;
            }
            if (removed > 0) {
                const span = document.createElement("span");
                span.className = "ckp-tag-more";
                span.textContent = "+" + removed;
                g.appendChild(span);
                /* "+N" 也是 .ckp-tag-chips（flex-wrap:wrap）里的一个 flex item：
                   最后一行剩余宽度不够放它时，它会单独掉到下一行，再被 max-height/overflow 裁掉。
                   如果它和最后一张保留卡片不在同一行，就再收掉一张卡片，直到 "+N" 回到同一行。 */
                const sameRow = () => {
                    const list = g.querySelectorAll(".ckp-chip");
                    const last = list[list.length - 1];
                    if (!last) return true;
                    const a = last.getBoundingClientRect();
                    const b = span.getBoundingClientRect();
                    return a.width === 0 && b.width === 0 ? true : Math.abs(a.top - b.top) < 2;
                };
                while (!sameRow() && removed < chips.length) {
                    for (let i = chips.length - 1; i >= 0; i--) {
                        if (chips[i].isConnected) { chips[i].remove(); break; }
                    }
                    removed++;
                    span.textContent = "+" + removed;
                }
            }
        });
    }
    refreshCockpitRadar() {
        const t = document.getElementById("ckpitRadarZone");
        if (!t) return;
        const model = window.__SAPFE_MODEL__ || null;
        t.innerHTML = this._cockpitRadarInner(model);
    }
    _fmtTs(e) {
        if (!e) return "—";
        const t = new Date(e);
        if (isNaN(t.getTime())) return String(e);
        const p = n => String(n).padStart(2, "0");
        // 与雷达区 Last scan 统一用本地时区显示
        return `${t.getFullYear()}-${p(t.getMonth()+1)}-${p(t.getDate())} ${p(t.getHours())}:${p(t.getMinutes())}`;
    }
    _relTime(e) {
        if (!e) return "—";
        const t = new Date(e).getTime();
        if (isNaN(t)) return "—";
        const d = (Date.now() - t) / 1000;
        if (d < 60) return "just now";
        if (d < 3600) return Math.floor(d / 60) + "m ago";
        if (d < 86400) return Math.floor(d / 3600) + "h ago";
        return Math.floor(d / 86400) + "d ago";
    }
    _cockpitRadarInner(e) {
        const model = e || window.__SAPFE_MODEL__ || null;
        /* Last Scan 展示信息与 Radar 区同源同口径（radar-view.js 的 _radarLastScanView）：
           status(含 failed/seed) · UTC 时间戳 · mode/source · matrix · scanned entries · findings(c+o+m) */
        const lsv = (typeof _radarLastScanView === "function") ? _radarLastScanView() : null;
        const ls = lsv || { statusIcon: "⏳", statusLabel: "No Scan Yet", statusColor: "var(--c-st-unscanned)", tsText: "", modeSrcLabel: "—", comboLabel: "", entries: 0, findings: 0 };
        /* 状态条计数直接复用雷达区 _tallyFindings()，与雷达区状态条同源同口径（field 级、带当前筛选 scope）；
           不再用 model.getStatusBreakdown()（entry 级、全量），否则雷达区筛选后数字与 Cockpit 对不上。 */
        const st = (typeof RadarPanel !== "undefined" && RadarPanel._tallyFindings)
            ? RadarPanel._tallyFindings()
            : (model ? model.getStatusBreakdown() : { ok: 0, missing: 0, outdated: 0, conflicted: 0, new: 0, unmatched: 0 });
        // 6 要素卡与雷达区状态条同源：用 _tallyFindings 的 byElement finding 数字
        const elemBase = model ? model.getScanElementCounts() : [];
        const elemCounts = elemBase.map(el => {
            const byEl = (st.byElement || {})[el.key] || {};
            const findingCount = (byEl.new || 0) + (byEl.unmatched || 0) + (byEl.missing || 0) + (byEl.conflicted || 0) + (byEl.outdated || 0);
            return Object.assign({}, el, { entries: findingCount });
        });
        const history = model ? model.getScanHistory(3) : [];
        const trend = model ? model.getTrend() : [0, 0, 0, 0, 0];
        const total = st.new + st.unmatched + st.missing + st.conflicted + st.outdated || 1;
        // C8: 偏差计数（不含 ok / unscanned），与雷达区 _tallyFindings 同源
        const devFindings = (st.new||0) + (st.unmatched||0) + (st.missing||0) + (st.conflicted||0) + (st.outdated||0);
        // C8: 字段级待决策数（与 Details 决策状态同源，取代 model.getPendingDecisions 的 entry 级口径）
        const pendingCount = (typeof RadarPanel !== "undefined" && RadarPanel._pendingDecisionCount)
            ? RadarPanel._pendingDecisionCount()
            : (model ? model.getPendingDecisions().length : 0);
        const statusDefs = [
            ["Unm", st.unmatched, "var(--c-st-unmatched)"],
            ["New", st.new, "var(--c-st-new)"],
            ["Missing", st.missing, "var(--c-st-missing)"],
            ["Conf", st.conflicted, "var(--c-st-conflicted)"],
            ["Out", st.outdated, "var(--c-st-outdated)"]
        ];
        const statusBar = statusDefs.filter(([k, v, col]) => v > 0).map(([k, v, col]) =>
            `<span class="ckp-sbar-seg" style="flex:${v};--c:${col}"><span class="ckp-sbar-txt">${k} ${v}</span></span>`
        ).join("");
        const elCards = elemCounts.map(el => {
            const badge = el.key.toUpperCase();
            return `<div class="ckp-el-card" style="--c:${el.color}">
          <span class="ckp-el-nm" style="color:${el.color}">${badge}</span>
          <span class="ckp-el-ct">${el.entries}</span>
        </div>`;
        }).join("") || "";
        const histHtml = history.map((run, idx) => {
            const fidCount = run.entryIds ? run.entryIds.length : 0;
            const label = run.demo ? "Demo" : (run.mode === "llm" ? "LLM" : (run.mode || "SAP"));
            return `<div class="ckp-hist-row"><b>${this._esc(label)}</b><span>${this._fmtTs(run.ts)} · ${fidCount} entries</span></div>`;
        }).join("");
        const spark = this._ckpSparkline(trend);
        return `<div class="ckp-zone-head"><span class="ckp-zone-title">Radar Scan</span></div>
      <div class="ckp-zone-body ckp-radar-body">
        <div class="ckp-radar-top">
          <div class="ckp-ring" id="cockpitRunScan" title="Click to open Scanner"><div class="ckp-ring-txt"><b>Scan</b><b>Now</b></div></div>
          <div class="ckp-radar-meta">
            <div class="ckp-radar-row"><span class="ckp-radar-k">Last scan</span><span class="ckp-radar-v"><span style="color:${ls.statusColor};font-weight:var(--fw-bold)">${ls.statusIcon} ${ls.statusLabel}</span>${ls.tsText ? " · " + this._esc(ls.tsText) : ""}</span></div>
            ${ls.modeSrcLabel ? `<div class="ckp-radar-row"><span class="ckp-radar-k">Mode · Source</span><span class="ckp-radar-v">${this._esc(ls.modeSrcLabel)}</span></div>` : ""}
            <div class="ckp-radar-row"><span class="ckp-radar-k">Matrix</span><span class="ckp-radar-v">${this._esc(ls.fullMatrix)}</span></div>
            <div class="ckp-radar-row"><span class="ckp-radar-k">Entries · Findings</span><span class="ckp-radar-v">${st.entryCount} · ${devFindings}</span></div>
            <div class="ckp-radar-row"><span class="ckp-radar-k">Pending Decisions</span><span class="ckp-radar-v">${pendingCount}</span></div>
          </div>
        </div>
        <div class="ckp-sbar">${statusBar}</div>
        <div class="ckp-el-cards">${elCards}</div>
        <div class="ckp-hist">${histHtml || '<div class="ckp-hist-row"><span>No history</span></div>'}</div>
        <div class="ckp-trend">${spark}</div>
      </div>`;
    }
    _ckpSparkline(pts) {
        const w = 200, h = 40;
        if (!pts || !pts.length) pts = [0, 0, 0, 0, 0];
        const max = Math.max(...pts, 1), min = Math.min(...pts, 0);
        const points = pts.map((p, idx) => {
            const x = (idx / (pts.length - 1 || 1)) * w,
                y = h - ((p - min) / (max - min || 1)) * (h - 8) - 4;
            return `${x.toFixed(1)},${y.toFixed(1)}`;
        }).join(" ");
        const areaPts = pts.map((p, idx) => {
            const x = (idx / (pts.length - 1 || 1)) * w,
                y = h - ((p - min) / (max - min || 1)) * (h - 8) - 4;
            return `${x.toFixed(1)},${y.toFixed(1)}`;
        }).join(" ") + ` ${w},${h} 0,${h}`;
        return `<svg class="ckp-spark" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">
        <polygon points="${areaPts}" fill="color-mix(in srgb, var(--accent-blue) 14%, transparent)"/>
        <polyline points="${points}" fill="none" stroke="var(--accent-blue)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
        <circle cx="${w}" cy="${h - ((pts[pts.length-1] - min) / (max - min || 1)) * (h - 8) - 4}" r="3" fill="var(--accent-blue)"/>
      </svg>`;
    }
    _cockpitDataHealthInner(e) {
        const model = e;
        const entryCount = model.getEntryCount();
        const groups = model.getEntriesByGroup();
        const elems = model.getElementCounts();
        const touched = model.getModulesTouched();
        const split = model.getConfigSplit();
        const maxGroup = Math.max(...groups.map(g => g.sum), 1);
        const groupBars = groups.map(g => `<div class="ckp-dh-group">
          <span class="ckp-dh-gl">${this._esc(g.label)}</span>
          <span class="ckp-dh-gbar"><i style="width:${Math.max(2, g.sum / maxGroup * 100)}%;background:${this._groupColor(g.label)}"></i></span>
          <span class="ckp-dh-gv">${g.sum}</span>
        </div>`).join("");
        const elBars = elems.map(el => {
            const badge = el.key.toUpperCase();
            return `<div class="ckp-elbar" style="--c:${el.color}">
          <span class="ckp-elbar-nm" style="color:${el.color}">${badge}</span>
          <span class="ckp-elbar-v">${el.entries}</span>
        </div>`;
        }).join("");
        return `<div class="ckp-zone-head"><span class="ckp-zone-title">Meta Stats</span></div>
      <div class="ckp-zone-body ckp-dh-body">
        <div class="ckp-dh-top">
          <div class="ckp-dh-left">
            <div class="ckp-dh-hero"><span class="ckp-dh-big">${entryCount}</span><span class="ckp-dh-lbl">Entries</span></div>
            <div class="ckp-dh-groups">${groupBars}</div>
          </div>
          <div class="ckp-dh-donut-wrap">
            <div class="ckp-donut" style="background:conic-gradient(${touched.color} 0 ${touched.pct}%, var(--donut-empty) ${touched.pct}% 100%)">
              <div class="ckp-donut-hole"></div>
              <div class="ckp-donut-txt"><b>${touched.pct}%</b><small>${touched.covered}/${touched.total}</small></div>
            </div>
            <div class="ckp-donut-cap">modules embedded</div>
          </div>
        </div>
        <div class="ckp-el-bars">${elBars}</div>
        <div class="ckp-cfg-bar">
          <span class="ckp-cfg-seg cfg" style="flex:${split.configPct}">CFG ${split.config}</span>
          <span class="ckp-cfg-seg enh" style="flex:${split.enhPct}">ENH ${split.enhancement}</span>
        </div>
        </div>`;
    }
    _groupColor(label) {
        const map = {
            "Core5": "var(--c-grp-core)",
            "Finance": "var(--c-grp-finance)",
            "Logistics": "var(--c-grp-logistics)",
            "Industry": "var(--c-grp-industry)",
            "Cloud": "var(--c-grp-cloud)"
        };
        return map[label] || "var(--c-grp-core)";
    }
    _cockpitAttentionInner(e) {
        const model = e;
        const items = model.getAttentionItems();
        const rows = items.map(it => it.more
          ? `<div class="ckp-att-row ckp-att-more">${this._esc(it.title)}</div>`
          : `<div class="ckp-att-row">
          <div class="ckp-att-info">
            <div class="ckp-att-title">${this._esc(it.title)}</div>
            <div class="ckp-att-desc">${this._esc(it.desc)}</div>
          </div>
          <span class="ckp-att-src" data-source="${this._esc(it.sourceType)}">${this._esc(it.sourceLabel)}</span>
        </div>`).join("");
        return `<div class="ckp-zone-head"><span class="ckp-zone-title">Attention</span></div>
      <div class="ckp-zone-body ckp-att-body">${rows || '<div class="ckp-empty">Nothing needs attention</div>'}</div>`;
    }
    _cockpitModuleMapInner(e) {
        const model = e;
        const rows = [
            { label: "Core5", mods: ["fi", "co", "mm", "pp", "sd"] },
            { label: "Finance", mods: ["fm", "fscm", "gr", "im", "re", "tr", "ps"] },
            { label: "Logistics", mods: ["ewm", "plm", "pm", "qm", "gts", "tm"] },
            { label: "Industry", mods: ["afs", "ret"] },
            { label: "Cloud", mods: ["arb", "ibp", "cx"] }
        ];
        const els = ["os", "md", "td", "bp", "ip", "ra"];
        const elColors = Object.fromEntries(Object.keys(SAPFE_ELEMENT_META).map(k => [k, SAPFE_ELEMENT_META[k].color]));
        const html = rows.map(r => {
            const caps = r.mods.map(mid => {
                const m = model.getModule(mid);
                if (!m) return "";
                const dots = els.map(el => (m.coverage[el] || 0) > 0 ? `<i style="background:${elColors[el]}"></i>` : `<i class="ckp-dot-empty"></i>`).join("");
                return `<div class="ckp-cap${m.entryCount === 0 ? " empty" : ""}" data-module="${mid}" style="--mc:${m.color}" title="${this._escapeAttr(fo(mid))}">
              <div class="ckp-cap-top"><span class="ckp-cap-ab">${m.abbr}</span><span class="ckp-cap-ct">${m.entryCount || "—"}</span></div>
              <div class="ckp-cap-dots">${dots}</div>
            </div>`;
            }).join("");
            return `<div class="ckp-mm-row"><div class="ckp-mm-caps">${caps}</div></div>`;
        }).join("");
        return `<div class="ckp-zone-head"><span class="ckp-zone-title">Module Map</span></div>
      <div class="ckp-zone-body ckp-mm-body">
        <div class="ckp-mm-rows">${html}</div>
      </div>`;
    }
    /* 场景类型图例（Cockpit TagStore 与 Obsidian 知识图谱共用同一份渲染，保证两处完全一致）。
       5 个类型顺序固定：process / create / impact / diagnostic / comparison，首字母大写，
       颜色取自 SCENARIO_TYPE_COLORS（与场景圆点同一套色）。 */
    _scenarioTypeLegend() {
        /* §C90（2026-12-30）图例色不再提前求值成十六进制。
           原写法把 var(--c-scn-*) 在「渲染那一刻」用 getPropertyValue 解成 #rrggbb 写进内联 style，
           之后切主题这条图例不重渲染 → 内联值被永久钉死在当时那个主题上。
           实测后果：素笺下五个圆点仍是深色主题的 #5ba2fa / #fde14e / #fa8839 / #55daaa / #8a5bf6，
           而同一面板正下方场景卡的左竖条走 --c-scn-* 已压暗成 #1a59a6 / #816f11 …，
           同一个 process 语义在同一个面板里出现两种颜色，自相矛盾。
           商务黑下也错，只因读到的值恰好接近正确值，肉眼看不出来。
           改法：把 var(...) 原样写进内联 --c，让变量在真正使用处（.ckp-tag-leg i 的 background:var(--c)）
           再解析，天然跟随主题，无需重渲染。 */
        const types = ["process", "create", "impact", "diagnostic", "comparison"];
        return types.map(t => {
            const v = SCENARIO_TYPE_COLORS[t] || "var(--text-on-accent)";
            const name = t.charAt(0).toUpperCase() + t.slice(1);
            return `<span class="ckp-tag-leg" style="--c:${v}"><i></i>${name}</span>`;
        }).join("");
    }
    /* 场景卡片：Cockpit TagStore 与宽版 Codex（Type/Importance/Complexity…）共用同一套 markup，
       保证两处卡片尺寸、字号、行结构 100% 一致，避免「同一场景两边长度不一」。 */
    _scenarioChip(s, col) {
        const c = col || (SCENARIO_TYPE_COLORS[s.type] || SCENARIO_TYPE_COLORS.process);
        const mods = s.modulesStr || (s.modules || []).join(" · ") || "—";
        return `<div class="ckp-chip" data-tag="${this._esc(s.id)}" style="--tc:${c}">
              <span class="ckp-chip-txt"><b>${this._esc(s.name)}</b><small>${this._esc(mods)}</small></span>
            </div>`;
    }
    _cockpitTagsInner(e) {
        const model = e;
        const tags = model.getTags();
        const legend = this._scenarioTypeLegend();
        const types = ["process", "create", "impact", "diagnostic", "comparison"];
        const groups = types.map(t => {
            const list = tags.filter(s => s.type === t).slice().sort((a, b) => String(a.name || "").localeCompare(String(b.name || "")));
            if (!list.length) return "";
            const col = SCENARIO_TYPE_COLORS[t] || "var(--text-on-accent)";
            const chips = list.map(s => this._scenarioChip(s, col)).join("");
            return `<div class="ckp-tag-grp" style="--tc:${col}"><div class="ckp-tag-chips">${chips}</div></div>`;
        }).join("");
        return `<div class="ckp-zone-head ckp-tags-head">
          <span class="ckp-zone-title">Scenario Tag</span>
          <span class="ckp-tags-legend">${legend}</span>
          <span class="ckp-tags-tools">
            <button id="ckpNewTag" title="New tag">＋</button>
            <button id="ckpAllTags" class="all" title="Scenario Tag">${ICON.graph}</button>
          </span>
        </div>
        <div class="ckp-zone-body ckp-tags-body">
          <div class="ckp-tag-groups">${groups || '<div class="ckp-empty">No tags</div>'}</div>
        </div>`;
    }
    renderAllTags(e, groupBy, filterTag) {
        const model = e,
            allTags = (window.TagStore && TagStore.getTags()) || model.getTags(),
            list = filterTag ? allTags.filter(s => Array.isArray(s.tags) && s.tags.indexOf(filterTag) >= 0) : allTags,
            dim = groupBy || "graph",
            labels = {
                graph: "Graph",
                type: "Type",
                importance: "Importance",
                complexity: "Complexity",
                impactScope: "Impact Scope",
                module: "Module"
            };
        const groups = {};
        for (const s of list) {
            if (dim === "module") {
                for (const m of (s.modules || [])) (groups[m] = groups[m] || []).push(s);
                continue
            }
            const key = s[dim] || "—";
            (groups[key] = groups[key] || []).push(s)
        }
        for (const k in groups) groups[k].sort((a, b) => String(a.name || "").localeCompare(String(b.name || "")));
        const TYPE_ORDER = ["process", "create", "impact", "diagnostic", "comparison"];
        const sortKeys = k => (dim === "type")
            ? k.slice().sort((a, b) => (TYPE_ORDER.indexOf(a) < 0 ? 99 : TYPE_ORDER.indexOf(a)) - (TYPE_ORDER.indexOf(b) < 0 ? 99 : TYPE_ORDER.indexOf(b)))
            : k.slice().sort((a, b) => String(a).localeCompare(String(b)));
        const dims = ["graph", "type", "importance", "complexity", "impactScope", "module"],
            seg = dims.map(d => `<button class="${d === dim ? "active" : ""}" data-grp="${d}">${labels[d] || d}</button>`).join(""),
            body = Object.keys(groups).length ? sortKeys(Object.keys(groups)).map(g => {
                const cards = groups[g].map(s => this._scenarioChip(s)).join("");
                const gh = (dim === "type") ? (g.charAt(0).toUpperCase() + g.slice(1)) : g;
                return `<div class="all-scn-group"><div class="all-scn-group-h">${this._esc(gh)} <span class="all-scn-gcount">${groups[g].length}</span></div><div class="all-scn-grid">${cards}</div></div>`
            }).join("") : `<div class="all-scn-empty">No tags</div>`,
            bodyGraph = this.renderScenarioGraph(list),
            t = document.getElementById("detailPanel");
        if (!t) return;
        const _ctl = window.__SAPFE_CONTROLLER__;
        const backVisible = filterTag ? "visible" : "";
        const bodyFinal = (dim === "graph") ? bodyGraph : body;
        const typeCount = new Set(list.map(s => s.type).filter(Boolean)).size;
        const storeStat = `${list.length} Tags in ${typeCount} Types`;
        t.innerHTML = `
      <div class="panel-header">
        <div class="panel-header-top">
          <button class="back-btn ${backVisible}" id="panelBackBtn" title="${p("back") || "Back"}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>
          </button>
          <div class="panel-title" id="panelTitle">
            <div class="icon" style="color:var(--accent-blue)">${ICON.store}</div>
            <div><h3>${filterTag ? ("#" + this._esc(filterTag)) : "Tag Store"}</h3></div>
          </div>
          <div class="item-card-tags">
            <button class="close-btn" id="panelCloseBtn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18"/><path d="M6 6l12 12"/></svg>
            </button>
          </div>
        </div>
        <div class="panel-subtitle" id="panelSubtitle">${storeStat}</div>
      </div>
      <div class="section-content all-scn" id="sectionContent">
        <div class="all-scn-toolbar">
          ${filterTag ? `<button class="all-scn-clear" data-clear-tag title="Clear filter">✕ #${this._esc(filterTag)}</button>` : ""}
          <span class="all-scn-label">${p("groupBy") || "Group by"}</span>
          <div class="all-scn-seg">${seg}</div>
        </div>
        <div class="all-scn-body">${bodyFinal}</div>
      </div>`;
        // Tag Store 面板固定走 .detail-panel.wide 的 1100px 宽度，与上次打开的场景布局无关；
        // 不清 wide-* 残留会让 Graph 画布在 fit-content 下塌缩（选 Type 却正常，仅 Graph 变小）。
        t.classList.remove("wide-list", "wide-matrix", "wide-hub", "wide-swimlane");
        t.classList.add("wide");
        const s = document.getElementById("sectionTabs");
        s && (s.style.display = "none");
        const l = document.getElementById("mobileSectionTabs");
        l && (l.style.display = "none"), this.showPanel();
        if (dim === "graph") this._bindScenarioGraph(list)
    }
    /* 知识图谱（类 Obsidian）：节点=场景，边=两场景共享「真实存在的 Tag」。
       真实存在 = 该 tag 等于某个场景的 id（指向产品内实际场景）。
       纯被引用、无对应场景实体的 tag（如内嵌数据里的 obyc）不连边。 */
    renderScenarioGraph(list) {
        const ids = new Set(list.map(s => s.id));
        const nodes = list.map(s => ({
            id: s.id, name: s.name, type: s.type || "process",
            tags: Array.isArray(s.tags) ? s.tags : [],
            refCount: (Array.isArray(s.tags) ? s.tags : []).filter(t => ids.has(t)).length
        }));
        const nodeById = {};
        nodes.forEach(n => nodeById[n.id] = n);
        // 边：两节点共享一个「真实存在」的 tag
        const edges = [];
        const edgeSet = new Set();
        for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
                const shared = nodes[i].tags.filter(t => ids.has(t) && nodes[j].tags.indexOf(t) >= 0);
                if (shared.length) {
                    const key = nodes[i].id + "|" + nodes[j].id;
                    if (!edgeSet.has(key)) {
                        edgeSet.add(key);
                        edges.push({ a: nodes[i].id, b: nodes[j].id, via: shared });
                    }
                }
            }
        }
        // footer 复用 Cockpit TagStore 同款图例（_scenarioTypeLegend），保证两处完全一致
        const legend = this._scenarioTypeLegend();
        return `<div class="scn-graph-wrap">
            <div class="scn-graph-canvas-box"><canvas id="scnGraphCanvas" class="scn-graph-canvas"></canvas>
              <div class="scn-graph-tip" id="scnGraphTip" hidden></div>
            </div>
            <div class="scn-graph-legend">${legend}</div>
            <div class="scn-graph-hint">Drag nodes · Scroll to zoom · Click scenarios for details · Edges = shared real tags</div>
          </div>`;
    }
    _bindScenarioGraph(list) {
        const canvas = document.getElementById("scnGraphCanvas");
        if (!canvas) return;
        const ids = new Set(list.map(s => s.id));
        const nodes = list.map(s => ({
            id: s.id, name: s.name, type: s.type || "process",
            tags: Array.isArray(s.tags) ? s.tags : [],
            // refCount：本场景被多少「真实存在」的 tag（其它场景 id）引用，view 层计算。
            refCount: (Array.isArray(s.tags) ? s.tags : []).filter(t => ids.has(t)).length
        }));
        const nodeById = {};
        nodes.forEach(n => nodeById[n.id] = n);
        const rootStyle = getComputedStyle(document.documentElement);
        /* §C96 场景图取色：改为「调用时读 token」，不再在绑定时一次性把 var() 解析成 hex 存表。
           原写法 colorMap 是渲染那一刻的快照，切主题只换 html 的 class，canvas 不会重新取色，
           节点色会停在旧主题（实测：赛博进图再切素笺，蓝节点仍是 #5BA2FA，应 #1A59A6）。
           rootStyle 是 live 的 CSSStyleDeclaration，每次 getPropertyValue 都返回当前主题值，
           与 _bindModuleGraph 的 colorFn 写法保持一致。 */
        const edges = [];
        const edgeSet = new Set();
        for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
                const shared = nodes[i].tags.filter(t => ids.has(t) && nodes[j].tags.indexOf(t) >= 0);
                if (shared.length) {
                    const key = nodes[i].id + "|" + nodes[j].id;
                    if (!edgeSet.has(key)) { edgeSet.add(key); edges.push({ a: nodes[i].id, b: nodes[j].id, via: shared }); }
                }
            }
        }
        this._newGraphEngine({
            canvas, nodes, edges,
            tipId: null,  // 场景图不显示 tooltip：场景名已在节点下、关系在连线上、条数在边徽标，避免重复罗列 tag
            colorFn: n => {
                const v = SCENARIO_TYPE_COLORS[n.type] || SCENARIO_TYPE_COLORS.process;
                return (v && v.startsWith("var(")) ? rootStyle.getPropertyValue(v.slice(4, -1).trim()).trim() : v;
            },
            onNodeClick: n => { const ctl = window.__SAPFE_CONTROLLER__; if (ctl && ctl._openWideCodex) ctl._openWideCodex(n.id); }
        });
        window.__scenarioGraph = { nodes, world2screen: null, pick: null, engine: canvas.__engine };
    }
    /* 模块知识图谱（类 Obsidian）：节点=模块，边=模块间 IP 集成点。
       数据直接来自 model.moduleData + model.simpleIntegration，无需场景 tags。
       389 条模块级数据也可同样喂入——引擎与场景图共用同一套力导向。 */
    _bindModuleGraph(moduleData, simpleIntegration, canvasId = "scnGraphCanvas", tipId = "scnGraphTip") {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;
        const rootStyle = getComputedStyle(document.documentElement);
        const nodes = Object.keys(moduleData).map(id => ({
            id, name: moduleData[id] ? moduleData[id].name : id.toUpperCase(),
            type: "module", color: (moduleData[id] && moduleData[id].color) || "var(--c-lab-tcode)",
            refCount: 0
        }));
        const nodeByIdM = {};
        nodes.forEach(nd => nodeByIdM[nd.id] = nd);
        const edges = [];
        const seen = new Set();
        for (const [key, info] of Object.entries(simpleIntegration || {})) {
            const parts = key.split("-");
            if (parts.length !== 2) continue;
            const [a, b] = parts;
            if (!moduleData[a] || !moduleData[b]) continue;
            const ek = [a, b].sort().join("|");
            if (seen.has(ek)) continue;
            seen.add(ek);
            edges.push({ a, b, count: info ? info.count : 0 });
            // 集成度：每出现一次连接，两端模块的 refCount +1（view 层计算）。
            if (nodeByIdM[a]) nodeByIdM[a].refCount++;
            if (nodeByIdM[b]) nodeByIdM[b].refCount++;
        }
        this._newGraphEngine({
            canvas, nodes, edges, tipId, showEdgeCount: true,
            colorFn: n => {
                const v = n.color;
                return (v && v.startsWith("var(")) ? rootStyle.getPropertyValue(v.slice(4, -1).trim()).trim() : v;
            },
            tipFormatter: n => fo(n.id) || n.name,
            onNodeClick: n => { const ctl = window.__SAPFE_CONTROLLER__; if (ctl && ctl.handleModuleClick) ctl.handleModuleClick(n.id); }
        });
        window.__moduleGraph = { nodes, engine: canvas.__engine };
    }
    /* Atlas 视图内的 Obsidian 模式：显示模块力导向图，隐藏卡片网格。 */
    renderAtlasGraph(model) {
        const view = document.getElementById("atlasView");
        const grid = document.getElementById("cardGridArea");
        const wrap = document.getElementById("atlasGraphWrap");
        const canvas = document.getElementById("atlasGraphCanvas");
        const tip = document.getElementById("atlasGraphTip");
        if (!canvas) return;
        if (grid) grid.style.display = "none";
        if (wrap) wrap.hidden = false;
        if (canvas) canvas.hidden = false;
        if (tip) tip.hidden = true;
        view && view.classList.add("atlas-graph-mode");
        this._bindModuleGraph(model.moduleData, model.simpleIntegration, "atlasGraphCanvas", "atlasGraphTip");
    }
    /* 退出 Atlas Obsidian 模式：停动画、隐藏 canvas、恢复卡片网格。 */
    exitAtlasGraph() {
        const grid = document.getElementById("cardGridArea");
        const wrap = document.getElementById("atlasGraphWrap");
        const canvas = document.getElementById("atlasGraphCanvas");
        const view = document.getElementById("atlasView");
        if (canvas && canvas.__graphRaf) cancelAnimationFrame(canvas.__graphRaf);
        if (canvas) canvas.hidden = true;
        if (wrap) wrap.hidden = true;
        if (grid) grid.style.display = "";
        view && view.classList.remove("atlas-graph-mode");
    }
    /* 通用力导向图引擎：场景图与模块图共用同一套力模拟/绘制/交互。
       输入 { canvas, nodes, edges, colorFn, tipFormatter, onNodeClick }，
       不再关心节点是场景还是模块——边与配色由调用方在外部算好传入。 */
    _newGraphEngine(o) {
        const canvas = o.canvas, nodes = o.nodes, edges = o.edges,
            colorFn = o.colorFn, tipFormatter = o.tipFormatter || (n => n.name),
            onNodeClick = o.onNodeClick || null,
            tipId = o.tipId === null ? null : (o.tipId || "scnGraphTip");
        const nodeById = {};
        nodes.forEach(n => nodeById[n.id] = n);
        const tip = document.getElementById(tipId);
        const rootStyle = getComputedStyle(document.documentElement);
        // showEdgeCount：仅模块图(Atlas)开启——悬停时在相关连线上显示集成点数字；
        // 场景图(Tag Store)的边是「共享真实 tag 数」，数据里几乎恒为 1，显示数字没有区分度，保持关闭。
        const showEdgeCount = !!o.showEdgeCount;
        let _edgeBadgeCount = 0;
        let scale = 1, dragging = null, hovered = null, pointer = { x: 0, y: 0 };
        const dpr = window.devicePixelRatio || 1;
        // 入场生长动画：从首次进入 Graph 起约 760ms，节点由中心散开、连线按序从起点“长”到终点（纯绘制层，不改力导向与交互）。
        // 系统开启“减少动态效果”时直接跳到终态。不使用 setLineDash（虚线已废弃），靠线段长度 growth 表现描出。
        const INTRO_MS = 760;
        const _reduceMotion = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const _introStart = (typeof performance !== "undefined" ? performance.now() : Date.now());
        const _easeOutCubic = t => 1 - Math.pow(1 - t, 3);
        let _introProgress = _reduceMotion ? 1 : 0;
        // 先定义并调用 resize() 拿到画布真实 w/h（兜底 760×460），后续 R/center 全部基于此；
        // 之前硬编码 cx0=400/cy0=300/canvasShort=460 会让宽版 codex（1100+）和 Atlas 全部挤中央。
        function resize() {
            const wrap = canvas.parentElement;
            const w = wrap ? (wrap.clientWidth || 760) : 760, h = Math.max(360, wrap ? (wrap.clientHeight || 460) : 460);
            canvas.style.width = w + "px"; canvas.style.height = h + "px";
            canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
        }
        resize();
        const cw = canvas.width / dpr;
        const ch = canvas.height / dpr;
        const cx0 = cw / 2;
        const cy0 = ch / 2;
        const aspect = cw / ch; // 宽高比（>1 宽版，<1 高版）
        // 自适应初始环形半径：用画布短边的 50%，让初始位置就接近画布边缘，填满 ~100% 起始。
        const n = nodes.length;
        const shortSide = Math.min(cw, ch);
        const R = Math.max(120, Math.min(n * 25, shortSide * 0.50));
        // 椭圆初始位置：宽版（aspect>1）横向放宽，让节点真正用满宽度；高版纵向放宽。
        nodes.forEach((nd, i) => {
            const ang = (i / Math.max(1, n)) * Math.PI * 2;
            nd.x = cx0 + Math.cos(ang) * R * aspect + (Math.random() - 0.5) * 20;
            nd.y = cy0 + Math.sin(ang) * R + (Math.random() - 0.5) * 20;
            nd.vx = 0; nd.vy = 0;
        });
        // 自适应力参数：节点越多，斥力越强/向心力越强（相对）/碰撞间距越大，让大图散开但不溢出画布。
        // center 拆成 X/Y 两个分量（由 step 里的 centerRatio 按 aspect 自适应），
        // 使 graph 成椭圆填满宽版容器（aspect>1）或高版容器（aspect<1）。
        const force = {
            charge: 2400 + n * 80,   // 斥力强度
            linkDist: 60 + n * 1.2,  // 边目标长度
            minGap: 18 + n * 0.6,    // 碰撞最小间距
            center: 0.001 + Math.min(0.004, n * 0.00015), // 向心拉力基础值（X/Y 分量由 step 里的 centerRatio 分配）
            damp: 0.72               // 阻尼
        };
        // 初始自适应缩放：双向 clamp(0.3, 2.5)；椭圆按宽高两方向分别 fit，避免宽版被短边卡死。
        (function fitInitial() {
            const w = canvas.width / dpr, h = canvas.height / dpr;
            const fitX = w / (2 * R * aspect * 1.15);
            const fitY = h / (2 * R * 1.15);
            const fit = Math.min(fitX, fitY);
            scale = Math.max(0.3, Math.min(2.5, fit));
        })();
        // 非均匀缩放：宽版 canvas 用 scaleX/scaleY 分别拉伸 X/Y，让 graph 真正填满整个容器
        // （之前统一 scale 会让圆化后的 graph 在宽版只占中央 ~50% 宽度）。
        let scaleX = scale, scaleY = scale;
        function world2screen(n) {
            const w = canvas.width / dpr, h = canvas.height / dpr;
            return { x: (n.x - cx0) * scaleX + w / 2, y: (n.y - cy0) * scaleY + h / 2 };
        }
        function screen2world(sx, sy) {
            const w = canvas.width / dpr, h = canvas.height / dpr;
            return { x: (sx - w / 2) / scaleX + cx0, y: (sy - h / 2) / scaleY + cy0 };
        }
        // auto-fit：力导向稳定后（约 30 帧），按实际 bbox 重算 scaleX/scaleY，让 spread 填满目标画布比例。
        // 这样无论 canvas 是 1100×600 宽版还是 1400×700 Atlas，graph 都能真正用满整个容器。
        // 目标比例按节点数分级：少节点（5 个左右）撑开反而难看，适当收；多节点（>20）尽可能铺满，
        // 利用边缘空间——解决"内嵌 5 撑太开"与"导入 29 没拉宽"两个体感问题。
        let _afCount = 0;
        let _afStable = false; // 初始自适应完成后停止 autoFit，把缩放权交还用户（wheel/drag）
        const _afStart = (typeof performance !== "undefined" ? performance.now() : Date.now());
        function autoFit() {
            if (_afStable) return; // 稳定后不再对抗用户的 wheel 缩放，避免「缩了又自动扩回」
            // 用时间基准停止（而非帧数）：侧边 panel 内的 canvas 浏览器会节流 rAF 帧率，
            // 纯帧数阈值在 WIDE codex 下要 4s+ 才停，期间 zoom 会被 autoFit 拉回。
            // 启动后 ~1.2s 即停止 autoFit（力导向已充分稳定），之后缩放完全由用户控制。
            if (performance.now() - _afStart > 1200) { _afStable = true; return; }
            if (++_afCount < 30) return; // 等力导向初步稳定
            if (_afCount % 20 !== 0) return; // 每 20 帧检查一次
            let minX=Infinity, maxX=-Infinity, minY=Infinity, maxY=-Infinity;
            nodes.forEach(nd => {
                if (nd.x < minX) minX = nd.x;
                if (nd.x > maxX) maxX = nd.x;
                if (nd.y < minY) minY = nd.y;
                if (nd.y > maxY) maxY = nd.y;
            });
            const w = canvas.width / dpr, h = canvas.height / dpr;
            const spreadX = Math.max(maxX - minX, 1);
            const spreadY = Math.max(maxY - minY, 1);
            // 连续跟随场景数缩放：节点越多目标填占比越高（n=5≈0.66，n=10≈0.72，n=20≈0.82，n≥27≈0.90 封顶）。
            // 这样 5 个不撑太开、29 个自然拉满，真正「跟着场景数的多少而缩放」。
            const targetRatio = Math.min(0.90, 0.60 + n * 0.011);
            const targetSX = w * targetRatio / spreadX;
            const targetSY = h * targetRatio / spreadY;
            // 平滑过渡（避免突变闪烁）；首次直接跳到目标值，后续小幅调整
            const newSX = Math.min(2.5, Math.max(0.2, targetSX));
            const newSY = Math.min(2.5, Math.max(0.2, targetSY));
            if (_afCount === 30) { scaleX = newSX; scaleY = newSY; }
            else { scaleX = scaleX * 0.5 + newSX * 0.5; scaleY = scaleY * 0.5 + newSY * 0.5; }
            scale = Math.min(scaleX, scaleY); // 兼容旧 scale 引用
        }
        function step() {
            const k = 0.02, rep = force.charge, center = force.center;
            for (let i = 0; i < nodes.length; i++) {
                const a = nodes[i];
                for (let j = i + 1; j < nodes.length; j++) {
                    const b = nodes[j];
                    let dx = a.x - b.x, dy = a.y - b.y;
                    let d2 = dx * dx + dy * dy + 0.01;
                    const f = rep / d2, d = Math.sqrt(d2);
                    const fx = (dx / d) * f, fy = (dy / d) * f;
                    a.vx += fx; a.vy += fy; b.vx -= fx; b.vy -= fy;
                }
            }
            edges.forEach(e => {
                const a = nodeById[e.a], b = nodeById[e.b];
                if (!a || !b) return;
                let dx = b.x - a.x, dy = b.y - a.y;
                const d = Math.sqrt(dx * dx + dy * dy) + 0.01, f = (d - force.linkDist) * k;
                const fx = (dx / d) * f, fy = (dy / d) * f;
                a.vx += fx; a.vy += fy; b.vx -= fx; b.vy -= fy;
            });
            // 碰撞分离：任意两节点间距小于 minGap 时互相推开，防止大图重叠成一团。
            for (let i = 0; i < nodes.length; i++) {
                for (let j = i + 1; j < nodes.length; j++) {
                    const a = nodes[i], b = nodes[j];
                    let dx = a.x - b.x, dy = a.y - b.y;
                    let d = Math.sqrt(dx * dx + dy * dy) || 0.01;
                    if (d < force.minGap) {
                        const push = (force.minGap - d) / 2;
                        const ux = dx / d, uy = dy / d;
                        a.vx += ux * push * 0.1; a.vy += uy * push * 0.1;
                        b.vx -= ux * push * 0.1; b.vy -= uy * push * 0.1;
                    }
                }
            }
            // 椭圆向心力：X/Y 根据 aspect 自适应，让 graph 形状匹配 canvas 比例。
            // aspect>1（宽版）：centerRatio<1，X 弱 Y 强，让 X 横向更宽、Y 紧凑填满
            // aspect<1（高版）：反过来
            const centerRatio = aspect > 1 ? 0.7 : (aspect < 0.7 ? 1.3 : 1.0);
            const centerX = force.center * centerRatio;
            const centerY = force.center * (2 - centerRatio);
            nodes.forEach(n => {
                n.vx += (cx0 - n.x) * centerX;
                n.vy += (cy0 - n.y) * centerY;
                n.vx *= force.damp; n.vy *= force.damp;
                if (n !== dragging) { n.x += n.vx; n.y += n.vy; }
            });
            // 微呼吸：布局收敛（_afStable）后注入极弱持续漂移，让图始终「活着」而不僵死。
            // 低频正弦 + 按节点相位错开，幅度 ≈0.03px/帧，肉眼不可察晃动，但 hover/drag/wheel 完全不受影响。
            if (_afStable) {
                const t = (typeof performance !== "undefined" ? performance.now() : Date.now()) * 0.001;
                for (let i = 0; i < nodes.length; i++) {
                    const nd = nodes[i];
                    if (nd === dragging) continue;
                    const ph = i * 1.7;
                    nd.x += Math.sin(t * 0.6 + ph) * 0.03;
                    nd.y += Math.cos(t * 0.5 + ph * 1.3) * 0.03;
                }
            }
        }
        function pick(sx, sy) {
            for (let i = nodes.length - 1; i >= 0; i--) {
                const s = world2screen(nodes[i]);
                if ((sx - s.x) ** 2 + (sy - s.y) ** 2 < 256) return nodes[i];
            }
            return null;
        }
        function draw() {
            const ctx = canvas.getContext("2d");
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            const w = canvas.width / dpr, h = canvas.height / dpr;
            ctx.clearRect(0, 0, w, h);
            const nowMs = (typeof performance !== "undefined" ? performance.now() : Date.now());
            const rawT = _reduceMotion ? 1 : Math.max(0, Math.min(1, (nowMs - _introStart) / INTRO_MS));
            const eT = _easeOutCubic(rawT);
            _introProgress = rawT;
            const introK = 0.55 + 0.45 * eT; // 位置从中心向外散开，终态 1
            const introXY = sp => rawT < 1 ? { x: w / 2 + (sp.x - w / 2) * introK, y: h / 2 + (sp.y - h / 2) * introK } : sp;
            // edge grading（两档，不再用虚线——虚线容易被当成“未实现/占位”）：
            // 全部实线，强弱只靠粗细 + 明暗区分。strong=高关联（共享≥2 tag / 集成点≥3）更粗更亮；
            // weak=低关联（1~2 个集成点）用细而淡的实线退作背景关系。悬停相关线统一高亮加粗。
            const edgeAlpha = 0.2 + 0.8 * eT;
            /* §C90（2026-12-30）连线 / 徽标改走 token，不再硬编码商务黑蓝 rgba(92,151,201,·)。
               原来三档线宽都写同一支商务黑蓝，三主题共用且都不跟随主题：
               素笺下是荧光蓝线贴在米黄纸上，赛博下也偏蓝（青绿体系里该是青绿）。
               新 token --c-graph-edge-hi/mid/low + --c-graph-badge-bg 三主题各给值，
               色相跟主题、明暗关系（强/中/弱）保持不变。fallback 为原商务黑值。 */
            const _eh = rootStyle.getPropertyValue('--c-graph-edge-hi').trim() || "rgba(92,151,201,0.9)";
            const _em = rootStyle.getPropertyValue('--c-graph-edge-mid').trim() || "rgba(92,151,201,0.62)";
            const _el = rootStyle.getPropertyValue('--c-graph-edge-low').trim() || "rgba(92,151,201,0.26)";
            const _bbg = rootStyle.getPropertyValue('--c-graph-badge-bg').trim() || "rgba(18,23,29,0.95)";
            ctx.globalAlpha = edgeAlpha;
            _edgeBadgeCount = 0;
            edges.forEach((e, ei) => {
                const a = nodeById[e.a], b = nodeById[e.b];
                if (!a || !b) return;
                const pa = introXY(world2screen(a)), pb = introXY(world2screen(b));
                // 入场生长：边按序号错开起步（前 35% 时间内分批），再从 a 端向 b 端描出
                const delay = edges.length ? (ei / edges.length) * 0.35 : 0;
                const grow = _easeOutCubic(Math.max(0, Math.min(1, (rawT - delay) / 0.65)));
                if (grow <= 0) return;
                const hi = hovered && (hovered.id === e.a || hovered.id === e.b);
                const strong = (e.via && e.via.length >= 2) || (typeof e.count === "number" && e.count >= 3);
                ctx.strokeStyle = hi ? _eh : (strong ? _em : _el);
                ctx.lineWidth = hi ? 2.2 : (strong ? 1.8 : 1);
                ctx.beginPath(); ctx.moveTo(pa.x, pa.y); ctx.lineTo(pa.x + (pb.x - pa.x) * grow, pa.y + (pb.y - pa.y) * grow); ctx.stroke();
                // 悬停时给相关连线显示集成点数字（与 Grid 卡片模式一致）；仅模块图开启，场景图关闭。
                if (showEdgeCount && hi && grow >= 1 && typeof e.count === "number" && e.count > 0) {
                    const mx = (pa.x + pb.x) / 2, my = (pa.y + pb.y) / 2;
                    ctx.save();
                    ctx.globalAlpha = 1;
                    ctx.beginPath(); ctx.arc(mx, my, 9, 0, Math.PI * 2);
                    ctx.fillStyle = _bbg; ctx.fill();
                    ctx.strokeStyle = _eh; ctx.lineWidth = 1; ctx.stroke();
                    // 徽标底由 §C90 的 --c-graph-badge-bg 提供（黑＝原深蓝黑，素笺＝朱砂，赛博＝深墨绿），
                    // 数字走专用 token --c-graph-badge-fg；不直接取 --text-on-accent
                    // （赛博该值为深墨绿，深字压深底看不见）。
                    ctx.fillStyle = rootStyle.getPropertyValue('--c-graph-badge-fg').trim(); ctx.font = rootStyle.getPropertyValue('--fw-normal').trim() + " 10px " + rootStyle.getPropertyValue('--font-sans').trim();
                    ctx.textAlign = "center"; ctx.textBaseline = "middle";
                    ctx.fillText(String(e.count), mx, my + 0.5);
                    ctx.restore();
                    _edgeBadgeCount++;
                }
            });
            ctx.globalAlpha = 1;
            const labelStroke = rootStyle.getPropertyValue('--c-graph-label-stroke').trim();
            /* §C90（2026-12-30）浅色纸面不套「玻璃珠」材质。
               深底上「圆心提亮 55% + 边缘压暗 18% + 白 18% 高光」读作玻璃球；
               同样一套放到米黄纸面上，提亮会把已经压暗过的正色（--color-co #1a59a6、
               --color-mm #816f11 …）重新拉回亮蓝 / 亮黄，整颗球变成糖球，是素笺里最刺眼的一处。
               纸面改「墨点」质感：圆心基本就是正色（+4%），边缘压暗 38% 形成墨晕，白色高光几乎收掉。
               正色本身没错（colorFn 每帧读 token，已跟随主题），错的只是材质。 */
            const _paper = document.documentElement.classList.contains("light");
            const nodeAlpha = 0.15 + 0.85 * eT;
            ctx.globalAlpha = nodeAlpha;
            nodes.forEach(n => {
                const s = introXY(world2screen(n));
                const col = colorFn(n);
                const isHover = hovered && hovered.id === n.id;
                // 半径随引用数 refCount 增大（场景被多少真实 tag 引用 / 模块集成度），让高频节点更醒目。
                // 入场时从 55% 大小弹到 100%，配合位置散开。
                const r = (6 + Math.sqrt(n.refCount || 0) * 2.5) * (0.55 + 0.45 * eT);
                ctx.save();
                if (isHover) { ctx.shadowColor = col; ctx.shadowBlur = 16; }   // 仅 hover 发光（常态零发光）
                // ① 径向渐变：深色主题＝玻璃珠（圆心提亮 55%）；浅色纸面＝墨点（圆心正色，边缘压暗 38%）
                const grad = ctx.createRadialGradient(s.x - r * 0.32, s.y - r * 0.32, r * 0.1, s.x, s.y, r);
                grad.addColorStop(0, shadeColor(col, _paper ? 0.04 : 0.55));
                grad.addColorStop(0.65, col);
                grad.addColorStop(1, shadeColor(col, _paper ? -0.38 : -0.18));
                ctx.beginPath(); ctx.arc(s.x, s.y, isHover ? r + 3 : r, 0, Math.PI * 2);
                ctx.fillStyle = grad; ctx.fill();
                // ② 同色系满实细环（正色向黑混 25%，取代半透明白边），常态 1.5px / hover 2.5px
                ctx.lineWidth = isHover ? 2.5 : 1.5;
                ctx.strokeStyle = shadeColor(col, -0.25);
                ctx.stroke();
                // ④ 悬停柔光环：同色环，半径 +5px，0.35 alpha，2px
                if (isHover) {
                    ctx.beginPath(); ctx.arc(s.x, s.y, r + 5, 0, Math.PI * 2);
                    ctx.strokeStyle = col; ctx.globalAlpha = 0.35 * nodeAlpha; ctx.lineWidth = 2; ctx.stroke();
                    ctx.globalAlpha = nodeAlpha;
                }
                // ③ 顶部微高光：深色主题白 18%（玻璃反光）；纸面收到 10%，只留一点结构，不显塑料
                ctx.beginPath();
                ctx.ellipse(s.x - r * 0.28, s.y - r * 0.34, r * 0.42, r * 0.26, -0.5, 0, Math.PI * 2);
                ctx.fillStyle = _paper ? 'rgba(255,255,255,0.10)' : 'rgba(255,255,255,0.18)';
                ctx.fill();
                ctx.restore();
                const textPrimary = rootStyle.getPropertyValue('--text-primary').trim();
                // label 字体跟随 root UI token：此前硬编码 "11px sans-serif"（weight 400），
                // 与全产品「Barlow + 字重 token」不一致（Atlas 卡片标签规格为 11px/500/Barlow）。
                // canvas 不能继承 CSS 变量，故运行时读取 --fw-bold(500) + --font-sans(Barlow) 合成。
                const labelFont = rootStyle.getPropertyValue('--fw-bold').trim() + " 11px " + rootStyle.getPropertyValue('--font-sans').trim();
                ctx.font = labelFont; ctx.textAlign = "center";
                // label 描边：保证任何主题/底色下文字可读（深色底描暗边，浅色底描白边）。
                ctx.lineWidth = 4; ctx.strokeStyle = labelStroke; ctx.lineJoin = "round";
                ctx.strokeText(n.name, s.x, s.y + r + 14);
                ctx.fillStyle = textPrimary;
                ctx.fillText(n.name, s.x, s.y + r + 14);
            });
            ctx.globalAlpha = 1;
            ctx.fillStyle = "rgba(92,151,201,0.18)";
        }
        let raf;
        function loop() { step(); draw(); autoFit(); raf = requestAnimationFrame(loop); }
        loop();
        // rAF 重测：容器首次布局时常 clientWidth=0（如 Atlas graph wrap 初始 hidden），
        // resize() 兜底 760 致 fitInitial 算错 scale。下一帧布局完成后再 resize+fit 一次，
        // 且用真实画布尺寸重算 R/aspect/cx/cy，保证大图正确自适应。
        requestAnimationFrame(() => {
            resize();
            const w = canvas.width / dpr, h = canvas.height / dpr;
            if (Math.abs(w - cw) < 1 && Math.abs(h - ch) < 1) return; // 尺寸未变，无需重算
            const newCw = w, newCh = h;
            const newCx = newCw / 2, newCy = newCh / 2;
            const newAspect = newCw / newCh;
            const newShortSide = Math.min(newCw, newCh);
            const newR = Math.max(120, Math.min(n * 22, newShortSide * 0.45));
            // 节点按新旧比例重新映射到新中心/新椭圆
            nodes.forEach(nd => {
                nd.x = newCx + (nd.x - cx0) * (newAspect / aspect);
                nd.y = newCy + (nd.y - cy0);
            });
            const fitX = newCw / (2 * newR * newAspect * 1.15);
            const fitY = newCh / (2 * newR * 1.15);
            scale = Math.max(0.3, Math.min(2.5, Math.min(fitX, fitY)));
        });
        // 暴露引擎状态：scale 用 getter 保证 rAF 重测后取到最新值；供测试/调试用。
        canvas.__engine = {
            get scale() { return Math.min(scaleX, scaleY); },
            get scaleX() { return scaleX; },
            get scaleY() { return scaleY; },
            cx0, cy0, R, aspect, n,
            get cw() { return canvas.width / dpr; },
            get ch() { return canvas.height / dpr; },
            world2screen, pick, nodes, edges,
            get intro() { return _introProgress; },
            get showEdgeCount() { return showEdgeCount; },
            get edgeBadges() { return _edgeBadgeCount; }
        };
        function getXY(ev) {
            const r = canvas.getBoundingClientRect();
            const cx = (ev.touches ? ev.touches[0].clientX : ev.clientX) - r.left;
            const cy = (ev.touches ? ev.touches[0].clientY : ev.clientY) - r.top;
            return { x: cx, y: cy };
        }
        canvas.addEventListener("mousedown", ev => { const p = getXY(ev), n = pick(p.x, p.y); if (n) dragging = n; });
        window.addEventListener("mousemove", ev => {
            const p = getXY(ev); pointer = p; const n = pick(p.x, p.y); hovered = n;
            canvas.style.cursor = n ? "pointer" : "default";
            if (dragging) { const wp = screen2world(p.x, p.y); dragging.x = wp.x; dragging.y = wp.y; dragging.vx = dragging.vy = 0; }
            if (n && tip) { tip.hidden = false; tip.textContent = tipFormatter(n); tip.style.left = p.x + "px"; tip.style.top = (p.y + 16) + "px"; }
            else if (tip) tip.hidden = true;
        });
        window.addEventListener("mouseup", () => dragging = null);
        canvas.addEventListener("click", ev => {
            const p = getXY(ev), n = pick(p.x, p.y);
            if (n && onNodeClick) { onNodeClick(n); return; }
            // 点空白（未命中节点）：Atlas 视图下 codex 为并排浮层、无全屏 overlay，
            // 需在此主动关闭已打开的面板（等价于 Cockpit 下点 overlay 关闭）；其他视图不拦截。
            // 用 .open class 判断面板是否打开（Atlas 下靠 class 控制显隐，hidden 属性不参与）。
            const ctl = window.__SAPFE_CONTROLLER__;
            const dp = document.getElementById("detailPanel");
            if (ctl && ctl.currentView === "atlas" && dp && dp.classList.contains("open") && ctl.closePanel) ctl.closePanel();
        });
        canvas.addEventListener("touchstart", ev => { ev.preventDefault(); const p = getXY(ev), n = pick(p.x, p.y); if (n) dragging = n; }, { passive: false });
        canvas.addEventListener("touchmove", ev => {
            ev.preventDefault(); const p = getXY(ev); pointer = p; hovered = pick(p.x, p.y);
            if (dragging) { const wp = screen2world(p.x, p.y); dragging.x = wp.x; dragging.y = wp.y; dragging.vx = dragging.vy = 0; }
        }, { passive: false });
        canvas.addEventListener("touchend", ev => {
            if (dragging && hovered && hovered.id === dragging.id && onNodeClick) onNodeClick(dragging);
            dragging = null;
        });
        canvas.addEventListener("wheel", ev => {
            ev.preventDefault();
            // 缩放同时作用于 X/Y，保持比例
            const factor = ev.deltaY < 0 ? 1.1 : 0.9;
            scaleX = Math.max(0.3, Math.min(3, scaleX * factor));
            scaleY = Math.max(0.3, Math.min(3, scaleY * factor));
            scale = Math.min(scaleX, scaleY);
        }, { passive: false });
        window.addEventListener("resize", () => resize());
        const panel = document.getElementById("detailPanel");
        // 仅当 canvas 初始即在 detailPanel 内（如 Cockpit 宽版 codex 路径），切走时才停 raf。
        // Atlas Obsidian 的 canvas 初始在 atlas-graph-wrap、从不属于 panel，observer 永不触发取消，
        // 否则任何往 detailPanel 写内容（点节点开 codex）都会误停 Atlas 的力导向动画（小球不动）。
        const wasInPanel = !!(panel && panel.contains(canvas));
        if (panel && wasInPanel) { const mo = new MutationObserver(() => { if (!panel.contains(canvas)) { cancelAnimationFrame(raf); mo.disconnect(); } }); mo.observe(panel, { childList: true, subtree: true }); }
        // 暴露 raf，便于外部在隐藏/切换视图时停止动画（如 Atlas Obsidian 模式切回卡片）
        canvas.__graphRaf = raf;
    }
    _esc(e) {
        return String(e == null ? "" : e).replace(/[&<>"]/g, x => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[x]));
    }
    renderDrillDown(e, o, t) {
        const n = document.getElementById("sectionTabs"),
            i = document.getElementById("sectionContent"),
            a = document.getElementById("panelBackBtn");
        n && (n.style.display = "none"), a && a.classList.add("visible");
        const r = e ? this._parseCfgEnh(e) : [],
            s = o ? this._parseCfgEnh(o) : [];
        let l = '<div class="config-enh-container animate-in">';
        if (r.length > 0) {
            l += `<div class="config-enh-section"><div class="config-enh-label"><span class="gear">${ICON.gear}</span> CFG</div>`;
            for (const c of r) l += `<div class="config-enh-item">
          <div class="config-enh-item-title">${c.tcode?'<span class="tag-tcode">'+c.tcode+"</span> ":""}${c.title}</div>
          ${c.path?'<div class="spro-path">'+c.path+"</div>":""}
        </div>`;
            l += "</div>"
        }
        if (s.length > 0) {
            l += `<div class="config-enh-section"><div class="config-enh-label"><span class="gear">${ICON.enh}</span> ENH</div>`;
            for (const c of s) l += `<div class="config-enh-item">
          <div class="config-enh-item-title">${c.type?'<span class="tag-tcode">'+c.type+"</span> ":""}${c.name||c.tcode||""}</div>
          ${c.title?'<div class="enh-desc">'+c.title+"</div>":""}
          ${c.path?'<div class="spro-path">'+c.path+"</div>":""}
        </div>`;
            l += "</div>"
        }
        r.length === 0 && s.length === 0 && (l += `<div class="empty-state"><p>${p("noCfgEnh")}</p></div>`), l += "</div>", i && (i.innerHTML = l)
    }
    hideLoading() {
        const e = document.getElementById("loadingOverlay");
        e && (e.style.display = "none")
    }
    showError(e) {
        const o = document.getElementById("loadingOverlay");
        o && (o.innerHTML = `<div style="color:var(--color-red);text-align:center;padding:var(--sp-6);"><h2>⚠️ ${p("error")}</h2><p>${e}</p></div>`)
    }
    showToast(e) {
        const o = document.getElementById("toastContainer");
        if (!o) return;
        const t = document.createElement("div");
        t.className = "toast", t.textContent = e, o.appendChild(t), setTimeout(() => t.classList.add("show"), 10), setTimeout(() => {
            t.classList.remove("show"), setTimeout(() => t.remove(), 300)
        }, 2200)
    }
    /* 产品内确认弹窗（替代浏览器原生 confirm，保持同一套 overlay/token 视觉） */
    confirmDialog(message) {
        return new Promise(resolve => {
            const ov = document.getElementById("confirmOverlay");
            if (!ov) { resolve(true); return; }
            const done = v => { ov.classList.remove("active"); ov.innerHTML = ""; ov.onclick = null; resolve(v); };
            ov.innerHTML = `<div class="loader-modal confirm-modal" role="dialog" aria-modal="true">
        <div class="confirm-msg">${this._esc(String(message || ""))}</div>
        <div class="confirm-actions">
          <button type="button" class="confirm-btn" id="confirmCancel">Cancel</button>
          <button type="button" class="confirm-btn confirm-primary" id="confirmOk">Confirm</button>
        </div>
      </div>`;
            ov.classList.add("active");
            ov.querySelector("#confirmCancel").addEventListener("click", () => done(false));
            ov.querySelector("#confirmOk").addEventListener("click", () => done(true));
            ov.onclick = e => { if (e.target === ov) done(false); };
        })
    }
    showLoader(mode) {
        const e = document.getElementById("loaderOverlay"),
            o = e == null ? void 0 : e.querySelector(".loader-modal");
        if (!e || !o) return;
        const m = mode === "tag" ? "tag" : "data";
        o.innerHTML = `
      <div class="ld" data-action="import">
        <div class="ld-head">
          <div class="ld-titles">
            <h3 class="ld-title" id="ldTitle">Import</h3>
            <div class="ld-hstat" id="ldHstat"></div>
          </div>
          <button class="ld-x" id="loaderCloseBtn" title="Close">×</button>
        </div>
        <div class="ld-radios">
          <div class="ld-rg">
            <span class="ld-rl">Action</span>
            <div class="ld-ro">
              <button class="ld-opt active" data-act="import">Import</button>
              <button class="ld-opt" data-act="export">Export</button>
            </div>
          </div>
          <div class="ld-rg">
            <span class="ld-rl">Type</span>
            <div class="ld-ro">
              <button class="ld-opt${m === "data" ? " active" : ""}" data-type="data">Meta</button>
              <button class="ld-opt${m === "tag" ? " active" : ""}" data-type="tag">Tag</button>
            </div>
          </div>
          <div class="ld-rg ld-import-only" id="ldSrcGroup">
            <span class="ld-rl">Source</span>
            <div class="ld-ro">
              <button class="ld-opt active" data-src="file">File</button>
              <button class="ld-opt" data-src="paste">Paste</button>
            </div>
          </div>
          <div class="ld-rg ld-import-only" id="ldStratGroup">
            <span class="ld-rl">On import</span>
            <div class="ld-ro">
              <button class="ld-opt active" data-strat="replace">Replace</button>
              <button class="ld-opt" data-strat="merge">Merge</button>
            </div>
          </div>
        </div>
        <div class="ld-body">
          <div class="ld-import" id="ldImport">
            <div class="ld-drop" id="loaderFileArea">
              <div class="ld-drop-empty" id="ldDropEmpty">
                <div class="ld-drop-icon">${ICON.file}</div>
                <div class="ld-drop-text">Drop a .json file here, or click to browse</div>
              </div>
              <div class="ld-drop-file" id="ldDropFile" hidden>
                <div class="ld-drop-check">✓</div>
                <div class="ld-drop-meta">
                  <div class="ld-drop-name" id="ldDropName"></div>
                  <div class="ld-drop-sub" id="ldDropSub"></div>
                </div>
                <button class="ld-drop-x" id="ldDropClear" title="Remove file">×</button>
              </div>
              <input type="file" class="ld-file" id="loaderFileInput" accept=".json" />
            </div>
            <textarea class="ld-paste" id="loaderPasteArea" placeholder="Paste JSON here…" hidden></textarea>
          </div>
          <div class="ld-export" id="ldExport" hidden>
            <div class="ld-dest">
              <div class="ld-dest-icon">${ICON.file}</div>
              <div class="ld-dest-meta">
                <div class="ld-dest-name" id="ldDestName"></div>
                <div class="ld-dest-sub" id="ldDestSub"></div>
              </div>
            </div>
          </div>
        </div>
        <div class="ld-foot">
          <div class="ld-foot-left">
            <button class="ld-icon-btn ld-reset" id="loaderResetBtn" title="Discard imported data and restore the built-in baseline" aria-label="Reset">${ICON.reset}</button>
          </div>
          <div class="ld-foot-right">
            <button class="ld-icon-btn ld-primary" id="loaderImportBtn" title="Import">${ICON.import}</button>
            <button class="ld-icon-btn ld-primary" id="loaderExportBtn" title="Export" hidden>${ICON.export}</button>
          </div>
        </div>
      </div>
    `, e.classList.add("active")
    }
    hideLoader() {
        const e = document.getElementById("loaderOverlay");
        e && e.classList.remove("active")
    }
    _getModuleSubtitle(e) {
        return z(e)
    }
}
async function Me(F, e) {
    let o;
    try {
        o = await fetch(F, {
            credentials: "same-origin"
        })
    } catch (a) {
        throw new Error("Network error: " + (a && a.message || a))
    }
    if (!o.ok) throw new Error("Server returned " + o.status + " " + (o.statusText || ""));
    const t = await o.blob(),
        n = URL.createObjectURL(t),
        i = document.createElement("a");
    i.href = n, i.download = e || "download", i.style.display = "none", document.body.appendChild(i), i.click(), setTimeout(() => {
        try {
            document.body.removeChild(i)
        } catch {}
        URL.revokeObjectURL(n)
    }, 1e3)
}


