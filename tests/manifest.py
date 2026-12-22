# -*- coding: utf-8 -*-
"""证据清单：重建 / 校验 evidence/MANIFEST.sha256。

覆盖包内除 .git、缓存、evidence/MANIFEST.sha256、evidence/tests.txt、evidence/fresh-clone.txt 之外的全部文件
（tests.txt / fresh-clone.txt 是每次实跑输出，时间戳与耗时必然变化；其余文件均纳入清单）。
用法（包根）：
    python tests/manifest.py            # 重建 evidence/MANIFEST.sha256
    python tests/manifest.py --check    # 校验磁盘与清单一致
"""
from __future__ import annotations

import argparse
import hashlib
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "evidence" / "MANIFEST.sha256"
SKIP_DIRS = {".git", "__pycache__", ".pytest_cache", "node_modules"}
SKIP_FILES = {"evidence/MANIFEST.sha256", "evidence/tests.txt", "evidence/fresh-clone.txt"}


def collect():
    rows = []
    for p in sorted(ROOT.rglob("*")):
        if not p.is_file():
            continue
        if any(part in SKIP_DIRS for part in p.parts):
            continue
        rel = p.relative_to(ROOT).as_posix()
        if rel in SKIP_FILES:
            continue
        rows.append((rel, hashlib.sha256(p.read_bytes()).hexdigest()))
    return rows


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--check", action="store_true")
    args = ap.parse_args()
    rows = collect()
    text = "".join(f"{h}  {rel}\n" for rel, h in rows)
    if args.check:
        if not OUT.is_file():
            print("[fail] 缺 evidence/MANIFEST.sha256")
            return 1
        disk = OUT.read_text(encoding="utf-8")
        if disk != text:
            disk_map = dict(line.split("  ", 1)[::-1] for line in disk.splitlines() if "  " in line)
            now_map = {rel: h for rel, h in rows}
            bad = []
            for rel in sorted(set(disk_map) | set(now_map)):
                if disk_map.get(rel) != now_map.get(rel):
                    bad.append(rel + ("（新增）" if rel not in disk_map else "（删除）" if rel not in now_map else "（变更）"))
            print("[fail] MANIFEST 不一致：" + "、".join(bad[:8]))
            return 1
        print(f"[ok] MANIFEST.sha256 与磁盘一致（{len(rows)} 个文件）")
        return 0
    OUT.write_text(text, encoding="utf-8", newline="\n")
    print(f"[ok] 已写入 evidence/MANIFEST.sha256（{len(rows)} 个文件）")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
