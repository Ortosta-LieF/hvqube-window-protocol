/* HVqube: Window Protocol · 第二章节 第九关「层叠高塔」
 * 数据由 index.html 的 <script src="./assets/levels/level9.js"> 直接读取（window.HVQUBE_LEVEL_9）。
 * 结构：platforms / redGroups / greenGroups 与主游戏关卡数据完全一致；
 * hints 最多 1 条简短提示（会在起点旁生成告示牌）；tower 仅用于绘制楼层标号与竖井虚线。
 */
window.HVQUBE_LEVEL_9 = {
  name: "层叠高塔",
  worldW: 1600,
  worldH: 3720,
  start: { x: 530, y: 3494 },
  goal: { x: -180, y: 3470, w: 32, h: 50 },
  platforms: [
    { x: -560, y: 3520, w: 2160, h: 96, kind: "ground" },
    { x: 580, y: 3456, w: 170, h: 16, kind: "stone" },
    { x: 800, y: 3392, w: 170, h: 16, kind: "stone" },
    { x: 1010, y: 3328, w: 270, h: 18, kind: "deck" },
    { x: 1320, y: 3264, w: 170, h: 16, kind: "stone" },
    { x: 1100, y: 3200, w: 170, h: 16, kind: "stone" },
    { x: 790, y: 3136, w: 270, h: 18, kind: "deck" },
    { x: 580, y: 3072, w: 170, h: 16, kind: "stone" },
    { x: 800, y: 3008, w: 170, h: 16, kind: "stone" },
    { x: 1010, y: 2944, w: 270, h: 18, kind: "deck" },
    { x: 1320, y: 2880, w: 170, h: 16, kind: "stone" },
    { x: 1100, y: 2816, w: 170, h: 16, kind: "stone" },
    { x: 790, y: 2752, w: 270, h: 18, kind: "deck" },
    { x: 580, y: 2688, w: 170, h: 16, kind: "stone" },
    { x: 800, y: 2624, w: 170, h: 16, kind: "stone" },
    { x: 1010, y: 2560, w: 270, h: 18, kind: "deck" },
    { x: 1320, y: 2496, w: 170, h: 16, kind: "stone" },
    { x: 1100, y: 2432, w: 170, h: 16, kind: "stone" },
    { x: 790, y: 2368, w: 270, h: 18, kind: "deck" },
    { x: 580, y: 2304, w: 170, h: 16, kind: "stone" },
    { x: 800, y: 2240, w: 170, h: 16, kind: "stone" },
    { x: 1010, y: 2176, w: 270, h: 18, kind: "deck" },
    { x: 1320, y: 2112, w: 170, h: 16, kind: "stone" },
    { x: 1100, y: 2048, w: 170, h: 16, kind: "stone" },
    { x: 790, y: 1984, w: 270, h: 18, kind: "deck" },
    { x: 600, y: 1984, w: 170, h: 18, kind: "deck" },
    { x: 390, y: 1984, w: 170, h: 18, kind: "deck" },
    { x: 190, y: 1984, w: 170, h: 18, kind: "deck" },
    { x: 420, y: 2070, w: 80, h: 1450, kind: "stone" },
    { x: -480, y: 2070, w: 50, h: 1450, kind: "stone" }
  ],
  redGroups: [
    {
      rects: [
        { x: 938, y: 3352, w: 36, h: 40 },
        { x: 1130, y: 3284, w: 44, h: 44 }
      ]
    },
    {
      rects: [
        { x: 1100, y: 3160, w: 36, h: 40 },
        { x: 896, y: 3092, w: 44, h: 44 }
      ]
    },
    {
      rects: [
        { x: 938, y: 2968, w: 36, h: 40 },
        { x: 1130, y: 2900, w: 44, h: 44 }
      ]
    },
    {
      rects: [
        { x: 1100, y: 2776, w: 36, h: 40 },
        { x: 896, y: 2708, w: 44, h: 44 }
      ]
    },
    {
      rects: [
        { x: 938, y: 2584, w: 36, h: 40 },
        { x: 1130, y: 2516, w: 44, h: 44 }
      ]
    },
    {
      rects: [
        { x: 1100, y: 2392, w: 36, h: 40 },
        { x: 896, y: 2324, w: 44, h: 44 }
      ]
    },
    {
      rects: [
        { x: 938, y: 2200, w: 36, h: 40 },
        { x: 1130, y: 2132, w: 44, h: 44 }
      ]
    },
    {
      rects: [
        { x: 1100, y: 2008, w: 36, h: 40 },
        { x: 896, y: 1940, w: 44, h: 44 }
      ]
    },
    {
      rects: [
        { x: 760, y: 3486, w: 44, h: 34 },
        { x: 826, y: 3490, w: 30, h: 30 },
        { x: 940, y: 3484, w: 40, h: 36 }
      ]
    },
    {
      rects: [
        { x: 700, y: 1946, w: 38, h: 38 },
        { x: 500, y: 1946, w: 38, h: 38 },
        { x: 300, y: 1946, w: 38, h: 38 }
      ]
    }
  ],
  greenGroups: [
    {
      rects: [
        { x: 1194, y: 3294, w: 68, h: 34 }
      ]
    },
    {
      rects: [
        { x: 808, y: 3102, w: 68, h: 34 }
      ]
    },
    {
      rects: [
        { x: 1194, y: 2910, w: 68, h: 34 }
      ]
    },
    {
      rects: [
        { x: 808, y: 2718, w: 68, h: 34 }
      ]
    },
    {
      rects: [
        { x: 1194, y: 2526, w: 68, h: 34 }
      ]
    },
    {
      rects: [
        { x: 808, y: 2334, w: 68, h: 34 }
      ]
    },
    {
      rects: [
        { x: 1194, y: 2142, w: 68, h: 34 }
      ]
    },
    {
      rects: [
        { x: 808, y: 1950, w: 68, h: 34 }
      ]
    },
    {
      rects: [
        { x: 196, y: 1950, w: 60, h: 34 }
      ]
    },
    {
      rects: [
        { x: -430, y: 3386, w: 850, h: 134 }
      ]
    }
  ],
  hints: ["沿阶梯一层层爬到塔顶，从最左端跳进竖井，落进塔底绿区后把协议窗口拖下来罩住终点。"],
  tower: {
    floors: [3328, 3136, 2944, 2752, 2560, 2368, 2176, 1984],
    topY: 1984,
    shaftX: 190,
    groundTop: 3520,
    wallX: 420,
    wallTop: 2070
  }
};
