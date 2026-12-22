# -*- coding: utf-8 -*-
"""岚城脉搏 · 2026 线网运行图鉴 —— 确定性数据生成器。

用法：
  python input/generate.py            # 生成 input/data/* 与 reference/data.js，并打印事实摘要
  python input/generate.py --check    # 只校验磁盘文件与生成结果逐字节一致
  python input/generate.py --facts    # 只打印事实摘要（不写文件）

全部数据为虚构合成：8 条线路、96 个站席（80 座车站，其中 16 座两线换乘站）、
12 个两小时时段、8 个通勤去向片区；无随机数、无时间依赖。
"""
from __future__ import annotations

import csv
import hashlib
import io
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "input" / "data"
REF = ROOT / "reference" / "data.js"

# ---------------------------------------------------------------- 常量表
LINES = [
    {"id": "L1", "name": "赤霞线", "color": "#E23D3D", "kind": "H", "row": 0},
    {"id": "L2", "name": "金桂线", "color": "#F2A900", "kind": "H", "row": 1},
    {"id": "L3", "name": "松风线", "color": "#1E9E6A", "kind": "H", "row": 2},
    {"id": "L4", "name": "沧浪线", "color": "#1F6FE5", "kind": "H", "row": 3},
    {"id": "L5", "name": "暮山线", "color": "#7A4FD6", "kind": "V", "row": 0},
    {"id": "L6", "name": "绯樱线", "color": "#D6538E", "kind": "V", "row": 1},
    {"id": "L7", "name": "潮生线", "color": "#0FA3B1", "kind": "V", "row": 2},
    {"id": "L8", "name": "黛瓦线", "color": "#4A5568", "kind": "V", "row": 3},
]

DESTINATIONS = [
    {"id": "D1", "name": "中央商务区", "short": "CBD"},
    {"id": "D2", "name": "科创园", "short": "TECH"},
    {"id": "D3", "name": "大学城", "short": "UNI"},
    {"id": "D4", "name": "会展湾", "short": "EXPO"},
    {"id": "D5", "name": "老城厢", "short": "OLD"},
    {"id": "D6", "name": "港区", "short": "PORT"},
    {"id": "D7", "name": "医谷", "short": "MED"},
    {"id": "D8", "name": "文创园", "short": "ART"},
]

SLOT_LABELS = ["00–02", "02–04", "04–06", "06–08", "08–10", "10–12",
               "12–14", "14–16", "16–18", "18–20", "20–22", "22–24"]

# 沿线站名（H 线自西向东，V 线自北向南）
NAMES = {
    "L1": ["西溪里", "柳岸", "荷塘", "北门", "松涛路", "梅园", "钟楼", "竹溪", "书院", "文昌阁", "灯市", "望江门"],
    "L2": ["石桥", "染坊", "米市", "西关", "酒坊", "绸庄", "鼓楼", "金融城", "药王庙", "科创园", "魁星楼", "会展湾"],
    "L3": ["青石巷", "白鹭洲", "听潮路", "大学城", "观澜", "望海", "老城厢", "月台", "东岳庙", "茶亭", "城隍庙", "港区"],
    "L4": ["江湾", "芦花荡", "烟雨桥", "盐仓", "汀兰", "栖凤桥", "花神庙", "风铃渡", "渔火巷", "栖霞里", "南塘", "南浦"],
    "L5": ["北岭", "松风坳", "北门", "望江岭", "梧桐巷", "西关", "墨池", "清波门", "大学城", "仓前", "盐仓", "南屏"],
    "L6": ["北山", "银杏坡", "钟楼", "栖云", "玉泉", "鼓楼", "碑亭", "半山", "老城厢", "茶山", "花神庙", "南湖"],
    "L7": ["望北", "松岭", "文昌阁", "学府路", "云谷", "科创园", "听雨", "石鼓", "茶亭", "潮音", "栖霞里", "南岸"],
    "L8": ["云栖里", "枫桥", "望江门", "望江台", "白塔", "会展湾", "东湖", "湖畔", "港区", "灯塔", "南浦", "南湾"],
}

# 换乘站：H 线站序 4/7/10/12 与 V 线站序 3/6/9/11 十字相交
INTERCHANGES = {
    "L1": {4: "北门", 7: "钟楼", 10: "文昌阁", 12: "望江门"},
    "L2": {4: "西关", 7: "鼓楼", 10: "科创园", 12: "会展湾"},
    "L3": {4: "大学城", 7: "老城厢", 10: "茶亭", 12: "港区"},
    "L4": {4: "盐仓", 7: "花神庙", 10: "栖霞里", 12: "南浦"},
    "L5": {3: "北门", 6: "西关", 9: "大学城", 11: "盐仓"},
    "L6": {3: "钟楼", 6: "鼓楼", 9: "老城厢", 11: "花神庙"},
    "L7": {3: "文昌阁", 6: "科创园", 9: "茶亭", 11: "栖霞里"},
    "L8": {3: "望江门", 6: "会展湾", 9: "港区", 11: "南浦"},
}

# 地图归一化坐标：H 线 12 站 u 值；V 线 12 站 v 值；H 行 v；V 列 u。
H_U = [0.0, 0.0556, 0.1264, 0.2236, 0.3153, 0.3917, 0.4833, 0.5667, 0.65, 0.7417, 0.8667, 1.0]
V_V = [0.0, 0.0679, 0.1379, 0.2181, 0.2963, 0.3868, 0.4794, 0.5494, 0.6337, 0.7428, 0.8807, 1.0]
ROW_V = [0.1379, 0.3868, 0.6337, 0.8807]
COL_U = [0.2236, 0.4833, 0.7417, 1.0]

# 客流时段权重（每类站点 12 时段，合计 1000）
W_BOARD = {
    "居住": [10, 4, 6, 85, 270, 95, 80, 80, 100, 150, 90, 30],
    "就业": [7, 3, 5, 35, 100, 95, 90, 90, 165, 240, 125, 45],
    "混合": [14, 6, 10, 70, 180, 105, 95, 90, 115, 180, 92, 43],
    "枢纽": [16, 8, 11, 70, 200, 115, 105, 100, 110, 170, 65, 30],
}
W_ALIGHT = {
    "居住": [8, 4, 6, 45, 55, 60, 70, 80, 130, 260, 150, 132],
    "就业": [8, 4, 6, 70, 290, 100, 85, 80, 95, 110, 80, 72],
    "混合": [12, 6, 9, 60, 150, 100, 95, 90, 120, 170, 105, 83],
    "枢纽": [14, 7, 10, 70, 170, 115, 105, 100, 110, 160, 85, 64],
}
# 站台负荷率形状（千分点，配合 amp/10）
LOAD_SHAPE = {
    "居住": [-10, -15, -12, 5, 30, 10, 0, 0, 12, 22, 5, -8],
    "就业": [-10, -15, -12, 2, 16, 8, 4, 4, 22, 34, 14, -8],
    "混合": [-8, -12, -10, 6, 22, 10, 6, 5, 12, 24, 8, -6],
    "枢纽": [-6, -10, -8, 6, 26, 12, 8, 7, 14, 26, 8, -4],
}

DEST_PATTERN = ["中央商务区", "科创园", "大学城", "会展湾", "老城厢", "港区", "医谷", "文创园",
                "中央商务区", "科创园", "大学城", "会展湾"]

# 人工设定的关键值（单位：人次 / %）
DAILY_OVERRIDE = {"L8-01": 27200, "L2-08": 31500}  # 云栖里（最大卧城）、金融城（最大就业核）
LOAD_OVERRIDE = {
    ("L5-05", 5): 128,   # 梧桐巷 08–10
    ("L7-08", 5): 128,   # 石鼓 08–10（与前两席并列最高）
    ("L6-10", 5): 120,   # 茶山 08–10（恰好 120%）
    ("L3-06", 5): 100,   # 望海 08–10（恰好 100%）
    ("L1-03", 5): 99,    # 荷塘 08–10（99%，未超载）
    ("L4-08", 5): 101,   # 风铃渡 08–10（101%，刚超载）
}


def half_up(num: int, den: int) -> int:
    """非负整数除法的四舍五入（half-up），JS 与 Python 双方口径一致。"""
    return (num + den // 2) // den


def station_type(interchange: bool, seq: int) -> str:
    if interchange:
        return "枢纽"
    if seq <= 3 or seq >= 11:
        return "居住"
    if 6 <= seq <= 9:
        return "就业"
    return "混合"


def build():
    stations = []
    hourly = []
    seen = {}
    next_sid = 1
    for li, line in enumerate(LINES):
        lid = line["id"]
        for seq in range(1, 13):
            slot_id = f"{lid}-{seq:02d}"
            name = NAMES[lid][seq - 1]
            assert name == INTERCHANGES.get(lid, {}).get(seq, name), (slot_id, name)
            is_ic = seq in INTERCHANGES.get(lid, {})
            if name in seen:
                station_id = seen[name]
            else:
                station_id = f"S{next_sid:02d}"
                seen[name] = station_id
                next_sid += 1
            if line["kind"] == "H":
                u, v = H_U[seq - 1], ROW_V[line["row"]]
            else:
                u, v = COL_U[line["row"]], V_V[seq - 1]
            k = li * 12 + (seq - 1)
            typ = station_type(is_ic, seq)
            dest = DEST_PATTERN[(seq - 1 + 2 * li) % 12]
            dest_share = 55 + ((seq * 7 + li * 3 + 2) % 7) * 5
            if is_ic:
                daily = 14000 + ((k * 53 + 7) % 17) * 600
            else:
                daily = 7000 + ((k * 37 + 11) % 29) * 380
            daily = DAILY_OVERRIDE.get(slot_id, daily)
            ratio = 96 + (k * 7) % 10  # 全日出站 / 进站，96%–105%
            a_daily = half_up(daily * ratio, 100)
            amp = 6 + ((k * 5 + 2) % 7)
            if is_ic:
                base = 72 + ((k * 11 + 3) % 9)
            else:
                base = 46 + ((k * 13 + 5) % 17)
            st = {
                "slot_id": slot_id, "line": lid, "seq": seq, "station": name,
                "station_id": station_id, "interchange": is_ic, "dest": dest,
                "dest_share": dest_share, "u": round(u, 4), "v": round(v, 4),
            }
            stations.append(st)
            for slot in range(1, 13):
                b = max(1, half_up(daily * W_BOARD[typ][slot - 1], 1000))
                a = max(1, half_up(a_daily * W_ALIGHT[typ][slot - 1], 1000))
                if b == a:  # 保证净潮汐恒非零（便于方向判定与边界测试）
                    a = a - 1 if a > 1 else a + 1
                load = base + half_up(amp * LOAD_SHAPE[typ][slot - 1], 10)
                load = max(38, min(124, load))
                load = LOAD_OVERRIDE.get((slot_id, slot), load)
                hourly.append({"slot_id": slot_id, "slot": slot,
                               "boardings": b, "alightings": a, "load": load})
    return stations, hourly


def meta(stations, hourly):
    return {
        "title": "岚城脉搏",
        "subtitle": "2026 线网运行图鉴",
        "brand": "岚城轨交 · LANCHENG TRANSIT",
        "edition": "2026 年度运营公报 · 典型工作日",
        "period": "2026 年 9 月典型工作日 · 12 个两小时时段",
        "units": {"boardings": "人次/时段", "load": "%", "net": "人次/时段", "flow": "人次/时段"},
        "disclaimer": "全部线路、车站、去向、客流与负荷均为虚构合成，仅用于出题与评测；不代表任何真实城市或机构。",
        "slot_labels": SLOT_LABELS,
        "slot_count": 12,
        "station_count": len({s["station_id"] for s in stations}),
        "slot_seat_count": len(stations),
        "interchange_count": len({s["station"] for s in stations if s["interchange"]}),
        "line_count": len(LINES),
    }


def summarize(stations, hourly):
    """独立复算若干关键事实（仅用于生成器自检/文档引用；oracle 另有独立实现）。"""
    by_slot = {s: {"b": 0, "a": 0} for s in range(1, 13)}
    by_line = {ln["id"]: {"b": 0, "a": 0, "stations": []} for ln in LINES}
    for h in hourly:
        s = by_slot[h["slot"]]
        s["b"] += h["boardings"]; s["a"] += h["alightings"]
    smap = {s["slot_id"]: s for s in stations}
    for h in hourly:
        ln = smap[h["slot_id"]]["line"]
        by_line[ln]["b"] += h["boardings"]; by_line[ln]["a"] += h["alightings"]
    total_b = sum(v["b"] for v in by_slot.values())
    slot_order = sorted(by_slot, key=lambda s: (-by_slot[s]["b"], s))
    # 净潮汐
    nets = [{"slot_id": h["slot_id"], "slot": h["slot"], "net": h["boardings"] - h["alightings"]} for h in hourly]
    am = [n for n in nets if n["slot"] == 5]
    pm = [n for n in nets if n["slot"] == 10]
    am_max = max(n["net"] for n in am); am_min = min(n["net"] for n in am)
    pm_max = max(n["net"] for n in pm); pm_min = min(n["net"] for n in pm)
    all_max = max(n["net"] for n in nets); all_min = min(n["net"] for n in nets)
    loads = [{"slot_id": h["slot_id"], "slot": h["slot"], "load": h["load"]} for h in hourly]
    gmax = max(l["load"] for l in loads)
    gmax_cells = [l for l in loads if l["load"] == gmax]
    for l in loads:
        l["station"] = smap[l["slot_id"]]["station"]; l["line"] = smap[l["slot_id"]]["line"]
    for n in nets:
        n["station"] = smap[n["slot_id"]]["station"]; n["line"] = smap[n["slot_id"]]["line"]
    # 各时段特征
    slot_facts = []
    for s in range(1, 13):
        rows = [h for h in hourly if h["slot"] == s]
        top = sorted(rows, key=lambda h: (-h["load"], h["slot_id"]))[:4]
        tops = [{"slot_id": h["slot_id"], "station": smap[h["slot_id"]]["station"], "line": smap[h["slot_id"]]["line"], "load": h["load"]} for h in top]
        ge100 = sum(1 for h in rows if h["load"] >= 100)
        slot_facts.append({"slot": s, "label": SLOT_LABELS[s - 1], "boardings": by_slot[s]["b"], "alightings": by_slot[s]["a"],
                           "net": by_slot[s]["b"] - by_slot[s]["a"], "top_loads": tops, "ge100": ge100,
                           "max_load": tops[0]["load"]})
    # 通勤去向流
    def flow_value(b, share):
        return half_up(b * share, 100)
    flow_by_dest = {d["name"]: 0 for d in DESTINATIONS}
    flow_by_line = {ln["id"]: 0 for ln in LINES}
    for h in hourly:
        st = smap[h["slot_id"]]
        f = flow_value(h["boardings"], st["dest_share"])
        flow_by_dest[st["dest"]] += f
        flow_by_line[st["line"]] += f
    flow_total = sum(flow_by_dest.values())
    return {
        "total_boardings": total_b,
        "total_alightings": sum(v["a"] for v in by_slot.values()),
        "slot_totals": [{"slot": s, "label": SLOT_LABELS[s - 1], "boardings": by_slot[s]["b"], "alightings": by_slot[s]["a"]} for s in range(1, 13)],
        "slot_order": slot_order,
        "line_totals": [{"line": k, "name": next(l["name"] for l in LINES if l["id"] == k), "boardings": v["b"], "alightings": v["a"]} for k, v in by_line.items()],
        "load_max": gmax,
        "load_max_cells": gmax_cells,
        "load_ge100_by_slot": [{"slot": f["slot"], "count": f["ge100"]} for f in slot_facts],
        "am": {"slot": 5, "max": am_max, "max_cells": [n for n in am if n["net"] == am_max], "min": am_min, "min_cells": [n for n in am if n["net"] == am_min]},
        "pm": {"slot": 10, "max": pm_max, "max_cells": [n for n in pm if n["net"] == pm_max], "min": pm_min, "min_cells": [n for n in pm if n["net"] == pm_min]},
        "net_global_max": all_max, "net_global_min": all_min,
        "flow_total": flow_total,
        "flow_by_dest": flow_by_dest,
        "flow_by_line": flow_by_line,
        "slot_facts": slot_facts,
    }


def csv_text(header, rows):
    out = io.StringIO()
    w = csv.writer(out, lineterminator="\n")
    w.writerow(header)
    for r in rows:
        w.writerow(r)
    return out.getvalue()


def artifacts():
    stations, hourly = build()
    m = meta(stations, hourly)
    smap = {s["slot_id"]: s for s in stations}
    net = {}
    for h in hourly:
        n = h["boardings"] - h["alightings"]
        net[(h["slot_id"], h["slot"])] = n

    stations_csv = csv_text(
        ["slot_id", "line", "seq", "station", "station_id", "interchange", "dest", "dest_share", "u", "v"],
        [[s["slot_id"], s["line"], s["seq"], s["station"], s["station_id"],
          "是" if s["interchange"] else "否", s["dest"], s["dest_share"],
          f"{s['u']:.4f}", f"{s['v']:.4f}"] for s in stations],
    )
    hourly_csv = csv_text(
        ["slot_id", "slot", "boardings", "alightings", "load"],
        [[h["slot_id"], h["slot"], h["boardings"], h["alightings"], h["load"]] for h in hourly],
    )
    network = {
        "map_frame": {"x0": 0.105, "x1": 0.845, "y0": 0.105, "y1": 0.875},
        "lines": [{"id": ln["id"], "name": ln["name"], "color": ln["color"], "kind": ln["kind"],
                   "row": ln["row"], "slots": [f"{ln['id']}-{s:02d}" for s in range(1, 13)]} for ln in LINES],
        "interchanges": [],
    }
    seen = {}
    for s in stations:
        if s["interchange"]:
            seen.setdefault(s["station"], []).append(s["slot_id"])
    for name, slots in seen.items():
        network["interchanges"].append({"station": name, "slots": slots})
    network["slots"] = [{"slot_id": s["slot_id"], "u": s["u"], "v": s["v"]} for s in stations]

    facts = summarize(stations, hourly)
    meta_out = dict(m)
    meta_out["known_facts"] = {
        "total_boardings": facts["total_boardings"],
        "morning_peak": {"slot": 5, "label": SLOT_LABELS[4], "boardings": facts["slot_totals"][4]["boardings"]},
        "evening_peak": {"slot": 10, "label": SLOT_LABELS[9], "boardings": facts["slot_totals"][9]["boardings"]},
        "load_max": facts["load_max"],
        "load_max_ties": [{"slot_id": c["slot_id"], "station": c["station"], "line": c["line"], "slot": c["slot"]} for c in facts["load_max_cells"]],
        "am_net_max": {"value": facts["am"]["max"], "cells": [{"slot_id": c["slot_id"], "station": c["station"], "line": c["line"]} for c in facts["am"]["max_cells"]]},
        "am_net_min": {"value": facts["am"]["min"], "cells": [{"slot_id": c["slot_id"], "station": c["station"], "line": c["line"]} for c in facts["am"]["min_cells"]]},
        "flow_total": facts["flow_total"],
        "flow_top_dest": max(facts["flow_by_dest"], key=lambda k: facts["flow_by_dest"][k]),
    }
    # data.js 只含原始字段：meta 里去掉 known_facts（那是派生事实摘要，只留在 input/data/meta.json 供文档引用）
    meta_js = {k: v for k, v in meta_out.items() if k != "known_facts"}
    data_js = "// 由 input/generate.py 生成，请勿手改。原始数据见 input/data/*。\nwindow.LC_DATA = " + json.dumps(
        {
            "meta": meta_js,
            "lines": [{"id": ln["id"], "name": ln["name"], "color": ln["color"], "kind": ln["kind"], "row": ln["row"]} for ln in LINES],
            "destinations": DESTINATIONS,
            "stations": stations,
            "hourly": hourly,
        }, ensure_ascii=False, indent=1) + ";\n"
    files = {
        DATA / "stations.csv": stations_csv,
        DATA / "hourly.csv": hourly_csv,
        DATA / "network.json": json.dumps(network, ensure_ascii=False, indent=1) + "\n",
        DATA / "destinations.json": json.dumps(DESTINATIONS, ensure_ascii=False, indent=1) + "\n",
        DATA / "meta.json": json.dumps(meta_out, ensure_ascii=False, indent=1) + "\n",
        DATA / "slots.csv": csv_text(["slot", "label"], [[i + 1, SLOT_LABELS[i]] for i in range(12)]),
        REF: data_js,
    }
    return files, facts


FACTS_FOR_DOCS = None


def main(argv):
    global FACTS_FOR_DOCS
    files, facts = artifacts()
    FACTS_FOR_DOCS = facts
    check = "--check" in argv
    if "--facts" in argv:
        print(json.dumps(facts, ensure_ascii=False, indent=1))
        return 0
    if check:
        bad = []
        for path, text in files.items():
            if not path.exists():
                bad.append(f"缺少 {path.relative_to(ROOT)}")
                continue
            disk = path.read_text(encoding="utf-8")
            if disk != text:
                bad.append(f"不一致 {path.relative_to(ROOT)}")
        if bad:
            print("FAIL: " + "; ".join(bad))
            return 1
        print(f"OK: input/data/* 与 reference/data.js 均与生成器一致（{len(files)} 个文件）")
        return 0
    for path, text in files.items():
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(text, encoding="utf-8", newline="\n")
    print(f"OK: 已生成 {len(files)} 个文件")
    print("--- 事实摘要 ---")
    print(f"全日进站 {facts['total_boardings']:,} 人次；全日出站 {facts['total_alightings']:,} 人次")
    print("时段进站：" + " | ".join(f"{x['label']} {x['boardings']:,}" for x in facts["slot_totals"]))
    print("时段进站前 3：" + ", ".join(f"slot {s} {facts['slot_totals'][s-1]['boardings']:,}" for s in facts["slot_order"][:3]))
    print(f"最高负荷 {facts['load_max']}%：" + " / ".join(f"{c['slot_id']} {c['station']} (slot {c['slot']})" for c in facts["load_max_cells"]))
    print(f"早高峰净进站最大 {facts['am']['max']}：" + " / ".join(f"{c['slot_id']} {c['station']}" for c in facts["am"]["max_cells"]))
    print(f"早高峰净进站最小 {facts['am']['min']}：" + " / ".join(f"{c['slot_id']} {c['station']}" for c in facts["am"]["min_cells"]))
    print(f"晚高峰净进站最大 {facts['pm']['max']}：" + " / ".join(f"{c['slot_id']} {c['station']}" for c in facts["pm"]["max_cells"]))
    print(f"晚高峰净进站最小 {facts['pm']['min']}：" + " / ".join(f"{c['slot_id']} {c['station']}" for c in facts["pm"]["min_cells"]))
    print(f"通勤客流合计 {facts['flow_total']:,}；去向：" + ", ".join(f"{k} {v:,}" for k, v in facts["flow_by_dest"].items()))
    print("线路全日进站：" + ", ".join(f"{x['name']} {x['boardings']:,}" for x in facts["line_totals"]))
    print("各时段最高负荷前 3：" + " | ".join(f"{f['label']}: " + ", ".join(f"{t['slot_id']} {t['load']}" for t in f["top_loads"][:3]) for f in facts["slot_facts"]))
    print("各时段 ≥100% 席数：" + ", ".join(f"{x['slot']}:{x['count']}" for x in facts["load_ge100_by_slot"]))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
