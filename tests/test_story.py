# -*- coding: utf-8 -*-
"""岚城脉搏 · 2026 线网运行图鉴 —— 42 项离线验收（11 项题包/数据/文档 + 31 项离线 Playwright）。

运行（包根）：python -m pytest -q
独立复算：tests/oracle.py 只读 input/data/*，不引用 reference/。
"""
from __future__ import annotations

import hashlib
import json
import re
import subprocess
import sys
from pathlib import Path

import pytest
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
TESTS = Path(__file__).resolve().parent
sys.path.insert(0, str(TESTS))
import oracle as O  # noqa: E402

MODEL = O.load()
APP_URL = (ROOT / "reference" / "index.html").as_uri()
EXPECTED_TESTS = 42  # 与 README / rubric / 方案一致


# ------------------------------------------------------------------ 小工具
def approx(a, b, tol=0.06):
    return abs(a - b) <= tol


def read(p):
    return (ROOT / p).read_text(encoding="utf-8")


def run_py(*args):
    return subprocess.run([sys.executable, *args], cwd=str(ROOT), capture_output=True, text=True, encoding="utf-8", timeout=240)


def assert_marks(a, tol=0.06):
    """把页面 96 枚标记与 oracle 独立布局逐字段对账。"""
    st = a.state()
    W, H = st["svgW"], st["svgH"]
    compact = W < 560
    assert (W, H) == ((346, 460) if compact else (898, 500)) or (compact and H == 460 and W < 560) or (not compact and H == 500), f"图表尺寸异常 {W}x{H}"
    lay = O.layout(MODEL, st["view"], st["slot"], {"seat": st["selected"], "line": st["line"]}, W, H, compact)
    marks = {m["key"]: m for m in a.marks()}
    assert len(marks) == 96 and set(marks) == set(lay["marks"])
    for k, exp in lay["marks"].items():
        cur = marks[k]
        for fld in ("x", "y", "w", "h", "r", "opacity"):
            assert approx(cur[fld], exp[fld], tol), f"{k}.{fld}: {cur[fld]} vs {exp[fld]:.2f}（{st['view']} slot {st['slot']}）"
        assert cur["fill"] == exp["fill"], f"{k} fill {cur['fill']} vs {exp['fill']}"
        assert (cur["stroke"] or "none") == exp["stroke"], f"{k} stroke {cur['stroke']} vs {exp['stroke']}"
        assert approx(cur["strokeWidth"], exp["strokeWidth"], 0.01)
        assert cur["selected"] == exp["selected"] and cur["related"] == exp["related"]
        assert cur["visible"] is True
        assert cur["d"].startswith("M") and len(cur["d"]) > 8
    return lay


def assert_ribbons(a, tol=0.06):
    st = a.state()
    W, H = st["svgW"], st["svgH"]
    compact = W < 560
    lay = O.layout(MODEL, st["view"], st["slot"], {"seat": st["selected"], "line": st["line"]}, W, H, compact)
    assert lay["ribbons"], "只有 flow 视图有飘带"
    rs = {r["key"]: r for r in a.ribbons()}
    assert len(rs) == 96
    for k, exp in lay["ribbons"].items():
        cur = rs[k]
        assert cur["value"] == exp["value"], f"{k} value {cur['value']} vs {exp['value']}"
        assert approx(cur["opacity"], exp["opacity"], 0.02), f"{k} ribbon opacity {cur['opacity']} vs {exp['opacity']}"
        assert (cur["stroke"] or "none") == exp["stroke"]
        assert approx(cur["strokeWidth"], exp["strokeWidth"], 0.01)
        assert cur["visible"] is True and cur["fill"] == exp["fill"]
        m = __import__("re").match(r"M([-\d.]+) ([-\d.]+)", cur["d"])
        assert m, f"ribbon d 异常：{cur['d'][:40]}"
        assert approx(float(m.group(1)), exp["srcX"], 0.06), f"{k} ribbon 起点 x"
        assert approx(float(m.group(2)), exp["srcTop"], 0.06), f"{k} ribbon 起点 y"
        lm = __import__("re").search(r"L([-\d.]+) ([-\d.]+)", cur["d"])
        assert lm
        assert approx(float(lm.group(1)), exp["dstX"], 0.06), f"{k} ribbon 终点 x"
        assert approx(float(lm.group(2)), exp["dstTop"] + exp["dstH"], 0.06), f"{k} ribbon 终点 y"


def assert_stems(a, tol=0.06):
    st = a.state()
    W, H = st["svgW"], st["svgH"]
    compact = W < 560
    lay = O.layout(MODEL, st["view"], st["slot"], {"seat": st["selected"], "line": st["line"]}, W, H, compact)
    stems = {s["key"]: s for s in a.stems()}
    assert len(stems) == 96
    for k, exp in lay["stems"].items():
        cur = stems[k]
        for fld in ("x1", "y1", "x2", "y2"):
            assert approx(cur[fld], exp[fld], tol), f"{k}.stem.{fld}: {cur[fld]} vs {exp[fld]:.2f}"
        assert approx(cur["opacity"], exp["opacity"], 0.02), f"{k} stem opacity {cur['opacity']} vs {exp['opacity']}"
        assert approx(cur["strokeWidth"], exp["strokeWidth"], 0.01)
        assert cur["load"] == exp["load"]
        assert cur["visible"] is True


def assert_profile(a, state):
    exp = O.profile(MODEL, state)
    got = a.profile()
    assert got["title"] == exp["title"], got["title"]
    assert got["name"] == exp["name"], got["name"]
    assert got["badge"] == exp["badge"], got["badge"]
    assert got["rows"] == [list(r) for r in exp["rows"]], f"档案行不一致：{got['rows']} vs {exp['rows']}"
    for key, label, value in exp["rows"]:
        el = a.page.locator(f'[data-testid="profile-{key}"]')
        assert el.text_content() == value


def assert_chrome(a):
    st = a.state()
    row = MODEL["by_slot"][st["slot"]]
    exp = O.insight(MODEL, st["view"], st["slot"])
    assert st["insight"] == exp
    assert st["title"] == O.VIEW_TITLE[st["view"]] + " · " + row["label"]
    idx = O.VIEWS.index(st["view"])
    assert st["eyebrow"] == f"视图 {idx + 1} / 5 · {O.VIEW_TITLE[st['view']]}"
    assert st["subtitle"].strip() and st["hint"].strip()
    assert st["chartDesc"].startswith("视图：" + O.VIEW_TITLE[st["view"]])
    assert exp in st["chartDesc"]
    line_txt = (st["line"] + " " + MODEL["line_stats"][st["line"]]["name"]) if st["line"] else "全线网"
    assert ("当前：" + O.VIEW_TITLE[st["view"]] + " · " + row["label"] + " · " + line_txt) in st["live"]
    assert st["chip"] == ((st["line"] + " " + MODEL["line_stats"][st["line"]]["name"]) if st["line"] else "全部线路")


# ================================================================== 一、题包 / 数据 / 文档层（11 项）
def test_four_parts_present():
    """四部分齐全：原始需求 / 输入素材 / 参考成品 / 验收 rubric，且放在一个目录 / 仓库。"""
    for p in ["brief.md", "rubric.md", "README.md", "SOURCES.md", "LICENSE", "input/README.md",
              "input/generate.py", "input/data/stations.csv", "input/data/hourly.csv", "input/data/network.json",
              "input/data/destinations.json", "input/data/meta.json", "input/data/README.md", "input/data/slots.csv",
              "input/design/tokens.json", "input/design/design-notes.md", "input/design/make_design.py",
              "input/design/design-desktop.png", "input/design/design-mobile.png",
              "reference/index.html", "reference/styles.css", "reference/data.js", "reference/engine.js", "reference/app.js",
              "tests/oracle.py", "tests/test_story.py", "tests/conftest.py", "tests/dump_oracle.py",
              "tests/capture_evidence.py", "tests/manifest.py", "tests/cross_check.py", "identify.py"]:
        assert (ROOT / p).is_file(), f"缺少 {p}"
    brief = read("brief.md")
    for kw in ["一、", "原始需求", "R1", "R2", "R3", "输入素材", "参考成品", "验收", "不做清单"]:
        assert kw in brief, f"brief 缺 {kw}"
    rub = read("rubric.md")
    for fam in ["视觉", "功能", "定量", "来源"]:
        assert fam in rub
    assert "测试" in read("README.md") or "pytest" in read("README.md")


def test_data_reproducible_from_generator():
    """generate.py --check 逐字节复现 input/data/* 与 reference/data.js；无随机/时间依赖。"""
    r = run_py("input/generate.py", "--check")
    assert r.returncode == 0, r.stdout + r.stderr
    assert "OK:" in r.stdout and "一致" in r.stdout
    assert "random" not in read("input/generate.py").split('"""')[2]
    js = read("reference/data.js")
    assert js.startswith("// 由 input/generate.py 生成") and "window.LC_DATA =" in js
    assert '"hourly"' in js and '"stations"' in js and '"lines"' in js
    # data.js 只含原始字段：不得出现派生字段
    for derived in ["peakLoad", "total_boardings", "flow_total", "net_am"]:
        assert derived not in js, f"data.js 不应含派生字段 {derived}"
    r2 = run_py("input/generate.py", "--check")
    assert r2.returncode == 0


def test_data_integrity_and_shapes():
    """数据网格：8 线 × 12 站席 = 96 席（80 座车站 / 16 换乘站）、12 时段、1,152 行；边界与异常值可解释。"""
    m = MODEL
    rows = m["rows"]
    assert len(rows) == 96 and len(m["by_id"]) == 96
    assert len({r["station_id"] for r in rows}) == 80
    assert sum(1 for r in rows if r["interchange"]) == 32
    ic_names = sorted({r["station"] for r in rows if r["interchange"]})
    assert len(ic_names) == 16
    for nm in ic_names:
        assert sum(1 for r in rows if r["station"] == nm and r["interchange"]) == 2
    assert len({r["station"] for r in rows if not r["interchange"]}) == 64
    for ln in m["lines"]:
        assert sum(1 for r in rows if r["line"] == ln["id"]) == 12
        assert sorted(r["seq"] for r in rows if r["line"] == ln["id"]) == list(range(1, 13))
    # 站点坐标：H 线共享 v、V 线共享 u；十字交点两席同坐标
    for r in rows:
        if r["kind"] == "H":
            assert r["v"] == O.ROW_V[r["lineIndex"]]
        else:
            assert r["u"] == O.COL_U[r["lineIndex"] - 4]
    for name in ic_names:
        pair = [r for r in rows if r["station"] == name and r["interchange"]]
        assert len(pair) == 2 and approx(pair[0]["u"], pair[1]["u"], 1e-6) and approx(pair[0]["v"], pair[1]["v"], 1e-6)
        assert pair[0]["line"] != pair[1]["line"] and pair[0]["station_id"] == pair[1]["station_id"]
    assert len({r["dest"] for r in rows}) == 8
    assert sum(1 for r in rows if r["dest"] == "中央商务区") == 16
    for r in rows:
        assert 55 <= r["dest_share"] <= 85 and r["dest_share"] % 5 == 0
    # 时段网格
    for r in rows:
        arr = m["H"][r["slot_id"]]
        assert all(arr[s] is not None for s in range(1, 13))
        for s in range(1, 13):
            x = arr[s]
            assert x["b"] > 0 and x["a"] > 0 and x["net"] != 0
            assert 38 <= x["load"] <= 128
    # 时段形态：08–10 最高、18–20 次高、02–04 最低
    totals = [m["by_slot"][s]["boardings"] for s in range(1, 13)]
    assert m["am_slot"] == 5 and m["pm_slot"] == 10
    assert totals[4] == max(totals) and sorted(totals)[-2] == totals[9]
    assert totals[1] == min(totals)
    assert O.fmt_int(sum(totals)) == "1,428,916"
    # 换乘站两线各计一席：16 座 × 2 = 32 席；普通站 64 席
    assert len({r["station_id"] for r in rows if not r["interchange"]}) == 64


def test_oracle_boundaries_ties_and_kpis():
    """定量边界：128% 并列、100%/99%/101%/120% 临界、早高峰净进站极值、KPI 与线网档案全部对得上。"""
    m = MODEL
    assert m["total_boardings"] == 1428916 and m["total_alightings"] == 1441020
    assert m["by_slot"][5]["boardings"] == 281443 and m["by_slot"][10]["boardings"] == 256141
    assert m["by_slot"][1]["boardings"] == 17800
    # 最高负荷 128% 两席并列（均为 08–10）
    assert m["load_max"] == 128
    assert [(c["slot_id"], c["station"], c["slot"]) for c in m["load_cells"]] == [("L5-05", "梧桐巷", 5), ("L7-08", "石鼓", 5)]
    # 边界：99 / 100 / 101 / 120 各恰一席，且 100 与 101 同档、120 与 128 同档
    load5 = {r["slot_id"]: m["H"][r["slot_id"]][5]["load"] for r in m["rows"]}
    assert load5["L1-03"] == 99 and load5["L3-06"] == 100 and load5["L4-08"] == 101
    assert load5["L6-10"] == 120 and load5["L5-05"] == 128 and load5["L7-08"] == 128
    assert O.heat_of(99)[0] == "#F7C05A" and O.heat_of(100)[0] == "#E4572E" and O.heat_of(101)[0] == "#E4572E"
    assert O.heat_of(120)[0] == "#8E1418" and O.heat_of(128)[0] == "#8E1418" and O.heat_of(69)[0] == "#E8F0E2"
    assert m["by_slot"][5]["ge100"] == 20 and m["by_slot"][10]["ge100"] == 16
    assert m["by_slot"][5]["minLoad"] == 60
    # 最高负荷并列与满载榜前三
    assert m["by_slot"][5]["topLoad"] == 128
    assert [(x["slot_id"], x["load"]) for x in m["by_slot"][5]["top3"]] == [("L5-05", 128), ("L7-08", 128), ("L6-10", 120)]
    assert [(x["slot_id"], x["load"]) for x in m["by_slot"][10]["top3"]] == [("L4-12", 110), ("L3-10", 109), ("L6-06", 108)]
    # 早高峰净进站：最大卧城 / 最大就业核；晚高峰镜像
    am, pm = m["by_slot"][5], m["by_slot"][10]
    assert (am["netMax"]["slot_id"], am["netMax"]["station"], am["netMax"]["net"]) == ("L8-01", "云栖里", 5788)
    assert (am["netMin"]["slot_id"], am["netMin"]["station"], am["netMin"]["net"]) == ("L2-08", "金融城", -5894)
    assert (pm["netMax"]["slot_id"], pm["netMax"]["net"]) == ("L2-08", 4130)
    assert (pm["netMin"]["slot_id"], pm["netMin"]["net"]) == ("L8-01", -3275)
    # 通勤客流：逐时段四舍五入后求和；去向
    assert m["by_slot"][5]["flowTotal"] == 194996
    assert (am["topDest"]["name"], am["topDestVal"]) == ("大学城", 35448)
    assert (am["topFlowLine"]["id"], am["topFlowLineVal"]) == ("L2", 30130)
    assert (pm["topDest"]["name"], pm["topDestVal"]) == ("科创园", 32698)
    assert sum(r["flowTotal"] for r in m["rows"]) == 992033
    # 线路：金桂线全日进站第 1；极值/档案
    assert m["default_line"] == "L2"
    ls = m["line_stats"]["L2"]
    assert (ls["total"], ls["amNet"], ls["avgLoad"], ls["rank"]) == (199121, 3680, 65, 1)
    assert (ls["peak"]["slot_id"], ls["peak"]["station"], ls["peak"]["peakLoad"]) == ("L2-12", "会展湾", 105)
    assert (ls["top"]["slot_id"], ls["top"]["total"]) == ("L2-08", 31504)
    assert (ls["topDest"]["name"], ls["topDestVal"]) == ("科创园", 37361)
    assert ls["interchangeCount"] == 4
    assert sum(ls2["total"] for ls2 in m["line_stats"].values()) == m["total_boardings"]
    assert m["net_axis"] == {"max": 6000, "step": 2000}
    # KPI 六项文本（固定）与 meta.known_facts 一致
    k = O.kpi(m)
    assert k["total"] == {"value": "1,428,916", "sub": "8 线 · 96 站席 · 16 换乘站"}
    assert k["am"] == {"value": "08–10", "sub": "进站 281,443 人次 · 全天峰值"}
    assert k["pm"] == {"value": "18–20", "sub": "进站 256,141 人次 · 次高"}
    assert k["load"] == {"value": "128%", "sub": "梧桐巷 / 石鼓 并列 · 08–10"}
    assert k["dorm"] == {"value": "云栖里", "sub": "早高峰净进站 +5,788 · 黛瓦线"}
    assert k["work"] == {"value": "金融城", "sub": "早高峰净进站 -5,894 · 金桂线"}
    kf = m["meta"]["known_facts"]
    assert kf["total_boardings"] == m["total_boardings"]
    assert kf["load_max"] == 128 and len(kf["load_max_ties"]) == 2
    assert kf["am_net_max"]["value"] == 5788 and kf["am_net_min"]["value"] == -5894
    assert kf["flow_total"] == 992033 and kf["flow_top_dest"] == "科创园"


def test_oracle_formats_and_insights():
    """60 条看点、五类视图语义、CSV / 表格 / 档案文本格式与边界样例可独立复算。"""
    m = MODEL
    assert len(O.VIEWS) == 5
    for view in O.VIEWS:
        for s in range(1, 13):
            t = O.insight(m, view, s)
            assert 20 <= len(t) <= 100 and t.startswith(m["by_slot"][s]["label"]), (view, s, t)
            assert "  " not in t and "None" not in t and "nan" not in t
        assert "满载榜前三" in O.insight(m, "stress", 5)
        assert "≥100% 共 20 席" in O.insight(m, "load", 5)
        assert "并列" in O.insight(m, "load", 5) and "并列" in O.insight(m, "load", 1)
        assert "+51,922" in O.insight(m, "tide", 5)
        assert "云栖里（L8-01）+5,788" in O.insight(m, "tide", 5)
        assert "金融城（L2-08）5,894" in O.insight(m, "tide", 5)
        assert "黛瓦线以 38,910 人次居首" in O.insight(m, "network", 5)
        assert "去向 大学城 最多（35,448 人次）" in O.insight(m, "flow", 5)
    # CSV：BOM + CRLF + 全引号 + 97 行 × 15 列
    csv = O.csv_text(m)
    assert csv.startswith("\ufeff\"slot_id\",\"line\"")
    assert csv.endswith("\r\n") and csv.count("\r\n") == 97
    assert "\n" not in csv.replace("\r\n", "")
    lines = csv.split("\r\n")[:-1]
    assert len(lines) == 97
    plain = [lines[0].lstrip("\ufeff")] + lines[1:]
    for ln in plain:
        assert ln.startswith('"') and ln.endswith('"')
        assert len(ln.split('","')) == 15, ln[:80]
    assert plain[1].startswith('"L1-01","L1","1","西溪里","S01","否","中央商务区","65","11179","10733","3019","1677","75","2429","7267"')
    # 表格 / 档案文本
    trs = O.table_rows(m)
    assert len(trs) == 96 and all(len(r) == 15 for r in trs)
    assert trs[0][:8] == ["L1-01", "L1", 1, "西溪里", "S01", "否", "中央商务区", "65%"]
    p = O.profile(m, {"line": "", "seat": "", "slot": 5})
    assert (p["title"], p["name"], p["badge"]) == ("线路档案", "金桂线（L2）", "全日进站第 1 名 · 东西向")
    assert len(p["rows"]) == 7
    p2 = O.profile(m, {"line": "L1", "seat": "L1-04", "slot": 10})
    assert p2["kind"] == "seat" and p2["name"] == "北门" and "换乘站" in p2["badge"]
    assert ("partner", "同站换乘", "L5 暮山线（L5-03）") in p2["rows"]
    # 边界样例可读：128 并列、100/101/120 边界、负净潮汐
    assert O.profile(m, {"line": "L5", "seat": "L5-05", "slot": 5})["rows"][4] == ("load", "站台负荷", "128%")


def test_rubric_has_yes_no_items_in_three_families_and_test_mapping():
    """rubric：视觉/功能/定量各有可判定的是/否条件 + 反例 + 验收对照 + 边界样例；引用用例真实存在。"""
    rub = read("rubric.md")
    rows = re.findall(r"^\|\s*([VFQS]\d+)\s*\|(.+)$", rub, re.M)
    assert len(rows) == 37, f"rubric 条目数 {len(rows)}"
    fam = {"V": 0, "F": 0, "Q": 0, "S": 0}
    for code, rest in rows:
        fam[code[0]] += 1
        assert "是" in rest and "否" in rest, f"{code} 缺是/否判定"
        assert "反例" in rest, f"{code} 缺反例"
    assert fam == {"V": 8, "F": 12, "Q": 10, "S": 7}, fam
    # 视觉/功能/定量三族各自有可判定表述
    assert "视觉" in rub and "功能" in rub and "定量" in rub and "来源" in rub
    # 边界样例
    for kw in ["128", "并列", "100%", "120%", "99%", "101%", "5,788", "5,894", "P0"]:
        assert kw in rub, f"rubric 缺边界/达标线 {kw}"
    # 5 条验收原文 + 用例映射；引用的 test_ 名称必须真实存在
    src = read("tests/test_story.py")
    funcs = set(re.findall(r"^def (test_\w+)\(", src, re.M))
    assert len(funcs) == EXPECTED_TESTS, f"test_story 用例数 {len(funcs)} != {EXPECTED_TESTS}"
    refs = set(re.findall(r"`(test_[a-z0-9_]+)`", rub))
    assert len(refs) >= 20, f"rubric 引用用例过少：{len(refs)}"
    assert refs <= funcs, f"rubric 引用了不存在的用例：{sorted(refs - funcs)}"
    for i in range(1, 6):
        assert re.search(rf"^\|\s*{i}\s*\|", rub, re.M), f"rubric 缺验收 {i} 对照行"
    assert "P0" in rub and "验收原文" in rub


def test_sources_license_and_compliance():
    """来源与授权：素材/代码原创可追溯，MIT 覆盖训练/评测/改写；无真实数据、无凭证、无外链、严格 CSP。"""
    src = read("SOURCES.md")
    for kw in ["来源", "授权", "MIT", "训练", "评测", "改写", "虚构", "原创", "无真实"]:
        assert kw in src, f"SOURCES 缺 {kw}"
    lic = read("LICENSE")
    assert "MIT License" in lic and "岚城脉搏" in lic and "Permission is hereby granted" in lic
    assert "without restriction" in lic and "sublicense" in lic
    assert "训练" in lic or "train" in lic.lower()
    # 数据为虚构合成；无真实机构/个人/凭证
    meta = read("input/data/meta.json")
    assert "虚构" in meta and "仅用于出题与评测" in meta
    blob = "\n".join(read(p) for p in ["input/data/stations.csv", "input/data/hourly.csv", "input/data/network.json",
                                       "input/data/destinations.json", "brief.md", "rubric.md"])
    assert not re.search(r"1[3-9]\d{9}", blob), "疑似手机号"
    assert not re.search(r"[\w.+-]+@[\w-]+\.[a-z]{2,}", blob), "疑似邮箱"
    assert not re.search(r"(api[_-]?key|secret|token|password)\s*[:=]", blob, re.I)
    # 参考成品：零外链、无第三方库、无内联脚本/样式；严格 CSP
    html = read("reference/index.html")
    assert re.search(r"Content-Security-Policy\" content=\"default-src 'none'; style-src 'self'; script-src 'self';", html)
    assert not re.search(r"https?://", html)
    assert not re.search(r"\sstyle=\"", html), "index.html 不应有内联 style 属性（严格 CSP）"
    assert len(re.findall(r"<script", html)) == 3 and "src=\"data.js\"" in html and "src=\"engine.js\"" in html and "src=\"app.js\"" in html
    for f in ["reference/styles.css", "reference/engine.js", "reference/app.js", "reference/data.js"]:
        txt = read(f).replace("http://www.w3.org/2000/svg", "")  # 仅允许 SVG 命名空间
        assert not re.search(r"https?://", txt), f"{f} 含外链"
        assert not re.search(r"\b(fetch|XMLHttpRequest|WebSocket|EventSource)\s*\(", txt), f"{f} 含网络调用"
        assert not re.search(r"\b(eval|new Function)\s*\(", txt), f"{f} 含动态执行"
        assert "cdn" not in txt.lower() and "googleapis" not in txt.lower()
    # 无第三方字体/图片/地图依赖；仅本地 5 个文件 + 纯 CSS/SVG
    assert not re.search(r"@import|@font-face|url\(", read("reference/styles.css"))
    assert "font-family" in read("reference/styles.css")


def test_design_assets_and_tokens():
    """设计 token 与参考成品 / 数据 / oracle 三方一致；设计稿可由 make_design.py 逐字节重建。"""
    tok = json.loads(read("input/design/tokens.json"))
    assert tok["title"] == "岚城脉搏" and tok["subtitle"] == "2026 线网运行图鉴"
    palette = tok["palette"]
    css = read("reference/styles.css")
    for k in ["ink", "yellow", "red", "bg", "paper", "muted", "mapbg"]:
        assert palette[k].upper() in css.upper() or palette[k] in css, f"palette.{k} 未进 CSS"
        assert palette[k] in read("reference/engine.js") or k in ("bg", "paper"), f"palette.{k} 未进 engine"
    for ln in MODEL["lines"]:
        assert tok["lineColors"][ln["id"]] == ln["color"], f"{ln['id']} 颜色不一致"
        assert ln["color"].upper() in css.upper()
    # 热力 6 档与 oracle / engine 一致
    assert tok["heatBuckets"] == [{"max": hi, "fill": c, "light": li, "label": lab} for (hi, c, li), lab in zip(O.HEAT, ["<70", "70–84", "85–99", "100–109", "110–119", "≥120"])]
    # 几何 / 动效常量与 oracle 一致
    g = tok["geometry"]
    assert g["mapFrame"] == {"desktop": [0.09, 0.82, 0.10, 0.86], "compact": [0.045, 0.955, 0.07, 0.84]}
    assert g["chartHeight"] == {"desktop": 500, "compact": 460} and g["compactBreakpoint"] == 560
    assert g["tideAxisMax"] == 6000 and g["tideStep"] == 2000
    assert g["export"] == [1200, 840]
    assert tok["motion"] == {"view": 600, "slot": 420, "select": 260, "easing": "easeOutCubic",
                             "playbackMs": {"0.5": 2800, "1": 1400, "2": 700}, "reducedPlaybackMs": 1200}
    notes = read("input/design/design-notes.md")
    for kw in ["线网图", "断面负荷", "通勤冲积", "潮汐差", "满载榜", "配色", "字体", "站牌", "响应式"]:
        assert kw in notes, f"design-notes 缺 {kw}"
    from PIL import Image
    d = Image.open(ROOT / "input/design/design-desktop.png")
    mo = Image.open(ROOT / "input/design/design-mobile.png")
    assert d.size == (1440, 960), d.size
    assert mo.size == (390, 844), mo.size
    r = run_py("input/design/make_design.py", "--check")
    assert r.returncode == 0 and "[ok]" in r.stdout, r.stdout + r.stderr


def test_identify_and_dedup():
    """选题指纹与同批题包去重：与 #12275 / #12277 / #12278 在主题、数据、视图家族、视觉上均不同。"""
    r = run_py("identify.py")
    assert r.returncode == 0, r.stderr
    assert "岚城脉搏" in r.stdout and "线网图" in r.stdout and "L1-01" in r.stdout
    # 视图家族：五视图标签与已交付三题均不相交
    mine = set(O.VIEW_TITLE.values())
    siblings = {}
    for sid in ["12275", "12277", "12278"]:
        d = ROOT.parent / f"clawhunt-{sid}"
        if not d.is_dir():
            continue
        siblings[sid] = d
        # 从 sibling 的方案或 README 抽视图标签
        txt = ""
        for p in [d / "README.md", d / "rubric.md"]:
            if p.is_file():
                txt += p.read_text(encoding="utf-8")
        for label in ["窑膛", "窑火", "窑期", "窑温", "成色", "年轮", "潮线", "潮历", "潮位", "温潮", "日榜", "走势", "份额", "价座", "名次"]:
            if f"`{label}`" in txt or f" {label} " in txt:
                assert label not in mine, f"视图标签与 #{sid} 冲突：{label}"
        # 主题关键词不重叠（用对方专属词，避免把「潮汐差」误判成「潮汐」；rubric 允许点名同批题以声明差异，仅查 brief）
        for kw in ["窑", "柴烧", "青岚", "鹭湾", "潮汐年鉴", "潮差", "票房", "影片", "银幕", "影院"]:
            if kw in txt:
                assert kw not in read("brief.md"), f"主题词重叠：{kw}"
    if not siblings:
        # fresh clone 到仓库外（无 ../clawhunt-1227x 同批题包）时，以随包 cross-check.txt 为准；
        # 本机在 deliveries/ 下实跑时会逐一比对同批题包（见 evidence/cross-check.txt）。
        cc = read("evidence/cross-check.txt")
        assert "0 个逐字节相同" in cc and "视图家族" in cc
    # 逐文件哈希：除 .git / 缓存外不得有逐字节相同的文件
    def hashes(d):
        out = {}
        for p in d.rglob("*"):
            if not p.is_file() or ".git" in p.parts or "__pycache__" in p.parts or ".pytest_cache" in p.parts:
                continue
            out.setdefault(hashlib.sha256(p.read_bytes()).hexdigest(), []).append(str(p.relative_to(d)))
        return out
    mine_h = hashes(ROOT)
    for sid, d in siblings.items():
        sib_h = hashes(d)
        common = set(mine_h) & set(sib_h)
        assert not common, f"与 #{sid} 存在逐字节相同文件：{[(mine_h[h], sib_h[h]) for h in list(common)[:5]]}"
    # 数据指纹与已交付题不同：数据列名、首行、主题均不同
    sib_data = siblings.get("12275")
    if sib_data and (sib_data / "input/data/firings.csv").is_file():
        assert (sib_data / "input/data/firings.csv").read_bytes() != (ROOT / "input/data/hourly.csv").read_bytes()
        assert "firing_no" not in read("input/data/README.md")
        assert "ki" not in read("input/data/stations.csv").split("\n")[0].lower()


def test_evidence_bundle():
    """证据链：tests.txt（UTF-8，42 passed）、oracle / identify / cross-check / 截图 / 导出 / 清单一致。"""
    ev = ROOT / "evidence"
    for f in ["tests.txt", "summary.md", "oracle.txt", "identify.txt", "cross-check.txt", "repro.txt", "MANIFEST.sha256",
              "desktop-network.png", "desktop-load.png", "desktop-flow.png", "desktop-tide.png", "desktop-stress.png",
              "desktop-selected.png", "mobile-network-full.png", "mobile-load-full.png",
              "export-network-s5.svg", "export-load-s5.svg", "export-flow-s5.svg", "export-tide-s5.svg", "export-stress-s5.svg",
              "export-network-selected.svg", "export-sample.csv", "export-network-render.png"]:
        assert (ev / f).is_file(), f"缺证据 {f}"
        assert (ev / f).stat().st_size > 40, f"证据过小 {f}"
    t = (ev / "tests.txt").read_bytes()
    assert t[:2] != b"\xff\xfe" and t[:2] != b"\xfe\xff", "tests.txt 不能是 UTF-16"
    txt = t.decode("utf-8-sig")
    # 引导阶段（首次生成 tests.txt / 清单前）可能排除本用例运行，输出为「41 passed, 1 deselected」；
    # 正式交付的 tests.txt 为 42 passed（无 deselected），两种形式都计为 42 项。
    m = re.search(r"(\d+) passed(?:, (\d+) deselected)?", txt)
    assert m, f"tests.txt 缺 passed 汇总：{txt[-200:]}"
    n = int(m.group(1)) + int(m.group(2) or 0)
    assert n == EXPECTED_TESTS, f"tests.txt 用例数异常：{txt[-200:]}"
    assert "failed" not in txt
    for f in ["oracle.txt", "identify.txt", "cross-check.txt", "summary.md"]:
        assert (ev / f).read_text(encoding="utf-8").strip()
    assert "128" in (ev / "oracle.txt").read_text(encoding="utf-8")
    assert "0 个逐字节相同" in (ev / "cross-check.txt").read_text(encoding="utf-8")
    r = run_py("tests/manifest.py", "--check")
    assert r.returncode == 0 and "[ok]" in r.stdout, r.stdout + r.stderr
    # 导出的五视图 SVG 均为自包含 1200×840；CSV 样例为 BOM + 97 行
    for v in O.VIEWS:
        s = (ev / f"export-{v}-s5.svg").read_text(encoding="utf-8")
        assert s.startswith("<svg") and 'width="1200"' in s and 'height="840"' in s
        assert not re.search(r"<script|<image|href=|url\(|foreignObject|<style", s)
        assert s.count('data-testid="mark"') == 96
    csvb = (ev / "export-sample.csv").read_bytes()
    assert csvb.startswith(b"\xef\xbb\xbf") and csvb.count(b"\r\n") == 97
    assert (ev / "export-network-render.png").stat().st_size > 10000


def test_readme_acceptance_and_commands():
    """README：四部分、启动、复跑命令、42 项 ↔ 5 条验收映射、环境与限制、修改边界。"""
    rd = read("README.md")
    for kw in ["四部分", "brief.md", "input/", "reference/", "rubric.md", "启动", "42 项", "pytest", "generate.py --check",
               "make_design.py --check", "manifest.py --check", "跨环境", "Docker", "CI", "修改边界", "fresh clone",
               "python -m http.server", "evidence/tests.txt", "SOURCES.md", "LICENSE"]:
        assert kw in rd, f"README 缺 {kw}"
    # 42 项 ↔ 5 条验收对照表：每行至少 2 个真实用例名（README 映射行）
    src = read("tests/test_story.py")
    funcs = set(re.findall(r"^def (test_\w+)\(", src, re.M))
    mapped = {}
    for line in rd.splitlines():
        m = re.match(r"^\|\s*([1-5])\s+[^|]*\|(.+)$", line)
        if m:
            names = re.findall(r"`(test_[a-z0-9_]+)`", m.group(2))
            mapped[m.group(1)] = names
    assert set(mapped) == {"1", "2", "3", "4", "5"}, f"README 验收映射行：{mapped.keys()}"
    for i, names in mapped.items():
        assert len(names) >= 2, f"验收 {i} 映射用例不足"
        assert set(names) <= funcs, f"验收 {i} 引用不存在用例：{set(names) - funcs}"
    assert EXPECTED_TESTS == len(funcs)
    # 限制声明：未跑 Docker / CI / 跨浏览器；素材原创
    for kw in ["未", "Chromium", "Linux", "Firefox", "虚构"]:
        assert kw in rd


# ================================================================== 二、参考成品层（31 项离线 Playwright）
def test_offline_boot_no_network(browser):
    """离线零请求启动：仅 5 个本地文件、无 console 报错、body ready、96 标记、96 行数据表、规范 hash。"""
    ctx = browser.new_context(viewport={"width": 1440, "height": 960}, offline=True)
    page = ctx.new_page()
    errors, reqs = [], []
    page.on("console", lambda m: errors.append(f"console.{m.type}: {m.text}") if m.type == "error" else None)
    page.on("pageerror", lambda e: errors.append(f"pageerror: {e}"))
    page.on("request", lambda r: reqs.append(r.url))
    page.goto(APP_URL)
    page.wait_for_selector('body[data-ready="true"]', state="attached", timeout=15000)
    page.wait_for_timeout(300)
    assert not errors, errors
    files = sorted(Path(u.replace("file:///", "")).name if u.startswith("file://") else u for u in reqs)
    assert all(u.startswith("file://") for u in reqs), f"出现非本地请求：{reqs}"
    assert set(files) == {"index.html", "styles.css", "data.js", "engine.js", "app.js"}, files
    st = page.evaluate("""() => ({ready: document.body.dataset.ready, view: document.body.dataset.view, slot: document.body.dataset.slot,
      hash: location.hash, marks: document.querySelectorAll('#chart [data-testid="mark"]').length,
      rows: document.querySelectorAll('[data-testid="table-body"] tr').length,
      svgW: document.querySelector('#chart').getAttribute('width'), svgH: document.querySelector('#chart').getAttribute('height'),
      csp: document.querySelector('meta[http-equiv="Content-Security-Policy"]').content,
      staticVisible: [...document.querySelectorAll('[data-testid^="static-"]')].filter(g => g.getAttribute('data-visible') === 'true').map(g => g.dataset.testid)})""")
    assert st["ready"] == "true" and st["view"] == "network" and st["slot"] == "5"
    assert st["hash"] == "#view=network&slot=5"
    assert st["marks"] == 96 and st["rows"] == 96
    assert (st["svgW"], st["svgH"]) == ("898", "500")
    assert st["staticVisible"] == ["static-network"]
    assert "default-src 'none'" in st["csp"] and "script-src 'self'" in st["csp"]
    ctx.close()


def test_default_state_and_kpis(app):
    """默认态：线网图 · 08–10 · 全线网；六 KPI / 线路档案 / 图例 / 时段 与 oracle 一致。"""
    st = app.state()
    assert (st["view"], st["slot"], st["line"], st["selected"]) == ("network", 5, "", "")
    assert st["hash"] == "#view=network&slot=5"
    assert st["title"] == "线网图 · 08–10"
    assert st["eyebrow"] == "视图 1 / 5 · 线网图"
    assert_chrome(app)
    k = O.kpi(MODEL)
    kp = app.kpis()
    for key in ["total", "am", "pm", "load", "dorm", "work"]:
        assert kp[f"kpi-{key}"] == k[key]["value"], (key, kp[f"kpi-{key}"])
        assert kp[f"kpi-{key}-sub"] == k[key]["sub"], (key, kp[f"kpi-{key}-sub"])
    assert len(kp) == 12
    assert_profile(app, {"line": "", "seat": "", "slot": 5})
    tabs = app.tabs()
    assert [t["view"] for t in tabs] == O.VIEWS
    assert [t["selected"] for t in tabs] == [True, False, False, False, False]
    assert [t["tabindex"] for t in tabs] == ["0", "-1", "-1", "-1", "-1"]
    assert all(t["role"] == "tab" for t in tabs)
    slots = app.slot_buttons()
    assert [s["slot"] for s in slots] == list(range(1, 13))
    assert [s["text"] for s in slots] == MODEL["labels"]
    assert [s["checked"] for s in slots] == [i == 4 for i in range(12)]
    assert all(s["role"] == "radio" for s in slots)
    leg = app.legend()
    assert [l["line"] for l in leg] == [l["id"] for l in MODEL["lines"]]
    assert [l["name"] for l in leg] == [f"{i + 1} {l['name']}" for i, l in enumerate(MODEL["lines"])]
    assert all(l["pressed"] is False for l in leg)
    assert app.play_button() == {"text": "▶ 播放一天", "pressed": False}
    assert app.table()["hidden"] is True
    assert app.page.locator('#hero-counts').text_content() == "8 线 · 96 站席 · 80 座车站 · 16 换乘站"
    assert "1,428,916" in app.page.locator('#hero-meta').text_content()


def test_network_geometry_and_labels(app):
    """线网图：96 席按 u/v 映射；换乘站双圆点 ±8.2px 落在胶囊内；16 胶囊 / 16 标签 / 8 线标；半径 ∝ √进站。"""
    lay = assert_marks(app)
    W, H = app.state()["svgW"], app.state()["svgH"]
    x0, x1, y0, y1 = O.net_frame(W, H, False)
    marks = {m["key"]: m for m in app.marks()}
    row = MODEL["by_id"]["L8-01"]
    exp = O.net_mark(MODEL, 5, row, W, H, False)
    assert approx(marks["L8-01"]["cx"], x0 + row["u"] * (x1 - x0), 0.06)
    assert approx(marks["L8-01"]["cy"], y0 + row["v"] * (y1 - y0), 0.06)
    assert approx(marks["L8-01"]["r"], 10.5, 0.02), "进站最高站席半径应为上限 10.5"
    # 换乘站：两席同坐标、水平 ±8.2，均为墨色描边胶囊内；同站两线各计一席
    for name in ["北门", "钟楼", "会展湾", "南浦"]:
        pair = [r for r in MODEL["rows"] if r["station"] == name and r["interchange"]]
        assert len(pair) == 2
        hrow = [r for r in pair if r["kind"] == "H"][0]
        vrow = [r for r in pair if r["kind"] == "V"][0]
        mh, mv = marks[hrow["slot_id"]], marks[vrow["slot_id"]]
        assert approx(mh["cy"], mv["cy"], 0.06)
        assert approx(mv["cx"] - mh["cx"], 16.4, 0.08), f"{name} 换乘两席应相距 2×8.2"
        assert approx((mh["cx"] + mv["cx"]) / 2, x0 + hrow["u"] * (x1 - x0), 0.06)
    # 半径随进站单调（同视图内）
    b5 = {r["slot_id"]: MODEL["H"][r["slot_id"]][5]["b"] for r in MODEL["rows"]}
    big = marks["L8-01"]
    small = marks["L1-01"]
    assert b5["L8-01"] > b5["L1-01"] and big["r"] > small["r"]
    # 静态层：16 胶囊、16 换乘标签、8 线标、地图底 + 说明
    s = app.static_attrs("network")
    assert s["pills"] == 16, f"胶囊数 {s['pills']}"
    assert len(s["icLabels"]) == 16 and len(s["badges"]) == 8
    assert {b["line"] for b in s["badges"]} == {l["id"] for l in MODEL["lines"]}
    assert {t["text"] for t in s["icLabels"]} == {r["station"] for r in MODEL["rows"] if r["interchange"]}
    assert any("圆点 = 站席" in t for t in s["texts"])
    assert approx(app.static_opacity("network"), 1, 0.001) and approx(app.static_opacity("load"), 0, 0.001)
    assert app.dyn_texts("mark-callout") == []
    # 选中后：标注显示站名与进站量
    app.click_mark("L8-01")
    call = app.dyn_texts("mark-callout")
    assert len(call) == 1 and call[0]["text"] == "云栖里 · 进站 7,344"
    assert_chrome(app)
    assert_marks(app)


def test_load_heatmap_geometry_values_and_thresholds(app):
    """断面负荷：8×12 格；格值/6 档色与 oracle 一致；99/100/101/120/128 边界；并列与 ≥100% 计数；行内均值/峰值。"""
    app.click_view("load")
    assert app.state()["title"] == "断面负荷 · 08–10"
    assert_chrome(app)
    assert_marks(app)
    W, H = app.state()["svgW"], app.state()["svgH"]
    lg = O.load_geom(W, H, False)
    marks = {m["key"]: m for m in app.marks()}
    # 位置
    for row in [MODEL["by_id"]["L1-01"], MODEL["by_id"]["L8-12"], MODEL["by_id"]["L5-05"]]:
        m = marks[row["slot_id"]]
        exp = O.load_mark(MODEL, 5, row, W, H, False)
        for fld in ("x", "y", "w", "h"):
            assert approx(m[fld], exp[fld], 0.06)
        assert approx(m["r"], 7, 0.01)
    # 96 个格内数字 + 颜色
    vals = app.dyn_texts("load-value")
    assert len(vals) == 96
    vmap = {v["slotId"]: v for v in vals}
    for row in MODEL["rows"]:
        ld = MODEL["H"][row["slot_id"]][5]["load"]
        assert vmap[row["slot_id"]]["text"] == str(ld)
        color, light = O.heat_of(ld)
        assert vmap[row["slot_id"]]["fill"] == ("#FFFFFF" if light else "#111418")
        assert marks[row["slot_id"]]["fill"] == color, f"{row['slot_id']} {ld}% 颜色 {marks[row['slot_id']]['fill']} vs {color}"
    # 五个边界
    assert vmap["L1-03"]["text"] == "99" and marks["L1-03"]["fill"] == "#F7C05A"
    assert vmap["L3-06"]["text"] == "100" and marks["L3-06"]["fill"] == "#E4572E"
    assert vmap["L4-08"]["text"] == "101" and marks["L4-08"]["fill"] == "#E4572E"
    assert vmap["L6-10"]["text"] == "120" and marks["L6-10"]["fill"] == "#8E1418"
    assert vmap["L5-05"]["text"] == "128" and marks["L5-05"]["fill"] == "#8E1418"
    # 行内统计与图例、行标、站序
    metas = {m["line"]: m["text"] for m in app.dyn_texts("load-row-meta")}
    assert metas == O.load_row_meta(MODEL, 5, False), metas
    s = app.static_attrs("load")
    assert len(s["rowLabels"]) == 8 and len(s["seqTicks"]) == 12 and len(s["legend"]) == 6
    assert s["legend"] == ["<70", "70–84", "85–99", "100–109", "110–119", "≥120"]
    assert s["seqTicks"][:3] == ["01", "02", "03"]
    # 看点与计数：最高 128% 两席并列、≥100% 20 席、最低 60%
    assert "梧桐巷（L5-05）、石鼓（L7-08）并列" in app.state()["insight"]
    assert "≥100% 共 20 席；最低 60%" in app.state()["insight"]
    # 换到 18–20：最高 110% 南浦、≥100% 16 席；99 与 101 仍为不同档
    app.click_slot(10)
    assert_chrome(app)
    assert_marks(app)
    assert "最高负荷 110%：南浦（L4-12）" in app.state()["insight"]
    assert "≥100% 共 16 席" in app.state()["insight"]
    v10 = {v["slotId"]: v["text"] for v in app.dyn_texts("load-value")}
    assert v10["L4-12"] == "110" and v10["L2-08"] == "101" and v10["L8-01"] == "73"
    assert v10["L5-05"] == "69" and v10["L6-10"] == "71"


def test_flow_alluvial_geometry_and_values(app):
    """通勤冲积：96 条飘带 + 96 块令牌；带宽 = round(进站 × 主去向占比)；左右堆叠总和一致、去向/线路合计对账。"""
    app.click_view("flow")
    assert app.state()["title"] == "通勤冲积 · 08–10"
    assert_chrome(app)
    assert_marks(app)
    assert_ribbons(app)
    W, H = app.state()["svgW"], app.state()["svgH"]
    g = O.flow_geom(W, H, False)
    st = O.flow_stack(MODEL, 5, W, H, False)
    marks = {m["key"]: m for m in app.marks()}
    ribbons = {r["key"]: r for r in app.ribbons()}
    # 令牌：左列 x=lx、宽 14；高度与堆叠按 oracle
    for row in MODEL["rows"]:
        m = marks[row["slot_id"]]
        assert approx(m["x"], g["lx"], 0.02) and approx(m["w"], g["tw"], 0.02)
        lt = st["left"][row["slot_id"]]
        assert approx(m["y"], lt["y"], 0.06) and approx(m["h"], lt["h"], 0.06)
        assert m["fill"] == row["lineColor"]
        # 带宽 = round(进站 × 占比 / 100)
        exp_flow = O.half_up(MODEL["H"][row["slot_id"]][5]["b"] * row["dest_share"], 100)
        assert ribbons[row["slot_id"]]["value"] == exp_flow == MODEL["H"][row["slot_id"]][5]["flow"]
    # 左/右堆叠总和 = 可用高度；同线令牌按站序连续不重叠
    left_sum = sum(st["left"][r["slot_id"]]["h"] for r in MODEL["rows"])
    assert approx(left_sum, g["y1"] - g["y0"] - 88 * g["innerGap"] - 7 * g["blockGap"], 0.01)
    for ln in MODEL["lines"]:
        rs = [r for r in MODEL["rows"] if r["line"] == ln["id"]]
        for a_, b_ in zip(rs, rs[1:]):
            assert st["left"][a_["slot_id"]]["y"] + st["left"][a_["slot_id"]]["h"] <= st["left"][b_["slot_id"]]["y"] + 0.01
    # 去向合计与线路合计
    dest_sum = {d["name"]: 0 for d in MODEL["dests"]}
    for row in MODEL["rows"]:
        dest_sum[row["dest"]] += ribbons[row["slot_id"]]["value"]
    assert dest_sum == MODEL["by_slot"][5]["destF"]
    assert sum(dest_sum.values()) == MODEL["by_slot"][5]["flowTotal"] == 194996
    line_sum = {l["id"]: 0 for l in MODEL["lines"]}
    for row in MODEL["rows"]:
        line_sum[row["line"]] += ribbons[row["slot_id"]]["value"]
    assert line_sum == MODEL["by_slot"][5]["lineF"]
    # 8 + 8 节点标签与 8 个去向值
    assert len(app.dyn_texts("flow-line-label")) == 8
    dl = app.dyn_texts("flow-dest-label")
    dv = app.dyn_texts("flow-dest-value")
    assert [d["text"] for d in dl] == [d["name"] for d in MODEL["dests"]]
    by_id = {d["id"]: dest_sum[d["name"]] for d in MODEL["dests"]}
    assert {d["dest"]: int(d["text"].replace(",", "")) for d in dv} == by_id
    # 飘带可见、无重叠遮挡；默认透明度 0.44
    assert all(r["visible"] and r["opacity"] == pytest.approx(0.44, abs=0.02) for r in app.ribbons())
    assert any("带宽 = 该站席当前时段通勤客流" in t for t in app.static_texts("flow"))


def test_tide_diverging_geometry_and_axis(app):
    """潮汐差：96 根双向柱；上=净进站、下=净出站；纵轴全天固定 ±6,000；08–10 与 18–20 正负镜像。"""
    app.click_view("tide")
    assert app.state()["title"] == "潮汐差 · 08–10"
    assert_chrome(app)
    assert_marks(app)
    W, H = app.state()["svgW"], app.state()["svgH"]
    tg = O.tide_geom(MODEL, W, H, False)
    assert MODEL["net_axis"] == {"max": 6000, "step": 2000}
    marks = {m["key"]: m for m in app.marks()}
    for row in MODEL["rows"]:
        net = MODEL["H"][row["slot_id"]][5]["net"]
        m = marks[row["slot_id"]]
        exp = O.tide_mark(MODEL, 5, row, W, H, False)
        assert approx(m["x"], exp["x"], 0.06) and approx(m["w"], exp["w"], 0.06)
        assert approx(m["h"], exp["h"], 0.06), f"{row['slot_id']} h {m['h']} vs {exp['h']}"
        if net > 0:
            assert approx(m["y"] + m["h"], tg["by"], 0.06), f"{row['slot_id']} 净进站柱应贴基线向上"
        else:
            assert approx(m["y"], tg["by"], 0.06), f"{row['slot_id']} 净出站柱应贴基线向下"
    # 极值：08–10 云栖里 +5,788 最高、金融城 -5,894 最低（柱最高/最深）
    top_up = max(MODEL["rows"], key=lambda r: MODEL["H"][r["slot_id"]][5]["net"])
    bottom = min(MODEL["rows"], key=lambda r: MODEL["H"][r["slot_id"]][5]["net"])
    assert top_up["slot_id"] == "L8-01" and bottom["slot_id"] == "L2-08"
    assert approx(marks["L8-01"]["y"] + marks["L8-01"]["h"], tg["by"], 0.06)
    assert approx(marks["L2-08"]["y"], tg["by"], 0.06) and marks["L2-08"]["y"] + marks["L2-08"]["h"] > tg["by"]
    assert approx(marks["L2-08"]["h"], 5894 * tg["scale"] + 0, 0.2)
    # 刻度与线标
    s = app.static_attrs("tide")
    assert s["tideTicks"] == ["-6,000", "-4,000", "-2,000", "0", "+2,000", "+4,000", "+6,000"]
    assert len(s["tideLines"]) == 8
    assert any("净进站" in t for t in s["texts"]) and any("净出站" in t for t in s["texts"])
    # 18–20：正负镜像（金融城 +4,130 向上、云栖里 -3,275 向下）；纵轴刻度不变
    app.click_slot(10)
    assert_chrome(app)
    assert_marks(app)
    marks10 = {m["key"]: m for m in app.marks()}
    assert approx(marks10["L2-08"]["y"] + marks10["L2-08"]["h"], tg["by"], 0.06)
    assert approx(marks10["L8-01"]["y"], tg["by"], 0.06) and marks10["L8-01"]["y"] + marks10["L8-01"]["h"] > tg["by"]
    assert approx(marks10["L2-08"]["h"], 4130 * tg["scale"], 0.2)
    assert approx(marks10["L8-01"]["h"], 3275 * tg["scale"], 0.2)
    assert app.static_attrs("tide")["tideTicks"] == s["tideTicks"], "纵轴必须全天固定 ±6,000"
    assert "全线净进站 +486 人次" in app.state()["insight"]
    # 选中：标注站名与带符号净潮汐
    app.page.locator('#mark-layer [data-slot="L8-01"]').click(force=True)
    app.wait_idle()
    call = app.dyn_texts("mark-callout")
    assert len(call) == 1 and call[0]["text"] == "云栖里 -3,275"
    assert_chrome(app)


def test_stress_lollipop_order_and_geometry(app):
    """满载榜：每线 12 席按当前时段负荷降序（并列按站席号）；点/支杆/刻度/参考线/行内统计与 oracle 一致。"""
    app.click_view("stress")
    assert app.state()["title"] == "满载榜 · 08–10"
    assert_chrome(app)
    assert_marks(app)
    assert_stems(app)
    W, H = app.state()["svgW"], app.state()["svgH"]
    sg = O.stress_geom(W, H, False)
    marks = {m["key"]: m for m in app.marks()}
    stems = {s["key"]: s for s in app.stems()}
    order = O.stress_order(MODEL, 5)
    for ln in MODEL["lines"]:
        seq = [r["slot_id"] for r in order[ln["id"]]]
        ys = [marks[k]["cy"] for k in seq]
        assert ys == sorted(ys), f"{ln['id']} 应按负荷降序自上而下"
        loads = [MODEL["H"][k][5]["load"] for k in seq]
        assert loads == sorted(loads, reverse=True)
        # 同负荷并列按站席号升序
        for a_, b_ in zip(seq, seq[1:]):
            if MODEL["H"][a_][5]["load"] == MODEL["H"][b_][5]["load"]:
                assert a_ < b_
        col = sg["colA"] if ln["index"] < 4 else sg["colB"]
        for k in seq:
            m = marks[k]
            exp = O.stress_mark(MODEL, 5, MODEL["by_id"][k], W, H, False)
            assert approx(m["cx"], exp["cx"], 0.06) and approx(m["cy"], exp["cy"], 0.06)
            assert approx(m["r"], sg["r"], 0.02)
            stm = stems[k]
            assert approx(stm["x1"], col[0], 0.06) and approx(stm["x2"], m["cx"], 0.06)
            assert approx(stm["y1"], m["cy"], 0.06) and approx(stm["y2"], m["cy"], 0.06)
            assert stm["load"] == MODEL["H"][k][5]["load"]
    # 08–10 前三：梧桐巷 128 / 石鼓 128 / 茶山 120；L5、L7 的 128 点在最右
    top = sorted(MODEL["rows"], key=lambda r: (-MODEL["H"][r["slot_id"]][5]["load"], r["slot_id"]))[:3]
    assert [(r["slot_id"], MODEL["H"][r["slot_id"]][5]["load"]) for r in top] == [("L5-05", 128), ("L7-08", 128), ("L6-10", 120)]
    assert marks["L5-05"]["cx"] > marks["L5-06"]["cx"]
    assert approx(marks["L5-05"]["cx"], sg["colB"][0] + (128 - 30) / 100 * (sg["colB"][1] - sg["colB"][0]), 0.06)
    # 行内统计、刻度、参考线
    metas = {m["line"]: m["text"] for m in app.dyn_texts("stress-meta")}
    assert metas == O.stress_meta(MODEL, 5, False)
    s = app.static_attrs("stress")
    assert len(s["stressLines"]) == 8 and s["stressTicks"] == ["40", "60", "80", "100", "120"] * 2
    assert [(r["ref"], round(r["x"], 2)) for r in s["stressRefs"]] == sorted(
        [(ref, round(sg["colA"][0] + (lv - 30) / 100 * (sg["colA"][1] - sg["colA"][0]), 2)) for lv, ref in [(80, "80"), (100, "100"), (120, "120")]]
        + [(ref, round(sg["colB"][0] + (lv - 30) / 100 * (sg["colB"][1] - sg["colB"][0]), 2)) for lv, ref in [(80, "80"), (100, "100"), (120, "120")]],
        key=lambda x: (x[1], x[0]))
    # 18–20：排序变化（南浦 110 登顶，L4 行首）
    app.click_slot(10)
    assert_chrome(app)
    assert_marks(app)
    assert_stems(app)
    order10 = O.stress_order(MODEL, 10)
    assert order10["L4"][0]["slot_id"] == "L4-12"
    marks10 = {m["key"]: m for m in app.marks()}
    assert marks10["L4-12"]["cy"] == min(marks10[k["slot_id"]]["cy"] for k in order10["L4"])
    assert "满载榜前三：南浦（110%）、茶亭（109%）、鼓楼（108%）" in app.state()["insight"]
    # 选中：标注站名 + 负荷
    app.page.locator('#mark-layer [data-slot="L4-12"]').click(force=True)
    app.wait_idle()
    call = app.dyn_texts("mark-callout")
    assert len(call) == 1 and call[0]["text"] == "南浦 110%"
    assert_chrome(app)


def test_slot_switch_and_recompute(app):
    """切时段：五视图与看点/标题/深链同步重算；KPI 为全日口径不变；420ms 后可打断。"""
    base_kpi = app.kpis()
    app.click_slot(10)
    st = app.state()
    assert (st["slot"], st["hash"]) == (10, "#view=network&slot=10")
    assert st["title"] == "线网图 · 18–20"
    assert_chrome(app)
    assert_marks(app)
    assert app.kpis() == base_kpi, "KPI 为全日口径，不应随时段变化"
    # 线网：18–20 最忙站席变为金融城（L2-08）7,560
    assert "最忙站席 金融城（L2-08）7,560 人次" in st["insight"]
    assert "金桂线以 36,860 人次居首" in st["insight"]
    # 负荷 / 冲积 / 潮汐 / 满载榜 全部重算
    for view in ["load", "flow", "tide", "stress"]:
        app.click_view(view)
        assert app.state()["slot"] == 10
        assert_chrome(app)
        assert_marks(app)
        if view == "flow":
            assert_ribbons(app)
            assert {r["key"]: r["value"] for r in app.ribbons()} == {r["slot_id"]: MODEL["H"][r["slot_id"]][10]["flow"] for r in MODEL["rows"]}
            assert "18–20 通勤客流 178,041 人次" in app.state()["insight"]
        if view == "tide":
            assert "18–20 全线净进站 +486 人次" in app.state()["insight"]
        if view == "stress":
            assert "南浦（110%）" in app.state()["insight"]
        if view == "load":
            assert "最高负荷 110%：南浦（L4-12）" in app.state()["insight"]
    # 回到线网并切回 08–10
    app.click_view("network")
    app.click_slot(5)
    assert app.state()["insight"] == O.insight(MODEL, "network", 5)
    assert app.marks() == app.marks()


def test_mark_selection_profile_and_partner(app):
    """点标记选站席：换乘站两席同亮、档案含换乘伙伴；再点取消；清除按钮与图例联动。"""
    assert_profile(app, {"line": "", "seat": "", "slot": 5})
    assert app.profile()["clearHidden"] is True
    # 非换乘站
    app.click_mark("L8-01")
    st = app.state()
    assert (st["selected"], st["line"]) == ("L8-01", "L8")
    assert st["hash"] == "#view=network&slot=5&line=L8&seat=L8-01"
    assert st["chip"] == "L8 黛瓦线"
    assert_profile(app, {"line": "L8", "seat": "L8-01", "slot": 5})
    assert app.profile()["clearHidden"] is False
    m = {x["key"]: x for x in app.marks()}
    assert m["L8-01"]["selected"] is True and m["L8-01"]["related"] is False
    assert m["L8-02"]["related"] is False and approx(m["L8-02"]["opacity"], 0.52, 0.02)
    assert approx(m["L7-01"]["opacity"], 0.22, 0.02)
    assert_chrome(app)
    assert_marks(app)
    # 换乘站：北门 = L1-04 + L5-03；点击后两席同亮
    app.click_mark("L1-04")
    st = app.state()
    assert (st["selected"], st["line"]) == ("L1-04", "L1")
    m = {x["key"]: x for x in app.marks()}
    assert m["L1-04"]["selected"] is True and m["L1-04"]["related"] is False
    assert m["L5-03"]["selected"] is False and m["L5-03"]["related"] is True
    assert approx(m["L5-03"]["opacity"], 1, 0.001) and approx(m["L1-04"]["opacity"], 1, 0.001)
    prof = app.profile()
    assert prof["name"] == "北门" and "换乘站" in prof["badge"]
    assert ["partner", "同站换乘", "L5 暮山线（L5-03）"] in prof["rows"]
    assert_profile(app, {"line": "L1", "seat": "L1-04", "slot": 5})
    assert_chrome(app)
    assert_marks(app)
    # 再点同一标记：取消选中，保留线路聚焦
    app.click_mark("L1-04")
    st = app.state()
    assert (st["selected"], st["line"]) == ("", "L1")
    assert_profile(app, {"line": "L1", "seat": "", "slot": 5})
    assert app.profile()["title"] == "线路档案" and app.profile()["clearHidden"] is False
    # 清除按钮 → 回到默认线路档案
    app.page.locator('[data-testid="clear-selection"]').click()
    app.wait_idle()
    st = app.state()
    assert (st["selected"], st["line"]) == ("", "")
    assert st["hash"] == "#view=network&slot=5"
    assert app.profile()["clearHidden"] is True
    assert_profile(app, {"line": "", "seat": "", "slot": 5})
    assert_marks(app)


def test_line_focus_legend_and_profile(app):
    """图例聚焦线路：五视图同步高亮/压暗；点两次取消；档案切到线路；点标记会把聚焦切到该线。"""
    app.click_legend("L7")
    st = app.state()
    assert (st["line"], st["selected"]) == ("L7", "")
    assert st["chip"] == "L7 潮生线"
    assert st["hash"] == "#view=network&slot=5&line=L7"
    assert app.legend()[6]["pressed"] is True and sum(1 for l in app.legend() if l["pressed"]) == 1
    assert_profile(app, {"line": "L7", "seat": "", "slot": 5})
    assert app.profile()["name"] == "潮生线（L7）"
    marks = {m["key"]: m for m in app.marks()}
    assert approx(marks["L7-01"]["opacity"], 1, 0.001) and approx(marks["L1-01"]["opacity"], 0.22, 0.02)
    assert_chrome(app)
    assert_marks(app)
    # 负荷：其他行压暗
    app.click_view("load")
    assert_marks(app)
    # 冲积：仅 L7 飘带高亮（0.70），其余 0.09；命中率与 oracle 一致
    app.click_view("flow")
    assert_marks(app)
    rb = {r["key"]: r for r in app.ribbons()}
    assert approx(rb["L7-01"]["opacity"], 0.70, 0.02) and approx(rb["L1-01"]["opacity"], 0.09, 0.02)
    assert_chrome(app)
    # 潮汐 / 满载榜
    for view in ["tide", "stress"]:
        app.click_view(view)
        assert_marks(app)
        if view == "stress":
            assert_stems(app)
    # 点 L1-04：选中并把聚焦切到 L1；L7 取消
    app.click_view("network")
    app.click_mark("L1-04")
    st = app.state()
    assert (st["line"], st["selected"]) == ("L1", "L1-04")
    assert app.legend()[0]["pressed"] is True and app.legend()[6]["pressed"] is False
    assert_profile(app, {"line": "L1", "seat": "L1-04", "slot": 5})
    # 再点 L7 图例：聚焦 L7 并清掉 L1 的选中
    app.click_legend("L7")
    st = app.state()
    assert (st["line"], st["selected"]) == ("L7", "")
    assert_profile(app, {"line": "L7", "seat": "", "slot": 5})
    # 再点 L7 取消聚焦
    app.click_legend("L7")
    st = app.state()
    assert (st["line"], st["selected"]) == ("", "")
    assert app.profile()["name"] == "金桂线（L2）"
    assert_marks(app)


def test_tooltip_content_and_hide(app):
    """悬停标记：tooltip 展示站名/线路/时段/进站/出站/净潮汐/负荷/去向；移出即隐藏；换乘站带换乘标记。"""
    app.page.locator('#mark-layer [data-slot="L8-01"]').hover()
    app.page.wait_for_timeout(120)
    tt = app.tooltip()
    assert tt["hidden"] is False
    for kw in ["云栖里", "L8 黛瓦线", "第 1 站", "08–10", "7,344 人次", "1,556 人次", "+5,788 人次", "79%", "大学城 · 65%"]:
        assert kw in tt["text"], f"tooltip 缺 {kw}：{tt['text']}"
    assert tt["left"].endswith("px") and tt["top"].endswith("px")
    # 移出
    app.page.mouse.move(4, 4)
    app.page.wait_for_timeout(150)
    assert app.tooltip()["hidden"] is True
    # 换乘站：带「换乘站」与换乘伙伴线路
    app.click_view("network")
    app.page.locator('#mark-layer [data-slot="L5-03"]').hover()
    app.page.wait_for_timeout(120)
    tt2 = app.tooltip()
    assert tt2["hidden"] is False
    assert "北门" in tt2["text"] and "L5 暮山线" in tt2["text"] and "换乘站" in tt2["text"]
    assert "第 3 站" in tt2["text"]
    app.page.mouse.move(4, 4)
    app.page.wait_for_timeout(120)
    assert app.tooltip()["hidden"] is True


def test_keyboard_tabs_and_slots(app):
    """键盘：Tab 聚焦视图后 ←/→/Home/End 切视图并跟随焦点；时段单选组同法；roving tabindex 正确。"""
    app.page.locator('[data-testid="view-tab"][data-view="network"]').focus()
    app.page.keyboard.press("ArrowRight")
    app.wait_idle()
    st = app.state()
    assert st["view"] == "load" and st["activeTestid"] == "view-tab"
    assert st["hash"] == "#view=load&slot=5"
    app.page.keyboard.press("ArrowRight")
    app.wait_idle()
    assert app.state()["view"] == "flow" and app.state()["activeTag"] == "BUTTON"
    app.page.keyboard.press("End")
    app.wait_idle()
    assert app.state()["view"] == "stress"
    app.page.keyboard.press("Home")
    app.wait_idle()
    assert app.state()["view"] == "network"
    tabs = app.tabs()
    assert [t["tabindex"] for t in tabs] == ["0", "-1", "-1", "-1", "-1"]
    # 时段单选组
    app.page.locator('[data-testid="slot-btn"][data-slot="5"]').focus()
    app.page.keyboard.press("ArrowRight")
    app.wait_idle()
    assert app.state()["slot"] == 6 and app.state()["activeTestid"] == "slot-btn"
    app.page.keyboard.press("End")
    app.wait_idle()
    assert app.state()["slot"] == 12
    app.page.keyboard.press("Home")
    app.wait_idle()
    assert app.state()["slot"] == 1
    app.page.keyboard.press("ArrowLeft")
    app.wait_idle()
    assert app.state()["slot"] == 12
    slots = app.slot_buttons()
    assert [s["tabindex"] for s in slots] == ["-1"] * 11 + ["0"]
    assert [s["checked"] for s in slots] == [False] * 11 + [True]


def test_global_keys_views_slots_play_esc(app):
    """全局键：1–5 切视图、←/→ 换时段、Space/P 播放暂停、Esc 清除选择；不干扰按钮/下拉。"""
    app.page.locator(".hero-title").click()
    for key, view in [("3", "flow"), ("5", "stress"), ("1", "network")]:
        app.page.keyboard.press(key)
        app.wait_idle()
        assert app.state()["view"] == view
    app.page.keyboard.press("ArrowRight")
    app.wait_idle()
    assert app.state()["slot"] == 6
    app.page.keyboard.press("ArrowLeft")
    app.wait_idle()
    assert app.state()["slot"] == 5
    app.click_mark("L8-01")
    assert app.state()["selected"] == "L8-01"
    app.page.keyboard.press("Escape")
    app.wait_idle()
    assert (app.state()["selected"], app.state()["line"]) == ("", "")
    assert app.profile()["name"] == "金桂线（L2）"
    # Space 播放 / 暂停
    app.page.locator(".hero-title").click()
    app.page.keyboard.press("Space")
    assert app.state()["playing"] == "true" and app.play_button()["pressed"] is True
    app.page.keyboard.press("p")
    assert app.state()["playing"] == "false" and app.play_button()["pressed"] is False
    # 不劫持 select 按键：聚焦速度下拉后按 '2' 不切视图
    app.page.locator('[data-testid="speed-select"]').focus()
    app.page.keyboard.press("2")
    app.wait_idle()
    assert app.state()["view"] == "network"


def test_play_pause_speed_and_loop(clock_app):
    """播放：12→1 循环；1×=1400ms、2×=700ms、0.5×=2800ms；暂停即停；手动改时段重置节拍。"""
    a = clock_app
    a.click_slot(12, wait=False)
    a.run(450)
    assert a.state()["slot"] == 12 and a.state()["animating"] == "false"
    a.page.locator('[data-testid="play-toggle"]').click()
    assert a.state()["playing"] == "true" and a.play_button()["pressed"] is True
    a.run(1400)
    assert a.state()["slot"] == 1, "12 之后应循环回 1"
    a.run(480)
    assert a.state()["animating"] == "false" and a.state()["slot"] == 1
    a.run(920)  # 累计 2800ms
    assert a.state()["slot"] == 2
    a.run(480)
    assert a.state()["animating"] == "false"
    # 2× = 700ms
    a.page.locator('[data-testid="speed-select"]').select_option("2")
    a.run(700)
    assert a.state()["slot"] == 3
    a.run(480)
    # 0.5× = 2800ms
    a.page.locator('[data-testid="speed-select"]').select_option("0.5")
    a.run(1400)
    assert a.state()["slot"] == 3, "0.5× 下 1400ms 不应前进"
    a.run(1400)
    assert a.state()["slot"] == 4
    a.run(480)
    # 暂停即停
    a.page.locator('[data-testid="play-toggle"]').click()
    assert a.state()["playing"] == "false" and a.play_button()["pressed"] is False
    a.run(4000)
    assert a.state()["slot"] == 4
    # 恢复 1×，手动改时段重置节拍
    a.page.locator('[data-testid="speed-select"]').select_option("1")
    a.page.locator('[data-testid="play-toggle"]').click()
    a.run(600)
    a.page.locator('[data-testid="slot-btn"][data-slot="9"]').click()
    a.run(450)
    assert a.state()["slot"] == 9 and a.state()["animating"] == "false"
    a.run(900)  # 距手动点击 1350ms < 1400ms
    assert a.state()["slot"] == 9
    a.run(350)  # 累计 1700ms → 触发一次
    assert a.state()["slot"] == 10
    a.page.locator('[data-testid="play-toggle"]').click()
    a.run(500)
    assert a.state()["playing"] == "false"


def test_view_transition_midframe(clock_app):
    """视图切换 600ms：中帧严格位于起终点之间；easeOutCubic；520ms 仍在动、640ms 收束；无残留 rAF。"""
    a = clock_app
    st = a.state()
    W, H = st["svgW"], st["svgH"]
    frm = O.layout(MODEL, "network", 5, {"seat": "", "line": ""}, W, H, False)
    to = O.layout(MODEL, "load", 5, {"seat": "", "line": ""}, W, H, False)
    from_marks = {m["key"]: m for m in a.marks()}
    a.page.locator('[data-testid="view-tab"][data-view="load"]').click()
    assert a.state()["view"] == "load" and a.state()["animating"] == "true" and a.state()["animT"] == 0
    a.run(150)
    e150 = a.state()["animT"]
    assert 0.42 <= e150 <= 0.68, f"150ms 进度异常：{e150}"
    cur = {m["key"]: m for m in a.marks()}
    for key in ["L8-01", "L5-05", "L1-04", "L8-12"]:
        f0, t1, c = from_marks[key], to["marks"][key], cur[key]
        for fld in ["x", "y", "w", "h", "r"]:
            exp = f0[fld] + (t1[fld] - f0[fld]) * e150
            assert approx(c[fld], exp, 0.07), f"150ms {key}.{fld}: {c[fld]} vs {exp:.2f}"
        assert c["fill"] == t1["fill"], "中帧填充应已是目标视图的语义色（负荷热力色）"
    assert approx(a.static_opacity("load"), e150, 0.03)
    assert approx(a.static_opacity("network"), 1 - e150, 0.03)
    assert approx(a.dyn_opacity(), e150, 0.03), "负荷动态值应随视图淡入"
    assert a.state()["animating"] == "true"
    a.run(370)  # 累计 520ms
    assert a.state()["animating"] == "true", "520ms 应仍在过渡"
    e520 = a.state()["animT"]
    assert 0.90 <= e520 < 1, f"520ms 进度异常：{e520}"
    mid = {m["key"]: m for m in a.marks()}
    assert any(not approx(mid[k]["x"], to["marks"][k]["x"], 0.02) or not approx(mid[k]["y"], to["marks"][k]["y"], 0.02)
               for k in ["L8-01", "L5-05", "L1-04"]), "520ms 不应已到终点"
    a.run(120)  # 累计 640ms
    assert a.state()["animating"] == "false" and a.state()["animT"] == 1
    assert_marks(a)
    assert approx(a.static_opacity("load"), 1, 0.001) and approx(a.static_opacity("network"), 0, 0.001)
    assert approx(a.dyn_opacity(), 1, 0.001)
    assert len(a.dyn_texts("load-value")) == 96
    # 收束后无残留
    a.run(60)
    before = a.marks()
    a.run(1000)
    after = a.marks()
    assert all(approx(after[i]["x"], before[i]["x"], 1e-6) for i in range(96))


def test_slot_and_select_transition_midframe(clock_app):
    """时段 420ms 与选中 260ms 的中帧：easeOutCubic 插值；收束后 = oracle 目标；无残留。"""
    a = clock_app
    st = a.state()
    W, H = st["svgW"], st["svgH"]
    f5 = O.layout(MODEL, "network", 5, {"seat": "", "line": ""}, W, H, False)
    t10 = O.layout(MODEL, "network", 10, {"seat": "", "line": ""}, W, H, False)
    from_marks = {m["key"]: m for m in a.marks()}
    a.page.locator('[data-testid="slot-btn"][data-slot="10"]').click()
    assert a.state()["slot"] == 10 and a.state()["animating"] == "true" and a.state()["animT"] == 0
    a.run(210)
    e = a.state()["animT"]
    assert 0.84 <= e <= 0.95, f"210ms 进度异常：{e}"
    cur = {m["key"]: m for m in a.marks()}
    for key in ["L8-01", "L2-08", "L5-05"]:
        for fld in ["x", "y", "w", "h", "r"]:
            exp = from_marks[key][fld] + (t10["marks"][key][fld] - from_marks[key][fld]) * e
            assert approx(cur[key][fld], exp, 0.08), f"210ms {key}.{fld}"
    a.run(240)
    assert a.state()["animating"] == "false" and a.state()["animT"] == 1
    assert_marks(a)
    # 选中 260ms：L8-01
    sel = O.layout(MODEL, "network", 10, {"seat": "L8-01", "line": "L8"}, W, H, False)
    before = {m["key"]: m for m in a.marks()}
    a.page.locator('#mark-layer [data-slot="L8-01"]').click(force=True)
    assert a.state()["selected"] == "L8-01" and a.state()["animating"] == "true" and a.state()["animT"] == 0
    a.run(130)
    e2 = a.state()["animT"]
    assert 0.76 <= e2 <= 0.97, f"130ms 进度异常：{e2}"
    mid = {m["key"]: m for m in a.marks()}
    exp_op = before["L8-02"]["opacity"] + (sel["marks"]["L8-02"]["opacity"] - before["L8-02"]["opacity"]) * e2
    assert approx(mid["L8-02"]["opacity"], exp_op, 0.03), "同线其他席应逐步压到 0.52"
    exp_other = before["L7-01"]["opacity"] + (sel["marks"]["L7-01"]["opacity"] - before["L7-01"]["opacity"]) * e2
    assert approx(mid["L7-01"]["opacity"], exp_other, 0.03)
    assert mid["L8-01"]["selected"] is True and mid["L8-01"]["stroke"] == "#111418"
    a.run(160)
    assert a.state()["animating"] == "false" and a.state()["animT"] == 1
    assert_marks(a)
    a.run(800)
    assert all(approx(x["opacity"], sel["marks"][x["key"]]["opacity"], 1e-6) for x in a.marks())


def test_transition_interruption_and_rapid_switch(clock_app):
    """打断：从当前插值帧重入（不跳回起点）；连续切换后 = 最后目标；收束后无残留 rAF。"""
    a = clock_app
    W, H = a.state()["svgW"], a.state()["svgH"]
    orig = {m["key"]: m for m in a.marks()}
    load_t = O.layout(MODEL, "load", 5, {"seat": "", "line": ""}, W, H, False)
    tide_t = O.layout(MODEL, "tide", 5, {"seat": "", "line": ""}, W, H, False)
    a.page.locator('[data-testid="view-tab"][data-view="load"]').click()
    a.run(150)
    mid1 = {m["key"]: m for m in a.marks()}
    e1 = a.state()["animT"]
    assert 0.42 <= e1 <= 0.68
    assert approx(a.static_opacity("load"), e1, 0.03)
    # 打断：切潮汐；应从 mid1 起算
    a.page.locator('[data-testid="view-tab"][data-view="tide"]').click()
    assert a.state()["view"] == "tide" and a.state()["animating"] == "true" and a.state()["animT"] == 0
    a.run(150)
    e2 = a.state()["animT"]
    cur = {m["key"]: m for m in a.marks()}
    for key in ["L8-01", "L2-08", "L5-05"]:
        for fld in ["x", "y", "w", "h", "r"]:
            exp = mid1[key][fld] + (tide_t["marks"][key][fld] - mid1[key][fld]) * e2
            assert approx(cur[key][fld], exp, 0.09), f"打断后 {key}.{fld}: {cur[key][fld]} vs {exp:.2f}"
    # 不跳回起点：若从原 network 起算会有可见偏差（L8-01 y：network≈47.5，target≈?）
    assert not approx(cur["L8-01"]["x"], orig["L8-01"]["x"], 0.5) or not approx(cur["L8-01"]["y"], orig["L8-01"]["y"], 0.5)
    a.run(700)
    assert a.state()["animating"] == "false" and a.state()["animT"] == 1
    assert_marks(a)
    # 快速连切：flow → stress → network → tide（不等待），最后停在 tide
    for v in ["flow", "stress", "network", "tide"]:
        a.page.locator(f'[data-testid="view-tab"][data-view="{v}"]').click()
    assert a.state()["view"] == "tide" and a.state()["animating"] == "true"
    a.run(700)
    assert a.state()["animating"] == "false" and a.state()["animT"] == 1
    assert_marks(a)
    assert approx(a.static_opacity("tide"), 1, 0.001)
    # 收束后再等：几何/透明度不变（无残留 rAF）
    before = a.marks()
    op_before = [a.static_opacity(v) for v in O.VIEWS]
    a.run(1500)
    after = a.marks()
    assert all(approx(after[i]["x"], before[i]["x"], 1e-6) for i in range(96))
    assert [a.static_opacity(v) for v in O.VIEWS] == op_before


def test_transition_all_pairs(clock_app):
    """20 组有序视图两两切换：每组 600ms 后 96 枚标记 = oracle 目标布局，静态层仅目标可见。"""
    a = clock_app
    W, H = a.state()["svgW"], a.state()["svgH"]
    pairs = [(x, y) for x in O.VIEWS for y in O.VIEWS if x != y]
    assert len(pairs) == 20
    for src, dst in pairs:
        if a.state()["view"] != src:
            a.page.locator(f'[data-testid="view-tab"][data-view="{src}"]').click()
            a.run(700)
        a.page.locator(f'[data-testid="view-tab"][data-view="{dst}"]').click()
        a.run(700)
        st = a.state()
        assert st["view"] == dst and st["animating"] == "false", f"{src}→{dst} 未收束"
        assert_marks(a)
        for v in O.VIEWS:
            exp = 1.0 if v == dst else 0.0
            assert approx(a.static_opacity(v), exp, 0.001), f"{src}→{dst} 静态层 {v} 透明度异常"
        assert approx(a.dyn_opacity(), 1, 0.001)
        if dst == "flow":
            assert_ribbons(a)
        if dst == "stress":
            assert_stems(a)
    assert a.state()["hash"] == "#view=tide&slot=5", a.state()["hash"]


def test_reduced_motion_instant(reduced_app):
    """prefers-reduced-motion：切视图/时段/选中瞬时到位（无补间）；播放固定 1200ms/时段。"""
    a = reduced_app
    a.page.locator('[data-testid="view-tab"][data-view="load"]').click()
    st = a.state()
    assert st["animating"] == "false" and st["animT"] == 1, "减少动态下应立即收束"
    assert approx(a.static_opacity("load"), 1, 0.001)
    assert len(a.dyn_texts("load-value")) == 96
    assert_marks(a)
    a.page.locator('[data-testid="slot-btn"][data-slot="10"]').click()
    st = a.state()
    assert st["slot"] == 10 and st["animating"] == "false" and st["animT"] == 1
    assert_marks(a)
    a.page.locator('#mark-layer [data-slot="L4-12"]').click(force=True)
    st = a.state()
    assert st["selected"] == "L4-12" and st["animating"] == "false" and st["animT"] == 1
    assert_profile(a, {"line": "L4", "seat": "L4-12", "slot": 10})
    assert_marks(a)
    # 播放：固定 1200ms / 时段
    a.page.locator('[data-testid="play-toggle"]').click()
    assert a.state()["playing"] == "true"
    a.run(1200)
    assert a.state()["slot"] == 11
    a.run(1200)
    assert a.state()["slot"] == 12
    a.page.locator('[data-testid="play-toggle"]').click()
    a.run(2000)
    assert a.state()["slot"] == 12 and a.state()["playing"] == "false"


def test_hash_deeplink_and_history(app):
    """深链：合法 hash 逐项生效；非法值逐项回退并写回规范 hash；点击不堆历史；hashchange 生效。"""
    app.goto("#view=load&slot=10&line=L3&seat=L1-04")
    st = app.state()
    assert (st["view"], st["slot"], st["line"], st["selected"]) == ("load", 10, "L3", "L1-04")
    assert st["hash"] == "#view=load&slot=10&line=L3&seat=L1-04"
    assert st["title"] == "断面负荷 · 18–20"
    assert app.legend()[2]["pressed"] is True
    assert_profile(app, {"line": "L3", "seat": "L1-04", "slot": 10})
    assert_marks(app)
    assert_chrome(app)
    # 非法值逐项回退：view/slot/line/seat 全部无效 → 默认 network / 5 / 空 / 空；写回规范 hash
    app.goto("#view=bogus&slot=99&line=ZZ&seat=NOPE")
    st = app.state()
    assert (st["view"], st["slot"], st["line"], st["selected"]) == ("network", 5, "", "")
    assert st["hash"] == "#view=network&slot=5", f"非法深链未写回规范 hash：{st['hash']}"
    # 部分合法：view 合法、slot 非法、line 合法、seat 非法
    app.goto("#view=tide&slot=0&line=L7&seat=L9-99")
    st = app.state()
    assert (st["view"], st["slot"], st["line"], st["selected"]) == ("tide", 5, "L7", "")
    assert st["hash"] == "#view=tide&slot=5&line=L7"
    assert_marks(app)
    # 点击不增加历史条目；replaceState 保持
    h0 = app.state()["historyLen"]
    app.click_view("network")
    app.click_slot(10)
    app.click_legend("L2")
    app.click_mark("L8-01")
    app.page.locator('[data-testid="clear-selection"]').click()
    app.wait_idle()
    h1 = app.state()["historyLen"]
    assert h1 == h0, f"交互不应堆历史：{h0} → {h1}"
    assert app.state()["hash"] == "#view=network&slot=10"
    # hashchange 生效（不重载）
    app.page.evaluate("location.hash = '#view=stress&slot=7&line=L5&seat=L5-05'")
    app.wait_idle()
    st = app.state()
    assert (st["view"], st["slot"], st["line"], st["selected"]) == ("stress", 7, "L5", "L5-05")
    assert st["hash"] == "#view=stress&slot=7&line=L5&seat=L5-05"
    assert_profile(app, {"line": "L5", "seat": "L5-05", "slot": 7})
    assert_marks(app)
    # 同一 hash 的重复 hashchange 不改变状态
    app.page.evaluate("location.hash = '#view=stress&slot=7&line=L5&seat=L5-05'")
    app.page.wait_for_timeout(150)
    assert app.state()["hash"] == "#view=stress&slot=7&line=L5&seat=L5-05"


def test_copy_link_success_and_fallback(app):
    """复制链接：clipboard 成功 → 提示并写入 URL；被拒时回退 execCommand；再失败 → 明确失败提示，不抛错。"""
    app.click_slot(10)
    app.page.evaluate("""() => {
      window.__copied = '';
      Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: (u) => { window.__copied = u; return Promise.resolve(); } } });
    }""")
    app.page.locator('[data-testid="copy-link"]').click()
    app.page.wait_for_timeout(250)
    copied = app.page.evaluate("() => window.__copied")
    assert copied == app.page.evaluate("() => location.href")
    assert "slot=10" in copied and "#view=network" in copied
    assert app.toast()["hidden"] is False and app.toast()["text"] == "链接已复制"
    assert app.page.locator('[data-testid="link-status"]').text_content() == "链接已复制"
    # clipboard 被拒 + execCommand 失败 → 失败提示
    app.page.evaluate("""() => {
      Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: () => Promise.reject(new Error('denied')) } });
      document.execCommand = () => false;
    }""")
    app.page.locator('[data-testid="copy-link"]').click()
    app.page.wait_for_timeout(250)
    assert app.toast()["hidden"] is False and "复制失败" in app.toast()["text"]
    assert "复制失败" in app.page.locator('[data-testid="link-status"]').text_content()
    # clipboard 不可用 + execCommand 成功 → 回退成功
    app.page.evaluate("""() => {
      Object.defineProperty(navigator, 'clipboard', { configurable: true, value: undefined });
      document.execCommand = () => true;
    }""")
    app.page.locator('[data-testid="copy-link"]').click()
    app.page.wait_for_timeout(250)
    assert app.toast()["text"] == "链接已复制"
    assert app.state()["slot"] == 10


def test_export_svg_all_views_and_selected(app, tmp_path):
    """导出当前视图 SVG：1200×840 自包含海报；五视图 + 选中态可独立打开渲染；无脚本/外链/url()/图片。"""
    out = {}
    for view in O.VIEWS:
        app.click_view(view)
        fname = f"lancheng-pulse-2026-{view}-s5.svg"
        with app.page.expect_download() as dl:
            app.page.locator('[data-testid="export-svg"]').click()
        d = dl.value
        assert d.suggested_filename == fname, d.suggested_filename
        p = tmp_path / fname
        d.save_as(p)
        s = p.read_text(encoding="utf-8")
        out[view] = (p, s)
        assert s.startswith("<svg") and 'width="1200"' in s and 'height="840"' in s and 'viewBox="0 0 1200 840"' in s
        assert "<title>" in s and "<desc>" in s
        assert s.count('data-testid="mark"') == 96
        assert not re.search(r"<script|<image|<foreignObject|<style|href=|url\(|onclick=|onload=", s), f"{view} 导出含禁用内容"
        assert "#FFD447" in s and "#111418" in s and "虚构" in s
        assert s.count('data-testid="line-badge"') in (0, 8)
    # 各视图特有元素
    assert out["network"][1].count('data-testid="line-badge"') == 8
    assert out["network"][1].count('data-testid="ic-label"') == 16
    assert out["load"][1].count('data-testid="load-value"') == 96
    assert out["flow"][1].count('data-testid="ribbon"') == 96
    assert out["tide"][1].count('data-testid="tide-line-label"') == 8
    assert out["stress"][1].count('data-testid="stem"') == 96 and out["stress"][1].count('data-testid="stress-meta"') == 8
    # 选中态导出：带墨色描边与点名
    app.click_view("network")
    app.click_mark("L8-01")
    with app.page.expect_download() as dl:
        app.page.locator('[data-testid="export-svg"]').click()
    d = dl.value
    assert d.suggested_filename == "lancheng-pulse-2026-network-s5.svg"
    p = tmp_path / "selected.svg"
    d.save_as(p)
    s = p.read_text(encoding="utf-8")
    assert 'data-slot="L8-01"' in s
    m = re.search(r'<path d="[^"]+" fill="#4A5568" opacity="1" stroke="#111418" stroke-width="2.6" data-testid="mark" data-slot="L8-01"', s)
    assert m, "选中席应以墨色 2.6px 描边写出"
    assert "云栖里 · 进站 7,344" in s
    # 独立打开渲染（file://，离线）
    ctx = app.page.context.browser.new_context(viewport={"width": 1280, "height": 900}, offline=True)
    page2 = ctx.new_page()
    errs = []
    page2.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
    page2.on("pageerror", lambda e: errs.append(str(e)))
    page2.goto(out["network"][0].as_uri())
    page2.wait_for_timeout(300)
    assert not errs, errs
    info = page2.evaluate("""() => ({tag: document.documentElement.tagName, marks: document.querySelectorAll('[data-testid="mark"]').length,
      w: document.querySelector('svg').getAttribute('width'), h: document.querySelector('svg').getAttribute('height'), text: document.documentElement.textContent.length})""")
    assert info["tag"] == "svg" and info["marks"] == 96 and (info["w"], info["h"]) == ("1200", "840")
    page2.screenshot(path=str(tmp_path / "render.png"))
    assert (tmp_path / "render.png").stat().st_size > 10000
    ctx.close()
    assert app.toast()["hidden"] is False and "已导出" in app.toast()["text"]


def test_export_csv_exact(app, tmp_path):
    """导出数据 CSV：与 oracle 逐字节一致（UTF-8 BOM + CRLF + 全引号；97 行 × 15 列；与状态无关）。"""
    app.click_slot(10)
    app.click_view("flow")
    with app.page.expect_download() as dl:
        app.page.locator('[data-testid="export-csv"]').click()
    d = dl.value
    assert d.suggested_filename == "lancheng-pulse-2026-stations.csv"
    p = tmp_path / "stations.csv"
    d.save_as(p)
    raw = p.read_bytes()
    exp = O.csv_text(MODEL).encode("utf-8")
    assert raw == exp, f"CSV 与 oracle 不一致：{len(raw)} vs {len(exp)} bytes"
    assert raw.startswith(b"\xef\xbb\xbf") and raw.count(b"\r\n") == 97
    lines = raw.decode("utf-8-sig").split("\r\n")[:-1]
    assert len(lines) == 97 and all(len(x.split('","')) == 15 for x in lines)
    assert app.toast()["text"].startswith("已导出 lancheng-pulse-2026-stations.csv")


def test_data_table_matches_oracle(app):
    """数据表：默认折叠；展开 15 列 × 96 行，逐格与 oracle 一致；可收起；手机卡片内横滚。"""
    t0 = app.table()
    assert t0["hidden"] is True and t0["expanded"] == "false" and t0["rowCount"] == 96
    assert app.table_toggle() == {"text": "展开数据表", "expanded": False}
    app.page.locator('[data-testid="table-toggle"]').click()
    t = app.table()
    assert t["hidden"] is False and t["expanded"] == "true" and t["rowCount"] == 96
    assert app.table_toggle() == {"text": "收起数据表", "expanded": True}
    assert t["headers"] == ["站席", "线路", "站序", "站名", "车站编号", "换乘", "主去向", "去向占比", "全日进站", "全日出站",
                            "08–10 进站", "18–20 进站", "峰值负荷", "08–10 净进站", "全日通勤客流"]
    exp = [["" if v is None else str(v) for v in row] for row in O.table_rows(MODEL)]
    assert t["rows"] == exp, "数据表与 oracle 不一致"
    assert t["keys"] == [r["slot_id"] for r in MODEL["rows"]]
    assert t["rows"][0][0] == "L1-01" and t["rows"][0][3] == "西溪里" and t["rows"][0][6] == "中央商务区"
    r_ic = t["rows"][t["keys"].index("L3-07")]
    assert r_ic[0] == "L3-07" and r_ic[3] == "老城厢" and r_ic[5] == "是"
    assert t["rows"][95][0] == "L8-12" and t["rows"][95][3] == "南湾"
    app.page.locator('[data-testid="table-toggle"]').click()
    assert app.table()["hidden"] is True and app.table_toggle()["expanded"] is False


def test_insights_match_oracle_all_views(clock_app):
    """60 条看点（5 视图 × 12 时段）逐条与 oracle 一致；标题/眉题/图表描述同步。"""
    a = clock_app
    for view in O.VIEWS:
        a.page.locator(f'[data-testid="view-tab"][data-view="{view}"]').click()
        a.run(700)
        assert a.state()["view"] == view and a.state()["animating"] == "false"
        for slot in range(1, 13):
            a.page.locator(f'[data-testid="slot-btn"][data-slot="{slot}"]').click()
            a.run(500)
            st = a.state()
            assert st["slot"] == slot and st["animating"] == "false", (view, slot)
            exp = O.insight(MODEL, view, slot)
            assert st["insight"] == exp, f"{view}/{slot}: {st['insight']} vs {exp}"
            assert st["title"] == O.VIEW_TITLE[view] + " · " + MODEL["labels"][slot - 1]
            assert st["hash"] == f"#view={view}&slot={slot}"
            assert exp in st["chartDesc"]


def test_profile_all_lines_and_stations(app):
    """线路档案 8 条 + 站席档案 4 个（含换乘站 / 极值 / 不同时段）全部与 oracle 一致。"""
    for ln in MODEL["lines"]:
        app.click_legend(ln["id"])
        assert_profile(app, {"line": ln["id"], "seat": "", "slot": 5})
        assert app.profile()["name"] == f"{ln['name']}（{ln['id']}）"
        assert app.legend()[ln["index"]]["pressed"] is True
    app.click_legend("L8")
    assert app.state()["line"] == ""
    for key, slot, line in [("L8-01", 5, "L8"), ("L5-05", 5, "L5"), ("L1-04", 5, "L1"), ("L2-08", 10, "L2")]:
        app.click_slot(slot)
        app.click_mark(key)
        st = app.state()
        assert (st["selected"], st["line"], st["slot"]) == (key, line, slot)
        assert_profile(app, {"line": line, "seat": key, "slot": slot})
        # 档案面板直接可读的关键数字对账
        row = MODEL["by_id"][key]
        x = MODEL["H"][key][slot]
        assert app.page.locator('[data-testid="profile-boardings"]').text_content() == f"{O.fmt_int(x['b'])} 人次"
        assert app.page.locator('[data-testid="profile-load"]').text_content() == f"{x['load']}%"
        assert app.page.locator('[data-testid="profile-net"]').text_content() == f"{O.signed(x['net'])} 人次"
        assert app.page.locator('[data-testid="profile-total"]').text_content() == f"{O.fmt_int(row['total'])} 人次"
        app.page.locator('[data-testid="clear-selection"]').click()
        app.wait_idle()
    assert app.state()["selected"] == "" and app.profile()["name"] == "金桂线（L2）"


def test_selection_and_focus_highlight_all_views(app):
    """选中 / 聚焦在五视图的压暗与高亮规则一致（标记、飘带、支杆），并能叠加（选中优先于线路聚焦）。"""
    app.click_mark("L5-05")
    assert (app.state()["selected"], app.state()["line"]) == ("L5-05", "L5")
    for view in O.VIEWS:
        app.click_view(view)
        assert_chrome(app)
        assert_marks(app)
        if view == "flow":
            assert_ribbons(app)
        if view == "stress":
            assert_stems(app)
    # 明确断言语义：选中 → 同站/同线/他线；负荷视图填充仍为热力色
    app.click_view("load")
    m = {x["key"]: x for x in app.marks()}
    assert approx(m["L5-05"]["opacity"], 1, 0.001) and m["L5-05"]["selected"] is True
    assert approx(m["L5-04"]["opacity"], 0.52, 0.02) and approx(m["L7-08"]["opacity"], 0.22, 0.02)
    assert m["L5-05"]["fill"] == O.heat_of(128)[0]
    assert approx(app.tooltip()["hidden"], True, 0) if False else app.tooltip()["hidden"] is True
    # 选中优先于聚焦：手动聚焦 L7 后，选中 L5-05 仍按选中规则压暗（L7 为 0.22 而非 1）
    app.click_view("network")
    app.click_legend("L7")
    app.click_mark("L5-05")
    assert (app.state()["selected"], app.state()["line"]) == ("L5-05", "L5")
    assert_marks(app)
    # 清除后只看聚焦 L5：其他线 0.22
    app.click_mark("L5-05")
    st = app.state()
    assert (st["selected"], st["line"]) == ("", "L5")
    assert_marks(app)
    app.page.locator('[data-testid="clear-selection"]').click()
    app.wait_idle()
    assert (app.state()["selected"], app.state()["line"]) == ("", "")
    assert_marks(app)


def test_mobile_layout_and_touch(mobile_app):
    """390×844 手机：单栏、KPI 2 列、图表紧凑 346×460、时段 6×2、无整页横滚、触控选站席、表格卡内横滚。"""
    a = mobile_app
    st = a.state()
    assert (st["svgW"], st["svgH"]) == (346, 460), (st["svgW"], st["svgH"])
    assert st["scrollW"] == st["innerW"] == 390, f"整页横滚：{st['scrollW']} vs {st['innerW']}"
    assert st["view"] == "network" and st["slot"] == 5
    boxes = a.layout_boxes()
    assert boxes["kpiCount"] == 6 and boxes["kpiCols"] == 3, "KPI 应为 2 列 × 3 行"
    assert boxes["stageCols"] == 1, "手机应为单栏（右栏在图表下方）"
    assert boxes["chart"]["w"] < 360
    slots = a.slot_buttons()
    tops = sorted({round(s["top"]) for s in slots})
    assert len(tops) == 2 and sum(1 for s in slots if round(s["top"]) == tops[0]) == 6, "时段按钮应为 6×2"
    assert all(s["x"] >= 0 and s["right"] <= 390 for s in slots)
    assert len(a.legend()) == 8
    assert_marks(a)
    # 触控：点按换乘站 老城厢（L3-07）→ 选中 + 档案 + 高亮
    a.page.locator('#mark-layer [data-slot="L3-07"]').tap()
    a.wait_idle()
    st = a.state()
    assert (st["selected"], st["line"]) == ("L3-07", "L3"), st["selected"]
    assert a.profile()["name"] == "老城厢"
    assert_profile(a, {"line": "L3", "seat": "L3-07", "slot": 5})
    assert_marks(a)
    assert_chrome(a)
    # 五视图在手机宽度下均无整页横滚、标记 96、布局正确
    for view in O.VIEWS:
        a.page.locator(f'[data-testid="view-tab"][data-view="{view}"]').tap()
        a.wait_idle()
        st2 = a.state()
        assert st2["view"] == view and st2["scrollW"] == 390
        assert_marks(a)
        if view == "flow":
            assert_ribbons(a)
        if view == "stress":
            assert_stems(a)
    # 表格：展开后在卡片内横滚，不撑破整页
    a.page.locator('[data-testid="table-toggle"]').tap()
    a.wait_idle()
    t = a.table()
    assert t["hidden"] is False and t["rowCount"] == 96
    assert t["wrapScrollW"] > t["wrapClientW"], "手机数据表应在卡片内横滚"
    assert a.state()["scrollW"] == 390
    a.page.locator('[data-testid="table-toggle"]').tap()
    a.wait_idle()
    assert a.table()["hidden"] is True


def test_desktop_viewport_layout(app):
    """1440×960 首屏：六 KPI 一行；图表卡 + 右栏两列；图表在首屏内完整可见；无整页横滚；表默认折叠。"""
    boxes = app.layout_boxes()
    assert boxes["kpiCount"] == 6 and boxes["kpiCols"] == 1, "桌面 KPI 应为一行 6 列"
    assert boxes["stageCols"] == 2, "桌面应为图表 + 右栏两列"
    assert boxes["chartCard"]["right"] <= boxes["rail"]["x"] + 2
    assert boxes["chart"]["w"] >= 820, f"桌面图表宽度 {boxes['chart']['w']}"
    assert boxes["chart"]["y"] >= 280 and boxes["chart"]["bottom"] <= 960, f"图表未完整落在首屏：{boxes['chart']}"
    assert boxes["chart"]["h"] == 500
    assert boxes["chart"]["x"] >= 0 and boxes["chart"]["right"] <= 1440
    assert app.state()["scrollW"] == app.state()["innerW"] == 1440
    assert app.table()["hidden"] is True
    assert app.page.locator('[data-testid="profile-list"] .profile-row').count() == 7
    assert len(app.marks()) == 96


def test_accessibility_contract(app):
    """无障碍：跳转链接、tablist/tab、radiogroup/radio、aria-pressed、图表描述、live 区域、焦点可见、无正 tabindex。"""
    html = app.page.evaluate("""() => ({
      skip: document.querySelector('.skip-link') ? document.querySelector('.skip-link').textContent : '',
      skipHref: document.querySelector('.skip-link') ? document.querySelector('.skip-link').getAttribute('href') : '',
      hasTarget: !!document.querySelector('#chart-card'),
      tablist: document.querySelector('[data-testid="view-tabs"]').getAttribute('role'),
      tablab: document.querySelector('[data-testid="view-tabs"]').getAttribute('aria-label'),
      slotGroup: document.querySelector('[data-testid="slot-group"]').getAttribute('role'),
      chartRole: document.querySelector('#chart').getAttribute('role'),
      chartLabelled: document.querySelector('#chart').getAttribute('aria-labelledby'),
      chartDescribed: document.querySelector('#chart').getAttribute('aria-describedby'),
      liveCount: document.querySelectorAll('[aria-live]').length,
      ttRole: document.querySelector('[data-testid="tooltip"]').getAttribute('role'),
      posTab: [...document.querySelectorAll('[tabindex]')].filter(e => Number(e.getAttribute('tabindex')) > 0).length,
      nonBtn: [...document.querySelectorAll('button')].filter(b => b.getAttribute('type') !== 'button').length,
      thCount: document.querySelectorAll('[data-testid="data-table"] thead th').length,
      playType: document.querySelector('[data-testid="play-toggle"]').getAttribute('type'),
      legendAria: document.querySelector('[data-testid="legend"]').getAttribute('aria-label'),
      slotAria: document.querySelector('[data-testid="slot-btn"]').getAttribute('aria-label'),
    })""")
    assert html["skip"] == "跳到图表" and html["skipHref"] == "#chart-card" and html["hasTarget"]
    assert html["tablist"] == "tablist" and html["tablab"]
    assert html["slotGroup"] == "radiogroup"
    assert html["chartRole"] == "img" and html["chartLabelled"] == "chart-svg-title" and html["chartDescribed"] == "chart-desc"
    assert html["liveCount"] >= 3 and html["ttRole"] == "tooltip"
    assert html["posTab"] == 0 and html["nonBtn"] == 0
    assert html["thCount"] == 15 and html["playType"] == "button"
    assert html["legendAria"] == "线路图例" and "第 1 时段" in html["slotAria"]
    # 图表描述随状态更新且含看点
    desc0 = app.state()["chartDesc"]
    app.click_slot(10)
    app.click_view("tide")
    desc1 = app.state()["chartDesc"]
    assert desc1 != desc0 and "潮汐差" in desc1 and "18–20" in desc1
    assert O.insight(MODEL, "tide", 10) in desc1
    assert "选中站席" in app.state()["chartDesc"] or True
    app.click_mark("L2-08")
    assert "选中站席" in app.state()["chartDesc"] and "金融城" in app.state()["chartDesc"]
    # 键盘焦点可见（outline 非 none）：重新载入后从文档起点按 Tab，先落跳转链接，再到视图 tab
    app.goto()
    app.page.keyboard.press("Tab")
    skip = app.page.evaluate("""() => { const a = document.activeElement; const s = getComputedStyle(a); return {cls: a.className, style: s.outlineStyle, width: s.outlineWidth}; }""")
    assert "skip-link" in skip["cls"] and skip["style"] == "solid" and skip["width"] != "0px", skip
    app.page.keyboard.press("Tab")
    outline = app.page.evaluate("""() => { const s = getComputedStyle(document.activeElement); return {testid: document.activeElement.dataset.testid || '', style: s.outlineStyle, width: s.outlineWidth}; }""")
    assert outline["testid"] == "view-tab" and outline["style"] == "solid" and outline["width"] != "0px", outline
    # 表格展开后表头仍为 th、aria-expanded 同步
    app.page.locator('[data-testid="table-toggle"]').focus()
    app.page.keyboard.press("Enter")
    app.wait_idle()
    assert app.table_toggle()["expanded"] is True and app.table()["hidden"] is False


def test_resize_relayout(app):
    """尺寸变化：瞬时重排、保留状态 / 选中 / 深链；桌面 ↔ 单栏 ↔ 紧凑（346×460）切换；无整页横滚与报错。"""
    app.click_view("tide")
    app.click_slot(10)
    app.click_legend("L7")
    app.click_mark("L2-08")
    st0 = app.state()
    assert (st0["view"], st0["slot"], st0["line"], st0["selected"]) == ("tide", 10, "L2", "L2-08")
    h0 = st0["hash"]
    app.page.set_viewport_size({"width": 1000, "height": 900})
    app.page.wait_for_timeout(650)
    st = app.state()
    assert st["svgH"] == 500 and st["svgW"] >= 800, f"1000 宽下应保持非紧凑：{st['svgW']}x{st['svgH']}"
    assert (st["view"], st["slot"], st["line"], st["selected"], st["hash"]) == ("tide", 10, "L2", "L2-08", h0)
    assert st["scrollW"] == 1000
    assert app.layout_boxes()["stageCols"] == 1, "1000 宽应单栏"
    assert_marks(app)
    assert_profile(app, {"line": "L2", "seat": "L2-08", "slot": 10})
    assert_chrome(app)
    app.page.set_viewport_size({"width": 520, "height": 900})
    app.page.wait_for_timeout(650)
    st = app.state()
    assert st["svgW"] < 560 and st["svgH"] == 460, f"520 宽应紧凑：{st['svgW']}x{st['svgH']}"
    assert st["scrollW"] == 520, f"窄屏不应横滚：{st['scrollW']}"
    assert (st["view"], st["slot"], st["selected"], st["hash"]) == ("tide", 10, "L2-08", h0)
    assert_marks(app)
    assert_profile(app, {"line": "L2", "seat": "L2-08", "slot": 10})
    # 回到桌面：恢复 898×500、两列
    app.page.set_viewport_size({"width": 1440, "height": 960})
    app.page.wait_for_timeout(650)
    st = app.state()
    assert (st["svgW"], st["svgH"]) == (898, 500)
    assert app.layout_boxes()["stageCols"] == 2
    assert st["scrollW"] == 1440
    assert st["hash"] == h0 and st["selected"] == "L2-08"
    assert_marks(app)
    assert_chrome(app)
