/* ===== controller/app-controller.js ===== */
/**
 * SAPfe Controller Layer (AppController).
 *
 * Wires Model ↔ View and routes user actions. Owns UI session state:
 * currentView (atlas/cockpit/radar/search), currentModule, currentSection,
 * activeCategories, panelStack, hoveredModule. Delegates all data reads to
 * Model and all DOM writes to View.
 *
 * Public event handlers (called from main.js / DOM bindings):
 *   - init()                       — bootstrap, bind all events, restore theme
 *   - switchView(e)                — atlas | cockpit | radar
 *   - toggleCategory(e)            — atlas module-group toggle ("all"/core5/...)
 *   - toggleAtlasExpand()          — collapse/expand atlas subnav
 *   - handleModuleClick(e)         — open module detail panel
 *   - switchSection(e)             — switch tab inside module panel (os/md/.../ip)
 *   - closePanel()                 — close detail panel
 *   - handleSearch(e)              — global search input
 *   - selectSearchResult / openScene / openConfigPopup / etc.
 *
 * Private helpers (`_bind*Events`, `_render*`, `_get*`) are wired once in init().
 */
class AppController {
    constructor(e, o) {
        this.model = e, this.view = o, this.currentView = "atlas", this.currentModule = null, this.currentSection = "ip", this.activeCategories = new Set(k), this.isSearchActive = !1, this.previousView = "cockpit", this.hoveredModule = null, this.lastHover = null, this.panelStack = [], this.atlasViewMode = "cards"
    }
    /* Radar 视图判定的唯一边界：与既有 `this.currentView === "radar"` 严格等价。
       注意：#radarView 的 active class 可能与 currentView 漂移（例如 _performSearch
       只调 showView("search") 而不改 currentView），故此处绝不能读 DOM class，
       否则会改变下面各调用点的行为。 */
    _radarActive() {
        return this.currentView === "radar";
    }
    /* Capturing-phase guard 的交互元素白名单：集合与顺序逐一对应原先内联的
       closest(...) 列表，供 guard 遍历。仅做提取，不增删任何选择器。 */
    _radarInteractiveSelectors() {
        return [
            "#rdrScan", "#scannerOverlay",
            ".rdr-schip", ".rdr-echip",
            ".rdr-expand-btn", ".rdr-grp",
            ".rdr-dtab", ".rdr-selrow",
            ".rdr-fdec", "[data-clear]",
            ".rdr-dec", ".rdr-sortable",
            ".rdr-tbtn", ".rdr-chip",
            ".rdr-sel", "#rdrSelAll"
        ];
    }
    init() {
        const e = this.model.getAllModules().length;
        this.view.renderHeader(e), this._bindHeaderEvents(), this._bindAtlasEvents(), this._bindPanelEvents(), this._bindThemeEvents(), this._bindCockpitEvents(), this._bindLayoutEvents(), this._restoreCockpitLayout(), this._bindResizeEvents();
        // Capturing-phase guard: block clicks from radarView from reaching Atlas/Cockpit handlers
        // But allow interactive radar elements (chips, cards, toggles, etc.) to work normally
        const radarInteractive = this._radarInteractiveSelectors();
        document.addEventListener("click", function(ev) {
            const rdr = document.getElementById("radarView");
            if (!rdr || !rdr.classList.contains("active") || !rdr.contains(ev.target)) return;
            // Allow interactive radar elements to receive their own click events
            // 遍历白名单数组：同序、同短路语义，等价于原 16 段 closest(...) 的 || 链
            if (radarInteractive.some(sel => ev.target.closest(sel))) return;
            // Dismiss buttons (last-scan notice + storage warning) rely on their own
            // click handler, but this capturing guard would swallow that target-phase
            // handler via stopPropagation. Handle them here (capture) and stop bubbling.
            if (ev.target.closest("[data-dismiss-lastscan]")) { if (window.RadarPanel) RadarPanel._dismissScanNotice(); ev.stopPropagation(); return; }
            if (ev.target.closest("[data-dismiss-storage]")) { if (window.RadarPanel) { RadarPanel.state._storageWarnDismissed = true; RadarPanel.render(RadarPanel._root || document.getElementById("radarView")); } ev.stopPropagation(); return; }
            ev.stopPropagation();
        }, true);
        /* 默认进入赛博主页：首次加载 DOM 无 class，直接以 cyber 初始化；
           三态循环（商务黑→素笺→赛博）与 _readTheme 均不变，会话内切换照常。 */
        this._applyTheme("cyber");
        this._bindSearchHotkey();
    }
    /* 快捷键（文档级只绑一次；_reRenderCurrent 会重建 header，不能绑在按钮上）：
       - Alt+S 聚焦搜索框（⌘/Ctrl + K 保留作备用）；Esc 退出搜索并还原视图
       - Alt+A 进入 Atlas / 折叠（同 #atlasLabel 点击）
       - Alt+R 进 Scanner 并打开扫描对话框（同主页 Scan Now）
       - Alt+C 回主页（同 #logoIcon 点击：关详情面板 + 切回 cockpit）
       - Alt+T 主题三态循环（同 #themeToggle 点击）
       - Alt+L 打开 Loader（导入/载入弹窗）
       字母用 ev.code 物理键位，避开 macOS Option 会改 ev.key 的问题；AltGr 带 ctrlKey 不命中。 */
    _bindSearchHotkey() {
        if (document.__sapfeSearchHotkeyBound) return;
        document.__sapfeSearchHotkeyBound = !0;
        document.addEventListener("keydown", (ev) => {
            if ((ev.metaKey || ev.ctrlKey) && (ev.key === "k" || ev.key === "K")) {
                const inp = document.getElementById("globalSearchInput");
                if (!inp) return;
                ev.preventDefault();
                inp.focus();
                inp.select();
                return;
            }
            if (ev.altKey && !ev.ctrlKey && !ev.metaKey && !ev.shiftKey && !ev.repeat && !ev.isComposing) {
                const code = ev.code || "";
                if (code === "KeyS") {
                    const inp = document.getElementById("globalSearchInput");
                    if (!inp) return;
                    ev.preventDefault();
                    inp.focus();
                    inp.select();
                    return;
                }
                if (code === "KeyA") {
                    ev.preventDefault();
                    const lbl = document.getElementById("atlasLabel");
                    if (lbl) lbl.click();
                    return;
                }
                if (code === "KeyR") {
                    /* 2026-12-30 用户改：Alt+R 不再只是「跳到雷达区」，改成与主页 Scan Now 同一个动作 ——
                       进 Scanner 并直接把扫描对话框打开（要回看上次结果自己退出去就行）。 */
                    ev.preventDefault();
                    try { if (window.RadarPanel && window.RadarPanel.state) window.RadarPanel.state.scanOpen = true } catch (_e) {}
                    this.switchView("radar");
                    try { if (window.RadarPanel && window.RadarPanel.showScanner) window.RadarPanel.showScanner() } catch (_e) {}
                    return;
                }
                if (code === "KeyC") {
                    ev.preventDefault();
                    this.closePanel();
                    this.switchView("cockpit");
                    return;
                }
                if (code === "KeyT") {
                    ev.preventDefault();
                    const btn = document.getElementById("themeToggle");
                    if (btn) btn.click();
                    return;
                }
                if (code === "KeyL") {
                    ev.preventDefault();
                    const ov = document.getElementById("loaderOverlay");
                    if (ov && !ov.classList.contains("active")) this.showLoader();
                    return;
                }
            }
            if (ev.key === "Escape") {
                const inp = document.getElementById("globalSearchInput");
                if (inp && document.activeElement === inp) {
                    const hadValue = !!inp.value;
                    inp.blur();
                    if (hadValue) this.clearSearch();
                    return;
                }
                // ESC 按「关闭箭头」语义关当前最上层浮层：Loader / Scanner 模态优先于详情面板。
                // 统一走各自关闭按钮的正常路径，保证状态清理与点击 × 完全一致。
                const loader = document.getElementById("loaderOverlay");
                if (loader && loader.classList.contains("active")) {
                    const x = loader.querySelector("#loaderCloseBtn");
                    if (x) { ev.preventDefault(); x.click(); return; }
                }
                const scanner = document.getElementById("scannerOverlay");
                if (scanner && scanner.classList.contains("active")) {
                    const x = document.getElementById("rdrScanClose");
                    if (x) { ev.preventDefault(); x.click(); return; }
                }
                const detail = document.getElementById("detailPanel");
                if (detail && detail.classList.contains("open")) {
                    ev.preventDefault();
                    this.closePanel();
                    return;
                }
            }
            if (ev.key === "F3") {
                // F3 = #panelBackBtn：有下钻栈回退一层，栈空则等同关闭详情面板（高优先级）。
                // 无任何面板 / 弹窗打开且不在主页时，等同 #logoIcon 点击回主页；弹窗打开时不跳视图。
                const detail = document.getElementById("detailPanel");
                const back = document.getElementById("panelBackBtn");
                if (detail && detail.classList.contains("open")) {
                    ev.preventDefault();
                    if (back) this.panelStack.length ? this._restorePreviousPanel() : this.closePanel();
                    return;
                }
                const loader = document.getElementById("loaderOverlay");
                const scanner = document.getElementById("scannerOverlay");
                const overlayOpen = (loader && loader.classList.contains("active")) ||
                    (scanner && scanner.classList.contains("active"));
                if (overlayOpen) {
                    ev.preventDefault();
                    return;
                }
                if (this.currentView !== "cockpit") {
                    ev.preventDefault();
                    this.closePanel();
                    this.switchView("cockpit");
                }
            }
        });
    }
    switchView(e) {
        // 离开 Atlas 时退出 Obsidian 图模式，避免从其它视图返回时残留 graph
        if (e !== "atlas" && this.atlasViewMode === "graph") {
            this.view.exitAtlasGraph();
            this.atlasViewMode = "cards";
            this._syncAtlasSwitch()
        }
        this.currentView = e, this.view.showView(e), e === "atlas" ? this._renderAtlas() : e === "radar" ? (this.currentModule = null, this.view.hidePanel(), this._renderRadar()) : e === "cockpit" && this._renderCockpit(), this._updateHeaderIndicator()
    }
    _updateHeaderIndicator() {
        const map = {
            cockpit: "titleCockpit",
            radar: "titleRadar",
            codex: "titleCodex",
            atlas: "categoryGroup"
        };
        for (const v in map) {
            const el = document.getElementById(map[v]);
            el && el.classList.toggle("active", v === this.currentView)
        }
        // 旧 #atlasLabel.active 样式已弃用，确保不残留
        const oldAtlasLabel = document.getElementById("atlasLabel");
        oldAtlasLabel && oldAtlasLabel.classList.remove("active");
    }
    _reRenderCurrent() {
        this.view.renderHeader(this.model.getAllModules().length), this._bindHeaderEvents(), this.currentView === "cockpit" ? this._renderCockpit() : this.currentView === "atlas" ? this._renderAtlas() : this._radarActive() && this._renderRadar(), this.currentModule && !this._radarActive() && (this.view.renderModulePanel(this.currentModule, this.model.moduleData, this.currentSection), this.view.renderSectionContent(this.currentModule, this.currentSection, this.model.moduleData, this.model))
    }
    _renderCockpit() {
        this.view.renderCockpit(this.model)
    }
    _renderAtlas() {
        this._applyAtlasFit();
        // Obsidian 图模式下不重渲染卡片，改为重绑模块力导向图
        if (this.atlasViewMode === "graph") {
            this.view.renderAtlasGraph(this.model);
            return
        }
        const e = this._getVisibleModules();
        this.view.renderAtlasCards(this.model.moduleData), this.view.applyAtlasFilter(e), this.view.updateCategoryUI(this.activeCategories), this._clearHover(), this.view.clearConnections()
    }
    _toggleAtlasGraph(t) {
        // t: 来自 Atlas 视图内切换条的 data-mode（"cards" | "obsidian"）。不传则取反。
        if (this.currentView !== "atlas") {
            // 从其它视图进入：先展开并切到 Atlas
            const eg = document.getElementById("categoryGroup");
            eg && (eg.classList.remove("atlas-collapsed"), eg.classList.add("atlas-expanded"), this.activeCategories = new Set(k));
            this.switchView("atlas")
        }
        // data-mode("obsidian") 映射为内部状态("graph")，二者命名不同但语义一致
        const target = t === "obsidian" ? "graph" : "cards";
        this.atlasViewMode = target;
        this._syncAtlasSwitch();
        this.atlasViewMode === "graph" ? this.view.renderAtlasGraph(this.model) : (this.view.exitAtlasGraph(), this._renderAtlas())
    }
    _syncAtlasSwitch() {
        document.querySelectorAll("#atlasViewSwitch .avs-btn").forEach(b => {
            b.classList.toggle("active", b.dataset.mode === (this.atlasViewMode === "graph" ? "obsidian" : "cards"))
        })
        const sw = document.getElementById("atlasViewSwitch");
        if (sw) sw.classList.toggle("right", this.atlasViewMode === "graph") // iOS 分段滑块位置（obsidian=右）
    }
    _getVisibleModules() {
        var e;
        const o = new Set;
        for (const t of this.activeCategories)(((e = G[t]) == null ? void 0 : e.modules) || []).forEach(n => o.add(n));
        return [...o]
    }
    _clearHover() {
        this.hoveredModule && (this.hoveredModule = null, this.view.clearConnections(), document.querySelectorAll(".module-card").forEach(e => {
            e.classList.remove("conn-hover", "dimmed"), e.classList.contains("selected") || e.classList.remove("related")
        })), this.lastHover = null
    }
    _setHover(e) {
        if (e === this.lastHover) return;
        this.lastHover = e, this.hoveredModule = e;
        const o = document.getElementById("cardGridArea"),
            t = T(o);
        this.view.setLastPositions(t), this.view.renderConnections(e, this.model.moduleData, this.model.simpleIntegration), document.querySelectorAll(".module-card").forEach(n => {
            const i = n.dataset.module;
            n.classList.remove("conn-hover", "dimmed", "related"), i === e ? n.classList.add("conn-hover") : Object.keys(this.model.simpleIntegration).some(a => {
                const r = a.split("-");
                if (r[0] === e && r[1] === i || r[1] === e && r[0] === i) {
                    const s = this.model.simpleIntegration[a];
                    return s && s.count > 0
                }
                return !1
            }) ? n.classList.add("related") : n.classList.add("dimmed")
        })
    }
    toggleCategory(e) {
        if (this.currentView !== "atlas" && this.switchView("atlas"), e === "all") {
            const o = [...k];
            o.every(t => this.activeCategories.has(t)) ? this.activeCategories = new Set(["core5"]) : this.activeCategories = new Set(o)
        } else this.activeCategories.has(e) ? this.activeCategories.delete(e) : this.activeCategories.add(e);
        this._renderAtlas()
    }
    toggleAtlasExpand() {
        const e = document.getElementById("categoryGroup");
        e && (e.classList.contains("atlas-expanded") ? (e.classList.remove("atlas-expanded"), e.classList.add("atlas-collapsed")) : (e.classList.remove("atlas-collapsed"), e.classList.add("atlas-expanded")), this.activeCategories = new Set(k), this._renderAtlas())
    }
    handleModuleClick(e) {
        var o, t;
        // GUARD: if radar view is active, do NOT switch to Atlas or open Codex
        if (this._radarActive()) return;
        const rdrV = document.getElementById("radarView");
        if (rdrV && rdrV.classList.contains("active")) return;
        if (this.isSearchActive) {
            this.isSearchActive = !1, (o = document.getElementById("searchResultsView")) == null || o.classList.remove("active");
            const s = document.getElementById("globalSearchInput");
            s && (s.value = ""), (t = document.getElementById("searchClearBtn")) == null || t.classList.remove("visible")
        }
        this.currentView !== "atlas" && this.switchView("atlas"), this.panelStack = [];
        const realMod = this._resolveModuleKey(e);
        this.currentModule = realMod;
        const n = this.model.moduleData[realMod];
        this.currentSection = "ip", this.view.renderModulePanel(realMod, this.model.moduleData, this.currentSection), n ? this.view.renderSectionContent(realMod, "ip", this.model.moduleData, this.model) : (document.getElementById("sectionTabs").innerHTML = "", document.getElementById("sectionContent").innerHTML = `<div style="text-align:center;padding:50px var(--sp-5);color:var(--text-muted);">
          <div style="font-size:var(--display-lg);margin-bottom:var(--sp-3);">🚧</div>
          <p style="font-size:var(--display-sm);font-weight:var(--fw-display);color:var(--text-primary);">${realMod.toUpperCase()}</p>
          <p style="font-size:var(--fs-xl);margin-top:var(--sp-2);">Module data coming soon</p>
        </div>`), this.view.showPanel();
        const i = this._getRelatedModules(e);
        document.querySelectorAll(".module-card").forEach(s => {
            const l = s.dataset.module;
            s.classList.remove("selected", "related", "dimmed", "conn-hover"), l === realMod ? s.classList.add("selected") : i.includes(l) ? s.classList.add("related") : s.classList.add("dimmed")
        });
        const a = document.getElementById("cardGridArea"),
            r = T(a);
        this.view.setLastPositions(r), this.view.renderConnections(e, this.model.moduleData, this.model.simpleIntegration)
    }
    _getRelatedModules(e) {
        const o = [];
        for (const t of Object.keys(this.model.simpleIntegration)) {
            const n = t.split("-");
            n.length === 2 && (n[0] === e && !o.includes(n[1]) && o.push(n[1]), n[1] === e && !o.includes(n[0]) && o.push(n[0]))
        }
        return o
    }
    _resolveModuleKey(e) {
        if (!e || this.model.moduleData[e]) return e;
        if (e.includes("-")) {
            for (const p of e.split("-"))
                if (this.model.moduleData[p]) return p
        }
        return e
    }
    _resolveSearchModule(e, t) {
        if (!e || this.model.moduleData[e]) return e;
        if (e.includes("-")) {
            const parts = e.split("-");
            if (t)
                for (const p of parts)
                    if (this.model.moduleData[p] && this._moduleHasTcode(p, t)) return p;
            for (const p of parts)
                if (this.model.moduleData[p]) return p
        }
        return e
    }
    _moduleHasTcode(e, t) {
        const mod = this.model.moduleData[e];
        if (!mod) return !1;
        const parts = String(t).split(/[\/\s]+/).map(x => x.trim().toLowerCase()).filter(Boolean);
        for (const sec of R) {
            const items = mod.sections && mod.sections[sec] ? mod.sections[sec].items : [];
            for (const it of items)
                if (it.tcode) {
                    const its = this.model._fieldText(it.tcode).toLowerCase();
                    if (parts.some(p => its.includes(p))) return !0
                }
        }
        return !1
    }
    /* 搜索结果点开后定位到具体条目：按 data-id 精确匹配面板内的 .item-card / .ra-report-item /
       .ip-collapsible-group；若跨模块组合条目被解析到主模块导致 id 不在当前分组，则按 tcode
       兜底匹配卡片上的 .tag-tcode。目标在折叠组内时先展开父级，再高亮并滚入可视区。 */
    _focusSearchItem(id, tcode, rawModule, element) {
        const sc = document.getElementById("sectionContent");
        if (!sc) return;
        // IP 面板按 partner 分页渲染（默认只显示首个 partner 的点）：
        // 跨模块组合结果先切到所属 partner，再定位具体条目。
        if (element === "ip" && rawModule && rawModule.includes("-") && this.currentSection === "ip") {
            const partner = rawModule.split("-").find(x => x !== this.currentModule);
            if (partner) this._switchIPPartner(partner);
        }
        let el = null;
        if (id) {
            for (const n of sc.querySelectorAll("[data-item-id]"))
                if (n.dataset.itemId === id) { el = n; break; }
        }
        if (!el && tcode) {
            const parts = String(tcode).split(/[\/\s,]+/).map(x => x.trim().toUpperCase()).filter(Boolean);
            for (const card of sc.querySelectorAll(".item-card, .ra-report-item, .ip-collapsible-group")) {
                const tags = [...card.querySelectorAll(".tag-tcode")].map(t => t.textContent.trim().toUpperCase());
                if (tags.some(t => parts.includes(t))) { el = card; break; }
            }
        }
        if (!el) return;
        const body = el.closest(".ip-collapsible-body");
        if (body && !body.classList.contains("open")) {
            body.classList.add("open");
            const arrow = document.getElementById(body.id + "-arrow");
            arrow && arrow.classList.add("open");
        }
        sc.querySelectorAll(".search-hit").forEach(n => n.classList.remove("search-hit"));
        el.classList.add("search-hit");
        try { el.scrollIntoView({ block: "center", behavior: "smooth" }); }
        catch (e) { el.scrollIntoView(); }
    }
    switchSection(e) {
        var o, t;
        this.currentModule && (this.currentSection = e, document.querySelectorAll(".section-tab").forEach(n => n.classList.remove("active")), (o = document.querySelector(`.section-tab[data-elem="${e}"]`)) == null || o.classList.add("active"), document.querySelectorAll(".mobile-section-tab").forEach(n => n.classList.remove("active")), (t = document.querySelector(`.mobile-section-tab[data-elem="${e}"]`)) == null || t.classList.add("active"), this.view.renderSectionContent(this.currentModule, e, this.model.moduleData, this.model))
    }
    closePanel() {
        this.currentModule = null, this.panelStack = [], this.view.hidePanel(), document.querySelectorAll(".module-card").forEach(o => {
            o.classList.remove("selected", "related", "dimmed", "conn-hover")
        }), this.view.clearConnections(), this.hoveredModule = null, this.lastHover = null;
        const e = document.getElementById("detailPanel");
        e && (e.classList.remove("wide"), e.innerHTML = "")
    }
    handleSearch(e) {
        const o = document.getElementById("searchClearBtn");
        e ? (o == null || o.classList.add("visible"), this.isSearchActive || (this.previousView = this.currentView, this.isSearchActive = !0), this._performSearch(e)) : (o == null || o.classList.remove("visible"), this.isSearchActive && (this.isSearchActive = !1, this.switchView(this.previousView)))
    }
    clearSearch() {
        var e;
        const o = document.getElementById("globalSearchInput");
        o && (o.value = ""), (e = document.getElementById("searchClearBtn")) == null || e.classList.remove("visible"), this.isSearchActive = !1, this.switchView(this.previousView)
    }
    _performSearch(e) {
        var o, t;
        const scopeSel = document.getElementById("globalSearchScope");
        const scope = scopeSel ? scopeSel.value : "all";
        const n = this.model.globalSearch(e, scope);
        this.view.showView("search");
        const i = document.getElementById("searchResultsView");
        if (!i) return;
        const scopeLabel = scopeSel ? scopeSel.options[scopeSel.selectedIndex].textContent : "All";
        let a = `<div class="search-results-header"><h3>Search: "${e}"</h3><span class="search-results-scope">${scopeLabel}</span><span class="search-results-count">${n.length} results</span></div><div class="search-results-list">`;
        if (n.length === 0) a += '<div class="search-no-results"><div class="icon">🔍</div><p>No matching results found</p></div>';
        else {
            const r = {
                os: {
                    bg: "color-mix(in srgb, var(--c-el-os) 15%, transparent)",
                    color: "var(--c-el-os)"
                },
                md: {
                    bg: "color-mix(in srgb, var(--c-el-md) 15%, transparent)",
                    color: "var(--c-el-md)"
                },
                td: {
                    bg: "color-mix(in srgb, var(--c-el-td) 15%, transparent)",
                    color: "var(--c-el-td)"
                },
                bp: {
                    bg: "color-mix(in srgb, var(--c-el-bp) 15%, transparent)",
                    color: "var(--c-el-bp)"
                },
                ip: {
                    bg: "color-mix(in srgb, var(--c-el-ip) 15%, transparent)",
                    color: "var(--c-el-ip)"
                },
                ra: {
                    bg: "color-mix(in srgb, var(--c-el-ra) 15%, transparent)",
                    color: "var(--c-el-ra)"
                }
            };
            for (const s of n.slice(0, 50)) {
                const l = s.item,
                    c = r[l.element] || {
                        bg: "color-mix(in srgb, var(--c-el-cfg) 15%, transparent)",
                        color: "var(--c-el-cfg)"
                    },
                    u = ((o = this.model.moduleData[l.module]) == null ? void 0 : o.color) || (RADAR_MODULE_COLORS && RADAR_MODULE_COLORS[l.module]) || "var(--c-el-cfg)",
                    d = ((t = this.model.moduleData[l.module]) == null ? void 0 : t.name) || l.module.toUpperCase();
                let K = [];
                l.tcode && K.push(this._renderTcodeTags(l.tcode)), l.table && K.push(this._renderTableTags(l.table)), l.subModule && K.push(`<span class="search-result-tag">${this._escHtml(l.subModule)}</span>`), l.tags && K.push(this._renderTableTags(l.tags)), a += `<div class="search-result-card" data-module="${this._escAttr(l.module)}" data-element="${this._escAttr(l.element)}" data-id="${this._escAttr(l.id||"")}" data-tcode="${this._escAttr(this.model._fieldText(l.tcode))}">
          <div class="search-result-badge" style="background:${c.bg};color:${c.color}">${(l.element||"").toUpperCase()}</div>
          <div class="search-result-info">
            <div class="search-result-name"><span style="color:${u};font-size:var(--fs-md);font-weight:var(--fw-bold);margin-right:var(--sp-1);">${d}</span> ${this._escHtml(l.name||"")}</div>
            <div class="search-result-desc">${this._escHtml((l.desc||"").substring(0,140))}</div>
            ${K.length?'<div class="search-result-tags">'+K.join("")+"</div>":""}
          </div>
        </div>`
            }
        }
        a += "</div>", i.innerHTML = a
    }
    _escHtml(e) {
        return String(e).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
    }
    _escAttr(e) {
        return String(e).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }
    /* 数组感知渲染（§3.2）：tcode/table 旧格式字符串、新格式 string[]，
       数组时每个元素渲染成独立 <span class="search-result-tag">。 */
    _renderTcodeTags(e) {
        if (Array.isArray(e)) return e.map(t => `<span class="search-result-tag highlight">${this._escHtml(t == null ? "" : t)}</span>`).join("");
        return e ? `<span class="search-result-tag highlight">${this._escHtml(e)}</span>` : ""
    }
    _renderTableTags(e) {
        if (Array.isArray(e)) return e.map(t => `<span class="search-result-tag">${this._escHtml(t == null ? "" : t)}</span>`).join("");
        return e ? `<span class="search-result-tag">${this._escHtml(e)}</span>` : ""
    }
    _renderRadar() {
        const t = document.getElementById("radarView");
        if (!t) return;
        if (typeof window.RadarPanel === "undefined" || !window.RadarPanel) {
            console.error("[RADAR] RadarPanel module not loaded; silent fallback removed (no regression to legacy Radar Blind Spot UI)");
            t.innerHTML = `<div class="radar-error">⚠️ Radar panel failed to render: RadarPanel module was not bundled correctly.<br><small>The legacy silent Radar Blind Spot fallback has been removed; this is an explicit error state, not a historical screen.</small></div>`;
            return;
        }
        window.RadarPanel.render(t);
    }
    _bindHeaderEvents() {
        var e, o, t, n, i;
        (e = document.getElementById("logoIcon")) == null || e.addEventListener("click", () => { this.closePanel(); this.switchView("cockpit") }), (o = document.getElementById("atlasLabel")) == null || o.addEventListener("click", () => {
            const d = document.getElementById("categoryGroup");
            if (this.currentView !== "atlas") {
                // Navigate to Atlas from another view → ensure expanded
                d && (d.classList.remove("atlas-collapsed"), d.classList.add("atlas-expanded"), this.activeCategories = new Set(k));
                this.switchView("atlas")
            } else {
                // Already in Atlas → toggle collapse/expand only
                d && (d.classList.contains("atlas-expanded") ? (d.classList.remove("atlas-expanded"), d.classList.add("atlas-collapsed")) : (d.classList.remove("atlas-collapsed"), d.classList.add("atlas-expanded")))
            }
        }), document.querySelectorAll(".subnav-item[data-cat]").forEach(d => {
            d.addEventListener("click", () => this.toggleCategory(d.dataset.cat))
        }), (t = document.getElementById("titleRadar")) == null || t.addEventListener("click", () => this.switchView("radar"));
        /* #atlasViewSwitch lives in the one-shot _buildDOM(), so unlike the
           header nodes above it is NOT recreated by renderHeader(). A bare
           addEventListener would therefore stack one extra listener per
           _bindHeaderEvents() call (i.e. per import). Guard so it binds once. */
        document.querySelectorAll("#atlasViewSwitch .avs-btn").forEach(b => {
            b.dataset.avsBound || (b.dataset.avsBound = "1", b.addEventListener("click", () => this._toggleAtlasGraph(b.dataset.mode)))
        });
        const a = document.getElementById("globalSearchInput");
        a == null || a.addEventListener("input", () => this.handleSearch(a.value.trim())), (n = document.getElementById("searchClearBtn")) == null || n.addEventListener("click", () => this.clearSearch()), (i = document.getElementById("jsonLoadBtn")) == null || i.addEventListener("click", () => this.showLoader());
        const r = (d, K, m) => {
                if (!d) return;
                const A = d.textContent;
                d.disabled = !0, d.textContent = "⏳", Me(K, m).then(() => {
                    d.textContent = "✓", setTimeout(() => {
                        d.textContent = A, d.disabled = !1
                    }, 1800)
                }).catch(U => {
                    this.view.showToast("Download error: " + (U && U.message || U)), d.textContent = A, d.disabled = !1
                })
            },
            s = document.getElementById("distDownloadBtn"),
            l = document.getElementById("distSourceBtn");
        s == null || s.addEventListener("click", () => r(s, "/__download__", "SAPfe.html")), l == null || l.addEventListener("click", () => r(l, "/__download_source__", "SAPfe-source.tar.gz"));
        const u = document.getElementById("searchResultsView");
        /* #searchResultsView is created once in _buildDOM and is NOT rebuilt by
           renderHeader, unlike every other node bound above. A bare
           addEventListener would therefore stack one extra listener per
           _bindHeaderEvents() call (i.e. per import), firing handleModuleClick
           N times on a single click. Guard so it binds exactly once. */
        u == null || u.dataset.searchBound || (u.dataset.searchBound = "1", u.addEventListener("click", d => {
            const K = d.target.closest(".search-result-card");
            if (!K) return;
            const m = K.dataset.module,
                A = K.dataset.element,
                tc = K.dataset.tcode;
            const target = this._resolveSearchModule(m, tc);
            if (!target) return;
            this.handleModuleClick(target);
            if (A && A !== "ip") this.switchSection(A);
            this._focusSearchItem(K.dataset.id, tc, K.dataset.module, A);
        }))
    }
    _bindAtlasEvents() {
        var e;
        const o = document.getElementById("cardGridArea");
        o && (o.addEventListener("mouseover", t => {
            const n = t.target.closest(".module-card");
            n && this._setHover(n.dataset.module)
        }), o.addEventListener("mouseout", t => {
            t.target.closest(".module-card") && (t.relatedTarget && t.relatedTarget.closest && t.relatedTarget.closest(".module-card") || this._clearHover())
        }),         o.addEventListener("click", t => {
            // 点卡片网格空白（非卡片）：Atlas 视图下收起已打开的 codex/面板，
            // 等价于旧版点 overlay 关闭——当初为修复图模式 overlay 吞点击而关掉
            // 了 Atlas 的 overlay，但卡片模式并无 canvas click 收起逻辑，导致
            // 点空白无法收起（交互回归）。这里在网格层补回该行为，且不影响卡片点击。
            if (t.target.closest(".module-card")) return;
            const ctl = window.__SAPFE_CONTROLLER__;
            const dp = document.getElementById("detailPanel");
            if (ctl && ctl.currentView === "atlas" && dp && dp.classList.contains("open") && ctl.closePanel) ctl.closePanel();
            this._clearHover();
        }), o.addEventListener("click", t => {
            const n = t.target.closest(".module-card");
            // Guard: if radar view is active, don't open Codex
            const rdrV = document.getElementById("radarView");
            if (rdrV && rdrV.classList.contains("active")) return;
            n && (t.stopPropagation(), this.handleModuleClick(n.dataset.module))
        }), (e = document.getElementById("connectionBadges")) == null || e.addEventListener("click", t => {
            const n = t.target.closest("g[data-key]");
            if (n) {
                const i = n.dataset.key.split("-");
                // Guard: if radar view is active, don't open Codex
                const rdrV2 = document.getElementById("radarView");
                if (rdrV2 && rdrV2.classList.contains("active")) return;
                i[0] && this.handleModuleClick(i[0])
            }
        }))
    }
    _bindPanelEvents() {
        var e, o;
        (e = document.getElementById("detailPanel")) == null || e.addEventListener("click", t => {
            if (t.target.closest("#panelCloseBtn")) {
                this.closePanel();
                return
            }
            if (t.target.closest("#panelBackBtn")) {
                this.panelStack.length ? this._restorePreviousPanel() : this.closePanel();
                return
            }
            const n = t.target.closest(".section-tab, .mobile-section-tab");
            if (n) {
                t.preventDefault(), this.switchSection(n.dataset.elem);
                return
            }
            const ld = t.target.closest("[data-open-loader]");
            if (ld) {
                t.preventDefault(), t.stopPropagation(), this.showLoader("data");
                return
            }
            const i = t.target.closest(".tag-config");
            if (i) {
                t.preventDefault(), t.stopPropagation(), this._drillIntoConfig(i.dataset.cfg, i.dataset.enh, i.dataset.itemName || "");
                return
            }
            const tf = t.target.closest("[data-tagfilter]");
            if (tf) {
                t.preventDefault(), t.stopPropagation(), this._handleTagFilter(tf.dataset.tagfilter);
                return
            }
            const a = t.target.closest(".ip-collapsible-header");
            if (a) {
                const u = a.nextElementSibling,
                    d = a.querySelector(".ip-collapse-arrow");
                u == null || u.classList.toggle("open"), d == null || d.classList.toggle("open");
                return
            }
            const r = t.target.closest(".ip-partner-pill");
            if (r) {
                this._switchIPPartner(r.dataset.partner);
                return
            }
            const s = t.target.closest(".tag-codex");
            if (s) {
                t.preventDefault(), t.stopPropagation();
                const id = s.dataset.scenario;
                id && this._openWideCodex(id);
                return
            }
            const l = t.target.closest(".codex-steps-toggle");
            if (l) {
                const u = l.dataset.target,
                    d = document.getElementById(u);
                d && d.classList.toggle("open");
                const K = document.getElementById(u + "-arrow");
                K && K.classList.toggle("open");
                return
            }
            const c = t.target.closest("[data-codex-tcode]");
            if (c) {
                const u = this.model.findCodexByTcode(c.dataset.codexTcode);
                u && this._openCodexEntry(u);
                return
            }
            const nh = t.target.closest(".scn-notes-head");
            if (nh) {
                const id = nh.dataset.target,
                    body = id && document.getElementById(id);
                body && body.classList.toggle("open"), nh.classList.toggle("open");
                return
            }
            const ac = t.target.closest(".ckp-chip[data-tag]");
            if (ac) {
                const id = ac.dataset.tag;
                id && this._openWideCodex(id);
                return
            }
            const seg = t.target.closest(".all-scn-seg button");
            if (seg) {
                this._handleAllTags(seg.dataset.grp, this._activeTagFilter);
                return
            }
            const clr = t.target.closest("[data-clear-tag]");
            if (clr) {
                this._handleAllTags(undefined, null);
                return
            }
        }), (o = document.getElementById("overlay")) == null || o.addEventListener("click", () => this.closePanel())
    }
    _switchIPPartner(e) {
        var o;
        if (document.querySelectorAll(".ip-partner-pill").forEach(i => i.classList.remove("active")), (o = document.querySelector(`.ip-partner-pill[data-partner="${e}"]`)) == null || o.classList.add("active"), !this.currentModule) return;
        const t = this.model.getModuleIPs(this.currentModule).find(i => i.partner === e),
            n = document.getElementById("ipDetailArea");
        n && t && (n.innerHTML = t.points.map(i => this.view._renderIPPoint(i)).join(""))
    }
    _drillIntoConfig(e, o, t) {
        const n = e && e.trim(),
            i = o && o.trim();
        !n && !i || (this._pushPanelState(), this.view.renderDrillDown(n ? e : "", i ? o : "", t))
    }
    _pushPanelState() {
        const e = document.getElementById("sectionContent"),
            o = document.getElementById("sectionTabs"),
            m = document.getElementById("mobileSectionTabs"),
            t = document.getElementById("detailPanel"),
            h = t && t.querySelector(".panel-header");
        this.panelStack.push({
            content: (e == null ? void 0 : e.innerHTML) || "",
            tabs: (o == null ? void 0 : o.innerHTML) || "",
            tabsDisplay: (o == null ? void 0 : o.style.display) || "",
            mobileTabs: (m == null ? void 0 : m.innerHTML) || "",
            mobileTabsDisplay: (m == null ? void 0 : m.style.display) || "",
            scrollTop: (e == null ? void 0 : e.scrollTop) || 0,
            contentClass: (e == null ? void 0 : e.className) || "",
            detailClass: (t == null ? void 0 : t.className) || "",
            header: h ? h.outerHTML : "",
            activeTagFilter: this._activeTagFilter || null
        })
    }
    _restorePreviousPanel() {
        const e = this.panelStack.pop();
        if (!e) {
            this.closePanel();
            return
        }
        // 上一视图是“底层视图”（如 Cockpit）时，detailPanel 里没有 .panel-header
        // （Cockpit 渲染在独立的 #cockpitView），无法靠还原 html 恢复。此时直接收起
        // 浮层面板，露出背后的 Cockpit/Atlas 视图即可。
        if (!e.header) {
            this.closePanel();
            return
        }
        const o = document.getElementById("sectionContent"),
            n = document.getElementById("panelBackBtn"),
            i = document.getElementById("detailPanel"),
            h = i && i.querySelector(".panel-header");
        this._activeTagFilter = e.activeTagFilter || null;
        h && e.header && (h.outerHTML = e.header);
        // 宽版 Codex / 诊断详情 / Tag Store 会整块重建 detailPanel.innerHTML，
        // 把 #sectionTabs 与 #mobileSectionTabs 两个标签栏容器一并删除；回退时
        // 若容器不存在，先按原顺序补回（在 .panel-header 之后、#sectionContent 之前），
        // 否则只还原内容会导致六要素标签栏整个消失。
        if (o && !document.getElementById("sectionTabs")) {
            const st = document.createElement("div");
            st.className = "section-tabs", st.id = "sectionTabs";
            o.parentNode.insertBefore(st, o);
            const mt = document.createElement("div");
            mt.className = "mobile-section-tabs", mt.id = "mobileSectionTabs";
            o.parentNode.insertBefore(mt, o)
        }
        const t = document.getElementById("sectionTabs"),
            m = document.getElementById("mobileSectionTabs");
        o && (o.innerHTML = e.content, o.className = e.contentClass || "section-content");
        t && (t.innerHTML = e.tabs, t.style.display = e.tabsDisplay);
        m && (m.innerHTML = e.mobileTabs || "", m.style.display = e.mobileTabsDisplay || "");
        n && (this.panelStack.length > 0 ? n.classList.add("visible") : n.classList.remove("visible"));
        i && (i.className = e.detailClass || "detail-panel");
        e.scrollTop && o && setTimeout(() => { o.scrollTop = e.scrollTop }, 0);
        requestAnimationFrame(() => this._afterHubRender());
        // 若还原的是知识图谱：canvas 由 JS 力导向绘制，不保存在 innerHTML 里，
        // 还原后只是一块空白 canvas，必须重跑 _bindScenarioGraph 才会重新出图。
        if (o && o.querySelector("#scnGraphCanvas")) {
            const allTags = (window.TagStore && TagStore.getTags && TagStore.getTags())
                || (this.model && this.model.getTags && this.model.getTags()) || [];
            const list = this._activeTagFilter
                ? allTags.filter(s => Array.isArray(s.tags) && s.tags.indexOf(this._activeTagFilter) >= 0)
                : allTags;
            this.view._bindScenarioGraph(list)
        }
    }
    _openCodexEntry(e) {
        e && (this._pushPanelState(), this.view.renderCodexEntry(e))
    }
    _openWideCodex(e) {
        if (!e) return;
        this._pushPanelState();
        this.view.renderWideCodex(e, this.model);
        requestAnimationFrame(() => this._afterHubRender())
    }
    /* Hub 渲染后处理：1) 按容器宽度与椭圆蝴蝶策略重算节点位置；2) 按真实节点尺寸重算连线端点，
       确保箭头不被节点遮挡、不戳进中心圆。 */
    _afterHubRender() {
        this._layoutHubNodes();
        this._fitHubLines();
    }
    _layoutHubNodes() {
        const root = document.querySelector("#detailPanel .scn-hub-radial") || document.querySelector(".scn-hub-radial");
        if (!root) return;
        const svg = root.querySelector("svg.scn-hub-svg");
        if (!svg) return;
        const base = root.getBoundingClientRect();
        let W = Math.round(base.width);
        if (!W) W = 680;
        W = Math.max(680, Math.min(1200, W));
        const H = 520;
        const Cx = W / 2, Cy = H / 2;
        svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
        svg.setAttribute("width", "100%");
        svg.setAttribute("height", "100%");
        root.dataset.viewboxW = W;
        root.dataset.viewboxH = H;

        const inNodes = Array.from(root.querySelectorAll(".scn-hub-node-in"));
        const outNodes = Array.from(root.querySelectorAll(".scn-hub-node-out"));
        const all = inNodes.concat(outNodes);
        if (!all.length) return;

        const sizes = new Map();
        all.forEach(n => {
            const r = n.getBoundingClientRect();
            sizes.set(n, { w: r.width, h: r.height });
        });
        const maxH = Math.max.apply(null, all.map(n => sizes.get(n).h).concat([44]));
        const gap = 8;
        const marginX = 8, marginY = 24;
        const inN = inNodes.length, outN = outNodes.length;

        // —— 固定椭圆（Max 定稿）：IN/OUT 共用同一额定半径，无跨圈层 ——
        // 大小椭圆是整体切换（要扩一起扩），in/out 永远在同一椭圆上；
        // 内外语义靠颜色/磨砂区分，不靠半径。半径只由「椭圆档」决定，与节点宽度、与 IN/OUT 无关。
        const RX_RY = 1.5;            // 椭圆比：横轴 / 纵轴（横轴比纵轴长 50%，恒定可解释）
        const big = (outN > 7 || inN > 5);   // 小/大椭圆整体切换（当前 6 个场景均走小椭圆）
        // 小椭圆取舒适固定值；大椭圆吃满可用区。IN/OUT 共用同一个 R。
        const R = big
            ? Math.min((W / 2 - marginX - 90), (H / 2 - marginY - maxH / 2) * RX_RY)
            : Math.min(240, (W / 2 - marginX - 90), (H / 2 - marginY - maxH / 2) * RX_RY);
        const Rx = R, Ry = R / RX_RY;   // 横轴 Rx、纵轴 Ry（Rx/Ry = RX_RY = 1.5），in/out 共用
        // 所有节点（无论 in/out）都用同一额定半径 R → 对称位置距 center 等长、线等长。
        const radiusOf = () => R;

        // 角度分配（保留基线逻辑：奇数占横轴、偶数上下均分、低密度更分散）
        function place(nodes, baseDeg) {
            const count = nodes.length;
            if (!count) return;
            const tiers = Math.max(1, Math.ceil((count - 1) / 2));
            const maxDev = (count <= 4 ? 55 : count <= 7 ? 65 : 70) * Math.PI / 180;
            const fill = count >= 10 ? 0.10 : (count <= 4 ? 0.26 : 0.18);
            const dMin = Math.max(0.18, (maxH + gap) / Ry);
            const dMax = maxDev / tiers;
            let dRad = dMin + (dMax - dMin) * fill;
            if (!(dRad > 0)) dRad = dMin;
            const even = count % 2 === 0;
            const buildAngles = (step) => {
                const out = [];
                for (let i = 0; i < count; i++) {
                    const k = even ? Math.floor(i / 2) + 0.5 : Math.ceil(i / 2);
                    const sign = even ? (i % 2 === 0 ? 1 : -1) : (i % 2 === 1 ? -1 : 1);
                    out.push(baseDeg + sign * k * step * 180 / Math.PI);
                }
                return out;
            };
            // 节点落在固定椭圆上（半径只取圈层值，不按节点宽度算 → 同侧箭头严格等长）
            function edgePos(node, angDeg) {
                const a = angDeg * Math.PI / 180;
                const dx = Math.cos(a), dy = Math.sin(a);
                const R = radiusOf(node);
                const rx = R, ry = R / RX_RY;   // 同圈层共用椭圆比 1.5
                return { x: Cx + dx * rx, y: Cy + dy * ry };
            }
            function apply(ang) {
                ang.forEach((a, idx) => {
                    const p = edgePos(nodes[idx], a);
                    nodes[idx].style.left = p.x + "px";
                    nodes[idx].style.top = p.y + "px";
                });
            }
            function overlaps(ang) {
                const pts = ang.map((a, idx) => edgePos(nodes[idx], a));
                for (let i = 0; i < pts.length; i++) {
                    for (let j = i + 1; j < pts.length; j++) {
                        const si = sizes.get(nodes[i]), sj = sizes.get(nodes[j]);
                        const dx = Math.abs(pts[i].x - pts[j].x);
                        const dy = Math.abs(pts[i].y - pts[j].y);
                        if (dx < (si.w + sj.w) / 2 + gap && dy < (si.h + sj.h) / 2 + gap) return true;
                    }
                }
                return false;
            }
            let angles = buildAngles(dRad);
            for (let iter = 0; iter < 8; iter++) {
                if (!overlaps(angles)) { apply(angles); return; }
                angles = buildAngles(dRad * (1 + 0.12 * (iter + 1)));
            }
            apply(angles);
        }

        place(inNodes, 180);
        place(outNodes, 0);
    }
    _fitHubLines() {
        const root = document.querySelector("#detailPanel .scn-hub-radial") || document.querySelector(".scn-hub-radial");
        if (!root) return;
        const svg = root.querySelector("svg.scn-hub-svg");
        if (!svg) return;
        const W = parseFloat(root.dataset.viewboxW) || 680;
        const H = parseFloat(root.dataset.viewboxH) || 520;
        const C = { x: W / 2, y: H / 2 }, CIRC = 44, CE = 14, GAP = 8;
        const base = root.getBoundingClientRect();
        if (!base.width) return;
        const sx = W / base.width, sy = H / base.height;
        root.querySelectorAll(".scn-hub-node").forEach(node => {
            const dir = node.dataset.dir, i = node.dataset.i;
            if (dir == null || i == null) return;
            const nr = node.getBoundingClientRect();
            const cx = (nr.left + nr.width / 2 - base.left) * sx;
            const cy = (nr.top + nr.height / 2 - base.top) * sy;
            const ux = cx - C.x, uy = cy - C.y, L = Math.hypot(ux, uy) || 1;
            const dx = ux / L, dy = uy / L;
            const halfW = nr.width * sx / 2, halfH = nr.height * sy / 2;
            const reachX = Math.abs(dx) > 1e-6 ? halfW / Math.abs(dx) : Infinity;
            const reachY = Math.abs(dy) > 1e-6 ? halfH / Math.abs(dy) : Infinity;
            const edge = Math.min(reachX, reachY);
            const nx = cx - dx * (edge + GAP), ny = cy - dy * (edge + GAP);
            const ccx = C.x + (CIRC + CE) * dx, ccy = C.y + (CIRC + CE) * dy;
            const ln = root.querySelector(`.scn-hub-line[data-dir="${dir}"][data-i="${i}"]`);
            if (!ln) return;
            if (dir === "in") { ln.setAttribute("x1", nx.toFixed(1)); ln.setAttribute("y1", ny.toFixed(1)); ln.setAttribute("x2", ccx.toFixed(1)); ln.setAttribute("y2", ccy.toFixed(1)); }
            else { ln.setAttribute("x1", ccx.toFixed(1)); ln.setAttribute("y1", ccy.toFixed(1)); ln.setAttribute("x2", nx.toFixed(1)); ln.setAttribute("y2", ny.toFixed(1)); }
        })
    }
    /* 三态主题：商务黑（无 class）→ 素笺（light）→ 赛博（cyber hud）→ 商务黑。
       商务黑为所有主题规则的作用域外，零命中、一行不改。
       每次进入默认赛博主页（由 init 入口设定），不读也不写 localStorage.sapfe-theme，
       主题仅在本次会话内切换生效；_readTheme 读 DOM class，无 class 即商务黑。 */
    _readTheme() {
        const o = document.documentElement;
        if (o.classList.contains("cyber")) return "cyber";
        if (o.classList.contains("light")) return "light";
        return "dark";
    }
    _applyTheme(state) {
        const o = document.documentElement;
        o.classList.remove("light", "cyber", "hud");
        if (state === "light") o.classList.add("light");
        else if (state === "cyber") o.classList.add("cyber", "hud");
        const t = document.getElementById("themeToggle");
        if (t) t.textContent = state === "light" ? "☀️" : (state === "cyber" ? "⚡" : "🌙");
        /* 派生色按当前主题锚点重算，避免深/浅切换时内联派生值锁死（与 init 同一入口） */
        window.injectDerivedTokens && window.injectDerivedTokens();
        /* 赛博装饰层按当前主题判定（商务黑/素笺不注入、切走主动移除） */
        window.SAPFEHudDecor && window.SAPFEHudDecor.refresh();
        try { document.dispatchEvent(new CustomEvent("sapfe:themechange", { detail: { theme: state } })); } catch {}
    }
    _bindThemeEvents() {
        var e;
        (e = document.getElementById("themeToggle")) == null || e.addEventListener("click", () => {
            const cur = this._readTheme();
            const next = cur === "dark" ? "light" : (cur === "light" ? "cyber" : "dark");
            this._applyTheme(next);
        })
    }
    _bindCockpitEvents() {
        const e = document.getElementById("cockpitView");
        !e || e.dataset.bound || (e.dataset.bound = "1", e.addEventListener("click", o => {
            // Guard: if radar view is active, don't open Codex
            const rdrV = document.getElementById("radarView");
            if (rdrV && rdrV.classList.contains("active")) return;
            if (o.target.closest("#cockpitRunScan")) {
                // Cockpit homepage scan entry → go to the Scanner (Radar view)
                // and open the scan dialog so the user can run it there.
                try {
                    if (window.RadarPanel && window.RadarPanel.state) window.RadarPanel.state.scanOpen = true
                } catch (e2) {}
                this.switchView("radar");
                try {
                    if (window.RadarPanel && window.RadarPanel.showScanner) window.RadarPanel.showScanner();
                } catch (e2) {}
                return
            }
            const dec = o.target.closest("[data-decision]");
            if (dec) {
                const fid = dec.dataset.fid,
                    decision = dec.dataset.decision;
                if (fid && decision) {
                    RadarScanStore.setFindingDecision(fid, decision);
                    this._renderCockpit();
                    this.view.showToast(decision === "accept" ? "Accepted ✓" : "Ignored")
                }
                return
            }
            if (o.target.closest('[data-action="open-radar"]')) {
                this.switchView("radar");
                return
            }
            const t = o.target.closest(".ckp-cap[data-module], .radar-mod-bar");
            if (t) {
                this.handleModuleClick(t.dataset.module);
                return
            }
            const n = o.target.closest(".elem-bar");
            if (n) {
                this._handleCockpitElementClick(n.dataset.elem);
                return
            }
            const i = o.target.closest(".ckp-chip[data-tag]");
            if (i) {
                const r = i.dataset.tag;
                r && this._openWideCodex(r);
                return
            }
            const src = o.target.closest(".ckp-att-src[data-source]");
            if (src) {
                const st = src.dataset.source;
                if (st === "radar") this.switchView("radar");
                else if (st === "loader") this.showLoader("data");
                return
            }
            if (o.target.closest("#ckpNewTag")) {
                this._handleNewTag();
                return
            }
            if (o.target.closest("#ckpAllTags")) {
                this._handleAllTags();
                return
            }
            const a = o.target.closest(".ip-pair");
            if (a) {
                const r = document.getElementById("globalSearchInput");
                r && (r.value = a.dataset.pair, this.handleSearch(a.dataset.pair));
                return
            }
        }))
    }
    _handleCockpitElementClick(e) {
        const o = {
                os: "Organization Structure",
                md: "Master Data",
                td: "Transaction Data",
                bp: "Business Process",
                ip: "Integration Point",
                ra: "Reporting & Analytics"
            } [e] || e,
            t = document.getElementById("globalSearchInput");
        t && (t.value = o, this.handleSearch(o))
    }
    _handleNewTag() {
        // ＋ → 弹出菜单：导入文件（→ Header 导入 tag 模式）/ LLM 扫描生成（占位）。
        const btn = document.getElementById("ckpNewTag");
        if (!btn) return;
        const existing = document.getElementById("scnNewMenu");
        if (existing) {
            existing.remove();
            return
        }
        const menu = document.createElement("div");
        menu.id = "scnNewMenu", menu.className = "scn-popmenu", menu.innerHTML = `
      <button class="scn-pop-item" data-act="import">📂 ${p("importFile") || "Import file"}</button>
      <button class="scn-pop-item scn-pop-disabled" data-act="llm" disabled>✨ ${p("llmScan") || "LLM scan"} <small>${p("comingSoon") || "soon"}</small></button>`;
        document.body.appendChild(menu);
        const rect = btn.getBoundingClientRect();
        menu.style.top = rect.bottom + 6 + "px", menu.style.left = Math.max(8, rect.right - menu.offsetWidth) + "px";
        menu.querySelectorAll(".scn-pop-item").forEach(it => it.addEventListener("click", () => {
            menu.remove();
            it.dataset.act === "import" ? this.showLoader("tag") : this.view.showToast(p("comingSoon") || "LLM tag scan: coming soon")
        }));
        setTimeout(() => document.addEventListener("click", function close(ev) {
            menu.contains(ev.target) || ev.target === btn || (menu.remove(), document.removeEventListener("click", close, !0))
        }, !0), 0)
    }
    _handleTagFilter(tag) {
        if (!tag) return;
        // Tag 名若精确匹配某个场景（id 或 name，大小写不敏感）→ 直接钻进该场景；
        // 否则回退到“带该 tag 的相关场景”列表。
        const list = (window.TagStore && TagStore.getTags && TagStore.getTags()) || (this.model && this.model.getTags && this.model.getTags()) || [];
        const key = String(tag).toLowerCase();
        const hit = list.find(s => (s.id || "").toLowerCase() === key || (s.name || "").toLowerCase() === key);
        if (hit) {
            this._openWideCodex(hit.id);
            return;
        }
        this._pushPanelState();
        this._activeTagFilter = tag;
        this.view.renderAllTags(this.model, "type", tag)
    }
    _handleAllTags(groupBy, filterTag) {
        // ≡ → 全显示面板。默认进知识图谱（graph），点其他 Group by 切回列表。
        // filterTag 显式传入时覆盖；省略则沿用当前激活的标签过滤（保持切换分组时不过滤丢失）。
        this._activeTagFilter = (filterTag === undefined ? (this._activeTagFilter || null) : filterTag);
        this.view.renderAllTags(this.model, groupBy || "graph", this._activeTagFilter)
    }
    _bindLayoutEvents() {
        const e = document.getElementById("cockpitView");
        !e || e.dataset.layoutBound || (e.dataset.layoutBound = "1", e.addEventListener("click", o => {
            if (o.target.closest("#cockpitLayoutBtn")) {
                const t = document.getElementById("layoutPanel");
                t && (t.style.display = t.style.display === "none" ? "block" : "none");
                return
            }
            if (o.target.closest("#layoutResetBtn")) {
                this._resetLayoutPrefs();
                return
            }
        }), ["layoutCol1", "layoutCol2", "layoutCol3", "layoutRow1", "layoutRow2"].forEach(o => {
            const t = document.getElementById(o);
            t == null || t.addEventListener("input", () => this._applyLayoutPrefs())
        }))
    }
    _applyLayoutPrefs() {
        var e, o, t, n, i;
        const a = parseFloat((e = document.getElementById("layoutCol1")) == null ? void 0 : e.value) || 1,
            r = parseFloat((o = document.getElementById("layoutCol2")) == null ? void 0 : o.value) || 1.8,
            s = parseFloat((t = document.getElementById("layoutCol3")) == null ? void 0 : t.value) || .8,
            l = parseFloat((n = document.getElementById("layoutRow1")) == null ? void 0 : n.value) || 1,
            c = parseFloat((i = document.getElementById("layoutRow2")) == null ? void 0 : i.value) || 1,
            u = document.querySelector(".cockpit-grid");
        u && (u.style.gridTemplateColumns = `${a}fr ${r}fr ${s}fr`, u.style.gridTemplateRows = `${l}fr ${c}fr`);
        try {
            localStorage.setItem("cockpitLayout", JSON.stringify({
                c1: a,
                c2: r,
                c3: s,
                r1: l,
                r2: c
            }))
        } catch {}
    }
    _resetLayoutPrefs() {
        try {
            localStorage.removeItem("cockpitLayout")
        } catch {}
        document.getElementById("layoutCol1").value = 1, document.getElementById("layoutCol2").value = 1.8, document.getElementById("layoutCol3").value = .8, document.getElementById("layoutRow1").value = 1, document.getElementById("layoutRow2").value = 1, this._applyLayoutPrefs()
    }
    _restoreCockpitLayout() {
        let e = null;
        try {
            e = JSON.parse(localStorage.getItem("cockpitLayout") || "null")
        } catch {}
        e && (["layoutCol1", "layoutCol2", "layoutCol3", "layoutRow1", "layoutRow2"].forEach(o => {
            const t = document.getElementById(o);
            t && e[o] && (t.value = e[o])
        }), this._applyLayoutPrefs())
    }
    _bindResizeEvents() {
        this._initAtlasZoom();
        const e = () => {
            const o = document.getElementById("cardGridArea");
            if (!o) return;
            const t = q(o);
            this._applyAtlasFit();
            this.view.setLastPositions(t), this.currentView === "atlas" && (this.hoveredModule && this.view.renderConnections(this.hoveredModule, this.model.moduleData, this.model.simpleIntegration), this.currentModule && this.view.renderConnections(this.currentModule, this.model.moduleData, this.model.simpleIntegration))
        };
        window.addEventListener("resize", e), window.visualViewport && window.visualViewport.addEventListener("resize", e)
    }
    _initAtlasZoom() {
        if (this._atlasZoomInit) return;
        this._atlasZoomInit = true;
        const area = document.getElementById("cardGridArea");
        if (!area) return;
        const ctrl = document.createElement("div");
        ctrl.className = "atlas-zoom-ctrl";
        ctrl.innerHTML = '<button type="button" data-az="out" aria-label="Zoom out">\u2212</button><button type="button" data-az="fit" aria-label="Fit view">\u29bf</button><button type="button" data-az="in" aria-label="Zoom in">+</button>';
        area.appendChild(ctrl);
        ctrl.addEventListener("click", e => {
            const b = e.target.closest("button[data-az]");
            if (!b) return;
            e.stopPropagation();
            const k = b.dataset.az;
            if (k === "fit") this._applyAtlasFit(true);
            else this._setAtlasZoom(Math.max(.18, Math.min(1.6, this._atlasZoom * (k === "in" ? 1.35 : 1 / 1.35))));
        });
        const dist = (a, b) => Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
        const mid = (a, b) => ({ x: (a.clientX + b.clientX) / 2, y: (a.clientY + b.clientY) / 2 });
        let pinch = null, pan = null;
        area.addEventListener("touchstart", e => {
            if (innerWidth > 900) return;
            if (e.touches.length === 2) {
                pinch = { d: dist(e.touches[0], e.touches[1]), z: this._atlasZoom, px: this._atlasPanX, py: this._atlasPanY, m: mid(e.touches[0], e.touches[1]) };
                pan = null;
            } else if (e.touches.length === 1) {
                pan = { x: e.touches[0].clientX, y: e.touches[0].clientY, px: this._atlasPanX, py: this._atlasPanY, moved: false };
            }
        }, { passive: true });
        area.addEventListener("touchmove", e => {
            if (innerWidth > 900) return;
            const ar = area.getBoundingClientRect();
            if (e.touches.length === 2 && pinch) {
                e.preventDefault();
                const d = dist(e.touches[0], e.touches[1]), m = mid(e.touches[0], e.touches[1]);
                const z = Math.max(.18, Math.min(1.6, pinch.z * d / pinch.d));
                this._atlasPanX = pinch.px + (m.x - pinch.m.x) + (m.x - ar.left) * (1 - z / pinch.z);
                this._atlasPanY = pinch.py + (m.y - pinch.m.y) + (m.y - ar.top) * (1 - z / pinch.z);
                this._setAtlasZoom(z);
            } else if (e.touches.length === 1 && pan) {
                const dx = e.touches[0].clientX - pan.x, dy = e.touches[0].clientY - pan.y;
                if (Math.abs(dx) > 6 || Math.abs(dy) > 6) pan.moved = true;
                if (pan.moved) {
                    e.preventDefault();
                    this._atlasPanX = pan.px + dx;
                    this._atlasPanY = pan.py + dy;
                    this._applyAtlasTransform();
                }
            }
        }, { passive: false });
        area.addEventListener("touchend", e => {
            if (e.touches.length < 2) pinch = null;
            if (e.touches.length === 0) {
                if (pan && pan.moved) {
                    this._atlasSuppressClick = true;
                    setTimeout(() => { this._atlasSuppressClick = false; }, 320);
                }
                pan = null;
            }
        }, { passive: true });
        area.addEventListener("click", e => {
            if (this._atlasSuppressClick) {
                e.stopPropagation();
                e.preventDefault();
                this._atlasSuppressClick = false;
            }
        }, true);
    }
    _applyAtlasTransform() {
        const st = document.getElementById("atlasStage");
        if (!st) return;
        st.style.setProperty("--atlas-zoom", String(this._atlasZoom || 1));
        st.style.setProperty("--atlas-pan-x", (this._atlasPanX || 0) + "px");
        st.style.setProperty("--atlas-pan-y", (this._atlasPanY || 0) + "px");
    }
    _setAtlasZoom(z) {
        this._atlasZoom = z;
        this._applyAtlasTransform();
    }
    _applyAtlasFit(full) {
        if (innerWidth > 900) {
            this._atlasZoom = 1;
            this._atlasPanX = 0;
            this._atlasPanY = 0;
            this._applyAtlasTransform();
            return;
        }
        const area = document.getElementById("cardGridArea");
        const w = (area && area.clientWidth) || innerWidth, h = (area && area.clientHeight) || (innerHeight - 52);
        this._atlasZoom = full
            ? Math.max(.18, Math.min(1.2, Math.min(w / 1440, h / 830)))
            : Math.max(.22, Math.min(1.2, Math.min(w / 1440 * 2.1, h / 830)));
        this._atlasPanX = (w - 1440 * this._atlasZoom) / 2;
        this._atlasPanY = (h - 830 * this._atlasZoom) / 2;
        this._applyAtlasTransform();
    }
    showLoader(mode) {
        this._loaderMode = mode === "tag" ? "tag" : "data",
            this.view.showLoader(this._loaderMode), this._bindLoaderEvents()
    }
    _bindLoaderEvents() {
        const i = document.getElementById("loaderOverlay");
        if (!i) return;
        const fileArea = document.getElementById("loaderFileArea"),
            fileInput = document.getElementById("loaderFileInput"),
            pasteArea = document.getElementById("loaderPasteArea"),
            importBtn = document.getElementById("loaderImportBtn"),
            exportBtn = document.getElementById("loaderExportBtn"),
            resetBtn = document.getElementById("loaderResetBtn");
        if (!this._loaderStrategy) this._loaderStrategy = "replace";

        const close = () => {
            this.view.hideLoader();
            this._clearStaged();
            if (pasteArea) pasteArea.value = "";
            if (fileInput) fileInput.value = ""
        };

        // Action (Import / Export)
        i.querySelectorAll(".ld-opt[data-act]").forEach(btn => {
            const A = () => {
                i.querySelectorAll(".ld-opt[data-act]").forEach(x => x.classList.remove("active"));
                btn.classList.add("active");
                this._applyAction(btn.dataset.act)
            };
            btn.removeEventListener("click", A), btn.addEventListener("click", A)
        });
        // Type (Data / Tag) — shared across Import/Export
        i.querySelectorAll(".ld-opt[data-type]").forEach(btn => {
            const A = () => {
                i.querySelectorAll(".ld-opt[data-type]").forEach(x => x.classList.remove("active"));
                btn.classList.add("active");
                this._loaderMode = btn.dataset.type;
                /* a staged payload was validated against the previous type */
                if (this._pendingImport) this._stageImport(this._pendingImport.text, this._loaderMode, this._pendingImport.fileName, this._pendingImport.fileSize);
                this._renderDest()
            };
            btn.removeEventListener("click", A), btn.addEventListener("click", A)
        });
        // Source (File / Paste) — Import sub-option
        i.querySelectorAll(".ld-opt[data-src]").forEach(btn => {
            const A = () => {
                i.querySelectorAll(".ld-opt[data-src]").forEach(x => x.classList.remove("active"));
                btn.classList.add("active");
                this._applySource(btn.dataset.src)
            };
            btn.removeEventListener("click", A), btn.addEventListener("click", A)
        });
        // On import (Replace / Merge)
        i.querySelectorAll(".ld-opt[data-strat]").forEach(btn => {
            const A = () => {
                i.querySelectorAll(".ld-opt[data-strat]").forEach(x => x.classList.remove("active"));
                btn.classList.add("active");
                this._loaderStrategy = btn.dataset.strat;
                if (this._pendingImport) this._stageImport(this._pendingImport.text, this._loaderMode, this._pendingImport.fileName, this._pendingImport.fileSize)
            };
            btn.removeEventListener("click", A), btn.addEventListener("click", A)
        });

        // close / overlay click
        const closeBtn = i.querySelector("#loaderCloseBtn");
        const onOverlay = m => { m.target === i && close() };
        if (closeBtn) closeBtn.removeEventListener("click", close), closeBtn.addEventListener("click", close);
        i.removeEventListener("click", onOverlay), i.addEventListener("click", onOverlay);

        // dropzone
        if (fileArea) {
            const click = () => fileInput && fileInput.click();
            fileArea.removeEventListener("click", click), fileArea.addEventListener("click", click);
            fileArea.addEventListener("dragover", A => { A.preventDefault(); fileArea.classList.add("dragover") });
            fileArea.addEventListener("dragleave", () => fileArea.classList.remove("dragover"));
            fileArea.addEventListener("drop", A => {
                A.preventDefault(); fileArea.classList.remove("dragover");
                const U = A.dataTransfer.files[0];
                if (U) this._handleFileLoad(U)
            });
            const dropX = i.querySelector("#ldDropClear");
            if (dropX) dropX.addEventListener("click", ev => {
                ev.stopPropagation();
                this._clearStaged();
                this._showEmptyDrop();
                if (fileInput) fileInput.value = ""
            })
        }
        if (fileInput) {
            const ch = () => { const A = fileInput.files[0]; if (A) this._handleFileLoad(A) };
            fileInput.removeEventListener("change", ch), fileInput.addEventListener("change", ch)
        }
        if (pasteArea) {
            const pa = () => {
                const v = pasteArea.value.trim();
                if (!v) { this._clearStaged(); this._clearHstat(); return }
                this._stageImport(v, this._loaderMode, "Pasted JSON", null, true)
            };
            pasteArea.removeEventListener("input", pa), pasteArea.addEventListener("input", pa)
        }

        // import
        if (importBtn) {
            const m = () => {
                /* Pasted text wins when present; otherwise commit the staged file. */
                const A = pasteArea && pasteArea.value.trim();
                if (A) { this._handleJSONImport(A, this._loaderMode); return }
                if (this._pendingImport) { this._handleJSONImport(this._pendingImport.text, this._pendingImport.mode); return }
                this._setHstat("Choose a .json file or paste JSON first", "err")
            };
            importBtn.removeEventListener("click", m), importBtn.addEventListener("click", m)
        }
        // export
        if (exportBtn) {
            const m = () => this._handleExport(this._loaderMode);
            exportBtn.removeEventListener("click", m), exportBtn.addEventListener("click", m)
        }
        // reset to bundled data (destructive — always confirm)
        if (resetBtn) {
            const m = async () => {
                /* Reset follows the Loader's current type (Data / Tag):
                   Data → MetaStore baseline; Tag → TagStore's bundled scenes. */
                if (this._loaderMode === "tag") {
                    if (!window.TagStore) return;
                    const cur = TagStore.getTags().length;
                    if (!(await this.view.confirmDialog(`Discard the imported scenarios (${cur} total) and restore the built-in 5 scenarios?`))) return;
                    const res = TagStore.resetToBundle();
                    this._renderCockpit();
                    this.view.showToast(`Restored built-in scenarios: ${res.total} scenes`);
                    setTimeout(() => this.view.hideLoader(), 900);
                    return
                }
                if (!window.MetaStore) return;
                const cur = MetaStore.stats();
                if (!(await this.view.confirmDialog(`Discard the imported data (${cur.total} entries) and restore the built-in baseline?`))) return;
                const res = MetaStore.resetToBundle();
                this._reloadFromBase();
                this.view.showToast(`Restored built-in data: ${res.total} entries`);
                setTimeout(() => this.view.hideLoader(), 900)
            };
            resetBtn.removeEventListener("click", m), resetBtn.addEventListener("click", m)
        }

        // initial state
        this._applyAction("import");
        this._applySource("file");
        this._renderDest();
        if (this._pendingImport) this._renderDropFile(this._pendingImport.fileName || "Pasted JSON", this._pendingImport.summary ? this._pendingImport.summary.sub : "")
    }

    /* ---- Loader helpers (DialogContainer state) ---- */
    _setHstat(text, type) {
        const el = document.getElementById("ldHstat");
        if (!el) return;
        el.textContent = text;
        el.className = "ld-hstat show" + (type ? " " + type : "")
    }
    _clearHstat() {
        const el = document.getElementById("ldHstat");
        if (!el) return;
        el.textContent = "";
        el.className = "ld-hstat"
    }
    _renderDropFile(name, sub) {
        const i = document.getElementById("loaderOverlay");
        if (!i) return;
        const empty = i.querySelector("#ldDropEmpty"),
            file = i.querySelector("#ldDropFile"),
            nm = i.querySelector("#ldDropName"),
            sb = i.querySelector("#ldDropSub");
        if (empty) empty.hidden = true;
        if (file) file.hidden = false;
        if (nm) nm.textContent = name || "";
        if (sb) sb.textContent = sub || ""
    }
    _showEmptyDrop() {
        const i = document.getElementById("loaderOverlay");
        if (!i) return;
        const empty = i.querySelector("#ldDropEmpty"),
            file = i.querySelector("#ldDropFile");
        if (empty) empty.hidden = false;
        if (file) file.hidden = true
    }
    _fmtSize(b) {
        if (b == null) return "";
        if (b < 1024) return b + " B";
        if (b < 1048576) return (b / 1024).toFixed(1) + " KB";
        return (b / 1048576).toFixed(1) + " MB"
    }
    _renderDest() {
        const nameEl = document.getElementById("ldDestName"),
            subEl = document.getElementById("ldDestSub");
        if (!nameEl) return;
        const type = this._loaderMode === "tag" ? "tag" : "data";
        const rstBtn = document.getElementById("loaderResetBtn");
        if (rstBtn) rstBtn.title = type === "tag"
            ? "Discard imported scenarios and restore the built-in scenes"
            : "Discard imported data and restore the built-in baseline";
        if (type === "tag") {
            const count = window.TagStore ? TagStore.getTags().length : 0;
            this._expName = `scope_tags_${this._stamp()}.json`;
            nameEl.textContent = this._expName;
            subEl.textContent = `Save as JSON · ${count} scenes`
        } else {
            const st = window.MetaStore ? MetaStore.stats() : { total: 0, moduleCount: 0 };
            this._expName = `scope_export_${this._stamp()}.json`;
            nameEl.textContent = this._expName;
            subEl.textContent = `Save as JSON · ${st.total} entries · ${st.moduleCount} modules`
        }
    }
    _applyAction(act) {
        const i = document.getElementById("loaderOverlay");
        if (!i) return;
        const isExp = act === "export";
        const ld = i.querySelector(".ld");
        if (ld) ld.dataset.action = act;
        i.querySelectorAll(".ld-import-only").forEach(g => g.classList.toggle("hidden", isExp));
        const imp = i.querySelector("#ldImport"),
            exp = i.querySelector("#ldExport"),
            impBtn = i.querySelector("#loaderImportBtn"),
            expBtn = i.querySelector("#loaderExportBtn"),
            rstBtn = i.querySelector("#loaderResetBtn"),
            title = i.querySelector("#ldTitle");
        if (imp) imp.hidden = isExp;
        if (exp) exp.hidden = !isExp;
        if (impBtn) impBtn.hidden = isExp;
        if (expBtn) expBtn.hidden = !isExp;
        if (rstBtn) rstBtn.hidden = isExp;
        if (title) title.textContent = isExp ? "Export" : "Import";
        this._clearHstat()
    }
    _applySource(src) {
        const i = document.getElementById("loaderOverlay");
        if (!i) return;
        const isPaste = src === "paste";
        const drop = i.querySelector("#loaderFileArea"),
            paste = i.querySelector("#loaderPasteArea");
        if (drop) drop.hidden = isPaste;
        if (paste) paste.hidden = !isPaste;
        if (isPaste) this._clearHstat()
    }

    /* Forget a staged (previewed but uncommitted) payload. */
    _clearStaged() {
        this._pendingImport = null;
        this._clearHstat()
    }

    /* Download the current data as JSON. The file is shaped so it can be fed
       straight back into the importer with no editing. */
    _handleExport(kind) {
        this._setHstat("Exporting…", "busy");
        let rows, name = this._expName || (kind === "tag" ? `scope_tags_${this._stamp()}.json` : `scope_export_${this._stamp()}.json`);
        if (kind === "tag") {
            rows = window.TagStore ? TagStore.getTags() : [];
        } else {
            rows = window.MetaStore ? MetaStore.exportMeta() : (window.SAPFE_META || []);
        }
        if (!rows || !rows.length) { this._setHstat("Nothing to export", "err"); return }
        const text = JSON.stringify(rows, null, 2);
        try {
            const blob = new Blob([text], { type: "application/json" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url; a.download = name;
            document.body.appendChild(a); a.click(); a.remove();
            setTimeout(() => URL.revokeObjectURL(url), 2000);
            const label = kind === "tag" ? "scenes" : "entries";
            this._setHstat(`${rows.length} ${label} exported · saved as ${name}`, "ok");
            this.view.showToast(`Exported ${rows.length} ${label}`);
        } catch (e) {
            /* Some in-app webviews block object-URL downloads. Fall back to the
               clipboard so the data can still get out of the app. */
            try {
                navigator.clipboard.writeText(text);
                this._setHstat(`${rows.length} records copied to clipboard`, "ok");
                this.view.showToast(`Download blocked — ${rows.length} records copied to clipboard`);
            } catch (e2) {
                this._setHstat("Export failed: " + e.message, "err");
            }
        }
    }

    _stamp() {
        const d = new Date(), z = n => String(n).padStart(2, "0");
        return `${d.getFullYear()}${z(d.getMonth() + 1)}${z(d.getDate())}-${z(d.getHours())}${z(d.getMinutes())}`;
    }
    _handleFileLoad(e) {
        this._clearHstat();
        if (!e.name.endsWith(".json")) {
            this._setHstat("Please select a .json file", "err");
            return
        }
        const n = new FileReader;
        n.onload = i => {
            /* Picking a file no longer imports on the spot; the payload is
               staged and summarised in the header, then committed on Import. */
            this._stageImport(i.target.result, this._loaderMode, e.name, e.size)
        }, n.onerror = () => {
            this._setHstat("Failed to read file", "err")
        }, n.readAsText(e)
    }

    /* Validate a candidate payload and stage it. No writes. The summary goes
       to the header (.hstat); for a file the dropzone is replaced in place. */
    _stageImport(text, mode, fileName, fileSize, fromPaste) {
        this._clearHstat();
        let parsed;
        /* LLM 输出常裹 ```json ... ``` 围栏；先剥掉再解析，否则粘贴即报
           "Invalid JSON"。与 scanner 的 _llmFetch 围栏处理保持一致。 */
        const cleaned = String(text || "").replace(/```(?:json)?\s*([\s\S]*?)\s*```/g, "$1").trim();
        try { parsed = JSON.parse(cleaned); } catch (ex) {
            this._setHstat("Invalid JSON: " + ex.message, "err");
            this._pendingImport = null; return;
        }
        const kind = this._detectPayloadKind(parsed, mode);
        if (kind.type === "tag") {
            const n = kind.rows.length;
            const sub = fileSize ? `${this._fmtSize(fileSize)} · ${n} scenes` : `${n} scenes`;
            this._pendingImport = { text, mode, fileName, fileSize, summary: { sub } };
            if (!fromPaste) this._renderDropFile(fileName || "Pasted JSON", sub);
            this._setHstat(`${(fileName || "Pasted JSON")} selected · ${n} scenes`, "idle");
            return;
        }
        if (kind.type !== "meta") {
            this._setHstat(kind.error || "Unrecognised JSON shape", "err");
            this._pendingImport = null; return;
        }

        const V = window.MetaStore ? MetaStore.validate(kind.rows) : null;
        if (!V || !V.ok) {
            this._setHstat((V && V.errors.join("; ")) || "No importable entries found", "err");
            this._pendingImport = null; return;
        }
        const sz = fileSize ? `${this._fmtSize(fileSize)} · ` : "";
        const sub = `${sz}${V.valid} entries · ${V.modules.length} modules`;
        this._pendingImport = { text, mode, fileName, fileSize, summary: { sub } };
        if (!fromPaste) this._renderDropFile(fileName || "Pasted JSON", sub);
        this._setHstat(`${(fileName || "Pasted JSON")} selected · ${V.valid} entries`, "idle");
    }

    /* Decide whether a payload is a tag set or a base table.
       Kept in one place so file / paste / future sources agree. */
    _detectPayloadKind(n, mode) {
        /* 1) 单个场景对象：自身带 id + type（且不是 entries/base 容器）→ 直接当场景。
              必须先于 n.tags 分支判定，否则单场景对象里的检索标签数组 `tags:[]`
              会被误当成"装着多个场景的容器"，导致导入被拒。 */
        if (n && !Array.isArray(n) && n.id && n.type && !Array.isArray(n.entries) && !Array.isArray(n.meta)) {
            const isMeta = n.module || n.element;
            return { type: isMeta ? "meta" : "tag", rows: [n] };
        }
        /* 2) 包装对象：tags 是"场景数组"（每个元素带 id+type），区别于单场景的检索标签。 */
        if (n && !Array.isArray(n) && Array.isArray(n.tags) && n.tags.length &&
            n.tags.every(x => x && x.id && x.type)) {
            return { type: "tag", rows: n.tags };
        }
        if (n && !Array.isArray(n) && Array.isArray(n.entries)) return { type: "meta", rows: n.entries };
        if (n && !Array.isArray(n) && Array.isArray(n.meta)) return { type: "meta", rows: n.meta };
        if (Array.isArray(n)) {
            if (!n.length) return { type: "?", error: "JSON array is empty" };
            /* An array of tag scenes is distinguishable by its shape: tags carry
               a known `type` and none of the base-table markers (`module`/`element`).
               We accept any of the contract field names (layout/steps/tcodes OR
               lanes/items/center/objects/dimensions/cells) so a scene that only
               gives `type` (layout derived from type) still imports correctly. */
            const TAG_TYPES = ["process", "setup", "create", "impact", "diagnostic", "comparison"];
            const looksTag = mode === "tag" ||
                n.every(x => x && x.type && TAG_TYPES.includes(x.type) && !x.module && !x.element);
            return looksTag ? { type: "tag", rows: n } : { type: "meta", rows: n };
        }
        return { type: "?", error: 'Expected a JSON array of entries, or an object with a "tags" / "entries" array' };
    }
    async _handleJSONImport(e, mode) {
        this._setHstat("Importing…", "busy");
        let n;
        try {
            n = JSON.parse(e)
        } catch (i) {
            this._setHstat("Invalid JSON: " + i.message, "err");
            return
        }
        const kind = this._detectPayloadKind(n, mode);
        const strategy = this._loaderStrategy || "replace";

        // ---- Tag scenes -------------------------------------------------
        if (kind.type === "tag") {
            if (!window.TagStore) {
                this._setHstat("TagStore unavailable", "err");
                return;
            }
            let msg;
            if (strategy === "replace") {
                /* Replace = drop scenes that are not in the incoming file.
                   TagStore has no replace primitive, so clear then import —
                   guarded by the same "never end up empty" rule as MetaStore. */
                const incoming = kind.rows.filter(x => x && (x.id || x.name));
                if (!incoming.length) {
                    this._setHstat("No valid tag scenes found — nothing replaced", "err");
                    return;
                }
                TagStore._tags = [];
                const res = TagStore.importTags(incoming, { source: "manual" });
                msg = `${res.total} scenes imported · 0 updated · 0 errors`;
            } else {
                const res = TagStore.importTags(kind.rows, { source: "manual" });
                msg = `${res.created + res.updated} scenes imported · ${res.updated} updated · 0 errors`;
            }
            this._renderCockpit();
            this._setHstat(msg, "ok");
            this.view.showToast(msg);
            this._pendingImport = null;
            setTimeout(() => this.view.hideLoader(), 1400);
            return;
        }

        // ---- Meta table -------------------------------------------------
        if (kind.type !== "meta") {
            this._setHstat(kind.error || "Unrecognised JSON shape", "err");
            return;
        }
        if (!window.MetaStore) {
            this._setHstat("MetaStore unavailable", "err");
            return;
        }
        const V = MetaStore.validate(kind.rows);
        if (!V.ok) {
            this._setHstat(V.errors.join("; ") || "No importable entries found", "err");
            return;
        }

        let msg;
        if (strategy === "replace") {
            const res = MetaStore.replaceMeta(kind.rows, { source: "manual" });
            if (!res.ok) {
                this._setHstat(res.error, "err");
                return;
            }
            msg = `${res.replaced} entries imported · 0 updated · 0 errors`;
        } else {
            const res = MetaStore.importMeta(kind.rows, { source: "manual" });
            msg = `${res.created + res.updated} entries imported · ${res.updated} updated · 0 errors`;
        }

        /* Persisted — now re-point every consumer at the new data. Without
           this the import would only live in localStorage and the running
           page would keep showing the previous base until a reload. */
        this._reloadFromBase();
        this._setHstat(msg, "ok");
        this.view.showToast(msg);
        this._pendingImport = null;
        setTimeout(() => this.view.hideLoader(), 1400);
    }

    /* Rebuild Model + views from whatever MetaStore currently holds.
       Used after import and after reset-to-bundle. */
    _reloadFromBase() {
        const count = window.applyBaseToRuntime ? window.applyBaseToRuntime() : 0;
        const rows = (window.SAPFE_META || []).map(x => {
            /* §3.5：统一字段名为 `enh`（spec 用 enh，移除 enhancement 别名）。
               导入/导出/存储三处现在都讲 `enh`，round-trip 一致。 */
            const c = Object.assign({}, x);
            if ("enhancement" in c && !("enh" in c)) { c.enh = c.enhancement; }
            delete c.enhancement;
            return c;
        });
        this.model.rawData = rows;
        this.model.moduleData = {};
        this.model.integrationData = {};
        this.model.simpleIntegration = {};
        this.model.allModules = new Set;
        this.model._buildModuleData();
        this.model._buildIntegrationData();
        this.model._updateIPCounts();
        this.closePanel();
        /* Repaint whatever is on screen. Each guarded separately: a render
           failure in one view must not abort the others, or a bad import
           leaves the app half-updated. */
        /* renderHeader() replaces #header.innerHTML, which destroys #themeToggle
           along with its click listener. _bindThemeEvents() was only called once
           from init(), so without rebinding here the theme switch goes dead after
           the first import. The toggle is a fresh element each time, so rebinding
           yields exactly one listener — no stacking across repeated imports. */
        try { this.view.renderHeader(this.model.getAllModules().length); this._bindHeaderEvents(); this._bindThemeEvents(); } catch (e) { console.warn("[import] header re-render failed:", e); }
        try { this._renderAtlas(); } catch (e) { console.warn("[import] atlas re-render failed:", e); }
        try { this._renderCockpit(); } catch (e) { console.warn("[import] cockpit re-render failed:", e); }
        /* Radar derives its own view from the base; applyBaseToRuntime already
           dropped that cache, so this just repaints when Radar is on screen. */
        try { if (this._radarActive()) this._renderRadar(); } catch (e) { console.warn("[import] radar re-render failed:", e); }
        return count;
    }
}


