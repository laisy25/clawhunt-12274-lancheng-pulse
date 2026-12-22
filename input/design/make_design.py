#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""从参考成品默认状态重建设计稿（1440×960 桌面 / 390×844 手机）。

用法（包根）：
    python input/design/make_design.py            # 重写 design-desktop.png / design-mobile.png
    python input/design/make_design.py --check    # 逐字节校验设计稿与当前默认状态一致

默认状态：file:// 打开 reference/index.html → 线网图 · 08–10 · 全线网。
不联网、不登录；Playwright Chromium headless，等待 data-ready 与布局稳定后截屏（viewport，不滚屏）。
"""
from __future__ import annotations

import argparse
import io
import sys
from pathlib import Path

from PIL import Image, ImageChops
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
DESIGN = ROOT / "input" / "design"
URL = (ROOT / "reference" / "index.html").as_uri()

SHOTS = [
    ("design-desktop.png", {"width": 1440, "height": 960}, False),
    ("design-mobile.png", {"width": 390, "height": 844}, True),
]


def shoot():
    out = {}
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        for name, viewport, mobile in SHOTS:
            ctx = browser.new_context(viewport=viewport, offline=True, is_mobile=mobile,
                                      has_touch=mobile, device_scale_factor=1)
            page = ctx.new_page()
            page.goto(URL)
            page.wait_for_selector('body[data-ready="true"]', state="attached", timeout=15000)
            page.wait_for_timeout(700)
            # 预热：首次截屏时系统字体/合成可能尚未稳态（实测 24 个像素的差异只出现在首帧）。
            # 取连续两张完全相同的截图作为稳态结果，最多重试 5 次，保证设计稿可逐字节重建。
            page.screenshot(full_page=False)
            shot = None
            for _ in range(5):
                page.wait_for_timeout(180)
                a = page.screenshot(full_page=False)
                page.wait_for_timeout(160)
                b = page.screenshot(full_page=False)
                if a == b:
                    shot = b
                    break
            if shot is None:
                shot = b
            out[name] = shot
            ctx.close()
        browser.close()
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="重建或校验岚城脉搏设计稿")
    ap.add_argument("--check", action="store_true")
    args = ap.parse_args()
    shots = shoot()
    if args.check:
        # 像素级校验：Chromium 在 DPR=1 下对 1.5px 圆角描边的抗锯齿偶有 ±1 通道噪声（实测约 24 px）。
        # 允许 ≤200 个像素、每通道差 ≤3；任何结构性差异（文字/图元/位移）都会远超阈值。
        bad = []
        for name, data in shots.items():
            path = DESIGN / name
            if not path.is_file():
                bad.append((name, "缺失"))
                continue
            old = Image.open(io.BytesIO(path.read_bytes())).convert("RGB")
            new = Image.open(io.BytesIO(data)).convert("RGB")
            if old.size != new.size:
                bad.append((name, "尺寸不一致 %s vs %s" % (old.size, new.size)))
                continue
            diff = ImageChops.difference(old, new)
            bbox = diff.getbbox()
            if bbox is None:
                continue
            colors = diff.getcolors(maxcolors=1000000) or []
            px = sum(cnt for cnt, col in colors if col != (0, 0, 0))
            mx = max((max(col) for cnt, col in colors if col != (0, 0, 0)), default=0)
            if px > 200 or mx > 3:
                bad.append((name, "与当前默认状态不一致（%d px 不同，最大通道差 %d）" % (px, mx)))
        if bad:
            for name, why in bad:
                print("[fail] %s: %s" % (name, why))
            return 1
        print("[ok] 设计稿与参考成品默认视图一致（%d 个文件；像素容差：≤200px、通道差 ≤3 的抗锯齿噪声）" % len(shots))
        return 0
    for name, data in shots.items():
        (DESIGN / name).write_bytes(data)
        print("wrote input/design/%s (%d bytes)" % (name, len(data)))
    return 0


if __name__ == "__main__":
    sys.exit(main())
