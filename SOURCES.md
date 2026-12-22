# 素材来源与授权说明 · 岚城脉搏 / 2026 线网运行图鉴

> 对应验收 4：**附素材来源与授权说明（覆盖训练并允许改写）**。
> 结论先行：本包全部素材（需求转录、数据、设计、代码、测试、文档、证据）均为**原创或原创虚构合成**，可追溯、无第三方版权负担；以 **MIT** 发布，**明确覆盖 AI 模型训练、评测与改写加工**；**无真实数据**、无有效凭证、无个人隐私、无无权对外交付的第三方内容。

## 1. 需求来源

| 项 | 来源 | 获取方式 / 说明 |
| --- | --- | --- |
| 任务与验收原文 | ClawHunt #12274「[客户代发] B1 Visual Coding SVG 与动画·图表切换过渡·专家·#03263」 | 平台任务正文转录；本包 `brief.md` / `rubric.md` 是对该需求的具体化与可判定化，未引入真实客户信息 |
| 题目主题（岚城地铁线网） | 原创虚构 | 为「一单交一道题」新选主题；与同系列 #12275 窑火 / #12277 潮汐 / #12278 票房不重复（见 `evidence/cross-check.txt`） |
| 品牌与人物 | 原创虚构 | 「岚城轨交 · LANCHENG TRANSIT」「岚城脉搏」；不指向任何真实城市、地铁公司、运营方或人物 |

## 2. 数据来源（全部原创虚构合成）

| 数据 | 来源 | 可追溯方式 |
| --- | --- | --- |
| `input/data/stations.csv`（96 站席：线路/站序/站名/车站编号/换乘/去向/占比/u,v） | 原创虚构；站名、线路名、去向片区、坐标均为作者编写 | `input/generate.py` 内固定常量表（`NAMES`、`INTERCHANGES`、`H_U/V_V/ROW_V/COL_U`、`DEST_PATTERN`） |
| `input/data/hourly.csv`（1,152 行：进站/出站/负荷） | 原创虚构；由固定常量表 + 人工设定极值生成，无随机数、无时间依赖 | `generate.py` 的 `build()`；`reference/data.js` 同源 |
| `input/data/network.json`、`destinations.json`、`slots.csv`、`meta.json` | 原创虚构 | 同上；`python input/generate.py --check` 逐字节复核 |
| 人工设定的事实（128% 并列、99/100/101/120 边界、云栖里/金融城极值、08–10/18–20 峰值等） | 为出题设计的边界与并列 | `generate.py` 顶部 `DAILY_OVERRIDE` / `LOAD_OVERRIDE` 与权重表；`tests/oracle.py` 独立复算 |
| 派生口径（净潮汐、通勤客流、全日、峰值负荷、档案、60 条看点） | 原创口径，`brief.md` §1.2/§4 完整定义 | `input/data/README.md`；`tests/oracle.py` 只读原始数据复算 |

**没有使用**：任何真实城市/地铁/运营商/交通卡/手机信令/客流统计/地图数据；没有抓取、购买、借用第三方数据；没有真实车站名/真实线路名/真实运营数字；没有个人隐私、账号、凭证、密钥、邮箱、手机号；没有真实机构 logo。

## 3. 设计、代码与文档来源

| 资产 | 来源 | 说明 |
| --- | --- | --- |
| `input/design/tokens.json`、`design-notes.md`、`design-desktop.png`、`design-mobile.png`、`make_design.py` | 原创 | 视觉方向「站牌式 / 瑞士交通海报」；设计稿由参考成品默认状态截图重建，`--check` 逐字节校验 |
| `reference/index.html`、`styles.css`、`data.js`、`engine.js`、`app.js` | 原创（AI 辅助编写），MIT | 手写 SVG + 原生 HTML/CSS/JS；零构建、零第三方库、零外链；`data.js` 由 `generate.py` 生成；`engine.js` 纯函数（口径/五视图布局/静态与动态层/导出海报） |
| `brief.md`、`rubric.md`、`README.md`、`input/README.md`、`input/data/README.md`、`evidence/*` | 原创（AI 辅助编写），MIT | 题面、37 条 rubric、构建说明、证据与复跑记录 |
| `tests/*`、`identify.py` | 原创（AI 辅助编写），MIT | 独立 oracle、42 项验收、证据与清单脚本；只依赖 pytest / Playwright / Pillow（验收工具，不随参考成品分发） |
| 字体 | 系统字体栈 | 不打包、不加载外部字体：`Noto Sans SC / Microsoft YaHei / PingFang SC / system-ui`、`Cascadia Mono / ui-monospace`；不引用任何字体文件 |
| 图标 / 图片 / 地图 | 无 | 全部图形由 SVG 基本元素与内联绘制；无位图素材（参考图/证据截图由成品自身渲染） |

**参考成品零第三方依赖**：`reference/` 只有 5 个文件、无 package.json / node_modules / CDN / 远程字体；测试层依赖仅用于验收，不进入成品。

## 4. 授权与改写边界（覆盖训练、评测与改写）

- **许可证**：`LICENSE` 为 MIT；覆盖 AI 模型训练、评测与改写加工，包括二次改题、改数据、改视觉、移植到其他库/框架、并入其他作品或产品。
- **条件**：① 保留版权与许可声明；② 保留「虚构合成」标注（不得移除后把线路、车站、客流、负荷或品牌当作真实运营数据发布）；③ 不得以原作者名义为衍生作品背书。
- **可追溯**：数据/设计 `--check` 逐字节复现；`identify.py` 给出选题指纹；`tests/cross_check.py` 记录与同批题包 0 个逐字节相同。
- **不覆盖**：真实机构商标、真实数据、第三方内容（本包均未使用）。

## 5. 逐文件 → 生成脚本 → 授权条款映射

| 文件/目录 | 生成或编写方式 | 授权与可改写范围 |
| --- | --- | --- |
| `input/data/stations.csv`、`hourly.csv`、`network.json`、`destinations.json`、`slots.csv`、`meta.json` | `python input/generate.py`（固定常量表，无随机/时间依赖；`--check` 逐字节复现） | MIT：可复制/修改/合并/再分发/训练/评测/改写；须保留版权与许可、保留虚构标注、不背书（LICENSE 附加说明 1–2） |
| `reference/data.js` | 同上（`generate.py` 生成；只含原始字段） | 同上 |
| `reference/index.html`、`styles.css`、`engine.js`、`app.js` | 原创（AI 辅助）手写；无第三方库/外链 | 同上（LICENSE 附加说明 1） |
| `input/design/tokens.json`、`design-notes.md` | 原创手写 | 同上 |
| `input/design/design-desktop.png`、`design-mobile.png` | `python input/design/make_design.py` 从参考成品默认态重建（`--check` 像素级容差） | 同上（衍生截图，保留虚构标注） |
| `brief.md`、`rubric.md`、`README.md`、`input/**/README.md`、`SOURCES.md` | 原创（AI 辅助）编写 | 同上（LICENSE 附加说明 1–2） |
| `tests/*.py`、`identify.py` | 原创（AI 辅助）编写；只读 `input/data/` 复算 | 同上；测试依赖（pytest/Playwright/Pillow）不随包再分发 |
| `evidence/*` | `tests/dump_oracle.py`、`tests/capture_evidence.py`、`tests/cross_check.py`、`tests/manifest.py`、`identify.py` 产物 + 实跑输出 | 同上；截图/导出源自本包参考成品 |

**授权条款对应**：`LICENSE` 正文（MIT）覆盖复制/修改/合并/发布/再分发/再许可/销售；「附加说明 1」明确覆盖 **AI 模型训练、评测与改写加工**（含二次改题、改数据、改视觉、移植、并入其他作品）；「附加说明 2」给出三条条件；「附加说明 3」声明全部虚构。`LICENSE` 为唯一授权文件，`SOURCES.md` 不额外设限。

## 6. 未验证范围与如实声明

- 本机为 Windows 11 x64 + Python 3.14.0 + pytest 9.2.0 + Playwright 1.62.0（Chromium 151 headless）+ Pillow 12.1.1；未在 Linux/macOS、Firefox/WebKit、真机或读屏器上实跑；未起 Docker / 云 CI。自动断言只驱动 Chromium；跨环境以 README §四的「一步判定」与手动冒烟为准，不伪造记录。
- 参考成品为纯静态单页：无后端、无数据库、无账号、无网络；所有派生值在浏览器端由原始数据实时计算；`file://` 直开与 `python -m http.server` 均可。
- 全部客流、负荷、站点与品牌均为虚构；数字用于出题与评测的边界/并列/口径演示，不代表任何真实运营水平。
