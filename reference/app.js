/* 岚城脉搏 · 2026 线网运行图鉴 —— 交互与动画。
 * 96 枚 <path> 标记与 96 条冲积飘带、96 条满载榜支杆只建一次；切换视图 / 时段 / 选中时只改几何与透明度，
 * 600ms（视图）/ 420ms（时段）/ 260ms（选中、聚焦线路）easeOutCubic 连续变形，可打断且无残留 rAF。
 */
(function () {
  'use strict';
  var E = window.LCEngine;
  var DATA = window.LC_DATA;
  var model = null;
  var state = { view: 'network', slot: 5, line: '', seat: '' };
  var W = 0, H = 500, compact = false;
  var cur = null, anim = null;
  var animTimer = null, toastTimer = null, resizeTimer = null;
  var playing = false, speed = 1, playTimer = null;
  var reduced = false;
  var staticBuilt = false;
  var markEls = {}, ribbonEls = {}, stemEls = {}, staticEls = {}, tabEls = {}, slotEls = {}, legendEls = {};
  var dom = {};

  var HINTS = {
    network: '点圆点选站席 · 点图例聚焦线路 · 1–5 切视图 · ←/→ 换时段',
    load: '格色/数字 = 负荷率 % · 点格选站席 · 点图例聚焦线路',
    flow: '左 = 线路令牌 · 右 = 去向 · 带宽 = 通勤客流 · 点令牌选站席',
    tide: '每柱 = 进站 − 出站 · 上 = 净进站，下 = 净出站 · 点柱选站席',
    stress: '每线 12 席按负荷降序 · 点 = 站席 · 虚线 80 / 100 / 120%'
  };
  var VIEW_SHORT = { network: '线网图', load: '断面负荷', flow: '通勤冲积', tide: '潮汐差', stress: '满载榜' };

  function $(sel) { return document.querySelector(sel); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function f(n) { return String(Math.round(n * 100) / 100); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function cloneTarget(t) {
    var out = { marks: {}, ribbons: {}, stems: {}, views: {} };
    Object.keys(t.marks).forEach(function (k) {
      var m = t.marks[k];
      out.marks[k] = { x: m.x, y: m.y, w: m.w, h: m.h, r: m.r, opacity: m.opacity, fill: m.fill, stroke: m.stroke, strokeWidth: m.strokeWidth };
    });
    Object.keys(t.ribbons).forEach(function (k) {
      var r = t.ribbons[k];
      out.ribbons[k] = { d: r.d, opacity: r.opacity, stroke: r.stroke, strokeWidth: r.strokeWidth };
    });
    Object.keys(t.stems).forEach(function (k) {
      var s = t.stems[k];
      out.stems[k] = { x1: s.x1, y1: s.y1, x2: s.x2, y2: s.y2, opacity: s.opacity, stroke: s.stroke, strokeWidth: s.strokeWidth };
    });
    E.VIEWS.forEach(function (v) { out.views[v] = t.views[v]; });
    return out;
  }
  function lerpFrame(a, b, t) {
    var out = { marks: {}, ribbons: {}, stems: {}, views: {} };
    Object.keys(b.marks).forEach(function (k) {
      var m0 = a.marks[k] || b.marks[k], m1 = b.marks[k];
      out.marks[k] = {
        x: lerp(m0.x, m1.x, t), y: lerp(m0.y, m1.y, t), w: lerp(m0.w, m1.w, t), h: lerp(m0.h, m1.h, t), r: lerp(m0.r, m1.r, t),
        opacity: lerp(m0.opacity, m1.opacity, t), fill: m1.fill, stroke: m1.stroke, strokeWidth: m1.strokeWidth
      };
    });
    Object.keys(b.ribbons).forEach(function (k) {
      var r0 = a.ribbons[k], r1 = b.ribbons[k];
      out.ribbons[k] = { d: r1.d, opacity: lerp(r0 ? r0.opacity : 0, r1.opacity, t), stroke: r1.stroke, strokeWidth: r1.strokeWidth };
    });
    Object.keys(b.stems).forEach(function (k) {
      var s0 = a.stems[k], s1 = b.stems[k];
      out.stems[k] = {
        x1: lerp(s0 ? s0.x1 : s1.x1, s1.x1, t), y1: lerp(s0 ? s0.y1 : s1.y1, s1.y1, t),
        x2: lerp(s0 ? s0.x2 : s1.x2, s1.x2, t), y2: lerp(s0 ? s0.y2 : s1.y2, s1.y2, t),
        opacity: lerp(s0 ? s0.opacity : 0, s1.opacity, t), stroke: s1.stroke, strokeWidth: s1.strokeWidth
      };
    });
    E.VIEWS.forEach(function (v) { out.views[v] = lerp(a.views[v] || 0, b.views[v] || 0, t); });
    return out;
  }

  // ------------------------------------------------------------ DOM 缓存与一次性搭建
  function cacheDom() {
    dom.wrap = $('[data-testid="chart-wrap"]');
    dom.svg = $('#chart');
    dom.staticLayers = $('#static-layers');
    dom.ribbonLayer = $('#ribbon-layer');
    dom.stemLayer = $('#stem-layer');
    dom.markLayer = $('#mark-layer');
    dom.dynLayer = $('#dyn-layer');
    dom.tooltip = $('[data-testid="tooltip"]');
    dom.toast = $('[data-testid="toast"]');
    dom.tabs = $('[data-testid="view-tabs"]');
    dom.legend = $('[data-testid="legend"]');
    dom.slotGroup = $('[data-testid="slot-group"]');
    dom.play = $('[data-testid="play-toggle"]');
    dom.speed = $('[data-testid="speed-select"]');
    dom.title = $('[data-testid="chart-title"]');
    dom.eyebrow = $('[data-testid="view-eyebrow"]');
    dom.subtitle = $('[data-testid="view-subtitle"]');
    dom.hint = $('[data-testid="view-hint"]');
    dom.insight = $('[data-testid="insight"]');
    dom.live = $('[data-testid="live-status"]');
    dom.chip = $('[data-testid="line-chip"]');
    dom.chartDesc = $('#chart-desc');
    dom.profileTitle = $('[data-testid="profile-title"]');
    dom.profileName = $('[data-testid="profile-name"]');
    dom.profileBadge = $('[data-testid="profile-badge"]');
    dom.profileList = $('[data-testid="profile-list"]');
    dom.clearSel = $('[data-testid="clear-selection"]');
    dom.exportSvg = $('[data-testid="export-svg"]');
    dom.exportCsv = $('[data-testid="export-csv"]');
    dom.copyLink = $('[data-testid="copy-link"]');
    dom.linkStatus = $('[data-testid="link-status"]');
    dom.tableToggle = $('[data-testid="table-toggle"]');
    dom.tableWrap = $('[data-testid="data-table-wrap"]');
    dom.tableBody = $('[data-testid="table-body"]');
    dom.heroCounts = $('#hero-counts');
    dom.heroMeta = $('#hero-meta');
    E.VIEWS.forEach(function (v) { tabEls[v] = document.querySelector('[data-testid="view-tab"][data-view="' + v + '"]'); });
  }

  function fillStaticCopy() {
    var k = E.kpi(model);
    ['total', 'am', 'pm', 'load', 'dorm', 'work'].forEach(function (key) {
      var v = $('[data-testid="kpi-' + key + '"]'), s = $('[data-testid="kpi-' + key + '-sub"]');
      if (v) v.textContent = k[key].value;
      if (s) s.textContent = k[key].sub;
    });
    dom.heroCounts.textContent = model.lines.length + ' 线 · ' + model.rows.length + ' 站席 · ' + model.meta.station_count + ' 座车站 · ' + model.meta.interchange_count + ' 换乘站';
    dom.heroMeta.textContent = '全日进站 ' + E.fmtInt(model.totalBoardings) + ' 人次 ｜ 典型工作日 ｜ 全部虚构合成';
  }

  function buildTable() {
    var tr = document.querySelector('thead tr');
    tr.innerHTML = E.TABLE_COLS.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('');
    var rows = model.rows.map(function (r) {
      var cells = E.tableRow(model, r);
      return '<tr data-key="' + r.slot_id + '">' + cells.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>';
    });
    dom.tableBody.innerHTML = rows.join('');
  }
  function $g(sel, root) { return (root || document).querySelector(sel); }

  function buildMarks() {
    dom.markLayer.innerHTML = model.rows.map(function (r) {
      return '<path class="mark" data-testid="mark" data-slot="' + r.slot_id + '" data-line="' + r.line + '" data-station="' + esc(r.station) + '" data-station-id="' + r.station_id + '" d="" fill="' + r.lineColor + '" stroke="none" stroke-width="0"/>';
    }).join('');
    model.rows.forEach(function (r) {
      var el = dom.markLayer.querySelector('[data-slot="' + r.slot_id + '"]');
      markEls[r.slot_id] = el;
      el.addEventListener('pointerenter', onMarkEnter);
      el.addEventListener('pointermove', onMarkMove);
      el.addEventListener('pointerleave', onMarkLeave);
      el.addEventListener('click', onMarkClick);
    });
    dom.ribbonLayer.innerHTML = model.rows.map(function (r) {
      return '<path class="ribbon" data-testid="ribbon" data-slot="' + r.slot_id + '" data-line="' + r.line + '" data-dest="' + esc(r.dest) + '" fill="' + r.lineColor + '" opacity="0" d=""/>';
    }).join('');
    model.rows.forEach(function (r) { ribbonEls[r.slot_id] = dom.ribbonLayer.querySelector('[data-slot="' + r.slot_id + '"]'); });
    dom.stemLayer.innerHTML = model.rows.map(function (r) {
      return '<line data-testid="stem" data-slot="' + r.slot_id + '" data-line="' + r.line + '" stroke="' + r.lineColor + '" stroke-width="1.2" stroke-linecap="round" opacity="0" x1="0" y1="0" x2="0" y2="0"/>';
    }).join('');
    model.rows.forEach(function (r) { stemEls[r.slot_id] = dom.stemLayer.querySelector('[data-slot="' + r.slot_id + '"]'); });
  }

  function buildLegend() {
    dom.legend.innerHTML = model.lines.map(function (ln) {
      return '<button type="button" class="legend-item" data-testid="legend-item" data-line="' + ln.id + '" aria-pressed="false"><span class="dot dot-' + ln.id + '"></span><span class="legend-name">' + esc(ln.id.slice(1) + ' ' + ln.name) + '</span></button>';
    }).join('');
    model.lines.forEach(function (ln) {
      var el = dom.legend.querySelector('[data-line="' + ln.id + '"]');
      legendEls[ln.id] = el;
      el.addEventListener('click', function () { toggleLine(ln.id); });
    });
  }

  function buildSlots() {
    dom.slotGroup.innerHTML = model.slotLabels.map(function (lab, i) {
      var n = i + 1;
      return '<button type="button" class="slot-btn" role="radio" data-testid="slot-btn" data-slot="' + n + '" aria-checked="false" tabindex="-1" aria-label="第 ' + n + ' 时段 ' + lab + '">' + esc(lab) + '</button>';
    }).join('');
    for (var n = 1; n <= 12; n++) {
      (function (nn) {
        var el = dom.slotGroup.querySelector('[data-slot="' + nn + '"]');
        slotEls[nn] = el;
        el.addEventListener('click', function () { setState({ slot: nn }, { source: 'slot' }); });
      })(n);
    }
  }

  // ------------------------------------------------------------ 静态层 / 尺寸
  function buildStatic() {
    dom.staticLayers.innerHTML = E.staticMarkup(model, W, H, compact, false);
    E.VIEWS.forEach(function (v) {
      staticEls[v] = dom.staticLayers.querySelector('[data-layer="' + v + '"]');
      if (staticEls[v]) staticEls[v].setAttribute('opacity', '0');
    });
    staticBuilt = true;
  }
  function measure() {
    var w = Math.round(dom.wrap.clientWidth);
    if (!w) w = 880;
    var cmp = w < 560;
    if (staticBuilt && w === W && cmp === compact) return false;
    W = w; compact = cmp; H = compact ? 460 : 500;
    dom.svg.setAttribute('width', String(W));
    dom.svg.setAttribute('height', String(H));
    dom.svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    buildStatic();
    return true;
  }

  // ------------------------------------------------------------ 状态、深链、文案
  function updateChrome() {
    var body = document.body;
    body.dataset.view = state.view;
    body.dataset.slot = String(state.slot);
    body.dataset.line = state.line || '';
    body.dataset.selected = state.seat || '';
    body.dataset.playing = playing ? 'true' : 'false';
    E.VIEWS.forEach(function (v, i) {
      var t = tabEls[v];
      if (!t) return;
      var on = v === state.view;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.setAttribute('tabindex', on ? '0' : '-1');
    });
    for (var n = 1; n <= 12; n++) {
      var b = slotEls[n];
      if (!b) continue;
      var on2 = n === state.slot;
      b.classList.toggle('is-active', on2);
      b.setAttribute('aria-checked', on2 ? 'true' : 'false');
      b.setAttribute('tabindex', on2 ? '0' : '-1');
    }
    model.lines.forEach(function (ln) {
      var el = legendEls[ln.id];
      if (!el) return;
      var on3 = state.line === ln.id;
      el.setAttribute('aria-pressed', on3 ? 'true' : 'false');
      el.classList.toggle('is-active', on3);
    });
    var slotLab = model.slotLabels[state.slot - 1];
    var idx = E.VIEWS.indexOf(state.view);
    dom.eyebrow.textContent = '视图 ' + (idx + 1) + ' / 5 · ' + E.VIEW_TITLE[state.view];
    dom.title.textContent = E.VIEW_TITLE[state.view] + ' · ' + slotLab;
    dom.subtitle.textContent = E.viewSubtitle(model, state.view, state.slot);
    dom.hint.textContent = HINTS[state.view];
    dom.insight.textContent = E.insight(model, state.view, state.slot);
    var lineTxt = state.line ? (state.line + ' ' + model.lineStats[state.line].name) : '全线网';
    dom.chip.textContent = state.line ? (state.line + ' ' + model.lineStats[state.line].name) : '全部线路';
    var seatTxt = state.seat ? ' · 选中 ' + model.byId[state.seat].station + '（' + state.seat + '）' : '';
    dom.live.textContent = '当前：' + E.VIEW_TITLE[state.view] + ' · ' + slotLab + ' · ' + lineTxt + seatTxt;
    dom.play.textContent = playing ? '⏸ 暂停' : '▶ 播放一天';
    dom.play.setAttribute('aria-pressed', playing ? 'true' : 'false');
    var desc = '视图：' + E.VIEW_TITLE[state.view] + '；时段：' + slotLab + '；' + E.insight(model, state.view, state.slot);
    if (state.seat) desc += ' 当前选中站席：' + model.byId[state.seat].station + '（' + state.seat + '）。';
    if (state.line) desc += ' 当前聚焦线路：' + state.line + ' ' + model.lineStats[state.line].name + '。';
    dom.chartDesc.textContent = desc;
    renderProfile();
  }

  function renderProfile() {
    var pd = E.profileData(model, state);
    dom.profileTitle.textContent = pd.title;
    dom.profileName.textContent = pd.name;
    dom.profileBadge.textContent = pd.badge;
    dom.profileList.innerHTML = pd.rows.map(function (r) {
      return '<div class="profile-row" data-key="' + r.key + '"><span>' + esc(r.label) + '</span><b data-testid="profile-' + r.key + '">' + esc(r.value) + '</b></div>';
    }).join('');
    dom.clearSel.hidden = !(state.seat || state.line);
  }

  function writeHash(force) {
    var h = E.buildHash(state);
    if (!force && location.hash === h) return;
    try { history.replaceState(null, '', h); } catch (e) { try { location.hash = h; } catch (e2) { /* ignore */ } }
  }

  // ------------------------------------------------------------ 帧与动画
  function applyFrame(c) {
    if (!c) return;
    E.VIEWS.forEach(function (v) {
      var g = staticEls[v];
      if (!g) return;
      g.setAttribute('opacity', f(c.views[v]));
      g.setAttribute('data-visible', c.views[v] > 0.5 ? 'true' : 'false');
    });
    dom.dynLayer.setAttribute('opacity', f(c.views[state.view] === undefined ? 1 : c.views[state.view]));
    var selId = state.seat, selRow = selId ? model.byId[selId] : null;
    model.rows.forEach(function (r) {
      var el = markEls[r.slot_id], m = c.marks[r.slot_id];
      if (!el || !m) return;
      el.setAttribute('d', E.markPath(m.x, m.y, m.w, m.h, m.r));
      el.setAttribute('fill', m.fill);
      el.setAttribute('opacity', f(m.opacity));
      el.setAttribute('stroke', m.stroke || 'none');
      el.setAttribute('stroke-width', String(m.strokeWidth || 0));
      el.setAttribute('data-x', f(m.x)); el.setAttribute('data-y', f(m.y));
      el.setAttribute('data-w', f(m.w)); el.setAttribute('data-h', f(m.h)); el.setAttribute('data-r', f(m.r));
      el.setAttribute('data-cx', f(m.x + m.w / 2)); el.setAttribute('data-cy', f(m.y + m.h / 2));
      el.setAttribute('data-opacity', f(m.opacity));
      el.setAttribute('data-fill', m.fill);
      el.setAttribute('data-visible', m.opacity > 0.01 ? 'true' : 'false');
      el.setAttribute('data-selected', selId === r.slot_id ? 'true' : 'false');
      el.setAttribute('data-related', selRow && selRow.slot_id !== r.slot_id && selRow.station_id === r.station_id ? 'true' : 'false');
      var rb = c.ribbons[r.slot_id];
      var rEl = ribbonEls[r.slot_id];
      if (rEl) {
        if (rb) {
          rEl.setAttribute('d', rb.d);
          rEl.setAttribute('opacity', f(rb.opacity));
          rEl.setAttribute('stroke', rb.stroke || 'none');
          rEl.setAttribute('stroke-width', String(rb.strokeWidth || 0));
          rEl.setAttribute('data-opacity', f(rb.opacity));
          rEl.setAttribute('data-visible', rb.opacity > 0.02 ? 'true' : 'false');
          rEl.setAttribute('data-value', String(model.H[r.slot_id][state.slot].flow));
        } else {
          rEl.setAttribute('d', '');
          rEl.setAttribute('opacity', '0');
          rEl.setAttribute('data-opacity', '0');
          rEl.setAttribute('data-visible', 'false');
          rEl.setAttribute('data-value', '0');
        }
      }
      var sm = c.stems[r.slot_id];
      var sEl = stemEls[r.slot_id];
      if (sEl) {
        if (sm) {
          sEl.setAttribute('x1', f(sm.x1)); sEl.setAttribute('y1', f(sm.y1));
          sEl.setAttribute('x2', f(sm.x2)); sEl.setAttribute('y2', f(sm.y2));
          sEl.setAttribute('opacity', f(sm.opacity));
          sEl.setAttribute('stroke-width', f(sm.strokeWidth || 1.2));
          sEl.setAttribute('data-opacity', f(sm.opacity));
          sEl.setAttribute('data-visible', sm.opacity > 0.02 ? 'true' : 'false');
          sEl.setAttribute('data-load', String(model.H[r.slot_id][state.slot].load));
        } else {
          sEl.setAttribute('opacity', '0');
          sEl.setAttribute('data-opacity', '0');
          sEl.setAttribute('data-visible', 'false');
          sEl.setAttribute('data-load', '0');
        }
      }
    });
  }

  function setAnimating(on) {
    document.body.dataset.animating = on ? 'true' : 'false';
    if (!on) document.body.dataset.animT = '1';
  }
  function animateTo(target, dur) {
    if (anim && anim.raf) cancelAnimationFrame(anim.raf);
    anim = null;
    if (!cur || !dur || reduced) {
      cur = target;
      applyFrame(cur);
      setAnimating(false);
      return;
    }
    anim = { from: cur, to: target, start: performance.now(), dur: dur, raf: 0 };
    setAnimating(true);
    document.body.dataset.animT = '0';
    var step = function (now) {
      if (!anim) return;
      var t = Math.min(1, (now - anim.start) / anim.dur);
      if (t < 0) t = 0;
      var e = 1 - Math.pow(1 - t, 3);
      document.body.dataset.animT = e.toFixed(4);
      cur = lerpFrame(anim.from, anim.to, e);
      applyFrame(cur);
      if (t < 1) {
        anim.raf = requestAnimationFrame(step);
      } else {
        cur = anim.to;
        applyFrame(cur);
        anim = null;
        setAnimating(false);
      }
    };
    anim.raf = requestAnimationFrame(step);
  }

  function setState(patch, opts) {
    opts = opts || {};
    var next = E.normalizeState(model, {
      view: patch.view !== undefined ? patch.view : state.view,
      slot: patch.slot !== undefined ? patch.slot : state.slot,
      line: patch.line !== undefined ? patch.line : state.line,
      seat: patch.seat !== undefined ? patch.seat : state.seat
    });
    if (next.view === state.view && next.slot === state.slot && next.line === state.line && next.seat === state.seat) return;
    var old = state;
    state = next;
    var dView = old.view !== next.view, dSlot = old.slot !== next.slot;
    var dur = (reduced || opts.instant) ? 0 : (dView ? E.MS.view : dSlot ? E.MS.slot : E.MS.select);
    hideTooltip();
    updateChrome();
    if (opts.hash !== false) writeHash();
    if (playing && opts.source !== 'play' && opts.source !== 'init') scheduleNext();
    var target = E.layout(model, state, W, H, compact);
    dom.dynLayer.innerHTML = E.dynMarkup(model, state, target, compact);
    animateTo(target, dur);
    if (opts.focusTab && tabEls[state.view]) tabEls[state.view].focus();
    if (opts.focusSlot && slotEls[state.slot]) slotEls[state.slot].focus();
  }

  // ------------------------------------------------------------ 交互处理
  function toggleLine(lid) {
    var seat = state.seat;
    if (state.line === lid) {
      setState({ line: '', seat: (seat && model.byId[seat].line === lid) ? '' : seat }, { source: 'legend' });
    } else {
      setState({ line: lid, seat: (seat && model.byId[seat].line !== lid) ? '' : seat }, { source: 'legend' });
    }
  }
  function onMarkClick(ev) {
    var id = ev.currentTarget.dataset.slot;
    var r = model.byId[id];
    hideTooltip();
    if (state.seat === id) setState({ seat: '' }, { source: 'mark' });
    else setState({ seat: id, line: r.line }, { source: 'mark' });
  }
  function onMarkEnter(ev) {
    var id = ev.currentTarget.dataset.slot;
    dom.tooltip.innerHTML = tooltipHtml(id);
    dom.tooltip.hidden = false;
    positionTooltip(ev);
  }
  function onMarkMove(ev) { if (!dom.tooltip.hidden) positionTooltip(ev); }
  function onMarkLeave() { hideTooltip(); }
  function positionTooltip(ev) {
    var tw = 276, th = 170;
    var x = Math.min(ev.clientX + 14, window.innerWidth - tw - 8);
    if (x < 8) x = 8;
    var y = ev.clientY + 16;
    if (y + th > window.innerHeight - 8) y = Math.max(8, ev.clientY - th - 10);
    dom.tooltip.style.left = x + 'px';
    dom.tooltip.style.top = y + 'px';
  }
  function hideTooltip() { if (dom.tooltip) dom.tooltip.hidden = true; }
  function tooltipHtml(id) {
    var r = model.byId[id], h = model.H[id][state.slot];
    var rows = [
      ['时段', model.slotLabels[state.slot - 1]],
      ['进站', E.fmtInt(h.b) + ' 人次'],
      ['出站', E.fmtInt(h.a) + ' 人次'],
      ['净潮汐', E.signed(h.net) + ' 人次'],
      ['站台负荷', h.load + '%'],
      ['主去向', r.dest + ' · ' + r.dest_share + '%']
    ];
    return '<div class="tt-title"><b>' + esc(r.station) + '</b> · ' + esc(r.line + ' ' + r.lineName) + ' · 第 ' + r.seq + ' 站' + (r.interchange ? ' · 换乘站' : '') + '</div>' +
      rows.map(function (p) { return '<div class="tt-row"><span>' + esc(p[0]) + '</span><b>' + esc(p[1]) + '</b></div>'; }).join('');
  }

  function togglePlay() {
    playing = !playing;
    document.body.dataset.playing = playing ? 'true' : 'false';
    dom.play.textContent = playing ? '⏸ 暂停' : '▶ 播放一天';
    dom.play.setAttribute('aria-pressed', playing ? 'true' : 'false');
    if (playing) scheduleNext();
    else if (playTimer) { clearTimeout(playTimer); playTimer = null; }
  }
  function baseMs() { return reduced ? 1200 : Math.round(1400 / speed); }
  function scheduleNext() {
    if (playTimer) { clearTimeout(playTimer); playTimer = null; }
    if (!playing) return;
    playTimer = setTimeout(function () {
      playTimer = null;
      if (!playing) return;
      var next = state.slot % 12 + 1;
      setState({ slot: next }, { source: 'play' });
      scheduleNext();
    }, baseMs());
  }

  function clearAll() {
    if (!state.seat && !state.line) return;
    setState({ seat: '', line: '' }, { source: 'clear' });
  }
  function onKey(ev) {
    if (ev.defaultPrevented) return;
    if (ev.altKey || ev.ctrlKey || ev.metaKey) return;
    var t = ev.target;
    var tag = t && t.tagName ? t.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'select' || tag === 'textarea') return;
    var key = ev.key;
    if (key >= '1' && key <= '5') { ev.preventDefault(); setState({ view: E.VIEWS[Number(key) - 1] }, { source: 'key' }); return; }
    if (key === 'ArrowLeft' || key === 'ArrowRight') {
      ev.preventDefault();
      var next = key === 'ArrowRight' ? (state.slot % 12 + 1) : (state.slot === 1 ? 12 : state.slot - 1);
      setState({ slot: next }, { source: 'key' });
      return;
    }
    if (key === 'Escape') { if (state.seat || state.line) { ev.preventDefault(); clearAll(); } return; }
    if (key === ' ' || key === 'p' || key === 'P') {
      if (key === ' ' && (tag === 'button' || tag === 'a' || tag === 'summary')) return;
      ev.preventDefault();
      togglePlay();
    }
  }

  // ------------------------------------------------------------ 导出与复制
  function setStatus(msg) { dom.linkStatus.textContent = msg; }
  function showToast(msg) {
    dom.toast.textContent = msg;
    dom.toast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { dom.toast.hidden = true; toastTimer = null; }, 2800);
  }
  function download(filename, text, mime) {
    var blob = new Blob([text], { type: mime });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
  }
  function exportSvg() {
    var name = 'lancheng-pulse-2026-' + state.view + '-s' + state.slot + '.svg';
    download(name, E.posterSvg(model, state), 'image/svg+xml;charset=utf-8');
    setStatus('已导出当前视图：' + name);
    showToast('已导出 ' + name);
  }
  function exportCsv() {
    var name = 'lancheng-pulse-2026-stations.csv';
    download(name, E.csvText(model), 'text/csv;charset=utf-8');
    setStatus('已导出数据表：' + name);
    showToast('已导出 ' + name);
  }
  function copyLink() {
    var url = location.href;
    function ok() { setStatus('链接已复制'); showToast('链接已复制'); }
    function fail() { setStatus('复制失败：请手动复制地址栏链接'); showToast('复制失败：请手动复制地址栏链接'); }
    function fallback() {
      try {
        var ta = document.createElement('textarea');
        ta.value = url;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        ta.style.top = '0';
        document.body.appendChild(ta);
        ta.select();
        var okc = false;
        try { okc = document.execCommand('copy'); } catch (e) { okc = false; }
        document.body.removeChild(ta);
        if (okc) ok(); else fail();
      } catch (e) { fail(); }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(ok, fallback);
    } else fallback();
  }

  // ------------------------------------------------------------ 事件绑定
  function bindEvents() {
    E.VIEWS.forEach(function (v) {
      tabEls[v].addEventListener('click', function () { setState({ view: v }, { source: 'tab' }); });
    });
    dom.tabs.addEventListener('keydown', function (ev) {
      var t = ev.target.closest ? ev.target.closest('[role="tab"]') : null;
      if (!t) return;
      var idx = E.VIEWS.indexOf(t.dataset.view), next = null;
      if (ev.key === 'ArrowRight' || ev.key === 'ArrowDown') next = (idx + 1) % E.VIEWS.length;
      else if (ev.key === 'ArrowLeft' || ev.key === 'ArrowUp') next = (idx - 1 + E.VIEWS.length) % E.VIEWS.length;
      else if (ev.key === 'Home') next = 0;
      else if (ev.key === 'End') next = E.VIEWS.length - 1;
      if (next == null) return;
      ev.preventDefault();
      ev.stopPropagation();
      var v = E.VIEWS[next];
      setState({ view: v }, { source: 'tab' });
      if (tabEls[v]) tabEls[v].focus();
    });
    dom.slotGroup.addEventListener('keydown', function (ev) {
      var t = ev.target.closest ? ev.target.closest('[role="radio"]') : null;
      if (!t) return;
      var c = Number(t.dataset.slot), next = null;
      if (ev.key === 'ArrowRight' || ev.key === 'ArrowDown') next = c % 12 + 1;
      else if (ev.key === 'ArrowLeft' || ev.key === 'ArrowUp') next = c === 1 ? 12 : c - 1;
      else if (ev.key === 'Home') next = 1;
      else if (ev.key === 'End') next = 12;
      if (next == null) return;
      ev.preventDefault();
      ev.stopPropagation();
      setState({ slot: next }, { source: 'slot' });
      if (slotEls[next]) slotEls[next].focus();
    });
    window.addEventListener('keydown', onKey);
    dom.play.addEventListener('click', togglePlay);
    dom.speed.addEventListener('change', function () {
      speed = Number(dom.speed.value) || 1;
      if (playing) scheduleNext();
    });
    dom.tableToggle.addEventListener('click', function () {
      var open = dom.tableWrap.hidden;
      dom.tableWrap.hidden = !open;
      dom.tableToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      dom.tableToggle.textContent = open ? '收起数据表' : '展开数据表';
    });
    dom.exportSvg.addEventListener('click', exportSvg);
    dom.exportCsv.addEventListener('click', exportCsv);
    dom.copyLink.addEventListener('click', copyLink);
    dom.clearSel.addEventListener('click', clearAll);
    window.addEventListener('hashchange', function () {
      var next = E.normalizeState(model, E.parseHash(location.hash));
      if (next.view === state.view && next.slot === state.slot && next.line === state.line && next.seat === state.seat) {
        if (location.hash !== E.buildHash(state)) writeHash(true);
        return;
      }
      setState(next, { source: 'hash' });
    });
    window.addEventListener('resize', function () {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () { resizeTimer = null; onResize(); }, 70);
    });
    if (window.matchMedia) {
      var mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      reduced = !!mq.matches;
      if (mq.addEventListener) mq.addEventListener('change', function (e) { reduced = !!e.matches; });
    }
  }

  function onResize() {
    if (anim && anim.raf) { cancelAnimationFrame(anim.raf); anim = null; }
    setAnimating(false);
    var changed = measure();
    if (!changed) return;
    var target = E.layout(model, state, W, H, compact);
    cur = target;
    dom.dynLayer.innerHTML = E.dynMarkup(model, state, target, compact);
    applyFrame(cur);
  }

  // ------------------------------------------------------------ 启动
  function init() {
    model = E.buildModel(DATA);
    cacheDom();
    fillStaticCopy();
    buildTable();
    buildMarks();
    buildLegend();
    buildSlots();
    bindEvents();
    reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    state = E.normalizeState(model, E.parseHash(location.hash));
    measure();
    var target = E.layout(model, state, W, H, compact);
    cur = cloneTarget(target);
    dom.dynLayer.innerHTML = E.dynMarkup(model, state, target, compact);
    updateChrome();
    applyFrame(cur);
    writeHash(true);
    setAnimating(false);
    document.body.dataset.ready = 'true';
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
