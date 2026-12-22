# -*- coding: utf-8 -*-
"""重建证据：桌面五视图 + 选中态截图、手机两视图整页、五视图 SVG 导出 + 选中态导出 + CSV 样例 + 导出渲染图 + identify.txt。

用法（包根，需 Playwright Chromium）：python tests/capture_evidence.py
"""
from __future__ import annotations

import subprocess
import sys
import time
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
EVID = ROOT / "evidence"
URL = (ROOT / "reference" / "index.html").as_uri()
VIEWS = ["network", "load", "flow", "tide", "stress"]


def wait_idle(page):
    page.wait_for_selector('body[data-animating="false"]', state="attached", timeout=9000)


def open_app(ctx):
    page = ctx.new_page()
    errs = []
    page.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
    page.on("pageerror", lambda e: errs.append(str(e)))
    page.goto(URL)
    page.wait_for_selector('body[data-ready="true"]', state="attached", timeout=15000)
    page.wait_for_timeout(350)
    return page, errs


def main() -> int:
    EVID.mkdir(exist_ok=True)
    t0 = time.time()
    with sync_playwright() as p:
        b = p.chromium.launch(headless=True)
        # ---- 桌面 ----
        ctx = b.new_context(viewport={"width": 1440, "height": 960}, offline=True, accept_downloads=True)
        page, errs = open_app(ctx)
        for v in VIEWS:
            page.locator(f'[data-testid="view-tab"][data-view="{v}"]').click()
            wait_idle(page)
            page.wait_for_timeout(160)
            page.screenshot(path=str(EVID / f"desktop-{v}.png"), full_page=False)
        # 选中态
        page.locator('[data-testid="view-tab"][data-view="network"]').click()
        wait_idle(page)
        page.locator('#mark-layer [data-slot="L8-01"]').click(force=True)
        wait_idle(page)
        page.wait_for_timeout(160)
        page.screenshot(path=str(EVID / "desktop-selected.png"), full_page=False)
        # 导出：五视图（08–10）
        page.locator('[data-testid="clear-selection"]').click()
        wait_idle(page)
        for v in VIEWS:
            page.locator(f'[data-testid="view-tab"][data-view="{v}"]').click()
            wait_idle(page)
            with page.expect_download() as dl:
                page.locator('[data-testid="export-svg"]').click()
            d = dl.value
            assert d.suggested_filename == f"lancheng-pulse-2026-{v}-s5.svg", d.suggested_filename
            d.save_as(str(EVID / f"export-{v}-s5.svg"))
        # 选中态导出
        page.locator('[data-testid="view-tab"][data-view="network"]').click()
        wait_idle(page)
        page.locator('#mark-layer [data-slot="L8-01"]').click(force=True)
        wait_idle(page)
        with page.expect_download() as dl:
            page.locator('[data-testid="export-svg"]').click()
        d = dl.value
        assert d.suggested_filename == "lancheng-pulse-2026-network-s5.svg"
        d.save_as(str(EVID / "export-network-selected.svg"))
        # CSV 样例
        with page.expect_download() as dl:
            page.locator('[data-testid="export-csv"]').click()
        d = dl.value
        assert d.suggested_filename == "lancheng-pulse-2026-stations.csv"
        d.save_as(str(EVID / "export-sample.csv"))
        assert not errs, errs
        ctx.close()
        # ---- 导出海报独立渲染 ----
        ctx2 = b.new_context(viewport={"width": 1200, "height": 840}, offline=True)
        p2 = ctx2.new_page()
        e2 = []
        p2.on("console", lambda m: e2.append(m.text) if m.type == "error" else None)
        p2.on("pageerror", lambda e: e2.append(str(e)))
        p2.goto((EVID / "export-network-s5.svg").as_uri())
        p2.wait_for_timeout(350)
        p2.screenshot(path=str(EVID / "export-network-render.png"), full_page=False)
        assert not e2, e2
        ctx2.close()
        # ---- 手机整页 ----
        ctx3 = b.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True, device_scale_factor=2, offline=True)
        p3, e3 = open_app(ctx3)
        p3.screenshot(path=str(EVID / "mobile-network-full.png"), full_page=True)
        p3.locator('[data-testid="view-tab"][data-view="load"]').tap()
        wait_idle(p3)
        p3.wait_for_timeout(160)
        p3.screenshot(path=str(EVID / "mobile-load-full.png"), full_page=True)
        assert not e3, e3
        ctx3.close()
        b.close()
    # identify.txt
    r = subprocess.run([sys.executable, str(ROOT / "identify.py")], cwd=str(ROOT), capture_output=True, text=True, encoding="utf-8")
    assert r.returncode == 0, r.stderr
    (EVID / "identify.txt").write_text(r.stdout, encoding="utf-8", newline="\n")
    print(f"captured evidence in {time.time() - t0:.1f}s: 6 desktop + 2 mobile + 6 svg + 1 csv + 1 render + identify.txt")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
