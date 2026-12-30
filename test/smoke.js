/**
 * smoke.js — SAPfe 冒烟测试（Playwright）
 *
 * 依据 Handoff §4.2 的 16 项清单精神 + 当前 v0.8.6 实际实现编写。
 * 文档原清单部分断言基于旧 mock（Mock · Meta / 9999-12-31），当前版本已用
 * Demo 标识，故按「当前版本可跑通且能抓回归」原则调整，保留其覆盖意图：
 *   页面无报错 / 雷达渲染 / 进度条不截断 / diff 丢弃逻辑 / 手机布局无溢出。
 * 另补 B1-B4 修复路径回归，防止后续重构把已修 bug 带回来。
 *
 * 环境：走 http（内置静态服务），用沙箱 Chromium，不下载浏览器。
 * 运行：NODE_PATH=<全局node_modules> node test/smoke.js
 *       （npm run test 由 package.json 配置）
 */
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.dirname(__dirname);
const DIST = process.env.SMOKE_DIST || path.join(ROOT, 'dist');
const CHROME = process.env.CHROME || '/usr/bin/chromium';
const PORT = 8800 + Math.floor(Math.random() * 200);

const results = [];
function record(n, name, pass, detail) {
  results.push({ n, name, pass: !!pass, detail: detail || '' });
  console.log(`  ${pass ? 'PASS' : 'FAIL'}  ${n}. ${name}${detail ? ' — ' + detail : ''}`);
}

function startServer() {
  return new Promise((resolve) => {
    const types = { '.html': 'text/html', '.txt': 'text/plain', '.json': 'application/json' };
    const srv = http.createServer((req, res) => {
      let p = req.url.split('?')[0];
      if (p === '/') p = '/index.html';
      // 产品有版本自刷新逻辑会请求 sapfe-version.txt，测试服务需提供，避免无害 404 污染 error 断言
      if (p === '/sapfe-version.txt') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        const hash = (fs.readFileSync(path.join(DIST, 'index.html'), 'utf8').match(/name="build" content="([a-f0-9]{32})"/) || [])[1] || '';
        res.end(hash + '\n');
        return;
      }
      const fp = path.join(DIST, p);
      if (!fs.existsSync(fp)) { res.writeHead(404); res.end('404'); return; }
      res.writeHead(200, { 'Content-Type': types[path.extname(fp)] || 'application/octet-stream' });
      fs.createReadStream(fp).pipe(res);
    });
    srv.listen(PORT, '127.0.0.1', () => resolve(srv));
  });
}

async function newPage(browser, viewport) {
  const page = await browser.newPage({ viewport });
  const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errs.push('console.error: ' + m.text()); });
  await page.goto(`http://127.0.0.1:${PORT}/index.html`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(900);
  return { page, errs };
}

async function run() {
  const srv = await startServer();
  const browser = await chromium.launch({ headless: true, executablePath: CHROME, args: ['--no-sandbox'] });
  try {
    console.log('\n=== 桌面端 (1280x900) ===');
    const { page, errs } = await newPage(browser, { width: 1280, height: 900 });

    // 1. 页面加载无 JS 报错
    record(1, '桌面页面加载无 JS 报错', errs.length === 0, errs.slice(0, 2).join(' | '));

    // 2. 雷达区渲染（主页含 Last scan）
    let hasRadar = await page.evaluate(() => document.body.innerText.includes('Last scan'));
    record(2, '雷达区渲染 (Last scan)', hasRadar);

    // 3. 进度条 white-space / 文字完整（窄容器 560px）
    await page.setViewportSize({ width: 560, height: 900 });
    await page.waitForTimeout(200);
    const bar = await page.evaluate(() => {
      const e = document.querySelector('.ckp-sbar-seg');
      if (!e) return null;
      return { ws: getComputedStyle(e).whiteSpace, sw: e.scrollWidth, cw: e.clientWidth, txt: e.textContent.trim() };
    });
    record(5, '桌面进度条文字完整可见', bar && bar.sw <= bar.cw + 2, bar ? `ws=${bar.ws} sw=${bar.sw} cw=${bar.cw}` : '无进度条');
    await page.setViewportSize({ width: 1280, height: 900 });

    // 4. diff 丢弃逻辑（_diffScanToMeta 灌缺 module/element 条目）
    const diff = await page.evaluate(() => {
      const rp = window.RadarPanel;
      if (!rp || typeof rp._diffScanToMeta !== 'function') return { ok: false, why: 'no _diffScanToMeta' };
      const base = { tcode: 'T1', module: 'co', element: 'os', status: 'new' };
      const rows = [
        base,
        { ...base, module: '' },   // 缺 module
        { ...base, element: '' },  // 缺 element
        { ...base, module: '', element: '' } // 全缺
      ];
      const out = rp._diffScanToMeta(rows, {});
      const keys = Object.keys(out.findings || {});
      /* baseline 有 263 条时，反向循环会为未被本次扫描覆盖的 baseline 条目生成
         `id::module` 键（合理行为）；这里只统计来自本次输入 scan rows 的 finding。 */
      const normal = keys.filter(k => !k.startsWith('invalid:') && !k.includes('::'));
      const invalid = keys.filter(k => k.startsWith('invalid:'));
      // 只应保留 1 条正常 finding（new:co:os:）；缺 module/element 的 3 条不得泄漏成正常 finding
      return { ok: normal.length === 1 && invalid.length <= 1, normal: normal.length, invalid: invalid.length,
               unmatched: out.stats ? out.stats.unmatched : -1 };
    });
    record(7, '缺 module/element 条目被丢弃', diff.ok,
      `normal=${diff.normal} invalid=${diff.invalid} unmatched=${diff.unmatched}${diff.why ? ' ' + diff.why : ''}`);

    // 8. 正常条目仍被处理（雷达 Findings 有数）
    const findings = await page.evaluate(() => {
      // 主页格式为 "Findings\n5 · 37"
      const el = document.body.innerText.match(/Findings\s*\n?\s*\d+\s*·\s*(\d+)/);
      return el ? parseInt(el[1], 10) : 0;
    });
    record(8, '正常条目仍被处理 (findings>0)', findings > 0, `findings=${findings}`);

    // ===== 数据契约 + Radar 结构（重构前基线固化）=====
    console.log('\n=== 数据契约与 Radar 结构 ===');
    // 25. 数据条数契约：meta 263 / tags 5（产品数据与其它分离，初始化部分内嵌）
    const contract = await page.evaluate(() => ({
      meta: Array.isArray(window.__SAPFE_META__) ? window.__SAPFE_META__.length : -1,
      tags: (window.TagStore && typeof window.TagStore.getTags === 'function') ? window.TagStore.getTags().length : -1,
    }));
    record(25, '数据契约 meta=263 / tags=5', contract.meta === 263 && contract.tags === 5,
      `meta=${contract.meta} tags=${contract.tags}`);

    // 26. RadarPanel 关键函数就位
    const radarStruct = await page.evaluate(() => {
      const rp = window.RadarPanel;
      const need = ['render', 'showScanner', '_preloadScan', '_tallyFindings', '_diffScanToMeta'];
      return { ok: !!rp && need.every(k => typeof rp[k] === 'function'),
               have: rp ? need.filter(k => typeof rp[k] === 'function') : [] };
    });
    record(26, 'RadarPanel 关键函数就位', radarStruct.ok, `have=${radarStruct.have.length}/5`);

    // 27. 视图往返（cockpit→atlas→radar）无报错
    const roundTrip = await page.evaluate(() => {
      const c = window.__SAPFE_CONTROLLER__;
      c.switchView('radar'); c.switchView('cockpit'); c.switchView('atlas'); c.switchView('radar');
      return c.currentView;
    });
    record(27, '视图往返无报错', roundTrip === 'radar' && errs.length === 0, `view=${roundTrip}`);

    // 28. capturing guard：radar 下点空白不误开模块
    const guard = await page.evaluate(() => {
      const c = window.__SAPFE_CONTROLLER__; c.switchView('radar');
      const panel = document.getElementById('detailPanel');
      const before = panel.classList.contains('open');
      document.getElementById('radarView').dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
      return { before, after: panel.classList.contains('open'), view: c.currentView };
    });
    record(28, 'Radar 点击穿透守卫', !guard.after && guard.view === 'radar',
      `before=${guard.before} after=${guard.after} view=${guard.view}`);

    // 29. titleRadar 入口切到 radar
    await page.locator('#titleRadar').click();
    await page.waitForTimeout(150);
    const titleOk = await page.evaluate(() => window.__SAPFE_CONTROLLER__.currentView === 'radar');
    record(29, 'titleRadar 入口', titleOk, `view=${titleOk ? 'radar' : 'wrong'}`);

    // 30. Scanner 开关 + 关闭（rdrScanClose）
    const scanner = await page.evaluate(() => {
      const rp = window.RadarPanel; rp.showScanner();
      const ov = document.getElementById('scannerOverlay');
      const opened = !!(ov && ov.classList.contains('active'));
      const close = document.getElementById('rdrScanClose'); if (close) close.click();
      return { opened, closed: ov ? !ov.classList.contains('active') : false };
    });
    record(30, 'Scanner 开关正常', scanner.opened && scanner.closed,
      `opened=${scanner.opened} closed=${scanner.closed}`);

    // 32. 反复开关 scanner 不累积 document 拖动监听（阶段1修复）
    const leak = await page.evaluate(() => {
      const types = ['mousemove', 'mouseup', 'touchmove', 'touchend'];
      let net = 0;
      const oa = document.addEventListener.bind(document), or = document.removeEventListener.bind(document);
      document.addEventListener = function (t, ...r) { if (types.includes(t)) net++; return oa(t, ...r); };
      document.removeEventListener = function (t, ...r) { if (types.includes(t)) net--; return or(t, ...r); };
      const ns = [];
      for (let i = 0; i < 4; i++) { window.RadarPanel.showScanner(); ns.push(net); }
      document.addEventListener = oa; document.removeEventListener = or;
      const closeBtn = document.getElementById('rdrScanClose'); if (closeBtn) closeBtn.click();
      return ns;
    });
    record(32, '反复开关 Scanner 无监听累积',
      leak[1] === leak[2] && leak[2] === leak[3], `net=${leak.join(',')}`);

    // 31. ipList 回归：无基线生成路径不再引用未定义变量
    const ipListFix = await page.evaluate(() => {
      const rp = window.RadarPanel;
      const src = rp && typeof rp._llmGenerateForModules === 'function' ? rp._llmGenerateForModules.toString() : '';
      return { hasDef: /ipList\s*=/.test(src), hasRef: /\$\{ipList/.test(src) };
    });
    record(31, 'ipList 已定义 (无基线生成路径)', ipListFix.hasDef && ipListFix.hasRef,
      `def=${ipListFix.hasDef} ref=${ipListFix.hasRef}`);

    // 恢复视图到 cockpit，避免 radar 守卫挡住后续 B1-B4 的 handleModuleClick
    await page.evaluate(() => window.__SAPFE_CONTROLLER__.switchView('cockpit'));
    await page.waitForTimeout(150);

    // B1-B4 关键路径回归
    console.log('\n=== 关键路径回归 (B1-B4) ===');
    // B4: IP hover 蓝框
    await page.evaluate(() => { const c = window.__SAPFE_CONTROLLER__; c.handleModuleClick('co'); c.switchSection('ip'); });
    await page.waitForTimeout(400);
    await page.mouse.move(2, 2); await page.waitForTimeout(120);
    const hover = await page.evaluate(async () => {
      const card = document.querySelector('.ip-detail-area .item-card');
      if (!card) return { ok: false, why: 'no ip card' };
      const before = getComputedStyle(card).borderColor;
      return { ok: true, before, card };
    });
    let b4ok = false, b4detail = hover.why || '';
    if (hover.ok) {
      const card = page.locator('.ip-detail-area .item-card').first();
      await card.hover(); await page.waitForTimeout(180);
      const after = await card.evaluate((el) => getComputedStyle(el).borderColor);
      b4ok = after !== hover.before;
      b4detail = `${hover.before} -> ${after}`;
    }
    record(17, 'B4 IP hover 蓝框回归', b4ok, b4detail);

    // B1: PP→RA→COGI 宽版→回退布局
    await page.evaluate(() => { const c = window.__SAPFE_CONTROLLER__; c.handleModuleClick('pp'); c.switchSection('ra'); c._openWideCodex('cogi'); });
    await page.waitForTimeout(400);
    await page.locator('#panelBackBtn').click(); await page.waitForTimeout(400);
    const b1 = await page.evaluate(() => {
      const s = document.getElementById('sectionContent');
      const st = document.getElementById('sectionTabs');
      return {
        cls: s.className, display: getComputedStyle(s).display,
        tabs: st ? st.querySelectorAll('.section-tab').length : 0,
        tabsDisplay: st ? st.style.display : 'missing',
        activeSection: st ? (st.querySelector('.section-tab.active')?.dataset.elem || '') : ''
      };
    });
    record(18, 'B1 回退布局无残留 + 六要素标签栏恢复',
      b1.display === 'block' && !b1.cls.includes('wide') && b1.tabs === 6 && b1.tabsDisplay !== 'none' && b1.activeSection === 'ra',
      `cls=${b1.cls} display=${b1.display} tabs=${b1.tabs} active=${b1.activeSection}`);

    // B2: 宽版→切标准面板清 wide
    await page.evaluate(() => { const c = window.__SAPFE_CONTROLLER__; c._openWideCodex('cogi'); c.handleModuleClick('co'); c.switchSection('os'); });
    await page.waitForTimeout(400);
    const b2 = await page.evaluate(() => document.getElementById('detailPanel').className);
    record(19, 'B2 标准面板无 wide 残留', !b2.includes('wide'), `class=${b2}`);

    // B3: 点 logo 关面板
    await page.evaluate(() => window.__SAPFE_CONTROLLER__.handleModuleClick('fi'));
    await page.waitForTimeout(300);
    await page.locator('#logoIcon').click(); await page.waitForTimeout(300);
    const b3 = await page.evaluate(() => ({ view: window.__SAPFE_CONTROLLER__.currentView, open: document.getElementById('detailPanel').classList.contains('open') }));
    record(20, 'B3 点 SAPFE 图标关面板', b3.view === 'cockpit' && !b3.open, `view=${b3.view} open=${b3.open}`);

    // 33. resetToBundle 复位回到 263 条（阶段3 修复）
    const reset = await page.evaluate(() => {
      const r = window.MetaStore.resetToBundle();
      return { total: r && r.total, after: window.MetaStore.getMeta().length };
    });
    record(33, 'resetToBundle 复位回 263 条', reset.total === 263 && reset.after === 263,
      `total=${reset.total} after=${reset.after}`);

    // 34. ENH 条目：SMOD/SE18 用统一 T-code 蓝标签，真实对象名保持普通文字，说明在下方
    await page.evaluate(() => { const c = window.__SAPFE_CONTROLLER__; c.switchView('cockpit'); c.handleModuleClick('co'); c.switchSection('md'); });
    await page.waitForTimeout(250);
    await page.evaluate(() => { document.querySelectorAll('.tag-config').forEach(x => { if (x.dataset.itemName === 'Cost Center') x.click(); }); });
    await page.waitForTimeout(250);
    const enhBadge = await page.evaluate(() => {
      const sec = document.getElementById('sectionContent');
      const chips = Array.from(sec.querySelectorAll('.tag-tcode')).map(x => x.textContent.trim());
      const titles = Array.from(sec.querySelectorAll('.config-enh-item-title')).map(x => x.textContent.trim());
      return {
        chips,
        hasSMOD: chips.includes('SMOD'),
        namePlain: titles.some(t => t.includes('COOMKS01')),
        descCount: sec.querySelectorAll('.enh-desc').length,
        noTypeClass: sec.querySelectorAll('.tag-type').length === 0
      };
    });
    record(34, 'ENH: SMOD 用 T-code 蓝标签 + 名称普通文字 + 说明在下方',
      enhBadge.hasSMOD && enhBadge.namePlain && enhBadge.descCount > 0 && enhBadge.noTypeClass,
      `chips=${JSON.stringify(enhBadge.chips)} namePlain=${enhBadge.namePlain} desc=${enhBadge.descCount}`);

    // 35. Merge 导入基于内置 263 条基线（种子快照为空导致 merge 只剩导入份的回归）
    const mergeSeed = await page.evaluate(async () => {
      const c = window.__SAPFE_CONTROLLER__;
      window.MetaStore.resetToBundle();
      c._reloadFromBase();
      const before = window.MetaStore.getMeta().length;
      const payload = JSON.stringify([{ id: '__smoke_merge_entry__', module: 'zz', element: 'os', name: 'Smoke Merge Entry' }]);
      const prevStrat = c._loaderStrategy;
      c._loaderStrategy = 'merge';
      await c._handleJSONImport(payload, 'data');
      const after = window.MetaStore.getMeta().length;
      c._loaderStrategy = 'replace'; // 导入流程默认策略，测后复原
      window.MetaStore.resetToBundle();
      c._reloadFromBase();
      return { before, after, final: window.MetaStore.getMeta().length, prevStrat };
    });
    record(35, 'Merge 合并基于内置基线 (263→264)',
      mergeSeed.before === 263 && mergeSeed.after === 264 && mergeSeed.final === 263,
      `before=${mergeSeed.before} after=${mergeSeed.after} final=${mergeSeed.final}`);

    // 36. CFG/ENH 均为 0 时两段各占一半（不再挤成 19px）
    const cfgZero = await page.evaluate(() => {
      const m = window.__SAPFE_MODEL__;
      const keep = m.rawData;
      m.rawData = [{ module: 'zz', element: 'os', cfg: [], enh: [] }];
      const sp = m.getConfigSplit();
      m.rawData = keep;
      return sp;
    });
    record(36, 'CFG/ENH 为 0 时各占一半',
      cfgZero.configPct === 50 && cfgZero.enhPct === 50,
      `cfgPct=${cfgZero.configPct} enhPct=${cfgZero.enhPct}`);

    // 37. 导入的 Meta 跨构建保留：模拟下一次发布（build hash 变化）后首次打开，dataver 被清理也不能把用户导入清回 263
    await page.evaluate(async () => {
      const c = window.__SAPFE_CONTROLLER__;
      window.MetaStore.resetToBundle();
      c._reloadFromBase();
      const payload = JSON.stringify([{ id: '__smoke_persist_entry__', module: 'zz', element: 'os', name: 'Smoke Persist Entry' }]);
      const prev = c._loaderStrategy;
      c._loaderStrategy = 'merge';
      await c._handleJSONImport(payload, 'data');
      c._loaderStrategy = prev;
      localStorage.setItem('sapfe_build_hash', 'deadbeefdeadbeefdeadbeefdeadbeef');
    });
    await page.waitForTimeout(200);
    await page.reload({ waitUntil: 'networkidle' });
    await page.waitForTimeout(400);
    const persistMeta = await page.evaluate(() => {
      const rows = window.MetaStore.getMeta();
      const r = { n: rows.length, has: rows.some(e => e.id === '__smoke_persist_entry__'), dataver: localStorage.getItem('sapfe-meta-dataver.v1') };
      window.MetaStore.resetToBundle();
      const c = window.__SAPFE_CONTROLLER__;
      c._reloadFromBase && c._reloadFromBase();
      return r;
    });
    record(37, '导入 Meta 跨构建保留 (264→换构建刷新仍 264)',
      persistMeta.n === 264 && persistMeta.has, `n=${persistMeta.n} has=${persistMeta.has} dataver=${persistMeta.dataver}`);

    // 38. Tag 折叠 "+N" 必须跟最后一张卡片同一行：宽屏下 Tag 变多 / 名字变长时，
    //     最后一行余宽不足会把 +N 挤到下一行（再被 max-height/overflow 裁掉）。这里模拟 1440 宽屏。
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.waitForTimeout(120);
    const tagMore = await page.evaluate(() => {
      const c = window.__SAPFE_CONTROLLER__;
      c.switchView('cockpit');
      const g = document.querySelector('.ckp-tag-chips');
      if (!g || !c.view) return { ok: false, reason: 'no-group' };
      let html = '';
      for (let i = 0; i < 90; i++) {
        html += '<div class="ckp-chip" style="--tc:#60a5fa"><span class="ckp-chip-txt"><b>Scenario Tag ' + String.fromCharCode(65 + i % 26) + i + '</b><small>MM · SD · FI</small></span></div>';
      }
      g.innerHTML = html;
      c.view._afterCockpitRender(g.parentElement);
      const more = g.querySelector('.ckp-tag-more');
      const chips = g.querySelectorAll('.ckp-chip');
      const last = chips[chips.length - 1];
      if (!more || !last) return { ok: false, reason: more ? 'no-chip' : 'no-more' };
      const mr = more.getBoundingClientRect(), lr = last.getBoundingClientRect(), gr = g.getBoundingClientRect();
      const out = {
        ok: Math.abs(mr.top - lr.top) < 2 && mr.bottom <= gr.bottom + 1,
        more: more.textContent, kept: chips.length,
        dTop: Math.round(mr.top - lr.top), mrBottom: Math.round(mr.bottom), grBottom: Math.round(gr.bottom),
      };
      c.view.renderCockpit(c.model);
      return out;
    });
    record(38, 'Tag 折叠 +N 与最后一张卡片同一行（不另起一行）', tagMore.ok,
      tagMore.ok ? `more=${tagMore.more} kept=${tagMore.kept} dTop=${tagMore.dTop}` : (tagMore.reason || `more=${tagMore.more} dTop=${tagMore.dTop} bottom=${tagMore.mrBottom}/${tagMore.grBottom}`));
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.waitForTimeout(120);

    // 39. Data Health : Attention 恒为 3:2（小屏与宽屏同比例，宽屏下 Attention 不再反超）
    const topRatio = () => page.evaluate(() => {
      const c = window.__SAPFE_CONTROLLER__;
      c.switchView('cockpit');
      const dh = document.querySelector('.ckp-datahealth').getBoundingClientRect().width;
      const at = document.querySelector('.ckp-attention').getBoundingClientRect().width;
      return { dh: Math.round(dh), at: Math.round(at), ratio: +(dh / at).toFixed(2) };
    });
    const ratio1280 = await topRatio();
    await page.setViewportSize({ width: 1600, height: 900 });
    await page.waitForTimeout(120);
    const ratio1600 = await topRatio();
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.waitForTimeout(120);
    const ratioOk = Math.abs(ratio1280.ratio - 1.5) <= 0.05 && Math.abs(ratio1600.ratio - 1.5) <= 0.05;
    record(39, 'Data Health : Attention 恒为 3:2（1280 与 1600 同比例）', ratioOk,
      `1280=${ratio1280.dh}:${ratio1280.at}(${ratio1280.ratio}) 1600=${ratio1600.dh}:${ratio1600.at}(${ratio1600.ratio})`);

    // 40. Atlas Graph 连线全部实线（不再用虚线表示弱关联），强弱改由粗细/明暗区分，底部提示同步说明
    const graphSolid = await page.evaluate(async () => {
      const c = window.__SAPFE_CONTROLLER__;
      let dashCalls = 0;
      const proto = CanvasRenderingContext2D.prototype;
      const orig = proto.setLineDash;
      proto.setLineDash = function (arr) { if (arr && arr.length) dashCalls++; return orig.call(this, arr); };
      c._toggleAtlasGraph('obsidian');
      await new Promise(r => setTimeout(r, 400));
      const hint = (document.querySelector('.atlas-graph-hint') || {}).textContent || '';
      const mode = c.atlasViewMode;
      c._toggleAtlasGraph('cards');
      proto.setLineDash = orig;
      return { dashCalls, hasHint: /thicker/i.test(hint), mode, hintTail: hint.slice(-60) };
    });
    record(40, 'Atlas Graph 连线全实线，强弱靠粗细/明暗', graphSolid.dashCalls === 0 && graphSolid.hasHint && graphSolid.mode === 'graph',
      `dashCalls=${graphSolid.dashCalls} mode=${graphSolid.mode} hint…${graphSolid.hintTail}`);

    // 41. Graph 入场生长动画：刚进入时进度在 0~1 之间，约 1 秒后到达 1（纯绘制层，不改交互）
    const graphIntro = await page.evaluate(async () => {
      const c = window.__SAPFE_CONTROLLER__;
      c._toggleAtlasGraph('obsidian');
      await new Promise(r => setTimeout(r, 220));
      const canvas = document.getElementById('atlasGraphCanvas');
      const early = canvas.__engine ? canvas.__engine.intro : -1;
      await new Promise(r => setTimeout(r, 900));
      const late = canvas.__engine ? canvas.__engine.intro : -1;
      c._toggleAtlasGraph('cards');
      return { early, late };
    });
    record(41, 'Graph 入场生长动画（进度渐进到位）', graphIntro.early > 0 && graphIntro.early < 1 && graphIntro.late === 1,
      `early=${graphIntro.early} late=${graphIntro.late}`);

    // 42. 集成点数字只在 Atlas 模块图悬停时出现（场景图数据恒为 1，关闭），且不做全显示
    await page.evaluate(() => window.__SAPFE_CONTROLLER__._toggleAtlasGraph('obsidian'));
    await page.waitForTimeout(1000);
    const badge = await page.evaluate(() => {
      const cv = document.getElementById('atlasGraphCanvas'), e = cv.__engine;
      const deg = {};
      e.edges.forEach(ed => { if (ed.count > 0) { deg[ed.a] = (deg[ed.a] || 0) + 1; deg[ed.b] = (deg[ed.b] || 0) + 1; } });
      const target = e.nodes.find(nd => deg[nd.id] > 0) || e.nodes[0];
      const sp = e.world2screen(target), r = cv.getBoundingClientRect();
      return { x: r.left + sp.x, y: r.top + sp.y, show: e.showEdgeCount, idle: e.edgeBadges };
    });
    await page.mouse.move(badge.x, badge.y);
    await page.waitForTimeout(160);
    const badgeHover = await page.evaluate(() => document.getElementById('atlasGraphCanvas').__engine.edgeBadges);
    await page.evaluate(() => window.__SAPFE_CONTROLLER__._toggleAtlasGraph('cards'));
    // 场景图（Tag Store）引擎开关必须为关
    await page.evaluate(() => window.__SAPFE_CONTROLLER__._handleAllTags('graph'));
    await page.waitForTimeout(500);
    const scnShow = await page.evaluate(() => {
      const cv = document.getElementById('scnGraphCanvas');
      return cv && cv.__engine ? cv.__engine.showEdgeCount : null;
    });
    await page.evaluate(() => window.__SAPFE_CONTROLLER__.closePanel && window.__SAPFE_CONTROLLER__.closePanel());
    record(42, '集成点数字仅 Atlas 模块图悬停显示（场景图关闭）', badge.show === true && badge.idle === 0 && badgeHover > 0 && scnShow === false,
      `atlasShow=${badge.show} idle=${badge.idle} hoverBadges=${badgeHover} scnShow=${scnShow}`);

    // 44. 六要素页签改胶囊（方案 A）：方卡→胶囊，去底部彩条，彩色字+灰数字（颜色保留、低一级衬托 Module/Tag）
    // 胶囊契约属商务黑基线；赛博默认下 .ckp-el-card 刻意切角为 3px 方卡，故临时切商务黑测、测完恢复
    const capsule = await page.evaluate(() => {
      const c = window.__SAPFE_CONTROLLER__;
      const root = document.documentElement;
      const prevTheme = root.className;
      root.classList.remove('light', 'cyber', 'hud');
      c.switchView('cockpit');
      const out = {};
      for (const sel of ['.ckp-el-card', '.ckp-elbar']) {
        const els = [...document.querySelectorAll(sel)];
        if (!els.length) { out[sel] = { missing: true }; continue; }
        const el = els[0];
        const cs = getComputedStyle(el);
        const after = getComputedStyle(el, '::after');
        const r = parseFloat(cs.borderRadius) || 0;
        const h = el.getBoundingClientRect().height;
        const widths = els.map(e => Math.round(e.getBoundingClientRect().width));
        const spans = el.querySelectorAll('span');
        const nmColor = spans[0] ? getComputedStyle(spans[0]).color : '';
        const vColor = spans[1] ? getComputedStyle(spans[1]).color : '';
        const vAlign = spans[1] ? getComputedStyle(spans[1]).textAlign : '';
        out[sel] = {
          pill: r >= h / 2 - 1,
          noBar: after.content === 'none',
          colored: !!nmColor && nmColor !== vColor,
          equalWidth: widths.every(w => w === widths[0]) && widths[0] >= 60,
          numRight: vAlign === 'right',
          r: Math.round(r), h: Math.round(h), after: after.content, nm: nmColor, v: vColor, widths, vAlign
        };
      }
      root.className = prevTheme;
      return out;
    });
    const capOk = ['ckp-el-card', 'ckp-elbar'].every(k => {
      const o = capsule['.'+k];
      return o && !o.missing && o.pill && o.noBar && o.colored && o.equalWidth && o.numRight;
    });
    record(44, '六要素胶囊等宽（缩写左/数字右对齐预留3位，配色不变）', capOk,
      ['ckp-el-card', 'ckp-elbar'].map(k => { const o=capsule['.'+k]||{}; return `${k}:r=${o.r}/${o.h} eqW=${o.equalWidth} numRight=${o.numRight} w=${o.widths?.[0]}`; }).join(' | '));

    // 45. 主键含 element：263 条零冲突，7 组 BP/TD 各自可被索引到
    const keyCheck = await page.evaluate(() => {
      const rp = window.RadarPanel;
      const B = rp && typeof rp._B === 'function' ? rp._B() : null;
      if (!B) return { ok: false, why: 'no baseline' };
      const bp = B._emap.get('purchase-order::mm::bp');
      const td = B._emap.get('purchase-order::mm::td');
      return {
        dup: B._dupKeys.length, size: B._emap.size, total: B.entries.length,
        bpOk: !!bp && bp.element === 'bp' && (bp.tcode || []).includes('ME21N'),
        tdOk: !!td && td.element === 'td' && (td.tcode || []).includes('ME23N'),
        distinct: !!bp && !!td && bp.uuid !== td.uuid
      };
    });
    record(45, '主键含 element：263 条零冲突，BP/TD 均可索引',
      keyCheck.dup === 0 && keyCheck.size === 263 && keyCheck.bpOk && keyCheck.tdOk && keyCheck.distinct,
      `dup=${keyCheck.dup} size=${keyCheck.size} bp=${keyCheck.bpOk} td=${keyCheck.tdOk}`);

    // 46. MetaStore 回写按 id+module+element 定位 BP 行，不碰 TD 行
    const metaRoute = await page.evaluate(() => {
      const c = window.__SAPFE_CONTROLLER__;
      window.MetaStore.resetToBundle(); c._reloadFromBase();
      const r = window.MetaStore.updateEntryField('purchase-order', 'mm', 'bp', 'notes', '__smoke_bp__', { source: 'manual' });
      const rows = window.MetaStore.getMeta().filter(x => x.id === 'purchase-order' && x.module === 'mm');
      const bp = rows.find(x => x.element === 'bp');
      const td = rows.find(x => x.element === 'td');
      const bkeyDistinct = window.BKEY({ id: 'purchase-order', module: 'mm', element: 'bp' })
        !== window.BKEY({ id: 'purchase-order', module: 'mm', element: 'td' });
      window.MetaStore.resetToBundle(); c._reloadFromBase();
      return { ok: r && r.ok, bp: bp && bp.notes, td: td && td.notes, bkeyDistinct };
    });
    record(46, '回写按 element 定位：accept BP 不写进 TD',
      metaRoute.ok === true && metaRoute.bp === '__smoke_bp__' && metaRoute.td !== '__smoke_bp__' && metaRoute.bkeyDistinct,
      `ok=${metaRoute.ok} bp=${metaRoute.bp} td=${metaRoute.td}`);

    // 47. 旧键（裸 id / id::module）读入时升级为 id::module::element，合成键与未知键保持原样
    const mig = await page.evaluate(() => {
      const st = RadarScanStore;
      const prevCache = st._resCache, prevLs = localStorage.getItem(st.KEY_RES), prevName = window.name;
      const sample = {
        _keys: 'id::module',
        findings: {
          'purchase-order::mm': { status: 'new' },            // 7 组撞车键 → 旧 _emap 留下的是 TD
          'material': { status: 'new' },                      // 裸 id 跨模块歧义 → 丢弃
          'operating-concern': { status: 'new' },             // 裸 id 唯一 → co::os
          'new:co:os:x': { status: 'new' },                   // 合成键 → 不变
          'ret-promotion-management::ret': { status: 'new' }, // Mock/未知键 → 不变
        },
        runs: [{ entryIds: ['purchase-order::mm', 'operating-concern'] }],
      };
      let out;
      try { out = st._migrateFindingKeys(JSON.parse(JSON.stringify(sample))); }
      finally {
        st._resCache = prevCache;
        if (prevLs == null) localStorage.removeItem(st.KEY_RES); else localStorage.setItem(st.KEY_RES, prevLs);
        window.name = prevName;
      }
      return { keys: Object.keys(out.findings), entryIds: out.runs[0].entryIds, flag: out._keys };
    });
    const migOk = mig.keys.includes('purchase-order::mm::td')
      && mig.keys.includes('operating-concern::co::os')
      && !mig.keys.includes('material')
      && mig.keys.includes('new:co:os:x')
      && mig.keys.includes('ret-promotion-management::ret')
      && mig.entryIds.includes('purchase-order::mm::td')
      && mig.entryIds.includes('operating-concern::co::os');
    record(47, '旧 findings 键升级：id::module→id::module::element（撞车键落 TD，歧义裸 id 丢弃）',
      migOk, `keys=${mig.keys.join(',')} entryIds=${mig.entryIds.join(',')}`);

    // 48. 场景 Tag 分组归类线（2026-12-21 恢复）：左侧3px类型色竖条 + 水平渐变淡带 + 顶部1px inset细线；无外投影
    const tagDefog = await page.evaluate(() => {
      const el = document.querySelector('.ckp-tag-chips');
      if (!el) return { missing: true };
      const cs = getComputedStyle(el);
      return {
        hasGradient: cs.backgroundImage.includes('gradient'),
        hasInsetShadow: cs.boxShadow.includes('inset'),
        noOuterShadow: !/\b0px 2px 6px\b/.test(cs.boxShadow),
        bar: cs.borderLeftWidth, barColor: cs.borderLeftColor
      };
    });
    const defogOk = !tagDefog.missing && tagDefog.hasGradient && tagDefog.hasInsetShadow
      && tagDefog.noOuterShadow && parseFloat(tagDefog.bar) === 3;
    record(48, '场景 Tag 分组归类线（左侧3px竖条+渐变淡带+顶部细线，无外投影）', defogOk,
      `gradient=${tagDefog.hasGradient} inset=${tagDefog.hasInsetShadow} noOuter=${tagDefog.noOuterShadow} bar=${tagDefog.bar}`);

    // 49. Alt 快捷键：Alt+S 搜索 / Alt+A Atlas / Alt+R 雷达区+Scanner / Alt+C 回主页 / Alt+T 主题循环 / Alt+L Loader
    await page.evaluate(() => {
      const c = window.__SAPFE_CONTROLLER__;
      c._applyTheme('cyber');
      c.switchView('cockpit');
      if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    });
    await page.waitForTimeout(200);
    await page.keyboard.press('Alt+s');
    const hkS = await page.evaluate(() => document.activeElement && document.activeElement.id);
    await page.evaluate(() => document.activeElement && document.activeElement.blur && document.activeElement.blur());
    await page.keyboard.press('Alt+a');
    await page.waitForTimeout(200);
    const hkA1 = await page.evaluate(() => ({ view: window.__SAPFE_CONTROLLER__.currentView, expanded: document.getElementById('categoryGroup').classList.contains('atlas-expanded') }));
    await page.keyboard.press('Alt+a');
    await page.waitForTimeout(150);
    const hkA2 = await page.evaluate(() => document.getElementById('categoryGroup').classList.contains('atlas-collapsed'));
    await page.keyboard.press('Alt+r');
    await page.waitForTimeout(300);
    const hkR = await page.evaluate(() => ({
      view: window.__SAPFE_CONTROLLER__.currentView,
      scanner: document.getElementById('scannerOverlay').classList.contains('active')
    }));
    await page.evaluate(() => { const x = document.getElementById('rdrScanClose'); if (x) x.click(); });
    await page.keyboard.press('Alt+c');
    await page.waitForTimeout(250);
    const hkC = await page.evaluate(() => window.__SAPFE_CONTROLLER__.currentView);
    await page.keyboard.press('Alt+t');
    const hkT1 = await page.evaluate(() => document.documentElement.className);
    await page.keyboard.press('Alt+t');
    const hkT2 = await page.evaluate(() => document.documentElement.className);
    await page.keyboard.press('Alt+t');
    const hkT3 = await page.evaluate(() => document.documentElement.className);
    await page.keyboard.press('Alt+l');
    await page.waitForTimeout(250);
    const hkL = await page.evaluate(() => document.getElementById('loaderOverlay').classList.contains('active'));
    await page.evaluate(() => window.__SAPFE_CONTROLLER__.view.hideLoader());
    const hkOk = hkS === 'globalSearchInput' && hkA1.view === 'atlas' && hkA1.expanded && hkA2
      && hkR.view === 'radar' && hkR.scanner && hkC === 'cockpit' && hkT1 === '' && hkT2 === 'light' && hkT3 === 'cyber hud' && hkL;
    record(49, 'Alt 快捷键：S 搜索 / A Atlas / R 雷达区+打开 Scanner / C 回主页 / T 主题循环 / L Loader', hkOk,
      `S=${hkS} A=${hkA1.view}/${hkA1.expanded}/${hkA2} R=${hkR.view}/${hkR.scanner} C=${hkC} T=${hkT1 || 'dark'}→${hkT2 || 'dark'}→${hkT3 || 'dark'} L=${hkL}`);

    // 50. 全站悬停不加 3px 左竖条（主页模块卡/场景卡、Atlas 模块卡、Codex 条目卡）
    //     竖线留给 BP Level 1/2 等语义；Atlas 模块卡与主页同套内晕；六要素选中 box-shadow 全去（无内环、无底绿线）
    await page.evaluate(() => {
      const c = window.__SAPFE_CONTROLLER__;
      c._applyTheme('cyber');
      c.switchView('cockpit');
    });
    await page.waitForTimeout(400);
    const hoverBox = async (sel) => {
      await page.locator(sel).first().hover();
      await page.waitForTimeout(280);
      return await page.evaluate((s) => {
        const es = [...document.querySelectorAll(s)];
        const e = es.find(x => x.matches(':hover')) || es[0];
        if (!e) return null;
        const cs = getComputedStyle(e);
        return { sh: cs.boxShadow, fl: cs.filter };
      }, sel);
    };
    const capH = await hoverBox('.ckp-cap');
    const chipH = await hoverBox('.ckp-chip');
    const noBar = (o) => !!o && !/3px 0px 0px 0px inset/.test(o.sh || '');
    const capOk50 = noBar(capH) && (capH.fl.match(/drop-shadow/g) || []).length === 3;
    const chipOk50 = noBar(chipH) && (chipH.fl.match(/drop-shadow/g) || []).length === 3;
    await page.evaluate(() => { document.getElementById('atlasLabel').click(); });
    await page.waitForTimeout(800);
    const mcH = await hoverBox('.module-card');
    const mcOk50 = noBar(mcH) && /28px -4px inset/.test(mcH.sh || '') && (mcH.fl.match(/drop-shadow/g) || []).length === 3;
    await page.evaluate(() => {
      const c = window.__SAPFE_CONTROLLER__;
      c.switchView('cockpit');
      c.handleModuleClick('co');
    });
    await page.waitForTimeout(400);
    const tabChk = await page.evaluate(() => {
      const e = document.querySelector('.detail-panel .section-tab.active[data-elem]');
      return e ? getComputedStyle(e).boxShadow : null;
    });
    const tabOk50 = tabChk === 'none';
    const itemH = await hoverBox('.detail-panel .item-card');
    const itemOk50 = noBar(itemH);
    record(50, '全站悬停无左竖条 + Atlas 卡内晕同主页 + 六要素选中无框线光影', capOk50 && chipOk50 && mcOk50 && tabOk50 && itemOk50,
      `bar cap=${noBar(capH)} chip=${noBar(chipH)} card=${noBar(mcH)} item=${noBar(itemH)} cardInset=${/28px -4px inset/.test((mcH || {}).sh || '')} tab=${(tabChk || '').slice(0, 48)}`);

    // 51. ESC 关闭浮层（Codex 标准/宽版 + Scanner + Loader）+ F3 回退
    await page.evaluate(() => {
      const c = window.__SAPFE_CONTROLLER__;
      c.switchView('atlas');
      c.handleModuleClick('fi');
      if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    });
    const f3Start = await page.evaluate(() => ({ open: document.getElementById('detailPanel').classList.contains('open'), stack: window.__SAPFE_CONTROLLER__.panelStack.length }));
    await page.keyboard.press('F3');
    const f3Empty = await page.evaluate(() => ({ open: document.getElementById('detailPanel').classList.contains('open'), stack: window.__SAPFE_CONTROLLER__.panelStack.length }));
    await page.evaluate(() => {
      const c = window.__SAPFE_CONTROLLER__;
      c.handleModuleClick('fi');
      c._pushPanelState();
      c.view.renderDrillDown('CFG', '', 'esc-f3-test');
    });
    const f3Before = await page.evaluate(() => ({ stack: window.__SAPFE_CONTROLLER__.panelStack.length, drill: !!document.querySelector('#sectionContent .config-enh-container') }));
    await page.keyboard.press('F3');
    const f3After = await page.evaluate(() => ({ open: document.getElementById('detailPanel').classList.contains('open'), stack: window.__SAPFE_CONTROLLER__.panelStack.length, drill: !!document.querySelector('#sectionContent .config-enh-container') }));
    await page.keyboard.press('Escape');
    const escPanel = await page.evaluate(() => document.getElementById('detailPanel').classList.contains('open'));
    await page.keyboard.press('Alt+l');
    await page.waitForTimeout(150);
    const loaderBefore = await page.evaluate(() => document.getElementById('loaderOverlay').classList.contains('active'));
    await page.keyboard.press('Escape');
    const loaderAfter = await page.evaluate(() => document.getElementById('loaderOverlay').classList.contains('active'));
    await page.evaluate(() => window.RadarPanel.showScanner());
    const scannerBefore = await page.evaluate(() => document.getElementById('scannerOverlay').classList.contains('active'));
    await page.keyboard.press('Escape');
    const scannerAfter = await page.evaluate(() => document.getElementById('scannerOverlay').classList.contains('active'));
    const escF3Ok = f3Start.open && f3Start.stack === 0 && !f3Empty.open && f3Empty.stack === 0
      && f3Before.stack === 1 && f3Before.drill && f3After.open && f3After.stack === 0 && !f3After.drill
      && !escPanel && loaderBefore && !loaderAfter && scannerBefore && !scannerAfter;
    record(51, 'ESC 关闭 Codex/Scanner/Loader + F3 回退（栈空则关闭）', escF3Ok,
      `F3 stack0=${f3Start.open}→${f3Empty.open} back=${f3Before.stack}/${f3Before.drill}→${f3After.open}/${f3After.stack}/${!f3After.drill} ESC panel=${escPanel} loader=${loaderBefore}→${loaderAfter} scanner=${scannerBefore}→${scannerAfter}`);

    // 52. 赛博状态条：实色状态正色 + 不透明暗缝底 + 深字（§C64）
    await page.evaluate(() => {
      const c = window.__SAPFE_CONTROLLER__;
      c._applyTheme('cyber');
      c.switchView('cockpit');
    });
    await page.waitForTimeout(200);
    const sbar = await page.evaluate(() => {
      const seg = document.querySelector('.ckp-sbar-seg');
      const txt = document.querySelector('.ckp-sbar-txt');
      const bar = document.querySelector('.ckp-sbar');
      if (!seg || !txt || !bar) return null;
      const cs = getComputedStyle(seg), ts = getComputedStyle(txt), bs = getComputedStyle(bar);
      const rgb = (ts.color.match(/[\d.]+/g) || []).map(Number);
      const lum = rgb.length >= 3 ? (0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]) : 0;
      return {
        lum,
        noTopBar: !/0px 3px 0px 0px/.test(cs.boxShadow),
        gap: bs.gap,
        noBox: !/0px 0px 0px 1px.*inset/.test(cs.boxShadow),
        noStripe: !/repeating-linear-gradient/.test(getComputedStyle(seg, '::after').backgroundImage),
        solidSeg: cs.backgroundImage === 'none' && !/[\d.]+\s*\/\s*0\./.test(cs.backgroundColor),
        solidBar: bs.backgroundColor === 'rgb(3, 8, 7)'
      };
    });
    record(52, '赛博状态条：暗缝分段 + 实色状态正色 + 深字（不透明、无方框无斜线）',
      !!sbar && sbar.lum < 40 && sbar.noTopBar && sbar.gap === '2px' &&
      sbar.noBox && sbar.noStripe && sbar.solidSeg && sbar.solidBar,
      sbar ? `lum=${Math.round(sbar.lum)} gap=${sbar.gap} noBox=${sbar.noBox} noStripe=${sbar.noStripe} noTopBar=${sbar.noTopBar} solid=${sbar.solidSeg}/${sbar.solidBar}` : '无状态条');

    await page.evaluate(() => {
      const c = window.__SAPFE_CONTROLLER__;
      c._applyTheme('cyber');
      c.switchView('cockpit');
      c.handleModuleClick('fi');
      c.view.renderDrillDown('CFG', '', 'cfg-enh-verify');
    });
    const cfgEnh = await page.evaluate(() => {
      const home = document.querySelector('.ckp-cfg-seg.cfg');
      const std = document.querySelector('.detail-panel .config-enh-label');
      // §C58 起：梯形描边与半透明底由 ::before / ::after 双层梯形承担（含两条斜边线）
      const cs = e => e ? {
        bg: getComputedStyle(e, '::after').backgroundImage,
        edge: getComputedStyle(e, '::before').background,
        clip: getComputedStyle(e, '::before').clipPath,
        mask: getComputedStyle(e, '::before').maskComposite,
        color: getComputedStyle(e).color
      } : null;
      const h = cs(home), s = cs(std);
      const lum = c => { const v = (c.match(/[\d.]+/g) || []).map(Number); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
      return {
        corner: getComputedStyle(document.documentElement).getPropertyValue('--c-cornerstone').trim(), hc: h && h.color, sc: s && s.color,
        same: !!h && !!s && h.bg === s.bg && h.edge === s.edge && h.color === s.color,
        bright: !!h && !!s && lum(h.color) > 200 && lum(s.color) > 200,
        // §C85 梯形底改实色两档渐变 + 斜边补齐，§C79 撤矩形 mask 环（maskComposite 由 exclude → add）
        translucent: !!h && /linear-gradient\(/.test(h.bg) && /color\(srgb/.test(h.bg),
        outlined: !!h && /0\.55\)/.test(h.edge) && /polygon/.test(h.clip) && h.mask === 'add' && s.mask === h.mask
      };
    });
    record(53, '赛博两基石：主页 Meta Stats 与标准 Codex 统一（斜边实色渐变底 + 亮描边 + 亮白字）',
      cfgEnh.corner.toUpperCase() === '#FFD166' && cfgEnh.same && cfgEnh.bright && cfgEnh.translucent && cfgEnh.outlined,
      `corner=${cfgEnh.corner} same=${cfgEnh.same} bright=${cfgEnh.bright} translucent=${cfgEnh.translucent} outlined=${cfgEnh.outlined} home=${cfgEnh.hc} std=${cfgEnh.sc}`);

    await page.evaluate(() => {
      const c = window.__SAPFE_CONTROLLER__;
      c.closePanel(); c._applyTheme('cyber'); c.switchView('cockpit');
    });
    const elCockpit = await page.evaluate(() => ({
      card: document.querySelector('.ckp-el-card') && getComputedStyle(document.querySelector('.ckp-el-card')).borderRadius,
      bar: document.querySelector('.ckp-elbar') && getComputedStyle(document.querySelector('.ckp-elbar')).borderRadius
    }));
    await page.evaluate(() => window.__SAPFE_CONTROLLER__.switchView('radar'));
    const elRadar = await page.evaluate(() => document.querySelector('.rdr-echip') && getComputedStyle(document.querySelector('.rdr-echip')).borderRadius);
    await page.evaluate(() => window.__SAPFE_CONTROLLER__.switchView('cockpit'));
    record(54, '赛博六要素统一胶囊：Cockpit / Meta Stats / Radar Scan 共用 --radius-pill',
      elCockpit.card === '999px' && elCockpit.bar === '999px' && elRadar === '999px',
      `card=${elCockpit.card} bar=${elCockpit.bar} rdr=${elRadar}`);

    // 55. 赛博 Label：直角 0px + 语义色由 ColorDerive.cyber() 从商务黑锚点派生
    const label = await page.evaluate(() => {
      const c = window.__SAPFE_CONTROLLER__, r = document.documentElement;
      c.closePanel(); c._applyTheme('cyber'); c.switchView('cockpit');
      c.handleModuleClick('co'); c.switchSection('md');
      const chips = Array.from(document.querySelectorAll('#sectionContent .tag-tcode'));
      const chip = chips[0] && getComputedStyle(chips[0]);
      const cs = getComputedStyle(r), D = window.ColorDerive;
      const derived = ['tcode', 'table', 'sub', 'cfg'].every(k =>
        cs.getPropertyValue('--c-lab-' + k + '-primary').trim() &&
        cs.getPropertyValue('--c-lab-' + k).trim().toUpperCase() ===
          D.cyber(cs.getPropertyValue('--c-lab-' + k + '-primary').trim()).toUpperCase());
      return {
        derived, muted: cs.getPropertyValue('--text-muted').trim(),
        radius: chip && chip.borderRadius, shadow: chip && chip.textShadow,
        tcode: cs.getPropertyValue('--c-lab-tcode').trim(),
        primary: cs.getPropertyValue('--c-lab-tcode-primary').trim()
      };
    });
    await page.evaluate(() => window.__SAPFE_CONTROLLER__._applyTheme('dark'));
    const labelDark = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--c-lab-tcode').trim());
    record(55, '赛博 Label：直角 0px + 商务黑锚点经 cyber() 派生（主题切换可逆）',
      label.derived && label.radius === '0px' && label.shadow === 'none' &&
      label.muted === '#8F9794' && labelDark.toUpperCase() === label.primary.toUpperCase(),
      `derived=${label.derived} radius=${label.radius} shadow=${label.shadow} muted=${label.muted} cyber=${label.tcode} biz=${labelDark}`);

    // 56. §C53 全量语义色：状态/模块/场景/Label/六要素/模块组统一走 cyber(真源, tier)
    const derive = await page.evaluate(() => {
      const c = window.__SAPFE_CONTROLLER__, r = document.documentElement, D = window.ColorDerive;
      const rows = [
        ['--c-st-new', '--c-st-new', 'bright'],
        ['--c-st-ok', '--c-st-ok', 'bright'],
        ['--c-st-unscanned', '--c-st-unscanned', 'bright'],
        ['--c-mod-fi', '--c-mod-fi', 'bright'],
        ['--c-scn-process', '--c-scn-process', 'bright'],
        ['--c-lab-tcode', '--c-lab-tcode-primary', 'bright'],
        ['--c-el-os', '--c-el-os-primary', 'mid'],
        ['--c-el-md', '--c-el-md-primary', 'mid'],
        ['--c-grp-core', '--c-grp-core-primary', 'soft'],
        ['--c-grp-finance', '--c-grp-finance-primary', 'soft']
      ];
      // 先在商务黑下采集真源快照，再切赛博比对结果（避免源/目标同名时读到已派生值）
      c._applyTheme('dark');
      const dark = getComputedStyle(r);
      const src = {};
      rows.forEach(([t, s]) => { src[t] = dark.getPropertyValue(s).trim(); });
      const darkSrc = src['--c-st-new'].toUpperCase();
      c._applyTheme('cyber'); c.switchView('cockpit');
      const cs = getComputedStyle(r);
      const bad = rows.filter(([t, s, tier]) =>
        cs.getPropertyValue(t).trim().toUpperCase() !==
        D.cyber(src[t], tier).toUpperCase())
        .map(([t, s, tier]) => `${t}:got=${cs.getPropertyValue(t).trim()} src=${src[t]} want=${D.cyber(src[t], tier)}`);
      const ok = bad.length === 0;
      const sts = ['unmatched', 'new', 'missing', 'conflicted', 'outdated', 'ok', 'unscanned']
        .map(k => cs.getPropertyValue('--c-st-' + k).trim().toUpperCase());
      const distinct = new Set(sts).size === 7;
      const tierSplit = cs.getPropertyValue('--c-el-os').trim().toUpperCase() !==
                        cs.getPropertyValue('--c-mod-fi').trim().toUpperCase();
      const bizNew = cs.getPropertyValue('--c-st-new').trim().toUpperCase();
      c._applyTheme('dark');
      const darkNew = getComputedStyle(r).getPropertyValue('--c-st-new').trim().toUpperCase();
      c._applyTheme('cyber');
      return { ok, bad, distinct, tierSplit, reversible: darkSrc === '#FA4D56' && darkNew === darkSrc && bizNew !== darkSrc,
               stNew: bizNew, elOs: cs.getPropertyValue('--c-el-os').trim(),
               modFi: cs.getPropertyValue('--c-mod-fi').trim() };
    });
    await page.evaluate(() => window.__SAPFE_CONTROLLER__._applyTheme('dark'));
    record(56, '赛博全量语义色：单一 cyber(真源, 亮度带) 派生 + 三档不重合 + 切换可逆',
      derive.ok && derive.distinct && derive.tierSplit && derive.reversible,
      `ok=${derive.ok} bad=${derive.bad.join(' | ')} distinct=${derive.distinct} tierSplit=${derive.tierSplit} rev=${derive.reversible}`);

    // §C56 模块/场景卡圆角与静态边框回商务黑基线
    const cards = await page.evaluate(async () => {
      const c = window.__SAPFE_CONTROLLER__, r = document.documentElement;
      const wait = () => new Promise(res => setTimeout(res, 450));
      c._applyTheme('cyber'); c.switchView('cockpit'); await wait();
      const cap = getComputedStyle(document.querySelector('.ckp-cap'));
      const chip = getComputedStyle(document.querySelector('.ckp-chip'));
      c.switchView('atlas'); await wait();
      const mc = getComputedStyle(document.querySelector('.module-card'));
      const pick = (cs) => ({
        radius: cs.borderRadius, clip: cs.clipPath, top: cs.borderTopColor, right: cs.borderRightColor,
        bottom: cs.borderBottomColor, left: cs.borderLeftColor, shadow: cs.boxShadow
      });
      const out = { cap: pick(cap), chip: pick(chip), mc: pick(mc) };
      const neutral = cs => [cs.right, cs.bottom, cs.left].every(v => v === 'rgb(46, 57, 69)');
      out.ok = [out.cap, out.chip, out.mc].every(v => v.radius === '0px' && v.clip === 'none' && neutral(v)) &&
        out.cap.top !== 'rgb(46, 57, 69)' && out.mc.top !== 'rgb(46, 57, 69)' &&
        !/rgba\(78, 245, 192, 0\.26\)/.test(out.mc.shadow) &&
        !/rgba\(78, 245, 192, 0\.10\)/.test(out.cap.shadow);
      c._applyTheme('dark'); await wait();
      const darkMc = document.querySelector('.module-card');
      out.reversible = darkMc && getComputedStyle(darkMc).borderRadius === '6px';
      c._applyTheme('cyber');
      return out;
    });
    await page.evaluate(() => window.__SAPFE_CONTROLLER__._applyTheme('dark'));
    record(57, '赛博模块/场景卡：3 处真直角 0px + 静态边框回商务黑中性（无青描边、顶彩条仍为模块色）',
      cards.ok && cards.reversible,
      `ok=${cards.ok} rev=${cards.reversible} cap=${cards.cap.radius}/${cards.cap.right} chip=${cards.chip.radius}/${cards.chip.right} mc=${cards.mc.radius}/${cards.mc.right} shadow=${cards.mc.shadow}`);

    // §C57 相关模块三边本模块色回基线 + dimmed .50
    const linkState = await page.evaluate(async () => {
      const c = window.__SAPFE_CONTROLLER__;
      const wait = () => new Promise(r => setTimeout(r, 350));
      // 用与产品 CSS 完全相同的表达式（含 var()）即时求期望值，避免 Chromium 对
      // 字面量与 var() 的 color-mix 序列化格式不同（oklab vs color(srgb)）造成误报。
      const expectNow = () => {
        const d = document.createElement('div');
        d.style.color = `color-mix(in srgb, var(--c-mod-pp) 50%, transparent)`;
        document.body.appendChild(d);
        const v = getComputedStyle(d).color;
        d.remove();
        return v;
      };
      const snap = async (theme) => {
        c._applyTheme(theme); c.switchView('atlas');
        document.querySelector('.module-card.module-fi').click();
        await wait();
        const rel = document.querySelector('.module-card.related');
        const dim = document.querySelector('.module-card.dimmed');
        return {
          relBorder: getComputedStyle(rel).borderLeftColor,
          relWidth: getComputedStyle(rel).borderLeftWidth,
          dimOpacity: getComputedStyle(dim).opacity,
          expect: expectNow()
        };
      };
      const dark = await snap('dark');
      const cyber = await snap('cyber');
      return { dark, cyber };
    });
    await page.evaluate(() => window.__SAPFE_CONTROLLER__._applyTheme('dark'));
    record(58, 'Atlas 选中联动：相关模块三边显示本模块色（赛博由派生色 50% 生成）+ dimmed .50',
      linkState.dark.relBorder === linkState.dark.expect &&
      linkState.cyber.relBorder === linkState.cyber.expect &&
      linkState.cyber.relWidth === linkState.dark.relWidth &&
      linkState.cyber.dimOpacity === '0.5' && linkState.dark.dimOpacity === '0.5',
      `dark=${linkState.dark.relBorder} cyber=${linkState.cyber.relBorder} expectCyber=${linkState.cyber.expect} w=${linkState.cyber.relWidth} dim=${linkState.cyber.dimOpacity}`);

    // §C59 六要素无外框统一 + 两基石 hover 梯形不变方
    const elsSame = await page.evaluate(() => {
      const c = window.__SAPFE_CONTROLLER__;
      c._applyTheme('cyber'); c.switchView('cockpit');
      const a = document.querySelector('.ckp-el-card'), b = document.querySelector('.ckp-elbar');
      const sa = getComputedStyle(a), sb = getComputedStyle(b);
      return { shadowA: sa.boxShadow, shadowB: sb.boxShadow, bgA: sa.backgroundColor, bgB: sb.backgroundColor,
               same: sa.boxShadow === sb.boxShadow && sa.backgroundColor === sb.backgroundColor && sa.boxShadow === 'none' };
    });
    await page.evaluate(() => {
      const c = window.__SAPFE_CONTROLLER__;
      c.handleModuleClick('fi'); c.view.renderDrillDown('CFG', '', 'cfg-enh-hover-verify');
      const host = document.querySelector('.detail-panel');
      const tag = document.createElement('span');
      tag.className = 'tag-config'; tag.id = 'cfg-hover-probe';
      tag.textContent = 'CFG'; host.appendChild(tag);
    });
    await page.hover('#cfg-hover-probe');
    const hoverShape = await page.evaluate(() => {
      const e = document.querySelector('#cfg-hover-probe');
      const cs = getComputedStyle(e), after = getComputedStyle(e, '::after');
      return { hostBg: cs.backgroundImage, hostBgc: cs.backgroundColor, afterBg: after.backgroundImage,
               afterClip: after.clipPath, color: cs.color,
               ok: cs.backgroundImage === 'none' && cs.backgroundColor === 'rgba(0, 0, 0, 0)' &&
                   /polygon/.test(after.clipPath) && /255, 209, 102|1 0\.819608 0\.4/.test(after.background) };
    });
    await page.evaluate(() => { window.__SAPFE_CONTROLLER__.closePanel(); window.__SAPFE_CONTROLLER__._applyTheme('dark'); });
    record(59, '赛博六要素胶囊统一无外框 + 两基石 hover 梯形点亮不变方',
      elsSame.same && hoverShape.ok,
      `elsSame=${elsSame.same} shadow=${elsSame.shadowA} hostBg=${hoverShape.hostBg}/${hoverShape.hostBgc} afterClip=${hoverShape.afterClip} afterBg=${hoverShape.afterBg}`);

    // §C61 顶栏 Atlas/Radar/Grid-Graph：实底高对比 + 商务黑同构逻辑 + 真直角
    const topbar = await page.evaluate(async () => {
      const c = window.__SAPFE_CONTROLLER__, r = document.documentElement;
      const settle = () => new Promise(res => setTimeout(res, 260));
      c.closePanel(); c._applyTheme('cyber'); c.switchView('cockpit'); await settle();
      document.getElementById('atlasLabel').click(); await settle();
      const grp = document.getElementById('categoryGroup');
      const gs = getComputedStyle(grp);
      const sub = getComputedStyle(grp.querySelector('.subnav-item'));
      const thumb = getComputedStyle(document.querySelector('.atlas-view-switch .avs-thumb'));
      const btn = getComputedStyle(document.querySelector('.atlas-view-switch .avs-btn.active'));
      const atlas = {
        bg: gs.backgroundColor, fg: gs.color, radius: gs.borderRadius,
        subFg: sub.color, subRadius: sub.borderRadius,
        labelRadius: getComputedStyle(document.getElementById('atlasLabel')).borderRadius,
        thumbBg: thumb.backgroundColor, thumbRadius: thumb.borderRadius,
        btnFg: btn.color, btnRadius: btn.borderRadius,
        expanded: grp.classList.contains('atlas-expanded')
      };
      document.getElementById('titleRadar').click(); await settle();
      const rad = document.getElementById('titleRadar'), rs = getComputedStyle(rad);
      const radar = { bg: rs.backgroundColor, fg: rs.color, radius: rs.borderRadius };
      c._applyTheme('dark');
      return { atlas, radar, onHighlight: getComputedStyle(r).getPropertyValue('--on-highlight').trim() };
    });
    await page.evaluate(() => window.__SAPFE_CONTROLLER__._applyTheme('dark'));
    const topOk = topbar.atlas.expanded &&
      topbar.atlas.bg === 'rgb(78, 245, 192)' && topbar.radar.bg === 'rgb(78, 245, 192)' &&
      topbar.atlas.fg === 'rgb(4, 18, 13)' && topbar.radar.fg === 'rgb(4, 18, 13)' &&
      topbar.atlas.subFg !== 'rgb(216, 255, 241)' &&
      topbar.atlas.thumbBg === 'rgb(34, 224, 232)' &&
      [topbar.atlas.radius, topbar.atlas.labelRadius, topbar.atlas.subRadius,
       topbar.atlas.thumbRadius, topbar.atlas.btnRadius, topbar.radar.radius].every(v => v === '0px');
    record(60, '赛博顶栏：Atlas/Radar 实底高对比同构 + Grid/Graph 滑块独立 + 真直角',
      topOk,
      `atlas=${topbar.atlas.bg}/${topbar.atlas.fg}/${topbar.atlas.radius} radar=${topbar.radar.bg}/${topbar.radar.fg} thumb=${topbar.atlas.thumbBg} btnFg=${topbar.atlas.btnFg} subFg=${topbar.atlas.subFg}`);

    // §C61 soft 档降饱和 + 暗字收进达标 token
    const soft = await page.evaluate(async () => {
      const c = window.__SAPFE_CONTROLLER__, r = document.documentElement, D = window.ColorDerive;
      const settle = () => new Promise(res => setTimeout(res, 520));
      const hsl = (hex) => {
        const x = hex.replace('#', '');
        const R = parseInt(x.substr(0, 2), 16) / 255, G = parseInt(x.substr(2, 2), 16) / 255, B = parseInt(x.substr(4, 2), 16) / 255;
        const mx = Math.max(R, G, B), mn = Math.min(R, G, B), l = (mx + mn) / 2;
        return { l, s: mx === mn ? 0 : (l > .5 ? (mx - mn) / (2 - mx - mn) : (mx - mn) / (mx + mn)) };
      };
      c._applyTheme('dark');
      const cs = getComputedStyle(r);
      const src = ['--c-grp-core-primary', '--c-grp-finance-primary', '--c-grp-industry-primary']
        .map(t => cs.getPropertyValue(t).trim());
      c._applyTheme('cyber'); c.switchView('cockpit'); await settle();
      const s2 = getComputedStyle(r);
      const biz = src.map(D.frosted), cyb = src.map(x => D.cyber(x, 'soft'));
      const derived = ['--c-grp-core', '--c-grp-finance'].every((t, i) =>
        s2.getPropertyValue(t).trim().toUpperCase() === cyb[i].toUpperCase());
      const sat = biz.map((v, i) => [hsl(v).s, hsl(cyb[i]).s, hsl(cyb[i]).l]);
      const muted = getComputedStyle(r).getPropertyValue('--text-muted').trim();
      const secondary = getComputedStyle(r).getPropertyValue('--text-secondary').trim();
      const rgb = (hex) => {
        const x = hex.replace('#', '');
        return `rgb(${parseInt(x.substr(0,2),16)}, ${parseInt(x.substr(2,2),16)}, ${parseInt(x.substr(4,2),16)})`;
      };
      const colors = ['.title-mode:not(.active)', '.ckp-dh-lbl', '.subnav-item:not(.active)']
        .map(sel => { const e = document.querySelector(sel); return e ? getComputedStyle(e).color : null; })
        .filter(Boolean);
      // WCAG 相对亮度：暗底 #0B0F14 上 ≥0.20 即对比度 ≥4.5，旧 #4E7568 约 0.16 不达标
      const lum = (v) => {
        const nums = (v.match(/[\d.]+/g) || []).slice(0, 3).map(Number);
        const lin = nums.map(x => { const t = x / 255; return t <= .03928 ? t / 12.92 : Math.pow((t + .055) / 1.055, 2.4); });
        return .2126 * lin[0] + .7152 * lin[1] + .0722 * lin[2];
      };
      const okColors = colors.every(v => lum(v) >= .20);
      c._applyTheme('dark');
      return {
        sat, okColors, colors, derived,
        okSat: sat.every(([b, s, l]) => s <= Math.max(b * 1.35, .05) && l <= .60)
      };
    });
    await page.evaluate(() => window.__SAPFE_CONTROLLER__._applyTheme('dark'));
    const cybCss = fs.readFileSync(path.join(ROOT, 'src/css/style_2_theme.css'), 'utf8');
    const noHardcode = !/color:#4E7568!important|color:#6F9E90!important/.test(cybCss);
    record(61, '赛博模块组 soft 降饱和不抢主信号 + 暗字收进达标 token',
      soft.okSat && soft.okColors && soft.derived && noHardcode,
      `sat=${soft.sat.map(v => v.map(x => (x * 100).toFixed(0)).join('/')).join(' ')} colors=${soft.colors.join(',')} derived=${soft.derived}`);

    // §C62 全站直角：小方角清零，仅留胶囊与梯形
    const geom = await page.evaluate(async () => {
      const c = window.__SAPFE_CONTROLLER__, r = document.documentElement;
      const wait = () => new Promise(res => setTimeout(res, 450));
      const isZero = (v) => /^0(px|%)?$/.test(v);
      const isPill = (v) => /999px|50%/.test(v);
      const scan = () => {
        const bad = [];
        for (const e of document.querySelectorAll('*')) {
          const s = getComputedStyle(e);
          if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity === 0) continue;
          const box = e.getBoundingClientRect();
          if (box.width < 2 || box.height < 2) continue;
          const v = s.borderRadius;
          if (!isZero(v) && !isPill(v)) bad.push(`${e.tagName.toLowerCase()}.${String(e.className || '').trim().replace(/\s+/g, '.')}=${v}`);
        }
        return bad;
      };
      c.closePanel(); c._applyTheme('cyber'); c.switchView('cockpit'); await wait();
      const bad = scan();
      const sm = getComputedStyle(r).getPropertyValue('--radius-sm').trim();
      const pillOk = ['.ckp-el-card', '.ckp-elbar'].every(sel => {
        const e = document.querySelector(sel); return e && isPill(getComputedStyle(e).borderRadius);
      });
      const trap = document.querySelector('.ckp-cfg-seg.cfg');
      const trapClip = trap && getComputedStyle(trap, '::before').clipPath;
      document.getElementById('atlasLabel').click(); await wait();
      bad.push(...scan());
      document.querySelector('.module-card.module-fi') && document.querySelector('.module-card.module-fi').click(); await wait();
      bad.push(...scan());
      c.closePanel(); document.getElementById('titleRadar').click(); await wait();
      bad.push(...scan());
      c._applyTheme('dark'); await wait();
      const darkSm = getComputedStyle(r).getPropertyValue('--radius-sm').trim();
      const darkSbar = document.querySelector('.ckp-sbar');
      const darkSbarR = darkSbar && getComputedStyle(darkSbar).borderRadius;
      return {
        bad: [...new Set(bad)], sm, pillOk, darkSm, darkSbarR,
        trapOk: !!trapClip && trapClip !== 'none'
      };
    });
    const codexTrapCss = /\.config-enh-label::before[\s\S]{0,260}clip-path:var\(--ckp-shape-tag\)/.test(cybCss);
    record(62, '赛博全站直角收口：小方角清零，仅留胶囊与两基石梯形（切主题可逆）',
      geom.bad.length === 0 && geom.sm === '0' && geom.pillOk && geom.trapOk && codexTrapCss &&
      geom.darkSm === '6px' && geom.darkSbarR === '6px',
      `sm=${geom.sm} darkSm=${geom.darkSm} darkSbar=${geom.darkSbarR} bad=${geom.bad.slice(0, 4).join(',') || 'none'} pill=${geom.pillOk} trap=${geom.trapOk} codexTrap=${codexTrapCss}`);

    // §C63 凸起层次恢复（模块/场景 vs 条目两类）+ Atlas 展开图标可见 + 健康环不动
    const lift = await page.evaluate(async () => {
      const c = window.__SAPFE_CONTROLLER__, r = document.documentElement;
      const settle = () => new Promise(res => setTimeout(res, 480));
      const lum = (v) => {
        if (/^#[0-9a-f]{6}$/i.test(v)) v = `${parseInt(v.substr(1,2),16)}, ${parseInt(v.substr(3,2),16)}, ${parseInt(v.substr(5,2),16)}`;
        const nums = (v.match(/[\d.]+/g) || []).slice(0, 3).map(Number);
        if (nums.length < 3) return 0;
        const lin = nums.map(x => { const t = x / 255; return t <= .03928 ? t / 12.92 : Math.pow((t + .055) / 1.055, 2.4); });
        return .2126 * lin[0] + .7152 * lin[1] + .0722 * lin[2];
      };
      c.closePanel(); c._applyTheme('cyber'); c.switchView('cockpit'); await settle();
      const cs = getComputedStyle(r);
      const cardBg = cs.getPropertyValue('--cyber-card-bg').trim();
      const entryBg = cs.getPropertyValue('--scn-entry-bg').trim();
      const entryShadow = cs.getPropertyValue('--scn-entry-shadow').trim();
      const panelLum = lum(cs.getPropertyValue('--bg-card').trim());
      // getComputedStyle 返回 live 对象，必须在切回 dark 前即时取值快照
      const cap = getComputedStyle(document.querySelector('.ckp-cap'));
      const chip = getComputedStyle(document.querySelector('.ckp-chip'));
      const donut = getComputedStyle(document.querySelector('.ckp-donut'));
      const capBg = cap.backgroundColor, capShadow = cap.boxShadow;
      const chipBg = chip.backgroundColor, chipShadow = chip.boxShadow;
      const donutOk = donut.opacity === '1' && donut.filter === 'none';
      document.getElementById('atlasLabel').click(); await settle();
      const mc = getComputedStyle(document.querySelector('.module-card'));
      const mcBg = mc.backgroundColor, mcShadow = mc.boxShadow;
      const icons = [...document.querySelectorAll('#categoryGroup .subnav-item svg')]
        .map(svg => ({ fg: getComputedStyle(svg.parentElement).color, stroke: getComputedStyle(svg).stroke }));
      c._applyTheme('dark');
      return {
        cardBg, entryBg, entryShadow, panelLum, capBg,
        cardLum: lum(capBg), chipLum: lum(chipBg), mcLum: lum(mcBg),
        entryLum: lum(entryBg), cardTokensLum: lum(cardBg),
        capShadow, chipShadow, mcShadow,
        icons, donutOk
      };
    });
    const iconOk = lift.icons.length === 4 && lift.icons.every(v => v.stroke === v.fg && v.stroke === 'rgb(78, 245, 192)');
    const entryRuleOk = /§C63[\s\S]*?--scn-entry-bg\)!important[\s\S]*?--scn-entry-shadow\)!important/.test(cybCss);
    // §C68 凸起回商务黑/7d 口径：主页模块/场景、Atlas 模块、条目安静态一律
    // 「黑影 + 白色 8% 顶高光」，不靠绿、无青内晕/光晕；顶条模块本色、三边中性不变。
    const glowOk = /rgba\(255, 255, 255, 0\.08\) 0px 1px 0px 0px inset/.test(lift.capShadow) &&
      /rgba\(0, 0, 0, 0\.5\) 0px 4px 12px/.test(lift.capShadow) &&
      !/0px -1[26]px|rgba\(78, 245, 192, 0\.(1|3|55|42)\)/.test(lift.capShadow) &&
      lift.chipShadow === lift.capShadow && lift.mcShadow === lift.capShadow &&
      lift.entryShadow === '0 2px 6px rgba(0,0,0,.45), inset 0 1px 0 rgba(255,255,255,.08)';
    // 悬停主字同档：主页模块卡与场景卡都用 #FFFFFF，不出现青绿/蓝色主字
    await page.evaluate(() => { window.__SAPFE_CONTROLLER__._applyTheme('cyber'); window.__SAPFE_CONTROLLER__.switchView('cockpit'); });
    await page.waitForTimeout(320);
    await page.locator('.ckp-cap').first().hover(); await page.waitForTimeout(260);
    const capHoverColor = await page.evaluate(() => getComputedStyle(document.querySelector('.ckp-cap-ab')).color);
    await page.locator('.ckp-chip').first().hover(); await page.waitForTimeout(260);
    const chipHoverColor = await page.evaluate(() => getComputedStyle(document.querySelector('.ckp-chip-txt b')).color);
    await page.mouse.move(0, 0); await page.waitForTimeout(180);
    await page.evaluate(() => window.__SAPFE_CONTROLLER__._applyTheme('dark'));
    const hoverTxtOk = capHoverColor === 'rgb(255, 255, 255)' && chipHoverColor === 'rgb(255, 255, 255)';
    // §C70b 拆档：三类卡（中性黑）与条目（绿底）各自比面板亮一档、互不压黑，不强制谁更亮
    const liftOk = lift.cardLum > lift.panelLum + 0.008 && lift.cardLum < 0.030 &&
      lift.chipLum === lift.cardLum && lift.mcLum === lift.cardLum &&
      lift.entryLum > lift.panelLum + 0.008 && lift.entryLum < 0.035 &&
      lift.entryBg !== lift.cardBg && Math.abs(lift.entryLum - lift.cardLum) > 0.001 && glowOk && hoverTxtOk;
    record(63, '赛博白顶高光凸起：不靠绿/无安静态光晕 + 三类卡与条目拆档底差 + 悬停白字统一 + Atlas 图标可见 + 健康环状态正色',
      liftOk && iconOk && entryRuleOk && lift.donutOk,
      `panel=${lift.panelLum.toFixed(3)} card=${lift.cardLum.toFixed(3)} entry=${lift.entryLum.toFixed(3)} capBg=${lift.capBg} noGlow=${glowOk} hover=${capHoverColor}/${chipHoverColor} icons=${lift.icons.map(v => v.stroke).join(',')} entryRule=${entryRuleOk}`);

    // §C64 状态条实色还原 + Last Scan 凸起对齐条目级
    const c64 = await page.evaluate(async () => {
      const c = window.__SAPFE_CONTROLLER__, r = document.documentElement;
      const settle = () => new Promise(res => setTimeout(res, 420));
      c.closePanel(); c._applyTheme('cyber'); c.switchView('cockpit'); await settle();
      // 注意 getComputedStyle 返回活对象，必须在切回 dark 前把值快照成字符串
      const b = getComputedStyle(document.querySelector('.ckp-sbar'));
      const s = getComputedStyle(document.querySelector('.ckp-sbar-seg'));
      const t = getComputedStyle(document.querySelector('.ckp-sbar-txt'));
      const eb = getComputedStyle(document.querySelector('.ckp-elbar'));
      const ec = getComputedStyle(document.querySelector('.ckp-el-card'));
      const snap = {
        barBg: b.backgroundColor, segBg: s.backgroundColor, segImg: s.backgroundImage, txt: t.color,
        elbarImg: eb.backgroundImage, elcardImg: ec.backgroundImage,
        elbarBg: eb.backgroundColor, elcardBg: ec.backgroundColor
      };
      c.switchView('radar'); await settle();
      const ls = getComputedStyle(document.querySelector('.rdr-ls'));
      snap.lsBg = ls.backgroundColor;
      snap.lsShadow = ls.boxShadow;
      snap.hdrBg = getComputedStyle(r).getPropertyValue('--hdr-note-bg').trim();
      snap.hdrShadow = getComputedStyle(r).getPropertyValue('--hdr-note-shadow').trim();
      c._applyTheme('dark'); await settle();
      const parse = v => (v.match(/[\d.]+/g) || []).slice(0, 3).map(Number);
      const rgb = v => /^#[0-9a-f]{6}$/i.test(v) ? [parseInt(v.substr(1,2),16),parseInt(v.substr(3,2),16),parseInt(v.substr(5,2),16)] : parse(v);
      const same = (a, b) => rgb(a).every((x, i) => Math.abs(x - rgb(b)[i]) < 2);
      const alpha = v => { const m = (v.match(/[\d.]+/g) || []); return m.length > 3 ? +m[3] : 1; };
      return {
        solidBar: snap.barBg === 'rgb(3, 8, 7)',
        solidSeg: snap.segImg === 'none' && !/[\d.]+\s*\/\s*0\./.test(snap.segBg),
        darkTxt: parse(snap.txt).reduce((a, b) => a + b, 0) < 100,
        elSame: snap.elbarImg === 'none' && snap.elcardImg === 'none' &&
          Math.abs(alpha(snap.elbarBg) - alpha(snap.elcardBg)) < .01,
        lsBgOk: same(snap.lsBg, snap.hdrBg),
        lsShadowOk: /0px 1px 0px 0px inset/.test(snap.lsShadow) && /0px -2px 8px 0px/.test(snap.lsShadow)
      };
    });
    const lsRuleOk = /:root\.cyber:not\(\.light\) \.rdr-ls[^}]*--hdr-note-bg\)!important/.test(cybCss);
    record(64, '§C64 状态条实色不透明 + Last Scan 凸起对齐表头/Notes 强调色 + 两处六要素底色一致',
      c64.solidBar && c64.solidSeg && c64.darkTxt && c64.elSame && c64.lsBgOk && c64.lsShadowOk && lsRuleOk,
      `bar=${c64.solidBar} seg=${c64.solidSeg} darkTxt=${c64.darkTxt} elSame=${c64.elSame} ls=${c64.lsBgOk}/${c64.lsShadowOk}/${lsRuleOk}`);

    // §C65 三类卡安静态/悬停态同构 + 次级字提亮（不改商务黑与素笺）
    const c65 = await page.evaluate(async () => {
      const c = window.__SAPFE_CONTROLLER__, r = document.documentElement;
      const settle = () => new Promise(res => setTimeout(res, 420));
      const lum = (v) => {
        const nums = (v.match(/[\d.]+/g) || []).slice(0, 3).map(Number);
        const lin = nums.map(x => { const t = x / 255; return t <= .03928 ? t / 12.92 : Math.pow((t + .055) / 1.055, 2.4); });
        return .2126 * lin[0] + .7152 * lin[1] + .0722 * lin[2];
      };
      const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
      const snap = (s) => {
        const e = document.querySelector(s), cs = getComputedStyle(e);
        return { bg: cs.backgroundColor, sh: cs.boxShadow, top: cs.borderTopWidth, topColor: cs.borderTopColor, left: cs.borderLeftColor, fl: cs.filter };
      };
      c.closePanel(); c._applyTheme('cyber'); c.switchView('cockpit'); await settle();
      const rest = { cap: snap('.ckp-cap'), chip: snap('.ckp-chip') };
      const sub = getComputedStyle(document.querySelector('.ckp-cap-ct')).color;
      const subChip = getComputedStyle(document.querySelector('.ckp-chip small')).color;
      const mut = getComputedStyle(r).getPropertyValue('--text-muted').trim();
      const sec = getComputedStyle(r).getPropertyValue('--text-secondary').trim();
      const cardBg = getComputedStyle(r).getPropertyValue('--cyber-card-bg').trim();
      document.getElementById('atlasLabel').click(); await settle();
      rest.mc = snap('.module-card');
      const darkMut = (c._applyTheme('dark'), getComputedStyle(r).getPropertyValue('--text-muted').trim());
      const lightMut = (c._applyTheme('light'), getComputedStyle(r).getPropertyValue('--text-muted').trim());
      c._applyTheme('cyber'); await settle();
      return { rest, sub, subChip, mut, sec, cardBg, darkMut, lightMut,
        subCr: contrast(sub, rest.cap.bg), chipCr: contrast(subChip, rest.chip.bg) };
    });
    const hoverSnap = async (s) => {
      await page.locator(s).first().hover();
      await page.waitForTimeout(700); // 三层 drop-shadow 过渡需完整落定，300ms 会采到中间态半径
      return page.evaluate((sel) => {
        const es = [...document.querySelectorAll(sel)], e = es.find(x => x.matches(':hover')) || es[0], cs = getComputedStyle(e);
        const subEl = e.querySelector('.ckp-chip-txt small');
        return { bg: cs.backgroundColor, sh: cs.boxShadow, fl: cs.filter, sub: subEl ? getComputedStyle(subEl).color : null };
      }, s);
    };
    const hMc = await hoverSnap('.module-card');
    await page.evaluate(() => window.__SAPFE_CONTROLLER__.switchView('cockpit'));
    await page.waitForTimeout(420);
    const hCap = await hoverSnap('.ckp-cap');
    const hChip = await hoverSnap('.ckp-chip');
    await page.evaluate(() => window.__SAPFE_CONTROLLER__._applyTheme('dark'));
    await page.waitForTimeout(420);
    c65.hCap = hCap; c65.hChip = hChip; c65.hMc = hMc;
    const sameRest = c65.rest.cap.bg === c65.rest.chip.bg && c65.rest.chip.bg === c65.rest.mc.bg &&
      c65.rest.cap.sh === c65.rest.chip.sh && c65.rest.chip.sh === c65.rest.mc.sh &&
      c65.rest.cap.top === '2px' && c65.rest.cap.topColor !== 'rgb(46, 57, 69)' &&
      c65.rest.chip.top === '1px' && c65.rest.chip.topColor === 'rgb(46, 57, 69)' &&
      c65.rest.mc.top === '2px' && c65.rest.mc.topColor !== 'rgb(46, 57, 69)' &&
      [c65.rest.cap, c65.rest.chip, c65.rest.mc].every(v => v.left === 'rgb(46, 57, 69)');
    const flShape = (f) => (f.match(/drop-shadow/g) || []).length === 3 &&
      /0px 0px 10px/.test(f) && /0px 0px 26px/.test(f) && /0px 0px 48px/.test(f);
    const shShape = (s) => /0px 0px 0px 1px/.test(s) && /28px -4px inset/.test(s);
    const sameHover = c65.hCap.bg === c65.hChip.bg && c65.hChip.bg === c65.hMc.bg &&
      [c65.hCap, c65.hChip, c65.hMc].every(v => shShape(v.sh) && flShape(v.fl));
    // §C77 赛博文字三档去青：--text-muted #8F9794 / --text-secondary #A9B4B1，次级字 rgb(143,151,148) CR 4.78
    const textOk = c65.mut === '#8F9794' && c65.sec === '#A9B4B1' && c65.sub === 'rgb(143, 151, 148)' &&
      c65.subChip === 'rgb(143, 151, 148)' && c65.subCr >= 4.5 && c65.chipCr >= 4.5 &&
      c65.darkMut === '#95A0AC' && c65.lightMut === '#5B5342';
    const subHoverOk = c65.hChip.sub === 'rgb(234, 246, 255)';
    const c65RuleOk = /§C65[\s\S]*?--cyber-card-bg\)!important[\s\S]*?border-top-width:2px!important/.test(cybCss);
    record(65, '§C65/§C66 赛博三卡凸起同档 + 主页场景无顶彩条 + Atlas 顶条 2px 与主页模块同构 + 光晕同构 + 悬停次级字可读',
      sameRest && sameHover && textOk && subHoverOk && c65RuleOk,
      `rest=${sameRest} hover=${sameHover} text=${textOk} subHover=${subHoverOk} cr=${c65.subCr.toFixed(2)}/${c65.chipCr.toFixed(2)} dark=${c65.darkMut} light=${c65.lightMut} rule=${c65RuleOk}`);

    // 66. 商务黑 Atlas 模块卡安静态凸起 + 悬停光晕与主页两卡同构，选中态与素笺/赛博零影响
    const applyTheme = (t) => page.evaluate((th) => window.__SAPFE_CONTROLLER__._applyTheme(th), t);
    await applyTheme('dark'); await page.waitForTimeout(420);
    await page.evaluate(() => { window.__SAPFE_CONTROLLER__.switchView('atlas'); });
    await page.waitForTimeout(420);
    const shSnap = (s) => page.evaluate((sel) => {
      const es = [...document.querySelectorAll(sel)], e = es.find(x => x.matches(':hover')) || es[0], cs = getComputedStyle(e);
      return { sh: cs.boxShadow, bg: cs.backgroundColor, top: cs.borderTop, tr: cs.transform, fl: cs.filter };
    }, s);
    const dCapSh = await page.evaluate(() => getComputedStyle(document.querySelector('.ckp-cap')).boxShadow);
    const dRest = await shSnap('.module-card');
    await page.locator('.module-card').first().hover(); await page.waitForTimeout(300);
    const dHover = await shSnap('.module-card');
    await page.locator('.module-card').first().click(); await page.waitForTimeout(320);
    const dSel = await shSnap('.module-card.selected');
    await applyTheme('light'); await page.waitForTimeout(420);
    const lRest = await shSnap('.module-card');
    await applyTheme('cyber'); await page.waitForTimeout(420);
    await page.locator('.module-card').first().hover(); await page.waitForTimeout(300);
    const cHover = await shSnap('.module-card');
    await applyTheme('dark'); await page.waitForTimeout(420);
    const dOk = dRest.sh === dCapSh && /0px 1px 0px 0px inset/.test(dRest.sh) &&
      /10px 0px/.test(dHover.sh) && /0\.45\)/.test(dHover.sh) && /0px 4px 12px/.test(dHover.sh) &&
      dSel.sh === 'rgba(0, 0, 0, 0.4) 0px 4px 12px 0px' && /1\.3/.test(dSel.tr);
    const noSideEffect = !/inset/.test(lRest.sh) &&
      /28px -4px inset/.test(cHover.sh) && (cHover.fl.match(/drop-shadow/g) || []).length === 3;
    record(66, '商务黑 Atlas 安静态凸起 + 悬停同构光晕 + 选中态不动 + 素笺赛博零命中',
      dOk && noSideEffect,
      `rest=${dRest.sh === dCapSh} glow=${/10px 0px/.test(dHover.sh)} sel=${dSel.sh === 'rgba(0, 0, 0, 0.4) 0px 4px 12px 0px'} side=${noSideEffect}`);

    // 67. §C66 三主题 Notes / 表头共用 token + 赛博主页去绿 + 条目拆档
    const c67 = await page.evaluate(async () => {
      const c = window.__SAPFE_CONTROLLER__, r = document.documentElement;
      const settle = () => new Promise(res => setTimeout(res, 450)); // 等 .scn-matrix th 的 background .15s 过渡落定
      const probe = document.createElement('div');
      probe.id = '__hdr_note_probe';
      probe.innerHTML = '<div class="scn-notes"><div class="scn-notes-head"></div><div class="scn-notes-body"></div></div>' +
        '<table class="scn-matrix"><thead><tr><th class="scn-mx-corner"></th><th></th></tr></thead>' +
        '<tbody><tr><th class="scn-mrow-h"></th><td></td></tr></tbody></table>' +
        '<table class="rdr-tbl"><thead><tr><th></th></tr></thead><tbody><tr><td></td></tr></tbody></table>';
      document.body.appendChild(probe);
      const sels = ['.scn-notes', '.scn-matrix thead th', '.scn-matrix .scn-mrow-h',
        '.scn-mx-corner', '.rdr-tbl thead th'];
      const snap = () => sels.map(s => {
        const cs = getComputedStyle(probe.querySelector(s));
        return [cs.backgroundColor, cs.color, cs.boxShadow].join('|');
      }).concat(['.scn-notes-head', '.scn-notes-body'].map(s => getComputedStyle(probe.querySelector(s)).color));
      const themes = {};
      for (const t of ['dark', 'light', 'cyber']) {
        c._applyTheme(t); await settle();
        themes[t] = { styles: snap(), tokens: ['--hdr-note-bg', '--hdr-note-fg', '--hdr-note-line', '--hdr-note-shadow']
          .map(k => getComputedStyle(r).getPropertyValue(k).trim()) };
      }
      // 赛博主页模块安静态字色：撤 #B9E8D8，与 --text-primary 同档
      c.switchView('cockpit'); await settle();
      themes.cyber.capAb = getComputedStyle(document.querySelector('.ckp-cap-ab')).color;
      themes.cyber.primary = getComputedStyle(r).getPropertyValue('--text-primary').trim();
      themes.cyber.cardBg = getComputedStyle(r).getPropertyValue('--cyber-card-bg').trim();
      themes.cyber.entryBg = getComputedStyle(r).getPropertyValue('--scn-entry-bg').trim();
      probe.remove();
      c._applyTheme('dark');
      return themes;
    });
    const unified = (t) => t.styles.slice(0, 5).every(s => s === t.styles[0]) &&
      t.styles.slice(5).every(c => c === t.styles[0].split('|')[1]) && t.tokens.every(Boolean);
    // §C77 赛博主页字去青：--text-primary #F1F7F5，模块标题字与主字色同档
    const capNoGreen = c67.cyber.capAb === 'rgb(241, 247, 245)' && c67.cyber.primary === '#F1F7F5';
    const splitTiers = c67.cyber.cardBg === '#242B34' && c67.cyber.entryBg === '#172D27';
    record(67, '§C66 三主题 Notes 与表头共用 token + 赛博主页去绿 + 条目拆档',
      unified(c67.dark) && unified(c67.light) && unified(c67.cyber) && capNoGreen && splitTiers,
      `dark=${unified(c67.dark)} light=${unified(c67.light)} cyber=${unified(c67.cyber)} capAb=${c67.cyber.capAb} tiers=${c67.cyber.cardBg}/${c67.cyber.entryBg}`);

    // 68. §C68 赛博条目悬停/选中不压黑，与模块/场景悬停压黑拉开层次
    await page.evaluate(() => {
      const c = window.__SAPFE_CONTROLLER__;
      c._applyTheme('cyber'); c.switchView('cockpit');
      const old = document.getElementById('__entry_probe'); if (old) old.remove();
      const d = document.createElement('div'); d.id = '__entry_probe';
      d.style.cssText = 'position:fixed;left:20px;top:120px;z-index:99999;width:320px;';
      d.innerHTML = '<div class="detail-panel" style="position:static!important;transform:none!important;width:320px!important;height:100px!important;padding:8px!important;margin:0!important;display:block!important;overflow:visible!important">' +
        '<div class="item-card" style="position:static!important;transform:none!important">entry</div></div>';
      document.body.appendChild(d);
    });
    await page.waitForTimeout(420);
    const eRest = await page.evaluate(() => getComputedStyle(document.querySelector('#__entry_probe .item-card')).backgroundColor);
    await page.locator('#__entry_probe .item-card').hover(); await page.waitForTimeout(320);
    const eHover = await page.evaluate(() => getComputedStyle(document.querySelector('#__entry_probe .item-card')).backgroundColor);
    await page.mouse.move(0, 0);
    await page.evaluate(() => {
      const old = document.getElementById('__entry_probe'); if (old) old.remove();
      window.__SAPFE_CONTROLLER__._applyTheme('dark');
    });
    const entryNoBlack = eRest === eHover && eHover !== 'rgb(3, 8, 7)';
    record(68, '§C68 赛博条目悬停不压黑，保留自身底色 + 类型色描边/外光',
      entryNoBlack, `rest=${eRest} hover=${eHover}`);

    // 69. §C68b 赛博面板底抬到商务黑亮度层级，让白顶高光 + 黑影可见（不靠绿光晕）
    const c69 = await page.evaluate(async () => {
      const c = window.__SAPFE_CONTROLLER__;
      c._applyTheme('cyber'); c.switchView('cockpit'); c.closePanel();
      await new Promise(r => setTimeout(r, 360));
      const zone = getComputedStyle(document.querySelector('.ckp-modulemap')).backgroundColor;
      const cap = getComputedStyle(document.querySelector('.ckp-cap'));
      c.switchView('atlas'); await new Promise(r => setTimeout(r, 360));
      const canvas = getComputedStyle(document.querySelector('.main-canvas')).backgroundColor;
      c._applyTheme('dark');
      return { zone, canvas, capShadow: cap.boxShadow };
    });
    // §C89 起 Atlas / Radar 的 .main-canvas 透明以透出城市天际线/地平线/透视网格环境层
    const panelLiftOk = c69.zone === 'rgba(21, 26, 32, 0.97)' && c69.canvas === 'rgba(0, 0, 0, 0)' &&
      /rgba\(255, 255, 255, 0\.08\) 0px 1px 0px 0px inset/.test(c69.capShadow) &&
      /rgba\(0, 0, 0, 0\.5\) 0px 4px 12px/.test(c69.capShadow) &&
      !/rgba\(78, 245, 192/.test(c69.capShadow);
    record(69, '§C68b/§C89 赛博面板白顶高光+黑影、无绿光晕，Atlas/Radar 画布透明透出环境层',
      panelLiftOk, `zone=${c69.zone} canvas=${c69.canvas} shadow=${c69.capShadow}`);

    // 70. §C70/§C70b 赛博三类卡底中性蓝灰黑（非墨绿），条目回 §C68 已确认绿底拆档，凸起仍靠白顶高光 + 黑影
    const c70 = await page.evaluate(async () => {
      const c = window.__SAPFE_CONTROLLER__, r = document.documentElement;
      c._applyTheme('cyber'); c.switchView('cockpit'); await new Promise(res => setTimeout(res, 320));
      const capBg = getComputedStyle(document.querySelector('.ckp-cap')).backgroundColor;
      const chipBg = getComputedStyle(document.querySelector('.ckp-chip')).backgroundColor;
      const cardBg = getComputedStyle(r).getPropertyValue('--cyber-card-bg').trim();
      const entryBg = getComputedStyle(r).getPropertyValue('--scn-entry-bg').trim();
      c.switchView('atlas'); await new Promise(res => setTimeout(res, 320));
      const mcBg = getComputedStyle(document.querySelector('.module-card')).backgroundColor;
      c._applyTheme('dark'); await new Promise(res => setTimeout(res, 220));
      const darkCapBg = getComputedStyle(document.querySelector('.ckp-cap')).backgroundColor;
      return { capBg, chipBg, mcBg, cardBg, entryBg, darkCapBg };
    });
    const neutral = (hex) => {
      const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
      return b > g && g > r && (g - r) <= 8 && (b - g) <= 12;
    };
    const neutralOk = neutral(c70.cardBg) && c70.entryBg === '#172D27' &&
      c70.capBg === 'rgb(36, 43, 52)' && c70.chipBg === c70.capBg &&
      c70.mcBg === c70.capBg && c70.darkCapBg === c70.capBg;
    record(70, '§C70b 赛博三类卡底中性黑与商务黑同档（凸起不靠绿），条目回已确认绿底拆档',
      neutralOk, `card=${c70.cardBg} entry=${c70.entryBg} cap/chip/atlas=${c70.capBg}/${c70.chipBg}/${c70.mcBg} dark=${c70.darkCapBg}`);

    // 71. §C71 Radar 表头正常字间距 + 首字母大写，不超列宽（三主题）
    const c71 = await page.evaluate(async () => {
      const c = window.__SAPFE_CONTROLLER__, res = {};
      for (const t of ['dark', 'light', 'cyber']) {
        c._applyTheme(t); c.switchView('radar'); await new Promise(r => setTimeout(r, 280));
        const ths = [...document.querySelectorAll('.rdr-tbl thead th')];
        res[t] = {
          ls: [...new Set(ths.map(e => getComputedStyle(e).letterSpacing))],
          tt: [...new Set(ths.map(e => getComputedStyle(e).textTransform))],
          over: ths.filter(e => e.scrollWidth > e.clientWidth).map(e => e.textContent.trim())
        };
      }
      c._applyTheme('dark');
      return res;
    });
    const rdrOk = Object.values(c71).every(t =>
      t.ls.length === 1 && t.ls[0] === 'normal' &&
      t.tt.length === 1 && t.tt[0] === 'none' && t.over.length === 0);
    record(71, '§C71 Radar 表头回正常字间距与首字母大写，三主题均不超列宽',
      rdrOk, JSON.stringify(c71));

    // 72. §C74/§C75 商务黑枪色替宽版灰 + 素笺 GitHub Last Scan 凸起框 + 赛博派生绿 表头/Notes/Last Scan + 粉红区别色
    const c72 = await page.evaluate(async () => {
      const c = window.__SAPFE_CONTROLLER__, r = document.documentElement, res = {};
      const expect = {
        dark:  { bg: '#55616C', deep: '#4A5560', fg: '#E8F1F8', entry: '#384555' },
        light: { bg: '#E2D7BC', deep: '#D8C9A8', fg: '#3B3428', entry: '' },
        cyber: { bg: '#2d6251', deep: '#1d5442', fg: '#F2E6C8', entry: '' }
      };
      const probe = document.createElement('div');
      probe.style.cssText = 'position:fixed;left:20px;top:100px;z-index:99999;width:520px;background:var(--bg-card);padding:12px';
      probe.innerHTML = '<table class="scn-matrix"><thead><tr><th class="scn-mx-corner"></th><th>Obj</th></tr></thead>' +
        '<tbody><tr><th class="scn-mrow-h">Dim</th><td class="scn-mx-diff">Beta</td></tr></tbody></table>' +
        '<div class="scn-notes"><div class="scn-notes-head"></div><div class="scn-notes-body">Notes</div></div>';
      document.body.appendChild(probe);
      const L = (s) => {
        const c = (s.match(/[\d.]+/g) || []).slice(0, 3).map(Number).map(v => {
          v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
        });
        return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
      };
      const contrast = (a, b) => { const x = L(a), y = L(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
      for (const t of ['dark', 'light', 'cyber']) {
        c._applyTheme(t); c.switchView('radar');
        await new Promise(x => setTimeout(x, 340));
        const cs = getComputedStyle(r);
        const g = s => getComputedStyle(probe.querySelector(s));
        const notes = g('.scn-notes'), th = g('.scn-matrix thead th'), ls = document.querySelector('.rdr-ls');
        res[t] = {
          exc: cs.getPropertyValue('--hdr-exception-bg').trim(),
          bg: cs.getPropertyValue('--hdr-accent-bg').trim(),
          deep: cs.getPropertyValue('--hdr-accent-bg-deep').trim(),
          fg: cs.getPropertyValue('--hdr-note-fg').trim(),
          diffToken: cs.getPropertyValue('--diff-accent').trim(),
          diffBg: cs.getPropertyValue('--mx-diff-bg').trim(),
          same: notes.backgroundColor === th.backgroundColor && notes.color === th.color &&
            notes.boxShadow === th.boxShadow &&
            (!ls || (getComputedStyle(ls).backgroundColor === notes.backgroundColor &&
              getComputedStyle(ls).color === notes.color)),
          entry: cs.getPropertyValue('--scn-entry-bg').trim(),
          exceptionOk: cs.getPropertyValue('--hdr-accent-bg').trim() === expect[t].bg &&
            cs.getPropertyValue('--hdr-accent-bg-deep').trim() === expect[t].deep &&
            cs.getPropertyValue('--hdr-note-fg').trim() === expect[t].fg &&
            (!expect[t].entry || cs.getPropertyValue('--scn-entry-bg').trim() === expect[t].entry),
          derived: t !== 'cyber' || (window.ColorDerive.headerAccent('#4EF5C0', 3) === expect.cyber.bg &&
            window.ColorDerive.headerAccent('#4EF5C0', 2) === expect.cyber.deep),
          notesCR: +contrast(notes.color, notes.backgroundColor).toFixed(2)
        };
      }
      probe.remove(); c._applyTheme('dark'); return res;
    });
    const c72Ok = ['dark', 'light', 'cyber'].every(t =>
      c72[t].exceptionOk && c72[t].derived && c72[t].same && c72[t].diffToken === '#E02864' &&
      /#E02864/i.test(c72[t].diffBg) && c72[t].notesCR >= 5);
    record(72, '§C76 商务黑枪色表头 #55616C + 例外灰条目 #384555 + 素笺凸起框 #E2D7BC + 赛博派生绿 #2d6251 表头/Notes/Last Scan + 粉红区别色 + Notes 字 ≥5:1',
      c72Ok, JSON.stringify(c72));

    // 73. §C87/§C104 Demo 两套体系：主页与 .ckp-radar-v 其余值同档；Radar Last Scan 抬头与前缀/矩阵同档
    const c75 = await page.evaluate(async () => {
      const c = window.__SAPFE_CONTROLLER__, res = {};
      const sty = el => { if (!el) return null; const s = getComputedStyle(el); return { ff: s.fontFamily, fs: s.fontSize, fw: s.fontWeight, col: s.color }; };
      const same = (a, b) => !!a && !!b && a.ff === b.ff && a.fs === b.fs && a.fw === b.fw && a.col === b.col;
      for (const t of ['dark', 'light', 'cyber']) {
        c._applyTheme(t); c.switchView('cockpit');
        await new Promise(x => setTimeout(x, 340));
        const rows = Array.from(document.querySelectorAll('.ckp-radar-row'));
        const row = k => rows.find(r => k.test((r.querySelector('.ckp-radar-k') || {}).textContent || ''));
        const demoV = row(/Last scan/i) && row(/Last scan/i).querySelector('.ckp-radar-v');
        const demoSpan = demoV && demoV.querySelector('span');
        const matrixV = row(/Matrix/) && row(/Matrix/).querySelector('.ckp-radar-v');
        const entriesV = row(/Entries/) && row(/Entries/).querySelector('.ckp-radar-v');
        c.switchView('radar');
        await new Promise(x => setTimeout(x, 340));
        const lsDemo = Array.from(document.querySelectorAll('.rdr-ls-status span')).find(x => /Demo/.test(x.textContent));
        res[t] = {
          cockpitDemo: sty(demoSpan), cockpitMatrix: sty(matrixV), cockpitEntries: sty(entriesV),
          cockpitOk: /📋 Demo/.test((demoV || {}).textContent || '') &&
            same(sty(demoSpan), sty(matrixV)) && same(sty(demoSpan), sty(entriesV)),
          lsDemo: sty(lsDemo), lsPfx: sty(document.querySelector('.rdr-ls-pfx')),
          lsStatus: sty(document.querySelector('.rdr-ls-status')), lsMeta: sty(document.querySelector('.rdr-ls-meta')),
          lsOk: /📋 Demo/.test((lsDemo || {}).textContent || '') &&
            same(sty(lsDemo), sty(document.querySelector('.rdr-ls-pfx'))) &&
            same(sty(lsDemo), sty(document.querySelector('.rdr-ls-status'))) &&
            same(sty(lsDemo), sty(document.querySelector('.rdr-ls-meta')))
        };
      }
      c._applyTheme('dark'); c.switchView('cockpit'); return res;
    });
    const c75Ok = ['dark', 'light', 'cyber'].every(t => c75[t].cockpitOk && c75[t].lsOk);
    record(73, '§C87/§C104 Demo 两套体系：主页与 Matrix/Entries 值同档，Radar Last Scan 抬头与前缀/矩阵同档（三主题字体字号字重字色一致）',
      c75Ok, JSON.stringify(c75));

    // 74. §C76 表头 / 条目 / 矩阵内容面三岗归位 + 差异格比例分档
    const c76 = await page.evaluate(async () => {
      const c = window.__SAPFE_CONTROLLER__, r = document.documentElement, res = {};
      const probe = document.createElement('div');
      probe.className = 'wide-matrix';
      probe.style.cssText = 'position:fixed;left:20px;top:100px;z-index:99999;width:520px;padding:12px';
      probe.innerHTML = '<div class="scn-mx-diff">Beta</div>' +
        '<div class="scn-notes"><div class="scn-notes-head"></div><div class="scn-notes-body">Notes</div></div>';
      document.body.appendChild(probe);
      const expect = {
        dark:  { entry: '#384555', mx: '#242B34', hdr: '#55616C', fg: '#E8F1F8', diff: '40%' },
        light: { entry: '#E2D7BC', mx: '#F9F4E4', hdr: '#E2D7BC', fg: '#3B3428', diff: '18%' },
        cyber: { entry: '#172D27', mx: '#172D27', hdr: '#2d6251', fg: '#F2E6C8', diff: '45%' }
      };
      for (const t of ['dark', 'light', 'cyber']) {
        c._applyTheme(t); c.switchView('radar');
        await new Promise(x => setTimeout(x, 340));
        const cs = getComputedStyle(r), mx = getComputedStyle(probe);
        const card = document.querySelector('.item-card');
        res[t] = {
          entry: cs.getPropertyValue('--scn-entry-bg').trim(),
          mxEntry: mx.getPropertyValue('--scn-entry-bg').trim(),
          hdr: cs.getPropertyValue('--hdr-accent-bg').trim(),
          fg: cs.getPropertyValue('--hdr-note-fg').trim(),
          diff: mx.getPropertyValue('--mx-diff-bg').trim(),
          rootDiff: cs.getPropertyValue('--mx-diff-bg').trim(),
          itemCardBg: card ? getComputedStyle(card).backgroundColor : '',
          ok: cs.getPropertyValue('--scn-entry-bg').trim() === expect[t].entry &&
            mx.getPropertyValue('--scn-entry-bg').trim() === expect[t].mx &&
            cs.getPropertyValue('--hdr-accent-bg').trim() === expect[t].hdr &&
            cs.getPropertyValue('--hdr-note-fg').trim() === expect[t].fg &&
            mx.getPropertyValue('--mx-diff-bg').includes(expect[t].diff)
        };
      }
      probe.remove(); c._applyTheme('dark'); return res;
    });
    const c76Ok = ['dark', 'light', 'cyber'].every(t => c76[t].ok);
    record(74, '§C76 表头/条目/矩阵内容面三岗归位 + 差异格 40%/18%/45% 分档 + Notes 字色不动',
      c76Ok, JSON.stringify(c76));

    // 75. §C77 F3 优先级：下钻回退 > 关详情面板 > 空闲态回主页（弹窗不跳视图）
    const f3State = () => page.evaluate(() => {
      const c = window.__SAPFE_CONTROLLER__;
      return {
        view: c.currentView,
        panel: document.getElementById('detailPanel').classList.contains('open'),
        stack: c.panelStack.length,
        loader: document.getElementById('loaderOverlay').classList.contains('active'),
        scanner: document.getElementById('scannerOverlay').classList.contains('active')
      };
    });
    await page.evaluate(() => {
      const c = window.__SAPFE_CONTROLLER__;
      c.closePanel(); c.switchView('atlas');
      if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
      c.handleModuleClick('fi');
    });
    const beforePanel = await f3State();
    await page.keyboard.press('F3');
    const afterPanel = await f3State();
    await page.evaluate(() => {
      const c = window.__SAPFE_CONTROLLER__;
      c.switchView('atlas'); c.handleModuleClick('fi'); c._pushPanelState();
      c.view.renderDrillDown('CFG', '', 'f3-home-test');
    });
    const beforeDrill = await f3State();
    await page.keyboard.press('F3');
    const afterDrill = await f3State();
    await page.evaluate(() => {
      const c = window.__SAPFE_CONTROLLER__;
      c.closePanel(); c.switchView('radar');
    });
    const beforeHome = await f3State();
    await page.keyboard.press('F3');
    const afterHome = await f3State();
    await page.evaluate(() => window.__SAPFE_CONTROLLER__.switchView('codex'));
    await page.keyboard.press('F3');
    const afterCodex = await f3State();
    await page.evaluate(() => window.__SAPFE_CONTROLLER__.switchView('atlas'));
    await page.keyboard.press('Alt+l');
    await page.waitForTimeout(120);
    const beforeLoader = await f3State();
    await page.keyboard.press('F3');
    const afterLoader = await f3State();
    await page.keyboard.press('Escape');
    await page.evaluate(() => {
      const c = window.__SAPFE_CONTROLLER__;
      c.closePanel(); c.switchView('cockpit');
    });
    const f3Home = { beforePanel, afterPanel, beforeDrill, afterDrill, beforeHome, afterHome, afterCodex, beforeLoader, afterLoader };
    const f3HomeOk = f3Home.beforePanel.panel && f3Home.beforePanel.stack === 0 &&
      !f3Home.afterPanel.panel && f3Home.afterPanel.view === 'atlas' &&
      f3Home.beforeDrill.stack === 1 && f3Home.afterDrill.stack === 0 &&
      f3Home.afterDrill.panel && f3Home.afterDrill.view === 'atlas' &&
      f3Home.beforeHome.view === 'radar' && !f3Home.beforeHome.panel && !f3Home.beforeHome.loader &&
      f3Home.afterHome.view === 'cockpit' && f3Home.afterCodex.view === 'cockpit' &&
      f3Home.beforeLoader.loader && f3Home.afterLoader.view === 'atlas' && f3Home.afterLoader.loader;
    record(75, '§C77 F3 优先级：下钻回退 > 关详情面板 > 空闲态回主页（弹窗不跳视图）',
      f3HomeOk, JSON.stringify(f3Home));

    // 桌面最终无报错
    record(21, '桌面全流程无 JS 报错', errs.length === 0, errs.slice(0, 2).join(' | '));
    await page.close();

    // 43. 启动器 launch.html：logo 动画页存在，不自动跳；点一下页面立即进入；5 秒不点自动进入；带 _= 版本号
    const launchPage = await browser.newPage({ viewport: { width: 390, height: 844 } });
    const launchErrs = [];
    launchPage.on('pageerror', (e) => launchErrs.push(String(e.message)));
    await launchPage.goto(`http://127.0.0.1:${PORT}/launch.html?sharecode=DDVHGPJTD3`, { waitUntil: 'domcontentloaded' });
    const launchHasLogo = await launchPage.evaluate(() => !!document.querySelector('img.logo') && /data:image\/(png|jpeg|webp);base64,/.test((document.querySelector('img.logo') || {}).src || ''));
    const launchBarH = await launchPage.evaluate(() => getComputedStyle(document.querySelector('.bar')).height);
    // 等待 1.2s 确认没有自动跳转，再点一下页面进入
    await launchPage.waitForTimeout(1200);
    const launchStayed = /\/launch\.html/.test(launchPage.url());
    await launchPage.mouse.click(195, 420);
    // 等待跳转完成（地址栏从 launch.html 变为 index.html?...&_=hash）
    await launchPage.waitForURL(/\/index\.html\?/, { timeout: 5000 }).catch(() => {});
    const launchUrl = launchPage.url();
    await launchPage.close();
    // 5s 不点：自动进入（3.8s 时仍在启动页，5s 后跳转）
    const autoPage = await browser.newPage({ viewport: { width: 390, height: 844 } });
    const autoErrs = [];
    autoPage.on('pageerror', (e) => autoErrs.push(String(e.message)));
    await autoPage.goto(`http://127.0.0.1:${PORT}/launch.html`, { waitUntil: 'domcontentloaded' });
    await autoPage.waitForTimeout(3800);
    const autoStill = /\/launch\.html/.test(autoPage.url());
    await autoPage.waitForURL(/\/index\.html\?/, { timeout: 4000 }).catch(() => {});
    const autoUrl = autoPage.url();
    const clickOk = /\/index\.html\?/.test(launchUrl) && /[?&]_=[0-9a-f]{6,40}/.test(launchUrl);
    const autoOk = /\/index\.html\?/.test(autoUrl) && /[?&]_=[0-9a-f]{6,40}/.test(autoUrl);
    const launchOk = launchHasLogo && launchStayed && launchBarH === '4px' && clickOk && autoStill && autoOk && launchErrs.length === 0 && autoErrs.length === 0;
    record(43, '启动器 launch.html：不自动跳，点击立即进入；5s 不点自动进入；进度条 4px', launchOk,
      `logo=${launchHasLogo} bar=${launchBarH} stay=${launchStayed} click=${clickOk} autoStill=${autoStill} auto=${autoOk} errs=${launchErrs.length + autoErrs.length}`);
    await autoPage.close();

    console.log('\n=== 手机端 (390x844) ===');
    const { page: mp, errs: merrs } = await newPage(browser, { width: 390, height: 844 });
    record(9, '手机页面加载无 JS 报错', merrs.length === 0, merrs.slice(0, 2).join(' | '));
    record(10, '手机雷达区可见', await mp.evaluate(() => document.body.innerText.includes('Last scan')));
    const mOverflow = await mp.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
    record(13, '手机无横向溢出', mOverflow.sw <= mOverflow.cw + 2, `sw=${mOverflow.sw} cw=${mOverflow.cw}`);
    // 76. §C105 手机 Scanner 弹窗：整体不出屏、模型下拉可读、关键控件触摸目标 ≥40px
    const m76 = await mp.evaluate(() => {
      const c = window.__SAPFE_CONTROLLER__;
      c._applyTheme('cyber'); c.switchView('radar');
      window.RadarPanel.showScanner();
      const box = (sel) => {
        const el = document.querySelector(sel);
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return { w: Math.round(r.width), h: Math.round(r.height), l: Math.round(r.left), r: Math.round(r.right) };
      };
      const res = {
        modal: box('#scannerModal'), select: box('#rdrLLMProvider'), run: box('#rdrRun'),
        close: box('#rdrScanClose'), verify: box('#rdrLLMVerify'), refresh: box('#rdrLLMRefresh'),
        q: box('#rdrQ'), search: box('#globalSearchInput'), selLbl: box('.rdr-sel-lbl')
      };
      const closeBtn = document.getElementById('rdrScanClose'); if (closeBtn) closeBtn.click();
      return res;
    });
    const m76Ok = !!m76.modal && m76.modal.l >= -1 && m76.modal.r <= 391 &&
      m76.select.w >= 120 && m76.select.h >= 40 &&
      m76.run.r <= 391 && m76.run.w >= 40 && m76.run.h >= 40 &&
      ['close', 'verify', 'refresh'].every(k => m76[k].w >= 40 && m76[k].h >= 40) &&
      m76.q.h >= 40 && m76.search.h >= 40 && m76.selLbl.w >= 40 && m76.selLbl.h >= 40;
    record(76, '§C105 手机 Scanner 弹窗不出屏 + 模型下拉可读 + 关键控件 ≥40px', m76Ok, JSON.stringify(m76));
    // 77. §C106 右下角全屏按钮移除，手机 Atlas 缩放控件撤销避让后仍完整在屏内
    const m77 = await mp.evaluate(() => {
      const gone = !document.getElementById('rdrFullscreen') && !document.querySelector('.rdr-fullscreen-btn');
      window.__SAPFE_CONTROLLER__.switchView('atlas');
      const ctrl = document.querySelector('.atlas-zoom-ctrl');
      const r = ctrl ? ctrl.getBoundingClientRect() : null;
      return { gone, ctrl: r ? { l: Math.round(r.left), r: Math.round(r.right), w: Math.round(r.width) } : null, vw: window.innerWidth };
    });
    record(77, '§C106 右下角全屏按钮移除 + 手机 Atlas 缩放控件不越界',
      m77.gone && !!m77.ctrl && m77.ctrl.r <= m77.vw + 2, JSON.stringify(m77));
    record(24, '手机全流程无 JS 报错', merrs.length === 0, merrs.slice(0, 2).join(' | '));
    await mp.close();

  } finally {
    await browser.close();
    srv.close();
  }

  const failed = results.filter((r) => !r.pass);
  console.log(`\n=== 汇总: ${results.length - failed.length}/${results.length} PASS ===`);
  if (failed.length) {
    console.log('FAIL 项:');
    failed.forEach((r) => console.log(`  ${r.n}. ${r.name} — ${r.detail}`));
    process.exitCode = 1;
  }
}

run().catch((e) => { console.error('smoke.js 异常:', e); process.exitCode = 1; });
