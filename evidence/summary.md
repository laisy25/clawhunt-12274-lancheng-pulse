# 交付摘要 · 岚城脉搏 / 2026 线网运行图鉴（ClawHunt #12274）

> **一句话**：为虚构的「岚城轨交」交一道专家级「图表切换过渡」题——8 条线 × 12 站序 = **96 个站席**（80 站 / 16 换乘站）在 **12 个时段**里于**线网图 / 断面负荷 / 通勤冲积 / 潮汐差 / 满载榜**五种视图间连续变形（600/420/260ms、可打断、可播放一天、可导出 SVG/CSV），附 37 条是/否 rubric、独立 oracle 与 42 项离线验收。
>
> 仓库：https://github.com/laisy25/clawhunt-12274-lancheng-pulse （public，MIT）
> 题号：ClawHunt #12274 ｜ 场景：图表切换过渡 ｜ 难度：专家 ｜ 预算 $113 ｜ 交付形式：一单交一道题（四部分同仓）

## 1. 四部分与规模

| 部分 | 文件 | 规模 |
| --- | --- | --- |
| 1 原始需求 | `brief.md` | R1 五视图 + 口径；R2 过渡/播放/选中/键盘/深链/减少动态；R3 导出/复制/手机/无障碍/严格 CSP；§4 可自动核对契约 + 不做清单 |
| 2 输入素材 | `input/` | `stations.csv` 96 行；`hourly.csv` 1,152 行；`network.json`；`destinations.json`；`slots.csv`；`meta.json`；`generate.py`（`--check` 逐字节）；`tokens.json`；`design-notes.md`；1440×960 / 390×844 参考图；`make_design.py`（`--check`） |
| 3 参考成品 | `reference/` | `index.html`、`styles.css`、`data.js`、`engine.js`、`app.js`；零构建/零网络/零第三方；`file://` 直开；96 标记 + 96 飘带 + 96 支杆 |
| 4 验收 rubric | `rubric.md` | 37 条（V8 / F12 / Q10 / S7）+ 每条反例 + 5 条验收对照 + P0 + 9 组边界；`tests/test_story.py` 42 项；`tests/oracle.py` 独立复算 |

## 2. 选题与去重

- **主题**：城市轨道交通线网「典型工作日」一日运行图鉴（换乘 / 断面负荷 / 通勤去向 / 潮汐差 / 满载榜）。
- **视图家族**：线网图（map）+ 热力矩阵 + 冲积/桑基 + 双向柱 + 点图/支杆；与同批 **#12275 窑火**（树图/流带/时间轴/山脊/箱线）、**#12277 潮汐**（年轮/折线/日历/区间/气泡）、**#12278 票房**（横条/折线/堆叠/气泡/名次）**均不重叠**。
- **视觉**：站牌式 / 瑞士交通海报——信号黄 `#FFD447` + 墨黑 `#111418` + 冷灰 `#ECEDE8` + 白卡黑边 + 8 条线路色；与青花瓷白/暖米纸/近黑影院三种视觉可辨。
- **去重实测**（`evidence/cross-check.txt`）：与 #12278 / #12277 / #12275 逐文件比对 **0 个逐字节相同**；视图标签交集为空；主题专属词不重叠。

## 3. 关键事实（全部由原始数据实时算出，oracle 独立复算）

- 全日进站 **1,428,916**；08–10 **281,443**（峰值）；18–20 **256,141**（次高）。
- 最高负荷 **128%**：**梧桐巷（L5-05）/ 石鼓（L7-08）并列**（08–10）。
- 边界：`L1-03 99%`（85–99 档）、`L3-06 100%` 与 `L4-08 101%`（100–109 档）、`L6-10 120%` 与 128%（≥120 档）；08–10 ≥100% 共 20 席、18–20 共 16 席。
- 08–10 净进站：**云栖里 +5,788** / **金融城 −5,894**；18–20 镜像：金融城 +4,130 / 云栖里 −3,275；全线净进站 +51,922 / +486。
- 通勤客流：全日 992,033；08–10 194,996（大学城 35,448 最多；金桂线 30,130 线路最多）；18–20 178,041（科创园 32,698；金桂线 29,488）。
- 金桂线（L2）全日进站第 1：199,121；早高峰净进站 +3,680；均负荷 65%；峰值站席 会展湾（L2-12）105%；最忙站席 金融城（L2-08）31,504；主去向 科创园 37,361。

## 4. 测试与实跑

- **42 项** = 11 项题包/数据/文档 + 31 项离线 Playwright；`tests.txt`：**42 passed**；fresh clone：**42 passed**（见 `fresh-clone.txt` 与 `tests.txt`）。
- 动画/播放/打断/中帧用 Playwright Clock（虚拟时钟）验证：600ms 视图 / 420ms 时段 / 260ms 选中，`easeOutCubic`（`e=1−(1−t)³`，150ms≈0.578 实测落在 0.42–0.68）；打断从当前插值帧重入；20 组有序两两切换落到 oracle；收束后无残留 rAF。
- 几何独立复算：`tests/oracle.py` 重写五视图布局；150 组（5 视图 × 3 时段 × 5 种选中/聚焦 × 桌面/紧凑）与页面逐字段对账，误差 ≤0.06px。
- 数据/文本：六 KPI、60 条看点、8 线路档案、4 站席档案、CSV 逐字节、数据表 96×15 逐格、SVG 导出 6 份（五视图 + 选中态）均与 oracle 一致。
- 环境：Windows 11 + Python 3.14.0 + pytest 9.2.0 + Playwright 1.62.0（Chromium 151）+ Pillow 12.1.1；未跑 Linux/macOS、Firefox/WebKit、真机、读屏器、Docker、云 CI（如实声明，不伪造）。

## 5. 证据索引（`evidence/`）

| 文件 | 内容 |
| --- | --- |
| `tests.txt`、`fresh-clone.txt`、`repro.txt` | 实跑输出、fresh clone、复跑说明 |
| `oracle.txt` | 独立复算全文（口径/KPI/边界/线路档案/60 看点/档案/CSV 样例/几何抽检） |
| `identify.txt`、`cross-check.txt` | 选题指纹；与同批题包 0 相同 |
| `desktop-{network,load,flow,tide,stress}.png`、`desktop-selected.png` | 1440×960 五视图 + 选中态 |
| `mobile-network-full.png`、`mobile-load-full.png` | 390×844 整页（DPR2） |
| `export-{network,load,flow,tide,stress}-s5.svg`、`export-network-selected.svg` | 1200×840 自包含导出 |
| `export-sample.csv`、`export-network-render.png` | CSV 样例；导出 SVG 独立渲染 |
| `MANIFEST.sha256` | 除 `.git`/缓存/`tests.txt`/`fresh-clone.txt`/自身外全部文件的 SHA-256（`manifest.py --check`） |

## 6. 范围与限制

- 无真实数据/后端/数据库/账号/多用户/爬虫/实时接口；全虚构合成，MIT 覆盖 AI 训练、评测与改写（详见 `LICENSE`、`SOURCES.md`）。
- 参考成品零第三方依赖、零外链、严格 CSP；`data.js` 只含原始字段；设计稿由 `make_design.py` 从默认态重建（`--check` 逐字节）。
- 未验证范围已如实声明：自动断言只驱动 Chromium；Linux/macOS、Firefox/WebKit、真机、读屏器未跑；不要求 Docker/CI。
