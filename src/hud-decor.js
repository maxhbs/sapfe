/*!
 * SAPfe 赛博装饰层 · hud-decor.js   v0.8.7c
 * ---------------------------------------------------------------------------
 * 做一件事：在「赛博态」下往 body 尾部注入 5 个纯装饰 div：
 *   .hud-chrome  四角取景框 / 双色角光
 *   .hud-scan    全屏扫描横纹
 *   .hud-band    自上而下循环的扫描光带
 *   .hud-rail.l / .hud-rail.r  左右竖向刻度条与标记文字
 *   .hud-foot    底部 HUD 状态行
 *
 * 纪律（与主题层一致）：
 *   1. pointer-events:none，不拦点击、不参与布局（全部 position:fixed）；
 *   2. 不读写业务数据、不监听业务事件、不改任何既有 DOM 的属性；
 *   3. 只在赛博态存在：商务黑与素笺下**不注入**，切走时**主动移除**，
 *      不会留空占位、不会留残留节点。
 *
 * 赛博态判定：html 同时有 .cyber（且没有 .light）。若你们的赛博态只需要
 * 一个 class，改下面的 isCyber() 一行即可。
 *
 * API：
 *   SAPFEHudDecor.enable()   手动注入（非赛博态会拒绝并返回 false）
 *   SAPFEHudDecor.disable()  移除全部装饰节点
 *   SAPFEHudDecor.refresh()  按当前主题重新判定（切换主题后自动调用）
 *   SAPFEHudDecor.config.foot  底部状态行文案（HTML 片段，可改版本号）
 *   SAPFEHudDecor.config.rails 左右竖排标记文案
 *
 * 自动行为：监听 html 的 class 变化 + 监听 document 的 'sapfe:themechange' 事件。
 * 若你们的切换只改 class、不发事件，光靠 class 监听也能工作。
 * ---------------------------------------------------------------------------
 */
(function (w, d) {
  'use strict';
  if (w.SAPFEHudDecor) return;

  var VERSION = '0.8.7c';
  var CLS = ['hud-chrome', 'hud-scan', 'hud-band', 'hud-rail l', 'hud-rail r', 'hud-foot'];
  /* 图形层（永远注入）/ 文字层（config.text 控制） */

  var config = {
    /* 文字层总开关：默认 false —— 只注入纯图形（取景框/扫描纹/扫描光带），
       不往页面里加任何一行字。想显示下边那两条字，把它改成 true。 */
    text: false,

    /* 底部状态行：想换版本号改这里；<i class="hl"> 是洋红分隔点 */
    foot: '<span>SAPFE // COCKPIT <i class="hl">·</i> SESSION 0.8.7c</span>' +
          '<span>MODE TACTICAL <i class="hl">·</i> GRID 32 <i class="hl">·</i> LINK OK</span>',
    rails: {
      l: '<span>NEURAL MESH</span><span>0x08F2</span>',
      r: '<span>SYS 98.2%</span><span>0x2E88</span>'
    }
  };

  function root() { return d.documentElement; }

  /* 赛博态：有 .cyber 且没有 .light。只用一个 class 的话改这一行 */
  function isCyber() {
    var c = root().classList;
    return c.contains('cyber') && !c.contains('light');
  }

  function mk(cls, html) {
    var el = d.createElement('div');
    el.className = cls;
    el.setAttribute('aria-hidden', 'true');
    if (html) el.innerHTML = html;
    d.body.appendChild(el);
    return el;
  }

  function enable() {
    if (!d.body) return false;
    if (!isCyber()) return false;                 // 商务黑 / 素笺：拒绝注入
    if (d.querySelector('.hud-chrome')) return true;   // 幂等
    mk('hud-chrome');
    mk('hud-scan');
    mk('hud-band');
    if (config.text) {
      mk('hud-rail l', config.rails.l);
      mk('hud-rail r', config.rails.r);
      mk('hud-foot', config.foot);
    }
    return true;
  }

  function disable() {
    CLS.forEach(function (c) {
      var n = d.querySelectorAll('.' + c.split(' ')[0]);
      for (var i = 0; i < n.length; i++) {
        /* .hud-rail l / r 靠同时含 l、r 区分，这里按类名精确移除 */
        if (c.indexOf(' ') < 0 || n[i].classList.contains(c.split(' ')[1])) {
          n[i].parentNode && n[i].parentNode.removeChild(n[i]);
        }
      }
    });
  }

  function refresh() { return isCyber() ? enable() : (disable(), false); }

  function start() {
    refresh();
    try {
      new MutationObserver(refresh).observe(root(), { attributes: true, attributeFilter: ['class'] });
    } catch (e) {}
    try { d.addEventListener('sapfe:themechange', refresh); } catch (e) {}
  }

  w.SAPFEHudDecor = {
    version: VERSION,
    enable: enable,
    disable: disable,
    refresh: refresh,
    config: config,
    isCyber: isCyber
  };

  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', start);
  else start();
})(window, document);
