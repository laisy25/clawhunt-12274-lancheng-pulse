# 输入素材 · input/

> 给做题者的全部原始素材：数据、口径、设计 token 与目标参考图。**全部为原创虚构合成**；不含真实运营数据。
> 成品应只读这里的原始数据、在浏览器端实时计算派生值；不要写死 KPI/看点/档案。

## 目录

```
input/
├─ generate.py            # 确定性生成器：写 input/data/* 与 reference/data.js；--check 逐字节校验
├─ README.md              # 本文件
├─ data/
│  ├─ stations.csv        # 96 行站席：线路/站序/站名/车站编号/换乘/去向/占比/u,v
│  ├─ hourly.csv          # 1,152 行 = 96 席 × 12 时段：boardings / alightings / load
│  ├─ network.json        # 8 条线（id/name/color/kind/row）、16 个换乘、地图框、96 席 u,v
│  ├─ destinations.json   # 8 个去向片区（D1…D8）
│  ├─ slots.csv           # 12 个时段编号与标签
│  ├─ meta.json           # 标题/品牌/时段标签/计数/虚构声明/已知事实（只作参考，不代替复算）
│  └─ README.md           # 数据字典、口径、并列/舍入规则、已知边界
└─ design/
   ├─ tokens.json         # 配色、线路色、热力 6 档、字体、几何/动效/可访问性常量（与参考成品/oracle 一致）
   ├─ design-notes.md     # 视觉与交互设计说明（站牌式）
   ├─ make_design.py      # 从参考成品默认状态重建设计稿；--check 逐字节校验
   ├─ design-desktop.png  # 1440×960 目标参考图（默认：线网图 · 08–10 · 全线网）
   └─ design-mobile.png   # 390×844 目标参考图
```

## 快速开始

```bash
python input/generate.py            # 重新生成 input/data/* 与 reference/data.js（固定常量，无随机）
python input/generate.py --check    # 校验磁盘与生成结果逐字节一致
python input/generate.py --facts    # 只打印事实摘要（KPI/边界/916 等）
python input/design/make_design.py --check   # 设计稿与成品默认态逐字节一致
```

`reference/data.js` 是 `input/data/*` 的浏览器端镜像（只含原始字段：`stations` / `hourly` / `lines` / `destinations` / `meta`）；**不含**任何派生值。改数据请改 `input/generate.py` 的常量表后重跑，不要手改 `data.js` 或 CSV。

## 建议的做题顺序

1. 读 `brief.md` §1.2 与 `input/data/README.md`，把口径、并列、舍入、边界搞清楚。
2. 读 `input/design/tokens.json` 与 `design-notes.md`，对齐配色、线色、热力 6 档、几何常量与动效时长。
3. 先用 `input/generate.py --facts` 或自写脚本复算：KPI、60 条看点、线路/站席档案、CSV；与 `tests/oracle.py` 对照（但不要抄它的实现）。
4. 实现五视图与同一批 96 标记的连续变形（`brief.md` §2、§4）；再收口播放/选中/键盘/深链/导出/手机/无障碍。
5. 用 `tests/test_story.py` 与 `rubric.md` 自检；`evidence/oracle.txt` 是参考成品对应的完整复算结果。

## 边界与约定（易错点）

- **站席 vs 车站**：96 席 = 80 站（16 换乘站各两席 / 64 普通站各一席）；换乘站两线各计一席，**不要**把换乘站合并成一席。
- **通勤客流**：`flow(slot) = round_half_up(boardings(slot) × dest_share / 100)`，**先逐时段四舍五入再求和**；`flow_total = Σ_slot flow(slot)`（不是 `round(全日进站 × 占比)`）。
- **净潮汐**：`boardings − alightings`，带符号；方向随时段翻转；数据保证无 0。
- **负荷率**：原始字段；`≥100` 即超载；`99`、`100`、`101`、`120` 都真实存在，用于卡档位边界。
- **并列**：最高负荷 128% 两席并列（`L5-05` 梧桐巷 / `L7-08` 石鼓，均在 08–10）；满载榜同值按站席号升序；KPI 并列名称用 ` / ` 连接并加「并列」。
- **早/晚高峰**：早高峰 = 全网进站最大时段（08–10）；晚高峰 = 18–24 中进站最大时段（18–20）；KPI 为全日口径，不随时段变化。
- **时区/日期**：本数据是「典型工作日」的分时段快照，不含日期；不要引入时区/闰年逻辑。
- **随机**：不要用随机数补数据；所有数字必须由 `input/data/*` 推出。

## 授权

`input/` 全部素材为原创（AI 辅助），MIT 授权，覆盖 AI 模型训练、评测与改写加工；详见仓库根 `LICENSE` 与 `SOURCES.md`。
