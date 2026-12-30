/* ===== main.js ===== */
/**
 * SAPfe bootstrap. Order matters:
 *   1. Publish SAPFE_META as `window.__SAPFE_META__` (Model reads this first).
 *   2. Inject design tokens (CSS variables) into <head> before any render.
 *   3. Construct M → V → C, then wire V.model = M (View needs Model for reads).
 *   4. Export M/V/C on window for debugging and the Radar panel's external access.
 *   5. Async loadData() → Controller.init() → switchView("cockpit") → hide loading.
 */

const BUILD_HASH = "1aa60bc6662b74f249997e575693ab05";  // injected by build.py
// 内置数据版本：SAPFE_META 主基线变化时才需要升级。与 BUILD_HASH 解耦——
// BUILD_HASH 每次发布都变（会清派生状态），但主数据只在「我们改了内置
// Meta 表」时才需要覆盖用户本地那份旧基线。这里手动随主数据 bump。
window.SAPFE_DATA_VERSION = "2026-09-09-249";
// build.py replaces the line above with the actual version+timestamp hash.

(function cacheBust(){
    // Mobile preview shells (WorkBuddy / WeChat webview / iOS WKWebView) cache
    // single-file HTML aggressively. When we ship a new build we change the
    // BUILD_HASH below; on first load after the upgrade, nuke any stale
    // localStorage state from the previous build (so Radar/Tag/Cockpit
    // layout don't carry old shapes into the new code) and stash the new
    // hash. If the running HTML is still the OLD build (i.e. webview cache
    // miss happened but our HTML cache is stale), the stored-vs-current
    // mismatch tells us so — we surface a banner so the user can tell at a
    // glance whether they're on the right build.
    try {
        var meta = document.querySelector('meta[name="build"]');
        var cur = meta ? meta.getAttribute('content') : (typeof BUILD_HASH<"u" ? BUILD_HASH : "");
        var stored = null;
        try { stored = localStorage.getItem('sapfe_build_hash'); } catch(e){}
        if (stored && cur && stored !== cur) {
            // Allow-list, not deny-list: store keys use mixed separators
            // ("sapfe-tags.v2", "sapfe.scanresults.v2"), so enumerating
            // them by hand is error-prone — an earlier deny-list silently
            // matched nothing and let a v0.7.3a scan result survive into
            // v0.7.5. Wipe every sapfe* key except the few worth keeping.
            //
            // KEEP has two very different kinds of entries, do not merge them:
            //
            //   (a) USER DATA — irreplaceable. An imported base or tag set is
            //       something the user typed/uploaded; nuking it on a version
            //       bump means "I shipped a build and silently deleted your
            //       work". Until 2026-08-11 `sapfe-meta.v1` was NOT listed
            //       here, so every release quietly wiped the imported
            //       baseline. Scan results count too: they hold accept/reject
            //       decisions, and RadarScanStore._migrateFindingKeys()
            //       already upgrades old shapes on read, so there is no
            //       longer a reason to drop them.
            //
            //   (b) PREFERENCES — cheap to recreate but annoying to lose.
            //
            // Everything else is derived state and is safe to rebuild.
            //
            // Key audit 2026-08-30 (PM5): regex must match the ACTUAL store
            // constants, not plausible-looking names. Two bugs found and fixed:
            //   - TagStore KEY is "sapfe-tags.v0815" (tag-store.js:18); the old
            //     entry "sapfe-tags.v1" never matched it.
            //   - RadarScanStore KEY_RES is "sapfe.scanresults.v2"
            //     (radar-scan-store.js:13); the old entry said ".v1".
            // Had the cleanup branch below ever activated, both user data
            // stores would have been silently wiped (P-GOV-03). Legacy keys
            // ("sapfe-tags.v1", "sapfe.scanresults.v1") are kept in the
            // allow-list on purpose: unmatched extra entries cost nothing,
            // a missed entry destroys data.
            var KEEP = new RegExp(
                "^(" +
                // (a) user data — never wipe
                "sapfe-base\\.v1|sapfe-meta\\.v1|sapfe-meta-dataver\\.v1|sapfe-tags\\.v0815|sapfe-tags\\.v1" +
                "|sapfe-base-changelog\\.v1|sapfe-meta-changelog\\.v1|sapfe-tag-changelog\\.v1" +
                "|sapfe\\.scanresults\\.v2|sapfe\\.scanresults\\.v1|sapfe\\.scanconfig\\.v1" +
                // (b) preferences
                "|sapfe\\.scanprefs\\.v1" +
                "|sapfe-theme|sapfe-lang|sapfe_build_hash|sapfe_build_v1|cockpitLayout" +
                ")$"
            );
            Object.keys(localStorage).forEach(function(k){
                if (/^sapfe/i.test(k) && !KEEP.test(k)) localStorage.removeItem(k);
            });
            try { sessionStorage.clear(); } catch(e){}
        }
        if (cur) localStorage.setItem('sapfe_build_hash', cur);
    } catch(e){}
})();

/* === version guard: 移动端 webview 自修复缓存刷新 =====================
 * 托管用固定 URL 提供单文件 HTML，于是激进的移动端 webview（微信 / WorkBuddy
 * 预览壳 / iOS WKWebView）会死缓存旧 HTML 且从不重新校验——即便加了
 * http-equiv Cache-Control 的 meta 标签也没用（这些 shell 普遍不认）。
 * 同目录的 sapfe-version.txt（由 build.py 随版生成）携带「当前 build id」；
 * 启动时带时间戳拉它（永远绕过缓存），若与「本构建 id」不同，则重定向到带
 * 新 query 的 URL。query 变了 = 缓存键变了 = 强制重新拉最新 HTML。
 * 不依赖任何服务器 HTTP 头改动。修掉了「手机端永远是老版本、得导到 Edge」
 * 的问题；界面右上角的 #hash 徽标也让你一眼看出当前是哪个构建。
 * =================================================================== */
(function versionGuard(){
    try {
        var meta = document.querySelector('meta[name="build"]');
        var selfBid = meta ? meta.getAttribute("content")
                           : (typeof BUILD_HASH !== "undefined" ? BUILD_HASH : "");
        function has(b){ return (location.search || "").indexOf("_=" + b) !== -1; }
        fetch("sapfe-version.txt?_=" + Date.now(), {cache: "no-store"})
            .then(function(r){ return r.ok ? r.text() : Promise.reject(); })
            .then(function(t){
                var remote = (t || "").trim().split(/\s+/)[0];
                // 仅当 remote 形如构建哈希（纯 hex）才信任，避免静态服务器误把 HTML 当作
                // 版本文件导致 ?_=<!DOCTYPE 无限重定向（异常托管 / 测试环境）。
                if (/^[0-9a-f]{6,40}$/i.test(remote) && remote !== selfBid && !has(remote)) {
                    // 改变缓存键 -> 强制重新拉取最新 HTML（不再依赖旧缓存）
                    location.replace(location.pathname + "?_=" + encodeURIComponent(remote) + (location.hash || ""));
                }
            })
            .catch(function(){}); // 离线 / 文件缺失 -> 保持现状（绝不死循环）
    } catch(e){}
})();

/* === runtime base wiring ==============================================
 * Before 2026-08-11 there were three disconnected copies of "the data":
 *   - window.__SAPFE_META__  → what AppModel reads (Atlas / Cockpit)
 *   - window.SAPFE_META      → what Radar reads
 *   - MetaStore (localStorage) → written by importMeta(), read by nobody
 * So an import updated an in-memory array, Radar kept scanning the bundled
 * data, and a refresh threw the whole thing away.
 *
 * Now MetaStore is the single runtime source: it seeds itself from the
 * bundled SAPFE_META on first run, and both globals are backfilled from it.
 * Call this again after any import to re-point every consumer at once.
 * ===================================================================== */
window.applyBaseToRuntime = function applyBaseToRuntime() {
    try {
        if (!window.MetaStore) return (window.SAPFE_META || []).length;
        const rows = MetaStore.getMeta();
        if (!Array.isArray(rows) || !rows.length) return (window.SAPFE_META || []).length;
        window.SAPFE_META = rows;
        window.__SAPFE_META__ = rows;
        // Radar caches a derived view of the base; drop it or it keeps
        // scanning what was just replaced.
        if (window.invalidateRadarBaseline) window.invalidateRadarBaseline();
        return rows.length;
    } catch (e) {
        console.warn("[main] applyBaseToRuntime failed, keeping bundled base:", e);
        return (window.SAPFE_META || []).length;
    }
};

window.__SAPFE_META__ = SAPFE_META;

/**
 * 派生色注入（P2 派生体系接入点）。
 * design-tokens.css 中凡带 `-primary` 后缀的锚点 token（如 --c-grp-cloud-primary）
 * 为正色/母色，运行期由 ColorDerive 派生出结果色写入对应 token（去 -primary）。
 * 写法：锚点定义真源，JS 在渲染前算好注入，避免手写 HEX 散落（红线④）。
 * 新增派生色只需在 DERIVE_MAP 登记一项，无需改别处。
 */
function injectDerivedTokens() {
  if (!window.ColorDerive) return;
  var root = document.documentElement;
  var D = window.ColorDerive;
  // [锚点 token, 派生方法] —— 后续模块组/六要素直接加项即可
  var DERIVE_MAP = [
    ["--c-grp-cloud-primary", "frosted"],
    ["--c-el-os-primary", "business"],
    ["--c-el-md-primary", "business"],
    ["--c-el-td-primary", "business"],
    ["--c-el-bp-primary", "business"],
    ["--c-el-ip-primary", "business"],
    ["--c-el-ra-primary", "business"],   // 粉母色 #F472B6（同 AFS/RET）
    ["--c-grp-core-primary", "frosted"],
    ["--c-grp-finance-primary", "frosted"],
    ["--c-grp-logistics-primary", "frosted"],
    ["--c-grp-industry-primary", "frosted"],
    ["--c-el-br-primary", "frosted"],   // 棕母色 #8a653a（IBM Carbon Brown）-> 磨砂档，供 matrix/comparison 表头
    ["--c-scn-impact-in-primary", "frosted"],  // 正紫 #8B5CF6 -> 磨砂紫，Hub In 线
    ["--c-scan-note-primary", "frosted"]       // TW 黄正色 -> 磨砂黄，Notes/矩阵差异标记
  ];
  /* 赛博语义色总表（§C53）：全站颜色只走 ColorDerive.cyber(商务黑真源, tier) 一个函数。
     每项 [目标 token, 商务黑真源 token, 赛博亮度带]；输入只借商务黑真源的色相与语义归属，
     三档输出规则由赛博自定，与商务黑的 business / frosted 派生系数无关：
       bright = 主信号带（状态 / 模块 / 场景 / Label）
       mid    = 要素带（六要素）
       soft   = 结构带（模块组 / 表头棕 / 场景派生线）
     商务黑与素笺不注入，真源与内联派生值互不污染。 */
  var CYBER_MAP = [
    // 状态色 7（IBM 正色真源 → bright）
    ["--c-st-conflicted", "--c-st-conflicted", "bright"],
    ["--c-st-missing", "--c-st-missing", "bright"],
    ["--c-st-new", "--c-st-new", "bright"],
    ["--c-st-ok", "--c-st-ok", "bright"],
    ["--c-st-outdated", "--c-st-outdated", "bright"],
    ["--c-st-unmatched", "--c-st-unmatched", "bright"],
    ["--c-st-unscanned", "--c-st-unscanned", "bright"],
    // 模块色 23（TW 正色真源 → bright）
    ["--c-mod-afs", "--c-mod-afs", "bright"],
    ["--c-mod-arb", "--c-mod-arb", "bright"],
    ["--c-mod-co", "--c-mod-co", "bright"],
    ["--c-mod-cx", "--c-mod-cx", "bright"],
    ["--c-mod-ewm", "--c-mod-ewm", "bright"],
    ["--c-mod-fi", "--c-mod-fi", "bright"],
    ["--c-mod-fm", "--c-mod-fm", "bright"],
    ["--c-mod-fscm", "--c-mod-fscm", "bright"],
    ["--c-mod-gr", "--c-mod-gr", "bright"],
    ["--c-mod-gts", "--c-mod-gts", "bright"],
    ["--c-mod-ibp", "--c-mod-ibp", "bright"],
    ["--c-mod-im", "--c-mod-im", "bright"],
    ["--c-mod-mm", "--c-mod-mm", "bright"],
    ["--c-mod-plm", "--c-mod-plm", "bright"],
    ["--c-mod-pm", "--c-mod-pm", "bright"],
    ["--c-mod-pp", "--c-mod-pp", "bright"],
    ["--c-mod-ps", "--c-mod-ps", "bright"],
    ["--c-mod-qm", "--c-mod-qm", "bright"],
    ["--c-mod-re", "--c-mod-re", "bright"],
    ["--c-mod-ret", "--c-mod-ret", "bright"],
    ["--c-mod-sd", "--c-mod-sd", "bright"],
    ["--c-mod-tm", "--c-mod-tm", "bright"],
    ["--c-mod-tr", "--c-mod-tr", "bright"],
    // 场景色 5（TW 正色真源 → bright）
    ["--c-scn-comparison", "--c-scn-comparison", "bright"],
    ["--c-scn-create", "--c-scn-create", "bright"],
    ["--c-scn-diagnostic", "--c-scn-diagnostic", "bright"],
    ["--c-scn-impact", "--c-scn-impact", "bright"],
    ["--c-scn-process", "--c-scn-process", "bright"],
    // Label 4（商务黑 -primary 锚点 → bright）
    ["--c-lab-tcode", "--c-lab-tcode-primary", "bright"],
    ["--c-lab-table", "--c-lab-table-primary", "bright"],
    ["--c-lab-sub", "--c-lab-sub-primary", "bright"],
    ["--c-lab-cfg", "--c-lab-cfg-primary", "bright"],
    // 六要素 6（商务黑 -primary 锚点 → mid）
    ["--c-el-bp", "--c-el-bp-primary", "mid"],
    ["--c-el-ip", "--c-el-ip-primary", "mid"],
    ["--c-el-md", "--c-el-md-primary", "mid"],
    ["--c-el-os", "--c-el-os-primary", "mid"],
    ["--c-el-ra", "--c-el-ra-primary", "mid"],
    ["--c-el-td", "--c-el-td-primary", "mid"],
    // 模块组 5 + 表头棕 + 场景派生线（商务黑 -primary 锚点 → soft）
    ["--c-grp-cloud", "--c-grp-cloud-primary", "soft"],
    ["--c-grp-core", "--c-grp-core-primary", "soft"],
    ["--c-grp-finance", "--c-grp-finance-primary", "soft"],
    ["--c-grp-industry", "--c-grp-industry-primary", "soft"],
    ["--c-grp-logistics", "--c-grp-logistics-primary", "soft"],
    ["--c-el-br", "--c-el-br-primary", "soft"],
    ["--c-scn-impact-in", "--c-scn-impact-in-primary", "soft"],
    ["--c-scn-impact-frosted", "--c-scn-impact", "soft"]
  ];
  /* 素笺语义色总表：复用 CYBER_MAP 的 53 项映射，只按素笺纸底可读性换档位，
     避免维护第二份重复清单。ink=文字/Label/六要素，seal=状态/模块/场景实色，wash=结构。 */
  var SUJIAN_MAP = CYBER_MAP.map(function (row) {
    var t = row[0];
    var tier = /^--c-(st|mod)-/.test(t) || /^--c-scn-(process|create|diagnostic|impact|comparison)$/.test(t) ? "seal"
      : /^--c-lab-/.test(t) || /^--c-el-(bp|ip|md|os|ra|td)$/.test(t) ? "ink" : "wash";
    return [t, row[1], tier];
  });
  // 派生结果是内联样式，优先级高于 :root.light。切换主题前先清掉旧的内联派生值，
  // 再按当前生效的真源重算写入，避免浅色被深色派生色锁死（2026-12-23 浅色主题复用修复）。
  DERIVE_MAP.forEach(function (pair) {
    root.style.removeProperty(pair[0].replace("-primary", ""));
  });
  CYBER_MAP.forEach(function (row) { root.style.removeProperty(row[0]); });
  root.style.removeProperty("--c-scn-impact-frosted");
  /* §C74 表头 / Notes / Last Scan 例外色：商务黑枪色 #55616C（替代旧宽版灰 #384555，
     浅冷白字 CR 5.54）、素笺 GitHub 磨砂黄 #CBBE79（深墨字 CR 9.36），
     两主题走 --hdr-exception-* 固定例外色；赛博回归 §C72b 派生绿 #2d6251，
     由母色 #4EF5C0 经 ColorDerive.headerAccent(色, 3/2) 即时派生。 */
  root.style.removeProperty("--hdr-accent-bg");
  root.style.removeProperty("--hdr-accent-bg-deep");
  var hdrExc = getComputedStyle(root).getPropertyValue("--hdr-exception-bg").trim();
  var hdrExcDeep = getComputedStyle(root).getPropertyValue("--hdr-exception-bg-deep").trim();
  if (hdrExc) root.style.setProperty("--hdr-accent-bg", hdrExc);
  if (hdrExcDeep) root.style.setProperty("--hdr-accent-bg-deep", hdrExcDeep);
  if ((root.classList.contains("cyber") || root.classList.contains("hud")) && D.headerAccent) {
    var hdrSrc = getComputedStyle(root).getPropertyValue("--hdr-accent-src").trim();
    if (hdrSrc) {
      root.style.setProperty("--hdr-accent-bg", D.headerAccent(hdrSrc, 3));
      root.style.setProperty("--hdr-accent-bg-deep", D.headerAccent(hdrSrc, 2));
    }
  }
  if (root.classList.contains("light")) {
    /* 素笺：临时摘掉 light class 一次性采集商务黑 :root 真源（避免采到素笺自身覆写值
       造成二次派生），随后统一由 ColorDerive.sujian() 写入纸底达标色。 */
    root.classList.remove("light");
    var csBiz = getComputedStyle(root);
    var picksBiz = SUJIAN_MAP.map(function (row) {
      return [row[0], csBiz.getPropertyValue(row[1]).trim(), row[2]];
    });
    root.classList.add("light");
    picksBiz.forEach(function (row) {
      if (row[1]) root.style.setProperty(row[0], D.sujian(row[1], row[2]));
    });
    window.refreshModuleColors && window.refreshModuleColors();
    return;
  }
  DERIVE_MAP.forEach(function (pair) {
    var anchor = pair[0], method = pair[1];
    var primary = getComputedStyle(root).getPropertyValue(anchor).trim();
    if (!primary) return;
    var derived = D[method](primary);
    var target = anchor.replace("-primary", "");
    root.style.setProperty(target, derived);
  });
  // Hub In/Out 磨砂色：In 用 --c-el-br（frosted IBM Brown），Out 用 impact 正色派生
  var impactPrimary = getComputedStyle(root).getPropertyValue("--c-scn-impact").trim();
  if (impactPrimary) {
    root.style.setProperty("--c-scn-impact-frosted", D.frosted(impactPrimary));
  }
  /* 赛博语义色：先一次性采集全部商务黑真源，再统一写入，避免同批读写交叉二次派生。
     同步刷新模块色 JS 快照（S），供 IP 伙伴 pill / Canvas 走当前 --c-mod-*。 */
  if (root.classList.contains("cyber") || root.classList.contains("hud")) {
    var cs = getComputedStyle(root);
    var picks = CYBER_MAP.map(function (row) {
      return [row[0], cs.getPropertyValue(row[1]).trim(), row[2]];
    });
    picks.forEach(function (row) {
      if (row[1]) root.style.setProperty(row[0], D.cyber(row[1], row[2]));
    });
  }
  window.refreshModuleColors && window.refreshModuleColors();
}
window.injectDerivedTokens = injectDerivedTokens;

window.applyBaseToRuntime();
injectDerivedTokens();
const E = new AppModel,
    O = new AppView;
O.model = E;
const x = new AppController(E, O);
window.__SAPFE_MODEL__ = E;
window.__SAPFE_CONTROLLER__ = x;
window.__SAPFE_VIEW__ = O;
(async () => {
    try {
        await E.loadData();
        // Bug A fix (Cockpit v2 spec §5): seed the Radar scan store BEFORE the
        // first Cockpit render, so the homepage shows real "last Scan" data
        // instead of "No scan yet" (the seed only ran inside Radar³ render).
        if (window.RadarPanel && window.RadarPanel._preloadScan) window.RadarPanel._preloadScan();
        x.init(), x.switchView("cockpit"), O.hideLoading()
    } catch (F) {
        O.showError("Failed to load data: " + F.message)
    }
})();

    