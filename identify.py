#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""岚城脉搏 · 选题指纹：把「选题 / 数据 / 视图 / 视觉」压成可对照的三列指纹。

用法（包根）：python identify.py
"""
from __future__ import annotations

import hashlib
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
DATA = ROOT / "input" / "data"


def sha(*parts: bytes) -> str:
    h = hashlib.sha256()
    for p in parts:
        h.update(p)
    return h.hexdigest()


def main() -> int:
    meta = json.loads((DATA / "meta.json").read_text(encoding="utf-8"))
    net = json.loads((DATA / "network.json").read_text(encoding="utf-8"))
    stations = (DATA / "stations.csv").read_bytes()
    hourly = (DATA / "hourly.csv").read_bytes()
    tokens = json.loads((ROOT / "input" / "design" / "tokens.json").read_text(encoding="utf-8"))
    views = [v["label"] for v in tokens["views"]]
    colors = ",".join(tokens["lineColors"][k] for k in sorted(tokens["lineColors"]))
    seed = sha(stations, hourly, ",".join(views).encode(), colors.encode(), net["map_frame"].__repr__().encode())
    print("# 岚城脉搏 · 2026 线网运行图鉴 —— 选题指纹")
    print("题号：ClawHunt #12274（客户代发 B1 Visual Coding 造题 · 图表切换过渡 · 专家 · 平台托管 $113）")
    print("标题：" + meta["title"] + " · " + meta["subtitle"])
    print("客户/品牌（虚构）：" + meta["brand"])
    print("主题：城市轨道交通「线网一日运行图鉴」——8 条虚构线路 × 12 站席 × 12 个两小时时段；换乘、断面负荷、通勤去向、潮汐差、满载榜")
    print("五视图：" + " / ".join(views) + "（视图家族：线网图 / 热力矩阵 / 冲积 / 双向柱 / 点图+支杆）")
    print("数据：96 站席（80 座车站 / 16 座换乘站 / 8 条线 × 12 站序）× 12 时段 = 1,152 条客流记录；8 个通勤去向片区")
    print("数据首行：L1-01 西溪里（S01，中央商务区，65%）；首时段 00–02 进站 17,800；全日进站 " + f"{meta['known_facts']['total_boardings']:,}")
    print("视觉：信号黄 #FFD447 + 墨黑 #111418 + 冷灰 #ECEDE8 / 白卡片；8 条线路色：" + ", ".join(f"{k}={v}" for k, v in tokens["lineColors"].items()))
    print("一句话：同一批 96 个站席，在 12 个时段里于五种图形语言间连续变形（600/420/260ms 可打断可播放）；像换乘，不像翻页。")
    print("关键数字：全日进站 1,428,916 ｜ 08–10 峰值 281,443 ｜ 18–20 次高 256,141 ｜ 最高负荷 128%（梧桐巷/石鼓并列）｜ 最大卧城 云栖里 +5,788 ｜ 最大就业核 金融城 -5,894")
    print("主题/视图/数据与已交付同批 #12275（青岚柴烧）/ #12277（鹭湾潮汐）/ #12278（春节档票房）均不重叠。")
    print("key: " + seed)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
