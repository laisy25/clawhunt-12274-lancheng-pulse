// 由 input/generate.py 生成，请勿手改。原始数据见 input/data/*。
window.LC_DATA = {
 "meta": {
  "title": "岚城脉搏",
  "subtitle": "2026 线网运行图鉴",
  "brand": "岚城轨交 · LANCHENG TRANSIT",
  "edition": "2026 年度运营公报 · 典型工作日",
  "period": "2026 年 9 月典型工作日 · 12 个两小时时段",
  "units": {
   "boardings": "人次/时段",
   "load": "%",
   "net": "人次/时段",
   "flow": "人次/时段"
  },
  "disclaimer": "全部线路、车站、去向、客流与负荷均为虚构合成，仅用于出题与评测；不代表任何真实城市或机构。",
  "slot_labels": [
   "00–02",
   "02–04",
   "04–06",
   "06–08",
   "08–10",
   "10–12",
   "12–14",
   "14–16",
   "16–18",
   "18–20",
   "20–22",
   "22–24"
  ],
  "slot_count": 12,
  "station_count": 80,
  "slot_seat_count": 96,
  "interchange_count": 16,
  "line_count": 8
 },
 "lines": [
  {
   "id": "L1",
   "name": "赤霞线",
   "color": "#E23D3D",
   "kind": "H",
   "row": 0
  },
  {
   "id": "L2",
   "name": "金桂线",
   "color": "#F2A900",
   "kind": "H",
   "row": 1
  },
  {
   "id": "L3",
   "name": "松风线",
   "color": "#1E9E6A",
   "kind": "H",
   "row": 2
  },
  {
   "id": "L4",
   "name": "沧浪线",
   "color": "#1F6FE5",
   "kind": "H",
   "row": 3
  },
  {
   "id": "L5",
   "name": "暮山线",
   "color": "#7A4FD6",
   "kind": "V",
   "row": 0
  },
  {
   "id": "L6",
   "name": "绯樱线",
   "color": "#D6538E",
   "kind": "V",
   "row": 1
  },
  {
   "id": "L7",
   "name": "潮生线",
   "color": "#0FA3B1",
   "kind": "V",
   "row": 2
  },
  {
   "id": "L8",
   "name": "黛瓦线",
   "color": "#4A5568",
   "kind": "V",
   "row": 3
  }
 ],
 "destinations": [
  {
   "id": "D1",
   "name": "中央商务区",
   "short": "CBD"
  },
  {
   "id": "D2",
   "name": "科创园",
   "short": "TECH"
  },
  {
   "id": "D3",
   "name": "大学城",
   "short": "UNI"
  },
  {
   "id": "D4",
   "name": "会展湾",
   "short": "EXPO"
  },
  {
   "id": "D5",
   "name": "老城厢",
   "short": "OLD"
  },
  {
   "id": "D6",
   "name": "港区",
   "short": "PORT"
  },
  {
   "id": "D7",
   "name": "医谷",
   "short": "MED"
  },
  {
   "id": "D8",
   "name": "文创园",
   "short": "ART"
  }
 ],
 "stations": [
  {
   "slot_id": "L1-01",
   "line": "L1",
   "seq": 1,
   "station": "西溪里",
   "station_id": "S01",
   "interchange": false,
   "dest": "中央商务区",
   "dest_share": 65,
   "u": 0.0,
   "v": 0.1379
  },
  {
   "slot_id": "L1-02",
   "line": "L1",
   "seq": 2,
   "station": "柳岸",
   "station_id": "S02",
   "interchange": false,
   "dest": "科创园",
   "dest_share": 65,
   "u": 0.0556,
   "v": 0.1379
  },
  {
   "slot_id": "L1-03",
   "line": "L1",
   "seq": 3,
   "station": "荷塘",
   "station_id": "S03",
   "interchange": false,
   "dest": "大学城",
   "dest_share": 65,
   "u": 0.1264,
   "v": 0.1379
  },
  {
   "slot_id": "L1-04",
   "line": "L1",
   "seq": 4,
   "station": "北门",
   "station_id": "S04",
   "interchange": true,
   "dest": "会展湾",
   "dest_share": 65,
   "u": 0.2236,
   "v": 0.1379
  },
  {
   "slot_id": "L1-05",
   "line": "L1",
   "seq": 5,
   "station": "松涛路",
   "station_id": "S05",
   "interchange": false,
   "dest": "老城厢",
   "dest_share": 65,
   "u": 0.3153,
   "v": 0.1379
  },
  {
   "slot_id": "L1-06",
   "line": "L1",
   "seq": 6,
   "station": "梅园",
   "station_id": "S06",
   "interchange": false,
   "dest": "港区",
   "dest_share": 65,
   "u": 0.3917,
   "v": 0.1379
  },
  {
   "slot_id": "L1-07",
   "line": "L1",
   "seq": 7,
   "station": "钟楼",
   "station_id": "S07",
   "interchange": true,
   "dest": "医谷",
   "dest_share": 65,
   "u": 0.4833,
   "v": 0.1379
  },
  {
   "slot_id": "L1-08",
   "line": "L1",
   "seq": 8,
   "station": "竹溪",
   "station_id": "S08",
   "interchange": false,
   "dest": "文创园",
   "dest_share": 65,
   "u": 0.5667,
   "v": 0.1379
  },
  {
   "slot_id": "L1-09",
   "line": "L1",
   "seq": 9,
   "station": "书院",
   "station_id": "S09",
   "interchange": false,
   "dest": "中央商务区",
   "dest_share": 65,
   "u": 0.65,
   "v": 0.1379
  },
  {
   "slot_id": "L1-10",
   "line": "L1",
   "seq": 10,
   "station": "文昌阁",
   "station_id": "S10",
   "interchange": true,
   "dest": "科创园",
   "dest_share": 65,
   "u": 0.7417,
   "v": 0.1379
  },
  {
   "slot_id": "L1-11",
   "line": "L1",
   "seq": 11,
   "station": "灯市",
   "station_id": "S11",
   "interchange": false,
   "dest": "大学城",
   "dest_share": 65,
   "u": 0.8667,
   "v": 0.1379
  },
  {
   "slot_id": "L1-12",
   "line": "L1",
   "seq": 12,
   "station": "望江门",
   "station_id": "S12",
   "interchange": true,
   "dest": "会展湾",
   "dest_share": 65,
   "u": 1.0,
   "v": 0.1379
  },
  {
   "slot_id": "L2-01",
   "line": "L2",
   "seq": 1,
   "station": "石桥",
   "station_id": "S13",
   "interchange": false,
   "dest": "大学城",
   "dest_share": 80,
   "u": 0.0,
   "v": 0.3868
  },
  {
   "slot_id": "L2-02",
   "line": "L2",
   "seq": 2,
   "station": "染坊",
   "station_id": "S14",
   "interchange": false,
   "dest": "会展湾",
   "dest_share": 80,
   "u": 0.0556,
   "v": 0.3868
  },
  {
   "slot_id": "L2-03",
   "line": "L2",
   "seq": 3,
   "station": "米市",
   "station_id": "S15",
   "interchange": false,
   "dest": "老城厢",
   "dest_share": 80,
   "u": 0.1264,
   "v": 0.3868
  },
  {
   "slot_id": "L2-04",
   "line": "L2",
   "seq": 4,
   "station": "西关",
   "station_id": "S16",
   "interchange": true,
   "dest": "港区",
   "dest_share": 80,
   "u": 0.2236,
   "v": 0.3868
  },
  {
   "slot_id": "L2-05",
   "line": "L2",
   "seq": 5,
   "station": "酒坊",
   "station_id": "S17",
   "interchange": false,
   "dest": "医谷",
   "dest_share": 80,
   "u": 0.3153,
   "v": 0.3868
  },
  {
   "slot_id": "L2-06",
   "line": "L2",
   "seq": 6,
   "station": "绸庄",
   "station_id": "S18",
   "interchange": false,
   "dest": "文创园",
   "dest_share": 80,
   "u": 0.3917,
   "v": 0.3868
  },
  {
   "slot_id": "L2-07",
   "line": "L2",
   "seq": 7,
   "station": "鼓楼",
   "station_id": "S19",
   "interchange": true,
   "dest": "中央商务区",
   "dest_share": 80,
   "u": 0.4833,
   "v": 0.3868
  },
  {
   "slot_id": "L2-08",
   "line": "L2",
   "seq": 8,
   "station": "金融城",
   "station_id": "S20",
   "interchange": false,
   "dest": "科创园",
   "dest_share": 80,
   "u": 0.5667,
   "v": 0.3868
  },
  {
   "slot_id": "L2-09",
   "line": "L2",
   "seq": 9,
   "station": "药王庙",
   "station_id": "S21",
   "interchange": false,
   "dest": "大学城",
   "dest_share": 80,
   "u": 0.65,
   "v": 0.3868
  },
  {
   "slot_id": "L2-10",
   "line": "L2",
   "seq": 10,
   "station": "科创园",
   "station_id": "S22",
   "interchange": true,
   "dest": "会展湾",
   "dest_share": 80,
   "u": 0.7417,
   "v": 0.3868
  },
  {
   "slot_id": "L2-11",
   "line": "L2",
   "seq": 11,
   "station": "魁星楼",
   "station_id": "S23",
   "interchange": false,
   "dest": "中央商务区",
   "dest_share": 80,
   "u": 0.8667,
   "v": 0.3868
  },
  {
   "slot_id": "L2-12",
   "line": "L2",
   "seq": 12,
   "station": "会展湾",
   "station_id": "S24",
   "interchange": true,
   "dest": "科创园",
   "dest_share": 80,
   "u": 1.0,
   "v": 0.3868
  },
  {
   "slot_id": "L3-01",
   "line": "L3",
   "seq": 1,
   "station": "青石巷",
   "station_id": "S25",
   "interchange": false,
   "dest": "老城厢",
   "dest_share": 60,
   "u": 0.0,
   "v": 0.6337
  },
  {
   "slot_id": "L3-02",
   "line": "L3",
   "seq": 2,
   "station": "白鹭洲",
   "station_id": "S26",
   "interchange": false,
   "dest": "港区",
   "dest_share": 60,
   "u": 0.0556,
   "v": 0.6337
  },
  {
   "slot_id": "L3-03",
   "line": "L3",
   "seq": 3,
   "station": "听潮路",
   "station_id": "S27",
   "interchange": false,
   "dest": "医谷",
   "dest_share": 60,
   "u": 0.1264,
   "v": 0.6337
  },
  {
   "slot_id": "L3-04",
   "line": "L3",
   "seq": 4,
   "station": "大学城",
   "station_id": "S28",
   "interchange": true,
   "dest": "文创园",
   "dest_share": 60,
   "u": 0.2236,
   "v": 0.6337
  },
  {
   "slot_id": "L3-05",
   "line": "L3",
   "seq": 5,
   "station": "观澜",
   "station_id": "S29",
   "interchange": false,
   "dest": "中央商务区",
   "dest_share": 60,
   "u": 0.3153,
   "v": 0.6337
  },
  {
   "slot_id": "L3-06",
   "line": "L3",
   "seq": 6,
   "station": "望海",
   "station_id": "S30",
   "interchange": false,
   "dest": "科创园",
   "dest_share": 60,
   "u": 0.3917,
   "v": 0.6337
  },
  {
   "slot_id": "L3-07",
   "line": "L3",
   "seq": 7,
   "station": "老城厢",
   "station_id": "S31",
   "interchange": true,
   "dest": "大学城",
   "dest_share": 60,
   "u": 0.4833,
   "v": 0.6337
  },
  {
   "slot_id": "L3-08",
   "line": "L3",
   "seq": 8,
   "station": "月台",
   "station_id": "S32",
   "interchange": false,
   "dest": "会展湾",
   "dest_share": 60,
   "u": 0.5667,
   "v": 0.6337
  },
  {
   "slot_id": "L3-09",
   "line": "L3",
   "seq": 9,
   "station": "东岳庙",
   "station_id": "S33",
   "interchange": false,
   "dest": "中央商务区",
   "dest_share": 60,
   "u": 0.65,
   "v": 0.6337
  },
  {
   "slot_id": "L3-10",
   "line": "L3",
   "seq": 10,
   "station": "茶亭",
   "station_id": "S34",
   "interchange": true,
   "dest": "科创园",
   "dest_share": 60,
   "u": 0.7417,
   "v": 0.6337
  },
  {
   "slot_id": "L3-11",
   "line": "L3",
   "seq": 11,
   "station": "城隍庙",
   "station_id": "S35",
   "interchange": false,
   "dest": "大学城",
   "dest_share": 60,
   "u": 0.8667,
   "v": 0.6337
  },
  {
   "slot_id": "L3-12",
   "line": "L3",
   "seq": 12,
   "station": "港区",
   "station_id": "S36",
   "interchange": true,
   "dest": "会展湾",
   "dest_share": 60,
   "u": 1.0,
   "v": 0.6337
  },
  {
   "slot_id": "L4-01",
   "line": "L4",
   "seq": 1,
   "station": "江湾",
   "station_id": "S37",
   "interchange": false,
   "dest": "医谷",
   "dest_share": 75,
   "u": 0.0,
   "v": 0.8807
  },
  {
   "slot_id": "L4-02",
   "line": "L4",
   "seq": 2,
   "station": "芦花荡",
   "station_id": "S38",
   "interchange": false,
   "dest": "文创园",
   "dest_share": 75,
   "u": 0.0556,
   "v": 0.8807
  },
  {
   "slot_id": "L4-03",
   "line": "L4",
   "seq": 3,
   "station": "烟雨桥",
   "station_id": "S39",
   "interchange": false,
   "dest": "中央商务区",
   "dest_share": 75,
   "u": 0.1264,
   "v": 0.8807
  },
  {
   "slot_id": "L4-04",
   "line": "L4",
   "seq": 4,
   "station": "盐仓",
   "station_id": "S40",
   "interchange": true,
   "dest": "科创园",
   "dest_share": 75,
   "u": 0.2236,
   "v": 0.8807
  },
  {
   "slot_id": "L4-05",
   "line": "L4",
   "seq": 5,
   "station": "汀兰",
   "station_id": "S41",
   "interchange": false,
   "dest": "大学城",
   "dest_share": 75,
   "u": 0.3153,
   "v": 0.8807
  },
  {
   "slot_id": "L4-06",
   "line": "L4",
   "seq": 6,
   "station": "栖凤桥",
   "station_id": "S42",
   "interchange": false,
   "dest": "会展湾",
   "dest_share": 75,
   "u": 0.3917,
   "v": 0.8807
  },
  {
   "slot_id": "L4-07",
   "line": "L4",
   "seq": 7,
   "station": "花神庙",
   "station_id": "S43",
   "interchange": true,
   "dest": "中央商务区",
   "dest_share": 75,
   "u": 0.4833,
   "v": 0.8807
  },
  {
   "slot_id": "L4-08",
   "line": "L4",
   "seq": 8,
   "station": "风铃渡",
   "station_id": "S44",
   "interchange": false,
   "dest": "科创园",
   "dest_share": 75,
   "u": 0.5667,
   "v": 0.8807
  },
  {
   "slot_id": "L4-09",
   "line": "L4",
   "seq": 9,
   "station": "渔火巷",
   "station_id": "S45",
   "interchange": false,
   "dest": "大学城",
   "dest_share": 75,
   "u": 0.65,
   "v": 0.8807
  },
  {
   "slot_id": "L4-10",
   "line": "L4",
   "seq": 10,
   "station": "栖霞里",
   "station_id": "S46",
   "interchange": true,
   "dest": "会展湾",
   "dest_share": 75,
   "u": 0.7417,
   "v": 0.8807
  },
  {
   "slot_id": "L4-11",
   "line": "L4",
   "seq": 11,
   "station": "南塘",
   "station_id": "S47",
   "interchange": false,
   "dest": "老城厢",
   "dest_share": 75,
   "u": 0.8667,
   "v": 0.8807
  },
  {
   "slot_id": "L4-12",
   "line": "L4",
   "seq": 12,
   "station": "南浦",
   "station_id": "S48",
   "interchange": true,
   "dest": "港区",
   "dest_share": 75,
   "u": 1.0,
   "v": 0.8807
  },
  {
   "slot_id": "L5-01",
   "line": "L5",
   "seq": 1,
   "station": "北岭",
   "station_id": "S49",
   "interchange": false,
   "dest": "中央商务区",
   "dest_share": 55,
   "u": 0.2236,
   "v": 0.0
  },
  {
   "slot_id": "L5-02",
   "line": "L5",
   "seq": 2,
   "station": "松风坳",
   "station_id": "S50",
   "interchange": false,
   "dest": "科创园",
   "dest_share": 55,
   "u": 0.2236,
   "v": 0.0679
  },
  {
   "slot_id": "L5-03",
   "line": "L5",
   "seq": 3,
   "station": "北门",
   "station_id": "S04",
   "interchange": true,
   "dest": "大学城",
   "dest_share": 55,
   "u": 0.2236,
   "v": 0.1379
  },
  {
   "slot_id": "L5-04",
   "line": "L5",
   "seq": 4,
   "station": "望江岭",
   "station_id": "S51",
   "interchange": false,
   "dest": "会展湾",
   "dest_share": 55,
   "u": 0.2236,
   "v": 0.2181
  },
  {
   "slot_id": "L5-05",
   "line": "L5",
   "seq": 5,
   "station": "梧桐巷",
   "station_id": "S52",
   "interchange": false,
   "dest": "中央商务区",
   "dest_share": 55,
   "u": 0.2236,
   "v": 0.2963
  },
  {
   "slot_id": "L5-06",
   "line": "L5",
   "seq": 6,
   "station": "西关",
   "station_id": "S16",
   "interchange": true,
   "dest": "科创园",
   "dest_share": 55,
   "u": 0.2236,
   "v": 0.3868
  },
  {
   "slot_id": "L5-07",
   "line": "L5",
   "seq": 7,
   "station": "墨池",
   "station_id": "S53",
   "interchange": false,
   "dest": "大学城",
   "dest_share": 55,
   "u": 0.2236,
   "v": 0.4794
  },
  {
   "slot_id": "L5-08",
   "line": "L5",
   "seq": 8,
   "station": "清波门",
   "station_id": "S54",
   "interchange": false,
   "dest": "会展湾",
   "dest_share": 55,
   "u": 0.2236,
   "v": 0.5494
  },
  {
   "slot_id": "L5-09",
   "line": "L5",
   "seq": 9,
   "station": "大学城",
   "station_id": "S28",
   "interchange": true,
   "dest": "老城厢",
   "dest_share": 55,
   "u": 0.2236,
   "v": 0.6337
  },
  {
   "slot_id": "L5-10",
   "line": "L5",
   "seq": 10,
   "station": "仓前",
   "station_id": "S55",
   "interchange": false,
   "dest": "港区",
   "dest_share": 55,
   "u": 0.2236,
   "v": 0.7428
  },
  {
   "slot_id": "L5-11",
   "line": "L5",
   "seq": 11,
   "station": "盐仓",
   "station_id": "S40",
   "interchange": true,
   "dest": "医谷",
   "dest_share": 55,
   "u": 0.2236,
   "v": 0.8807
  },
  {
   "slot_id": "L5-12",
   "line": "L5",
   "seq": 12,
   "station": "南屏",
   "station_id": "S56",
   "interchange": false,
   "dest": "文创园",
   "dest_share": 55,
   "u": 0.2236,
   "v": 1.0
  },
  {
   "slot_id": "L6-01",
   "line": "L6",
   "seq": 1,
   "station": "北山",
   "station_id": "S57",
   "interchange": false,
   "dest": "大学城",
   "dest_share": 70,
   "u": 0.4833,
   "v": 0.0
  },
  {
   "slot_id": "L6-02",
   "line": "L6",
   "seq": 2,
   "station": "银杏坡",
   "station_id": "S58",
   "interchange": false,
   "dest": "会展湾",
   "dest_share": 70,
   "u": 0.4833,
   "v": 0.0679
  },
  {
   "slot_id": "L6-03",
   "line": "L6",
   "seq": 3,
   "station": "钟楼",
   "station_id": "S07",
   "interchange": true,
   "dest": "中央商务区",
   "dest_share": 70,
   "u": 0.4833,
   "v": 0.1379
  },
  {
   "slot_id": "L6-04",
   "line": "L6",
   "seq": 4,
   "station": "栖云",
   "station_id": "S59",
   "interchange": false,
   "dest": "科创园",
   "dest_share": 70,
   "u": 0.4833,
   "v": 0.2181
  },
  {
   "slot_id": "L6-05",
   "line": "L6",
   "seq": 5,
   "station": "玉泉",
   "station_id": "S60",
   "interchange": false,
   "dest": "大学城",
   "dest_share": 70,
   "u": 0.4833,
   "v": 0.2963
  },
  {
   "slot_id": "L6-06",
   "line": "L6",
   "seq": 6,
   "station": "鼓楼",
   "station_id": "S19",
   "interchange": true,
   "dest": "会展湾",
   "dest_share": 70,
   "u": 0.4833,
   "v": 0.3868
  },
  {
   "slot_id": "L6-07",
   "line": "L6",
   "seq": 7,
   "station": "碑亭",
   "station_id": "S61",
   "interchange": false,
   "dest": "老城厢",
   "dest_share": 70,
   "u": 0.4833,
   "v": 0.4794
  },
  {
   "slot_id": "L6-08",
   "line": "L6",
   "seq": 8,
   "station": "半山",
   "station_id": "S62",
   "interchange": false,
   "dest": "港区",
   "dest_share": 70,
   "u": 0.4833,
   "v": 0.5494
  },
  {
   "slot_id": "L6-09",
   "line": "L6",
   "seq": 9,
   "station": "老城厢",
   "station_id": "S31",
   "interchange": true,
   "dest": "医谷",
   "dest_share": 70,
   "u": 0.4833,
   "v": 0.6337
  },
  {
   "slot_id": "L6-10",
   "line": "L6",
   "seq": 10,
   "station": "茶山",
   "station_id": "S63",
   "interchange": false,
   "dest": "文创园",
   "dest_share": 70,
   "u": 0.4833,
   "v": 0.7428
  },
  {
   "slot_id": "L6-11",
   "line": "L6",
   "seq": 11,
   "station": "花神庙",
   "station_id": "S43",
   "interchange": true,
   "dest": "中央商务区",
   "dest_share": 70,
   "u": 0.4833,
   "v": 0.8807
  },
  {
   "slot_id": "L6-12",
   "line": "L6",
   "seq": 12,
   "station": "南湖",
   "station_id": "S64",
   "interchange": false,
   "dest": "科创园",
   "dest_share": 70,
   "u": 0.4833,
   "v": 1.0
  },
  {
   "slot_id": "L7-01",
   "line": "L7",
   "seq": 1,
   "station": "望北",
   "station_id": "S65",
   "interchange": false,
   "dest": "中央商务区",
   "dest_share": 85,
   "u": 0.7417,
   "v": 0.0
  },
  {
   "slot_id": "L7-02",
   "line": "L7",
   "seq": 2,
   "station": "松岭",
   "station_id": "S66",
   "interchange": false,
   "dest": "科创园",
   "dest_share": 85,
   "u": 0.7417,
   "v": 0.0679
  },
  {
   "slot_id": "L7-03",
   "line": "L7",
   "seq": 3,
   "station": "文昌阁",
   "station_id": "S10",
   "interchange": true,
   "dest": "大学城",
   "dest_share": 85,
   "u": 0.7417,
   "v": 0.1379
  },
  {
   "slot_id": "L7-04",
   "line": "L7",
   "seq": 4,
   "station": "学府路",
   "station_id": "S67",
   "interchange": false,
   "dest": "会展湾",
   "dest_share": 85,
   "u": 0.7417,
   "v": 0.2181
  },
  {
   "slot_id": "L7-05",
   "line": "L7",
   "seq": 5,
   "station": "云谷",
   "station_id": "S68",
   "interchange": false,
   "dest": "老城厢",
   "dest_share": 85,
   "u": 0.7417,
   "v": 0.2963
  },
  {
   "slot_id": "L7-06",
   "line": "L7",
   "seq": 6,
   "station": "科创园",
   "station_id": "S22",
   "interchange": true,
   "dest": "港区",
   "dest_share": 85,
   "u": 0.7417,
   "v": 0.3868
  },
  {
   "slot_id": "L7-07",
   "line": "L7",
   "seq": 7,
   "station": "听雨",
   "station_id": "S69",
   "interchange": false,
   "dest": "医谷",
   "dest_share": 85,
   "u": 0.7417,
   "v": 0.4794
  },
  {
   "slot_id": "L7-08",
   "line": "L7",
   "seq": 8,
   "station": "石鼓",
   "station_id": "S70",
   "interchange": false,
   "dest": "文创园",
   "dest_share": 85,
   "u": 0.7417,
   "v": 0.5494
  },
  {
   "slot_id": "L7-09",
   "line": "L7",
   "seq": 9,
   "station": "茶亭",
   "station_id": "S34",
   "interchange": true,
   "dest": "中央商务区",
   "dest_share": 85,
   "u": 0.7417,
   "v": 0.6337
  },
  {
   "slot_id": "L7-10",
   "line": "L7",
   "seq": 10,
   "station": "潮音",
   "station_id": "S71",
   "interchange": false,
   "dest": "科创园",
   "dest_share": 85,
   "u": 0.7417,
   "v": 0.7428
  },
  {
   "slot_id": "L7-11",
   "line": "L7",
   "seq": 11,
   "station": "栖霞里",
   "station_id": "S46",
   "interchange": true,
   "dest": "大学城",
   "dest_share": 85,
   "u": 0.7417,
   "v": 0.8807
  },
  {
   "slot_id": "L7-12",
   "line": "L7",
   "seq": 12,
   "station": "南岸",
   "station_id": "S72",
   "interchange": false,
   "dest": "会展湾",
   "dest_share": 85,
   "u": 0.7417,
   "v": 1.0
  },
  {
   "slot_id": "L8-01",
   "line": "L8",
   "seq": 1,
   "station": "云栖里",
   "station_id": "S73",
   "interchange": false,
   "dest": "大学城",
   "dest_share": 65,
   "u": 1.0,
   "v": 0.0
  },
  {
   "slot_id": "L8-02",
   "line": "L8",
   "seq": 2,
   "station": "枫桥",
   "station_id": "S74",
   "interchange": false,
   "dest": "会展湾",
   "dest_share": 65,
   "u": 1.0,
   "v": 0.0679
  },
  {
   "slot_id": "L8-03",
   "line": "L8",
   "seq": 3,
   "station": "望江门",
   "station_id": "S12",
   "interchange": true,
   "dest": "老城厢",
   "dest_share": 65,
   "u": 1.0,
   "v": 0.1379
  },
  {
   "slot_id": "L8-04",
   "line": "L8",
   "seq": 4,
   "station": "望江台",
   "station_id": "S75",
   "interchange": false,
   "dest": "港区",
   "dest_share": 65,
   "u": 1.0,
   "v": 0.2181
  },
  {
   "slot_id": "L8-05",
   "line": "L8",
   "seq": 5,
   "station": "白塔",
   "station_id": "S76",
   "interchange": false,
   "dest": "医谷",
   "dest_share": 65,
   "u": 1.0,
   "v": 0.2963
  },
  {
   "slot_id": "L8-06",
   "line": "L8",
   "seq": 6,
   "station": "会展湾",
   "station_id": "S24",
   "interchange": true,
   "dest": "文创园",
   "dest_share": 65,
   "u": 1.0,
   "v": 0.3868
  },
  {
   "slot_id": "L8-07",
   "line": "L8",
   "seq": 7,
   "station": "东湖",
   "station_id": "S77",
   "interchange": false,
   "dest": "中央商务区",
   "dest_share": 65,
   "u": 1.0,
   "v": 0.4794
  },
  {
   "slot_id": "L8-08",
   "line": "L8",
   "seq": 8,
   "station": "湖畔",
   "station_id": "S78",
   "interchange": false,
   "dest": "科创园",
   "dest_share": 65,
   "u": 1.0,
   "v": 0.5494
  },
  {
   "slot_id": "L8-09",
   "line": "L8",
   "seq": 9,
   "station": "港区",
   "station_id": "S36",
   "interchange": true,
   "dest": "大学城",
   "dest_share": 65,
   "u": 1.0,
   "v": 0.6337
  },
  {
   "slot_id": "L8-10",
   "line": "L8",
   "seq": 10,
   "station": "灯塔",
   "station_id": "S79",
   "interchange": false,
   "dest": "会展湾",
   "dest_share": 65,
   "u": 1.0,
   "v": 0.7428
  },
  {
   "slot_id": "L8-11",
   "line": "L8",
   "seq": 11,
   "station": "南浦",
   "station_id": "S48",
   "interchange": true,
   "dest": "中央商务区",
   "dest_share": 65,
   "u": 1.0,
   "v": 0.8807
  },
  {
   "slot_id": "L8-12",
   "line": "L8",
   "seq": 12,
   "station": "南湾",
   "station_id": "S80",
   "interchange": false,
   "dest": "科创园",
   "dest_share": 65,
   "u": 1.0,
   "v": 1.0
  }
 ],
 "hourly": [
  {
   "slot_id": "L1-01",
   "slot": 1,
   "boardings": 112,
   "alightings": 86,
   "load": 43
  },
  {
   "slot_id": "L1-01",
   "slot": 2,
   "boardings": 45,
   "alightings": 43,
   "load": 39
  },
  {
   "slot_id": "L1-01",
   "slot": 3,
   "boardings": 67,
   "alightings": 64,
   "load": 41
  },
  {
   "slot_id": "L1-01",
   "slot": 4,
   "boardings": 950,
   "alightings": 483,
   "load": 55
  },
  {
   "slot_id": "L1-01",
   "slot": 5,
   "boardings": 3019,
   "alightings": 590,
   "load": 75
  },
  {
   "slot_id": "L1-01",
   "slot": 6,
   "boardings": 1062,
   "alightings": 644,
   "load": 59
  },
  {
   "slot_id": "L1-01",
   "slot": 7,
   "boardings": 894,
   "alightings": 751,
   "load": 51
  },
  {
   "slot_id": "L1-01",
   "slot": 8,
   "boardings": 894,
   "alightings": 859,
   "load": 51
  },
  {
   "slot_id": "L1-01",
   "slot": 9,
   "boardings": 1118,
   "alightings": 1395,
   "load": 61
  },
  {
   "slot_id": "L1-01",
   "slot": 10,
   "boardings": 1677,
   "alightings": 2791,
   "load": 69
  },
  {
   "slot_id": "L1-01",
   "slot": 11,
   "boardings": 1006,
   "alightings": 1610,
   "load": 55
  },
  {
   "slot_id": "L1-01",
   "slot": 12,
   "boardings": 335,
   "alightings": 1417,
   "load": 45
  },
  {
   "slot_id": "L1-02",
   "slot": 1,
   "boardings": 142,
   "alightings": 117,
   "load": 41
  },
  {
   "slot_id": "L1-02",
   "slot": 2,
   "boardings": 57,
   "alightings": 59,
   "load": 38
  },
  {
   "slot_id": "L1-02",
   "slot": 3,
   "boardings": 85,
   "alightings": 88,
   "load": 40
  },
  {
   "slot_id": "L1-02",
   "slot": 4,
   "boardings": 1209,
   "alightings": 659,
   "load": 50
  },
  {
   "slot_id": "L1-02",
   "slot": 5,
   "boardings": 3839,
   "alightings": 806,
   "load": 65
  },
  {
   "slot_id": "L1-02",
   "slot": 6,
   "boardings": 1351,
   "alightings": 879,
   "load": 53
  },
  {
   "slot_id": "L1-02",
   "slot": 7,
   "boardings": 1138,
   "alightings": 1025,
   "load": 47
  },
  {
   "slot_id": "L1-02",
   "slot": 8,
   "boardings": 1138,
   "alightings": 1172,
   "load": 47
  },
  {
   "slot_id": "L1-02",
   "slot": 9,
   "boardings": 1422,
   "alightings": 1904,
   "load": 54
  },
  {
   "slot_id": "L1-02",
   "slot": 10,
   "boardings": 2133,
   "alightings": 3808,
   "load": 60
  },
  {
   "slot_id": "L1-02",
   "slot": 11,
   "boardings": 1280,
   "alightings": 2197,
   "load": 50
  },
  {
   "slot_id": "L1-02",
   "slot": 12,
   "boardings": 427,
   "alightings": 1933,
   "load": 42
  },
  {
   "slot_id": "L1-03",
   "slot": 1,
   "boardings": 173,
   "alightings": 138,
   "load": 49
  },
  {
   "slot_id": "L1-03",
   "slot": 2,
   "boardings": 69,
   "alightings": 68,
   "load": 44
  },
  {
   "slot_id": "L1-03",
   "slot": 3,
   "boardings": 104,
   "alightings": 103,
   "load": 47
  },
  {
   "slot_id": "L1-03",
   "slot": 4,
   "boardings": 1467,
   "alightings": 777,
   "load": 66
  },
  {
   "slot_id": "L1-03",
   "slot": 5,
   "boardings": 4660,
   "alightings": 949,
   "load": 99
  },
  {
   "slot_id": "L1-03",
   "slot": 6,
   "boardings": 1640,
   "alightings": 1036,
   "load": 71
  },
  {
   "slot_id": "L1-03",
   "slot": 7,
   "boardings": 1381,
   "alightings": 1208,
   "load": 60
  },
  {
   "slot_id": "L1-03",
   "slot": 8,
   "boardings": 1381,
   "alightings": 1380,
   "load": 60
  },
  {
   "slot_id": "L1-03",
   "slot": 9,
   "boardings": 1726,
   "alightings": 2244,
   "load": 73
  },
  {
   "slot_id": "L1-03",
   "slot": 10,
   "boardings": 2589,
   "alightings": 4488,
   "load": 84
  },
  {
   "slot_id": "L1-03",
   "slot": 11,
   "boardings": 1553,
   "alightings": 2589,
   "load": 66
  },
  {
   "slot_id": "L1-03",
   "slot": 12,
   "boardings": 518,
   "alightings": 2278,
   "load": 51
  },
  {
   "slot_id": "L1-04",
   "slot": 1,
   "boardings": 349,
   "alightings": 296,
   "load": 67
  },
  {
   "slot_id": "L1-04",
   "slot": 2,
   "boardings": 174,
   "alightings": 148,
   "load": 63
  },
  {
   "slot_id": "L1-04",
   "slot": 3,
   "boardings": 240,
   "alightings": 211,
   "load": 65
  },
  {
   "slot_id": "L1-04",
   "slot": 4,
   "boardings": 1526,
   "alightings": 1480,
   "load": 77
  },
  {
   "slot_id": "L1-04",
   "slot": 5,
   "boardings": 4360,
   "alightings": 3595,
   "load": 95
  },
  {
   "slot_id": "L1-04",
   "slot": 6,
   "boardings": 2507,
   "alightings": 2432,
   "load": 83
  },
  {
   "slot_id": "L1-04",
   "slot": 7,
   "boardings": 2289,
   "alightings": 2220,
   "load": 79
  },
  {
   "slot_id": "L1-04",
   "slot": 8,
   "boardings": 2180,
   "alightings": 2115,
   "load": 78
  },
  {
   "slot_id": "L1-04",
   "slot": 9,
   "boardings": 2398,
   "alightings": 2326,
   "load": 85
  },
  {
   "slot_id": "L1-04",
   "slot": 10,
   "boardings": 3706,
   "alightings": 3383,
   "load": 95
  },
  {
   "slot_id": "L1-04",
   "slot": 11,
   "boardings": 1417,
   "alightings": 1797,
   "load": 79
  },
  {
   "slot_id": "L1-04",
   "slot": 12,
   "boardings": 654,
   "alightings": 1353,
   "load": 68
  },
  {
   "slot_id": "L1-05",
   "slot": 1,
   "boardings": 172,
   "alightings": 154,
   "load": 46
  },
  {
   "slot_id": "L1-05",
   "slot": 2,
   "boardings": 74,
   "alightings": 77,
   "load": 44
  },
  {
   "slot_id": "L1-05",
   "slot": 3,
   "boardings": 123,
   "alightings": 115,
   "load": 45
  },
  {
   "slot_id": "L1-05",
   "slot": 4,
   "boardings": 862,
   "alightings": 769,
   "load": 56
  },
  {
   "slot_id": "L1-05",
   "slot": 5,
   "boardings": 2218,
   "alightings": 1922,
   "load": 67
  },
  {
   "slot_id": "L1-05",
   "slot": 6,
   "boardings": 1294,
   "alightings": 1281,
   "load": 59
  },
  {
   "slot_id": "L1-05",
   "slot": 7,
   "boardings": 1170,
   "alightings": 1217,
   "load": 56
  },
  {
   "slot_id": "L1-05",
   "slot": 8,
   "boardings": 1109,
   "alightings": 1153,
   "load": 56
  },
  {
   "slot_id": "L1-05",
   "slot": 9,
   "boardings": 1417,
   "alightings": 1538,
   "load": 60
  },
  {
   "slot_id": "L1-05",
   "slot": 10,
   "boardings": 2218,
   "alightings": 2178,
   "load": 69
  },
  {
   "slot_id": "L1-05",
   "slot": 11,
   "boardings": 1133,
   "alightings": 1345,
   "load": 58
  },
  {
   "slot_id": "L1-05",
   "slot": 12,
   "boardings": 530,
   "alightings": 1063,
   "load": 48
  },
  {
   "slot_id": "L1-06",
   "slot": 1,
   "boardings": 108,
   "alightings": 124,
   "load": 38
  },
  {
   "slot_id": "L1-06",
   "slot": 2,
   "boardings": 46,
   "alightings": 62,
   "load": 38
  },
  {
   "slot_id": "L1-06",
   "slot": 3,
   "boardings": 77,
   "alightings": 93,
   "load": 38
  },
  {
   "slot_id": "L1-06",
   "slot": 4,
   "boardings": 538,
   "alightings": 1086,
   "load": 50
  },
  {
   "slot_id": "L1-06",
   "slot": 5,
   "boardings": 1536,
   "alightings": 4499,
   "load": 67
  },
  {
   "slot_id": "L1-06",
   "slot": 6,
   "boardings": 1459,
   "alightings": 1551,
   "load": 58
  },
  {
   "slot_id": "L1-06",
   "slot": 7,
   "boardings": 1382,
   "alightings": 1319,
   "load": 53
  },
  {
   "slot_id": "L1-06",
   "slot": 8,
   "boardings": 1382,
   "alightings": 1241,
   "load": 53
  },
  {
   "slot_id": "L1-06",
   "slot": 9,
   "boardings": 2534,
   "alightings": 1474,
   "load": 74
  },
  {
   "slot_id": "L1-06",
   "slot": 10,
   "boardings": 3686,
   "alightings": 1707,
   "load": 89
  },
  {
   "slot_id": "L1-06",
   "slot": 11,
   "boardings": 1920,
   "alightings": 1241,
   "load": 65
  },
  {
   "slot_id": "L1-06",
   "slot": 12,
   "boardings": 691,
   "alightings": 1117,
   "load": 38
  },
  {
   "slot_id": "L1-07",
   "slot": 1,
   "boardings": 243,
   "alightings": 209,
   "load": 72
  },
  {
   "slot_id": "L1-07",
   "slot": 2,
   "boardings": 122,
   "alightings": 104,
   "load": 68
  },
  {
   "slot_id": "L1-07",
   "slot": 3,
   "boardings": 167,
   "alightings": 149,
   "load": 70
  },
  {
   "slot_id": "L1-07",
   "slot": 4,
   "boardings": 1064,
   "alightings": 1043,
   "load": 84
  },
  {
   "slot_id": "L1-07",
   "slot": 5,
   "boardings": 3040,
   "alightings": 2532,
   "load": 104
  },
  {
   "slot_id": "L1-07",
   "slot": 6,
   "boardings": 1748,
   "alightings": 1713,
   "load": 90
  },
  {
   "slot_id": "L1-07",
   "slot": 7,
   "boardings": 1596,
   "alightings": 1564,
   "load": 86
  },
  {
   "slot_id": "L1-07",
   "slot": 8,
   "boardings": 1520,
   "alightings": 1490,
   "load": 85
  },
  {
   "slot_id": "L1-07",
   "slot": 9,
   "boardings": 1672,
   "alightings": 1639,
   "load": 92
  },
  {
   "slot_id": "L1-07",
   "slot": 10,
   "boardings": 2584,
   "alightings": 2383,
   "load": 104
  },
  {
   "slot_id": "L1-07",
   "slot": 11,
   "boardings": 988,
   "alightings": 1266,
   "load": 86
  },
  {
   "slot_id": "L1-07",
   "slot": 12,
   "boardings": 456,
   "alightings": 953,
   "load": 74
  },
  {
   "slot_id": "L1-08",
   "slot": 1,
   "boardings": 73,
   "alightings": 88,
   "load": 49
  },
  {
   "slot_id": "L1-08",
   "slot": 2,
   "boardings": 31,
   "alightings": 44,
   "load": 45
  },
  {
   "slot_id": "L1-08",
   "slot": 3,
   "boardings": 52,
   "alightings": 66,
   "load": 47
  },
  {
   "slot_id": "L1-08",
   "slot": 4,
   "boardings": 365,
   "alightings": 766,
   "load": 59
  },
  {
   "slot_id": "L1-08",
   "slot": 5,
   "boardings": 1042,
   "alightings": 3173,
   "load": 70
  },
  {
   "slot_id": "L1-08",
   "slot": 6,
   "boardings": 990,
   "alightings": 1094,
   "load": 63
  },
  {
   "slot_id": "L1-08",
   "slot": 7,
   "boardings": 938,
   "alightings": 930,
   "load": 60
  },
  {
   "slot_id": "L1-08",
   "slot": 8,
   "boardings": 938,
   "alightings": 875,
   "load": 60
  },
  {
   "slot_id": "L1-08",
   "slot": 9,
   "boardings": 1719,
   "alightings": 1039,
   "load": 75
  },
  {
   "slot_id": "L1-08",
   "slot": 10,
   "boardings": 2501,
   "alightings": 1204,
   "load": 84
  },
  {
   "slot_id": "L1-08",
   "slot": 11,
   "boardings": 1303,
   "alightings": 875,
   "load": 68
  },
  {
   "slot_id": "L1-08",
   "slot": 12,
   "boardings": 469,
   "alightings": 788,
   "load": 51
  },
  {
   "slot_id": "L1-09",
   "slot": 1,
   "boardings": 94,
   "alightings": 110,
   "load": 47
  },
  {
   "slot_id": "L1-09",
   "slot": 2,
   "boardings": 40,
   "alightings": 55,
   "load": 44
  },
  {
   "slot_id": "L1-09",
   "slot": 3,
   "boardings": 67,
   "alightings": 82,
   "load": 46
  },
  {
   "slot_id": "L1-09",
   "slot": 4,
   "boardings": 471,
   "alightings": 961,
   "load": 54
  },
  {
   "slot_id": "L1-09",
   "slot": 5,
   "boardings": 1346,
   "alightings": 3981,
   "load": 63
  },
  {
   "slot_id": "L1-09",
   "slot": 6,
   "boardings": 1279,
   "alightings": 1373,
   "load": 58
  },
  {
   "slot_id": "L1-09",
   "slot": 7,
   "boardings": 1211,
   "alightings": 1167,
   "load": 55
  },
  {
   "slot_id": "L1-09",
   "slot": 8,
   "boardings": 1211,
   "alightings": 1098,
   "load": 55
  },
  {
   "slot_id": "L1-09",
   "slot": 9,
   "boardings": 2221,
   "alightings": 1304,
   "load": 66
  },
  {
   "slot_id": "L1-09",
   "slot": 10,
   "boardings": 3230,
   "alightings": 1510,
   "load": 73
  },
  {
   "slot_id": "L1-09",
   "slot": 11,
   "boardings": 1683,
   "alightings": 1098,
   "load": 61
  },
  {
   "slot_id": "L1-09",
   "slot": 12,
   "boardings": 606,
   "alightings": 988,
   "load": 48
  },
  {
   "slot_id": "L1-10",
   "slot": 1,
   "boardings": 301,
   "alightings": 261,
   "load": 68
  },
  {
   "slot_id": "L1-10",
   "slot": 2,
   "boardings": 150,
   "alightings": 130,
   "load": 64
  },
  {
   "slot_id": "L1-10",
   "slot": 3,
   "boardings": 207,
   "alightings": 186,
   "load": 66
  },
  {
   "slot_id": "L1-10",
   "slot": 4,
   "boardings": 1316,
   "alightings": 1303,
   "load": 82
  },
  {
   "slot_id": "L1-10",
   "slot": 5,
   "boardings": 3760,
   "alightings": 3164,
   "load": 104
  },
  {
   "slot_id": "L1-10",
   "slot": 6,
   "boardings": 2162,
   "alightings": 2140,
   "load": 88
  },
  {
   "slot_id": "L1-10",
   "slot": 7,
   "boardings": 1974,
   "alightings": 1954,
   "load": 84
  },
  {
   "slot_id": "L1-10",
   "slot": 8,
   "boardings": 1880,
   "alightings": 1861,
   "load": 83
  },
  {
   "slot_id": "L1-10",
   "slot": 9,
   "boardings": 2068,
   "alightings": 2047,
   "load": 90
  },
  {
   "slot_id": "L1-10",
   "slot": 10,
   "boardings": 3196,
   "alightings": 2978,
   "load": 104
  },
  {
   "slot_id": "L1-10",
   "slot": 11,
   "boardings": 1222,
   "alightings": 1582,
   "load": 84
  },
  {
   "slot_id": "L1-10",
   "slot": 12,
   "boardings": 564,
   "alightings": 1191,
   "load": 71
  },
  {
   "slot_id": "L1-11",
   "slot": 1,
   "boardings": 85,
   "alightings": 65,
   "load": 53
  },
  {
   "slot_id": "L1-11",
   "slot": 2,
   "boardings": 34,
   "alightings": 33,
   "load": 49
  },
  {
   "slot_id": "L1-11",
   "slot": 3,
   "boardings": 51,
   "alightings": 49,
   "load": 51
  },
  {
   "slot_id": "L1-11",
   "slot": 4,
   "boardings": 724,
   "alightings": 368,
   "load": 67
  },
  {
   "slot_id": "L1-11",
   "slot": 5,
   "boardings": 2300,
   "alightings": 450,
   "load": 89
  },
  {
   "slot_id": "L1-11",
   "slot": 6,
   "boardings": 809,
   "alightings": 491,
   "load": 71
  },
  {
   "slot_id": "L1-11",
   "slot": 7,
   "boardings": 682,
   "alightings": 573,
   "load": 62
  },
  {
   "slot_id": "L1-11",
   "slot": 8,
   "boardings": 682,
   "alightings": 654,
   "load": 62
  },
  {
   "slot_id": "L1-11",
   "slot": 9,
   "boardings": 852,
   "alightings": 1063,
   "load": 73
  },
  {
   "slot_id": "L1-11",
   "slot": 10,
   "boardings": 1278,
   "alightings": 2127,
   "load": 82
  },
  {
   "slot_id": "L1-11",
   "slot": 11,
   "boardings": 767,
   "alightings": 1227,
   "load": 67
  },
  {
   "slot_id": "L1-11",
   "slot": 12,
   "boardings": 256,
   "alightings": 1080,
   "load": 55
  },
  {
   "slot_id": "L1-12",
   "slot": 1,
   "boardings": 339,
   "alightings": 306,
   "load": 75
  },
  {
   "slot_id": "L1-12",
   "slot": 2,
   "boardings": 170,
   "alightings": 153,
   "load": 72
  },
  {
   "slot_id": "L1-12",
   "slot": 3,
   "boardings": 233,
   "alightings": 218,
   "load": 73
  },
  {
   "slot_id": "L1-12",
   "slot": 4,
   "boardings": 1484,
   "alightings": 1529,
   "load": 83
  },
  {
   "slot_id": "L1-12",
   "slot": 5,
   "boardings": 4240,
   "alightings": 3712,
   "load": 97
  },
  {
   "slot_id": "L1-12",
   "slot": 6,
   "boardings": 2438,
   "alightings": 2511,
   "load": 87
  },
  {
   "slot_id": "L1-12",
   "slot": 7,
   "boardings": 2226,
   "alightings": 2293,
   "load": 85
  },
  {
   "slot_id": "L1-12",
   "slot": 8,
   "boardings": 2120,
   "alightings": 2184,
   "load": 84
  },
  {
   "slot_id": "L1-12",
   "slot": 9,
   "boardings": 2332,
   "alightings": 2402,
   "load": 89
  },
  {
   "slot_id": "L1-12",
   "slot": 10,
   "boardings": 3604,
   "alightings": 3494,
   "load": 97
  },
  {
   "slot_id": "L1-12",
   "slot": 11,
   "boardings": 1378,
   "alightings": 1856,
   "load": 85
  },
  {
   "slot_id": "L1-12",
   "slot": 12,
   "boardings": 636,
   "alightings": 1398,
   "load": 76
  },
  {
   "slot_id": "L2-01",
   "slot": 1,
   "boardings": 146,
   "alightings": 117,
   "load": 42
  },
  {
   "slot_id": "L2-01",
   "slot": 2,
   "boardings": 58,
   "alightings": 57,
   "load": 38
  },
  {
   "slot_id": "L2-01",
   "slot": 3,
   "boardings": 88,
   "alightings": 87,
   "load": 40
  },
  {
   "slot_id": "L2-01",
   "slot": 4,
   "boardings": 1241,
   "alightings": 657,
   "load": 60
  },
  {
   "slot_id": "L2-01",
   "slot": 5,
   "boardings": 3942,
   "alightings": 803,
   "load": 90
  },
  {
   "slot_id": "L2-01",
   "slot": 6,
   "boardings": 1387,
   "alightings": 876,
   "load": 66
  },
  {
   "slot_id": "L2-01",
   "slot": 7,
   "boardings": 1168,
   "alightings": 1022,
   "load": 54
  },
  {
   "slot_id": "L2-01",
   "slot": 8,
   "boardings": 1168,
   "alightings": 1167,
   "load": 54
  },
  {
   "slot_id": "L2-01",
   "slot": 9,
   "boardings": 1460,
   "alightings": 1898,
   "load": 68
  },
  {
   "slot_id": "L2-01",
   "slot": 10,
   "boardings": 2190,
   "alightings": 3796,
   "load": 80
  },
  {
   "slot_id": "L2-01",
   "slot": 11,
   "boardings": 1314,
   "alightings": 2190,
   "load": 60
  },
  {
   "slot_id": "L2-01",
   "slot": 12,
   "boardings": 438,
   "alightings": 1927,
   "load": 44
  },
  {
   "slot_id": "L2-02",
   "slot": 1,
   "boardings": 176,
   "alightings": 137,
   "load": 40
  },
  {
   "slot_id": "L2-02",
   "slot": 2,
   "boardings": 71,
   "alightings": 68,
   "load": 38
  },
  {
   "slot_id": "L2-02",
   "slot": 3,
   "boardings": 106,
   "alightings": 103,
   "load": 38
  },
  {
   "slot_id": "L2-02",
   "slot": 4,
   "boardings": 1499,
   "alightings": 770,
   "load": 55
  },
  {
   "slot_id": "L2-02",
   "slot": 5,
   "boardings": 4763,
   "alightings": 941,
   "load": 80
  },
  {
   "slot_id": "L2-02",
   "slot": 6,
   "boardings": 1676,
   "alightings": 1027,
   "load": 60
  },
  {
   "slot_id": "L2-02",
   "slot": 7,
   "boardings": 1411,
   "alightings": 1198,
   "load": 50
  },
  {
   "slot_id": "L2-02",
   "slot": 8,
   "boardings": 1411,
   "alightings": 1369,
   "load": 50
  },
  {
   "slot_id": "L2-02",
   "slot": 9,
   "boardings": 1764,
   "alightings": 2224,
   "load": 62
  },
  {
   "slot_id": "L2-02",
   "slot": 10,
   "boardings": 2646,
   "alightings": 4449,
   "load": 72
  },
  {
   "slot_id": "L2-02",
   "slot": 11,
   "boardings": 1588,
   "alightings": 2567,
   "load": 55
  },
  {
   "slot_id": "L2-02",
   "slot": 12,
   "boardings": 529,
   "alightings": 2259,
   "load": 42
  },
  {
   "slot_id": "L2-03",
   "slot": 1,
   "boardings": 97,
   "alightings": 80,
   "load": 38
  },
  {
   "slot_id": "L2-03",
   "slot": 2,
   "boardings": 39,
   "alightings": 40,
   "load": 38
  },
  {
   "slot_id": "L2-03",
   "slot": 3,
   "boardings": 58,
   "alightings": 60,
   "load": 38
  },
  {
   "slot_id": "L2-03",
   "slot": 4,
   "boardings": 821,
   "alightings": 452,
   "load": 50
  },
  {
   "slot_id": "L2-03",
   "slot": 5,
   "boardings": 2608,
   "alightings": 553,
   "load": 70
  },
  {
   "slot_id": "L2-03",
   "slot": 6,
   "boardings": 918,
   "alightings": 603,
   "load": 54
  },
  {
   "slot_id": "L2-03",
   "slot": 7,
   "boardings": 773,
   "alightings": 703,
   "load": 46
  },
  {
   "slot_id": "L2-03",
   "slot": 8,
   "boardings": 773,
   "alightings": 804,
   "load": 46
  },
  {
   "slot_id": "L2-03",
   "slot": 9,
   "boardings": 966,
   "alightings": 1306,
   "load": 56
  },
  {
   "slot_id": "L2-03",
   "slot": 10,
   "boardings": 1449,
   "alightings": 2612,
   "load": 64
  },
  {
   "slot_id": "L2-03",
   "slot": 11,
   "boardings": 869,
   "alightings": 1507,
   "load": 50
  },
  {
   "slot_id": "L2-03",
   "slot": 12,
   "boardings": 290,
   "alightings": 1326,
   "load": 40
  },
  {
   "slot_id": "L2-04",
   "slot": 1,
   "boardings": 253,
   "alightings": 223,
   "load": 74
  },
  {
   "slot_id": "L2-04",
   "slot": 2,
   "boardings": 126,
   "alightings": 112,
   "load": 72
  },
  {
   "slot_id": "L2-04",
   "slot": 3,
   "boardings": 174,
   "alightings": 160,
   "load": 73
  },
  {
   "slot_id": "L2-04",
   "slot": 4,
   "boardings": 1106,
   "alightings": 1117,
   "load": 82
  },
  {
   "slot_id": "L2-04",
   "slot": 5,
   "boardings": 3160,
   "alightings": 2713,
   "load": 94
  },
  {
   "slot_id": "L2-04",
   "slot": 6,
   "boardings": 1817,
   "alightings": 1835,
   "load": 85
  },
  {
   "slot_id": "L2-04",
   "slot": 7,
   "boardings": 1659,
   "alightings": 1676,
   "load": 83
  },
  {
   "slot_id": "L2-04",
   "slot": 8,
   "boardings": 1580,
   "alightings": 1596,
   "load": 82
  },
  {
   "slot_id": "L2-04",
   "slot": 9,
   "boardings": 1738,
   "alightings": 1755,
   "load": 86
  },
  {
   "slot_id": "L2-04",
   "slot": 10,
   "boardings": 2686,
   "alightings": 2553,
   "load": 94
  },
  {
   "slot_id": "L2-04",
   "slot": 11,
   "boardings": 1027,
   "alightings": 1356,
   "load": 83
  },
  {
   "slot_id": "L2-04",
   "slot": 12,
   "boardings": 474,
   "alightings": 1021,
   "load": 76
  },
  {
   "slot_id": "L2-05",
   "slot": 1,
   "boardings": 220,
   "alightings": 185,
   "load": 46
  },
  {
   "slot_id": "L2-05",
   "slot": 2,
   "boardings": 94,
   "alightings": 93,
   "load": 42
  },
  {
   "slot_id": "L2-05",
   "slot": 3,
   "boardings": 157,
   "alightings": 139,
   "load": 44
  },
  {
   "slot_id": "L2-05",
   "slot": 4,
   "boardings": 1102,
   "alightings": 926,
   "load": 62
  },
  {
   "slot_id": "L2-05",
   "slot": 5,
   "boardings": 2833,
   "alightings": 2314,
   "load": 79
  },
  {
   "slot_id": "L2-05",
   "slot": 6,
   "boardings": 1653,
   "alightings": 1543,
   "load": 66
  },
  {
   "slot_id": "L2-05",
   "slot": 7,
   "boardings": 1495,
   "alightings": 1465,
   "load": 62
  },
  {
   "slot_id": "L2-05",
   "slot": 8,
   "boardings": 1417,
   "alightings": 1388,
   "load": 61
  },
  {
   "slot_id": "L2-05",
   "slot": 9,
   "boardings": 1810,
   "alightings": 1851,
   "load": 68
  },
  {
   "slot_id": "L2-05",
   "slot": 10,
   "boardings": 2833,
   "alightings": 2622,
   "load": 81
  },
  {
   "slot_id": "L2-05",
   "slot": 11,
   "boardings": 1448,
   "alightings": 1620,
   "load": 64
  },
  {
   "slot_id": "L2-05",
   "slot": 12,
   "boardings": 677,
   "alightings": 1280,
   "load": 48
  },
  {
   "slot_id": "L2-06",
   "slot": 1,
   "boardings": 54,
   "alightings": 65,
   "load": 42
  },
  {
   "slot_id": "L2-06",
   "slot": 2,
   "boardings": 23,
   "alightings": 33,
   "load": 38
  },
  {
   "slot_id": "L2-06",
   "slot": 3,
   "boardings": 39,
   "alightings": 49,
   "load": 40
  },
  {
   "slot_id": "L2-06",
   "slot": 4,
   "boardings": 272,
   "alightings": 570,
   "load": 53
  },
  {
   "slot_id": "L2-06",
   "slot": 5,
   "boardings": 776,
   "alightings": 2363,
   "load": 65
  },
  {
   "slot_id": "L2-06",
   "slot": 6,
   "boardings": 737,
   "alightings": 815,
   "load": 58
  },
  {
   "slot_id": "L2-06",
   "slot": 7,
   "boardings": 698,
   "alightings": 693,
   "load": 55
  },
  {
   "slot_id": "L2-06",
   "slot": 8,
   "boardings": 698,
   "alightings": 652,
   "load": 55
  },
  {
   "slot_id": "L2-06",
   "slot": 9,
   "boardings": 1280,
   "alightings": 774,
   "load": 71
  },
  {
   "slot_id": "L2-06",
   "slot": 10,
   "boardings": 1862,
   "alightings": 896,
   "load": 82
  },
  {
   "slot_id": "L2-06",
   "slot": 11,
   "boardings": 970,
   "alightings": 652,
   "load": 64
  },
  {
   "slot_id": "L2-06",
   "slot": 12,
   "boardings": 349,
   "alightings": 587,
   "load": 44
  },
  {
   "slot_id": "L2-07",
   "slot": 1,
   "boardings": 310,
   "alightings": 277,
   "load": 71
  },
  {
   "slot_id": "L2-07",
   "slot": 2,
   "boardings": 155,
   "alightings": 139,
   "load": 68
  },
  {
   "slot_id": "L2-07",
   "slot": 3,
   "boardings": 213,
   "alightings": 198,
   "load": 69
  },
  {
   "slot_id": "L2-07",
   "slot": 4,
   "boardings": 1358,
   "alightings": 1385,
   "load": 79
  },
  {
   "slot_id": "L2-07",
   "slot": 5,
   "boardings": 3880,
   "alightings": 3364,
   "load": 93
  },
  {
   "slot_id": "L2-07",
   "slot": 6,
   "boardings": 2231,
   "alightings": 2276,
   "load": 83
  },
  {
   "slot_id": "L2-07",
   "slot": 7,
   "boardings": 2037,
   "alightings": 2078,
   "load": 81
  },
  {
   "slot_id": "L2-07",
   "slot": 8,
   "boardings": 1940,
   "alightings": 1979,
   "load": 80
  },
  {
   "slot_id": "L2-07",
   "slot": 9,
   "boardings": 2134,
   "alightings": 2177,
   "load": 85
  },
  {
   "slot_id": "L2-07",
   "slot": 10,
   "boardings": 3298,
   "alightings": 3166,
   "load": 93
  },
  {
   "slot_id": "L2-07",
   "slot": 11,
   "boardings": 1261,
   "alightings": 1682,
   "load": 81
  },
  {
   "slot_id": "L2-07",
   "slot": 12,
   "boardings": 582,
   "alightings": 1266,
   "load": 72
  },
  {
   "slot_id": "L2-08",
   "slot": 1,
   "boardings": 221,
   "alightings": 249,
   "load": 48
  },
  {
   "slot_id": "L2-08",
   "slot": 2,
   "boardings": 95,
   "alightings": 125,
   "load": 42
  },
  {
   "slot_id": "L2-08",
   "slot": 3,
   "boardings": 158,
   "alightings": 187,
   "load": 46
  },
  {
   "slot_id": "L2-08",
   "slot": 4,
   "boardings": 1103,
   "alightings": 2183,
   "load": 62
  },
  {
   "slot_id": "L2-08",
   "slot": 5,
   "boardings": 3150,
   "alightings": 9044,
   "load": 79
  },
  {
   "slot_id": "L2-08",
   "slot": 6,
   "boardings": 2993,
   "alightings": 3119,
   "load": 70
  },
  {
   "slot_id": "L2-08",
   "slot": 7,
   "boardings": 2835,
   "alightings": 2651,
   "load": 65
  },
  {
   "slot_id": "L2-08",
   "slot": 8,
   "boardings": 2835,
   "alightings": 2495,
   "load": 65
  },
  {
   "slot_id": "L2-08",
   "slot": 9,
   "boardings": 5198,
   "alightings": 2963,
   "load": 86
  },
  {
   "slot_id": "L2-08",
   "slot": 10,
   "boardings": 7560,
   "alightings": 3430,
   "load": 101
  },
  {
   "slot_id": "L2-08",
   "slot": 11,
   "boardings": 3938,
   "alightings": 2495,
   "load": 77
  },
  {
   "slot_id": "L2-08",
   "slot": 12,
   "boardings": 1418,
   "alightings": 2245,
   "load": 50
  },
  {
   "slot_id": "L2-09",
   "slot": 1,
   "boardings": 118,
   "alightings": 130,
   "load": 46
  },
  {
   "slot_id": "L2-09",
   "slot": 2,
   "boardings": 51,
   "alightings": 65,
   "load": 41
  },
  {
   "slot_id": "L2-09",
   "slot": 3,
   "boardings": 84,
   "alightings": 97,
   "load": 44
  },
  {
   "slot_id": "L2-09",
   "slot": 4,
   "boardings": 591,
   "alightings": 1134,
   "load": 58
  },
  {
   "slot_id": "L2-09",
   "slot": 5,
   "boardings": 1688,
   "alightings": 4699,
   "load": 72
  },
  {
   "slot_id": "L2-09",
   "slot": 6,
   "boardings": 1604,
   "alightings": 1621,
   "load": 64
  },
  {
   "slot_id": "L2-09",
   "slot": 7,
   "boardings": 1519,
   "alightings": 1377,
   "load": 60
  },
  {
   "slot_id": "L2-09",
   "slot": 8,
   "boardings": 1519,
   "alightings": 1296,
   "load": 60
  },
  {
   "slot_id": "L2-09",
   "slot": 9,
   "boardings": 2785,
   "alightings": 1539,
   "load": 78
  },
  {
   "slot_id": "L2-09",
   "slot": 10,
   "boardings": 4051,
   "alightings": 1783,
   "load": 90
  },
  {
   "slot_id": "L2-09",
   "slot": 11,
   "boardings": 2110,
   "alightings": 1296,
   "load": 70
  },
  {
   "slot_id": "L2-09",
   "slot": 12,
   "boardings": 760,
   "alightings": 1167,
   "load": 48
  },
  {
   "slot_id": "L2-10",
   "slot": 1,
   "boardings": 368,
   "alightings": 332,
   "load": 67
  },
  {
   "slot_id": "L2-10",
   "slot": 2,
   "boardings": 184,
   "alightings": 166,
   "load": 64
  },
  {
   "slot_id": "L2-10",
   "slot": 3,
   "boardings": 253,
   "alightings": 237,
   "load": 66
  },
  {
   "slot_id": "L2-10",
   "slot": 4,
   "boardings": 1610,
   "alightings": 1658,
   "load": 77
  },
  {
   "slot_id": "L2-10",
   "slot": 5,
   "boardings": 4600,
   "alightings": 4027,
   "load": 93
  },
  {
   "slot_id": "L2-10",
   "slot": 6,
   "boardings": 2645,
   "alightings": 2724,
   "load": 82
  },
  {
   "slot_id": "L2-10",
   "slot": 7,
   "boardings": 2415,
   "alightings": 2487,
   "load": 78
  },
  {
   "slot_id": "L2-10",
   "slot": 8,
   "boardings": 2300,
   "alightings": 2369,
   "load": 78
  },
  {
   "slot_id": "L2-10",
   "slot": 9,
   "boardings": 2530,
   "alightings": 2606,
   "load": 83
  },
  {
   "slot_id": "L2-10",
   "slot": 10,
   "boardings": 3910,
   "alightings": 3790,
   "load": 93
  },
  {
   "slot_id": "L2-10",
   "slot": 11,
   "boardings": 1495,
   "alightings": 2014,
   "load": 78
  },
  {
   "slot_id": "L2-10",
   "slot": 12,
   "boardings": 690,
   "alightings": 1516,
   "load": 69
  },
  {
   "slot_id": "L2-11",
   "slot": 1,
   "boardings": 119,
   "alightings": 96,
   "load": 42
  },
  {
   "slot_id": "L2-11",
   "slot": 2,
   "boardings": 48,
   "alightings": 47,
   "load": 39
  },
  {
   "slot_id": "L2-11",
   "slot": 3,
   "boardings": 72,
   "alightings": 71,
   "load": 41
  },
  {
   "slot_id": "L2-11",
   "slot": 4,
   "boardings": 1015,
   "alightings": 537,
   "load": 51
  },
  {
   "slot_id": "L2-11",
   "slot": 5,
   "boardings": 3224,
   "alightings": 657,
   "load": 66
  },
  {
   "slot_id": "L2-11",
   "slot": 6,
   "boardings": 1134,
   "alightings": 716,
   "load": 54
  },
  {
   "slot_id": "L2-11",
   "slot": 7,
   "boardings": 955,
   "alightings": 836,
   "load": 48
  },
  {
   "slot_id": "L2-11",
   "slot": 8,
   "boardings": 955,
   "alightings": 954,
   "load": 48
  },
  {
   "slot_id": "L2-11",
   "slot": 9,
   "boardings": 1194,
   "alightings": 1552,
   "load": 55
  },
  {
   "slot_id": "L2-11",
   "slot": 10,
   "boardings": 1791,
   "alightings": 3104,
   "load": 61
  },
  {
   "slot_id": "L2-11",
   "slot": 11,
   "boardings": 1075,
   "alightings": 1791,
   "load": 51
  },
  {
   "slot_id": "L2-11",
   "slot": 12,
   "boardings": 358,
   "alightings": 1576,
   "load": 43
  },
  {
   "slot_id": "L2-12",
   "slot": 1,
   "boardings": 243,
   "alightings": 206,
   "load": 69
  },
  {
   "slot_id": "L2-12",
   "slot": 2,
   "boardings": 122,
   "alightings": 103,
   "load": 65
  },
  {
   "slot_id": "L2-12",
   "slot": 3,
   "boardings": 167,
   "alightings": 147,
   "load": 67
  },
  {
   "slot_id": "L2-12",
   "slot": 4,
   "boardings": 1064,
   "alightings": 1032,
   "load": 83
  },
  {
   "slot_id": "L2-12",
   "slot": 5,
   "boardings": 3040,
   "alightings": 2506,
   "load": 105
  },
  {
   "slot_id": "L2-12",
   "slot": 6,
   "boardings": 1748,
   "alightings": 1696,
   "load": 89
  },
  {
   "slot_id": "L2-12",
   "slot": 7,
   "boardings": 1596,
   "alightings": 1548,
   "load": 85
  },
  {
   "slot_id": "L2-12",
   "slot": 8,
   "boardings": 1520,
   "alightings": 1474,
   "load": 84
  },
  {
   "slot_id": "L2-12",
   "slot": 9,
   "boardings": 1672,
   "alightings": 1622,
   "load": 91
  },
  {
   "slot_id": "L2-12",
   "slot": 10,
   "boardings": 2584,
   "alightings": 2359,
   "load": 105
  },
  {
   "slot_id": "L2-12",
   "slot": 11,
   "boardings": 988,
   "alightings": 1253,
   "load": 85
  },
  {
   "slot_id": "L2-12",
   "slot": 12,
   "boardings": 456,
   "alightings": 944,
   "load": 72
  },
  {
   "slot_id": "L3-01",
   "slot": 1,
   "boardings": 70,
   "alightings": 58,
   "load": 48
  },
  {
   "slot_id": "L3-01",
   "slot": 2,
   "boardings": 28,
   "alightings": 29,
   "load": 44
  },
  {
   "slot_id": "L3-01",
   "slot": 3,
   "boardings": 42,
   "alightings": 44,
   "load": 46
  },
  {
   "slot_id": "L3-01",
   "slot": 4,
   "boardings": 595,
   "alightings": 328,
   "load": 62
  },
  {
   "slot_id": "L3-01",
   "slot": 5,
   "boardings": 1890,
   "alightings": 400,
   "load": 84
  },
  {
   "slot_id": "L3-01",
   "slot": 6,
   "boardings": 665,
   "alightings": 437,
   "load": 66
  },
  {
   "slot_id": "L3-01",
   "slot": 7,
   "boardings": 560,
   "alightings": 510,
   "load": 57
  },
  {
   "slot_id": "L3-01",
   "slot": 8,
   "boardings": 560,
   "alightings": 582,
   "load": 57
  },
  {
   "slot_id": "L3-01",
   "slot": 9,
   "boardings": 700,
   "alightings": 946,
   "load": 68
  },
  {
   "slot_id": "L3-01",
   "slot": 10,
   "boardings": 1050,
   "alightings": 1893,
   "load": 77
  },
  {
   "slot_id": "L3-01",
   "slot": 11,
   "boardings": 630,
   "alightings": 1092,
   "load": 62
  },
  {
   "slot_id": "L3-01",
   "slot": 12,
   "boardings": 210,
   "alightings": 961,
   "load": 50
  },
  {
   "slot_id": "L3-02",
   "slot": 1,
   "boardings": 100,
   "alightings": 81,
   "load": 46
  },
  {
   "slot_id": "L3-02",
   "slot": 2,
   "boardings": 40,
   "alightings": 41,
   "load": 43
  },
  {
   "slot_id": "L3-02",
   "slot": 3,
   "boardings": 60,
   "alightings": 61,
   "load": 45
  },
  {
   "slot_id": "L3-02",
   "slot": 4,
   "boardings": 853,
   "alightings": 456,
   "load": 57
  },
  {
   "slot_id": "L3-02",
   "slot": 5,
   "boardings": 2711,
   "alightings": 558,
   "load": 74
  },
  {
   "slot_id": "L3-02",
   "slot": 6,
   "boardings": 954,
   "alightings": 608,
   "load": 60
  },
  {
   "slot_id": "L3-02",
   "slot": 7,
   "boardings": 803,
   "alightings": 710,
   "load": 53
  },
  {
   "slot_id": "L3-02",
   "slot": 8,
   "boardings": 803,
   "alightings": 811,
   "load": 53
  },
  {
   "slot_id": "L3-02",
   "slot": 9,
   "boardings": 1004,
   "alightings": 1318,
   "load": 61
  },
  {
   "slot_id": "L3-02",
   "slot": 10,
   "boardings": 1506,
   "alightings": 2636,
   "load": 68
  },
  {
   "slot_id": "L3-02",
   "slot": 11,
   "boardings": 904,
   "alightings": 1521,
   "load": 57
  },
  {
   "slot_id": "L3-02",
   "slot": 12,
   "boardings": 301,
   "alightings": 1338,
   "load": 47
  },
  {
   "slot_id": "L3-03",
   "slot": 1,
   "boardings": 131,
   "alightings": 103,
   "load": 38
  },
  {
   "slot_id": "L3-03",
   "slot": 2,
   "boardings": 52,
   "alightings": 51,
   "load": 38
  },
  {
   "slot_id": "L3-03",
   "slot": 3,
   "boardings": 78,
   "alightings": 77,
   "load": 38
  },
  {
   "slot_id": "L3-03",
   "slot": 4,
   "boardings": 1112,
   "alightings": 577,
   "load": 55
  },
  {
   "slot_id": "L3-03",
   "slot": 5,
   "boardings": 3532,
   "alightings": 705,
   "load": 85
  },
  {
   "slot_id": "L3-03",
   "slot": 6,
   "boardings": 1243,
   "alightings": 769,
   "load": 61
  },
  {
   "slot_id": "L3-03",
   "slot": 7,
   "boardings": 1046,
   "alightings": 897,
   "load": 49
  },
  {
   "slot_id": "L3-03",
   "slot": 8,
   "boardings": 1046,
   "alightings": 1025,
   "load": 49
  },
  {
   "slot_id": "L3-03",
   "slot": 9,
   "boardings": 1308,
   "alightings": 1666,
   "load": 63
  },
  {
   "slot_id": "L3-03",
   "slot": 10,
   "boardings": 1962,
   "alightings": 3333,
   "load": 75
  },
  {
   "slot_id": "L3-03",
   "slot": 11,
   "boardings": 1177,
   "alightings": 1923,
   "load": 55
  },
  {
   "slot_id": "L3-03",
   "slot": 12,
   "boardings": 392,
   "alightings": 1692,
   "load": 39
  },
  {
   "slot_id": "L3-04",
   "slot": 1,
   "boardings": 320,
   "alightings": 294,
   "load": 69
  },
  {
   "slot_id": "L3-04",
   "slot": 2,
   "boardings": 160,
   "alightings": 147,
   "load": 65
  },
  {
   "slot_id": "L3-04",
   "slot": 3,
   "boardings": 220,
   "alightings": 210,
   "load": 67
  },
  {
   "slot_id": "L3-04",
   "slot": 4,
   "boardings": 1400,
   "alightings": 1470,
   "load": 81
  },
  {
   "slot_id": "L3-04",
   "slot": 5,
   "boardings": 4000,
   "alightings": 3570,
   "load": 101
  },
  {
   "slot_id": "L3-04",
   "slot": 6,
   "boardings": 2300,
   "alightings": 2415,
   "load": 87
  },
  {
   "slot_id": "L3-04",
   "slot": 7,
   "boardings": 2100,
   "alightings": 2205,
   "load": 83
  },
  {
   "slot_id": "L3-04",
   "slot": 8,
   "boardings": 2000,
   "alightings": 2100,
   "load": 82
  },
  {
   "slot_id": "L3-04",
   "slot": 9,
   "boardings": 2200,
   "alightings": 2310,
   "load": 89
  },
  {
   "slot_id": "L3-04",
   "slot": 10,
   "boardings": 3400,
   "alightings": 3360,
   "load": 101
  },
  {
   "slot_id": "L3-04",
   "slot": 11,
   "boardings": 1300,
   "alightings": 1785,
   "load": 83
  },
  {
   "slot_id": "L3-04",
   "slot": 12,
   "boardings": 600,
   "alightings": 1344,
   "load": 71
  },
  {
   "slot_id": "L3-05",
   "slot": 1,
   "boardings": 114,
   "alightings": 100,
   "load": 52
  },
  {
   "slot_id": "L3-05",
   "slot": 2,
   "boardings": 49,
   "alightings": 50,
   "load": 48
  },
  {
   "slot_id": "L3-05",
   "slot": 3,
   "boardings": 81,
   "alightings": 75,
   "load": 50
  },
  {
   "slot_id": "L3-05",
   "slot": 4,
   "boardings": 570,
   "alightings": 498,
   "load": 63
  },
  {
   "slot_id": "L3-05",
   "slot": 5,
   "boardings": 1465,
   "alightings": 1245,
   "load": 76
  },
  {
   "slot_id": "L3-05",
   "slot": 6,
   "boardings": 855,
   "alightings": 830,
   "load": 66
  },
  {
   "slot_id": "L3-05",
   "slot": 7,
   "boardings": 773,
   "alightings": 789,
   "load": 63
  },
  {
   "slot_id": "L3-05",
   "slot": 8,
   "boardings": 733,
   "alightings": 747,
   "load": 62
  },
  {
   "slot_id": "L3-05",
   "slot": 9,
   "boardings": 936,
   "alightings": 996,
   "load": 68
  },
  {
   "slot_id": "L3-05",
   "slot": 10,
   "boardings": 1465,
   "alightings": 1412,
   "load": 77
  },
  {
   "slot_id": "L3-05",
   "slot": 11,
   "boardings": 749,
   "alightings": 872,
   "load": 64
  },
  {
   "slot_id": "L3-05",
   "slot": 12,
   "boardings": 350,
   "alightings": 689,
   "load": 53
  },
  {
   "slot_id": "L3-06",
   "slot": 1,
   "boardings": 78,
   "alightings": 89,
   "load": 48
  },
  {
   "slot_id": "L3-06",
   "slot": 2,
   "boardings": 34,
   "alightings": 44,
   "load": 45
  },
  {
   "slot_id": "L3-06",
   "slot": 3,
   "boardings": 56,
   "alightings": 66,
   "load": 47
  },
  {
   "slot_id": "L3-06",
   "slot": 4,
   "boardings": 391,
   "alightings": 775,
   "load": 55
  },
  {
   "slot_id": "L3-06",
   "slot": 5,
   "boardings": 1118,
   "alightings": 3210,
   "load": 100
  },
  {
   "slot_id": "L3-06",
   "slot": 6,
   "boardings": 1062,
   "alightings": 1107,
   "load": 59
  },
  {
   "slot_id": "L3-06",
   "slot": 7,
   "boardings": 1006,
   "alightings": 941,
   "load": 56
  },
  {
   "slot_id": "L3-06",
   "slot": 8,
   "boardings": 1006,
   "alightings": 885,
   "load": 56
  },
  {
   "slot_id": "L3-06",
   "slot": 9,
   "boardings": 1845,
   "alightings": 1051,
   "load": 67
  },
  {
   "slot_id": "L3-06",
   "slot": 10,
   "boardings": 2683,
   "alightings": 1217,
   "load": 74
  },
  {
   "slot_id": "L3-06",
   "slot": 11,
   "boardings": 1398,
   "alightings": 885,
   "load": 62
  },
  {
   "slot_id": "L3-06",
   "slot": 12,
   "boardings": 503,
   "alightings": 797,
   "load": 49
  },
  {
   "slot_id": "L3-07",
   "slot": 1,
   "boardings": 378,
   "alightings": 317,
   "load": 65
  },
  {
   "slot_id": "L3-07",
   "slot": 2,
   "boardings": 189,
   "alightings": 159,
   "load": 61
  },
  {
   "slot_id": "L3-07",
   "slot": 3,
   "boardings": 260,
   "alightings": 227,
   "load": 63
  },
  {
   "slot_id": "L3-07",
   "slot": 4,
   "boardings": 1652,
   "alightings": 1586,
   "load": 79
  },
  {
   "slot_id": "L3-07",
   "slot": 5,
   "boardings": 4720,
   "alightings": 3852,
   "load": 101
  },
  {
   "slot_id": "L3-07",
   "slot": 6,
   "boardings": 2714,
   "alightings": 2605,
   "load": 85
  },
  {
   "slot_id": "L3-07",
   "slot": 7,
   "boardings": 2478,
   "alightings": 2379,
   "load": 81
  },
  {
   "slot_id": "L3-07",
   "slot": 8,
   "boardings": 2360,
   "alightings": 2266,
   "load": 80
  },
  {
   "slot_id": "L3-07",
   "slot": 9,
   "boardings": 2596,
   "alightings": 2492,
   "load": 87
  },
  {
   "slot_id": "L3-07",
   "slot": 10,
   "boardings": 4012,
   "alightings": 3625,
   "load": 101
  },
  {
   "slot_id": "L3-07",
   "slot": 11,
   "boardings": 1534,
   "alightings": 1926,
   "load": 81
  },
  {
   "slot_id": "L3-07",
   "slot": 12,
   "boardings": 708,
   "alightings": 1450,
   "load": 68
  },
  {
   "slot_id": "L3-08",
   "slot": 1,
   "boardings": 121,
   "alightings": 142,
   "load": 38
  },
  {
   "slot_id": "L3-08",
   "slot": 2,
   "boardings": 52,
   "alightings": 71,
   "load": 38
  },
  {
   "slot_id": "L3-08",
   "slot": 3,
   "boardings": 86,
   "alightings": 107,
   "load": 38
  },
  {
   "slot_id": "L3-08",
   "slot": 4,
   "boardings": 604,
   "alightings": 1244,
   "load": 48
  },
  {
   "slot_id": "L3-08",
   "slot": 5,
   "boardings": 1726,
   "alightings": 5156,
   "load": 60
  },
  {
   "slot_id": "L3-08",
   "slot": 6,
   "boardings": 1640,
   "alightings": 1778,
   "load": 53
  },
  {
   "slot_id": "L3-08",
   "slot": 7,
   "boardings": 1553,
   "alightings": 1511,
   "load": 50
  },
  {
   "slot_id": "L3-08",
   "slot": 8,
   "boardings": 1553,
   "alightings": 1422,
   "load": 50
  },
  {
   "slot_id": "L3-08",
   "slot": 9,
   "boardings": 2848,
   "alightings": 1689,
   "load": 66
  },
  {
   "slot_id": "L3-08",
   "slot": 10,
   "boardings": 4142,
   "alightings": 1956,
   "load": 77
  },
  {
   "slot_id": "L3-08",
   "slot": 11,
   "boardings": 2158,
   "alightings": 1422,
   "load": 59
  },
  {
   "slot_id": "L3-08",
   "slot": 12,
   "boardings": 777,
   "alightings": 1280,
   "load": 39
  },
  {
   "slot_id": "L3-09",
   "slot": 1,
   "boardings": 65,
   "alightings": 74,
   "load": 52
  },
  {
   "slot_id": "L3-09",
   "slot": 2,
   "boardings": 28,
   "alightings": 37,
   "load": 49
  },
  {
   "slot_id": "L3-09",
   "slot": 3,
   "boardings": 46,
   "alightings": 56,
   "load": 51
  },
  {
   "slot_id": "L3-09",
   "slot": 4,
   "boardings": 325,
   "alightings": 650,
   "load": 60
  },
  {
   "slot_id": "L3-09",
   "slot": 5,
   "boardings": 928,
   "alightings": 2691,
   "load": 70
  },
  {
   "slot_id": "L3-09",
   "slot": 6,
   "boardings": 882,
   "alightings": 928,
   "load": 65
  },
  {
   "slot_id": "L3-09",
   "slot": 7,
   "boardings": 835,
   "alightings": 789,
   "load": 62
  },
  {
   "slot_id": "L3-09",
   "slot": 8,
   "boardings": 835,
   "alightings": 742,
   "load": 62
  },
  {
   "slot_id": "L3-09",
   "slot": 9,
   "boardings": 1531,
   "alightings": 882,
   "load": 74
  },
  {
   "slot_id": "L3-09",
   "slot": 10,
   "boardings": 2227,
   "alightings": 1021,
   "load": 83
  },
  {
   "slot_id": "L3-09",
   "slot": 11,
   "boardings": 1160,
   "alightings": 742,
   "load": 69
  },
  {
   "slot_id": "L3-09",
   "slot": 12,
   "boardings": 418,
   "alightings": 668,
   "load": 53
  },
  {
   "slot_id": "L3-10",
   "slot": 1,
   "boardings": 272,
   "alightings": 231,
   "load": 71
  },
  {
   "slot_id": "L3-10",
   "slot": 2,
   "boardings": 136,
   "alightings": 115,
   "load": 66
  },
  {
   "slot_id": "L3-10",
   "slot": 3,
   "boardings": 187,
   "alightings": 165,
   "load": 68
  },
  {
   "slot_id": "L3-10",
   "slot": 4,
   "boardings": 1190,
   "alightings": 1154,
   "load": 85
  },
  {
   "slot_id": "L3-10",
   "slot": 5,
   "boardings": 3400,
   "alightings": 2803,
   "load": 109
  },
  {
   "slot_id": "L3-10",
   "slot": 6,
   "boardings": 1955,
   "alightings": 1896,
   "load": 92
  },
  {
   "slot_id": "L3-10",
   "slot": 7,
   "boardings": 1785,
   "alightings": 1731,
   "load": 88
  },
  {
   "slot_id": "L3-10",
   "slot": 8,
   "boardings": 1700,
   "alightings": 1649,
   "load": 86
  },
  {
   "slot_id": "L3-10",
   "slot": 9,
   "boardings": 1870,
   "alightings": 1814,
   "load": 95
  },
  {
   "slot_id": "L3-10",
   "slot": 10,
   "boardings": 2890,
   "alightings": 2638,
   "load": 109
  },
  {
   "slot_id": "L3-10",
   "slot": 11,
   "boardings": 1105,
   "alightings": 1402,
   "load": 88
  },
  {
   "slot_id": "L3-10",
   "slot": 12,
   "boardings": 510,
   "alightings": 1055,
   "load": 73
  },
  {
   "slot_id": "L3-11",
   "slot": 1,
   "boardings": 154,
   "alightings": 128,
   "load": 41
  },
  {
   "slot_id": "L3-11",
   "slot": 2,
   "boardings": 61,
   "alightings": 64,
   "load": 38
  },
  {
   "slot_id": "L3-11",
   "slot": 3,
   "boardings": 92,
   "alightings": 96,
   "load": 39
  },
  {
   "slot_id": "L3-11",
   "slot": 4,
   "boardings": 1306,
   "alightings": 719,
   "load": 56
  },
  {
   "slot_id": "L3-11",
   "slot": 5,
   "boardings": 4147,
   "alightings": 879,
   "load": 81
  },
  {
   "slot_id": "L3-11",
   "slot": 6,
   "boardings": 1459,
   "alightings": 958,
   "load": 61
  },
  {
   "slot_id": "L3-11",
   "slot": 7,
   "boardings": 1229,
   "alightings": 1118,
   "load": 51
  },
  {
   "slot_id": "L3-11",
   "slot": 8,
   "boardings": 1229,
   "alightings": 1278,
   "load": 51
  },
  {
   "slot_id": "L3-11",
   "slot": 9,
   "boardings": 1536,
   "alightings": 2077,
   "load": 63
  },
  {
   "slot_id": "L3-11",
   "slot": 10,
   "boardings": 2304,
   "alightings": 4153,
   "load": 73
  },
  {
   "slot_id": "L3-11",
   "slot": 11,
   "boardings": 1382,
   "alightings": 2396,
   "load": 56
  },
  {
   "slot_id": "L3-11",
   "slot": 12,
   "boardings": 461,
   "alightings": 2109,
   "load": 43
  },
  {
   "slot_id": "L3-12",
   "slot": 1,
   "boardings": 310,
   "alightings": 274,
   "load": 68
  },
  {
   "slot_id": "L3-12",
   "slot": 2,
   "boardings": 155,
   "alightings": 137,
   "load": 65
  },
  {
   "slot_id": "L3-12",
   "slot": 3,
   "boardings": 213,
   "alightings": 196,
   "load": 67
  },
  {
   "slot_id": "L3-12",
   "slot": 4,
   "boardings": 1358,
   "alightings": 1372,
   "load": 78
  },
  {
   "slot_id": "L3-12",
   "slot": 5,
   "boardings": 3880,
   "alightings": 3331,
   "load": 94
  },
  {
   "slot_id": "L3-12",
   "slot": 6,
   "boardings": 2231,
   "alightings": 2253,
   "load": 83
  },
  {
   "slot_id": "L3-12",
   "slot": 7,
   "boardings": 2037,
   "alightings": 2057,
   "load": 79
  },
  {
   "slot_id": "L3-12",
   "slot": 8,
   "boardings": 1940,
   "alightings": 1959,
   "load": 79
  },
  {
   "slot_id": "L3-12",
   "slot": 9,
   "boardings": 2134,
   "alightings": 2155,
   "load": 84
  },
  {
   "slot_id": "L3-12",
   "slot": 10,
   "boardings": 3298,
   "alightings": 3135,
   "load": 94
  },
  {
   "slot_id": "L3-12",
   "slot": 11,
   "boardings": 1261,
   "alightings": 1665,
   "load": 79
  },
  {
   "slot_id": "L3-12",
   "slot": 12,
   "boardings": 582,
   "alightings": 1254,
   "load": 70
  },
  {
   "slot_id": "L4-01",
   "slot": 1,
   "boardings": 104,
   "alightings": 82,
   "load": 54
  },
  {
   "slot_id": "L4-01",
   "slot": 2,
   "boardings": 42,
   "alightings": 41,
   "load": 51
  },
  {
   "slot_id": "L4-01",
   "slot": 3,
   "boardings": 63,
   "alightings": 61,
   "load": 53
  },
  {
   "slot_id": "L4-01",
   "slot": 4,
   "boardings": 886,
   "alightings": 460,
   "load": 63
  },
  {
   "slot_id": "L4-01",
   "slot": 5,
   "boardings": 2813,
   "alightings": 562,
   "load": 78
  },
  {
   "slot_id": "L4-01",
   "slot": 6,
   "boardings": 990,
   "alightings": 613,
   "load": 66
  },
  {
   "slot_id": "L4-01",
   "slot": 7,
   "boardings": 834,
   "alightings": 715,
   "load": 60
  },
  {
   "slot_id": "L4-01",
   "slot": 8,
   "boardings": 834,
   "alightings": 817,
   "load": 60
  },
  {
   "slot_id": "L4-01",
   "slot": 9,
   "boardings": 1042,
   "alightings": 1328,
   "load": 67
  },
  {
   "slot_id": "L4-01",
   "slot": 10,
   "boardings": 1563,
   "alightings": 2655,
   "load": 73
  },
  {
   "slot_id": "L4-01",
   "slot": 11,
   "boardings": 938,
   "alightings": 1532,
   "load": 63
  },
  {
   "slot_id": "L4-01",
   "slot": 12,
   "boardings": 313,
   "alightings": 1348,
   "load": 55
  },
  {
   "slot_id": "L4-02",
   "slot": 1,
   "boardings": 135,
   "alightings": 113,
   "load": 45
  },
  {
   "slot_id": "L4-02",
   "slot": 2,
   "boardings": 54,
   "alightings": 57,
   "load": 40
  },
  {
   "slot_id": "L4-02",
   "slot": 3,
   "boardings": 81,
   "alightings": 85,
   "load": 43
  },
  {
   "slot_id": "L4-02",
   "slot": 4,
   "boardings": 1144,
   "alightings": 636,
   "load": 62
  },
  {
   "slot_id": "L4-02",
   "slot": 5,
   "boardings": 3634,
   "alightings": 777,
   "load": 89
  },
  {
   "slot_id": "L4-02",
   "slot": 6,
   "boardings": 1279,
   "alightings": 848,
   "load": 67
  },
  {
   "slot_id": "L4-02",
   "slot": 7,
   "boardings": 1077,
   "alightings": 989,
   "load": 56
  },
  {
   "slot_id": "L4-02",
   "slot": 8,
   "boardings": 1077,
   "alightings": 1131,
   "load": 56
  },
  {
   "slot_id": "L4-02",
   "slot": 9,
   "boardings": 1346,
   "alightings": 1837,
   "load": 69
  },
  {
   "slot_id": "L4-02",
   "slot": 10,
   "boardings": 2019,
   "alightings": 3675,
   "load": 80
  },
  {
   "slot_id": "L4-02",
   "slot": 11,
   "boardings": 1211,
   "alightings": 2120,
   "load": 62
  },
  {
   "slot_id": "L4-02",
   "slot": 12,
   "boardings": 404,
   "alightings": 1866,
   "load": 47
  },
  {
   "slot_id": "L4-03",
   "slot": 1,
   "boardings": 165,
   "alightings": 135,
   "load": 43
  },
  {
   "slot_id": "L4-03",
   "slot": 2,
   "boardings": 66,
   "alightings": 67,
   "load": 39
  },
  {
   "slot_id": "L4-03",
   "slot": 3,
   "boardings": 99,
   "alightings": 101,
   "load": 41
  },
  {
   "slot_id": "L4-03",
   "slot": 4,
   "boardings": 1403,
   "alightings": 757,
   "load": 57
  },
  {
   "slot_id": "L4-03",
   "slot": 5,
   "boardings": 4455,
   "alightings": 926,
   "load": 79
  },
  {
   "slot_id": "L4-03",
   "slot": 6,
   "boardings": 1568,
   "alightings": 1010,
   "load": 61
  },
  {
   "slot_id": "L4-03",
   "slot": 7,
   "boardings": 1320,
   "alightings": 1178,
   "load": 52
  },
  {
   "slot_id": "L4-03",
   "slot": 8,
   "boardings": 1320,
   "alightings": 1346,
   "load": 52
  },
  {
   "slot_id": "L4-03",
   "slot": 9,
   "boardings": 1650,
   "alightings": 2188,
   "load": 63
  },
  {
   "slot_id": "L4-03",
   "slot": 10,
   "boardings": 2475,
   "alightings": 4376,
   "load": 72
  },
  {
   "slot_id": "L4-03",
   "slot": 11,
   "boardings": 1485,
   "alightings": 2525,
   "load": 57
  },
  {
   "slot_id": "L4-03",
   "slot": 12,
   "boardings": 495,
   "alightings": 2222,
   "load": 45
  },
  {
   "slot_id": "L4-04",
   "slot": 1,
   "boardings": 224,
   "alightings": 194,
   "load": 68
  },
  {
   "slot_id": "L4-04",
   "slot": 2,
   "boardings": 112,
   "alightings": 97,
   "load": 65
  },
  {
   "slot_id": "L4-04",
   "slot": 3,
   "boardings": 154,
   "alightings": 139,
   "load": 66
  },
  {
   "slot_id": "L4-04",
   "slot": 4,
   "boardings": 980,
   "alightings": 970,
   "load": 76
  },
  {
   "slot_id": "L4-04",
   "slot": 5,
   "boardings": 2800,
   "alightings": 2356,
   "load": 90
  },
  {
   "slot_id": "L4-04",
   "slot": 6,
   "boardings": 1610,
   "alightings": 1594,
   "load": 80
  },
  {
   "slot_id": "L4-04",
   "slot": 7,
   "boardings": 1470,
   "alightings": 1455,
   "load": 78
  },
  {
   "slot_id": "L4-04",
   "slot": 8,
   "boardings": 1400,
   "alightings": 1386,
   "load": 77
  },
  {
   "slot_id": "L4-04",
   "slot": 9,
   "boardings": 1540,
   "alightings": 1525,
   "load": 82
  },
  {
   "slot_id": "L4-04",
   "slot": 10,
   "boardings": 2380,
   "alightings": 2218,
   "load": 90
  },
  {
   "slot_id": "L4-04",
   "slot": 11,
   "boardings": 910,
   "alightings": 1178,
   "load": 78
  },
  {
   "slot_id": "L4-04",
   "slot": 12,
   "boardings": 420,
   "alightings": 887,
   "load": 69
  },
  {
   "slot_id": "L4-05",
   "slot": 1,
   "boardings": 162,
   "alightings": 133,
   "load": 51
  },
  {
   "slot_id": "L4-05",
   "slot": 2,
   "boardings": 69,
   "alightings": 67,
   "load": 47
  },
  {
   "slot_id": "L4-05",
   "slot": 3,
   "boardings": 116,
   "alightings": 100,
   "load": 49
  },
  {
   "slot_id": "L4-05",
   "slot": 4,
   "boardings": 809,
   "alightings": 666,
   "load": 68
  },
  {
   "slot_id": "L4-05",
   "slot": 5,
   "boardings": 2081,
   "alightings": 1665,
   "load": 87
  },
  {
   "slot_id": "L4-05",
   "slot": 6,
   "boardings": 1214,
   "alightings": 1110,
   "load": 73
  },
  {
   "slot_id": "L4-05",
   "slot": 7,
   "boardings": 1098,
   "alightings": 1054,
   "load": 68
  },
  {
   "slot_id": "L4-05",
   "slot": 8,
   "boardings": 1040,
   "alightings": 999,
   "load": 67
  },
  {
   "slot_id": "L4-05",
   "slot": 9,
   "boardings": 1329,
   "alightings": 1332,
   "load": 75
  },
  {
   "slot_id": "L4-05",
   "slot": 10,
   "boardings": 2081,
   "alightings": 1887,
   "load": 90
  },
  {
   "slot_id": "L4-05",
   "slot": 11,
   "boardings": 1064,
   "alightings": 1165,
   "load": 71
  },
  {
   "slot_id": "L4-05",
   "slot": 12,
   "boardings": 497,
   "alightings": 921,
   "load": 54
  },
  {
   "slot_id": "L4-06",
   "slot": 1,
   "boardings": 102,
   "alightings": 120,
   "load": 47
  },
  {
   "slot_id": "L4-06",
   "slot": 2,
   "boardings": 44,
   "alightings": 60,
   "load": 42
  },
  {
   "slot_id": "L4-06",
   "slot": 3,
   "boardings": 73,
   "alightings": 90,
   "load": 45
  },
  {
   "slot_id": "L4-06",
   "slot": 4,
   "boardings": 511,
   "alightings": 1053,
   "load": 59
  },
  {
   "slot_id": "L4-06",
   "slot": 5,
   "boardings": 1460,
   "alightings": 4361,
   "load": 73
  },
  {
   "slot_id": "L4-06",
   "slot": 6,
   "boardings": 1387,
   "alightings": 1504,
   "load": 65
  },
  {
   "slot_id": "L4-06",
   "slot": 7,
   "boardings": 1314,
   "alightings": 1278,
   "load": 61
  },
  {
   "slot_id": "L4-06",
   "slot": 8,
   "boardings": 1314,
   "alightings": 1203,
   "load": 61
  },
  {
   "slot_id": "L4-06",
   "slot": 9,
   "boardings": 2409,
   "alightings": 1429,
   "load": 79
  },
  {
   "slot_id": "L4-06",
   "slot": 10,
   "boardings": 3504,
   "alightings": 1654,
   "load": 91
  },
  {
   "slot_id": "L4-06",
   "slot": 11,
   "boardings": 1825,
   "alightings": 1203,
   "load": 71
  },
  {
   "slot_id": "L4-06",
   "slot": 12,
   "boardings": 657,
   "alightings": 1083,
   "load": 49
  },
  {
   "slot_id": "L4-07",
   "slot": 1,
   "boardings": 282,
   "alightings": 246,
   "load": 73
  },
  {
   "slot_id": "L4-07",
   "slot": 2,
   "boardings": 141,
   "alightings": 123,
   "load": 70
  },
  {
   "slot_id": "L4-07",
   "slot": 3,
   "boardings": 194,
   "alightings": 176,
   "load": 72
  },
  {
   "slot_id": "L4-07",
   "slot": 4,
   "boardings": 1232,
   "alightings": 1231,
   "load": 83
  },
  {
   "slot_id": "L4-07",
   "slot": 5,
   "boardings": 3520,
   "alightings": 2992,
   "load": 99
  },
  {
   "slot_id": "L4-07",
   "slot": 6,
   "boardings": 2024,
   "alightings": 2023,
   "load": 88
  },
  {
   "slot_id": "L4-07",
   "slot": 7,
   "boardings": 1848,
   "alightings": 1847,
   "load": 84
  },
  {
   "slot_id": "L4-07",
   "slot": 8,
   "boardings": 1760,
   "alightings": 1759,
   "load": 84
  },
  {
   "slot_id": "L4-07",
   "slot": 9,
   "boardings": 1936,
   "alightings": 1935,
   "load": 89
  },
  {
   "slot_id": "L4-07",
   "slot": 10,
   "boardings": 2992,
   "alightings": 2816,
   "load": 99
  },
  {
   "slot_id": "L4-07",
   "slot": 11,
   "boardings": 1144,
   "alightings": 1496,
   "load": 84
  },
  {
   "slot_id": "L4-07",
   "slot": 12,
   "boardings": 528,
   "alightings": 1126,
   "load": 75
  },
  {
   "slot_id": "L4-08",
   "slot": 1,
   "boardings": 68,
   "alightings": 75,
   "load": 43
  },
  {
   "slot_id": "L4-08",
   "slot": 2,
   "boardings": 29,
   "alightings": 37,
   "load": 40
  },
  {
   "slot_id": "L4-08",
   "slot": 3,
   "boardings": 48,
   "alightings": 56,
   "load": 42
  },
  {
   "slot_id": "L4-08",
   "slot": 4,
   "boardings": 338,
   "alightings": 656,
   "load": 50
  },
  {
   "slot_id": "L4-08",
   "slot": 5,
   "boardings": 966,
   "alightings": 2717,
   "load": 101
  },
  {
   "slot_id": "L4-08",
   "slot": 6,
   "boardings": 918,
   "alightings": 937,
   "load": 54
  },
  {
   "slot_id": "L4-08",
   "slot": 7,
   "boardings": 869,
   "alightings": 796,
   "load": 51
  },
  {
   "slot_id": "L4-08",
   "slot": 8,
   "boardings": 869,
   "alightings": 750,
   "load": 51
  },
  {
   "slot_id": "L4-08",
   "slot": 9,
   "boardings": 1594,
   "alightings": 890,
   "load": 62
  },
  {
   "slot_id": "L4-08",
   "slot": 10,
   "boardings": 2318,
   "alightings": 1031,
   "load": 69
  },
  {
   "slot_id": "L4-08",
   "slot": 11,
   "boardings": 1208,
   "alightings": 750,
   "load": 57
  },
  {
   "slot_id": "L4-08",
   "slot": 12,
   "boardings": 435,
   "alightings": 675,
   "load": 44
  },
  {
   "slot_id": "L4-09",
   "slot": 1,
   "boardings": 89,
   "alightings": 106,
   "load": 51
  },
  {
   "slot_id": "L4-09",
   "slot": 2,
   "boardings": 38,
   "alightings": 53,
   "load": 46
  },
  {
   "slot_id": "L4-09",
   "slot": 3,
   "boardings": 64,
   "alightings": 79,
   "load": 49
  },
  {
   "slot_id": "L4-09",
   "slot": 4,
   "boardings": 445,
   "alightings": 925,
   "load": 64
  },
  {
   "slot_id": "L4-09",
   "slot": 5,
   "boardings": 1270,
   "alightings": 3830,
   "load": 80
  },
  {
   "slot_id": "L4-09",
   "slot": 6,
   "boardings": 1207,
   "alightings": 1321,
   "load": 71
  },
  {
   "slot_id": "L4-09",
   "slot": 7,
   "boardings": 1143,
   "alightings": 1123,
   "load": 66
  },
  {
   "slot_id": "L4-09",
   "slot": 8,
   "boardings": 1143,
   "alightings": 1057,
   "load": 66
  },
  {
   "slot_id": "L4-09",
   "slot": 9,
   "boardings": 2096,
   "alightings": 1255,
   "load": 86
  },
  {
   "slot_id": "L4-09",
   "slot": 10,
   "boardings": 3048,
   "alightings": 1453,
   "load": 99
  },
  {
   "slot_id": "L4-09",
   "slot": 11,
   "boardings": 1588,
   "alightings": 1057,
   "load": 77
  },
  {
   "slot_id": "L4-09",
   "slot": 12,
   "boardings": 572,
   "alightings": 951,
   "load": 53
  },
  {
   "slot_id": "L4-10",
   "slot": 1,
   "boardings": 339,
   "alightings": 300,
   "load": 70
  },
  {
   "slot_id": "L4-10",
   "slot": 2,
   "boardings": 170,
   "alightings": 150,
   "load": 66
  },
  {
   "slot_id": "L4-10",
   "slot": 3,
   "boardings": 233,
   "alightings": 214,
   "load": 68
  },
  {
   "slot_id": "L4-10",
   "slot": 4,
   "boardings": 1484,
   "alightings": 1499,
   "load": 80
  },
  {
   "slot_id": "L4-10",
   "slot": 5,
   "boardings": 4240,
   "alightings": 3640,
   "load": 98
  },
  {
   "slot_id": "L4-10",
   "slot": 6,
   "boardings": 2438,
   "alightings": 2462,
   "load": 86
  },
  {
   "slot_id": "L4-10",
   "slot": 7,
   "boardings": 2226,
   "alightings": 2248,
   "load": 82
  },
  {
   "slot_id": "L4-10",
   "slot": 8,
   "boardings": 2120,
   "alightings": 2141,
   "load": 81
  },
  {
   "slot_id": "L4-10",
   "slot": 9,
   "boardings": 2332,
   "alightings": 2355,
   "load": 88
  },
  {
   "slot_id": "L4-10",
   "slot": 10,
   "boardings": 3604,
   "alightings": 3426,
   "load": 98
  },
  {
   "slot_id": "L4-10",
   "slot": 11,
   "boardings": 1378,
   "alightings": 1820,
   "load": 82
  },
  {
   "slot_id": "L4-10",
   "slot": 12,
   "boardings": 636,
   "alightings": 1370,
   "load": 71
  },
  {
   "slot_id": "L4-11",
   "slot": 1,
   "boardings": 78,
   "alightings": 61,
   "load": 47
  },
  {
   "slot_id": "L4-11",
   "slot": 2,
   "boardings": 31,
   "alightings": 30,
   "load": 44
  },
  {
   "slot_id": "L4-11",
   "slot": 3,
   "boardings": 47,
   "alightings": 46,
   "load": 46
  },
  {
   "slot_id": "L4-11",
   "slot": 4,
   "boardings": 660,
   "alightings": 342,
   "load": 58
  },
  {
   "slot_id": "L4-11",
   "slot": 5,
   "boardings": 2095,
   "alightings": 418,
   "load": 75
  },
  {
   "slot_id": "L4-11",
   "slot": 6,
   "boardings": 737,
   "alightings": 456,
   "load": 61
  },
  {
   "slot_id": "L4-11",
   "slot": 7,
   "boardings": 621,
   "alightings": 532,
   "load": 54
  },
  {
   "slot_id": "L4-11",
   "slot": 8,
   "boardings": 621,
   "alightings": 608,
   "load": 54
  },
  {
   "slot_id": "L4-11",
   "slot": 9,
   "boardings": 776,
   "alightings": 989,
   "load": 62
  },
  {
   "slot_id": "L4-11",
   "slot": 10,
   "boardings": 1164,
   "alightings": 1977,
   "load": 69
  },
  {
   "slot_id": "L4-11",
   "slot": 11,
   "boardings": 698,
   "alightings": 1141,
   "load": 58
  },
  {
   "slot_id": "L4-11",
   "slot": 12,
   "boardings": 233,
   "alightings": 1004,
   "load": 48
  },
  {
   "slot_id": "L4-12",
   "slot": 1,
   "boardings": 378,
   "alightings": 347,
   "load": 72
  },
  {
   "slot_id": "L4-12",
   "slot": 2,
   "boardings": 189,
   "alightings": 173,
   "load": 67
  },
  {
   "slot_id": "L4-12",
   "slot": 3,
   "boardings": 260,
   "alightings": 248,
   "load": 69
  },
  {
   "slot_id": "L4-12",
   "slot": 4,
   "boardings": 1652,
   "alightings": 1735,
   "load": 86
  },
  {
   "slot_id": "L4-12",
   "slot": 5,
   "boardings": 4720,
   "alightings": 4213,
   "load": 110
  },
  {
   "slot_id": "L4-12",
   "slot": 6,
   "boardings": 2714,
   "alightings": 2850,
   "load": 93
  },
  {
   "slot_id": "L4-12",
   "slot": 7,
   "boardings": 2478,
   "alightings": 2602,
   "load": 89
  },
  {
   "slot_id": "L4-12",
   "slot": 8,
   "boardings": 2360,
   "alightings": 2478,
   "load": 87
  },
  {
   "slot_id": "L4-12",
   "slot": 9,
   "boardings": 2596,
   "alightings": 2726,
   "load": 96
  },
  {
   "slot_id": "L4-12",
   "slot": 10,
   "boardings": 4012,
   "alightings": 3965,
   "load": 110
  },
  {
   "slot_id": "L4-12",
   "slot": 11,
   "boardings": 1534,
   "alightings": 2106,
   "load": 89
  },
  {
   "slot_id": "L4-12",
   "slot": 12,
   "boardings": 708,
   "alightings": 1586,
   "load": 74
  },
  {
   "slot_id": "L5-01",
   "slot": 1,
   "boardings": 138,
   "alightings": 113,
   "load": 38
  },
  {
   "slot_id": "L5-01",
   "slot": 2,
   "boardings": 55,
   "alightings": 56,
   "load": 38
  },
  {
   "slot_id": "L5-01",
   "slot": 3,
   "boardings": 83,
   "alightings": 85,
   "load": 38
  },
  {
   "slot_id": "L5-01",
   "slot": 4,
   "boardings": 1176,
   "alightings": 635,
   "load": 51
  },
  {
   "slot_id": "L5-01",
   "slot": 5,
   "boardings": 3737,
   "alightings": 776,
   "load": 76
  },
  {
   "slot_id": "L5-01",
   "slot": 6,
   "boardings": 1315,
   "alightings": 847,
   "load": 56
  },
  {
   "slot_id": "L5-01",
   "slot": 7,
   "boardings": 1107,
   "alightings": 988,
   "load": 46
  },
  {
   "slot_id": "L5-01",
   "slot": 8,
   "boardings": 1107,
   "alightings": 1129,
   "load": 46
  },
  {
   "slot_id": "L5-01",
   "slot": 9,
   "boardings": 1384,
   "alightings": 1835,
   "load": 58
  },
  {
   "slot_id": "L5-01",
   "slot": 10,
   "boardings": 2076,
   "alightings": 3670,
   "load": 68
  },
  {
   "slot_id": "L5-01",
   "slot": 11,
   "boardings": 1246,
   "alightings": 2118,
   "load": 51
  },
  {
   "slot_id": "L5-01",
   "slot": 12,
   "boardings": 415,
   "alightings": 1863,
   "load": 38
  },
  {
   "slot_id": "L5-02",
   "slot": 1,
   "boardings": 169,
   "alightings": 134,
   "load": 51
  },
  {
   "slot_id": "L5-02",
   "slot": 2,
   "boardings": 68,
   "alightings": 67,
   "load": 47
  },
  {
   "slot_id": "L5-02",
   "slot": 3,
   "boardings": 101,
   "alightings": 100,
   "load": 49
  },
  {
   "slot_id": "L5-02",
   "slot": 4,
   "boardings": 1435,
   "alightings": 752,
   "load": 63
  },
  {
   "slot_id": "L5-02",
   "slot": 5,
   "boardings": 4558,
   "alightings": 919,
   "load": 83
  },
  {
   "slot_id": "L5-02",
   "slot": 6,
   "boardings": 1604,
   "alightings": 1003,
   "load": 67
  },
  {
   "slot_id": "L5-02",
   "slot": 7,
   "boardings": 1350,
   "alightings": 1170,
   "load": 59
  },
  {
   "slot_id": "L5-02",
   "slot": 8,
   "boardings": 1350,
   "alightings": 1337,
   "load": 59
  },
  {
   "slot_id": "L5-02",
   "slot": 9,
   "boardings": 1688,
   "alightings": 2172,
   "load": 69
  },
  {
   "slot_id": "L5-02",
   "slot": 10,
   "boardings": 2532,
   "alightings": 4345,
   "load": 77
  },
  {
   "slot_id": "L5-02",
   "slot": 11,
   "boardings": 1519,
   "alightings": 2507,
   "load": 63
  },
  {
   "slot_id": "L5-02",
   "slot": 12,
   "boardings": 506,
   "alightings": 2206,
   "load": 53
  },
  {
   "slot_id": "L5-03",
   "slot": 1,
   "boardings": 272,
   "alightings": 228,
   "load": 72
  },
  {
   "slot_id": "L5-03",
   "slot": 2,
   "boardings": 136,
   "alightings": 114,
   "load": 70
  },
  {
   "slot_id": "L5-03",
   "slot": 3,
   "boardings": 187,
   "alightings": 163,
   "load": 71
  },
  {
   "slot_id": "L5-03",
   "slot": 4,
   "boardings": 1190,
   "alightings": 1142,
   "load": 80
  },
  {
   "slot_id": "L5-03",
   "slot": 5,
   "boardings": 3400,
   "alightings": 2774,
   "load": 92
  },
  {
   "slot_id": "L5-03",
   "slot": 6,
   "boardings": 1955,
   "alightings": 1877,
   "load": 83
  },
  {
   "slot_id": "L5-03",
   "slot": 7,
   "boardings": 1785,
   "alightings": 1714,
   "load": 81
  },
  {
   "slot_id": "L5-03",
   "slot": 8,
   "boardings": 1700,
   "alightings": 1632,
   "load": 80
  },
  {
   "slot_id": "L5-03",
   "slot": 9,
   "boardings": 1870,
   "alightings": 1795,
   "load": 84
  },
  {
   "slot_id": "L5-03",
   "slot": 10,
   "boardings": 2890,
   "alightings": 2611,
   "load": 92
  },
  {
   "slot_id": "L5-03",
   "slot": 11,
   "boardings": 1105,
   "alightings": 1387,
   "load": 81
  },
  {
   "slot_id": "L5-03",
   "slot": 12,
   "boardings": 510,
   "alightings": 1044,
   "load": 74
  },
  {
   "slot_id": "L5-04",
   "slot": 1,
   "boardings": 167,
   "alightings": 148,
   "load": 42
  },
  {
   "slot_id": "L5-04",
   "slot": 2,
   "boardings": 72,
   "alightings": 74,
   "load": 38
  },
  {
   "slot_id": "L5-04",
   "slot": 3,
   "boardings": 119,
   "alightings": 111,
   "load": 40
  },
  {
   "slot_id": "L5-04",
   "slot": 4,
   "boardings": 836,
   "alightings": 738,
   "load": 58
  },
  {
   "slot_id": "L5-04",
   "slot": 5,
   "boardings": 2149,
   "alightings": 1845,
   "load": 75
  },
  {
   "slot_id": "L5-04",
   "slot": 6,
   "boardings": 1254,
   "alightings": 1230,
   "load": 62
  },
  {
   "slot_id": "L5-04",
   "slot": 7,
   "boardings": 1134,
   "alightings": 1168,
   "load": 58
  },
  {
   "slot_id": "L5-04",
   "slot": 8,
   "boardings": 1075,
   "alightings": 1107,
   "load": 57
  },
  {
   "slot_id": "L5-04",
   "slot": 9,
   "boardings": 1373,
   "alightings": 1476,
   "load": 64
  },
  {
   "slot_id": "L5-04",
   "slot": 10,
   "boardings": 2149,
   "alightings": 2091,
   "load": 77
  },
  {
   "slot_id": "L5-04",
   "slot": 11,
   "boardings": 1098,
   "alightings": 1291,
   "load": 60
  },
  {
   "slot_id": "L5-04",
   "slot": 12,
   "boardings": 513,
   "alightings": 1021,
   "load": 44
  },
  {
   "slot_id": "L5-05",
   "slot": 1,
   "boardings": 210,
   "alightings": 180,
   "load": 40
  },
  {
   "slot_id": "L5-05",
   "slot": 2,
   "boardings": 90,
   "alightings": 89,
   "load": 38
  },
  {
   "slot_id": "L5-05",
   "slot": 3,
   "boardings": 150,
   "alightings": 135,
   "load": 38
  },
  {
   "slot_id": "L5-05",
   "slot": 4,
   "boardings": 1049,
   "alightings": 899,
   "load": 52
  },
  {
   "slot_id": "L5-05",
   "slot": 5,
   "boardings": 2696,
   "alightings": 2247,
   "load": 128
  },
  {
   "slot_id": "L5-05",
   "slot": 6,
   "boardings": 1573,
   "alightings": 1498,
   "load": 56
  },
  {
   "slot_id": "L5-05",
   "slot": 7,
   "boardings": 1423,
   "alightings": 1422,
   "load": 52
  },
  {
   "slot_id": "L5-05",
   "slot": 8,
   "boardings": 1348,
   "alightings": 1347,
   "load": 52
  },
  {
   "slot_id": "L5-05",
   "slot": 9,
   "boardings": 1723,
   "alightings": 1798,
   "load": 58
  },
  {
   "slot_id": "L5-05",
   "slot": 10,
   "boardings": 2696,
   "alightings": 2547,
   "load": 69
  },
  {
   "slot_id": "L5-05",
   "slot": 11,
   "boardings": 1378,
   "alightings": 1573,
   "load": 54
  },
  {
   "slot_id": "L5-05",
   "slot": 12,
   "boardings": 644,
   "alightings": 1243,
   "load": 42
  },
  {
   "slot_id": "L5-06",
   "slot": 1,
   "boardings": 330,
   "alightings": 280,
   "load": 69
  },
  {
   "slot_id": "L5-06",
   "slot": 2,
   "boardings": 165,
   "alightings": 140,
   "load": 66
  },
  {
   "slot_id": "L5-06",
   "slot": 3,
   "boardings": 227,
   "alightings": 200,
   "load": 67
  },
  {
   "slot_id": "L5-06",
   "slot": 4,
   "boardings": 1442,
   "alightings": 1399,
   "load": 77
  },
  {
   "slot_id": "L5-06",
   "slot": 5,
   "boardings": 4120,
   "alightings": 3397,
   "load": 91
  },
  {
   "slot_id": "L5-06",
   "slot": 6,
   "boardings": 2369,
   "alightings": 2298,
   "load": 81
  },
  {
   "slot_id": "L5-06",
   "slot": 7,
   "boardings": 2163,
   "alightings": 2098,
   "load": 79
  },
  {
   "slot_id": "L5-06",
   "slot": 8,
   "boardings": 2060,
   "alightings": 1998,
   "load": 78
  },
  {
   "slot_id": "L5-06",
   "slot": 9,
   "boardings": 2266,
   "alightings": 2198,
   "load": 83
  },
  {
   "slot_id": "L5-06",
   "slot": 10,
   "boardings": 3502,
   "alightings": 3197,
   "load": 91
  },
  {
   "slot_id": "L5-06",
   "slot": 11,
   "boardings": 1339,
   "alightings": 1698,
   "load": 79
  },
  {
   "slot_id": "L5-06",
   "slot": 12,
   "boardings": 618,
   "alightings": 1279,
   "load": 70
  },
  {
   "slot_id": "L5-07",
   "slot": 1,
   "boardings": 70,
   "alightings": 84,
   "load": 44
  },
  {
   "slot_id": "L5-07",
   "slot": 2,
   "boardings": 30,
   "alightings": 42,
   "load": 38
  },
  {
   "slot_id": "L5-07",
   "slot": 3,
   "boardings": 50,
   "alightings": 63,
   "load": 42
  },
  {
   "slot_id": "L5-07",
   "slot": 4,
   "boardings": 351,
   "alightings": 731,
   "load": 58
  },
  {
   "slot_id": "L5-07",
   "slot": 5,
   "boardings": 1004,
   "alightings": 3028,
   "load": 75
  },
  {
   "slot_id": "L5-07",
   "slot": 6,
   "boardings": 954,
   "alightings": 1044,
   "load": 66
  },
  {
   "slot_id": "L5-07",
   "slot": 7,
   "boardings": 904,
   "alightings": 888,
   "load": 61
  },
  {
   "slot_id": "L5-07",
   "slot": 8,
   "boardings": 904,
   "alightings": 835,
   "load": 61
  },
  {
   "slot_id": "L5-07",
   "slot": 9,
   "boardings": 1657,
   "alightings": 992,
   "load": 82
  },
  {
   "slot_id": "L5-07",
   "slot": 10,
   "boardings": 2410,
   "alightings": 1149,
   "load": 97
  },
  {
   "slot_id": "L5-07",
   "slot": 11,
   "boardings": 1255,
   "alightings": 835,
   "load": 73
  },
  {
   "slot_id": "L5-07",
   "slot": 12,
   "boardings": 452,
   "alightings": 752,
   "load": 46
  },
  {
   "slot_id": "L5-08",
   "slot": 1,
   "boardings": 92,
   "alightings": 106,
   "load": 42
  },
  {
   "slot_id": "L5-08",
   "slot": 2,
   "boardings": 39,
   "alightings": 53,
   "load": 38
  },
  {
   "slot_id": "L5-08",
   "slot": 3,
   "boardings": 65,
   "alightings": 79,
   "load": 40
  },
  {
   "slot_id": "L5-08",
   "slot": 4,
   "boardings": 458,
   "alightings": 925,
   "load": 54
  },
  {
   "slot_id": "L5-08",
   "slot": 5,
   "boardings": 1308,
   "alightings": 3831,
   "load": 68
  },
  {
   "slot_id": "L5-08",
   "slot": 6,
   "boardings": 1243,
   "alightings": 1321,
   "load": 60
  },
  {
   "slot_id": "L5-08",
   "slot": 7,
   "boardings": 1177,
   "alightings": 1123,
   "load": 56
  },
  {
   "slot_id": "L5-08",
   "slot": 8,
   "boardings": 1177,
   "alightings": 1057,
   "load": 56
  },
  {
   "slot_id": "L5-08",
   "slot": 9,
   "boardings": 2158,
   "alightings": 1255,
   "load": 74
  },
  {
   "slot_id": "L5-08",
   "slot": 10,
   "boardings": 3139,
   "alightings": 1453,
   "load": 86
  },
  {
   "slot_id": "L5-08",
   "slot": 11,
   "boardings": 1635,
   "alightings": 1057,
   "load": 66
  },
  {
   "slot_id": "L5-08",
   "slot": 12,
   "boardings": 589,
   "alightings": 951,
   "load": 44
  },
  {
   "slot_id": "L5-09",
   "slot": 1,
   "boardings": 224,
   "alightings": 192,
   "load": 74
  },
  {
   "slot_id": "L5-09",
   "slot": 2,
   "boardings": 112,
   "alightings": 96,
   "load": 71
  },
  {
   "slot_id": "L5-09",
   "slot": 3,
   "boardings": 154,
   "alightings": 137,
   "load": 73
  },
  {
   "slot_id": "L5-09",
   "slot": 4,
   "boardings": 980,
   "alightings": 960,
   "load": 84
  },
  {
   "slot_id": "L5-09",
   "slot": 5,
   "boardings": 2800,
   "alightings": 2332,
   "load": 100
  },
  {
   "slot_id": "L5-09",
   "slot": 6,
   "boardings": 1610,
   "alightings": 1578,
   "load": 89
  },
  {
   "slot_id": "L5-09",
   "slot": 7,
   "boardings": 1470,
   "alightings": 1441,
   "load": 85
  },
  {
   "slot_id": "L5-09",
   "slot": 8,
   "boardings": 1400,
   "alightings": 1372,
   "load": 85
  },
  {
   "slot_id": "L5-09",
   "slot": 9,
   "boardings": 1540,
   "alightings": 1509,
   "load": 90
  },
  {
   "slot_id": "L5-09",
   "slot": 10,
   "boardings": 2380,
   "alightings": 2195,
   "load": 100
  },
  {
   "slot_id": "L5-09",
   "slot": 11,
   "boardings": 910,
   "alightings": 1166,
   "load": 85
  },
  {
   "slot_id": "L5-09",
   "slot": 12,
   "boardings": 420,
   "alightings": 878,
   "load": 76
  },
  {
   "slot_id": "L5-10",
   "slot": 1,
   "boardings": 114,
   "alightings": 103,
   "load": 56
  },
  {
   "slot_id": "L5-10",
   "slot": 2,
   "boardings": 49,
   "alightings": 51,
   "load": 54
  },
  {
   "slot_id": "L5-10",
   "slot": 3,
   "boardings": 81,
   "alightings": 77,
   "load": 55
  },
  {
   "slot_id": "L5-10",
   "slot": 4,
   "boardings": 570,
   "alightings": 513,
   "load": 65
  },
  {
   "slot_id": "L5-10",
   "slot": 5,
   "boardings": 1465,
   "alightings": 1282,
   "load": 74
  },
  {
   "slot_id": "L5-10",
   "slot": 6,
   "boardings": 855,
   "alightings": 854,
   "load": 67
  },
  {
   "slot_id": "L5-10",
   "slot": 7,
   "boardings": 773,
   "alightings": 812,
   "load": 65
  },
  {
   "slot_id": "L5-10",
   "slot": 8,
   "boardings": 733,
   "alightings": 769,
   "load": 64
  },
  {
   "slot_id": "L5-10",
   "slot": 9,
   "boardings": 936,
   "alightings": 1026,
   "load": 68
  },
  {
   "slot_id": "L5-10",
   "slot": 10,
   "boardings": 1465,
   "alightings": 1453,
   "load": 75
  },
  {
   "slot_id": "L5-10",
   "slot": 11,
   "boardings": 749,
   "alightings": 897,
   "load": 66
  },
  {
   "slot_id": "L5-10",
   "slot": 12,
   "boardings": 350,
   "alightings": 709,
   "load": 57
  },
  {
   "slot_id": "L5-11",
   "slot": 1,
   "boardings": 262,
   "alightings": 234,
   "load": 67
  },
  {
   "slot_id": "L5-11",
   "slot": 2,
   "boardings": 131,
   "alightings": 117,
   "load": 63
  },
  {
   "slot_id": "L5-11",
   "slot": 3,
   "boardings": 180,
   "alightings": 167,
   "load": 65
  },
  {
   "slot_id": "L5-11",
   "slot": 4,
   "boardings": 1148,
   "alightings": 1171,
   "load": 81
  },
  {
   "slot_id": "L5-11",
   "slot": 5,
   "boardings": 3280,
   "alightings": 2844,
   "load": 103
  },
  {
   "slot_id": "L5-11",
   "slot": 6,
   "boardings": 1886,
   "alightings": 1924,
   "load": 87
  },
  {
   "slot_id": "L5-11",
   "slot": 7,
   "boardings": 1722,
   "alightings": 1756,
   "load": 83
  },
  {
   "slot_id": "L5-11",
   "slot": 8,
   "boardings": 1640,
   "alightings": 1673,
   "load": 82
  },
  {
   "slot_id": "L5-11",
   "slot": 9,
   "boardings": 1804,
   "alightings": 1840,
   "load": 89
  },
  {
   "slot_id": "L5-11",
   "slot": 10,
   "boardings": 2788,
   "alightings": 2676,
   "load": 103
  },
  {
   "slot_id": "L5-11",
   "slot": 11,
   "boardings": 1066,
   "alightings": 1422,
   "load": 83
  },
  {
   "slot_id": "L5-11",
   "slot": 12,
   "boardings": 492,
   "alightings": 1071,
   "load": 70
  },
  {
   "slot_id": "L5-12",
   "slot": 1,
   "boardings": 142,
   "alightings": 113,
   "load": 44
  },
  {
   "slot_id": "L5-12",
   "slot": 2,
   "boardings": 57,
   "alightings": 56,
   "load": 40
  },
  {
   "slot_id": "L5-12",
   "slot": 3,
   "boardings": 85,
   "alightings": 84,
   "load": 42
  },
  {
   "slot_id": "L5-12",
   "slot": 4,
   "boardings": 1209,
   "alightings": 634,
   "load": 58
  },
  {
   "slot_id": "L5-12",
   "slot": 5,
   "boardings": 3839,
   "alightings": 774,
   "load": 80
  },
  {
   "slot_id": "L5-12",
   "slot": 6,
   "boardings": 1351,
   "alightings": 845,
   "load": 62
  },
  {
   "slot_id": "L5-12",
   "slot": 7,
   "boardings": 1138,
   "alightings": 985,
   "load": 53
  },
  {
   "slot_id": "L5-12",
   "slot": 8,
   "boardings": 1138,
   "alightings": 1126,
   "load": 53
  },
  {
   "slot_id": "L5-12",
   "slot": 9,
   "boardings": 1422,
   "alightings": 1830,
   "load": 64
  },
  {
   "slot_id": "L5-12",
   "slot": 10,
   "boardings": 2133,
   "alightings": 3660,
   "load": 73
  },
  {
   "slot_id": "L5-12",
   "slot": 11,
   "boardings": 1280,
   "alightings": 2112,
   "load": 58
  },
  {
   "slot_id": "L5-12",
   "slot": 12,
   "boardings": 427,
   "alightings": 1858,
   "load": 46
  },
  {
   "slot_id": "L6-01",
   "slot": 1,
   "boardings": 173,
   "alightings": 133,
   "load": 42
  },
  {
   "slot_id": "L6-01",
   "slot": 2,
   "boardings": 69,
   "alightings": 66,
   "load": 39
  },
  {
   "slot_id": "L6-01",
   "slot": 3,
   "boardings": 104,
   "alightings": 99,
   "load": 41
  },
  {
   "slot_id": "L6-01",
   "slot": 4,
   "boardings": 1467,
   "alightings": 746,
   "load": 53
  },
  {
   "slot_id": "L6-01",
   "slot": 5,
   "boardings": 4660,
   "alightings": 911,
   "load": 70
  },
  {
   "slot_id": "L6-01",
   "slot": 6,
   "boardings": 1640,
   "alightings": 994,
   "load": 56
  },
  {
   "slot_id": "L6-01",
   "slot": 7,
   "boardings": 1381,
   "alightings": 1160,
   "load": 49
  },
  {
   "slot_id": "L6-01",
   "slot": 8,
   "boardings": 1381,
   "alightings": 1326,
   "load": 49
  },
  {
   "slot_id": "L6-01",
   "slot": 9,
   "boardings": 1726,
   "alightings": 2154,
   "load": 57
  },
  {
   "slot_id": "L6-01",
   "slot": 10,
   "boardings": 2589,
   "alightings": 4308,
   "load": 64
  },
  {
   "slot_id": "L6-01",
   "slot": 11,
   "boardings": 1553,
   "alightings": 2486,
   "load": 53
  },
  {
   "slot_id": "L6-01",
   "slot": 12,
   "boardings": 518,
   "alightings": 2187,
   "load": 43
  },
  {
   "slot_id": "L6-02",
   "slot": 1,
   "boardings": 93,
   "alightings": 76,
   "load": 50
  },
  {
   "slot_id": "L6-02",
   "slot": 2,
   "boardings": 37,
   "alightings": 38,
   "load": 44
  },
  {
   "slot_id": "L6-02",
   "slot": 3,
   "boardings": 56,
   "alightings": 57,
   "load": 48
  },
  {
   "slot_id": "L6-02",
   "slot": 4,
   "boardings": 789,
   "alightings": 430,
   "load": 68
  },
  {
   "slot_id": "L6-02",
   "slot": 5,
   "boardings": 2506,
   "alightings": 526,
   "load": 98
  },
  {
   "slot_id": "L6-02",
   "slot": 6,
   "boardings": 882,
   "alightings": 573,
   "load": 74
  },
  {
   "slot_id": "L6-02",
   "slot": 7,
   "boardings": 742,
   "alightings": 669,
   "load": 62
  },
  {
   "slot_id": "L6-02",
   "slot": 8,
   "boardings": 742,
   "alightings": 765,
   "load": 62
  },
  {
   "slot_id": "L6-02",
   "slot": 9,
   "boardings": 928,
   "alightings": 1243,
   "load": 76
  },
  {
   "slot_id": "L6-02",
   "slot": 10,
   "boardings": 1392,
   "alightings": 2485,
   "load": 88
  },
  {
   "slot_id": "L6-02",
   "slot": 11,
   "boardings": 835,
   "alightings": 1434,
   "load": 68
  },
  {
   "slot_id": "L6-02",
   "slot": 12,
   "boardings": 278,
   "alightings": 1262,
   "load": 52
  },
  {
   "slot_id": "L6-03",
   "slot": 1,
   "boardings": 339,
   "alightings": 297,
   "load": 67
  },
  {
   "slot_id": "L6-03",
   "slot": 2,
   "boardings": 170,
   "alightings": 148,
   "load": 63
  },
  {
   "slot_id": "L6-03",
   "slot": 3,
   "boardings": 233,
   "alightings": 212,
   "load": 65
  },
  {
   "slot_id": "L6-03",
   "slot": 4,
   "boardings": 1484,
   "alightings": 1483,
   "load": 79
  },
  {
   "slot_id": "L6-03",
   "slot": 5,
   "boardings": 4240,
   "alightings": 3604,
   "load": 99
  },
  {
   "slot_id": "L6-03",
   "slot": 6,
   "boardings": 2438,
   "alightings": 2437,
   "load": 85
  },
  {
   "slot_id": "L6-03",
   "slot": 7,
   "boardings": 2226,
   "alightings": 2225,
   "load": 81
  },
  {
   "slot_id": "L6-03",
   "slot": 8,
   "boardings": 2120,
   "alightings": 2119,
   "load": 80
  },
  {
   "slot_id": "L6-03",
   "slot": 9,
   "boardings": 2332,
   "alightings": 2331,
   "load": 87
  },
  {
   "slot_id": "L6-03",
   "slot": 10,
   "boardings": 3604,
   "alightings": 3392,
   "load": 99
  },
  {
   "slot_id": "L6-03",
   "slot": 11,
   "boardings": 1378,
   "alightings": 1802,
   "load": 81
  },
  {
   "slot_id": "L6-03",
   "slot": 12,
   "boardings": 636,
   "alightings": 1357,
   "load": 69
  },
  {
   "slot_id": "L6-04",
   "slot": 1,
   "boardings": 215,
   "alightings": 179,
   "load": 48
  },
  {
   "slot_id": "L6-04",
   "slot": 2,
   "boardings": 92,
   "alightings": 89,
   "load": 44
  },
  {
   "slot_id": "L6-04",
   "slot": 3,
   "boardings": 154,
   "alightings": 134,
   "load": 46
  },
  {
   "slot_id": "L6-04",
   "slot": 4,
   "boardings": 1075,
   "alightings": 894,
   "load": 59
  },
  {
   "slot_id": "L6-04",
   "slot": 5,
   "boardings": 2765,
   "alightings": 2235,
   "load": 72
  },
  {
   "slot_id": "L6-04",
   "slot": 6,
   "boardings": 1613,
   "alightings": 1490,
   "load": 62
  },
  {
   "slot_id": "L6-04",
   "slot": 7,
   "boardings": 1459,
   "alightings": 1415,
   "load": 59
  },
  {
   "slot_id": "L6-04",
   "slot": 8,
   "boardings": 1382,
   "alightings": 1341,
   "load": 58
  },
  {
   "slot_id": "L6-04",
   "slot": 9,
   "boardings": 1766,
   "alightings": 1788,
   "load": 64
  },
  {
   "slot_id": "L6-04",
   "slot": 10,
   "boardings": 2765,
   "alightings": 2533,
   "load": 73
  },
  {
   "slot_id": "L6-04",
   "slot": 11,
   "boardings": 1413,
   "alightings": 1564,
   "load": 60
  },
  {
   "slot_id": "L6-04",
   "slot": 12,
   "boardings": 660,
   "alightings": 1237,
   "load": 49
  },
  {
   "slot_id": "L6-05",
   "slot": 1,
   "boardings": 103,
   "alightings": 92,
   "load": 45
  },
  {
   "slot_id": "L6-05",
   "slot": 2,
   "boardings": 44,
   "alightings": 46,
   "load": 43
  },
  {
   "slot_id": "L6-05",
   "slot": 3,
   "boardings": 74,
   "alightings": 69,
   "load": 44
  },
  {
   "slot_id": "L6-05",
   "slot": 4,
   "boardings": 517,
   "alightings": 461,
   "load": 54
  },
  {
   "slot_id": "L6-05",
   "slot": 5,
   "boardings": 1328,
   "alightings": 1151,
   "load": 63
  },
  {
   "slot_id": "L6-05",
   "slot": 6,
   "boardings": 775,
   "alightings": 768,
   "load": 56
  },
  {
   "slot_id": "L6-05",
   "slot": 7,
   "boardings": 701,
   "alightings": 729,
   "load": 54
  },
  {
   "slot_id": "L6-05",
   "slot": 8,
   "boardings": 664,
   "alightings": 691,
   "load": 53
  },
  {
   "slot_id": "L6-05",
   "slot": 9,
   "boardings": 849,
   "alightings": 921,
   "load": 57
  },
  {
   "slot_id": "L6-05",
   "slot": 10,
   "boardings": 1328,
   "alightings": 1305,
   "load": 64
  },
  {
   "slot_id": "L6-05",
   "slot": 11,
   "boardings": 679,
   "alightings": 806,
   "load": 55
  },
  {
   "slot_id": "L6-05",
   "slot": 12,
   "boardings": 317,
   "alightings": 637,
   "load": 46
  },
  {
   "slot_id": "L6-06",
   "slot": 1,
   "boardings": 234,
   "alightings": 206,
   "load": 72
  },
  {
   "slot_id": "L6-06",
   "slot": 2,
   "boardings": 117,
   "alightings": 103,
   "load": 68
  },
  {
   "slot_id": "L6-06",
   "slot": 3,
   "boardings": 161,
   "alightings": 147,
   "load": 70
  },
  {
   "slot_id": "L6-06",
   "slot": 4,
   "boardings": 1022,
   "alightings": 1032,
   "load": 86
  },
  {
   "slot_id": "L6-06",
   "slot": 5,
   "boardings": 2920,
   "alightings": 2507,
   "load": 108
  },
  {
   "slot_id": "L6-06",
   "slot": 6,
   "boardings": 1679,
   "alightings": 1696,
   "load": 92
  },
  {
   "slot_id": "L6-06",
   "slot": 7,
   "boardings": 1533,
   "alightings": 1548,
   "load": 88
  },
  {
   "slot_id": "L6-06",
   "slot": 8,
   "boardings": 1460,
   "alightings": 1475,
   "load": 87
  },
  {
   "slot_id": "L6-06",
   "slot": 9,
   "boardings": 1606,
   "alightings": 1622,
   "load": 94
  },
  {
   "slot_id": "L6-06",
   "slot": 10,
   "boardings": 2482,
   "alightings": 2359,
   "load": 108
  },
  {
   "slot_id": "L6-06",
   "slot": 11,
   "boardings": 949,
   "alightings": 1253,
   "load": 88
  },
  {
   "slot_id": "L6-06",
   "slot": 12,
   "boardings": 438,
   "alightings": 944,
   "load": 75
  },
  {
   "slot_id": "L6-07",
   "slot": 1,
   "boardings": 94,
   "alightings": 106,
   "load": 50
  },
  {
   "slot_id": "L6-07",
   "slot": 2,
   "boardings": 40,
   "alightings": 53,
   "load": 46
  },
  {
   "slot_id": "L6-07",
   "slot": 3,
   "boardings": 67,
   "alightings": 79,
   "load": 48
  },
  {
   "slot_id": "L6-07",
   "slot": 4,
   "boardings": 471,
   "alightings": 923,
   "load": 61
  },
  {
   "slot_id": "L6-07",
   "slot": 5,
   "boardings": 1346,
   "alightings": 3825,
   "load": 73
  },
  {
   "slot_id": "L6-07",
   "slot": 6,
   "boardings": 1279,
   "alightings": 1319,
   "load": 66
  },
  {
   "slot_id": "L6-07",
   "slot": 7,
   "boardings": 1211,
   "alightings": 1121,
   "load": 63
  },
  {
   "slot_id": "L6-07",
   "slot": 8,
   "boardings": 1211,
   "alightings": 1055,
   "load": 63
  },
  {
   "slot_id": "L6-07",
   "slot": 9,
   "boardings": 2221,
   "alightings": 1253,
   "load": 79
  },
  {
   "slot_id": "L6-07",
   "slot": 10,
   "boardings": 3230,
   "alightings": 1451,
   "load": 90
  },
  {
   "slot_id": "L6-07",
   "slot": 11,
   "boardings": 1683,
   "alightings": 1055,
   "load": 72
  },
  {
   "slot_id": "L6-07",
   "slot": 12,
   "boardings": 606,
   "alightings": 950,
   "load": 52
  },
  {
   "slot_id": "L6-08",
   "slot": 1,
   "boardings": 116,
   "alightings": 139,
   "load": 48
  },
  {
   "slot_id": "L6-08",
   "slot": 2,
   "boardings": 50,
   "alightings": 69,
   "load": 45
  },
  {
   "slot_id": "L6-08",
   "slot": 3,
   "boardings": 83,
   "alightings": 104,
   "load": 47
  },
  {
   "slot_id": "L6-08",
   "slot": 4,
   "boardings": 578,
   "alightings": 1213,
   "load": 56
  },
  {
   "slot_id": "L6-08",
   "slot": 5,
   "boardings": 1650,
   "alightings": 5024,
   "load": 66
  },
  {
   "slot_id": "L6-08",
   "slot": 6,
   "boardings": 1568,
   "alightings": 1733,
   "load": 61
  },
  {
   "slot_id": "L6-08",
   "slot": 7,
   "boardings": 1485,
   "alightings": 1473,
   "load": 58
  },
  {
   "slot_id": "L6-08",
   "slot": 8,
   "boardings": 1485,
   "alightings": 1386,
   "load": 58
  },
  {
   "slot_id": "L6-08",
   "slot": 9,
   "boardings": 2723,
   "alightings": 1646,
   "load": 70
  },
  {
   "slot_id": "L6-08",
   "slot": 10,
   "boardings": 3960,
   "alightings": 1906,
   "load": 79
  },
  {
   "slot_id": "L6-08",
   "slot": 11,
   "boardings": 2063,
   "alightings": 1386,
   "load": 65
  },
  {
   "slot_id": "L6-08",
   "slot": 12,
   "boardings": 743,
   "alightings": 1247,
   "load": 49
  },
  {
   "slot_id": "L6-09",
   "slot": 1,
   "boardings": 291,
   "alightings": 260,
   "load": 69
  },
  {
   "slot_id": "L6-09",
   "slot": 2,
   "boardings": 146,
   "alightings": 130,
   "load": 64
  },
  {
   "slot_id": "L6-09",
   "slot": 3,
   "boardings": 200,
   "alightings": 186,
   "load": 66
  },
  {
   "slot_id": "L6-09",
   "slot": 4,
   "boardings": 1274,
   "alightings": 1299,
   "load": 83
  },
  {
   "slot_id": "L6-09",
   "slot": 5,
   "boardings": 3640,
   "alightings": 3156,
   "load": 107
  },
  {
   "slot_id": "L6-09",
   "slot": 6,
   "boardings": 2093,
   "alightings": 2135,
   "load": 90
  },
  {
   "slot_id": "L6-09",
   "slot": 7,
   "boardings": 1911,
   "alightings": 1949,
   "load": 86
  },
  {
   "slot_id": "L6-09",
   "slot": 8,
   "boardings": 1820,
   "alightings": 1856,
   "load": 84
  },
  {
   "slot_id": "L6-09",
   "slot": 9,
   "boardings": 2002,
   "alightings": 2042,
   "load": 93
  },
  {
   "slot_id": "L6-09",
   "slot": 10,
   "boardings": 3094,
   "alightings": 2970,
   "load": 107
  },
  {
   "slot_id": "L6-09",
   "slot": 11,
   "boardings": 1183,
   "alightings": 1578,
   "load": 86
  },
  {
   "slot_id": "L6-09",
   "slot": 12,
   "boardings": 546,
   "alightings": 1188,
   "load": 71
  },
  {
   "slot_id": "L6-10",
   "slot": 1,
   "boardings": 162,
   "alightings": 137,
   "load": 39
  },
  {
   "slot_id": "L6-10",
   "slot": 2,
   "boardings": 69,
   "alightings": 68,
   "load": 38
  },
  {
   "slot_id": "L6-10",
   "slot": 3,
   "boardings": 116,
   "alightings": 103,
   "load": 38
  },
  {
   "slot_id": "L6-10",
   "slot": 4,
   "boardings": 809,
   "alightings": 687,
   "load": 53
  },
  {
   "slot_id": "L6-10",
   "slot": 5,
   "boardings": 2081,
   "alightings": 1717,
   "load": 120
  },
  {
   "slot_id": "L6-10",
   "slot": 6,
   "boardings": 1214,
   "alightings": 1144,
   "load": 57
  },
  {
   "slot_id": "L6-10",
   "slot": 7,
   "boardings": 1098,
   "alightings": 1087,
   "load": 53
  },
  {
   "slot_id": "L6-10",
   "slot": 8,
   "boardings": 1040,
   "alightings": 1030,
   "load": 52
  },
  {
   "slot_id": "L6-10",
   "slot": 9,
   "boardings": 1329,
   "alightings": 1373,
   "load": 59
  },
  {
   "slot_id": "L6-10",
   "slot": 10,
   "boardings": 2081,
   "alightings": 1945,
   "load": 71
  },
  {
   "slot_id": "L6-10",
   "slot": 11,
   "boardings": 1064,
   "alightings": 1202,
   "load": 55
  },
  {
   "slot_id": "L6-10",
   "slot": 12,
   "boardings": 497,
   "alightings": 950,
   "load": 41
  },
  {
   "slot_id": "L6-11",
   "slot": 1,
   "boardings": 330,
   "alightings": 277,
   "load": 75
  },
  {
   "slot_id": "L6-11",
   "slot": 2,
   "boardings": 165,
   "alightings": 138,
   "load": 72
  },
  {
   "slot_id": "L6-11",
   "slot": 3,
   "boardings": 227,
   "alightings": 198,
   "load": 74
  },
  {
   "slot_id": "L6-11",
   "slot": 4,
   "boardings": 1442,
   "alightings": 1384,
   "load": 85
  },
  {
   "slot_id": "L6-11",
   "slot": 5,
   "boardings": 4120,
   "alightings": 3362,
   "load": 101
  },
  {
   "slot_id": "L6-11",
   "slot": 6,
   "boardings": 2369,
   "alightings": 2274,
   "load": 90
  },
  {
   "slot_id": "L6-11",
   "slot": 7,
   "boardings": 2163,
   "alightings": 2076,
   "load": 86
  },
  {
   "slot_id": "L6-11",
   "slot": 8,
   "boardings": 2060,
   "alightings": 1978,
   "load": 86
  },
  {
   "slot_id": "L6-11",
   "slot": 9,
   "boardings": 2266,
   "alightings": 2175,
   "load": 91
  },
  {
   "slot_id": "L6-11",
   "slot": 10,
   "boardings": 3502,
   "alightings": 3164,
   "load": 101
  },
  {
   "slot_id": "L6-11",
   "slot": 11,
   "boardings": 1339,
   "alightings": 1681,
   "load": 86
  },
  {
   "slot_id": "L6-11",
   "slot": 12,
   "boardings": 618,
   "alightings": 1266,
   "load": 77
  },
  {
   "slot_id": "L6-12",
   "slot": 1,
   "boardings": 176,
   "alightings": 145,
   "load": 50
  },
  {
   "slot_id": "L6-12",
   "slot": 2,
   "boardings": 71,
   "alightings": 73,
   "load": 47
  },
  {
   "slot_id": "L6-12",
   "slot": 3,
   "boardings": 106,
   "alightings": 109,
   "load": 49
  },
  {
   "slot_id": "L6-12",
   "slot": 4,
   "boardings": 1499,
   "alightings": 818,
   "load": 59
  },
  {
   "slot_id": "L6-12",
   "slot": 5,
   "boardings": 4763,
   "alightings": 999,
   "load": 74
  },
  {
   "slot_id": "L6-12",
   "slot": 6,
   "boardings": 1676,
   "alightings": 1090,
   "load": 62
  },
  {
   "slot_id": "L6-12",
   "slot": 7,
   "boardings": 1411,
   "alightings": 1272,
   "load": 56
  },
  {
   "slot_id": "L6-12",
   "slot": 8,
   "boardings": 1411,
   "alightings": 1454,
   "load": 56
  },
  {
   "slot_id": "L6-12",
   "slot": 9,
   "boardings": 1764,
   "alightings": 2362,
   "load": 63
  },
  {
   "slot_id": "L6-12",
   "slot": 10,
   "boardings": 2646,
   "alightings": 4724,
   "load": 69
  },
  {
   "slot_id": "L6-12",
   "slot": 11,
   "boardings": 1588,
   "alightings": 2725,
   "load": 59
  },
  {
   "slot_id": "L6-12",
   "slot": 12,
   "boardings": 529,
   "alightings": 2398,
   "load": 51
  },
  {
   "slot_id": "L7-01",
   "slot": 1,
   "boardings": 97,
   "alightings": 77,
   "load": 41
  },
  {
   "slot_id": "L7-01",
   "slot": 2,
   "boardings": 39,
   "alightings": 38,
   "load": 38
  },
  {
   "slot_id": "L7-01",
   "slot": 3,
   "boardings": 58,
   "alightings": 57,
   "load": 39
  },
  {
   "slot_id": "L7-01",
   "slot": 4,
   "boardings": 821,
   "alightings": 435,
   "load": 58
  },
  {
   "slot_id": "L7-01",
   "slot": 5,
   "boardings": 2608,
   "alightings": 531,
   "load": 85
  },
  {
   "slot_id": "L7-01",
   "slot": 6,
   "boardings": 918,
   "alightings": 580,
   "load": 63
  },
  {
   "slot_id": "L7-01",
   "slot": 7,
   "boardings": 773,
   "alightings": 676,
   "load": 52
  },
  {
   "slot_id": "L7-01",
   "slot": 8,
   "boardings": 773,
   "alightings": 772,
   "load": 52
  },
  {
   "slot_id": "L7-01",
   "slot": 9,
   "boardings": 966,
   "alightings": 1256,
   "load": 65
  },
  {
   "slot_id": "L7-01",
   "slot": 10,
   "boardings": 1449,
   "alightings": 2512,
   "load": 76
  },
  {
   "slot_id": "L7-01",
   "slot": 11,
   "boardings": 869,
   "alightings": 1449,
   "load": 58
  },
  {
   "slot_id": "L7-01",
   "slot": 12,
   "boardings": 290,
   "alightings": 1275,
   "load": 43
  },
  {
   "slot_id": "L7-02",
   "slot": 1,
   "boardings": 127,
   "alightings": 99,
   "load": 39
  },
  {
   "slot_id": "L7-02",
   "slot": 2,
   "boardings": 51,
   "alightings": 49,
   "load": 38
  },
  {
   "slot_id": "L7-02",
   "slot": 3,
   "boardings": 76,
   "alightings": 74,
   "load": 38
  },
  {
   "slot_id": "L7-02",
   "slot": 4,
   "boardings": 1080,
   "alightings": 554,
   "load": 53
  },
  {
   "slot_id": "L7-02",
   "slot": 5,
   "boardings": 3429,
   "alightings": 678,
   "load": 75
  },
  {
   "slot_id": "L7-02",
   "slot": 6,
   "boardings": 1207,
   "alightings": 739,
   "load": 57
  },
  {
   "slot_id": "L7-02",
   "slot": 7,
   "boardings": 1016,
   "alightings": 862,
   "load": 48
  },
  {
   "slot_id": "L7-02",
   "slot": 8,
   "boardings": 1016,
   "alightings": 986,
   "load": 48
  },
  {
   "slot_id": "L7-02",
   "slot": 9,
   "boardings": 1270,
   "alightings": 1601,
   "load": 59
  },
  {
   "slot_id": "L7-02",
   "slot": 10,
   "boardings": 1905,
   "alightings": 3203,
   "load": 68
  },
  {
   "slot_id": "L7-02",
   "slot": 11,
   "boardings": 1143,
   "alightings": 1848,
   "load": 53
  },
  {
   "slot_id": "L7-02",
   "slot": 12,
   "boardings": 381,
   "alightings": 1626,
   "load": 41
  },
  {
   "slot_id": "L7-03",
   "slot": 1,
   "boardings": 243,
   "alightings": 221,
   "load": 75
  },
  {
   "slot_id": "L7-03",
   "slot": 2,
   "boardings": 122,
   "alightings": 111,
   "load": 72
  },
  {
   "slot_id": "L7-03",
   "slot": 3,
   "boardings": 167,
   "alightings": 158,
   "load": 73
  },
  {
   "slot_id": "L7-03",
   "slot": 4,
   "boardings": 1064,
   "alightings": 1107,
   "load": 83
  },
  {
   "slot_id": "L7-03",
   "slot": 5,
   "boardings": 3040,
   "alightings": 2687,
   "load": 97
  },
  {
   "slot_id": "L7-03",
   "slot": 6,
   "boardings": 1748,
   "alightings": 1818,
   "load": 87
  },
  {
   "slot_id": "L7-03",
   "slot": 7,
   "boardings": 1596,
   "alightings": 1660,
   "load": 85
  },
  {
   "slot_id": "L7-03",
   "slot": 8,
   "boardings": 1520,
   "alightings": 1581,
   "load": 84
  },
  {
   "slot_id": "L7-03",
   "slot": 9,
   "boardings": 1672,
   "alightings": 1739,
   "load": 89
  },
  {
   "slot_id": "L7-03",
   "slot": 10,
   "boardings": 2584,
   "alightings": 2529,
   "load": 97
  },
  {
   "slot_id": "L7-03",
   "slot": 11,
   "boardings": 988,
   "alightings": 1344,
   "load": 85
  },
  {
   "slot_id": "L7-03",
   "slot": 12,
   "boardings": 456,
   "alightings": 1012,
   "load": 76
  },
  {
   "slot_id": "L7-04",
   "slot": 1,
   "boardings": 109,
   "alightings": 94,
   "load": 47
  },
  {
   "slot_id": "L7-04",
   "slot": 2,
   "boardings": 47,
   "alightings": 46,
   "load": 43
  },
  {
   "slot_id": "L7-04",
   "slot": 3,
   "boardings": 78,
   "alightings": 71,
   "load": 45
  },
  {
   "slot_id": "L7-04",
   "slot": 4,
   "boardings": 543,
   "alightings": 470,
   "load": 64
  },
  {
   "slot_id": "L7-04",
   "slot": 5,
   "boardings": 1397,
   "alightings": 1176,
   "load": 83
  },
  {
   "slot_id": "L7-04",
   "slot": 6,
   "boardings": 815,
   "alightings": 784,
   "load": 69
  },
  {
   "slot_id": "L7-04",
   "slot": 7,
   "boardings": 737,
   "alightings": 745,
   "load": 64
  },
  {
   "slot_id": "L7-04",
   "slot": 8,
   "boardings": 698,
   "alightings": 705,
   "load": 63
  },
  {
   "slot_id": "L7-04",
   "slot": 9,
   "boardings": 892,
   "alightings": 941,
   "load": 71
  },
  {
   "slot_id": "L7-04",
   "slot": 10,
   "boardings": 1397,
   "alightings": 1332,
   "load": 86
  },
  {
   "slot_id": "L7-04",
   "slot": 11,
   "boardings": 714,
   "alightings": 823,
   "load": 67
  },
  {
   "slot_id": "L7-04",
   "slot": 12,
   "boardings": 334,
   "alightings": 651,
   "load": 50
  },
  {
   "slot_id": "L7-05",
   "slot": 1,
   "boardings": 151,
   "alightings": 127,
   "load": 45
  },
  {
   "slot_id": "L7-05",
   "slot": 2,
   "boardings": 65,
   "alightings": 64,
   "load": 41
  },
  {
   "slot_id": "L7-05",
   "slot": 3,
   "boardings": 108,
   "alightings": 95,
   "load": 43
  },
  {
   "slot_id": "L7-05",
   "slot": 4,
   "boardings": 756,
   "alightings": 635,
   "load": 59
  },
  {
   "slot_id": "L7-05",
   "slot": 5,
   "boardings": 1944,
   "alightings": 1588,
   "load": 75
  },
  {
   "slot_id": "L7-05",
   "slot": 6,
   "boardings": 1134,
   "alightings": 1058,
   "load": 63
  },
  {
   "slot_id": "L7-05",
   "slot": 7,
   "boardings": 1026,
   "alightings": 1005,
   "load": 59
  },
  {
   "slot_id": "L7-05",
   "slot": 8,
   "boardings": 972,
   "alightings": 953,
   "load": 58
  },
  {
   "slot_id": "L7-05",
   "slot": 9,
   "boardings": 1242,
   "alightings": 1270,
   "load": 65
  },
  {
   "slot_id": "L7-05",
   "slot": 10,
   "boardings": 1944,
   "alightings": 1799,
   "load": 77
  },
  {
   "slot_id": "L7-05",
   "slot": 11,
   "boardings": 994,
   "alightings": 1111,
   "load": 61
  },
  {
   "slot_id": "L7-05",
   "slot": 12,
   "boardings": 464,
   "alightings": 878,
   "load": 47
  },
  {
   "slot_id": "L7-06",
   "slot": 1,
   "boardings": 301,
   "alightings": 276,
   "load": 71
  },
  {
   "slot_id": "L7-06",
   "slot": 2,
   "boardings": 150,
   "alightings": 138,
   "load": 68
  },
  {
   "slot_id": "L7-06",
   "slot": 3,
   "boardings": 207,
   "alightings": 197,
   "load": 70
  },
  {
   "slot_id": "L7-06",
   "slot": 4,
   "boardings": 1316,
   "alightings": 1382,
   "load": 81
  },
  {
   "slot_id": "L7-06",
   "slot": 5,
   "boardings": 3760,
   "alightings": 3356,
   "load": 97
  },
  {
   "slot_id": "L7-06",
   "slot": 6,
   "boardings": 2162,
   "alightings": 2270,
   "load": 86
  },
  {
   "slot_id": "L7-06",
   "slot": 7,
   "boardings": 1974,
   "alightings": 2073,
   "load": 82
  },
  {
   "slot_id": "L7-06",
   "slot": 8,
   "boardings": 1880,
   "alightings": 1974,
   "load": 82
  },
  {
   "slot_id": "L7-06",
   "slot": 9,
   "boardings": 2068,
   "alightings": 2171,
   "load": 87
  },
  {
   "slot_id": "L7-06",
   "slot": 10,
   "boardings": 3196,
   "alightings": 3158,
   "load": 97
  },
  {
   "slot_id": "L7-06",
   "slot": 11,
   "boardings": 1222,
   "alightings": 1678,
   "load": 82
  },
  {
   "slot_id": "L7-06",
   "slot": 12,
   "boardings": 564,
   "alightings": 1263,
   "load": 73
  },
  {
   "slot_id": "L7-07",
   "slot": 1,
   "boardings": 118,
   "alightings": 138,
   "load": 56
  },
  {
   "slot_id": "L7-07",
   "slot": 2,
   "boardings": 51,
   "alightings": 69,
   "load": 53
  },
  {
   "slot_id": "L7-07",
   "slot": 3,
   "boardings": 84,
   "alightings": 103,
   "load": 55
  },
  {
   "slot_id": "L7-07",
   "slot": 4,
   "boardings": 591,
   "alightings": 1205,
   "load": 63
  },
  {
   "slot_id": "L7-07",
   "slot": 5,
   "boardings": 1688,
   "alightings": 4993,
   "load": 72
  },
  {
   "slot_id": "L7-07",
   "slot": 6,
   "boardings": 1604,
   "alightings": 1722,
   "load": 67
  },
  {
   "slot_id": "L7-07",
   "slot": 7,
   "boardings": 1519,
   "alightings": 1464,
   "load": 64
  },
  {
   "slot_id": "L7-07",
   "slot": 8,
   "boardings": 1519,
   "alightings": 1377,
   "load": 64
  },
  {
   "slot_id": "L7-07",
   "slot": 9,
   "boardings": 2785,
   "alightings": 1636,
   "load": 75
  },
  {
   "slot_id": "L7-07",
   "slot": 10,
   "boardings": 4051,
   "alightings": 1894,
   "load": 82
  },
  {
   "slot_id": "L7-07",
   "slot": 11,
   "boardings": 2110,
   "alightings": 1377,
   "load": 70
  },
  {
   "slot_id": "L7-07",
   "slot": 12,
   "boardings": 760,
   "alightings": 1240,
   "load": 57
  },
  {
   "slot_id": "L7-08",
   "slot": 1,
   "boardings": 62,
   "alightings": 70,
   "load": 47
  },
  {
   "slot_id": "L7-08",
   "slot": 2,
   "boardings": 27,
   "alightings": 35,
   "load": 42
  },
  {
   "slot_id": "L7-08",
   "slot": 3,
   "boardings": 45,
   "alightings": 53,
   "load": 45
  },
  {
   "slot_id": "L7-08",
   "slot": 4,
   "boardings": 312,
   "alightings": 617,
   "load": 60
  },
  {
   "slot_id": "L7-08",
   "slot": 5,
   "boardings": 890,
   "alightings": 2555,
   "load": 128
  },
  {
   "slot_id": "L7-08",
   "slot": 6,
   "boardings": 846,
   "alightings": 881,
   "load": 67
  },
  {
   "slot_id": "L7-08",
   "slot": 7,
   "boardings": 801,
   "alightings": 749,
   "load": 62
  },
  {
   "slot_id": "L7-08",
   "slot": 8,
   "boardings": 801,
   "alightings": 705,
   "load": 62
  },
  {
   "slot_id": "L7-08",
   "slot": 9,
   "boardings": 1469,
   "alightings": 837,
   "load": 82
  },
  {
   "slot_id": "L7-08",
   "slot": 10,
   "boardings": 2136,
   "alightings": 969,
   "load": 95
  },
  {
   "slot_id": "L7-08",
   "slot": 11,
   "boardings": 1113,
   "alightings": 705,
   "load": 73
  },
  {
   "slot_id": "L7-08",
   "slot": 12,
   "boardings": 401,
   "alightings": 634,
   "load": 49
  },
  {
   "slot_id": "L7-09",
   "slot": 1,
   "boardings": 358,
   "alightings": 301,
   "load": 68
  },
  {
   "slot_id": "L7-09",
   "slot": 2,
   "boardings": 179,
   "alightings": 151,
   "load": 64
  },
  {
   "slot_id": "L7-09",
   "slot": 3,
   "boardings": 246,
   "alightings": 215,
   "load": 66
  },
  {
   "slot_id": "L7-09",
   "slot": 4,
   "boardings": 1568,
   "alightings": 1505,
   "load": 78
  },
  {
   "slot_id": "L7-09",
   "slot": 5,
   "boardings": 4480,
   "alightings": 3656,
   "load": 96
  },
  {
   "slot_id": "L7-09",
   "slot": 6,
   "boardings": 2576,
   "alightings": 2473,
   "load": 84
  },
  {
   "slot_id": "L7-09",
   "slot": 7,
   "boardings": 2352,
   "alightings": 2258,
   "load": 80
  },
  {
   "slot_id": "L7-09",
   "slot": 8,
   "boardings": 2240,
   "alightings": 2150,
   "load": 79
  },
  {
   "slot_id": "L7-09",
   "slot": 9,
   "boardings": 2464,
   "alightings": 2365,
   "load": 86
  },
  {
   "slot_id": "L7-09",
   "slot": 10,
   "boardings": 3808,
   "alightings": 3441,
   "load": 96
  },
  {
   "slot_id": "L7-09",
   "slot": 11,
   "boardings": 1456,
   "alightings": 1828,
   "load": 80
  },
  {
   "slot_id": "L7-09",
   "slot": 12,
   "boardings": 672,
   "alightings": 1376,
   "load": 69
  },
  {
   "slot_id": "L7-10",
   "slot": 1,
   "boardings": 210,
   "alightings": 185,
   "load": 44
  },
  {
   "slot_id": "L7-10",
   "slot": 2,
   "boardings": 90,
   "alightings": 93,
   "load": 42
  },
  {
   "slot_id": "L7-10",
   "slot": 3,
   "boardings": 150,
   "alightings": 139,
   "load": 43
  },
  {
   "slot_id": "L7-10",
   "slot": 4,
   "boardings": 1049,
   "alightings": 926,
   "load": 54
  },
  {
   "slot_id": "L7-10",
   "slot": 5,
   "boardings": 2696,
   "alightings": 2314,
   "load": 65
  },
  {
   "slot_id": "L7-10",
   "slot": 6,
   "boardings": 1573,
   "alightings": 1543,
   "load": 57
  },
  {
   "slot_id": "L7-10",
   "slot": 7,
   "boardings": 1423,
   "alightings": 1466,
   "load": 54
  },
  {
   "slot_id": "L7-10",
   "slot": 8,
   "boardings": 1348,
   "alightings": 1389,
   "load": 54
  },
  {
   "slot_id": "L7-10",
   "slot": 9,
   "boardings": 1723,
   "alightings": 1851,
   "load": 58
  },
  {
   "slot_id": "L7-10",
   "slot": 10,
   "boardings": 2696,
   "alightings": 2623,
   "load": 67
  },
  {
   "slot_id": "L7-10",
   "slot": 11,
   "boardings": 1378,
   "alightings": 1620,
   "load": 56
  },
  {
   "slot_id": "L7-10",
   "slot": 12,
   "boardings": 644,
   "alightings": 1281,
   "load": 46
  },
  {
   "slot_id": "L7-11",
   "slot": 1,
   "boardings": 234,
   "alightings": 204,
   "load": 70
  },
  {
   "slot_id": "L7-11",
   "slot": 2,
   "boardings": 117,
   "alightings": 102,
   "load": 65
  },
  {
   "slot_id": "L7-11",
   "slot": 3,
   "boardings": 161,
   "alightings": 146,
   "load": 67
  },
  {
   "slot_id": "L7-11",
   "slot": 4,
   "boardings": 1022,
   "alightings": 1021,
   "load": 84
  },
  {
   "slot_id": "L7-11",
   "slot": 5,
   "boardings": 2920,
   "alightings": 2482,
   "load": 108
  },
  {
   "slot_id": "L7-11",
   "slot": 6,
   "boardings": 1679,
   "alightings": 1678,
   "load": 91
  },
  {
   "slot_id": "L7-11",
   "slot": 7,
   "boardings": 1533,
   "alightings": 1532,
   "load": 87
  },
  {
   "slot_id": "L7-11",
   "slot": 8,
   "boardings": 1460,
   "alightings": 1459,
   "load": 85
  },
  {
   "slot_id": "L7-11",
   "slot": 9,
   "boardings": 1606,
   "alightings": 1605,
   "load": 94
  },
  {
   "slot_id": "L7-11",
   "slot": 10,
   "boardings": 2482,
   "alightings": 2336,
   "load": 108
  },
  {
   "slot_id": "L7-11",
   "slot": 11,
   "boardings": 949,
   "alightings": 1241,
   "load": 87
  },
  {
   "slot_id": "L7-11",
   "slot": 12,
   "boardings": 438,
   "alightings": 934,
   "load": 72
  },
  {
   "slot_id": "L7-12",
   "slot": 1,
   "boardings": 100,
   "alightings": 78,
   "load": 49
  },
  {
   "slot_id": "L7-12",
   "slot": 2,
   "boardings": 40,
   "alightings": 39,
   "load": 44
  },
  {
   "slot_id": "L7-12",
   "slot": 3,
   "boardings": 60,
   "alightings": 58,
   "load": 47
  },
  {
   "slot_id": "L7-12",
   "slot": 4,
   "boardings": 853,
   "alightings": 438,
   "load": 64
  },
  {
   "slot_id": "L7-12",
   "slot": 5,
   "boardings": 2711,
   "alightings": 536,
   "load": 89
  },
  {
   "slot_id": "L7-12",
   "slot": 6,
   "boardings": 954,
   "alightings": 584,
   "load": 69
  },
  {
   "slot_id": "L7-12",
   "slot": 7,
   "boardings": 803,
   "alightings": 682,
   "load": 59
  },
  {
   "slot_id": "L7-12",
   "slot": 8,
   "boardings": 803,
   "alightings": 779,
   "load": 59
  },
  {
   "slot_id": "L7-12",
   "slot": 9,
   "boardings": 1004,
   "alightings": 1266,
   "load": 71
  },
  {
   "slot_id": "L7-12",
   "slot": 10,
   "boardings": 1506,
   "alightings": 2532,
   "load": 81
  },
  {
   "slot_id": "L7-12",
   "slot": 11,
   "boardings": 904,
   "alightings": 1461,
   "load": 64
  },
  {
   "slot_id": "L7-12",
   "slot": 12,
   "boardings": 301,
   "alightings": 1286,
   "load": 51
  },
  {
   "slot_id": "L8-01",
   "slot": 1,
   "boardings": 272,
   "alightings": 226,
   "load": 47
  },
  {
   "slot_id": "L8-01",
   "slot": 2,
   "boardings": 109,
   "alightings": 113,
   "load": 43
  },
  {
   "slot_id": "L8-01",
   "slot": 3,
   "boardings": 163,
   "alightings": 170,
   "load": 45
  },
  {
   "slot_id": "L8-01",
   "slot": 4,
   "boardings": 2312,
   "alightings": 1273,
   "load": 59
  },
  {
   "slot_id": "L8-01",
   "slot": 5,
   "boardings": 7344,
   "alightings": 1556,
   "load": 79
  },
  {
   "slot_id": "L8-01",
   "slot": 6,
   "boardings": 2584,
   "alightings": 1697,
   "load": 63
  },
  {
   "slot_id": "L8-01",
   "slot": 7,
   "boardings": 2176,
   "alightings": 1980,
   "load": 55
  },
  {
   "slot_id": "L8-01",
   "slot": 8,
   "boardings": 2176,
   "alightings": 2263,
   "load": 55
  },
  {
   "slot_id": "L8-01",
   "slot": 9,
   "boardings": 2720,
   "alightings": 3677,
   "load": 65
  },
  {
   "slot_id": "L8-01",
   "slot": 10,
   "boardings": 4080,
   "alightings": 7355,
   "load": 73
  },
  {
   "slot_id": "L8-01",
   "slot": 11,
   "boardings": 2448,
   "alightings": 4243,
   "load": 59
  },
  {
   "slot_id": "L8-01",
   "slot": 12,
   "boardings": 816,
   "alightings": 3734,
   "load": 49
  },
  {
   "slot_id": "L8-02",
   "slot": 1,
   "boardings": 161,
   "alightings": 130,
   "load": 45
  },
  {
   "slot_id": "L8-02",
   "slot": 2,
   "boardings": 64,
   "alightings": 65,
   "load": 42
  },
  {
   "slot_id": "L8-02",
   "slot": 3,
   "boardings": 97,
   "alightings": 98,
   "load": 44
  },
  {
   "slot_id": "L8-02",
   "slot": 4,
   "boardings": 1370,
   "alightings": 733,
   "load": 54
  },
  {
   "slot_id": "L8-02",
   "slot": 5,
   "boardings": 4352,
   "alightings": 895,
   "load": 69
  },
  {
   "slot_id": "L8-02",
   "slot": 6,
   "boardings": 1531,
   "alightings": 977,
   "load": 57
  },
  {
   "slot_id": "L8-02",
   "slot": 7,
   "boardings": 1290,
   "alightings": 1140,
   "load": 51
  },
  {
   "slot_id": "L8-02",
   "slot": 8,
   "boardings": 1290,
   "alightings": 1302,
   "load": 51
  },
  {
   "slot_id": "L8-02",
   "slot": 9,
   "boardings": 1612,
   "alightings": 2117,
   "load": 58
  },
  {
   "slot_id": "L8-02",
   "slot": 10,
   "boardings": 2418,
   "alightings": 4233,
   "load": 64
  },
  {
   "slot_id": "L8-02",
   "slot": 11,
   "boardings": 1451,
   "alightings": 2442,
   "load": 54
  },
  {
   "slot_id": "L8-02",
   "slot": 12,
   "boardings": 484,
   "alightings": 2149,
   "load": 46
  },
  {
   "slot_id": "L8-03",
   "slot": 1,
   "boardings": 310,
   "alightings": 266,
   "load": 69
  },
  {
   "slot_id": "L8-03",
   "slot": 2,
   "boardings": 155,
   "alightings": 133,
   "load": 65
  },
  {
   "slot_id": "L8-03",
   "slot": 3,
   "boardings": 213,
   "alightings": 190,
   "load": 67
  },
  {
   "slot_id": "L8-03",
   "slot": 4,
   "boardings": 1358,
   "alightings": 1331,
   "load": 83
  },
  {
   "slot_id": "L8-03",
   "slot": 5,
   "boardings": 3880,
   "alightings": 3232,
   "load": 105
  },
  {
   "slot_id": "L8-03",
   "slot": 6,
   "boardings": 2231,
   "alightings": 2186,
   "load": 89
  },
  {
   "slot_id": "L8-03",
   "slot": 7,
   "boardings": 2037,
   "alightings": 1996,
   "load": 85
  },
  {
   "slot_id": "L8-03",
   "slot": 8,
   "boardings": 1940,
   "alightings": 1901,
   "load": 84
  },
  {
   "slot_id": "L8-03",
   "slot": 9,
   "boardings": 2134,
   "alightings": 2091,
   "load": 91
  },
  {
   "slot_id": "L8-03",
   "slot": 10,
   "boardings": 3298,
   "alightings": 3042,
   "load": 105
  },
  {
   "slot_id": "L8-03",
   "slot": 11,
   "boardings": 1261,
   "alightings": 1616,
   "load": 85
  },
  {
   "slot_id": "L8-03",
   "slot": 12,
   "boardings": 582,
   "alightings": 1217,
   "load": 72
  },
  {
   "slot_id": "L8-04",
   "slot": 1,
   "boardings": 157,
   "alightings": 141,
   "load": 53
  },
  {
   "slot_id": "L8-04",
   "slot": 2,
   "boardings": 67,
   "alightings": 70,
   "load": 49
  },
  {
   "slot_id": "L8-04",
   "slot": 3,
   "boardings": 112,
   "alightings": 106,
   "load": 51
  },
  {
   "slot_id": "L8-04",
   "slot": 4,
   "boardings": 783,
   "alightings": 704,
   "load": 65
  },
  {
   "slot_id": "L8-04",
   "slot": 5,
   "boardings": 2012,
   "alightings": 1761,
   "load": 80
  },
  {
   "slot_id": "L8-04",
   "slot": 6,
   "boardings": 1174,
   "alightings": 1173,
   "load": 69
  },
  {
   "slot_id": "L8-04",
   "slot": 7,
   "boardings": 1062,
   "alightings": 1115,
   "load": 65
  },
  {
   "slot_id": "L8-04",
   "slot": 8,
   "boardings": 1006,
   "alightings": 1057,
   "load": 65
  },
  {
   "slot_id": "L8-04",
   "slot": 9,
   "boardings": 1286,
   "alightings": 1409,
   "load": 71
  },
  {
   "slot_id": "L8-04",
   "slot": 10,
   "boardings": 2012,
   "alightings": 1996,
   "load": 82
  },
  {
   "slot_id": "L8-04",
   "slot": 11,
   "boardings": 1029,
   "alightings": 1233,
   "load": 67
  },
  {
   "slot_id": "L8-04",
   "slot": 12,
   "boardings": 481,
   "alightings": 974,
   "load": 55
  },
  {
   "slot_id": "L8-05",
   "slot": 1,
   "boardings": 199,
   "alightings": 174,
   "load": 50
  },
  {
   "slot_id": "L8-05",
   "slot": 2,
   "boardings": 85,
   "alightings": 87,
   "load": 48
  },
  {
   "slot_id": "L8-05",
   "slot": 3,
   "boardings": 142,
   "alightings": 131,
   "load": 49
  },
  {
   "slot_id": "L8-05",
   "slot": 4,
   "boardings": 995,
   "alightings": 870,
   "load": 60
  },
  {
   "slot_id": "L8-05",
   "slot": 5,
   "boardings": 2560,
   "alightings": 2176,
   "load": 71
  },
  {
   "slot_id": "L8-05",
   "slot": 6,
   "boardings": 1493,
   "alightings": 1450,
   "load": 63
  },
  {
   "slot_id": "L8-05",
   "slot": 7,
   "boardings": 1351,
   "alightings": 1378,
   "load": 60
  },
  {
   "slot_id": "L8-05",
   "slot": 8,
   "boardings": 1280,
   "alightings": 1305,
   "load": 60
  },
  {
   "slot_id": "L8-05",
   "slot": 9,
   "boardings": 1635,
   "alightings": 1740,
   "load": 64
  },
  {
   "slot_id": "L8-05",
   "slot": 10,
   "boardings": 2560,
   "alightings": 2466,
   "load": 73
  },
  {
   "slot_id": "L8-05",
   "slot": 11,
   "boardings": 1308,
   "alightings": 1523,
   "load": 62
  },
  {
   "slot_id": "L8-05",
   "slot": 12,
   "boardings": 611,
   "alightings": 1204,
   "load": 52
  },
  {
   "slot_id": "L8-06",
   "slot": 1,
   "boardings": 368,
   "alightings": 319,
   "load": 66
  },
  {
   "slot_id": "L8-06",
   "slot": 2,
   "boardings": 184,
   "alightings": 159,
   "load": 61
  },
  {
   "slot_id": "L8-06",
   "slot": 3,
   "boardings": 253,
   "alightings": 228,
   "load": 63
  },
  {
   "slot_id": "L8-06",
   "slot": 4,
   "boardings": 1610,
   "alightings": 1594,
   "load": 80
  },
  {
   "slot_id": "L8-06",
   "slot": 5,
   "boardings": 4600,
   "alightings": 3871,
   "load": 104
  },
  {
   "slot_id": "L8-06",
   "slot": 6,
   "boardings": 2645,
   "alightings": 2619,
   "load": 87
  },
  {
   "slot_id": "L8-06",
   "slot": 7,
   "boardings": 2415,
   "alightings": 2391,
   "load": 83
  },
  {
   "slot_id": "L8-06",
   "slot": 8,
   "boardings": 2300,
   "alightings": 2277,
   "load": 81
  },
  {
   "slot_id": "L8-06",
   "slot": 9,
   "boardings": 2530,
   "alightings": 2505,
   "load": 90
  },
  {
   "slot_id": "L8-06",
   "slot": 10,
   "boardings": 3910,
   "alightings": 3643,
   "load": 104
  },
  {
   "slot_id": "L8-06",
   "slot": 11,
   "boardings": 1495,
   "alightings": 1935,
   "load": 83
  },
  {
   "slot_id": "L8-06",
   "slot": 12,
   "boardings": 690,
   "alightings": 1457,
   "load": 68
  },
  {
   "slot_id": "L8-07",
   "slot": 1,
   "boardings": 65,
   "alightings": 71,
   "load": 38
  },
  {
   "slot_id": "L8-07",
   "slot": 2,
   "boardings": 28,
   "alightings": 36,
   "load": 38
  },
  {
   "slot_id": "L8-07",
   "slot": 3,
   "boardings": 46,
   "alightings": 53,
   "load": 38
  },
  {
   "slot_id": "L8-07",
   "slot": 4,
   "boardings": 325,
   "alightings": 624,
   "load": 50
  },
  {
   "slot_id": "L8-07",
   "slot": 5,
   "boardings": 928,
   "alightings": 2584,
   "load": 64
  },
  {
   "slot_id": "L8-07",
   "slot": 6,
   "boardings": 882,
   "alightings": 891,
   "load": 56
  },
  {
   "slot_id": "L8-07",
   "slot": 7,
   "boardings": 835,
   "alightings": 757,
   "load": 52
  },
  {
   "slot_id": "L8-07",
   "slot": 8,
   "boardings": 835,
   "alightings": 713,
   "load": 52
  },
  {
   "slot_id": "L8-07",
   "slot": 9,
   "boardings": 1531,
   "alightings": 846,
   "load": 70
  },
  {
   "slot_id": "L8-07",
   "slot": 10,
   "boardings": 2227,
   "alightings": 980,
   "load": 82
  },
  {
   "slot_id": "L8-07",
   "slot": 11,
   "boardings": 1160,
   "alightings": 713,
   "load": 62
  },
  {
   "slot_id": "L8-07",
   "slot": 12,
   "boardings": 418,
   "alightings": 641,
   "load": 40
  },
  {
   "slot_id": "L8-08",
   "slot": 1,
   "boardings": 86,
   "alightings": 102,
   "load": 53
  },
  {
   "slot_id": "L8-08",
   "slot": 2,
   "boardings": 37,
   "alightings": 51,
   "load": 49
  },
  {
   "slot_id": "L8-08",
   "slot": 3,
   "boardings": 62,
   "alightings": 76,
   "load": 51
  },
  {
   "slot_id": "L8-08",
   "slot": 4,
   "boardings": 431,
   "alightings": 888,
   "load": 63
  },
  {
   "slot_id": "L8-08",
   "slot": 5,
   "boardings": 1232,
   "alightings": 3680,
   "load": 74
  },
  {
   "slot_id": "L8-08",
   "slot": 6,
   "boardings": 1170,
   "alightings": 1269,
   "load": 67
  },
  {
   "slot_id": "L8-08",
   "slot": 7,
   "boardings": 1109,
   "alightings": 1079,
   "load": 64
  },
  {
   "slot_id": "L8-08",
   "slot": 8,
   "boardings": 1109,
   "alightings": 1015,
   "load": 64
  },
  {
   "slot_id": "L8-08",
   "slot": 9,
   "boardings": 2033,
   "alightings": 1206,
   "load": 79
  },
  {
   "slot_id": "L8-08",
   "slot": 10,
   "boardings": 2957,
   "alightings": 1396,
   "load": 88
  },
  {
   "slot_id": "L8-08",
   "slot": 11,
   "boardings": 1540,
   "alightings": 1015,
   "load": 72
  },
  {
   "slot_id": "L8-08",
   "slot": 12,
   "boardings": 554,
   "alightings": 914,
   "load": 55
  },
  {
   "slot_id": "L8-09",
   "slot": 1,
   "boardings": 262,
   "alightings": 230,
   "load": 75
  },
  {
   "slot_id": "L8-09",
   "slot": 2,
   "boardings": 131,
   "alightings": 115,
   "load": 73
  },
  {
   "slot_id": "L8-09",
   "slot": 3,
   "boardings": 180,
   "alightings": 164,
   "load": 74
  },
  {
   "slot_id": "L8-09",
   "slot": 4,
   "boardings": 1148,
   "alightings": 1147,
   "load": 83
  },
  {
   "slot_id": "L8-09",
   "slot": 5,
   "boardings": 3280,
   "alightings": 2788,
   "load": 95
  },
  {
   "slot_id": "L8-09",
   "slot": 6,
   "boardings": 1886,
   "alightings": 1885,
   "load": 86
  },
  {
   "slot_id": "L8-09",
   "slot": 7,
   "boardings": 1722,
   "alightings": 1721,
   "load": 84
  },
  {
   "slot_id": "L8-09",
   "slot": 8,
   "boardings": 1640,
   "alightings": 1639,
   "load": 83
  },
  {
   "slot_id": "L8-09",
   "slot": 9,
   "boardings": 1804,
   "alightings": 1803,
   "load": 87
  },
  {
   "slot_id": "L8-09",
   "slot": 10,
   "boardings": 2788,
   "alightings": 2624,
   "load": 95
  },
  {
   "slot_id": "L8-09",
   "slot": 11,
   "boardings": 1066,
   "alightings": 1394,
   "load": 84
  },
  {
   "slot_id": "L8-09",
   "slot": 12,
   "boardings": 492,
   "alightings": 1050,
   "load": 77
  },
  {
   "slot_id": "L8-10",
   "slot": 1,
   "boardings": 103,
   "alightings": 86,
   "load": 44
  },
  {
   "slot_id": "L8-10",
   "slot": 2,
   "boardings": 44,
   "alightings": 43,
   "load": 40
  },
  {
   "slot_id": "L8-10",
   "slot": 3,
   "boardings": 74,
   "alightings": 64,
   "load": 42
  },
  {
   "slot_id": "L8-10",
   "slot": 4,
   "boardings": 517,
   "alightings": 430,
   "load": 60
  },
  {
   "slot_id": "L8-10",
   "slot": 5,
   "boardings": 1328,
   "alightings": 1074,
   "load": 77
  },
  {
   "slot_id": "L8-10",
   "slot": 6,
   "boardings": 775,
   "alightings": 716,
   "load": 64
  },
  {
   "slot_id": "L8-10",
   "slot": 7,
   "boardings": 701,
   "alightings": 680,
   "load": 60
  },
  {
   "slot_id": "L8-10",
   "slot": 8,
   "boardings": 664,
   "alightings": 644,
   "load": 59
  },
  {
   "slot_id": "L8-10",
   "slot": 9,
   "boardings": 849,
   "alightings": 859,
   "load": 66
  },
  {
   "slot_id": "L8-10",
   "slot": 10,
   "boardings": 1328,
   "alightings": 1217,
   "load": 79
  },
  {
   "slot_id": "L8-10",
   "slot": 11,
   "boardings": 679,
   "alightings": 752,
   "load": 62
  },
  {
   "slot_id": "L8-10",
   "slot": 12,
   "boardings": 317,
   "alightings": 594,
   "load": 46
  },
  {
   "slot_id": "L8-11",
   "slot": 1,
   "boardings": 301,
   "alightings": 274,
   "load": 69
  },
  {
   "slot_id": "L8-11",
   "slot": 2,
   "boardings": 150,
   "alightings": 137,
   "load": 65
  },
  {
   "slot_id": "L8-11",
   "slot": 3,
   "boardings": 207,
   "alightings": 196,
   "load": 67
  },
  {
   "slot_id": "L8-11",
   "slot": 4,
   "boardings": 1316,
   "alightings": 1369,
   "load": 79
  },
  {
   "slot_id": "L8-11",
   "slot": 5,
   "boardings": 3760,
   "alightings": 3324,
   "load": 97
  },
  {
   "slot_id": "L8-11",
   "slot": 6,
   "boardings": 2162,
   "alightings": 2248,
   "load": 85
  },
  {
   "slot_id": "L8-11",
   "slot": 7,
   "boardings": 1974,
   "alightings": 2053,
   "load": 81
  },
  {
   "slot_id": "L8-11",
   "slot": 8,
   "boardings": 1880,
   "alightings": 1955,
   "load": 80
  },
  {
   "slot_id": "L8-11",
   "slot": 9,
   "boardings": 2068,
   "alightings": 2151,
   "load": 87
  },
  {
   "slot_id": "L8-11",
   "slot": 10,
   "boardings": 3196,
   "alightings": 3128,
   "load": 97
  },
  {
   "slot_id": "L8-11",
   "slot": 11,
   "boardings": 1222,
   "alightings": 1662,
   "load": 81
  },
  {
   "slot_id": "L8-11",
   "slot": 12,
   "boardings": 564,
   "alightings": 1251,
   "load": 70
  },
  {
   "slot_id": "L8-12",
   "slot": 1,
   "boardings": 135,
   "alightings": 109,
   "load": 55
  },
  {
   "slot_id": "L8-12",
   "slot": 2,
   "boardings": 54,
   "alightings": 53,
   "load": 52
  },
  {
   "slot_id": "L8-12",
   "slot": 3,
   "boardings": 81,
   "alightings": 82,
   "load": 54
  },
  {
   "slot_id": "L8-12",
   "slot": 4,
   "boardings": 1144,
   "alightings": 612,
   "load": 66
  },
  {
   "slot_id": "L8-12",
   "slot": 5,
   "boardings": 3634,
   "alightings": 748,
   "load": 83
  },
  {
   "slot_id": "L8-12",
   "slot": 6,
   "boardings": 1279,
   "alightings": 816,
   "load": 69
  },
  {
   "slot_id": "L8-12",
   "slot": 7,
   "boardings": 1077,
   "alightings": 952,
   "load": 62
  },
  {
   "slot_id": "L8-12",
   "slot": 8,
   "boardings": 1077,
   "alightings": 1088,
   "load": 62
  },
  {
   "slot_id": "L8-12",
   "slot": 9,
   "boardings": 1346,
   "alightings": 1767,
   "load": 70
  },
  {
   "slot_id": "L8-12",
   "slot": 10,
   "boardings": 2019,
   "alightings": 3535,
   "load": 77
  },
  {
   "slot_id": "L8-12",
   "slot": 11,
   "boardings": 1211,
   "alightings": 2039,
   "load": 66
  },
  {
   "slot_id": "L8-12",
   "slot": 12,
   "boardings": 404,
   "alightings": 1795,
   "load": 56
  }
 ]
};
