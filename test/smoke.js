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

    // 49. Alt 快捷键：Alt+S 搜索 / Alt+A Atlas / Alt+R Radar / Alt+C 回主页 / Alt+T 主题循环 / Alt+L Loader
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
    const hkR = await page.evaluate(() => window.__SAPFE_CONTROLLER__.currentView);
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
      && hkR === 'radar' && hkC === 'cockpit' && hkT1 === '' && hkT2 === 'light' && hkT3 === 'cyber hud' && hkL;
    record(49, 'Alt 快捷键：S 搜索 / A Atlas / R Radar / C 回主页 / T 主题循环 / L Loader', hkOk,
      `S=${hkS} A=${hkA1.view}/${hkA1.expanded}/${hkA2} R=${hkR} C=${hkC} T=${hkT1 || 'dark'}→${hkT2 || 'dark'}→${hkT3 || 'dark'} L=${hkL}`);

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

    // 桌面最终无报错
    record(21, '桌面全流程无 JS 报错', errs.length === 0, errs.slice(0, 2).join(' | '));
    await page.close();

    // 43. 启动器 launch.html：logo 动画页存在，不自动跳；点一下页面立即进入；10 秒不点自动进入；带 _= 版本号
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
    // 10s 不点：自动进入
    const autoPage = await browser.newPage({ viewport: { width: 390, height: 844 } });
    const autoErrs = [];
    autoPage.on('pageerror', (e) => autoErrs.push(String(e.message)));
    await autoPage.goto(`http://127.0.0.1:${PORT}/launch.html`, { waitUntil: 'domcontentloaded' });
    await autoPage.waitForTimeout(8800);
    const autoStill = /\/launch\.html/.test(autoPage.url());
    await autoPage.waitForURL(/\/index\.html\?/, { timeout: 4000 }).catch(() => {});
    const autoUrl = autoPage.url();
    const clickOk = /\/index\.html\?/.test(launchUrl) && /[?&]_=[0-9a-f]{6,40}/.test(launchUrl);
    const autoOk = /\/index\.html\?/.test(autoUrl) && /[?&]_=[0-9a-f]{6,40}/.test(autoUrl);
    const launchOk = launchHasLogo && launchStayed && launchBarH === '4px' && clickOk && autoStill && autoOk && launchErrs.length === 0 && autoErrs.length === 0;
    record(43, '启动器 launch.html：不自动跳，点击立即进入；10s 不点自动进入；进度条 4px', launchOk,
      `logo=${launchHasLogo} bar=${launchBarH} stay=${launchStayed} click=${clickOk} autoStill=${autoStill} auto=${autoOk} errs=${launchErrs.length + autoErrs.length}`);
    await autoPage.close();

    console.log('\n=== 手机端 (390x844) ===');
    const { page: mp, errs: merrs } = await newPage(browser, { width: 390, height: 844 });
    record(9, '手机页面加载无 JS 报错', merrs.length === 0, merrs.slice(0, 2).join(' | '));
    record(10, '手机雷达区可见', await mp.evaluate(() => document.body.innerText.includes('Last scan')));
    const mOverflow = await mp.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
    record(13, '手机无横向溢出', mOverflow.sw <= mOverflow.cw + 2, `sw=${mOverflow.sw} cw=${mOverflow.cw}`);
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
