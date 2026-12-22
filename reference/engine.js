/* 岚城脉搏 · 2026 线网运行图鉴 —— 纯函数引擎（口径 / 模型 / 五视图布局 / 静态层与动态层 / 导出海报）。
 * 不依赖 DOM；由 app.js 调用；tests/oracle.py 只读 input/data/ 独立复算，不引用本文件。
 */
(function (root) {
  'use strict';

  var VIEWS = ['network', 'load', 'flow', 'tide', 'stress'];
  var VIEW_TITLE = { network: '线网图', load: '断面负荷', flow: '通勤冲积', tide: '潮汐差', stress: '满载榜' };
  var MS = { view: 600, slot: 420, select: 260 };
  var COLORS = {
    ink: '#111418', muted: '#5B6470', faint: '#8A93A0', paper: '#FFFFFF', mapbg: '#F5F6F2', grid: '#E7E9E3',
    yellow: '#FFD447', red: '#D92D20', rule: '#D8DBD3', white: '#FFFFFF'
  };
  var HEAT_BUCKETS = [
    { max: 69, fill: '#E8F0E2', light: false, label: '<70' },
    { max: 84, fill: '#F5E39B', light: false, label: '70–84' },
    { max: 99, fill: '#F7C05A', light: false, label: '85–99' },
    { max: 109, fill: '#E4572E', light: true, label: '100–109' },
    { max: 119, fill: '#C62828', light: true, label: '110–119' },
    { max: 100000, fill: '#8E1418', light: true, label: '≥120' }
  ];
  var NET_STEPS = [500, 1000, 2000, 2500, 5000, 10000];
  var SORT_TIE = function (a, b) { return a < b ? -1 : a > b ? 1 : 0; };

  // ------------------------------------------------------------ 基础工具
  function halfUp(num, den) { return Math.floor((num + den / 2) / den); }
  function fmtInt(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function signed(n) { return (n > 0 ? '+' : n < 0 ? '-' : '') + fmtInt(Math.abs(n)); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function f(n) { return String(Math.round(n * 100) / 100); }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function sum(arr, fn) { var s = 0; for (var i = 0; i < arr.length; i++) s += fn ? fn(arr[i]) : arr[i]; return s; }
  function heatOf(load) {
    for (var i = 0; i < HEAT_BUCKETS.length; i++) if (load <= HEAT_BUCKETS[i].max) return HEAT_BUCKETS[i];
    return HEAT_BUCKETS[HEAT_BUCKETS.length - 1];
  }

  // ------------------------------------------------------------ 模型（口径）
  function buildModel(data) {
    var meta = data.meta, lines = data.lines, dests = data.destinations;
    var lineById = {}, destById = {}, destByName = {};
    lines.forEach(function (l, i) { l.index = i; lineById[l.id] = l; });
    dests.forEach(function (d, i) { d.index = i; destById[d.id] = d; destByName[d.name] = d; });
    var slotLabels = meta.slot_labels;
    var rows = data.stations.map(function (s, i) {
      var l = lineById[s.line];
      return {
        slot_id: s.slot_id, line: s.line, seq: s.seq, station: s.station, station_id: s.station_id,
        interchange: !!s.interchange, dest: s.dest, dest_share: s.dest_share, u: s.u, v: s.v,
        index: i, lineName: l.name, lineColor: l.color, kind: l.kind, lineIndex: l.index,
        destIndex: destByName[s.dest].index
      };
    });
    var byId = {}; rows.forEach(function (r) { byId[r.slot_id] = r; });
    var H = {};
    rows.forEach(function (r) { H[r.slot_id] = [null]; });
    data.hourly.forEach(function (h) {
      var r = byId[h.slot_id];
      var flow = halfUp(h.boardings * r.dest_share, 100);
      var net = h.boardings - h.alightings;
      H[h.slot_id][h.slot] = { b: h.boardings, a: h.alightings, load: h.load, net: net, flow: flow };
    });
    var byStation = {};
    rows.forEach(function (r) {
      var arr = H[r.slot_id], tb = 0, ta = 0, tf = 0, pl = -1, pls = 1;
      for (var sl = 1; sl <= 12; sl++) {
        var x = arr[sl]; tb += x.b; ta += x.a; tf += x.flow;
        if (x.load > pl) { pl = x.load; pls = sl; }
      }
      r.total = tb; r.totalAlight = ta; r.flowTotal = tf; r.peakLoad = pl; r.peakLoadSlot = pls;
      r.amB = arr[5].b; r.amA = arr[5].a; r.netAm = arr[5].net;
      r.pmB = arr[10].b; r.pmA = arr[10].a; r.netPm = arr[10].net;
      (byStation[r.station_id] = byStation[r.station_id] || []).push(r);
    });
    rows.forEach(function (r) {
      r.partner = ''; r.partnerLine = '';
      if (r.interchange) {
        var p = byStation[r.station_id].filter(function (x) { return x.slot_id !== r.slot_id; })[0];
        if (p) { r.partner = p.slot_id; r.partnerLine = p.line; }
      }
    });
    // 各时段聚合
    var bySlot = [null];
    var netAbsMax = 0, loadGlobalMax = -1;
    for (var sl = 1; sl <= 12; sl++) {
      var rs = rows.map(function (r) {
        var x = H[r.slot_id][sl];
        return { slot_id: r.slot_id, station: r.station, line: r.line, lineName: r.lineName, dest: r.dest, b: x.b, a: x.a, load: x.load, net: x.net, flow: x.flow };
      });
      var boardings = sum(rs, function (x) { return x.b; });
      var alightings = sum(rs, function (x) { return x.a; });
      var flowTotal = sum(rs, function (x) { return x.flow; });
      var lineB = {}, lineF = {}, destF = {};
      lines.forEach(function (l) { lineB[l.id] = 0; lineF[l.id] = 0; });
      dests.forEach(function (d) { destF[d.name] = 0; });
      rs.forEach(function (x) { lineB[x.line] += x.b; lineF[x.line] += x.flow; destF[x.dest] += x.flow; });
      var topLoad = -1, topCells = [], minLoad = 1e9, ge100 = 0;
      rs.forEach(function (x) {
        if (x.load > topLoad) { topLoad = x.load; topCells = [x]; }
        else if (x.load === topLoad) topCells.push(x);
        if (x.load < minLoad) minLoad = x.load;
        if (x.load >= 100) ge100 += 1;
        if (Math.abs(x.net) > netAbsMax) netAbsMax = Math.abs(x.net);
        if (x.load > loadGlobalMax) loadGlobalMax = x.load;
      });
      var topLine = lines[0], topLineVal = -1;
      lines.forEach(function (l) { if (lineB[l.id] > topLineVal) { topLineVal = lineB[l.id]; topLine = l; } });
      var topFlowLine = lines[0], topFlowLineVal = -1;
      lines.forEach(function (l) { if (lineF[l.id] > topFlowLineVal) { topFlowLineVal = lineF[l.id]; topFlowLine = l; } });
      var topDest = dests[0], topDestVal = -1;
      dests.forEach(function (d) { if (destF[d.name] > topDestVal) { topDestVal = destF[d.name]; topDest = d; } });
      var maxB = -1, maxBRow = null, minB = 1e9, minBRow = null;
      rs.forEach(function (x) { if (x.b > maxB) { maxB = x.b; maxBRow = x; } if (x.b < minB) { minB = x.b; minBRow = x; } });
      var netMaxRow = rs[0], netMinRow = rs[0];
      rs.forEach(function (x) { if (x.net > netMaxRow.net) netMaxRow = x; if (x.net < netMinRow.net) netMinRow = x; });
      var top3 = rs.slice().sort(function (a, b) { return b.load - a.load || SORT_TIE(a.slot_id, b.slot_id); }).slice(0, 3);
      bySlot.push({
        slot: sl, label: slotLabels[sl - 1], boardings: boardings, alightings: alightings,
        net: boardings - alightings, flowTotal: flowTotal,
        lineB: lineB, lineF: lineF, destF: destF,
        topLine: topLine, topLineVal: topLineVal, topFlowLine: topFlowLine, topFlowLineVal: topFlowLineVal,
        topDest: topDest, topDestVal: topDestVal, topStation: maxBRow, minStation: minBRow,
        topLoad: topLoad, topCells: topCells.sort(function (a, b) { return SORT_TIE(a.slot_id, b.slot_id); }),
        minLoad: minLoad, ge100: ge100, top3: top3,
        netMax: netMaxRow, netMin: netMinRow,
        rows: rs
      });
    }
    // 线路档案
    var lineStats = {};
    lines.forEach(function (l) {
      var lrs = rows.filter(function (r) { return r.line === l.id; });
      var total = sum(lrs, function (r) { return r.total; });
      var alight = sum(lrs, function (r) { return r.totalAlight; });
      var flowTotal = sum(lrs, function (r) { return r.flowTotal; });
      var amNet = sum(lrs, function (r) { return r.netAm; });
      var loadSum = 0, n = 0;
      lrs.forEach(function (r) { for (var s = 1; s <= 12; s++) { loadSum += H[r.slot_id][s].load; n += 1; } });
      var peak = lrs.slice().sort(function (a, b) { return b.peakLoad - a.peakLoad || SORT_TIE(a.slot_id, b.slot_id); })[0];
      var top = lrs.slice().sort(function (a, b) { return b.total - a.total || SORT_TIE(a.slot_id, b.slot_id); })[0];
      var flowByDest = {};
      dests.forEach(function (d) { flowByDest[d.name] = 0; });
      lrs.forEach(function (r) { flowByDest[r.dest] += r.flowTotal; });
      var topDest = dests[0];
      dests.forEach(function (d) { if (flowByDest[d.name] > flowByDest[topDest.name]) topDest = d; });
      lineStats[l.id] = {
        id: l.id, name: l.name, color: l.color, kind: l.kind, total: total, totalAlight: alight,
        flowTotal: flowTotal, amNet: amNet, avgLoad: halfUp(loadSum, n),
        peak: peak, top: top, topDest: topDest, topDestVal: flowByDest[topDest.name],
        flowByDest: flowByDest, interchangeCount: lrs.filter(function (r) { return r.interchange; }).length
      };
    });
    var lineRank = lines.slice().sort(function (a, b) { return lineStats[b.id].total - lineStats[a.id].total || a.index - b.index; });
    lineRank.forEach(function (l, i) { lineStats[l.id].rank = i + 1; });
    // 全局 KPI
    var totalB = 0; bySlot.forEach(function (s) { if (s) totalB += s.boardings; });
    var totalA = 0; bySlot.forEach(function (s) { if (s) totalA += s.alightings; });
    var amSlot = 1, pmSlot = 1;
    for (var s1 = 1; s1 <= 12; s1++) if (bySlot[s1].boardings > bySlot[amSlot].boardings) amSlot = s1;
    for (var s2 = 7; s2 <= 12; s2++) if (bySlot[s2].boardings > bySlot[pmSlot].boardings) pmSlot = s2;
    var maxLoadCells = [];
    rows.forEach(function (r) {
      for (var s = 1; s <= 12; s++) if (H[r.slot_id][s].load === loadGlobalMax) maxLoadCells.push({ slot_id: r.slot_id, station: r.station, line: r.line, lineName: r.lineName, slot: s });
    });
    maxLoadCells.sort(function (a, b) { return SORT_TIE(a.slot_id, b.slot_id); });
    var amNetMax = bySlot[amSlot].netMax, amNetMin = bySlot[amSlot].netMin;
    var maxAbs = netAbsMax;
    var step = NET_STEPS[NET_STEPS.length - 1];
    for (var i = 0; i < NET_STEPS.length; i++) { if (3 * NET_STEPS[i] >= maxAbs) { step = NET_STEPS[i]; break; } }
    var netAxis = { max: 3 * step, step: step };
    var defaultLineId = lineRank[0].id;
    return {
      meta: meta, lines: lines, destinations: dests, rows: rows, byId: byId, H: H, bySlot: bySlot,
      lineStats: lineStats, lineRank: lineRank, destinationsById: destById,
      totalBoardings: totalB, totalAlightings: totalA,
      amSlot: amSlot, pmSlot: pmSlot,
      loadMax: loadGlobalMax, loadMaxCells: maxLoadCells, loadMaxSlot: maxLoadCells[0].slot,
      amNetMax: amNetMax, amNetMin: amNetMin,
      netAxis: netAxis, defaultLineId: defaultLineId,
      slotLabels: slotLabels, views: VIEWS, ms: MS
    };
  }

  // ------------------------------------------------------------ 状态 / 深链
  function normalizeState(m, raw) {
    raw = raw || {};
    var view = VIEWS.indexOf(raw.view) >= 0 ? raw.view : 'network';
    var slot = Number(raw.slot);
    if (!isFinite(slot) || Math.floor(slot) !== slot || slot < 1 || slot > 12) slot = 5;
    var line = raw.line && m.lineStats[raw.line] ? raw.line : '';
    var seat = raw.seat && m.byId[raw.seat] ? raw.seat : '';
    return { view: view, slot: slot, line: line, seat: seat };
  }
  function parseHash(hash) {
    var out = {};
    var s = String(hash || '').replace(/^#/, '');
    if (!s) return out;
    s.split('&').forEach(function (kv) {
      var p = kv.split('=');
      if (!p[0]) return;
      try { out[decodeURIComponent(p[0])] = decodeURIComponent(p.slice(1).join('=') || ''); } catch (e) { /* ignore */ }
    });
    return out;
  }
  function buildHash(state) {
    var parts = ['view=' + encodeURIComponent(state.view), 'slot=' + state.slot];
    if (state.line) parts.push('line=' + encodeURIComponent(state.line));
    if (state.seat) parts.push('seat=' + encodeURIComponent(state.seat));
    return '#' + parts.join('&');
  }

  // ------------------------------------------------------------ 文案与读数
  function kpi(m) {
    var am = m.bySlot[m.amSlot], pm = m.bySlot[m.pmSlot];
    var tie = m.loadMaxCells.map(function (c) { return c.station; }).join(' / ');
    var loadSlots = m.loadMaxCells.map(function (c) { return m.slotLabels[c.slot - 1]; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).join(' / ');
    var amMax = m.bySlot[m.amSlot].netMax, amMin = m.bySlot[m.amSlot].netMin;
    return {
      total: {
        value: fmtInt(m.totalBoardings),
        sub: m.lines.length + ' 线 · ' + m.rows.length + ' 站席 · ' + m.meta.interchange_count + ' 换乘站'
      },
      am: { value: am.label, sub: '进站 ' + fmtInt(am.boardings) + ' 人次 · 全天峰值' },
      pm: { value: pm.label, sub: '进站 ' + fmtInt(pm.boardings) + ' 人次 · 次高' },
      load: { value: m.loadMax + '%', sub: tie + ' 并列 · ' + loadSlots },
      dorm: { value: amMax.station, sub: '早高峰净进站 ' + signed(amMax.net) + ' · ' + amMax.lineName },
      work: { value: amMin.station, sub: '早高峰净进站 ' + signed(amMin.net) + ' · ' + amMin.lineName }
    };
  }

  function insight(m, view, slot) {
    var s = m.bySlot[slot], lab = s.label;
    if (view === 'network') {
      return lab + ' 全线进站 ' + fmtInt(s.boardings) + ' 人次；' + s.topLine.name + '以 ' + fmtInt(s.topLineVal) +
        ' 人次居首；最忙站席 ' + s.topStation.station + '（' + s.topStation.slot_id + '）' + fmtInt(s.topStation.b) + ' 人次。';
    }
    if (view === 'load') {
      var cells = s.topCells.map(function (c) { return c.station + '（' + c.slot_id + '）'; }).join('、') + (s.topCells.length > 1 ? '并列' : '');
      return lab + ' 最高负荷 ' + s.topLoad + '%：' + cells + '；≥100% 共 ' + s.ge100 + ' 席；最低 ' + s.minLoad + '%。';
    }
    if (view === 'flow') {
      return lab + ' 通勤客流 ' + fmtInt(s.flowTotal) + ' 人次；去向 ' + s.topDest.name + ' 最多（' + fmtInt(s.topDestVal) +
        ' 人次）；' + s.topFlowLine.name + ' 线路最多（' + fmtInt(s.topFlowLineVal) + ' 人次）。';
    }
    if (view === 'tide') {
      return lab + ' 全线净进站 ' + signed(s.net) + ' 人次；净进站最多 ' + s.netMax.station + '（' + s.netMax.slot_id + '）' + signed(s.netMax.net) +
        '；净出站最多 ' + s.netMin.station + '（' + s.netMin.slot_id + '）' + fmtInt(Math.abs(s.netMin.net)) + '。';
    }
    var t = s.top3;
    return lab + ' 满载榜前三：' + t[0].station + '（' + t[0].load + '%）、' + t[1].station + '（' + t[1].load + '%）、' +
      t[2].station + '（' + t[2].load + '%）；≥100% 共 ' + s.ge100 + ' 席。';
  }

  function viewSubtitle(m, view, slot) {
    if (view === 'network') return '8 条线、96 个站席；圆点大小 ∝ 当前时段进站量，胶囊 = 两线换乘站（同站两线各计一席）。';
    if (view === 'load') return '行 = 线路，列 = 站序；格色与数字 = 站台负荷率（%），≥100% 为超载，颜色分 6 档。';
    if (view === 'flow') return '左 = 8 条线路（每席一块令牌），右 = 8 个去向片区；带宽 ∝ 当前时段通勤客流（进站 × 主去向占比，四舍五入）。';
    if (view === 'tide') return '每柱 = 该站席进站 − 出站；向上 = 净进站（居住向），向下 = 净出站（就业向）；纵轴全天固定 ±6,000。';
    return '每线 12 席按当前时段负荷降序；点 = 站席；虚线 80% / 100% / 120%；点越靠右越挤。';
  }

  function profileData(m, state) {
    if (state.seat) {
      var r = m.byId[state.seat], x = m.H[r.slot_id][state.slot], partner = r.partner ? m.byId[r.partner] : null;
      var rows = [
        { key: 'slot', label: '当前时段', value: m.slotLabels[state.slot - 1] + '（第 ' + state.slot + ' 时段）' },
        { key: 'boardings', label: '进站', value: fmtInt(x.b) + ' 人次' },
        { key: 'alightings', label: '出站', value: fmtInt(x.a) + ' 人次' },
        { key: 'net', label: '净潮汐', value: signed(x.net) + ' 人次' },
        { key: 'load', label: '站台负荷', value: x.load + '%' },
        { key: 'dest', label: '主去向', value: r.dest + ' · 占 ' + r.dest_share + '%' },
        { key: 'total', label: '全日进站', value: fmtInt(r.total) + ' 人次' },
        { key: 'peak', label: '全日峰值负荷', value: r.peakLoad + '%（' + m.slotLabels[r.peakLoadSlot - 1] + '）' }
      ];
      if (r.interchange && partner) rows.push({ key: 'partner', label: '同站换乘', value: partner.line + ' ' + partner.lineName + '（' + partner.slot_id + '）' });
      return {
        kind: 'seat', title: '站席档案', name: r.station,
        badge: r.line + ' ' + r.lineName + ' · 第 ' + r.seq + ' 站' + (r.interchange ? ' · 换乘站' : ''),
        rows: rows
      };
    }
    var lid = state.line || m.defaultLineId;
    var ls = m.lineStats[lid], line = null;
    m.lines.forEach(function (l) { if (l.id === lid) line = l; });
    return {
      kind: 'line', title: '线路档案', name: lstr(ls.name, ls.id), badge: '全日进站第 ' + ls.rank + ' 名 · ' + (ls.kind === 'H' ? '东西向' : '南北向'),
      rows: [
        { key: 'total', label: '全日进站', value: fmtInt(ls.total) + ' 人次' },
        { key: 'amnet', label: '早高峰净进站', value: signed(ls.amNet) + ' 人次' },
        { key: 'avgload', label: '全日平均负荷', value: ls.avgLoad + '%' },
        { key: 'peak', label: '峰值站席', value: ls.peak.station + '（' + ls.peak.slot_id + '）' + ls.peak.peakLoad + '%' },
        { key: 'top', label: '最忙站席', value: ls.top.station + '（' + ls.top.slot_id + '）' + fmtInt(ls.top.total) + ' 人次' },
        { key: 'dest', label: '主去向', value: ls.topDest.name + ' · ' + fmtInt(ls.topDestVal) + ' 人次' },
        { key: 'interchange', label: '换乘站', value: ls.interchangeCount + ' 座（每座两线各计一席）' }
      ]
    };
  }
  function lstr(name, id) { return name + '（' + id + '）'; }

  // ------------------------------------------------------------ 派生表 / CSV
  function dataRows(m) {
    return m.rows.map(function (r) {
      return {
        slot_id: r.slot_id, line: r.line, seq: r.seq, station: r.station, station_id: r.station_id,
        interchange: r.interchange ? '是' : '否', dest: r.dest, dest_share: r.dest_share,
        total_boardings: r.total, total_alightings: r.totalAlight,
        am_boardings: r.amB, pm_boardings: r.pmB, peak_load: r.peakLoad, net_am: r.netAm,
        flow_total: r.flowTotal
      };
    });
  }
  var CSV_COLS = ['slot_id', 'line', 'seq', 'station', 'station_id', 'interchange', 'dest', 'dest_share',
    'total_boardings', 'total_alightings', 'am_boardings', 'pm_boardings', 'peak_load', 'net_am', 'flow_total'];
  var TABLE_COLS = ['站席', '线路', '站序', '站名', '车站编号', '换乘', '主去向', '去向占比', '全日进站', '全日出站',
    '08–10 进站', '18–20 进站', '峰值负荷', '08–10 净进站', '全日通勤客流'];
  function csvText(m) {
    var rows = dataRows(m);
    var out = '\ufeff';
    out += CSV_COLS.map(function (c) { return '"' + c + '"'; }).join(',') + '\r\n';
    rows.forEach(function (r) {
      out += CSV_COLS.map(function (c) { return '"' + String(r[c]).replace(/"/g, '""') + '"'; }).join(',') + '\r\n';
    });
    return out;
  }
  function tableRow(m, r) {
    return [r.slot_id, r.line, r.seq, r.station, r.station_id, r.interchange ? '是' : '否', r.dest, r.dest_share + '%',
      fmtInt(r.total), fmtInt(r.totalAlight), fmtInt(r.amB), fmtInt(r.pmB), r.peakLoad + '%', signed(r.netAm), fmtInt(r.flowTotal)];
  }

  // ------------------------------------------------------------ 几何
  var H_U = [0.0, 0.0556, 0.1264, 0.2236, 0.3153, 0.3917, 0.4833, 0.5667, 0.65, 0.7417, 0.8667, 1.0];
  var V_V = [0.0, 0.0679, 0.1379, 0.2181, 0.2963, 0.3868, 0.4794, 0.5494, 0.6337, 0.7428, 0.8807, 1.0];
  var ROW_V = [0.1379, 0.3868, 0.6337, 0.8807];
  var COL_U = [0.2236, 0.4833, 0.7417, 1.0];

  function geom(m, W, H, compact) {
    var g = { W: W, H: H, compact: compact };
    // 线网
    var nx0 = compact ? 0.045 * W : 0.09 * W, nx1 = compact ? 0.955 * W : 0.82 * W;
    var ny0 = (compact ? 0.07 : 0.10) * H, ny1 = (compact ? 0.84 : 0.86) * H;
    g.net = { x0: nx0, x1: nx1, y0: ny0, y1: ny1, mapW: nx1 - nx0, mapH: ny1 - ny0 };
    // 负荷
    g.load = compact
      ? { x0: 0.155 * W, x1: W - 6, y0: 0.11 * H, y1: H - 38, gap: 2, rowGap: 4 }
      : { x0: 0.135 * W, x1: W - 0.13 * W, y0: 0.14 * H, y1: H - 0.115 * H, gap: 4, rowGap: 11 };
    var lc = g.load;
    lc.cellW = (lc.x1 - lc.x0 - 11 * lc.gap) / 12;
    lc.cellH = (lc.y1 - lc.y0 - 7 * lc.rowGap) / 8;
    lc.rowH = lc.cellH + lc.rowGap;
    lc.rowY = function (i) { return lc.y0 + i * lc.rowH; };
    lc.colX = function (seq) { return lc.x0 + (seq - 1) * (lc.cellW + lc.gap); };
    // 冲积
    g.flow = compact
      ? { lx: 0.155 * W, tw: 8, rx: W - 40, y0: 0.095 * H, y1: H - 26, minH: 1.0, innerGap: 0.5, blockGap: 5 }
      : { lx: 0.125 * W, tw: 14, rx: W - 0.15 * W, y0: 0.115 * H, y1: H - 0.06 * H, minH: 1.4, innerGap: 1.0, blockGap: 11 };
    // 潮汐
    g.tide = compact
      ? { x0: 0.135 * W, x1: W - 0.03 * W, y0: 0.155 * H, y1: 0.855 * H, blockGap: 5, barGap: 1 }
      : { x0: 0.075 * W, x1: W - 0.04 * W, y0: 0.16 * H, y1: 0.88 * H, blockGap: 14, barGap: 2 };
    var tc = g.tide;
    tc.by = (tc.y0 + tc.y1) / 2; tc.half = (tc.y1 - tc.y0) / 2;
    tc.blockW = (tc.x1 - tc.x0 - 7 * tc.blockGap) / 8;
    tc.barW = (tc.blockW - 11 * tc.barGap) / 12;
    tc.barX = function (lineIndex, seq) { return tc.x0 + lineIndex * (tc.blockW + tc.blockGap) + (seq - 1) * (tc.barW + tc.barGap); };
    tc.scale = tc.half / m.netAxis.max;
    // 满载榜
    g.stress = compact
      ? { colA: { x0: 0.09 * W, x1: 0.43 * W }, colB: { x0: 0.57 * W, x1: W - 0.09 * W }, y0: 0.085 * H, y1: H - 0.10 * H, blockGap: 4 }
      : { colA: { x0: 0.035 * W, x1: W / 2 - 0.028 * W }, colB: { x0: W / 2 + 0.028 * W, x1: W - 0.035 * W }, y0: 0.105 * H, y1: H - 0.12 * H, blockGap: 8 };
    var sc = g.stress;
    sc.blockH = (sc.y1 - sc.y0 - 3 * sc.blockGap) / 4;
    sc.laneStep = (sc.blockH - 18) / 12;
    sc.r = clamp(sc.laneStep * 0.44, 2.1, 3.5);
    sc.dom = [30, 130];
    sc.x = function (load, col) { return col.x0 + (load - 30) / 100 * (col.x1 - col.x0); };
    sc.blockY = function (i) { return sc.y0 + i * (sc.blockH + sc.blockGap); };
    sc.laneY = function (i, k) { return sc.blockY(i) + 16 + (k + 0.5) * sc.laneStep; };
    return g;
  }

  // ------------------------------------------------------------ SVG 小工具
  function attrs(o) {
    var s = '';
    Object.keys(o).forEach(function (k) { if (o[k] !== undefined && o[k] !== null && o[k] !== '') s += ' ' + k + '="' + esc(o[k]) + '"'; });
    return s;
  }
  function text(x, y, str, o) {
    o = o || {};
    return '<text' + attrs({
      x: f(x), y: f(y), fill: o.fill || COLORS.ink, 'font-size': o.size || 10.5,
      'font-weight': o.weight || 400, 'text-anchor': o.anchor || 'start',
      stroke: o.halo ? '#FFFFFF' : undefined, 'stroke-width': o.halo ? 3.5 : undefined,
      'stroke-linejoin': o.halo ? 'round' : undefined, 'paint-order': o.halo ? 'stroke' : undefined,
      opacity: o.opacity, 'letter-spacing': o.ls,
      'data-testid': o.testid, 'data-slot-id': o.slotId, 'data-line': o.line, 'data-dest': o.dest, 'data-slot': o.slot
    }) + '>' + esc(str) + '</text>';
  }
  function markPath(x, y, w, h, r) {
    w = Math.max(0, w); h = Math.max(0, h);
    r = Math.max(0, Math.min(r || 0, w / 2, h / 2));
    if (w <= 0.01 || h <= 0.01) return 'M' + f(x) + ' ' + f(y) + 'h' + f(Math.max(0.4, w)) + 'v' + f(Math.max(0.4, h)) + 'h' + f(-Math.max(0.4, w)) + 'Z';
    if (r < 0.05) return 'M' + f(x) + ' ' + f(y) + 'h' + f(w) + 'v' + f(h) + 'h' + f(-w) + 'Z';
    return 'M' + f(x + r) + ' ' + f(y) +
      'h' + f(w - 2 * r) + 'a' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(r) + ' ' + f(r) +
      'v' + f(h - 2 * r) + 'a' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(-r) + ' ' + f(r) +
      'h' + f(-(w - 2 * r)) + 'a' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(-r) + ' ' + f(-r) +
      'v' + f(-(h - 2 * r)) + 'a' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(r) + ' ' + f(-r) + 'Z';
  }
  function ribbonPath(x0, top0, w0, x1, top1, w1) {
    var y0t = top0, y0b = top0 + w0, y1t = top1, y1b = top1 + w1;
    var dx = (x1 - x0) * 0.46;
    return 'M' + f(x0) + ' ' + f(y0t) +
      'C' + f(x0 + dx) + ' ' + f(y0t) + ' ' + f(x1 - dx) + ' ' + f(y1t) + ' ' + f(x1) + ' ' + f(y1t) +
      'L' + f(x1) + ' ' + f(y1b) +
      'C' + f(x1 - dx) + ' ' + f(y1b) + ' ' + f(x0 + dx) + ' ' + f(y0b) + ' ' + f(x0) + ' ' + f(y0b) + 'Z';
  }

  // ------------------------------------------------------------ 五视图几何
  function flowStack(m, slot, cc) {
    // 返回：每席在左/右的堆叠位置与高度（含 minH 保底与固定间隙）
    var s = m.bySlot[slot];
    var flows = m.rows.map(function (r) { return m.H[r.slot_id][slot].flow; });
    var total = sum(flows);
    var avail = cc.y1 - cc.y0;
    var fixed = 96 * cc.minH + 88 * cc.innerGap + 7 * cc.blockGap;
    var rem = avail - fixed;
    var heights = flows.map(function (v) { return cc.minH + (total > 0 ? (v / total) * rem : 0); });
    var left = {}, right = {}, lineBlocks = [], destBlocks = [];
    var cursor = cc.y0;
    m.lines.forEach(function (ln, li) {
      var y0 = cursor;
      for (var seq = 1; seq <= 12; seq++) {
        var id = ln.id + '-' + (seq < 10 ? '0' + seq : '' + seq);
        var h = heights[m.byId[id].index];
        left[id] = { y: cursor, h: h, flow: m.H[id][slot].flow };
        cursor += h + (seq < 12 ? cc.innerGap : 0);
      }
      lineBlocks.push({ line: ln, y0: y0, y1: cursor, flow: s.lineF[ln.id] });
      cursor += cc.blockGap;
    });
    cursor = cc.y0;
    m.destinations.forEach(function (d) {
      var y0 = cursor, members = m.rows.filter(function (r) { return r.dest === d.name; });
      members.forEach(function (r, i) {
        var h = heights[r.index];
        right[r.slot_id] = { y: cursor, h: h, flow: m.H[r.slot_id][slot].flow };
        cursor += h + (i < members.length - 1 ? cc.innerGap : 0);
      });
      destBlocks.push({ dest: d, y0: y0, y1: cursor, flow: s.destF[d.name] });
      cursor += cc.blockGap;
    });
    return { left: left, right: right, heights: heights, lineBlocks: lineBlocks, destBlocks: destBlocks, total: total };
  }

  function stressOrder(m, slot) {
    var order = {};
    m.lines.forEach(function (ln) {
      var rs = m.rows.filter(function (r) { return r.line === ln.id; });
      rs.sort(function (a, b) { return m.H[b.slot_id][slot].load - m.H[a.slot_id][slot].load || SORT_TIE(a.slot_id, b.slot_id); });
      order[ln.id] = rs.map(function (r) { return r.slot_id; });
    });
    return order;
  }

  function selectionCtx(m, state) {
    var sel = state.seat ? m.byId[state.seat] : null;
    return { sel: sel, line: state.line || '' };
  }
  function markOpacity(m, ctx, r) {
    if (ctx.sel) {
      if (r.slot_id === ctx.sel.slot_id || r.station_id === ctx.sel.station_id) return 1;
      if (r.line === ctx.sel.line) return 0.52;
      return 0.22;
    }
    if (ctx.line) return r.line === ctx.line ? 1 : 0.22;
    return 1;
  }
  function ribbonOpacity(m, ctx, r, s) {
    var view = s;
    if (ctx.sel) {
      if (r.slot_id === ctx.sel.slot_id) return 0.94;
      if (r.line === ctx.sel.line) return 0.42;
      return 0.10;
    }
    if (ctx.line) return r.line === ctx.line ? 0.70 : 0.09;
    return 0.44;
  }
  function stemOpacity(m, ctx, r) {
    if (ctx.sel) {
      if (r.slot_id === ctx.sel.slot_id || r.station_id === ctx.sel.station_id) return 0.95;
      if (r.line === ctx.sel.line) return 0.42;
      return 0.10;
    }
    if (ctx.line) return r.line === ctx.line ? 0.55 : 0.09;
    return 0.34;
  }

  function layout(m, state, W, H, compact) {
    var g = geom(m, W, H, compact), ctx = selectionCtx(m, state), slot = state.slot, view = state.view;
    var marks = {}, ribbons = {}, stems = {};
    var views = {}; VIEWS.forEach(function (v) { views[v] = v === view ? 1 : 0; });
    var rsrc = m.rows;

    if (view === 'network') {
      var nc = g.net;
      var bmax = 0;
      rsrc.forEach(function (r) { bmax = Math.max(bmax, m.H[r.slot_id][slot].b); });
      var rMin = compact ? 3.6 : 5.2, rMax = compact ? 6.4 : 10.5;
      var icMin = compact ? 3.0 : 4.6, icMax = compact ? 4.8 : 7.4, icDx = compact ? 5.0 : 8.2;
      rsrc.forEach(function (r) {
        var px = nc.x0 + r.u * nc.mapW, py = nc.y0 + r.v * nc.mapH, b = m.H[r.slot_id][slot].b;
        var k = bmax > 0 ? Math.sqrt(b / bmax) : 0;
        var rad, x;
        if (r.interchange) {
          rad = icMin + (icMax - icMin) * k;
          x = px + (r.kind === 'H' ? -icDx : icDx);
        } else {
          rad = rMin + (rMax - rMin) * k;
          x = px;
        }
        marks[r.slot_id] = {
          x: x - rad, y: py - rad, w: 2 * rad, h: 2 * rad, r: rad,
          opacity: markOpacity(m, ctx, r), fill: r.lineColor,
          stroke: ctx.sel && (r.slot_id === ctx.sel.slot_id) ? COLORS.ink : (ctx.sel && r.station_id === ctx.sel.station_id ? COLORS.ink : 'none'),
          strokeWidth: ctx.sel && r.slot_id === ctx.sel.slot_id ? 2.6 : (ctx.sel && r.station_id === ctx.sel.station_id ? 1.5 : 0)
        };
      });
    } else if (view === 'load') {
      var lc = g.load;
      rsrc.forEach(function (r) {
        var h = m.H[r.slot_id][slot], hc = heatOf(h.load);
        var rx = lc.colX(r.seq), ry = lc.rowY(r.lineIndex);
        marks[r.slot_id] = {
          x: rx, y: ry, w: lc.cellW, h: lc.cellH, r: compact ? 4 : 7,
          opacity: markOpacity(m, ctx, r), fill: hc.fill,
          stroke: ctx.sel && (r.slot_id === ctx.sel.slot_id || r.station_id === ctx.sel.station_id) ? COLORS.ink : 'none',
          strokeWidth: ctx.sel && r.slot_id === ctx.sel.slot_id ? 2.6 : (ctx.sel && r.station_id === ctx.sel.station_id ? 1.6 : 0)
        };
      });
    } else if (view === 'flow') {
      var fc = g.flow;
      var st = flowStack(m, slot, fc);
      rsrc.forEach(function (r) {
        var lt = st.left[r.slot_id], rt = st.right[r.slot_id], h = lt.h;
        marks[r.slot_id] = {
          x: fc.lx, y: lt.y, w: fc.tw, h: Math.max(1.2, h), r: Math.min(2.2, Math.max(0.5, h / 2)),
          opacity: markOpacity(m, ctx, r), fill: r.lineColor,
          stroke: ctx.sel && r.slot_id === ctx.sel.slot_id ? COLORS.ink : 'none',
          strokeWidth: ctx.sel && r.slot_id === ctx.sel.slot_id ? 1.8 : 0
        };
        ribbons[r.slot_id] = {
          d: ribbonPath(fc.lx + fc.tw, lt.y, rt.h, fc.rx, rt.y, rt.h),
          opacity: ribbonOpacity(m, ctx, r, slot) * views.flow,
          stroke: ctx.sel && r.slot_id === ctx.sel.slot_id ? COLORS.ink : 'none',
          strokeWidth: ctx.sel && r.slot_id === ctx.sel.slot_id ? 0.9 : 0
        };
      });
    } else if (view === 'tide') {
      var tc = g.tide;
      rsrc.forEach(function (r) {
        var h = m.H[r.slot_id][slot], net = h.net, bh = Math.max(2, Math.abs(net) * tc.scale);
        var bx = tc.barX(r.lineIndex, r.seq);
        marks[r.slot_id] = {
          x: bx, y: net > 0 ? tc.by - bh : tc.by, w: tc.barW, h: bh, r: Math.min(tc.barW / 2, 2.2),
          opacity: markOpacity(m, ctx, r), fill: r.lineColor,
          stroke: ctx.sel && (r.slot_id === ctx.sel.slot_id || r.station_id === ctx.sel.station_id) ? COLORS.ink : 'none',
          strokeWidth: ctx.sel && r.slot_id === ctx.sel.slot_id ? 2.4 : (ctx.sel && r.station_id === ctx.sel.station_id ? 1.5 : 0)
        };
      });
    } else { // stress
      var sc = g.stress;
      var order = stressOrder(m, slot);
      m.lines.forEach(function (ln, li) {
        var col = li < 4 ? sc.colA : sc.colB, bi = li % 4;
        order[ln.id].forEach(function (id, k) {
          var r = m.byId[id], load = m.H[id][slot].load;
          var cx = sc.x(load, col), cy = sc.laneY(bi, k);
          marks[id] = {
            x: cx - sc.r, y: cy - sc.r, w: 2 * sc.r, h: 2 * sc.r, r: sc.r,
            opacity: markOpacity(m, ctx, r), fill: r.lineColor,
            stroke: ctx.sel && (id === ctx.sel.slot_id || r.station_id === ctx.sel.station_id) ? COLORS.ink : 'none',
            strokeWidth: ctx.sel && id === ctx.sel.slot_id ? 2.4 : (ctx.sel && r.station_id === ctx.sel.station_id ? 1.5 : 0)
          };
          stems[id] = {
            x1: col.x0, y1: cy, x2: cx, y2: cy,
            opacity: stemOpacity(m, ctx, r) * views.stress,
            stroke: r.lineColor, strokeWidth: ctx.sel && id === ctx.sel.slot_id ? 2.0 : 1.2
          };
        });
      });
    }
    return { view: view, slot: slot, W: W, H: H, compact: compact, marks: marks, ribbons: ribbons, stems: stems, views: views };
  }

  // ------------------------------------------------------------ 静态层
  function staticMarkup(m, W, H, compact, exportMode) {
    var g = geom(m, W, H, compact), out = '';
    var fsCap = compact ? 8.2 : 10;
    function T(x, y, s, o) { return text(x, y, s, o); }
    // ---------- network
    out += '<g data-layer="network" data-testid="static-network">';
    var nc = g.net;
    out += '<rect x="' + f(nc.x0 - 16) + '" y="' + f(nc.y0 - 12) + '" width="' + f(nc.x1 - nc.x0 + 32) + '" height="' + f(nc.y1 - nc.y0 + 24) + '" rx="16" fill="' + COLORS.mapbg + '" stroke="' + COLORS.grid + '" stroke-width="1"/>';
    for (var gi = 0; gi < 9; gi++) {
      var gx = nc.x0 - 16 + (nc.x1 - nc.x0 + 32) * (gi + 0.5) / 9;
      out += '<line x1="' + f(gx) + '" y1="' + f(nc.y0 - 8) + '" x2="' + f(gx) + '" y2="' + f(nc.y1 + 8) + '" stroke="' + COLORS.grid + '" stroke-width="1" opacity="0.55"/>';
    }
    for (var gj = 0; gj < 5; gj++) {
      var gy = nc.y0 - 8 + (nc.y1 - nc.y0 + 16) * (gj + 0.5) / 5;
      out += '<line x1="' + f(nc.x0 - 10) + '" y1="' + f(gy) + '" x2="' + f(nc.x1 + 10) + '" y2="' + f(gy) + '" stroke="' + COLORS.grid + '" stroke-width="1" opacity="0.55"/>';
    }
    m.lines.forEach(function (ln) {
      var lw = compact ? 5 : 8;
      if (ln.kind === 'H') {
        out += '<line x1="' + f(nc.x0) + '" y1="' + f(nc.y0 + ROW_V[ln.row] * nc.mapH) + '" x2="' + f(nc.x1) + '" y2="' + f(nc.y0 + ROW_V[ln.row] * nc.mapH) + '" stroke="' + ln.color + '" stroke-width="' + lw + '" stroke-linecap="round"/>';
      } else {
        var vx = nc.x0 + COL_U[ln.row] * nc.mapW;
        out += '<line x1="' + f(vx) + '" y1="' + f(nc.y0) + '" x2="' + f(vx) + '" y2="' + f(nc.y1) + '" stroke="' + ln.color + '" stroke-width="' + lw + '" stroke-linecap="round"/>';
      }
    });
    var seenIc = {};
    m.rows.forEach(function (r) {
      if (!r.interchange || seenIc[r.station_id]) return;
      seenIc[r.station_id] = true;
      var px = nc.x0 + r.u * nc.mapW, py = nc.y0 + r.v * nc.mapH;
      var pw = compact ? 24 : 36, ph = compact ? 17 : 24;
      out += '<rect x="' + f(px - pw / 2) + '" y="' + f(py - ph / 2) + '" width="' + pw + '" height="' + ph + '" rx="' + f(ph / 2) + '" fill="#FFFFFF" stroke="' + COLORS.ink + '" stroke-width="' + (compact ? 1.2 : 1.6) + '"/>';
    });
    if (!compact) {
      out += '<g data-testid="ic-labels">';
      m.rows.forEach(function (r) {
        if (!r.interchange || r.kind !== 'H') return;
        var px = nc.x0 + r.u * nc.mapW, py = nc.y0 + r.v * nc.mapH;
        var dy = r.lineIndex <= 1 ? -18 : 26;
        out += T(px, py + dy, r.station, { size: 10.5, fill: COLORS.ink, anchor: 'middle', weight: 600, halo: true, testid: 'ic-label', line: r.line });
      });
      out += '</g>';
      m.lines.forEach(function (ln) {
        if (ln.kind === 'H') {
          var y = nc.y0 + ROW_V[ln.row] * nc.mapH;
          out += '<circle cx="' + f(nc.x1 + 26) + '" cy="' + f(y) + '" r="5" fill="' + ln.color + '"/>';
          out += T(nc.x1 + 36, y + 4, ln.id.slice(1) + ' ' + ln.name, { size: 11, weight: 600, line: ln.id, testid: 'line-badge' });
        } else {
          var x = nc.x0 + COL_U[ln.row] * nc.mapW;
          out += '<circle cx="' + f(x - 14) + '" cy="' + f(nc.y1 + 32) + '" r="5" fill="' + ln.color + '"/>';
          out += T(x - 5, nc.y1 + 36, ln.id.slice(1) + ' ' + ln.name, { size: 11, weight: 600, line: ln.id, testid: 'line-badge' });
        }
      });
      out += T(nc.x0 - 6, nc.y1 + 36 + 26, '圆点 = 站席（大小 ∝ 当前时段进站量）；白底胶囊 = 两线换乘站，同站两线各计一席；圆点颜色 = 线路。', { size: 10, fill: COLORS.muted });
    } else {
      out += T(nc.x0, H - 8, '圆点 ∝ 进站；胶囊 = 换乘站', { size: 8, fill: COLORS.muted });
    }
    out += '</g>';

    // ---------- load
    out += '<g data-layer="load" data-testid="static-load">';
    var lc = g.load;
    m.lines.forEach(function (ln, i) {
      var y = lc.rowY(i) + lc.cellH / 2;
      if (compact) {
        out += '<circle cx="' + f(8) + '" cy="' + f(y) + '" r="3" fill="' + ln.color + '"/>';
        out += T(14, y + 3, ln.id, { size: 8.5, weight: 700, line: ln.id, testid: 'row-label' });
      } else {
        out += '<circle cx="' + f(24) + '" cy="' + f(y) + '" r="4" fill="' + ln.color + '"/>';
        out += T(33, y + 4, ln.id + ' ' + ln.name, { size: 11, weight: 600, line: ln.id, testid: 'row-label' });
      }
    });
    for (var sq = 1; sq <= 12; sq++) {
      var cx0 = lc.colX(sq) + lc.cellW / 2;
      out += T(cx0, lc.y1 + (compact ? 12 : 17), sq < 10 ? '0' + sq : '' + sq, { size: compact ? 8 : 9.5, fill: COLORS.muted, anchor: 'middle', testid: 'seq-tick' });
    }
    if (!compact) {
      out += T(lc.x0, lc.y1 + 34, '站序 →', { size: 9.5, fill: COLORS.muted });
      out += T(lc.x0, 44, '站台负荷率', { size: 9.5, weight: 700, fill: COLORS.ink });
      var offs = [56, 114, 174, 234, 308, 382];
      HEAT_BUCKETS.forEach(function (b, i) {
        out += '<rect x="' + f(lc.x0 + offs[i]) + '" y="35" width="18" height="10" rx="3" fill="' + b.fill + '"/>';
        out += T(lc.x0 + offs[i] + 23, 44, b.label, { size: 9, fill: COLORS.muted, testid: 'heat-legend-item' });
      });
    } else {
      var offc = [0, 28, 64, 100, 143, 186];
      HEAT_BUCKETS.forEach(function (b, i) {
        out += '<rect x="' + f(8 + offc[i]) + '" y="' + f(H - 15) + '" width="8" height="7" rx="2" fill="' + b.fill + '"/>';
        out += T(8 + offc[i] + 10, H - 8.5, b.label, { size: 7.2, fill: COLORS.muted });
      });
    }
    out += '</g>';

    // ---------- flow（静态：标题与注记；节点标签/导轨随堆叠在 dyn 层）
    out += '<g data-layer="flow" data-testid="static-flow">';
    var fc = g.flow;
    if (!compact) {
      out += T(fc.lx, 40, '来源 · 8 条线路（每席一块令牌）', { size: 10.5, weight: 700 });
      out += T(fc.rx + 16, 40, '去向 · 8 个片区', { size: 10.5, weight: 700 });
      out += T(fc.lx, H - 12, '带宽 = 该站席当前时段通勤客流（进站 × 主去向占比，四舍五入）；左侧 96 块令牌按线路堆叠，右侧按主去向归并。', { size: 9.6, fill: COLORS.muted });
    } else {
      out += T(8, H - 7, '带宽 = 进站 × 主去向占比；左 = 线路，右 = 去向', { size: 7.4, fill: COLORS.muted });
    }
    out += '</g>';

    // ---------- tide
    out += '<g data-layer="tide" data-testid="static-tide">';
    var tc = g.tide;
    var ax = m.netAxis;
    for (var t = -3; t <= 3; t++) {
      var yv = tc.by - t * ax.step * tc.scale;
      if (t !== 0) {
        out += '<line x1="' + f(tc.x0) + '" y1="' + f(yv) + '" x2="' + f(tc.x1) + '" y2="' + f(yv) + '" stroke="' + COLORS.grid + '" stroke-width="1" stroke-dasharray="2 4"/>';
      }
      out += T(tc.x0 - 8, yv + 3.2, t === 0 ? '0' : signed(t * ax.step), { size: compact ? 7.6 : 9.4, fill: COLORS.muted, anchor: 'end', testid: 'tide-tick' });
    }
    out += '<line x1="' + f(tc.x0) + '" y1="' + f(tc.by) + '" x2="' + f(tc.x1) + '" y2="' + f(tc.by) + '" stroke="' + COLORS.ink + '" stroke-width="1.4"/>';
    out += T(tc.x0 + 2, tc.y0 + 11, '▲ 净进站 · 居住向', { size: compact ? 7.8 : 9.6, fill: COLORS.muted, weight: 600 });
    out += T(tc.x0 + 2, tc.y1 - 4, '▼ 净出站 · 就业向', { size: compact ? 7.8 : 9.6, fill: COLORS.muted, weight: 600 });
    m.lines.forEach(function (ln, li) {
      var bx = tc.x0 + li * (tc.blockW + tc.blockGap) + tc.blockW / 2;
      if (compact) {
        out += T(bx, tc.y1 + 18, ln.id, { size: 8.4, weight: 700, fill: ln.color, anchor: 'middle', testid: 'tide-line-label', line: ln.id });
      } else {
        out += '<circle cx="' + f(bx - 23) + '" cy="' + f(tc.y1 + 20) + '" r="4" fill="' + ln.color + '"/>';
        out += T(bx - 15, tc.y1 + 24, ln.id.slice(1) + ' ' + ln.name, { size: 10.5, weight: 600, testid: 'tide-line-label', line: ln.id });
      }
    });
    out += '</g>';

    // ---------- stress
    out += '<g data-layer="stress" data-testid="static-stress">';
    var sc = g.stress;
    function colOf(i) { return i < 4 ? sc.colA : sc.colB; }
    m.lines.forEach(function (ln, li) {
      var col = colOf(li), bi = li % 4, by = sc.blockY(bi);
      out += '<circle cx="' + f(col.x0 + 4) + '" cy="' + f(by + 8) + '" r="3.5" fill="' + ln.color + '"/>';
      out += T(col.x0 + 12, by + 11.5, compact ? (ln.id + ' ' + ln.name.slice(0, 2)) : (ln.id + ' ' + ln.name), { size: compact ? 8.4 : 10.5, weight: 700, line: ln.id, testid: 'stress-line-label' });
      out += '<line x1="' + f(col.x0) + '" y1="' + f(by + 16) + '" x2="' + f(col.x1) + '" y2="' + f(by + 16) + '" stroke="' + COLORS.grid + '" stroke-width="1"/>';
    });
    [sc.colA, sc.colB].forEach(function (col, ci) {
      [[80, '#5B6470', '80'], [100, '#C62828', '100'], [120, '#8E1418', '120']].forEach(function (rf) {
        var xx = sc.x(rf[0], col);
        out += '<line x1="' + f(xx) + '" y1="' + f(sc.y0 - 2) + '" x2="' + f(xx) + '" y2="' + f(sc.y1) + '" stroke="' + rf[1] + '" stroke-width="1" stroke-dasharray="3 4" opacity="0.75" data-testid="stress-ref" data-ref="' + rf[2] + '"/>';
        if (!compact && ci === 0) out += T(xx, sc.y0 - 8, rf[2] + '%', { size: 8.6, fill: rf[1], anchor: 'middle', weight: 600 });
        if (!compact && ci === 1) out += T(xx, sc.y0 - 8, rf[2] + '%', { size: 8.6, fill: rf[1], anchor: 'middle', weight: 600 });
      });
      [40, 60, 80, 100, 120].forEach(function (lv) {
        var xx = sc.x(lv, col);
        out += '<line x1="' + f(xx) + '" y1="' + f(sc.y1) + '" x2="' + f(xx) + '" y2="' + f(sc.y1 + 4) + '" stroke="' + COLORS.faint + '" stroke-width="1"/>';
        out += T(xx, sc.y1 + 14, String(lv), { size: compact ? 7.4 : 9, fill: COLORS.muted, anchor: 'middle', testid: 'stress-tick' });
      });
    });
    if (!compact) {
      out += T(sc.colA.x0, H - 22, '站台负荷率（%）· 点越靠右越挤', { size: 9.4, fill: COLORS.muted });
      out += T(sc.colB.x1, H - 22, '每线 12 席按当前时段负荷降序；点 = 站席；虚线 80% / 100% / 120%', { size: 9.4, fill: COLORS.muted, anchor: 'end' });
    } else {
      out += T(8, H - 6, '每线 12 席按负荷降序 · 虚线 80 / 100 / 120', { size: 7.4, fill: COLORS.muted });
    }
    out += '</g>';
    return out;
  }

  // ------------------------------------------------------------ 动态层（随状态/时段变化：标签、格值、点名）
  function dynMarkup(m, state, lay, compact) {
    var g = geom(m, lay.W, lay.H, compact), view = state.view, slot = state.slot, out = '';
    var sel = state.seat ? m.byId[state.seat] : null;
    if (view === 'load') {
      var lc = g.load;
      out += '<g data-testid="dyn-load">';
      m.rows.forEach(function (r) {
        var h = m.H[r.slot_id][slot], hc = heatOf(h.load), cx = lc.colX(r.seq) + lc.cellW / 2, cy = lc.rowY(r.lineIndex) + lc.cellH / 2 + (compact ? 0 : 3.6);
        if (!compact) {
          out += '<text x="' + f(cx) + '" y="' + f(cy) + '" fill="' + (hc.light ? '#FFFFFF' : COLORS.ink) + '" font-size="10.5" font-weight="700" text-anchor="middle" data-testid="load-value" data-slot-id="' + r.slot_id + '">' + h.load + '</text>';
        }
      });
      if (!compact) {
        m.lines.forEach(function (ln, i) {
          var rs = m.rows.filter(function (r) { return r.line === ln.id; });
          var avg = halfUp(sum(rs, function (r) { return m.H[r.slot_id][slot].load; }), 12);
          var mx = Math.max.apply(null, rs.map(function (r) { return m.H[r.slot_id][slot].load; }));
          out += text(lc.x1 + 14, lc.rowY(i) + lc.cellH / 2 + 3.6, '均 ' + avg + '% · 峰 ' + mx + '%', { size: 9.6, fill: COLORS.muted, testid: 'load-row-meta', line: ln.id });
        });
      }
      out += '</g>';
      return out;
    }
    if (view === 'flow') {
      var fc = g.flow, st = flowStack(m, slot, fc);
      out += '<g data-testid="dyn-flow">';
      st.lineBlocks.forEach(function (b) {
        var cy = (b.y0 + b.y1) / 2;
        out += '<line x1="' + f(fc.lx - 7) + '" y1="' + f(b.y0) + '" x2="' + f(fc.lx - 7) + '" y2="' + f(b.y1) + '" stroke="' + b.line.color + '" stroke-width="2.4" stroke-linecap="round"/>';
        if (compact) {
          out += text(10, cy + 3, b.line.id, { size: 8.2, weight: 700, fill: b.line.color, testid: 'flow-line-label', line: b.line.id });
        } else {
          out += '<circle cx="' + f(fc.lx - 86) + '" cy="' + f(cy) + '" r="4" fill="' + b.line.color + '"/>';
          out += text(fc.lx - 78, cy + 4, b.line.id.slice(1) + ' ' + b.line.name, { size: 10.5, weight: 600, testid: 'flow-line-label', line: b.line.id });
        }
      });
      st.destBlocks.forEach(function (b) {
        var cy = (b.y0 + b.y1) / 2;
        out += '<line x1="' + f(fc.rx + 5) + '" y1="' + f(b.y0) + '" x2="' + f(fc.rx + 5) + '" y2="' + f(b.y1) + '" stroke="' + COLORS.ink + '" stroke-width="2.2" stroke-linecap="round" opacity="0.7"/>';
        if (compact) {
          out += text(lay.W - 6, cy + 3, b.dest.short, { size: 7.6, fill: COLORS.muted, anchor: 'end', testid: 'flow-dest-label', dest: b.dest.id });
        } else {
          out += text(fc.rx + 14, cy + 4, b.dest.name, { size: 10.5, weight: 600, testid: 'flow-dest-label', dest: b.dest.id });
          out += text(fc.rx + 14 + 11 * b.dest.name.length + 7, cy + 4, fmtInt(b.flow), { size: 9, fill: COLORS.muted, testid: 'flow-dest-value', dest: b.dest.id });
        }
      });
      out += '</g>';
      return out;
    }
    if (view === 'network') {
      if (!sel) return '';
      var nm = lay.marks[sel.slot_id], ncx = nm.x + nm.w / 2, ncy = nm.y + nm.h / 2;
      var tx = clamp(ncx, compact ? 46 : 70, lay.W - (compact ? 46 : 70));
      var ty = ncy - nm.r - (compact ? 9 : 12);
      if (ty < 14) ty = ncy + nm.r + (compact ? 14 : 18);
      out += '<g data-testid="dyn-network">' + text(tx, ty, sel.station + ' · 进站 ' + fmtInt(m.H[sel.slot_id][slot].b), { size: compact ? 8.6 : 10.5, weight: 700, anchor: 'middle', halo: true, testid: 'mark-callout' }) + '</g>';
      return out;
    }
    if (view === 'tide') {
      if (!sel) return '';
      var tm = lay.marks[sel.slot_id], h = m.H[sel.slot_id][slot], bx = tm.x + tm.w / 2;
      var tx2 = clamp(bx, compact ? 48 : 72, lay.W - (compact ? 48 : 72));
      var ty2 = h.net > 0 ? tm.y - 7 : tm.y + tm.h + (compact ? 12 : 14);
      out += '<g data-testid="dyn-tide">' + text(tx2, ty2, sel.station + ' ' + signed(h.net), { size: compact ? 8.4 : 10.5, weight: 700, anchor: 'middle', halo: true, testid: 'mark-callout' }) + '</g>';
      return out;
    }
    if (view === 'stress') {
      var sc = g.stress;
      out += '<g data-testid="dyn-stress">';
      m.lines.forEach(function (ln, li) {
        var col = li < 4 ? sc.colA : sc.colB, bi = li % 4, by = sc.blockY(bi);
        var rs = m.rows.filter(function (r) { return r.line === ln.id; });
        var avg = halfUp(sum(rs, function (r) { return m.H[r.slot_id][slot].load; }), 12);
        var mx = Math.max.apply(null, rs.map(function (r) { return m.H[r.slot_id][slot].load; }));
        out += text(col.x1, by + 11.5, compact ? ('峰 ' + mx + '%') : ('均 ' + avg + '% · 峰 ' + mx + '%'), { size: compact ? 7.6 : 9.6, fill: COLORS.muted, anchor: 'end', testid: 'stress-meta', line: ln.id });
      });
      if (sel) {
        var sm = lay.marks[sel.slot_id], scx = sm.x + sm.w / 2, scy = sm.y + sm.h / 2;
        var sx = scx + 10, anchor = 'start';
        if (sx > lay.W - 86) { sx = scx - 10; anchor = 'end'; }
        out += text(sx, scy + 3.4, sel.station + ' ' + m.H[sel.slot_id][slot].load + '%', { size: compact ? 8.2 : 10.2, weight: 700, anchor: anchor, halo: true, testid: 'mark-callout' });
      }
      out += '</g>';
      return out;
    }
    return out;
  }

  // ------------------------------------------------------------ 导出海报（1200×840，自包含）
  function posterSvg(m, state) {
    var EW = 1200, EH = 840, CW = 1140, CH = 580;
    var lay = layout(m, state, CW, CH, false);
    var st = staticMarkup(m, CW, CH, false, true);
    var dyn = dynMarkup(m, state, lay, false);
    var marks = '', ribbons = '', stems = '';
    m.rows.forEach(function (r) {
      var k = r.slot_id, mk = lay.marks[k];
      if (!mk) return;
      var stc = mk.stroke && mk.stroke !== 'none' ? ' stroke="' + mk.stroke + '" stroke-width="' + (mk.strokeWidth || 1) + '"' : '';
      marks += '<path d="' + markPath(mk.x, mk.y, mk.w, mk.h, mk.r) + '" fill="' + mk.fill + '" opacity="' + f(mk.opacity) + '"' + stc + ' data-testid="mark" data-slot="' + k + '" data-line="' + r.line + '"/>';
      var rb = lay.ribbons[k];
      if (rb && rb.d) {
        var rst = rb.stroke && rb.stroke !== 'none' ? ' stroke="' + rb.stroke + '" stroke-width="' + (rb.strokeWidth || 1) + '"' : '';
        ribbons += '<path d="' + rb.d + '" fill="' + r.fill + '" opacity="' + f(rb.opacity) + '"' + rst + ' data-testid="ribbon" data-slot="' + k + '" data-line="' + r.line + '" data-dest="' + esc(r.dest) + '" data-value="' + m.H[k][state.slot].flow + '"/>';
      }
      var sm = lay.stems[k];
      if (sm && sm.opacity > 0.01) {
        stems += '<line x1="' + f(sm.x1) + '" y1="' + f(sm.y1) + '" x2="' + f(sm.x2) + '" y2="' + f(sm.y2) + '" stroke="' + sm.stroke + '" stroke-width="' + f(sm.strokeWidth) + '" opacity="' + f(sm.opacity) + '" stroke-linecap="round" data-testid="stem" data-slot="' + k + '" data-line="' + r.line + '"/>';
      }
    });
    var slotLab = m.slotLabels[state.slot - 1];
    var out = '';
    out += '<svg xmlns="http://www.w3.org/2000/svg" width="' + EW + '" height="' + EH + '" viewBox="0 0 ' + EW + ' ' + EH + '" font-family="\'Noto Sans SC\',\'Microsoft YaHei\',\'PingFang SC\',system-ui,sans-serif">';
    out += '<title>岚城脉搏 · 2026 线网运行图鉴 · ' + esc(VIEW_TITLE[state.view] + ' · ' + slotLab) + '</title>';
    out += '<desc>ClawHunt #12274 参考成品导出；全部数据为虚构合成；MIT 授权。</desc>';
    out += '<rect width="' + EW + '" height="' + EH + '" fill="#F7F6F1"/>';
    out += '<rect x="0" y="0" width="' + EW + '" height="10" fill="#FFD447"/>';
    out += '<rect x="0" y="10" width="' + EW + '" height="4" fill="#111418"/>';
    out += text(48, 62, '岚城脉搏', { size: 40, weight: 800 });
    out += text(48, 92, '2026 线网运行图鉴 · ' + VIEW_TITLE[state.view] + ' · ' + slotLab + ' · ' + (state.seat ? m.byId[state.seat].station + '（' + state.seat + '）' : (state.line ? m.lineStats[state.line].name + '（' + state.line + '）' : '全线网')), { size: 14, fill: COLORS.muted });
    out += text(EW - 48, 58, '岚城轨交 · LANCHENG TRANSIT', { size: 12, weight: 700, anchor: 'end', fill: COLORS.ink });
    out += text(EW - 48, 78, '虚构数据 · 出题与评测专用 · MIT', { size: 10.5, anchor: 'end', fill: COLORS.muted });
    out += text(48, 122, insight(m, state.view, state.slot), { size: 12.5, fill: COLORS.ink, weight: 600 });
    out += '<g transform="translate(30,146)">' + st + ribbons + stems + marks + dyn + '</g>';
    out += '<line x1="48" y1="752" x2="' + (EW - 48) + '" y2="752" stroke="#D8DBD3" stroke-width="1"/>';
    m.lines.forEach(function (ln, i) {
      var x = 48 + i * 138;
      out += '<circle cx="' + (x + 5) + '" cy="778" r="5" fill="' + ln.color + '"/>';
      out += text(x + 15, 782, ln.id.slice(1) + ' ' + ln.name, { size: 11, weight: 600 });
    });
    out += text(48, 818, '数据：input/data/（虚构合成，生成器 input/generate.py）；成品：reference/（离线单页）；授权：MIT，覆盖 AI 模型训练、评测与改写加工。', { size: 9.6, fill: COLORS.muted });
    out += text(EW - 48, 818, 'ClawHunt #12274 · 参考成品导出', { size: 9.6, fill: COLORS.muted, anchor: 'end' });
    out += '</svg>';
    return out;
  }

  // ------------------------------------------------------------ 导出
  root.LCEngine = {
    VIEWS: VIEWS, VIEW_TITLE: VIEW_TITLE, MS: MS, COLORS: COLORS, HEAT_BUCKETS: HEAT_BUCKETS,
    CSV_COLS: CSV_COLS, TABLE_COLS: TABLE_COLS,
    buildModel: buildModel, normalizeState: normalizeState, parseHash: parseHash, buildHash: buildHash,
    kpi: kpi, insight: insight, viewSubtitle: viewSubtitle, profileData: profileData,
    dataRows: dataRows, csvText: csvText, tableRow: tableRow,
    geom: geom, layout: layout, staticMarkup: staticMarkup, dynMarkup: dynMarkup, posterSvg: posterSvg,
    flowStack: flowStack, stressOrder: stressOrder,
    markPath: markPath, ribbonPath: ribbonPath, heatOf: heatOf,
    halfUp: halfUp, fmtInt: fmtInt, signed: signed, f: f, sum: sum
  };
})(typeof window !== 'undefined' ? window : globalThis);
