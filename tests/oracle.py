# -*- coding: utf-8 -*-
"""岚城脉搏 · 独立复算 oracle。

只读 input/data/*（stations.csv / hourly.csv / network.json / destinations.json / meta.json），
不引用 reference/ 下任何代码；复算口径、读数、看点、档案、CSV、以及五视图几何。
测试与 evidence/oracle.txt 均由本文件驱动，用于与参考成品逐项对账。
"""
from __future__ import annotations

import csv
import json
import math
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "input" / "data"

# 与 brief §4 契约一致的视图常量（独立实现，不读取 engine.js）
H_U = [0.0, 0.0556, 0.1264, 0.2236, 0.3153, 0.3917, 0.4833, 0.5667, 0.65, 0.7417, 0.8667, 1.0]
V_V = [0.0, 0.0679, 0.1379, 0.2181, 0.2963, 0.3868, 0.4794, 0.5494, 0.6337, 0.7428, 0.8807, 1.0]
ROW_V = [0.1379, 0.3868, 0.6337, 0.8807]
COL_U = [0.2236, 0.4833, 0.7417, 1.0]

HEAT = [
    (69, "#E8F0E2", False),
    (84, "#F5E39B", False),
    (99, "#F7C05A", False),
    (109, "#E4572E", True),
    (119, "#C62828", True),
    (130, "#8E1418", True),
]
VIEWS = ["network", "load", "flow", "tide", "stress"]
VIEW_TITLE = {"network": "线网图", "load": "断面负荷", "flow": "通勤冲积", "tide": "潮汐差", "stress": "满载榜"}
CSV_COLS = ["slot_id", "line", "seq", "station", "station_id", "interchange", "dest", "dest_share",
            "total_boardings", "total_alightings", "am_boardings", "pm_boardings", "peak_load", "net_am", "flow_total"]
NET_STEPS = [500, 1000, 2000, 2500, 5000, 10000]


def half_up(num: int, den: int) -> int:
    return (num + den // 2) // den


def fmt_int(n: int) -> str:
    return f"{int(n):,}"


def signed(n: int) -> str:
    return ("+" if n > 0 else "-" if n < 0 else "") + fmt_int(abs(n))


def heat_of(load: int):
    for hi, color, light in HEAT:
        if load <= hi:
            return color, light
    return HEAT[-1][1], HEAT[-1][2]


def clamp(v, lo, hi):
    return max(lo, min(hi, v))


# ------------------------------------------------------------------ 数据载入与口径
def load():
    meta = json.loads((DATA / "meta.json").read_text(encoding="utf-8"))
    lines = json.loads((DATA / "network.json").read_text(encoding="utf-8"))["lines"]
    for i, l in enumerate(lines):
        l["index"] = i
    dests = json.loads((DATA / "destinations.json").read_text(encoding="utf-8"))
    stations = list(csv.DictReader((DATA / "stations.csv").open(encoding="utf-8", newline="")))
    hourly = list(csv.DictReader((DATA / "hourly.csv").open(encoding="utf-8", newline="")))
    labels = meta["slot_labels"]
    line_by_id = {l["id"]: l for l in lines}
    dest_by_name = {d["name"]: d for d in dests}
    rows = []
    for i, s in enumerate(stations):
        l = line_by_id[s["line"]]
        rows.append({
            "slot_id": s["slot_id"], "line": s["line"], "seq": int(s["seq"]), "station": s["station"],
            "station_id": s["station_id"], "interchange": s["interchange"] == "是",
            "dest": s["dest"], "dest_share": int(s["dest_share"]),
            "u": float(s["u"]), "v": float(s["v"]), "index": i,
            "lineName": l["name"], "lineColor": l["color"], "kind": l["kind"], "lineIndex": lines.index(l),
            "destIndex": dests.index(dest_by_name[s["dest"]]),
        })
    by_id = {r["slot_id"]: r for r in rows}
    H = {r["slot_id"]: [None] for r in rows}
    for h in hourly:
        r = by_id[h["slot_id"]]
        b, a, ld = int(h["boardings"]), int(h["alightings"]), int(h["load"])
        H[h["slot_id"]].append({"b": b, "a": a, "load": ld, "net": b - a,
                                "flow": half_up(b * r["dest_share"], 100)})
    # 修正：按 slot 索引放置
    H = {r["slot_id"]: [None] * 13 for r in rows}
    for h in hourly:
        r = by_id[h["slot_id"]]
        b, a, ld = int(h["boardings"]), int(h["alightings"]), int(h["load"])
        H[h["slot_id"]][int(h["slot"])] = {"b": b, "a": a, "load": ld, "net": b - a,
                                           "flow": half_up(b * r["dest_share"], 100)}
    by_station = {}
    for r in rows:
        arr = H[r["slot_id"]]
        tb = sum(arr[s]["b"] for s in range(1, 13))
        ta = sum(arr[s]["a"] for s in range(1, 13))
        tf = sum(arr[s]["flow"] for s in range(1, 13))
        pl, pls = -1, 1
        for s in range(1, 13):
            if arr[s]["load"] > pl:
                pl, pls = arr[s]["load"], s
        r.update({"total": tb, "totalAlight": ta, "flowTotal": tf, "peakLoad": pl, "peakLoadSlot": pls,
                  "amB": arr[5]["b"], "amA": arr[5]["a"], "netAm": arr[5]["net"],
                  "pmB": arr[10]["b"], "pmA": arr[10]["a"], "netPm": arr[10]["net"]})
        by_station.setdefault(r["station_id"], []).append(r)
    for r in rows:
        r["partner"] = ""
        r["partnerLine"] = ""
        if r["interchange"]:
            p = [x for x in by_station[r["station_id"]] if x["slot_id"] != r["slot_id"]]
            if p:
                r["partner"] = p[0]["slot_id"]
                r["partnerLine"] = p[0]["line"]
    # 时段聚合
    by_slot = [None]
    net_abs_max = 0
    for sl in range(1, 13):
        rs = []
        for r in rows:
            x = H[r["slot_id"]][sl]
            rs.append({"slot_id": r["slot_id"], "station": r["station"], "line": r["line"],
                       "lineName": r["lineName"], "dest": r["dest"], "b": x["b"], "a": x["a"],
                       "load": x["load"], "net": x["net"], "flow": x["flow"]})
        boardings = sum(x["b"] for x in rs)
        alightings = sum(x["a"] for x in rs)
        flow_total = sum(x["flow"] for x in rs)
        line_b = {l["id"]: 0 for l in lines}
        line_f = {l["id"]: 0 for l in lines}
        dest_f = {d["name"]: 0 for d in dests}
        for x in rs:
            line_b[x["line"]] += x["b"]
            line_f[x["line"]] += x["flow"]
            dest_f[x["dest"]] += x["flow"]
        top_load = max(x["load"] for x in rs)
        top_cells = sorted([x for x in rs if x["load"] == top_load], key=lambda x: x["slot_id"])
        min_load = min(x["load"] for x in rs)
        ge100 = sum(1 for x in rs if x["load"] >= 100)
        for x in rs:
            net_abs_max = max(net_abs_max, abs(x["net"]))
        top_line = max(lines, key=lambda l: line_b[l["id"]])
        top_line_val = line_b[top_line["id"]]
        top_flow_line = max(lines, key=lambda l: line_f[l["id"]])
        top_flow_line_val = line_f[top_flow_line["id"]]
        top_dest = max(dests, key=lambda d: dest_f[d["name"]])
        top_dest_val = dest_f[top_dest["name"]]
        top_station = max(rs, key=lambda x: x["b"])
        net_max = max(rs, key=lambda x: x["net"])
        net_min = min(rs, key=lambda x: x["net"])
        top3 = sorted(rs, key=lambda x: (-x["load"], x["slot_id"]))[:3]
        by_slot.append({
            "slot": sl, "label": labels[sl - 1], "boardings": boardings, "alightings": alightings,
            "net": boardings - alightings, "flowTotal": flow_total,
            "lineB": line_b, "lineF": line_f, "destF": dest_f,
            "topLine": top_line, "topLineVal": top_line_val,
            "topFlowLine": top_flow_line, "topFlowLineVal": top_flow_line_val,
            "topDest": top_dest, "topDestVal": top_dest_val,
            "topStation": top_station, "minB": min(rs, key=lambda x: x["b"]),
            "topLoad": top_load, "topCells": top_cells, "minLoad": min_load, "ge100": ge100,
            "top3": top3, "netMax": net_max, "netMin": net_min, "rows": rs,
        })
    # 线路档案
    line_stats = {}
    for l in lines:
        lrs = [r for r in rows if r["line"] == l["id"]]
        total = sum(r["total"] for r in lrs)
        total_alight = sum(r["totalAlight"] for r in lrs)
        flow_total = sum(r["flowTotal"] for r in lrs)
        am_net = sum(r["netAm"] for r in lrs)
        loads = [H[r["slot_id"]][s]["load"] for r in lrs for s in range(1, 13)]
        peak = sorted(lrs, key=lambda r: (-r["peakLoad"], r["slot_id"]))[0]
        top = sorted(lrs, key=lambda r: (-r["total"], r["slot_id"]))[0]
        flow_by_dest = {d["name"]: 0 for d in dests}
        for r in lrs:
            flow_by_dest[r["dest"]] += r["flowTotal"]
        top_dest = max(dests, key=lambda d: flow_by_dest[d["name"]])
        line_stats[l["id"]] = {
            "id": l["id"], "name": l["name"], "color": l["color"], "kind": l["kind"],
            "total": total, "totalAlight": total_alight, "flowTotal": flow_total, "amNet": am_net,
            "avgLoad": half_up(sum(loads), len(loads)),
            "peak": peak, "top": top, "topDest": top_dest, "topDestVal": flow_by_dest[top_dest["name"]],
            "interchangeCount": sum(1 for r in lrs if r["interchange"]),
        }
    rank = sorted(lines, key=lambda l: (-line_stats[l["id"]]["total"], lines.index(l)))
    for i, l in enumerate(rank):
        line_stats[l["id"]]["rank"] = i + 1
    total_b = sum(by_slot[s]["boardings"] for s in range(1, 13))
    total_a = sum(by_slot[s]["alightings"] for s in range(1, 13))
    am_slot = max(range(1, 13), key=lambda s: (by_slot[s]["boardings"], -s))
    pm_slot = max(range(7, 13), key=lambda s: (by_slot[s]["boardings"], -s))
    load_max = max(H[r["slot_id"]][s]["load"] for r in rows for s in range(1, 13))
    load_cells = sorted(
        [{"slot_id": r["slot_id"], "station": r["station"], "line": r["line"], "lineName": r["lineName"], "slot": s}
         for r in rows for s in range(1, 13) if H[r["slot_id"]][s]["load"] == load_max],
        key=lambda c: c["slot_id"])
    step = NET_STEPS[-1]
    for st in NET_STEPS:
        if 3 * st >= net_abs_max:
            step = st
            break
    return {
        "meta": meta, "lines": lines, "dests": dests, "rows": rows, "by_id": by_id, "H": H,
        "by_slot": by_slot, "line_stats": line_stats, "line_rank": rank,
        "total_boardings": total_b, "total_alightings": total_a,
        "am_slot": am_slot, "pm_slot": pm_slot,
        "load_max": load_max, "load_cells": load_cells,
        "net_axis": {"max": 3 * step, "step": step},
        "default_line": rank[0]["id"],
        "labels": labels,
    }


# ------------------------------------------------------------------ 文案 / 读数
def kpi(m):
    am = m["by_slot"][m["am_slot"]]
    pm = m["by_slot"][m["pm_slot"]]
    tie = " / ".join(c["station"] for c in m["load_cells"])
    load_slots = " / ".join(dict.fromkeys(m["labels"][c["slot"] - 1] for c in m["load_cells"]))
    return {
        "total": {"value": fmt_int(m["total_boardings"]),
                  "sub": f"{len(m['lines'])} 线 · {len(m['rows'])} 站席 · {m['meta']['interchange_count']} 换乘站"},
        "am": {"value": am["label"], "sub": f"进站 {fmt_int(am['boardings'])} 人次 · 全天峰值"},
        "pm": {"value": pm["label"], "sub": f"进站 {fmt_int(pm['boardings'])} 人次 · 次高"},
        "load": {"value": f"{m['load_max']}%", "sub": f"{tie} 并列 · {load_slots}"},
        "dorm": {"value": am["netMax"]["station"], "sub": f"早高峰净进站 {signed(am['netMax']['net'])} · {am['netMax']['lineName']}"},
        "work": {"value": am["netMin"]["station"], "sub": f"早高峰净进站 {signed(am['netMin']['net'])} · {am['netMin']['lineName']}"},
    }


def insight(m, view, slot):
    s = m["by_slot"][slot]
    lab = s["label"]
    if view == "network":
        return (f"{lab} 全线进站 {fmt_int(s['boardings'])} 人次；{s['topLine']['name']}以 {fmt_int(s['topLineVal'])} 人次居首；"
                f"最忙站席 {s['topStation']['station']}（{s['topStation']['slot_id']}）{fmt_int(s['topStation']['b'])} 人次。")
    if view == "load":
        cells = "、".join(f"{c['station']}（{c['slot_id']}）" for c in s["topCells"]) + ("并列" if len(s["topCells"]) > 1 else "")
        return f"{lab} 最高负荷 {s['topLoad']}%：{cells}；≥100% 共 {s['ge100']} 席；最低 {s['minLoad']}%。"
    if view == "flow":
        return (f"{lab} 通勤客流 {fmt_int(s['flowTotal'])} 人次；去向 {s['topDest']['name']} 最多（{fmt_int(s['topDestVal'])} 人次）；"
                f"{s['topFlowLine']['name']} 线路最多（{fmt_int(s['topFlowLineVal'])} 人次）。")
    if view == "tide":
        return (f"{lab} 全线净进站 {signed(s['net'])} 人次；净进站最多 {s['netMax']['station']}（{s['netMax']['slot_id']}）"
                f"{signed(s['netMax']['net'])}；净出站最多 {s['netMin']['station']}（{s['netMin']['slot_id']}）{fmt_int(abs(s['netMin']['net']))}。")
    t = s["top3"]
    return (f"{lab} 满载榜前三：{t[0]['station']}（{t[0]['load']}%）、{t[1]['station']}（{t[1]['load']}%）、"
            f"{t[2]['station']}（{t[2]['load']}%）；≥100% 共 {s['ge100']} 席。")


def profile(m, state):
    """state: {line, seat, slot}。"""
    if state.get("seat"):
        r = m["by_id"][state["seat"]]
        x = m["H"][r["slot_id"]][state["slot"]]
        rows = [
            ("slot", "当前时段", f"{m['labels'][state['slot'] - 1]}（第 {state['slot']} 时段）"),
            ("boardings", "进站", f"{fmt_int(x['b'])} 人次"),
            ("alightings", "出站", f"{fmt_int(x['a'])} 人次"),
            ("net", "净潮汐", f"{signed(x['net'])} 人次"),
            ("load", "站台负荷", f"{x['load']}%"),
            ("dest", "主去向", f"{r['dest']} · 占 {r['dest_share']}%"),
            ("total", "全日进站", f"{fmt_int(r['total'])} 人次"),
            ("peak", "全日峰值负荷", f"{r['peakLoad']}%（{m['labels'][r['peakLoadSlot'] - 1]}）"),
        ]
        if r["interchange"] and r["partner"]:
            p = m["by_id"][r["partner"]]
            rows.append(("partner", "同站换乘", f"{p['line']} {p['lineName']}（{p['slot_id']}）"))
        title, name = "站席档案", r["station"]
        badge = f"{r['line']} {r['lineName']} · 第 {r['seq']} 站" + (" · 换乘站" if r["interchange"] else "")
        return {"kind": "seat", "title": title, "name": name, "badge": badge, "rows": rows}
    lid = state.get("line") or m["default_line"]
    ls = m["line_stats"][lid]
    title, name = "线路档案", f"{ls['name']}（{ls['id']}）"
    badge = f"全日进站第 {ls['rank']} 名 · {'东西向' if ls['kind'] == 'H' else '南北向'}"
    rows = [
        ("total", "全日进站", f"{fmt_int(ls['total'])} 人次"),
        ("amnet", "早高峰净进站", f"{signed(ls['amNet'])} 人次"),
        ("avgload", "全日平均负荷", f"{ls['avgLoad']}%"),
        ("peak", "峰值站席", f"{ls['peak']['station']}（{ls['peak']['slot_id']}）{ls['peak']['peakLoad']}%"),
        ("top", "最忙站席", f"{ls['top']['station']}（{ls['top']['slot_id']}）{fmt_int(ls['top']['total'])} 人次"),
        ("dest", "主去向", f"{ls['topDest']['name']} · {fmt_int(ls['topDestVal'])} 人次"),
        ("interchange", "换乘站", f"{ls['interchangeCount']} 座（每座两线各计一席）"),
    ]
    return {"kind": "line", "title": title, "name": name, "badge": badge, "rows": rows}


def table_rows(m):
    out = []
    for r in m["rows"]:
        out.append([
            r["slot_id"], r["line"], r["seq"], r["station"], r["station_id"],
            "是" if r["interchange"] else "否", r["dest"], f"{r['dest_share']}%",
            fmt_int(r["total"]), fmt_int(r["totalAlight"]), fmt_int(r["amB"]), fmt_int(r["pmB"]),
            f"{r['peakLoad']}%", signed(r["netAm"]), fmt_int(r["flowTotal"]),
        ])
    return out


def csv_text(m):
    out = "\ufeff"
    out += ",".join('"' + c + '"' for c in CSV_COLS) + "\r\n"
    for r in m["rows"]:
        vals = {
            "slot_id": r["slot_id"], "line": r["line"], "seq": r["seq"], "station": r["station"],
            "station_id": r["station_id"], "interchange": "是" if r["interchange"] else "否",
            "dest": r["dest"], "dest_share": r["dest_share"], "total_boardings": r["total"],
            "total_alightings": r["totalAlight"], "am_boardings": r["amB"], "pm_boardings": r["pmB"],
            "peak_load": r["peakLoad"], "net_am": r["netAm"], "flow_total": r["flowTotal"],
        }
        out += ",".join('"' + str(vals[c]) + '"' for c in CSV_COLS) + "\r\n"
    return out


# ------------------------------------------------------------------ 五视图几何
def net_frame(W, H, compact):
    if compact:
        return 0.045 * W, 0.955 * W, 0.07 * H, 0.84 * H
    return 0.09 * W, 0.82 * W, 0.10 * H, 0.86 * H


def net_mark(m, slot, row, W, H, compact):
    x0, x1, y0, y1 = net_frame(W, H, compact)
    px = x0 + row["u"] * (x1 - x0)
    py = y0 + row["v"] * (y1 - y0)
    bmax = max(m["H"][r["slot_id"]][slot]["b"] for r in m["rows"])
    k = math.sqrt(m["H"][row["slot_id"]][slot]["b"] / bmax)
    if row["interchange"]:
        rmin, rmax, dx = (3.0, 4.8, 5.0) if compact else (4.6, 7.4, 8.2)
        rad = rmin + (rmax - rmin) * k
        cx = px + (-dx if row["kind"] == "H" else dx)
    else:
        rmin, rmax = (3.6, 6.4) if compact else (5.2, 10.5)
        rad = rmin + (rmax - rmin) * k
        cx = px
    return {"cx": cx, "cy": py, "x": cx - rad, "y": py - rad, "w": 2 * rad, "h": 2 * rad, "r": rad}


def load_geom(W, H, compact):
    if compact:
        x0, x1, y0, y1, gap, row_gap = 0.155 * W, W - 6, 0.11 * H, H - 38, 2, 4
    else:
        x0, x1, y0, y1, gap, row_gap = 0.135 * W, W - 0.13 * W, 0.14 * H, H - 0.115 * H, 4, 11
    cell_w = (x1 - x0 - 11 * gap) / 12
    cell_h = (y1 - y0 - 7 * row_gap) / 8
    return {"x0": x0, "x1": x1, "y0": y0, "y1": y1, "gap": gap, "rowGap": row_gap, "cellW": cell_w, "cellH": cell_h,
            "rowH": cell_h + row_gap}


def load_mark(m, slot, row, W, H, compact):
    g = load_geom(W, H, compact)
    x = g["x0"] + (row["seq"] - 1) * (g["cellW"] + g["gap"])
    y = g["y0"] + row["lineIndex"] * g["rowH"]
    return {"x": x, "y": y, "w": g["cellW"], "h": g["cellH"], "r": 4 if compact else 7}


def flow_geom(W, H, compact):
    if compact:
        return {"lx": 0.155 * W, "tw": 8, "rx": W - 40, "y0": 0.095 * H, "y1": H - 26,
                "minH": 1.0, "innerGap": 0.5, "blockGap": 5}
    return {"lx": 0.125 * W, "tw": 14, "rx": W - 0.15 * W, "y0": 0.115 * H, "y1": H - 0.06 * H,
            "minH": 1.4, "innerGap": 1.0, "blockGap": 11}


def flow_stack(m, slot, W, H, compact):
    g = flow_geom(W, H, compact)
    flows = [m["H"][r["slot_id"]][slot]["flow"] for r in m["rows"]]
    total = sum(flows)
    avail = g["y1"] - g["y0"]
    fixed = 96 * g["minH"] + 88 * g["innerGap"] + 7 * g["blockGap"]
    rem = avail - fixed
    hs = [g["minH"] + (v / total) * rem if total else g["minH"] for v in flows]
    left, right = {}, {}
    cur = g["y0"]
    for li, ln in enumerate(m["lines"]):
        for seq in range(1, 13):
            sid = f"{ln['id']}-{seq:02d}"
            h = hs[m["by_id"][sid]["index"]]
            left[sid] = {"y": cur, "h": h}
            cur += h + (g["innerGap"] if seq < 12 else 0)
        cur += g["blockGap"]
    cur = g["y0"]
    for d in m["dests"]:
        members = [r for r in m["rows"] if r["dest"] == d["name"]]
        for i, r in enumerate(members):
            h = hs[r["index"]]
            right[r["slot_id"]] = {"y": cur, "h": h}
            cur += h + (g["innerGap"] if i < len(members) - 1 else 0)
        cur += g["blockGap"]
    return {"left": left, "right": right, "heights": hs, "geom": g, "total": total}


def flow_mark(m, slot, row, W, H, compact):
    st = flow_stack(m, slot, W, H, compact)
    lt = st["left"][row["slot_id"]]
    g = st["geom"]
    return {"x": g["lx"], "y": lt["y"], "w": g["tw"], "h": max(1.2, lt["h"]), "r": min(2.2, max(0.5, lt["h"] / 2))}


def tide_geom(m, W, H, compact):
    if compact:
        x0, x1, y0, y1, bg, brg = 0.135 * W, 0.97 * W, 0.155 * H, 0.855 * H, 5, 1
    else:
        x0, x1, y0, y1, bg, brg = 0.075 * W, 0.96 * W, 0.16 * H, 0.88 * H, 14, 2
    by = (y0 + y1) / 2
    half = (y1 - y0) / 2
    block_w = (x1 - x0 - 7 * bg) / 8
    bar_w = (block_w - 11 * brg) / 12
    return {"x0": x0, "x1": x1, "y0": y0, "y1": y1, "by": by, "half": half, "blockW": block_w, "barW": bar_w,
            "blockGap": bg, "barGap": brg, "scale": half / m["net_axis"]["max"]}


def tide_mark(m, slot, row, W, H, compact):
    g = tide_geom(m, W, H, compact)
    net = m["H"][row["slot_id"]][slot]["net"]
    bh = max(2.0, abs(net) * g["scale"])
    bx = g["x0"] + row["lineIndex"] * (g["blockW"] + g["blockGap"]) + (row["seq"] - 1) * (g["barW"] + g["barGap"])
    return {"x": bx, "y": g["by"] - bh if net > 0 else g["by"], "w": g["barW"], "h": bh,
            "r": min(g["barW"] / 2, 2.2), "net": net, "by": g["by"]}


def stress_order(m, slot):
    out = {}
    for ln in m["lines"]:
        rs = [r for r in m["rows"] if r["line"] == ln["id"]]
        rs.sort(key=lambda r: (-m["H"][r["slot_id"]][slot]["load"], r["slot_id"]))
        out[ln["id"]] = rs
    return out


def stress_geom(W, H, compact):
    if compact:
        col_a = (0.09 * W, 0.43 * W)
        col_b = (0.57 * W, W - 0.09 * W)
        y0, y1, bg = 0.085 * H, 0.90 * H, 4
    else:
        col_a = (0.035 * W, 0.5 * W - 0.028 * W)
        col_b = (0.5 * W + 0.028 * W, W - 0.035 * W)
        y0, y1, bg = 0.105 * H, 0.88 * H, 8
    block_h = (y1 - y0 - 3 * bg) / 4
    lane_step = (block_h - 18) / 12
    r = clamp(lane_step * 0.44, 2.1, 3.5)
    return {"colA": col_a, "colB": col_b, "y0": y0, "y1": y1, "blockGap": bg,
            "blockH": block_h, "laneStep": lane_step, "r": r}


def stress_mark(m, slot, row, W, H, compact):
    g = stress_geom(W, H, compact)
    order = stress_order(m, slot)
    li = row["lineIndex"]
    col = g["colA"] if li < 4 else g["colB"]
    k = [r["slot_id"] for r in order[row["line"]]].index(row["slot_id"])
    load = m["H"][row["slot_id"]][slot]["load"]
    cx = col[0] + (load - 30) / 100 * (col[1] - col[0])
    cy = g["y0"] + (li % 4) * (g["blockH"] + g["blockGap"]) + 16 + (k + 0.5) * g["laneStep"]
    return {"cx": cx, "cy": cy, "x": cx - g["r"], "y": cy - g["r"], "w": 2 * g["r"], "h": 2 * g["r"],
            "r": g["r"], "rank": k, "stemX1": col[0]}


def mark_opacity(m, state, row):
    sel = m["by_id"].get(state.get("seat") or "")
    line = state.get("line") or ""
    if sel:
        if row["slot_id"] == sel["slot_id"] or row["station_id"] == sel["station_id"]:
            return 1.0
        return 0.52 if row["line"] == sel["line"] else 0.22
    if line:
        return 1.0 if row["line"] == line else 0.22
    return 1.0


def ribbon_opacity(m, state, row):
    sel = m["by_id"].get(state.get("seat") or "")
    line = state.get("line") or ""
    if sel:
        if row["slot_id"] == sel["slot_id"]:
            return 0.94
        return 0.42 if row["line"] == sel["line"] else 0.10
    if line:
        return 0.70 if row["line"] == line else 0.09
    return 0.44


def stem_opacity(m, state, row):
    sel = m["by_id"].get(state.get("seat") or "")
    line = state.get("line") or ""
    if sel:
        if row["slot_id"] == sel["slot_id"] or row["station_id"] == sel["station_id"]:
            return 0.95
        return 0.42 if row["line"] == sel["line"] else 0.10
    if line:
        return 0.55 if row["line"] == line else 0.09
    return 0.34


def stress_meta(m, slot, compact):
    out = {}
    for ln in m["lines"]:
        rs = [r for r in m["rows"] if r["line"] == ln["id"]]
        loads = [m["H"][r["slot_id"]][slot]["load"] for r in rs]
        avg = half_up(sum(loads), len(loads))
        mx = max(loads)
        out[ln["id"]] = (f"峰 {mx}%" if compact else f"均 {avg}% · 峰 {mx}%")
    return out


def load_row_meta(m, slot, compact):
    out = {}
    for ln in m["lines"]:
        rs = [r for r in m["rows"] if r["line"] == ln["id"]]
        loads = [m["H"][r["slot_id"]][slot]["load"] for r in rs]
        out[ln["id"]] = f"均 {half_up(sum(loads), len(loads))}% · 峰 {max(loads)}%"
    return out


def layout(m, view, slot, state, W, H, compact):
    """五视图目标布局（与 brief §4 契约一致，独立实现）。state: {seat, line}。"""
    marks, ribbons, stems = {}, {}, {}
    views = {v: (1.0 if v == view else 0.0) for v in VIEWS}
    sel = m["by_id"].get(state.get("seat") or "")
    for row in m["rows"]:
        sid = row["slot_id"]
        op = mark_opacity(m, state, row)
        is_sel = bool(sel) and sid == sel["slot_id"]
        is_rel = bool(sel) and sel["slot_id"] != sid and row["station_id"] == sel["station_id"]
        stroke, sw = "none", 0
        if view == "network":
            g = net_mark(m, slot, row, W, H, compact)
            fill = row["lineColor"]
            if is_sel:
                stroke, sw = "#111418", 2.6
            elif is_rel:
                stroke, sw = "#111418", 1.5
        elif view == "load":
            g = load_mark(m, slot, row, W, H, compact)
            fill = heat_of(m["H"][sid][slot]["load"])[0]
            if is_sel:
                stroke, sw = "#111418", 2.6
            elif is_rel:
                stroke, sw = "#111418", 1.6
        elif view == "flow":
            g = flow_mark(m, slot, row, W, H, compact)
            fill = row["lineColor"]
            if is_sel:
                stroke, sw = "#111418", 1.8
            st = flow_stack(m, slot, W, H, compact)
            lt, rt = st["left"][sid], st["right"][sid]
            ribbons[sid] = {
                "opacity": ribbon_opacity(m, state, row),
                "stroke": "#111418" if is_sel else "none",
                "strokeWidth": 0.9 if is_sel else 0,
                "value": m["H"][sid][slot]["flow"],
                "srcTop": lt["y"], "srcH": lt["h"], "dstTop": rt["y"], "dstH": rt["h"],
                "srcX": st["geom"]["lx"] + st["geom"]["tw"], "dstX": st["geom"]["rx"], "fill": row["lineColor"],
            }
        elif view == "tide":
            g = tide_mark(m, slot, row, W, H, compact)
            fill = row["lineColor"]
            if is_sel:
                stroke, sw = "#111418", 2.4
            elif is_rel:
                stroke, sw = "#111418", 1.5
        else:
            g = stress_mark(m, slot, row, W, H, compact)
            fill = row["lineColor"]
            if is_sel:
                stroke, sw = "#111418", 2.4
            elif is_rel:
                stroke, sw = "#111418", 1.5
            stems[sid] = {
                "opacity": stem_opacity(m, state, row),
                "x1": g["stemX1"], "y1": g["cy"], "x2": g["cx"], "y2": g["cy"],
                "strokeWidth": 2.0 if is_sel else 1.2,
                "load": m["H"][sid][slot]["load"],
            }
        marks[sid] = {
            "x": g["x"], "y": g["y"], "w": g["w"], "h": g["h"], "r": g["r"],
            "cx": g["x"] + g["w"] / 2, "cy": g["y"] + g["h"] / 2,
            "opacity": op, "fill": fill, "stroke": stroke, "strokeWidth": sw,
            "selected": is_sel, "related": is_rel,
        }
    return {"marks": marks, "ribbons": ribbons, "stems": stems, "views": views}


if __name__ == "__main__":
    m = load()
    print("total", m["total_boardings"], "am", m["am_slot"], "pm", m["pm_slot"])
    print(kpi(m))
    for s in (5, 10):
        print(insight(m, "network", s))
        print(insight(m, "load", s))
        print(insight(m, "flow", s))
        print(insight(m, "tide", s))
        print(insight(m, "stress", s))
    print(csv_text(m)[:200])
