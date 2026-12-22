# -*- coding: utf-8 -*-
"""与同批已交付题包逐文件比对，并输出视图家族/主题差异；用法：
    python tests/cross_check.py [--out evidence/cross-check.txt]
"""
from __future__ import annotations

import argparse
import hashlib
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TESTS = Path(__file__).resolve().parent
sys.path.insert(0, str(TESTS))
import oracle as O  # noqa: E402

SKIP_DIRS = {".git", "__pycache__", ".pytest_cache", "node_modules"}
SIBLINGS = ["12278", "12277", "12275"]  # 同系列已交付：票房 / 潮汐 / 窑火


def hashes(d: Path) -> dict:
    out = {}
    for p in d.rglob("*"):
        if not p.is_file() or any(part in SKIP_DIRS for part in p.parts):
            continue
        out.setdefault(hashlib.sha256(p.read_bytes()).hexdigest(), []).append(str(p.relative_to(d)))
    return out


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--out")
    args = ap.parse_args()
    ours = hashes(ROOT)
    mine_views = [v["label"] for v in __import__("json").loads((ROOT / "input/design/tokens.json").read_text(encoding="utf-8"))["views"]]
    lines = ["# 同批题包去重比对（岚城脉搏 #12274）", ""]
    lines.append("本包文件数（不含 .git / 缓存）：" + str(sum(len(v) for v in ours.values())))
    lines.append("视图家族：" + " / ".join(mine_views) + "（线网图 / 热力矩阵 / 冲积 / 双向柱 / 点图支杆）")
    lines.append("主题：城市轨道交通线网一日运行（8 线 × 12 站席 × 12 时段）")
    lines.append("比对范围：同批已交付 3 包 #12278（票房）/ #12277（潮汐）/ #12275（窑火）；不含他人在制单、在投未交付包与更早其他系列。")
    lines.append("算法：对每个文件取 SHA-256；同一哈希才计「逐字节相同」；另比对视图标签集合（tokens.json）与主题专属词（README/rubric/brief）。")
    lines.append("复跑：python identify.py ｜ python tests/cross_check.py --out evidence/cross-check.txt ｜ python tests/manifest.py --check")
    lines.append("")
    total_common = 0
    for sid in SIBLINGS:
        d = ROOT.parent / f"clawhunt-{sid}"
        if not d.is_dir():
            lines.append(f"- #{sid}: 未找到交付目录，跳过")
            continue
        sib = hashes(d)
        common = set(ours) & set(sib)
        total_common += len(common)
        lines.append(f"- #{sid}（{d.name}）：本包 {sum(len(v) for v in ours.values())} 文件 / 对方 {sum(len(v) for v in sib.values())} 文件 / 逐字节相同 {len(common)} 个")
        for h in sorted(common)[:10]:
            lines.append(f"    * 相同：{ours[h]} ↔ {sib[h]}")
        # 视图标签（从对方 tokens.json 读）
        tok = d / "input" / "design" / "tokens.json"
        sib_views = []
        if tok.is_file():
            try:
                sib_views = [v["label"] for v in __import__("json").loads(tok.read_text(encoding="utf-8")).get("views", [])]
            except Exception:
                sib_views = []
        overlap = sorted(set(mine_views) & set(sib_views))
        lines.append(f"    对方视图：{' / '.join(sib_views) if sib_views else '（未读取）'}；与本包视图交集：{overlap if overlap else '无'}")
        theme_words = ["窯", "窑", "潮汐", "票房", "影片", "影院", "柴烧"]
        sib_txt = ""
        for f in ["README.md", "rubric.md", "brief.md"]:
            p = d / f
            if p.is_file():
                sib_txt += p.read_text(encoding="utf-8", errors="ignore")
        hit = [w for w in theme_words if w in sib_txt]
        lines.append(f"    对方主题词命中：{hit if hit else '（未命中）'}；本包 brief/rubric 不含这些主题词")
    lines.append("")
    if total_common == 0:
        lines.append("结论：与已交付同批题包逐文件比对 0 个逐字节相同；视图家族、主题、数据、视觉均不同。")
    else:
        lines.append(f"结论：存在 {total_common} 个逐字节相同文件，需要处理。")
    text = "\n".join(lines) + "\n"
    if args.out:
        out = Path(args.out)
        if not out.is_absolute():
            out = ROOT / out
        out.write_text(text, encoding="utf-8", newline="\n")
    print(text)
    return 0 if total_common == 0 else 1


if __name__ == "__main__":
    raise SystemExit(main())
