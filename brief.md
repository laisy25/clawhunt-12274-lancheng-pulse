# 原始需求 · 岚城脉搏 / 2026 线网运行图鉴

> **题目类型**：Visual Coding 创意编程（SVG 与动画）· 场景：图表切换过渡 · 难度：专家
> **客户（虚构）**：岚城轨交 · LANCHENG TRANSIT（品牌与全部数据均为虚构合成，仅用于出题与评测）
> **交付物**：一个**离线单页数据故事**（手写 SVG + 原生 HTML/CSS/JS，零构建、零网络、零第三方库）+ 一份构建说明。
> **输入素材**：`input/data/`（原始数据与口径）、`input/design/`（设计 token、设计说明、目标参考图）。
> **参考成品**：`reference/`（离线单页：五视图 + 交互 + 导出；可直接在 Chromium 打开对照）。
> **验收**：`rubric.md`（37 条是/否判定）+ `tests/test_story.py`（42 项离线验收）+ `tests/oracle.py`（独立复算）。

本需求按「真实委托的三轮演进」写给做题者：**R1 先把五张图看对，R2 把切换做成连续的，R3 把它变成能带走、能上手机、能被读屏的成品**。
每一轮都在真实项目里发生过；难度来自跨视图的同一批标记、口径边界与交互收口，不靠堆页面。

---

## 一、原始需求（R1–R3）

## R1 · 五视图与口径（先看对）

### 1.1 背景

岚城轨交要在 2026 年度运营公报里放一页**典型工作日**的线网数据故事，受众是普通乘客 + 交通爱好者 + 媒体。
数据组给了三份原始文件：96 个「站席」的客流（`hourly.csv`，96 × 12 时段）、站席与去向（`stations.csv`）、线网几何与换乘（`network.json`）。
公关部的要求只有一句：**「同一批站席，换五种看法，别翻页。」** 也就是说，读者切换视图时，应该看到同一批 96 个标记连续变形，而不是五张互不相干的图轮流出现。

### 1.2 数据与口径（必须逐条实现）

- **站席**：1 个「线路 × 站序」= 1 席；8 条线 × 12 站序 = **96 席**。换乘站两条线各计一席，故 **96 席 = 80 座车站**（其中 16 座为两线换乘站，各出现 2 席、共 32 席；普通站 64 席）。
- **时段**：12 个两小时段 `00–02, 02–04, 04–06, 06–08, 08–10, 10–12, 12–14, 14–16, 16–18, 18–20, 20–22, 22–24`（第 1–12 时段），默认 **第 5 时段 08–10**。
- **进站 / 出站**：`boardings` / `alightings`，单位「人次/时段」，均为正整数。
- **净潮汐** `net = boardings − alightings`；正 = 净进站（居住向），负 = 净出站（就业向）。数据保证 96 × 12 个 `net` 均不为 0。
- **站台负荷率** `load`：原始字段（%），含义「该站台该时段进站量 ÷ 设计通过能力」；阈值：`<70` 舒适、`70–84` 偏松、`85–99` 接近饱和、`≥100` 超载。
- **通勤客流**：每站席按「主去向」归并的客流，`flow(slot) = round_half_up(boardings(slot) × dest_share / 100)`；`dest_share` 为整数百分比（55–85），每站一个 `dest`（8 个去向片区之一）。
- **全日** = 12 个时段求和；`flow_total` = 12 个时段 `flow` 之和（逐时段四舍五入后求和，不是先求和再乘占比）。
- **峰值负荷** = 该席 12 个时段 `load` 的最大值；并列取最早时段。
- **早高峰 / 晚高峰**：早高峰 = 全网 12 时段中进站总量最大的时段（本数据为 08–10）；晚高峰 = 18–24 中进站总量最大的时段（本数据为 18–20）。
- **最大卧城** = 早高峰 `net` 最大的站席；**最大就业核** = 早高峰 `net` 最小的站席；两者按站席计（换乘站两线分列）。
- **并列与并列次序**：站席排序先按主键（负荷降序 / 进站降序），同值按站席号 `L1-01 … L8-12` 升序。
- **四个 KPI 的并列写法**：最高负荷若多席并列，名称用 ` / ` 连接并加「并列」；其余 KPI 取排序后的第一席。

### 1.3 六张 KPI 卡（固定文案与格式）

| KPI | 主值 | 副文案 |
| --- | --- | --- |
| 全日进站 | `1,428,916` | `8 线 · 96 站席 · 16 换乘站` |
| 早高峰峰值 | `08–10` | `进站 281,443 人次 · 全天峰值` |
| 晚高峰峰值 | `18–20` | `进站 256,141 人次 · 次高` |
| 最高负荷 · 峰值站席 | `128%` | `梧桐巷 / 石鼓 并列 · 08–10` |
| 最大卧城 · 早高峰净进站 | `云栖里` | `早高峰净进站 +5,788 · 黛瓦线` |
| 最大就业核 · 早高峰净进站 | `金融城` | `早高峰净进站 -5,894 · 金桂线` |

> 以上数字是固定数据事实，**必须由原始数据实时算出**（不允许写死在页面里）；`tests/oracle.py` 会独立复算。

### 1.4 五种视图（同一批 96 个站席）

默认视图 `network`。每个站席在五种视图里都存在，并且是**同一个 DOM 元素**（同一批 96 枚 `<path>` 只改几何与样式，不重建）。

1. **线网图 `network`**（线网图）
   - 8 条线：4 条东西向（L1 赤霞、L2 金桂、L3 松风、L4 沧浪，依次在上→下 4 行）与 4 条南北向（L5 暮山、L6 绯樱、L7 潮生、L8 黛瓦，依次在左→右 4 列）；16 个十字交点为换乘站。
   - 每个站席按 `stations.csv` 的 `u, v`（0–1 归一化）映射到地图框：`x = x0 + u·(x1−x0)`、`y = y0 + v·(y1−y0)`。
   - 非换乘站：一枚圆点，半径 `r = rMin + (rMax−rMin)·√(b/bmax)`，`b` = 当前时段该席进站，`bmax` = 当前时段 96 席进站最大值；桌面 `rMin=5.2, rMax=10.5`（紧凑 `3.6, 6.4`）。圆心 = 站席坐标；颜色 = 线路色。
   - 换乘站：同一坐标放两枚小圆点，H 线那枚在 `x−icDx`、V 线那枚在 `x+icDx`（桌面 `icDx=8.2`、`icMin=4.6`、`icMax=7.4`；紧凑 `5.0`、`3.0`、`4.8`）；背后画白底墨边胶囊（桌面 36×24、圆角 12；紧凑 24×17、圆角 8.5），形成「换乘胶囊」。两席各按自己的进站量算半径，各自着色。
   - 桌面显示 16 个换乘站名（在胶囊上方或下方，带白色描边底）、8 条线的线标（H 线在右端，V 线在底端）、说明文字；紧凑模式隐藏换乘站名与线标（由 HTML 图例承担）。
   - 地图框占图表：桌面 `x0=0.09W, x1=0.82W, y0=0.10H, y1=0.86H`；紧凑 `x0=0.045W, x1=0.955W, y0=0.07H, y1=0.84H`。

2. **断面负荷 `load`**（热力矩阵）
   - 8 行 × 12 列：行 = L1→L8，列 = 站序 01→12；每个站席是一枚圆角格，格内写当前时段 `load` 的整数值（桌面；紧凑隐藏数字）。
   - 6 档色：`<70 #E8F0E2`、`70–84 #F5E39B`、`85–99 #F7C05A`、`100–109 #E4572E`、`110–119 #C62828`、`≥120 #8E1418`；后三档格内数字用白色 `#FFFFFF`，前三档用墨色 `#111418`。
   - 行首：线色点 + `L1 赤霞线`；列底：`01…12`；顶部 6 档图例；桌面行右显示「均 x% · 峰 y%」（该线 12 席当前时段的算术平均，四舍五入，与最大值）。
   - 网格常量：桌面 `x0=0.135W, x1=W−0.13W, y0=0.14H, y1=H−0.115H, gap=4, rowGap=11`；紧凑 `x0=0.155W, x1=W−6, y0=0.11H, y1=H−38, gap=2, rowGap=4`；`cellW=(x1−x0−11·gap)/12`、`cellH=(y1−y0−7·rowGap)/8`；格圆角桌面 7 / 紧凑 4。
   - 必须可判定：08–10 的 `99%（L1-03）` 落在 `85–99` 档、`100%（L3-06）` 与 `101%（L4-08）` 落在 `100–109` 档、`120%（L6-10）` 与 `128%（L5-05、L7-08）` 落在 `≥120` 档；08–10 共 20 席 ≥100%，18–20 共 16 席。

3. **通勤冲积 `flow`**（冲积 / 桑基）
   - 左 = 8 条线路（每条线一个来源块，块内 12 块令牌按站序自上而下堆叠）；右 = 8 个去向片区（D1 中央商务区、D2 科创园、D3 大学城、D4 会展湾、D5 老城厢、D6 港区、D7 医谷、D8 文创园）；96 站席 = 96 条曲面飘带（从左侧令牌连到右侧去向块），带宽 = `flow(slot)`。
   - 堆叠算法：可用高 `avail = y1−y0`（桌面 `y0=0.115H, y1=0.94H`；紧凑 `0.095H, H−26`）；令牌最小高 `minH`（桌面 1.4 / 紧凑 1.0）、同线内间距 `innerGap`（1.0 / 0.5）、块间距 `blockGap`（11 / 5）；`rem = avail − 96·minH − 88·innerGap − 7·blockGap`；`h_i = minH + flow_i / Σflow · rem`。左右两侧使用同一组 `h_i`，故左右总高都恰为 `avail`。
   - 令牌画在左侧：`x=lx, w=tw`（桌面 `lx=0.125W, tw=14`；紧凑 `0.155W, 8`），高 = `h_i`，圆角 ≤2.2；颜色 = 线路色。飘带：从 `x0=lx+tw`（宽 `h_i`，顶 `left.y`）到 `x1=rx`（宽 `h_i`，顶 `right.y`）；桌面 `rx=0.85W`，紧凑 `rx=W−40`；用两条三次贝塞尔（控制点在 0.46 处）连上、下沿。
   - 右侧 8 个去向块按 D1→D8 自上而下排；块高 = 该去向 12 个时段内所有站席的 `flow` 之和？——不，是**当前时段**该去向所有站席 `flow` 之和（与左侧同高）。每个去向块旁写名称与当前时段合计；左侧块旁写 `1 赤霞线` 等线名。桌面再写「来源 · 8 条线路（每席一块令牌）」「去向 · 8 个片区」与底部口径说明。
   - 必须可判定：08–10 通勤客流 194,996 人次；去向 大学城 最多 35,448；金桂线 线路最多 30,130；所有飘带 `value` 之和 = 该时段 `flowTotal`；18–20 时 178,041 / 科创园 32,698 / 金桂线 29,488。

4. **潮汐差 `tide`**（双向柱）
   - 96 根柱，按 8 条线分 8 组（每组 12 根，按站序），零轴水平居中；柱高 = `|net| · scale`，`scale = half / 6000`，`half = (y1−y0)/2`，纵轴**全天固定 ±6,000**（步长 2,000，刻度 `+6,000, +4,000, +2,000, 0, -2,000, -4,000, -6,000`）。
   - 正 `net`：柱底贴基线、向上；负 `net`：柱顶贴基线、向下；最小高 2px。柱色 = 线路色；圆角 ≤2.2。
   - 常量：桌面 `x0=0.075W, x1=0.96W, y0=0.16H, y1=0.88H, blockGap=14, barGap=2`；紧凑 `x0=0.135W, x1=0.97W, y0=0.155H, y1=0.855H, blockGap=5, barGap=1`；`blockW=(x1−x0−7·blockGap)/8`、`barW=(blockW−11·barGap)/12`。
   - 基线、刻度、虚线网格、方向注记（`▲ 净进站 · 居住向` / `▼ 净出站 · 就业向`）、8 个线标（桌面线色点 + `1 赤霞线`，紧凑只写 `L1`…`L8`）。
   - 必须可判定：08–10 云栖里 +5,788 为最高净进站、金融城 −5,894 为最低；18–20 镜像（金融城 +4,130、云栖里 −3,275）；18–20 全线净进站 +486。

5. **满载榜 `stress`**（点图 + 支杆）
   - 两栏：左栏 L1–L4、右栏 L5–L8；每栏 4 行（= 线路），每行 12 席按**当前时段负荷降序**（同值按站席号升序）自上而下排列。
   - 每个站席：一枚圆点 + 一条从本栏左界到圆心的细支杆；`x = colX0 + (load−30)/100·(colX1−colX0)`（定义域 30–130）；点的 y 为该行内的名次槽位。圆点半径 = `clamp(laneStep×0.44, 2.1, 3.5)`。
   - 常量：桌面 `colA=[0.035W, 0.5W−0.028W]`、`colB=[0.5W+0.028W, 0.965W]`、`y0=0.105H, y1=0.88H, blockGap=8`；紧凑 `colA=[0.09W, 0.43W]`、`colB=[0.57W, 0.91W]`、`y0=0.085H, y1=0.90H, blockGap=4`；`blockH=(y1−y0−3·blockGap)/4`、`laneStep=(blockH−18)/12`。
   - 参考线：80%（灰 `#5B6470`）、100%（红 `#C62828`）、120%（深红 `#8E1418`）三条竖虚线贯穿两栏；底部刻度 40/60/80/100/120；行首写线名（紧凑 `L1 赤霞`）；行右写「均 x% · 峰 y%」（紧凑只写「峰 y%」）。
   - 必须可判定：08–10 每线降序；L5-05 与 L7-08 的 128% 在最右；18–20 时南浦（L4-12，110%）成为 L4 行首。

### 1.5 右栏与数据表

- **档案卡**（`站席档案` / `线路档案`）：默认显示**全日进站第 1 的线路**（金桂线 L2）的线路档案（7 行：全日进站、早高峰净进站、全日平均负荷、峰值站席、最忙站席、主去向、换乘站数）；点图例聚焦某线 → 显示该线档案；点标记选中站席 → 显示站席档案（当前时段、进站、出站、净潮汐、站台负荷、主去向、全日进站、全日峰值负荷；换乘站再加「同站换乘」行），并出现「清除选择」按钮。
- **看点**（`[data-testid="insight"]`）：每个「视图 × 时段」一条，**必须与 `tests/oracle.py` 的文案逐字一致**（格式见 §4.6）。
- **读图与口径**：静态 5 条（站席、负荷率、净潮汐、通勤客流、复算声明）。
- **带走这一页**：导出当前视图 SVG、导出数据 CSV、复制链接。
- **数据表**：默认折叠；展开后 15 列 × 96 行（站席 / 线路 / 站序 / 站名 / 车站编号 / 换乘 / 主去向 / 去向占比 / 全日进站 / 全日出站 / 08–10 进站 / 18–20 进站 / 峰值负荷 / 08–10 净进站 / 全日通勤客流）；桌面可横向滚动，手机在卡片内横滚。

---

## R2 · 连续切换与交互收口（把它做成「像换乘，不像翻页」）

### 2.1 同一批 96 枚标记

- 页面只创建 96 个 `[data-testid="mark"]` 的 `<path>`（另有 96 条飘带 `[data-testid="ribbon"]`、96 根支杆 `[data-testid="stem"]`，均只在对应视图可见）。
- 任何视图/时段/选中变化，只更新这些元素的几何与属性，**不得重建节点**。
- 标记在每个视图的形状都是圆角矩形/圆（`d` 由 `markPath(x,y,w,h,r)` 生成）；视图切换时 `x/y/w/h/r` 从当前帧插值到目标帧，`fill` 直接切到目标视图语义（线网/冲积/潮汐/满载榜 = 线路色；负荷 = 六档热力色）。

### 2.2 动效与可打断

- 时长：**视图 600ms、时段 420ms、选中/聚焦 260ms**；缓动统一 `easeOutCubic`：`e = 1 − (1 − t)³`。
- 过渡期间：`body[data-animating="true"]`，`body[data-anim-t]` 暴露当前缓动进度（0→1，收束后为 1）；`[data-testid="static-<view>"]` 的 `opacity` 线性跟随 `e`（目标视图 `e`，旧视图 `1−e`），动态层 `#dyn-layer` 同步淡入。
- **打断**：在过渡中再次切换，必须从**当前插值帧**继续（不跳回起点、不从头再来）；连续快速切换以最后一次状态为目标；收束后无残留 `requestAnimationFrame`（再等 1s 几何不变）。
- 播放：`▶ 播放一天` / `⏸ 暂停`；1× = 1400ms/时段、2× = 700、0.5× = 2800；从当前时段逐次 +1，**12→1 循环**；手动改时段/切视图/选中会重置节拍；暂停即停；`prefers-reduced-motion: reduce` 时所有过渡瞬时到位，播放固定 1200ms/时段。

### 2.3 选中、聚焦与提示

- **选中**：点击标记 → `selected = 该站席`、`line = 该线`；再点同一标记 → 取消选中但保留线路聚焦；点「清除选择」或 `Esc` → 两者都清。
- **线路聚焦**：点击图例 → 聚焦该线（再点取消）；聚焦他线时清除不属于该线的选中；点标记会把聚焦切到该线；图例 `aria-pressed` 同步。
- **压暗规则**（必须可判定）：
  - 有选中时：选中席与同站另一席 `opacity=1`；同线其余 `0.52`；他线 `0.22`。选中席描边墨色 2.6px；换乘伙伴席描边 1.5–1.6px。
  - 仅有线路聚焦时：聚焦线 `1`，他线 `0.22`。
  - 冲积飘带：默认 `0.44`；仅聚焦：聚焦线 `0.70`、他线 `0.09`；有选中：选中飘带 `0.94` + 墨边 0.9px、同线其余 `0.42`、他线 `0.10`。
  - 满载榜支杆：默认 `0.34`；聚焦 `0.55 / 0.09`；选中 `0.95 / 0.42 / 0.10`。
  - 选中优先于聚焦（两者同时存在时按选中规则）。
- **tooltip**：悬停任一标记显示（`role="tooltip"`）：站名 · 线名 · 站序（换乘站加「换乘站」）、时段、进站、出站、净潮汐、站台负荷、主去向与占比；移出即隐藏。
- **站席/线路档案**：与选中/聚焦联动；换乘站选中时档案含「同站换乘：`L5 暮山线（L5-03）`」行；清除后回落到默认线路档案。

### 2.4 键盘与深链

- 视图 tablist：`←/→`（含 ↑/↓）循环、`Home/End`；`aria-selected` 与 `tabindex` 漫游；焦点跟随。
- 时段 radiogroup：`←/→` 循环、`Home/End`（1 / 12）；`aria-checked` 与 `tabindex` 漫游。
- 全局：`1–5` 切视图；`←/→` 换时段（1↔12 循环）；`Space`/`P` 播放暂停（焦点在按钮/下拉时不劫持 Space/输入）；`Esc` 清除选中与聚焦。
- 深链：`#view=<network|load|flow|tide|stress>&slot=<1-12>[&line=<L1..L8>][&seat=<站席号>]`；`replaceState` 写回（**不堆历史**）；`hashchange` 生效；非法值**逐项回退**（view→network、slot→5、line→空、seat→空）并写回规范 hash；无 hash 时默认 `#view=network&slot=5`。

---

## R3 · 带走、上手机、可访问（交付级）

### 3.1 导出

- **SVG 海报**（`导出当前视图 SVG`，文件名 `lancheng-pulse-2026-<view>-s<slot>.svg`）：1200×840，自包含；含标题/说明、看点一行、品牌与虚构声明、当前视图图表（与屏幕同一布局，桌面布局、1140×580 图表区）、8 线图例、来源与 MIT 行；选中态以墨边与点名写出。只允许 `svg/title/desc/rect/g/text/line/path/circle`；**禁止**脚本、图片、`foreignObject`、`href`、`url(`、内联样式。导出后可在浏览器独立打开渲染。
- **CSV**（`导出数据 CSV`，文件名 `lancheng-pulse-2026-stations.csv`）：UTF-8 BOM + CRLF + 全字段双引号；1 行表头 + 96 行 × 15 列：`slot_id,line,seq,station,station_id,interchange,dest,dest_share,total_boardings,total_alightings,am_boardings,pm_boardings,peak_load,net_am,flow_total`；**与当前状态无关**（始终整表）。
- **复制链接**：优先 `navigator.clipboard.writeText(location.href)`；被拒/不可用时回退 `textarea + document.execCommand('copy')`；再失败给明确失败提示（不抛错）。成功/失败都写入 toast 与 `[data-testid="link-status"]`。

### 3.2 响应式与手机

- 断点：≤1220（右栏 292）、≤1080（单栏、KPI 3 列、右栏两列）、≤860（主视觉纵向）、≤720（KPI 2 列；图表紧凑 **346×460**；时段 6×2；图例换行；表格卡内横滚；整页不得横向滚动）、≤390（再缩一号字）。
- 桌面 1440×960：KPI 一行 6 列；图表卡 + 右栏两列；图表 898×500 完整落在首屏内；无整页横滚。
- 手机 390×844：单栏；KPI 2 列 × 3 行；SVG 346×460；可触控选站席；`scrollWidth == innerWidth == 390`。
- 尺寸变化：瞬时重排（不播放补间），保留 view/slot/line/seat 与 hash；`data-ready` 不回到 false；不报错。

### 3.3 可访问性与工程质量

- 跳转链接「跳到图表」（`href="#chart-card"`）；`:focus-visible` 焦点环 2.5px `#D92D20`；所有按钮 `type="button"`；无正 `tabindex`。
- 语义：`tablist/tab`、`radiogroup/radio`、图例 `aria-pressed`、播放 `aria-pressed`、`#chart` 为 `role="img"` + `aria-labelledby`/`aria-describedby`；`#chart-desc` 随状态更新并包含当前看点与选中/聚焦；`aria-live` 至少 3 处（insight、live-status、link-status、toast、chart-desc 中任选）。
- 严格 CSP：`default-src 'none'; style-src 'self'; script-src 'self'; img-src 'self' data:; base-uri 'none'; form-action 'none'`；**不能有内联 `<style>` / 内联 `style=""` 属性 / 内联事件**。
- 离线：`file://` 直开；Network 仅 5 个本地文件（index.html / styles.css / data.js / engine.js / app.js）；零外部请求、零 console 报错。
- 零构建、零第三方库、零字体/图片/地图外链；`reference/data.js` 由 `input/generate.py` 生成，只放原始字段，不预置派生值。

---

## §4 可自动核对的契约（做题者必须对齐）

> 这一节是「验收方 / 测试」与做题者之间的接口合同；`tests/oracle.py` 按同一套常量独立实现。若你换实现方式，只要**渲染结果与数据属性**满足本节即可。

### 4.1 页面尺寸与断点

- `compact = chartWrap.clientWidth < 560`；`W = chartWrap.clientWidth`；`H = compact ? 460 : 500`；`#chart` 的 `width/height/viewBox` 与 `(W,H)` 同步；SVG 宽度自适应 100%。
- 桌面 1440×960 时 `W = 898, H = 500`；手机 390×844 时 `W = 346, H = 460`（由页面布局决定：`.page` 最大宽 1320、左右 padding 28；`.stage` 为 `1fr 318px` + 14px gap；图表卡左右 padding 16、边框 1.5；手机 `.page` padding 12、卡片 padding 9、边框 1.5 → 346）。
- 紧凑判定只在尺寸变化时重算；`resize` 防抖 70ms。

### 4.2 数据属性（每枚标记/飘带/支杆都必须带）

- 标记：`data-testid="mark"`、`data-slot="L1-01"`、`data-line="L1"`、`data-station="西溪里"`、`data-station-id="S01"`，以及 `data-x/y/w/h/r/cx/cy/opacity/fill/visible/selected/related`；真实 DOM 属性写 `d`（`markPath` 生成）、`fill`、`opacity`、`stroke`、`stroke-width`；`data-visible = opacity > 0.01`；`data-selected` 仅当前选中的那一席为 `true`；`data-related` 为「同站另一席」。
- 飘带：`data-testid="ribbon"`、`data-slot`、`data-line`、`data-dest`（D1…D8）、`data-value`（当前时段 `flow`）、`data-opacity`、`data-visible`（`opacity > 0.02`）；`d` 非空（flow 视图），起点 `M(x0,y0)` 满足 `x0 = lx+tw`、`y0 = 左令牌 y`；`L(x1,y1)` 满足 `x1 = rx`、`y1 = 右令牌 y + h`。
- 支杆：`data-testid="stem"`、`data-slot`、`data-line`、`data-load`、`data-opacity`、`data-visible`；`x1 = colX0`、`x2 = 圆点圆心 x`、`y1 = y2 = 圆心 y`。
- 其它稳定测试钩子：`[data-testid="view-tab"]`（`data-view`）、`[data-testid="slot-btn"]`（`data-slot`）、`[data-testid="legend-item"]`（`data-line`，仅 HTML 图例；SVG 热力档位图例用 `heat-legend-item`）、`[data-testid="play-toggle"]`、`[data-testid="speed-select"]`、`[data-testid="chart-title"]`、`[data-testid="view-eyebrow"]`、`[data-testid="view-subtitle"]`、`[data-testid="view-hint"]`、`[data-testid="insight"]`、`[data-testid="live-status"]`、`[data-testid="line-chip"]`、`[data-testid="chart-wrap"]`、`[data-testid="chart"]`、`[data-testid="chart-desc"]`、`[data-testid="tooltip"]`、`[data-testid="toast"]`、`[data-testid="link-status"]`、`[data-testid="kpi-{total,am,pm,load,dorm,work}"]` 与 `-sub`、`[data-testid="profile-title"]`、`[data-testid="profile-name"]`、`[data-testid="profile-badge"]`、`[data-testid="profile-list"]`（每行 `.profile-row[data-key]`，值节点 `[data-testid="profile-<key>"]`）、`[data-testid="clear-selection"]`、`[data-testid="export-svg"]`、`[data-testid="export-csv"]`、`[data-testid="copy-link"]`、`[data-testid="table-toggle"]`、`[data-testid="data-table"]`、`[data-testid="data-table-wrap"]`、`[data-testid="table-body"]`、`[data-testid="static-network|load|flow|tide|stress"]`、`[data-testid="dyn-network|load|flow|tide|stress"]`、`[data-testid="load-value"]`（`data-slot-id`，96 个）、`[data-testid="load-row-meta"]`（`data-line`，8 个）、`[data-testid="flow-line-label"]`（`data-line`，8 个）、`[data-testid="flow-dest-label"]`（`data-dest`，8 个）、`[data-testid="flow-dest-value"]`（`data-dest`，8 个）、`[data-testid="stress-meta"]`（`data-line`，8 个）、`[data-testid="stress-tick"]`（10 个）、`[data-testid="stress-ref"]`（`data-ref` = 80/100/120，共 6 条）、`[data-testid="tide-tick"]`（7 个）、`[data-testid="tide-line-label"]`（8 个）、`[data-testid="row-label"]`（`data-line`，8 个）、`[data-testid="seq-tick"]`（12 个）、`[data-testid="heat-legend-item"]`（6 个）、`[data-testid="ic-label"]`（16 个）、`[data-testid="line-badge"]`（8 个）、`[data-testid="mark-callout"]`（选中时 1 个）。
- body 数据集：`data-ready`、`data-view`、`data-slot`、`data-line`（聚焦线，空串为无）、`data-selected`（选中站席，空串为无）、`data-animating`、`data-anim-t`、`data-playing`。
- 图层顺序：静态层 → 飘带层 → 支杆层 → 标记层 → 动态层；静态/飘带/支杆/动态层 `pointer-events="none"`，仅标记接收指针事件。

### 4.3 视图几何常量（与 `input/design/tokens.json` 一致）

| 视图 | 常量（桌面；紧凑另列于括号） |
| --- | --- |
| 线网图 | 地图框 `x0=0.09W, x1=0.82W, y0=0.10H, y1=0.86H`（`0.045, 0.955, 0.07, 0.84`）；`u,v` 用 `stations.csv`；非换乘 `r=5.2+5.3√(b/bmax)`（`3.6+2.8√`）；换乘 `r=4.6+2.8√`、`dx=8.2`（`3.0+1.8√`、`dx=5.0`）；胶囊 36×24 / 24×17 |
| 断面负荷 | `x0=0.135W, x1=W−0.13W, y0=0.14H, y1=H−0.115H, gap=4, rowGap=11`（`0.155W, W−6, 0.11H, H−38, 2, 4`） |
| 通勤冲积 | `lx=0.125W, tw=14, rx=0.85W, y0=0.115H, y1=0.94H, minH=1.4, innerGap=1.0, blockGap=11`（`0.155W, 8, W−40, 0.095H, H−26, 1.0, 0.5, 5`） |
| 潮汐差 | `x0=0.075W, x1=0.96W, y0=0.16H, y1=0.88H, blockGap=14, barGap=2`，`axisMax=6000, step=2000`（`0.135W, 0.97W, 0.155H, 0.855H, 5, 1`） |
| 满载榜 | `colA=[0.035W, 0.5W−0.028W], colB=[0.5W+0.028W, 0.965W], y0=0.105H, y1=0.88H, blockGap=8`（`[0.09W, 0.43W], [0.57W, 0.91W], 0.085H, 0.90H, 4`）；定义域 30–130 |
| 导出 | 1200×840；图表区 1140×580，`translate(30,146)` |

### 4.4 视觉与文案

- 主色：墨 `#111418`、信号黄 `#FFD447`、朱红 `#D92D20`、冷灰底 `#ECEDE8`、白卡 `#FFFFFF`、地图底 `#F5F6F2`；8 条线路色见 `tokens.json`；热力 6 档见 §1.4。
- 标题：`<视图名> · <时段>`（如 `线网图 · 08–10`）；眉题 `视图 n / 5 · <视图名>`；页面主标题「岚城脉搏.」、副标题「2026 线网运行图鉴」。
- 文案标点：时段用短横线 `08–10`（U+2013）；中文全角标点；数字千分位；正负号用 ASCII `+`/`-`；「≥100%」用 `≥`。
- 文案由数据实时生成；`viewSubtitle` / `hint` / `live` / `chartDesc` / 档案 / 看点均随状态更新。

### 4.5 看点文案格式（必须逐字一致）

- `network`：`{时段} 全线进站 {进站总量} 人次；{进站最高线名}以 {线进站} 人次居首；最忙站席 {站名}（{站席号}）{进站} 人次。`
- `load`：`{时段} 最高负荷 {max}%：{站名}（{站席号}）[、{站名}（{站席号}）…][并列]；≥100% 共 {n} 席；最低 {min}%。`（并列时在末尾加「并列」，中间用顿号）
- `flow`：`{时段} 通勤客流 {总} 人次；去向 {去向名} 最多（{值} 人次）；{线名} 线路最多（{值} 人次）。`
- `tide`：`{时段} 全线净进站 {带符号总量} 人次；净进站最多 {站名}（{站席号}）{带符号}；净出站最多 {站名}（{站席号}）{绝对值}。`
- `stress`：`{时段} 满载榜前三：{站名}（{负荷}%）、{站名}（{负荷}%）、{站名}（{负荷}%）；≥100% 共 {n} 席。`

### 4.6 导出与文件命名

- 导出 SVG：`lancheng-pulse-2026-<view>-s<slot>.svg`；含 96 个 `[data-testid="mark"]`、96 个 `[data-testid="ribbon"]`（flow）或 96 个 `[data-testid="stem"]`（stress）；选中席 `stroke="#111418" stroke-width="2.6"`；标题/说明/看点/图例/来源行齐全。
- 导出 CSV：`lancheng-pulse-2026-stations.csv`；内容 = `tests/oracle.py` 的 `csv_text` 逐字节一致（BOM + CRLF + 全引号）。
- 复制链接：成功 toast/状态「链接已复制」；失败「复制失败：请手动复制地址栏链接」。

### 4.7 不做清单（范围外）

- 不做后端、数据库、账号、登录、多用户、实时数据、爬虫；不接任何真实运营数据或第三方接口。
- 不使用第三方图表库、字体、图片、地图、图标库；不加载外链资源；不启用内联脚本/样式。
- 不做暗色主题、多语言、原生 App、打印样式、协作编辑、动画录制视频。
- 不要求 Docker / 云 CI / Linux / Firefox / WebKit 自动验证（参考成品是纯静态单页；本机以 Chromium 离线实跑为准，验收方可在任意系统手动打开）。

---

## R1/R2/R3 交付清单（做题者自检）

- [ ] `input/data/` 原始数据与字典已读；所有派生值实时计算，不写死。
- [ ] 五视图几何、颜色、标签、图例、KPI、档案、数据表逐项与 §4 对齐。
- [ ] 96 标记 / 96 飘带 / 96 支杆只建一次；600/420/260ms 缓动；打断从当前帧重入；无残留 rAF。
- [ ] 播放 12→1 循环、三档速度、暂停/重置；减少动态瞬时 + 1200ms。
- [ ] 选中/聚焦/压暗/换乘伙伴/提示/键盘/深链/非法回退/历史不堆。
- [ ] 导出 SVG（1200×840 自包含）、CSV（BOM+CRLF+全引号）、复制链接（成功 + 失败回退）。
- [ ] 390×844 无整页横滚、KPI 2 列、SVG 346×460、可触控；1440×960 图表完整在首屏。
- [ ] 严格 CSP、离线 5 文件、零 console 报错、无外链/内联样式、可访问性钩子齐全。
- [ ] 能独立复算（见 `tests/oracle.py`），并通过 `rubric.md` 的 37 条是/否判定。
