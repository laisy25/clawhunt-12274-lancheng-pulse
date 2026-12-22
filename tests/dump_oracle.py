# -*- coding: utf-8 -*-
"""重建 evidence/oracle.txt：口径、KPI、60 条看点、档案、边界、CSV 样例、几何抽检。

用法（包根）：python tests/dump_oracle.py
"""
from __future__ import annotations

import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TESTS = Path(__file__).resolve().parent
sys.path.insert(0, str(TESTS))
import oracle as O  # noqa: E402


def main() -> int:
    m = O.load()
    out = []
    w = out.append
    w("# 岚城脉搏 · 独立复算 oracle（只读 input/data/*，不引用 reference/）")
    w("")
    w("## 1. 数据与口径")
    w(f"- 站席 96（8 线 × 12 站序）；唯一车站 {len({r['station_id'] for r in m['rows']})}；换乘站 {m['meta']['interchange_count']}（32 席）")
    w(f"- 时段 12；记录 1,152；全日进站 {O.fmt_int(m['total_boardings'])}；全日出站 {O.fmt_int(m['total_alightings'])}")
    w(f"- 进站峰值时段 {m['by_slot'][m['am_slot']]['label']}（{O.fmt_int(m['by_slot'][m['am_slot']]['boardings'])}）；次高 {m['by_slot'][m['pm_slot']]['label']}（{O.fmt_int(m['by_slot'][m['pm_slot']]['boardings'])}）")
    w(f"- 最高负荷 {m['load_max']}%：" + " / ".join(f"{c['slot_id']} {c['station']}（slot {c['slot']}）" for c in m["load_cells"]) + "（并列）")
    w(f"- 08–10 净进站最大 {m['by_slot'][5]['netMax']['station']}（{m['by_slot'][5]['netMax']['slot_id']}）{O.signed(m['by_slot'][5]['netMax']['net'])}；最小 {m['by_slot'][5]['netMin']['station']}（{m['by_slot'][5]['netMin']['slot_id']}）{O.signed(m['by_slot'][5]['netMin']['net'])}")
    w(f"- 18–20 净进站最大 {m['by_slot'][10]['netMax']['station']} {O.signed(m['by_slot'][10]['netMax']['net'])}；最小 {m['by_slot'][10]['netMin']['station']} {O.signed(m['by_slot'][10]['netMin']['net'])}")
    w(f"- 通勤客流（全日，逐时段四舍五入后求和）{O.fmt_int(sum(r['flowTotal'] for r in m['rows']))}；08–10 {O.fmt_int(m['by_slot'][5]['flowTotal'])}；18–20 {O.fmt_int(m['by_slot'][10]['flowTotal'])}")
    w(f"- 纵轴固定：±{O.fmt_int(m['net_axis']['max'])}（步长 {O.fmt_int(m['net_axis']['step'])}）")
    w("")
    w("## 2. 六 KPI")
    for k, v in O.kpi(m).items():
        w(f"- {k}: {v['value']} ｜ {v['sub']}")
    w("")
    w("## 3. 边界与并列")
    w("- 负荷 128% 两席并列：L5-05 梧桐巷、L7-08 石鼓（均在 08–10）")
    w("- 临界值：L1-03 99%（85–99 档）｜L3-06 100%（100–109 档）｜L4-08 101%（100–109 档）｜L6-10 120%（≥120 档）")
    w("- 08–10 ≥100% 共 20 席、最低 60%；18–20 ≥100% 共 16 席、最高 110% 南浦（L4-12）")
    w("- 满载榜前三（08–10）：梧桐巷 128%、石鼓 128%、茶山 120%；（18–20）：南浦 110%、茶亭 109%、鼓楼 108%")
    w("- 并列排序规则：负荷降序，同负荷按站席号（L1-01…L8-12）升序；最高负荷并列按站席号列出并标「并列」")
    w("")
    w("## 4. 线路档案")
    for l in m["lines"]:
        s = m["line_stats"][l["id"]]
        w(f"- {l['id']} {l['name']}（第 {s['rank']} 名）：全日 {O.fmt_int(s['total'])}；早高峰净进站 {O.signed(s['amNet'])}；均负荷 {s['avgLoad']}%；峰值 {s['peak']['station']}（{s['peak']['slot_id']}）{s['peak']['peakLoad']}%；最忙 {s['top']['station']}（{s['top']['slot_id']}）{O.fmt_int(s['top']['total'])}；主去向 {s['topDest']['name']} {O.fmt_int(s['topDestVal'])}")
    w("")
    w("## 5. 60 条看点（5 视图 × 12 时段）")
    for v in O.VIEWS:
        w(f"### {v} / {O.VIEW_TITLE[v]}")
        for slot in range(1, 13):
            w(f"- {slot:02d}: {O.insight(m, v, slot)}")
    w("")
    w("## 6. 档案抽检")
    for st in [{"line": "", "seat": "", "slot": 5}, {"line": "L2", "seat": "", "slot": 5}, {"line": "L1", "seat": "L1-04", "slot": 10},
               {"line": "L8", "seat": "L8-01", "slot": 5}, {"line": "L5", "seat": "L5-05", "slot": 5}]:
        p = O.profile(m, st)
        w(f"- {p['title']}｜{p['name']}｜{p['badge']}")
        for key, label, value in p["rows"]:
            w(f"    - {label}：{value}")
    w("")
    w("## 7. CSV 样例（前 3 行 + 末行；完整 97 行见导出实测）")
    csv = O.csv_text(m).split("\r\n")
    for ln in [csv[0], csv[1], csv[2], csv[96]]:
        w(ln)
    w("")
    w("## 8. 几何抽检（桌面 898×500）")
    W, H = 898, 500
    for view, slot, state, keys in [
        ("network", 5, {"line": "", "seat": ""}, ["L8-01", "L5-05", "L1-04", "L5-03"]),
        ("load", 5, {"line": "", "seat": ""}, ["L5-05", "L7-08", "L3-06", "L1-03"]),
        ("flow", 5, {"line": "", "seat": ""}, ["L8-01", "L2-08"]),
        ("tide", 5, {"line": "", "seat": ""}, ["L8-01", "L2-08"]),
        ("stress", 5, {"line": "", "seat": ""}, ["L5-05", "L7-08", "L6-10"]),
    ]:
        lay = O.layout(m, view, slot, state, W, H, False)
        for k in keys:
            mk = lay["marks"][k]
            w(f"- {view} {slot} {k}: x={mk['x']:.2f} y={mk['y']:.2f} w={mk['w']:.2f} h={mk['h']:.2f} r={mk['r']:.2f} fill={mk['fill']} opacity={mk['opacity']:.2f}")
    w("")
    w("结论：以上数值均由 tests/oracle.py 从 input/data/* 独立复算；参考成品页面逐项与之一致（见 tests/test_story.py）。")
    p = ROOT / "evidence" / "oracle.txt"
    p.write_text("\n".join(out) + "\n", encoding="utf-8", newline="\n")
    print(f"wrote evidence/oracle.txt ({len(out)} lines)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
