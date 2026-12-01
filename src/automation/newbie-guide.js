import {
  AutoCombatController,
  mountActionForRoute,
} from "/src/game/auto-combat.js";
import { ba } from "/src/ui/item-panels.js";
import {
  factionJoinPlan,
  ac,
  Vh,
  Xh,
} from "/src/automation/faction-joining.js";
import { zr, Ob } from "/src/automation/tree-farming.js";
import { gx, la, Ks, Lc } from "/src/quests/chapters/mingjiao.js";
import { O0, us } from "/src/game/teleport-routes.js";
import { Du } from "/src/automation/combat-movement.js";
import { Tf } from "/src/ui/system-settings.js";
import { kh } from "/src/ui/skill-tooltips.js";
import { installQuietDomUpdates } from "/src/runtime/dom-updates.js";
import { createPerformanceMonitor } from "/src/runtime/performance.js";
var kx = {
  100: [
    [1310, 2805, 105, 1594, 3198],
    [1579, 2808, 108, 1396, 3202],
  ],
  102: [[1392, 2783, 109, 1589, 2743]],
  103: [
    [1651, 3032, 108, 1594, 3195],
    [1871, 3155, 104, 1286, 3131],
  ],
  104: [[1285, 3122, 103, 1870, 3150]],
  105: [
    [1395, 2872, 407, 1780, 3053],
    [1402, 3186, 152, 1703, 3301],
    [1599, 3197, 100, 1314, 2814],
  ],
  106: [
    [1564, 2874, 150, 1568, 3254],
    [1557, 2959, 111, 1603, 3205],
    [1580, 3144, 108, 1394, 2880],
  ],
  107: [
    [1582, 2950, 112, 1559, 2707],
    [1282, 3162, 108, 1597, 2879],
  ],
  108: [
    [1391, 2875, 106, 1576, 3148],
    [1599, 2871, 107, 1292, 3163],
    [1599, 3201, 103, 1662, 3036],
    [1397, 3211, 100, 1579, 2817],
  ],
  109: [
    [1590, 2739, 102, 1393, 2792],
    [1319, 3166, 110, 1597, 2694],
  ],
  110: [[1596, 2687, 109, 1321, 3170]],
  111: [[1599, 3200, 106, 1557, 2966]],
  112: [
    [1558, 2700, 107, 1582, 2955],
    [1688, 2968, 113, 1547, 3319],
  ],
  113: [[1537, 3317, 112, 1688, 2975]],
  114: [
    [1594, 3493, 151, 1364, 2711],
    [1682, 3657, 115, 1672, 3224],
  ],
  115: [
    [1674, 3219, 114, 1681, 3663],
    [1761, 3358, 116, 1729, 3064],
  ],
  116: [[1727, 3058, 115, 1760, 3362]],
  118: [[1615, 3208, 106, 1576, 3082]],
  150: [
    [1583, 3001, 151, 1574, 3100],
    [1765, 3028, 202, 1352, 3163],
    [1559, 3250, 106, 1565, 2888],
    [1807, 3240, 209, 1430, 3307],
  ],
  151: [
    [1359, 2708, 114, 1594, 3498],
    [1581, 3095, 150, 1587, 3008],
  ],
  152: [[1727, 3312, 105, 1405, 3178]],
  200: [
    [1196, 2659, 203, 1577, 3164],
    [1194, 3047, 201, 1593, 2797],
    [1583, 3069, 205, 1575, 2871],
  ],
  201: [
    [1592, 2782, 200, 1203, 3044],
    [1405, 3168, 202, 1580, 2727],
    [1567, 3179, 207, 1290, 2754],
  ],
  202: [
    [1580, 2719, 201, 1414, 3171],
    [1353, 3109, 210, 1602, 3200],
    [1345, 3163, 150, 1766, 3039],
  ],
  203: [
    [1375, 2750, 204, 1760, 3537],
    [1583, 3154, 200, 1200, 2675],
  ],
  204: [
    [1786, 3137, 213, 1639, 3191],
    [1379, 3541, 218, 1900, 3253],
    [1770, 3524, 203, 1383, 2752],
  ],
  205: [
    [1567, 2858, 200, 1576, 3064],
    [1807, 2855, 604, 1308, 3170],
    [1567, 3242, 207, 1580, 2800],
    [1770, 3425, 219, 1113, 3039],
  ],
  207: [
    [1291, 2742, 201, 1573, 3170],
    [1584, 2783, 205, 1574, 3252],
    [1581, 3192, 208, 1500, 3300],
  ],
  208: [
    [1578, 2853, 215, 1743, 3322],
    [1457, 2955, 215, 1574, 3240],
    [1500, 3307, 207, 1575, 3190],
    [1583, 3306, 217, 2042, 2801],
  ],
  209: [
    [1717, 3071, 217, 1606, 3233],
    [1485, 3078, 216, 1588, 3214],
    [1424, 3290, 150, 1799, 3243],
  ],
  210: [
    [1282, 2979, 211, 1998, 3172],
    [1604, 3191, 202, 1360, 3115],
  ],
  211: [
    [1499, 3123, 212, 1607, 3200],
    [1998, 3164, 210, 1284, 2983],
  ],
  212: [[1607, 3192, 211, 1498, 3131]],
  213: [
    [1427, 3251, 214, 1647, 3184],
    [1630, 3200, 204, 1769, 3152],
  ],
  214: [[1636, 3194, 213, 1422, 3263]],
  215: [
    [1568, 3241, 208, 1457, 2960],
    [1743, 3332, 208, 1582, 2860],
  ],
  216: [[1586, 3207, 209, 1483, 3085]],
  217: [
    [2043, 2791, 208, 1577, 3305],
    [1602, 3236, 209, 1715, 3090],
  ],
  218: [
    [1902, 3240, 204, 1390, 3540],
    [1601, 3654, 350, 1575, 2810],
  ],
  219: [[1103, 3031, 205, 1764, 3425]],
  300: [
    [1954, 3380, 308, 1400, 3230],
    [1631, 3397, 301, 1593, 3194],
    [1616, 3740, 304, 1576, 2819],
  ],
  301: [
    [1391, 2785, 302, 1588, 3168],
    [1599, 3194, 300, 1635, 3416],
    [1448, 3209, 303, 1890, 3342],
  ],
  302: [
    [1317, 2828, 313, 1410, 3484],
    [1594, 3170, 301, 1400, 2785],
  ],
  303: [
    [1820, 2978, 315, 1594, 3167],
    [1887, 3324, 301, 1460, 3200],
    [1630, 3468, 304, 1400, 2828],
  ],
  304: [
    [1391, 2821, 303, 1637, 3462],
    [1577, 2808, 300, 1627, 3732],
    [1583, 3198, 306, 1332, 2843],
    [1404, 3207, 305, 1727, 3100],
  ],
  305: [
    [1439, 3097, 317, 1334, 3153],
    [1735, 3096, 304, 1408, 3196],
    [1545, 3271, 327, 1334, 2746],
  ],
  306: [
    [1599, 2757, 307, 1472, 3192],
    [1328, 2826, 304, 1578, 3196],
    [1382, 3182, 319, 1602, 3212],
    [1362, 3205, 400, 1610, 2832],
  ],
  307: [
    [1460, 3203, 306, 1595, 2785],
    [1592, 2686, 328, 1623, 3995],
  ],
  308: [
    [1595, 2933, 309, 1095, 3290],
    [1390, 3232, 300, 1954, 3394],
  ],
  309: [
    [1119, 2926, 321, 1625, 3625],
    [1585, 2949, 501, 1310, 3186],
    [1587, 3192, 310, 1286, 2913],
    [1086, 3292, 308, 1594, 2944],
  ],
  310: [
    [1583, 2870, 311, 1345, 2740],
    [1278, 2911, 309, 1584, 3191],
    [1487, 3207, 326, 1417, 2855],
  ],
  311: [
    [1342, 2727, 310, 1578, 2880],
    [1542, 3170, 322, 1470, 3350],
    [1411, 3206, 312, 1780, 3057],
  ],
  312: [
    [1786, 3050, 311, 1415, 3200],
    [1487, 3136, 326, 1674, 3138],
    [1463, 3317, 324, 2140, 2876],
    [2012, 3866, 350, 1313, 2783],
  ],
  313: [
    [1781, 3157, 314, 1595, 3063],
    [1403, 3488, 302, 1317, 2837],
  ],
  314: [[1583, 3047, 313, 1778, 3167]],
  315: [
    [1841, 2838, 316, 1577, 3446],
    [1586, 3172, 303, 1818, 2990],
  ],
  316: [[1579, 3439, 315, 1845, 2845]],
  317: [
    [1548, 2791, 318, 1320, 3162],
    [1330, 3141, 305, 1440, 3105],
  ],
  318: [[1322, 3151, 317, 1548, 2805]],
  319: [
    [2023, 2908, 320, 1604, 3214],
    [1599, 3203, 306, 1383, 3187],
  ],
  320: [[1598, 3204, 319, 2020, 2920]],
  321: [[1617, 3617, 309, 1125, 2927]],
  322: [
    [1804, 2982, 323, 1437, 3382],
    [1461, 3352, 311, 1543, 3181],
  ],
  323: [[1431, 3386, 322, 1801, 2991]],
  324: [
    [2139, 2870, 312, 1473, 3329],
    [1585, 3203, 325, 1606, 3196],
  ],
  325: [[1602, 3186, 324, 1592, 3210]],
  326: [
    [1414, 2847, 310, 1500, 3198],
    [1679, 3140, 312, 1500, 3153],
  ],
  327: [
    [1325, 2741, 305, 1552, 3266],
    [1584, 3019, 401, 1481, 2990],
  ],
  328: [[1615, 4e3, 307, 1586, 2680]],
  329: [[1900, 3753, 314, 1584, 2859]],
  350: [
    [1312, 2763, 312, 2015, 3848],
    [1575, 2798, 218, 1605, 3665],
    [1332, 3137, 406, 1578, 2816],
  ],
  400: [
    [1609, 2821, 306, 1367, 3197],
    [1423, 2854, 409, 1550, 3247],
    [1381, 3170, 401, 1751, 2980],
    [1612, 3170, 404, 1311, 2724],
  ],
  401: [
    [1654, 2766, 414, 1627, 3535],
    [1471, 2885, 412, 1859, 3179],
    [1755, 2953, 400, 1390, 3169],
    [1476, 2996, 327, 1578, 3033],
    [1562, 3261, 402, 1557, 2724],
  ],
  402: [
    [1556, 2714, 401, 1573, 3259],
    [1294, 3168, 403, 1579, 2951],
  ],
  403: [[1583, 2939, 402, 1301, 3160]],
  404: [
    [1311, 2711, 400, 1602, 3169],
    [1663, 3214, 405, 1285, 2822],
  ],
  405: [
    [1561, 2747, 406, 1284, 3166],
    [1277, 2808, 404, 1656, 3217],
    [1583, 3051, 407, 1553, 3072],
    [1277, 3197, 408, 1572, 2759],
  ],
  406: [
    [1306, 2734, 416, 1565, 3158],
    [1581, 2804, 350, 1333, 3132],
    [1278, 3175, 405, 1559, 2756],
  ],
  407: [
    [1545, 3067, 405, 1577, 3063],
    [1783, 3044, 105, 1398, 2892],
    [1432, 3072, 418, 1552, 3205],
  ],
  408: [
    [1295, 2701, 420, 1405, 3733],
    [1572, 2748, 405, 1286, 3198],
  ],
  409: [
    [1551, 3238, 400, 1427, 2858],
    [1796, 3533, 410, 1442, 3122],
  ],
  410: [
    [1855, 3012, 411, 1364, 3481],
    [1442, 3116, 409, 1788, 3526],
  ],
  411: [[1371, 3484, 410, 1851, 3006]],
  412: [
    [1541, 3104, 413, 1894, 3397],
    [1866, 3183, 401, 1476, 2887],
  ],
  413: [[1899, 3394, 412, 1549, 3104]],
  414: [[1623, 3543, 401, 1654, 2773]],
  416: [
    [1889, 2803, 417, 1606, 3611],
    [1558, 3144, 406, 1306, 2739],
  ],
  417: [[1598, 3616, 416, 1887, 2809]],
  418: [
    [1710, 2642, 419, 1714, 3443],
    [1551, 3212, 407, 1435, 3078],
  ],
  419: [[1726, 3444, 418, 1706, 2649]],
  420: [
    [1633, 3448, 421, 1559, 3457],
    [1405, 3726, 408, 1297, 2707],
  ],
  421: [[1555, 3451, 420, 1633, 3454]],
  425: [[1760, 3577, 426, 1569, 2901]],
  428: [[1405, 2515, 429, 1631, 3272]],
  429: [[1616, 3283, 428, 1381, 2524]],
  500: [
    [1886, 2993, 504, 1286, 3172],
    [1622, 3030, 507, 1882, 3463],
    [1628, 3264, 501, 1555, 2845],
    [1837, 3267, 502, 1633, 3261],
  ],
  501: [
    [1555, 2831, 500, 1636, 3266],
    [1310, 3196, 309, 1580, 2948],
  ],
  503: [
    [1583, 2753, 513, 1746, 2852],
    [1273, 2857, 504, 1570, 3176],
    [1281, 3165, 502, 1633, 3261],
  ],
  504: [
    [1290, 2815, 507, 1882, 3463],
    [1518, 2833, 505, 1293, 3125],
    [1281, 3163, 500, 1883, 3004],
    [1581, 3167, 503, 1276, 2870],
  ],
  505: [
    [1583, 2791, 506, 1504, 3141],
    [1265, 2843, 509, 1494, 3519],
    [1304, 2878, 510, 1274, 2940],
    [1283, 3118, 504, 1522, 2847],
  ],
  506: [[1498, 3155, 505, 1571, 2801]],
  507: [
    [1849, 3141, 509, 1355, 3430],
    [1579, 3190, 511, 2077, 3366],
    [1894, 3459, 500, 1629, 3043],
    [1566, 3498, 508, 1799, 3322],
  ],
  508: [[1803, 3356, 507, 1592, 3471]],
  509: [[1341, 3432, 507, 1851, 3155]],
  510: [[1274, 2933, 505, 1306, 2885]],
  511: [
    [2079, 3377, 507, 1579, 3194],
    [2015, 3492, 512, 1677, 3112],
  ],
  512: [[1678, 3103, 511, 2012, 3479]],
  513: [
    [1741, 2842, 503, 1585, 2762],
    [1580, 3164, 514, 1519, 3114],
  ],
  514: [[1510, 3124, 513, 1582, 3173]],
  600: [[1343, 3204, 601, 1579, 2865]],
  601: [
    [1583, 2857, 600, 1350, 3202],
    [1596, 3198, 602, 1381, 2932],
  ],
  602: [
    [1374, 2916, 601, 1588, 3200],
    [1449, 3264, 604, 1474, 2728],
  ],
  604: [
    [1478, 2720, 602, 1453, 3257],
    [1302, 3177, 205, 1806, 2870],
  ],
  961: [[1693, 3190, 300, 1820, 3573]],
  962: [[1693, 3190, 300, 1820, 3573]],
  963: [[1693, 3190, 300, 1820, 3573]],
  964: [[1693, 3190, 300, 1820, 3573]],
  965: [[1693, 3190, 300, 1820, 3573]],
  6e3: [[1601, 2749, 409, 1550, 3247]],
  6015: [[1616, 3283, 428, 1381, 2524]],
  6017: [[1616, 3283, 428, 1381, 2524]],
  6018: [[1616, 3283, 428, 1381, 2524]],
  6021: [
    [1551, 3238, 400, 1427, 2858],
    [1796, 3533, 410, 1442, 3122],
  ],
  6022: [
    [1855, 3012, 411, 1364, 3481],
    [1442, 3116, 409, 1788, 3526],
  ],
  6023: [[1371, 3484, 410, 1851, 3006]],
  6024: [
    [1414, 2847, 310, 1500, 3198],
    [1679, 3140, 312, 1500, 3153],
  ],
  6100: [[1778, 3894, 429, 1667, 2872]],
  6200: [[1528, 2533, 505, 1293, 3125]],
  7100: [
    [1196, 2659, 203, 1577, 3164],
    [1194, 3047, 201, 1593, 2797],
    [1583, 3069, 205, 1575, 2871],
  ],
  7103: [[3570, 2215, 217, 2042, 2801]],
  7104: [[3570, 2215, 217, 2042, 2801]],
  7105: [[3570, 2215, 217, 2042, 2801]],
  7106: [[3570, 2215, 217, 2042, 2801]],
  7107: [[3570, 2215, 217, 2042, 2801]],
  7108: [[3570, 2215, 217, 2042, 2801]],
  7109: [[3570, 2215, 217, 2042, 2801]],
  7110: [[3570, 2215, 217, 2042, 2801]],
  8e3: [
    [1196, 2659, 203, 1577, 3164],
    [1194, 3047, 201, 1593, 2797],
    [1583, 3069, 205, 1575, 2871],
  ],
  8018: [[1693, 3190, 300, 1820, 3573]],
  8020: [[1431, 3386, 322, 1801, 2991]],
  8021: [[1431, 3386, 322, 1801, 2991]],
  8022: [[1431, 3386, 322, 1801, 2991]],
  8023: [[1431, 3386, 322, 1801, 2991]],
  8024: [[1431, 3386, 322, 1801, 2991]],
  8899: [[1405, 2515, 429, 1631, 3272]],
  8900: [[1693, 3190, 300, 1820, 3573]],
  8902: [[1615, 4e3, 307, 1586, 2680]],
  8903: [
    [1119, 2926, 321, 1625, 3625],
    [1585, 2949, 501, 1310, 3186],
    [1587, 3192, 310, 1286, 2913],
    [1086, 3292, 308, 1594, 2944],
  ],
  8904: [
    [2043, 2791, 208, 1577, 3305],
    [1602, 3236, 209, 1715, 3090],
  ],
  1e4: [
    [1312, 2763, 312, 2015, 3848],
    [1575, 2798, 218, 1605, 3665],
    [1332, 3137, 406, 1578, 2816],
  ],
};
var Pc = class {
  constructor() {
    this.last = -1 / 0;
  }
  async prepare(n, t, e, last = Date.now()) {
    let player = n.player;
    if (!player || player.dead || n.dialog || n.lifeSkill?.busy || t.hunt)
      return false;
    if ((t.use || t.craft) && player.mounted) {
      if (last - this.last < 3e3) return true;
      this.last = last;
      try {
        await e("mount", {
          enabled: false,
        });
      } catch {}
      return true;
    }
    let l = t.go || (t.npc && [t.npc.x, t.npc.y]);
    if (
      !l ||
      player.mounted ||
      t.teleMap ||
      last - this.last < 8e3 ||
      Math.hypot(
        (player.fx ?? player.x) - l[0],
        (player.fy ?? player.y) - l[1],
      ) < 60
    )
      return false;
    let d = Object.entries(n.equipment || {}).some(
        ([p, h]) => h && /horse/.test(p),
      ),
      s =
        !d &&
        n.inventory?.find(
          (p) =>
            !p.equipped &&
            /horse/.test(p.slot || "") &&
            !(p.level > player.level),
        );
    if (!d && !s) return false;
    this.last = last;
    try {
      if (s) {
        await e("equip", {
          item: s.idx,
        });
      } else {
        await e("mount", {
          enabled: true,
        });
      }
    } catch {}
    return true;
  }
};
var Ty = {
  100: {
    npc: "Xa phu Tuyền Châu",
    free: [
      [200, "Biện Kinh"],
      [300, "Thành Đô"],
    ],
    paid: [
      [200, "Biện Kinh"],
      [300, "Thành Đô"],
      [350, "Tương Dương"],
      [150, "Dương Châu"],
      [400, "Đại Lý"],
      [500, "Phụng Tường"],
      [425, "Võ Lâm Minh"],
    ],
  },
  150: {
    npc: "Xa phu",
    free: [
      [300, "Thành Đô"],
      [100, "Tuyền Châu"],
      [200, "Biện Kinh"],
      [350, "Tương Dương"],
      [400, "Đại Lý"],
    ],
    paid: [
      [300, "Thành Đô"],
      [100, "Tuyền Châu"],
      [200, "Biện Kinh"],
      [350, "Tương Dương"],
      [400, "Đại Lý"],
      [500, "Phụng Tường"],
    ],
  },
  200: {
    npc: "Xa phu",
    free: [
      [300, "Thành Đô"],
      [100, "Tuyền Châu"],
    ],
    paid: [
      [300, "Thành Đô"],
      [100, "Tuyền Châu"],
      [350, "Tương Dương"],
      [150, "Dương Châu"],
      [500, "Phụng Tường"],
      [400, "Đại Lý"],
      [425, "Võ Lâm Minh"],
    ],
  },
  300: {
    npc: "Xa phu",
    free: [
      [200, "Biện Kinh"],
      [100, "Tuyền Châu"],
    ],
    paid: [
      [200, "Biện Kinh"],
      [100, "Tuyền Châu"],
      [350, "Tương Dương"],
      [150, "Dương Châu"],
      [400, "Đại Lý"],
      [500, "Phụng Tường"],
      [425, "Võ Lâm Minh"],
    ],
  },
  350: {
    npc: "Xa phu",
    free: [
      [300, "Thành Đô"],
      [100, "Tuyền Châu"],
      [200, "Biện Kinh"],
      [150, "Dương Châu"],
      [400, "Đại Lý"],
    ],
    paid: [
      [300, "Thành Đô"],
      [100, "Tuyền Châu"],
      [200, "Biện Kinh"],
      [150, "Dương Châu"],
      [400, "Đại Lý"],
      [500, "Phụng Tường"],
    ],
  },
  400: {
    npc: "Xa phu Đại Lý",
    free: [
      [300, "Thành Đô"],
      [100, "Tuyền Châu"],
      [200, "Biện Kinh"],
    ],
    paid: [
      [300, "Thành Đô"],
      [100, "Tuyền Châu"],
      [200, "Biện Kinh"],
      [350, "Tương Dương"],
      [150, "Dương Châu"],
      [500, "Phụng Tường"],
    ],
  },
  500: {
    npc: "Xa phu Phụng Tường",
    free: [
      [300, "Thành Đô"],
      [100, "Tuyền Châu"],
      [200, "Biện Kinh"],
    ],
    paid: [
      [300, "Thành Đô"],
      [100, "Tuyền Châu"],
      [200, "Biện Kinh"],
      [350, "Tương Dương"],
      [150, "Dương Châu"],
      [400, "Đại Lý"],
    ],
  },
};
var Ay = 1;
var By = 100;
var Mx = 25;
var Cy = 26;
var l7 = {
  100: {
    npc: "Dã Tẩu",
    tip: "Bái kiến Dã Tẩu",
    picks: ["Ta đến thăm Lão tiền bối thôi mà!"],
  },
  1: {
    npc: "Chủ Tiệm vũ khí",
    tip: "Đến gặp Chủ Tiệm vũ khí",
    picks: ["Không cần đâu!"],
  },
  2: {
    npc: (i) => (i === 1 ? "Chủ Tiệm Nam phục" : "Chủ Tiệm Nữ phục"),
    tip: "Đến gặp chủ tiệm trang phục",
    picks: ["Không cần đâu!"],
  },
  3: {
    npc: "Chủ Kim hoàn",
    tip: "Đến gặp Chủ Kim hoàn",
    picks: ["Không cần đâu!"],
  },
  4: {
    npc: "Chủ Dược điếm",
    tip: "Đến gặp Chủ Dược điếm",
    picks: ["Không cần đâu!"],
  },
  5: {
    npc: "Chủ Tạp hóa",
    tip: "Đến gặp Chủ Tạp hóa",
    picks: ["Không cần đâu!"],
  },
  6: {
    npc: "Dã Tẩu",
    tip: "Quay về gặp Dã Tẩu",
  },
  7: {
    npc: "Dã Tẩu",
    level: 4,
    tip: "Đến cấp 4 quay lại gặp Dã Tẩu",
  },
  8: {
    npc: "Vệ binh thành môn",
    tip: "Tìm vệ binh thành môn hỏi khu vực luyện công",
  },
  9: {
    npc: "Võ sư",
    tip: "Tìm võ sư học cách chiến đấu",
  },
  10: {
    npc: "Dã Tẩu",
    tip: "Quay về gặp Dã Tẩu",
  },
  11: {
    npc: "Dã Tẩu",
    level: 6,
    tip: "Đến cấp 6 quay lại tìm Dã Tẩu",
  },
  12: {
    npc: "Chủ tửu lầu",
    tip: "Tìm chủ tửu lầu học cách giao lưu",
  },
  13: {
    npc: "Tiêu sư",
    tip: "Tìm tiêu sư học cách kết giao bạn hữu",
  },
  14: {
    npc: "Dã Tẩu",
    tip: "Quay về gặp Dã Tẩu",
  },
  15: {
    npc: "Dã Tẩu",
    team: true,
    tip: "Tổ đội rồi tìm Dã Tẩu",
    picks: (i) =>
      (i.team?.team?.members?.length || 0) >= 2
        ? ["Đúng rồi"]
        : ["Chưa tìm được ai thích hợp!"],
  },
  16: {
    npc: "Dã Tẩu",
    level: 8,
    tip: "Đến cấp 8 quay lại tìm Dã Tẩu",
  },
  17: {
    npc: "Dã Tẩu",
    tip: "Trả lời 6 câu hỏi của Dã Tẩu",
    picks: [
      "Hiểu rồi!",
      "Cửu đại môn phái",
      "Đạo gia đệ tử",
      "Lão lão",
      "Cầm",
      "Ba",
      "Chưởng pháp",
    ],
  },
  18: {
    npc: "Bách Hiểu Sinh",
    tip: "Đem đáp án nói cho Bách Hiểu Sinh",
  },
  19: {
    npc: "Dã Tẩu",
    tip: "Về gặp Dã Tẩu",
  },
  20: {
    npc: "Dã Tẩu",
    level: 9,
    tip: "Đến cấp 9 tìm Dã Tẩu",
  },
  21: {
    npc: "Triệu Diên Niên",
    city: 200,
    tip: "Mang thư cho Triệu Diên Niên ở Biện Kinh",
  },
  22: {
    npc: "Triệu Diên Niên",
    city: 200,
    need: [1, 1, 1, 1],
    craft: 1,
    tip: "Làm 1 cái bánh ngô cho Triệu Diên Niên",
  },
  23: {
    npc: "Triệu Diên Niên",
    city: 200,
    level: 10,
    tip: "Luyện đến cấp 10 tìm Triệu Diên Niên",
  },
  24: {
    npc: "Dã Tẩu",
    level: 10,
    tip: "Mang 3 bức thư cho Dã Tẩu",
  },
};
var Xs = {
  100: {
    name: "Tuyền Châu",
    back: "_to_tuyen_chau.lua",
    field: 105,
    gate: "tuyen_chau_to_tuyen_chau_phu_tay.lua",
    hunt: [1560, 3024],
  },
  200: {
    name: "Biện Kinh",
    back: "_to_bien_kinh.lua",
    field: 201,
    gate: "bien_kinh_to_bien_kinh_phu_nam.lua",
    hunt: [1560, 2960],
  },
  300: {
    name: "Thành Đô",
    back: "_to_thanh_do.lua",
    field: 301,
    gate: "thanh_do_to_thanh_do_phu_tay.lua",
    hunt: [1528, 2992],
  },
};
var d7 = {
  200: 1,
  300: 2,
  100: 3,
  350: 4,
  500: 5,
  400: 6,
  150: 7,
};
function c7(i, n) {
  let t = d7[n];
  return (
    t &&
    (i || []).find(
      (e) =>
        e.g === 1 &&
        e.d === 5 &&
        e.p === t &&
        !e.equipped &&
        !(e.expire > 0 && e.expire * 1e3 <= Date.now()),
    )
  );
}
var $x = Object.fromEntries(
  Object.entries(Xs).map(([i, n]) => [n.field, Number(i)]),
);
var My = 28;
var Go = (i, n) => {
  for (let [t, e] of i?.player?.tasks || []) if (t === n) return Number(e) || 0;
  return 0;
};
var x0 = (i) => Go(i, Ay);
var Tx = (i) => i === By || (i >= 1 && i < Mx);
var p7 = (i) => (i === By ? 0 : i);
var h7 = (i, n) => (typeof i.npc == "function" ? i.npc(n?.player?.sex) : i.npc);
var x7 = (i) => i.level || 0;
var _c = (i) =>
  String(i ?? "")
    .normalize("NFC")
    .replace(/<[^>]*>/g, "")
    .trim()
    .toLowerCase();
function u7(i, n) {
  let t = i.map(_c);
  for (let e of n.map(_c)) {
    let o = t.findIndex((a) => a === e || a.startsWith(e));
    if (o >= 0) return o;
  }
  return -1;
}
var g7 = new Set(
  Object.entries(factionJoinPlan)
    .filter(([, i]) => i.closed)
    .map(([i]) => zr[i]),
);
var m7 = 1560000;
var Sy = 5;
var f7 = [100, 150, 200, 300, 350, 400, 500];
function b7(i, n = 1) {
  let t = (kx[i] || []).map(([o, a, r]) => ({
      to: r,
      gate: [o, a],
    })),
    e = Ty[i];
  if (e)
    for (let [o, a] of n < 15 ? e.free : e.paid)
      t.push({
        to: o,
        npc: e.npc,
        picks: [a],
      });
  if (f7.includes(i))
    for (let [o, a] of Object.entries(factionJoinPlan))
      a.closed ||
        t.push({
          to: zr[o],
          npc: Ob,
          picks: [`Về sư môn (${a.envoy})`, a.envoy, "Trang sau"],
        });
  return t;
}
function Rc(i, n, t = 1) {
  if (i === n)
    return {
      hops: 0,
    };
  let e = new Map([[i, null]]),
    o = [i];
  for (; o.length;) {
    let a = o.shift();
    for (let r of b7(a, t))
      if (!e.has(r.to)) {
        e.set(r.to, {
          m: a,
          e: r,
        });
        if (r.to === n) {
          let l = 1,
            d = e.get(n);
          for (; d.m !== i;) ((d = e.get(d.m)), l++);
          return {
            hops: l,
            edge: d.e,
          };
        }
        o.push(r.to);
      }
  }
  return null;
}
function Ly(i) {
  if (i === Ay) return "teach";
  if (gx.some((t) => t.t === i)) return "letters";
  let n = la.find((t) => t.stages.some((e) => e.t === i));
  return n
    ? n.name
    : Object.values(factionJoinPlan).some(
          (t) => !t.gtask && [ac(t, 1), ac(t, 2)].includes(i),
        )
      ? "faction"
      : null;
}
var Ny = (i) =>
  Object.values(factionJoinPlan).some((n) => n.gtask?.some(([t]) => t === i))
    ? "faction"
    : null;
function Cx(i, n) {
  let player = i.player,
    e = player.sex;
  if (player.faction > 0)
    return {
      joined: true,
    };
  for (let [a, r] of Object.entries(factionJoinPlan)) {
    if (r.gtask) {
      if (r.gtask.some(([d]) => (i.gtasks || []).some((s) => s.id === d)))
        return {
          f: r,
          id: +a,
          gtask: true,
        };
      continue;
    }
    let l = Go(i, ac(r, e));
    if (l > 0 && l < r.done)
      return {
        f: r,
        id: +a,
        v: l,
        steps: Vh(r, e),
      };
  }
  let o = factionJoinPlan[n];
  return !o || !Xh(o, e)
    ? {
        pick: true,
      }
    : o.gtask
      ? {
          f: o,
          id: +n,
          gtask: true,
        }
      : {
          f: o,
          id: +n,
          v: 0,
          steps: Vh(o, e),
        };
}
var QUESTTRACK_STYLE = `
#questtrack.ng{gap:4px;cursor:default;pointer-events:auto}
#questtrack.ng .ng-h{display:flex;align-items:center;gap:4px}
#questtrack.ng .ng-h b{flex:1}
#questtrack.ng .ng-p{display:none}
#questtrack.ng .ng-c{flex:none;width:22px;height:20px;padding:0;border:1px solid #7a6a3c;border-radius:4px;background:rgba(40,30,16,.6);color:#f3e7c4;font:700 12px/1 system-ui;cursor:pointer}
#questtrack.ng .ng-t{cursor:pointer;display:flex;flex-direction:column;gap:1px}
#questtrack.ng .ng-m,#questtrack.ng .ng-f{display:flex;flex-wrap:wrap;gap:3px}
#questtrack.ng .ng-m button,#questtrack.ng .ng-f button{flex:1;min-height:22px;padding:0 4px;border:1px solid #7a6a3c;border-radius:4px;background:rgba(40,30,16,.85);color:#e8dcc4;font:600 10px/1 system-ui;cursor:pointer}
#questtrack.ng .ng-f button{flex:1 1 40%}
#questtrack.ng .ng-m button.on,#questtrack.ng .ng-f button.on{background:linear-gradient(180deg,#e9c46a,#a77b22);border-color:#ffe9a8;color:#1a1208}
#questtrack.ng.run{border-color:#7ee08a;box-shadow:0 0 8px #7ee08a88}
#questtrack.ng i{color:#7ee08a;font-style:normal}
#questtrack.ng.fold>:not(.ng-h){display:none}
/* phones / tablets: bigger, see-through, foldable (Thinh 2026-10-16); :root ×8 outranks the Liquid Glass sheet's
   html.lg×6 body :is(#questtrack) (client/liquid-glass.css) */
@media (pointer:coarse){
  :root:root:root:root:root:root:root:root body #questtrack.ng{width:min(250px,54vw)!important;max-height:none!important;overflow:visible!important;font-size:12px!important;padding:5px 8px!important;
    background:rgba(10,8,6,.42)!important;border-color:rgba(122,106,60,.55)!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
  :root:root:root:root:root:root:root:root body #questtrack.ng.fold{width:auto!important}
  #questtrack.ng b{font-size:13px}
  #questtrack.ng .ng-c{width:30px;height:28px;font-size:15px}
  #questtrack.ng .ng-m button,#questtrack.ng .ng-f button{min-height:32px;font-size:12px}
}
`;
function createNewbieGuide({
  getState,
  getStage,
  send,
  travelTalk,
  readable,
  escape: a,
  toast,
  notifyStopped = toast,
  botController = false,
  hasPaidAuto = () => false,
  openSubscription = () => {},
  onAutoStart = () => {},
  onAutoStop = () => {},
  recoverPotions = null,
  recoveryStatus = null,
  fightAutoQuest = null,
}) {
  let f = document.createElement("style");
  f.textContent = QUESTTRACK_STYLE;
  document.head.appendChild(f);
  let w = document.createElement("div");
  w.id = "questtrack";
  w.className = "ng";
  w.hidden = true;
  for (let St of [
    "pointerdown",
    "pointerup",
    "mousedown",
    "touchstart",
    "touchend",
    "click",
    "dblclick",
  ])
    w.addEventListener(St, (gt) => gt.stopPropagation());
  let x = (St, gt) => {
      try {
        return localStorage.getItem(St) ?? gt;
      } catch {
        return gt;
      }
    },
    b = (St, gt) => {
      try {
        if (gt == null) {
          localStorage.removeItem(St);
        } else {
          localStorage.setItem(St, gt);
        }
      } catch {}
    },
    v = x("jx2_newbie_mode", "guide") === "auto" ? "auto" : "guide",
    y = x("jx2_newbie_fold", "0") === "1",
    k = x("jx2_newbie_target", null),
    C = 0;
  if (!la.some((St) => St.name === k)) {
    k = null;
  }
  let T = x("jx2_newbie_prefer", null),
    $ = false,
    M = 0,
    E = false,
    S = "",
    P = "",
    q = new Pc(),
    N = new Map(),
    D = {
      at: 0,
      x: 0,
      y: 0,
    },
    V = 0,
    ft = null,
    Q = {
      id: 0,
      at: 0,
    },
    X = new Map(),
    lt = 0,
    jt = 0,
    _t = 0,
    st = 0,
    ot = 0,
    xt = 0,
    I = () =>
      "jx2_newbie_gtask_" + (readable(getState()?.player?.name || "") || ""),
    proxy = new Proxy(
      {},
      {
        get: (St, gt) => {
          try {
            return JSON.parse(x(I(), "{}"))[gt];
          } catch {
            return;
          }
        },
        set: (St, gt, It) => {
          let Ut = {};
          try {
            Ut = JSON.parse(x(I(), "{}"));
          } catch {}
          Ut[gt] = It;
          b(I(), JSON.stringify(Ut));
          return true;
        },
      },
    ),
    B = () =>
      "jx2_newbie_faction_" + (readable(getState()?.player?.name || "") || ""),
    j = () => Number(x(B(), 0)) || 0,
    F = fightAutoQuest ? null : new AutoCombatController(),
    J = new Map();
  async function _(St, gt = false) {
    if (gt && Date.now() - (J.get(St) || 0) > 1e4) {
      J.set(St, Date.now());
      N.delete(St);
    }
    if (N.has(St)) return N.get(St);
    try {
      let response = await fetch("/api/map/npcs");
      if (response.ok) {
        let Ut = await response.json();
        if (Ut.map === St) return (N.set(St, Ut.npcs), Ut.npcs);
      }
    } catch {}
    return [];
  }
  let et = (St, gt, It) =>
      Math.hypot((St.fx ?? St.x) - gt, (St.fy ?? St.y) - It),
    O = (St, gt) =>
      St.reduce(
        (It, Ut) => (!It || et(gt, Ut.x, Ut.y) < et(gt, It.x, It.y) ? Ut : It),
        null,
      ),
    ct = (St) => (Xs[St] ? St : ($x[St] ?? null)),
    yt = (St, gt, It, Ut) =>
      St.inventory
        .filter(
          (Xt) => Xt.g === gt && Xt.d === It && Xt.p === Ut && !Xt.equipped,
        )
        .reduce((Xt, un) => Xt + (un.n || 1), 0);
  function at(St) {
    let gt = getStage()?.grid;
    if (!gt) return null;
    let player = getState().player,
      Ut = null,
      Xt = false;
    for (let [un, hn] of gt.traps) {
      if (!String(hn).endsWith(St)) continue;
      let [Vt, En] = un.split(",").map(Number),
        te = !gt.blocked(Vt, En);
      if (
        !Ut ||
        (te && !Xt) ||
        (te === Xt && et(player, Vt, En) < et(player, Ut[0], Ut[1]))
      ) {
        Ut = [Vt, En];
        Xt = te;
      }
    }
    return Ut;
  }
  function tt(St, gt, It = null, Ut = false) {
    St = Math.round(St);
    gt = Math.round(gt);
    let Xt = Date.now(),
      player = getState().player;
    if (!(
      !Ut &&
      D.x === St &&
      D.y === gt &&
      Xt - D.at < 6e3 &&
      (player.moving || Xt - D.at < 1200)
    )) {
      D = {
        at: Xt,
        x: St,
        y: gt,
      };
      travelTalk(St, gt, It);
    }
  }
  let Y = new Map(),
    L = null;
  function K(St, gt, It, Ut = null) {
    if (St.player.map === gt || Date.now() - (Y.get(gt) || 0) < 12e4)
      return null;
    let Xt = c7(St.inventory, gt);
    if (Xt)
      return {
        say: `${It} (dùng Hồi phù)`,
        tele: {
          item: Xt.idx,
          map: gt,
        },
      };
    let un = !g7.has(gt) && O0(St, gt, Ut);
    return un
      ? {
          say: `${It} (Thần Hành Bảo Điển: ${un.name})`,
          tele: {
            path: un.at,
            map: gt,
          },
        }
      : null;
  }
  function kt(St, gt, It) {
    let Ut = K(St, gt, It);
    if (Ut) return Ut;
    if (gt === 306 && St.player.map !== 306 && Go(St, 1402) < 10)
      return {
        say: `${It}: cổng Giang Tân chưa mở, cần Thần Hành Bảo Điển dùng được`,
        stuck: true,
        hard: true,
      };
    let Xt = Rc(St.player.map, gt, St.player.level);
    return Xt?.edge
      ? Xt.edge.gate
        ? {
            say: `${It} (đi qua cổng)`,
            go: Xt.edge.gate,
          }
        : Bt(St, Xt.edge.npc, null, Xt.edge.picks, `${It} (qua ${Xt.edge.npc})`)
      : {
          say: `${It}: chưa tìm được đường tới bản đồ này (cần Thần Hành Bảo Điển)`,
          stuck: true,
          hard: true,
        };
  }
  async function Bt(St, gt, It, Ut = [], Xt = `Gặp ${gt}`) {
    let player = St.player;
    if (It && player.map !== It) return kt(St, It, Xt);
    let hn = (Qn) =>
        Qn.filter(
          (Ke) =>
            Ke.name === gt || (gt === "Xa phu" && Ke.name.startsWith("Xa phu")),
        ),
      Vt = hn(await _(player.map));
    if (!Vt.length) {
      Vt = hn(await _(player.map, true));
    }
    let En = O(Vt, player),
      te =
        En &&
        (St.npcs.find((Qn) => Qn.idx === En.idx && !Qn.mon) ||
          St.npcs.find(
            (Qn) =>
              !Qn.mon &&
              readable(Qn.name).trim() === gt &&
              et(Qn, En.x, En.y) < 4,
          )),
      Kn =
        En && te
          ? {
              ...En,
              idx: te.idx,
              x: te.fx ?? te.x,
              y: te.fy ?? te.y,
            }
          : En;
    return Kn
      ? {
          say: Xt,
          npc: Kn,
          picks: Ut,
        }
      : {
          say: `Không thấy ${gt} trên bản đồ này`,
          stuck: true,
        };
  }
  function Nt(St, gt, It, Ut, Xt, un, hn) {
    let Vt = (St.player.recipes || []).includes(gt),
      En = gt === 1 && x0(St) === 22;
    if (Vt && (En || (botController && (gt === 1 || gt === 2)))) {
      let Kn = gt === 1 ? "Bánh Ngô" : "Băng",
        Qn = St.lifeSkill?.stamina?.[0] ?? St.player.stamina,
        Ke =
          St.lifeSkill?.recipes?.find((Te) => Te.id === gt)?.stamina ??
          (gt === 1 ? 30 : 10);
      return Number.isFinite(Qn) && Qn < Ke
        ? {
            say: `Chờ hồi tinh lực để chế tạo ${Kn}`,
            wait: true,
          }
        : {
            say: `Chế tạo ${Kn} (${It}/${Ut})`,
            starterCraft: gt,
          };
    }
    return {
      say: Vt
        ? `Hãy tự chế tạo hoặc mua vật phẩm (${It}/${Ut}), rồi bật lại Auto nhiệm vụ.`
        : "Học phối chế trong Kỹ nghệ gia truyền hoặc mua vật phẩm ở sạp.",
      stuck: true,
      hard: true,
      marketNeed: {
        g: Xt,
        d: un,
        p: hn,
        total: Ut,
      },
    };
  }
  async function ht(St, gt, It) {
    for (let [Ut, Xt, un, hn] of It) {
      let Vt = yt(St, Ut, Xt, un);
      if (!(Vt >= hn))
        return gt.craft
          ? Nt(St, gt.craft, Vt, hn, Ut, Xt, un)
          : gt.buy
            ? Bt(
                St,
                gt.buy.npc,
                gt.buy.map || null,
                gt.buy.picks,
                `Mua đồ ở ${gt.buy.npc}`,
              )
            : gt.hunt
              ? Kt(
                  St,
                  gt.hunt,
                  `Đánh ${gt.hunt.mons[0]} lấy đồ (${Vt}/${hn})`,
                  [Ut, Xt, un],
                )
              : {
                  say: `Cần ${hn} vật phẩm (${Ut},${Xt},${un})`,
                  stuck: true,
                };
    }
    return null;
  }
  function Kt(St, gt, It, Ut = null) {
    let Xt = (gt.spots ? Object.keys(gt.spots).map(Number) : gt.maps).filter(
        (Vt) =>
          Vt !== 306 ||
          St.player.map === 306 ||
          Go(St, 1402) >= 10 ||
          K(St, Vt, It, gt.spots?.[Vt]),
      ),
      un = Xt.map((Vt) => ({
        m: Vt,
        r: Rc(St.player.map, Vt, St.player.level),
      }))
        .filter((Vt) => Vt.r)
        .sort((Vt, En) => Vt.r.hops - En.r.hops)[0];
    if (!un) {
      for (let Vt of Xt) {
        let En = K(St, Vt, It, gt.spots?.[Vt]);
        if (En) return En;
      }
      return {
        say: It,
        stuck: true,
      };
    }
    if (un.r.hops) {
      let Vt = K(St, un.m, It, gt.spots?.[un.m]);
      if (Vt) return Vt;
    }
    if (un.r.hops)
      return un.r.edge.gate
        ? {
            say: `${It}: đi tới bãi`,
            go: un.r.edge.gate,
          }
        : Bt(
            St,
            un.r.edge.npc,
            null,
            un.r.edge.picks,
            `${It}: qua ${un.r.edge.npc}`,
          );
    let hn = us[St.player.map];
    return St.player.fight === 0 && hn
      ? {
          say: `${It}: đi qua cổng ra khu chiến đấu`,
          go: hn,
        }
      : {
          say: It,
          hunt: {
            mons: gt.mons,
            item: Ut,
            at: gt.spots?.[un.m],
          },
        };
  }
  async function $t(St, gt = null) {
    let player = St.player,
      Ut = x0(St);
    gt ||= k;
    if (Tx(Ut)) return gt ? null : Ft(St, Ut);
    if (Ut !== Mx && Ut !== Cy && !(player.faction > 0)) return null;
    let Xt = Cx(St, j());
    if (Xt.joined) return gt ? Ot(St, gt) : (await Ct(St)) || Ot(St);
    if (Xt.pick)
      return {
        title: "Nhập môn phái",
        tip: "Chọn môn phái muốn gia nhập",
        say: "Chọn môn phái",
        pick: true,
      };
    let un = Xt.f,
      hn = zr[Xt.id];
    if (player.level < 10)
      return {
        title: `Nhập môn ${un.name}`,
        tip: "Đạt cấp 10 mới gia nhập được môn phái",
        say: "Cần cấp 10",
        stuck: true,
      };
    if (Xt.gtask)
      return {
        title: `Nhập môn ${un.name}`,
        ...(await Et(St, Xt, hn)),
      };
    let Vt = Xt.steps[Xt.v];
    if (!Vt)
      return {
        title: `Nhập môn ${un.name}`,
        tip: "Bước này chưa có hướng dẫn",
        say: "Chưa có hướng dẫn",
        stuck: true,
      };
    let En = {
        title: `Nhập môn ${un.name} · bước ${Xt.v + 1}`,
        tip: Vt.tip,
      },
      te = Vt.map || hn;
    if (Vt.refugees) {
      let Kn = Vt.refugees.find(([, Qn]) => Go(St, Qn) !== 1);
      if (Kn)
        return {
          ...En,
          ...(await Bt(St, Kn[0], te, Vt.picks)),
        };
    }
    if (Vt.give) {
      let Kn = Go(St, Vt.give.task),
        Qn = Vt.give.npcs.findIndex((Se, vi) => !((Kn >> vi) & 1)),
        Ke = Vt.give.npcs.filter((Se, vi) => !((Kn >> vi) & 1)).length + 1,
        [Te, ii, yi] = Vt.need,
        wo = await ht(St, Vt, [[Te, ii, yi, Ke]]);
      return wo
        ? {
            ...En,
            ...wo,
          }
        : {
            ...En,
            ...(await Bt(
              St,
              Qn >= 0 ? Vt.give.npcs[Qn] : Vt.npc,
              te,
              Vt.picks,
            )),
          };
    }
    if (Vt.need) {
      let Kn = Array.isArray(Vt.need[0]) ? Vt.need : [Vt.need],
        Qn = await ht(St, Vt, Kn);
      if (Qn)
        return {
          ...En,
          ...Qn,
        };
    }
    if (Vt.use) {
      let Kn = St.inventory.find(
        (Qn) => Qn.g === Vt.use[0] && Qn.d === Vt.use[1] && Qn.p === Vt.use[2],
      );
      if (!Kn)
        return {
          ...En,
          say: "Không thấy vật phẩm cần dùng",
          stuck: true,
        };
      if (player.map !== te) {
        let Qn = Rc(player.map, te, player.level);
        if (Qn?.edge?.gate)
          return {
            ...En,
            say: "Về bản đồ môn phái",
            go: Qn.edge.gate,
          };
      }
      return et(player, Vt.at[0], Vt.at[1]) > 3
        ? {
            ...En,
            say: "Tới chỗ đào bẫy",
            go: Vt.at,
          }
        : {
            ...En,
            say: `Dùng ${readable(Kn.name)}`,
            use: Kn.idx,
          };
    }
    return {
      ...En,
      ...(await Bt(St, Vt.npc, te, Vt.picks)),
    };
  }
  async function Ct(St) {
    let gt = gx.filter((Xt) => Go(St, Xt.t) === 1);
    if (!gt.length) return null;
    let It = (Xt) => Rc(St.player.map, Xt.map, St.player.level)?.hops ?? 99,
      Ut = gt.reduce((Xt, un) => (It(un) < It(Xt) ? un : Xt));
    return {
      title: `Chuyển thư của Dã Tẩu · còn ${gt.length}/3`,
      tip: Ut.tip,
      ...(await Bt(St, Ut.npc, Ut.map, [], `Mang thư cho ${Ut.npc}`)),
    };
  }
  async function Ot(St, gt = null) {
    let It = null;
    for (let Ut of la
      .filter((Xt) => !gt || Xt.name === gt)
      .sort((Xt, un) => (un.name === T) - (Xt.name === T))) {
      let Xt = Ks(Ut, (Vt) => Go(St, Vt));
      if (!Xt || Xt.stage.done || (!gt && Ut.selectToStart && Xt.index < 2))
        continue;
      let un = Lc(Ut.stages, Xt.stage),
        hn = {
          title: `Nhiệm vụ ${Ut.label || Ut.name} · bước ${un.step + 1}/${un.steps.length - 1}`,
          tip: Xt.stage.tip,
          ...(await Z(St, Xt.stage)),
        };
      if (hn.hard) {
        It ||= hn;
        continue;
      }
      return hn;
    }
    return It;
  }
  async function Z(St, gt) {
    let player = St.player;
    if (gt.picksBy) {
      gt = {
        ...gt,
        picks: [gt.picksBy.list[Go(St, gt.picksBy.t) - 1]].filter(Boolean),
      };
    }
    if (gt.taskGate && Go(St, gt.taskGate.t) < gt.taskGate.min)
      return {
        say: gt.taskGate.reason,
        stuck: true,
        hard: true,
      };
    if (gt.blocked)
      return {
        say: gt.blocked,
        stuck: true,
        hard: true,
      };
    if (gt.level && player.level < gt.level)
      return {
        say: `Cần cấp ${gt.level}`,
        stuck: true,
        hard: true,
      };
    if (gt.award && player.level < gt.award - Sy)
      return {
        say: `Nên đạt cấp ${gt.award - Sy}`,
        stuck: true,
        hard: true,
      };
    if (gt.cash && (player.cash || 0) < gt.cash)
      return {
        say: `Cần ${gt.cash / 1e4} Kim`,
        stuck: true,
        hard: true,
      };
    if (gt.wait)
      return {
        say: gt.tip,
        wait: true,
      };
    if (gt.kill) {
      let Ut = gt.kill.mons || [],
        Xt = (St.killTrack || [])
          .map((Vt) => ({
            ...Vt,
            name: readable(Vt.target).trim(),
          }))
          .filter((Vt) => Ut.includes(Vt.name)),
        un = Xt.length ? [...new Set(Xt.map((Vt) => Vt.name))] : gt.kill.mons,
        hn = gt.kill.by
          ? Object.assign({}, ...un.map((Vt) => gt.kill.by[Vt]))
          : gt.kill.spots;
      return gt.kill.call &&
        !St.npcs.some(
          (Vt) =>
            Vt.mon && !Vt.mon.dead && Ut.includes(readable(Vt.name).trim()),
        )
        ? U(St, gt, Ut)
        : Kt(
            St,
            {
              mons: un,
              spots: hn,
            },
            Xt.length
              ? `${gt.tip} (${Xt.map((Vt) => `${Vt.name} ${Vt.count}/${Vt.total}`).join(", ")})`
              : gt.tip,
          );
    }
    for (let [Ut, Xt, un, hn, Vt] of gt.need || []) {
      let En = yt(St, Ut, Xt, un);
      if (En >= hn) continue;
      if (Vt.craft) return Nt(St, Vt.craft, En, hn, Ut, Xt, un);
      if (Vt.none)
        return {
          say: Vt.none,
          stuck: true,
          hard: true,
          marketNeed: {
            g: Ut,
            d: Xt,
            p: un,
            total: hn,
          },
        };
      if (Vt.hunt)
        return Kt(
          St,
          Vt.hunt,
          `Đánh ${Vt.hunt.mons?.[0] || "quái"} lấy đồ (${En}/${hn})`,
          [Ut, Xt, un],
        );
      if (Vt.talk)
        return Bt(
          St,
          Vt.talk.npc,
          Vt.talk.map,
          Vt.talk.picks || [],
          `Gặp ${Vt.talk.npc} lấy đồ`,
        );
      if (Vt.use) return vt(St, Vt.use, `Dùng vật phẩm lấy đồ (${En}/${hn})`);
      let te =
        St.shop?.items?.findIndex(
          (Kn) => Kn.g === Ut && Kn.d === Xt && Kn.p === un,
        ) ?? -1;
      return te >= 0
        ? {
            say: `Mua ${hn - En} ${readable(St.shop.items[te].name)}`,
            buy: {
              item: te,
              count: hn - En,
            },
          }
        : Bt(
            St,
            Vt.buy.npc,
            Vt.buy.map,
            Vt.buy.picks || [],
            `Mua đồ ở ${Vt.buy.npc}`,
          );
    }
    if (gt.cross) {
      if (player.map !== gt.cross.from) return kt(St, gt.cross.from, gt.tip);
      let Ut = (kx[player.map] || []).filter(([, , Xt]) => Xt === gt.cross.to);
      Ut.sort(
        (Xt, un) =>
          Math.hypot(Xt[0] - player.x, Xt[1] - player.y) -
          Math.hypot(un[0] - player.x, un[1] - player.y),
      );
      return Ut.length
        ? {
            say: gt.tip,
            go: Ut[0].slice(0, 2),
          }
        : {
            say: "Chưa tìm thấy cổng Phong Đô",
            stuck: true,
            hard: true,
          };
    }
    if (gt.use) {
      if (
        gt.summon &&
        St.npcs.some(
          (un) =>
            un.mon && !un.mon.dead && readable(un.name).trim() === gt.summon,
        )
      )
        return {
          say: `Đánh ${gt.summon}`,
          hunt: {
            mons: [gt.summon],
          },
        };
      let Ut = St.inventory.find(
        (un) => un.g === gt.use[0] && un.d === gt.use[1] && un.p === gt.use[2],
      );
      if (!Ut && gt.refetch)
        return Bt(
          St,
          gt.refetch.npc,
          gt.refetch.map,
          gt.refetch.picks || [],
          `Xin lại vật phẩm ở ${gt.refetch.npc}`,
        );
      if (!Ut && gt.npc)
        return Bt(
          St,
          gt.npc,
          gt.map,
          gt.picks || [],
          `Xin lại vật phẩm ở ${gt.npc}`,
        );
      if (!Ut)
        return {
          say: "Không thấy vật phẩm cần dùng",
          stuck: true,
          hard: true,
        };
      let Xt = nt(St, gt.atBy);
      return vt(
        St,
        {
          item: gt.use,
          map: Xt ? Xt[0] : gt.map,
          at: Xt ? Xt.slice(1) : gt.at,
        },
        `Dùng ${readable(Ut.name)}`,
      );
    }
    if (gt.foe && gt.spotBy) {
      let Ut = nt(St, gt.spotBy);
      return Ut
        ? it(St, {
            ...gt,
            map: Ut[0],
            spots: [Ut.slice(1)],
          })
        : {
            say: gt.tip,
            stuck: true,
            hard: true,
          };
    }
    return gt.map && player.map !== gt.map && gt.foe
      ? kt(St, gt.map, gt.tip)
      : gt.foe
        ? it(St, gt)
        : gt.npc
          ? Bt(St, gt.npc, gt.map, gt.picks || [])
          : {
              say: gt.tip,
              wait: true,
            };
  }
  let nt = (St, gt) => {
      let It = gt && gt.list[Go(St, gt.t) - 1];
      return It ? (It.length === 3 ? It : [gt.map, ...It]) : null;
    },
    R = new Map(),
    dt = new Map();
  async function U(St, gt, It) {
    let player = St.player,
      call = gt.kill.call,
      un = `${gt.t}=${gt.v}`,
      hn = Number(Object.keys(gt.kill.spots)[0]),
      Vt =
        player.map === call.map &&
        (await _(player.map)).find((Kn) => Kn.name === call.npc);
    if (Vt && et(player, Vt.x, Vt.y) < My) {
      R.set(un, Date.now());
    }
    if (Date.now() - (R.get(un) || 0) > (gt.kill.wait ?? m7))
      return Bt(
        St,
        call.npc,
        call.map,
        call.picks || [],
        `Gặp ${call.npc} gọi ${It[0]}`,
      );
    if (player.map !== hn) return kt(St, hn, gt.tip);
    let En = gt.kill.around || [gt.kill.spots[hn]],
      te = dt.get(un) || 0;
    if (et(player, ...En[te % En.length]) < 8) {
      dt.set(un, ++te);
    }
    return {
      say: `Tìm ${It[0]}`,
      go: En[te % En.length],
    };
  }
  function vt(St, gt, It) {
    let player = St.player,
      Xt = St.inventory.find(
        (un) =>
          un.g === gt.item[0] && un.d === gt.item[1] && un.p === gt.item[2],
      );
    if (!Xt)
      return {
        say: "Không thấy vật phẩm cần dùng",
        stuck: true,
        hard: true,
      };
    if (gt.map && player.map !== gt.map) return kt(St, gt.map, It);
    if (gt.at && et(player, ...gt.at) > (gt.radius ?? 3)) {
      let un = getStage()?.grid,
        hn = gt.radius && un?.nearest(...gt.at, gt.radius - 2),
        Vt =
          hn && Math.hypot(hn[0] - gt.at[0], hn[1] - gt.at[1]) < gt.radius
            ? hn
            : gt.at;
      return {
        say: gt.radius ? `${It} tại ${gt.at.join(", ")}` : It,
        go: Vt,
      };
    }
    return {
      say: It,
      use: Xt.idx,
    };
  }
  let At = 0;
  function it(St, gt) {
    let player = St.player,
      Ut = St.npcs.find(
        (Xt) => readable(Xt.name).trim() === gt.foe && !Xt.mon?.dead,
      );
    return Ut?.mon
      ? {
          say: `Đánh ${gt.foe}`,
          hunt: {
            mons: [gt.foe],
          },
        }
      : Ut
        ? {
            say: `Gặp ${gt.foe}`,
            npc: {
              idx: Ut.idx,
              x: Ut.fx ?? Ut.x,
              y: Ut.fy ?? Ut.y,
              name: gt.foe,
            },
            picks: gt.picks || [],
          }
        : (et(player, ...gt.spots[At % gt.spots.length]) < 8 && At++,
          {
            say: `Tìm ${gt.foe}`,
            go: gt.spots[At % gt.spots.length],
          });
  }
  async function Et(St, gt, It) {
    let gtask = gt.f.gtask,
      Xt = St.gtasks || [],
      un = gtask.findIndex(([Vt]) => Xt.some((En) => En.id === Vt));
    if (un >= 0) {
      proxy[gt.id] = un;
      let Vt = Xt.find((Kn) => Kn.id === gtask[un][0]),
        En = (Vt.conditions || []).find(
          (Kn) => Kn.have != null && Kn.have < Kn.need,
        ),
        te = readable(Vt.name);
      return En
        ? {
            tip: te,
            say: readable(String(En.text || "").replace("%d", En.have ?? 0)),
            stuck: true,
          }
        : {
            tip: te,
            ...(await Bt(
              St,
              gtask[un][2],
              It,
              ["Nhiệm vụ nhập môn"],
              `Trả nhiệm vụ cho ${gtask[un][2]}`,
            )),
          };
    }
    let hn = proxy[gt.id] == null ? 0 : proxy[gt.id] + 1;
    return gtask[hn]
      ? {
          tip: `Nhận nhiệm vụ nhập môn ${gt.f.name} (${hn + 1}/${gtask.length})`,
          ...(await Bt(
            St,
            gtask[hn][1],
            It,
            ["Nhiệm vụ nhập môn"],
            `Nhận nhiệm vụ ở ${gtask[hn][1]}`,
          )),
        }
      : {
          tip: "Đã xong chuỗi nhập môn",
          say: "Xong",
          stuck: true,
        };
  }
  async function Ft(St, gt) {
    let player = St.player,
      Ut = l7[gt],
      Xt = {
        title: `Tân thủ · bước ${p7(gt) + 1}/25`,
        tip: Ut.tip,
      },
      un = ct(player.map),
      hn = Ut.city || (Xs[un] ? un : null) || 100,
      Vt = x7(Ut);
    if (player.level < Vt) {
      let te = Xs[un] || Xs[hn];
      return un && player.map !== te.field
        ? {
            ...Xt,
            say: `Cần cấp ${Vt}: ra ${te.name} luyện công`,
            go: at(te.gate),
          }
        : player.map === te?.field
          ? {
              ...Xt,
              say: `Luyện công đến cấp ${Vt} (đang cấp ${player.level})`,
              hunt: {
                field: te,
              },
            }
          : {
              ...Xt,
              say: `Cần cấp ${Vt}: ra ngoài thành luyện công`,
            };
    }
    if ($x[player.map]) {
      let te = Xs[$x[player.map]];
      return {
        ...Xt,
        say: `Về ${te.name}`,
        go: at(te.back),
      };
    }
    if (Ut.team && !St.team?.team)
      return {
        ...Xt,
        say: "Lập tổ đội rồi gặp Dã Tẩu",
        team: true,
      };
    if (Ut.need) {
      let te = await ht(St, Ut, [Ut.need]);
      if (te)
        return {
          ...Xt,
          ...te,
        };
    }
    let En = typeof Ut.picks == "function" ? Ut.picks(St) : Ut.picks || [];
    return {
      ...Xt,
      ...(await Bt(St, h7(Ut, St), hn, En)),
    };
  }
  async function Wt(St, gt, It = false) {
    if (L) return;
    let { item, path, map } = St.tele,
      hn = {
        from: gt,
        map,
        until: Date.now() + 7e3,
        guiding: It,
        version: C,
      };
    L = hn;
    if (
      !(await send(
        item != null ? "item" : "teleBook",
        item != null
          ? {
              item,
            }
          : {
              path,
            },
      ).catch(() => null)) &&
      L === hn
    ) {
      Y.set(map, Date.now());
      L = null;
      if (hn.guiding && v === "guide" && hn.version === C) {
        nn();
      }
    }
  }
  function Gt(St) {
    let gt = L;
    if (!gt) return false;
    let It = St.player.map === gt.map;
    return !It &&
      !St.player.dead &&
      St.player.map === gt.from &&
      Date.now() < gt.until
      ? true
      : ((L = null),
        It || Y.set(gt.map, Date.now()),
        gt.guiding &&
          v === "guide" &&
          !St.player.dead &&
          gt.version === C &&
          nn(),
        false);
  }
  async function nn() {
    let St = getState();
    if (!St || L) return;
    let gt = C,
      It = await $t(St);
    if (!(gt !== C || getState()?.player?.map !== St.player.map)) {
      if (!It) {
        toast("Không có nhiệm vụ nào đang làm");
        return;
      }
      if (It.pick) {
        toast("Chọn môn phái trong ô hướng dẫn");
        return;
      }
      if (It.tele) {
        toast(It.say);
        await Wt(It, St.player.map, true);
        return;
      }
      if (It.npc) {
        tt(It.npc.x, It.npc.y, It.npc.idx, true);
        toast(
          `${It.say}${It.picks?.length && /^(Xa phu|Sứ giả)/.test(It.npc.name) ? ` (chọn ${It.picks[0]})` : ""}`,
        );
        return;
      }
      if (It.go) {
        tt(It.go[0], It.go[1], null, true);
        toast(It.say);
        return;
      }
      if (It.team) {
        toast(
          "Mở Đội ngũ → Lập đội (tổ đội một mình cũng được), rồi gặp Dã Tẩu",
        );
        return;
      }
      if (It.hunt) {
        toast(It.say);
        return;
      }
      if (It.use) {
        toast(`${It.say} (chuột phải trong hành trang)`);
        return;
      }
      if (It.buy) {
        toast(`${It.say} (cửa hàng đang mở)`);
        return;
      }
      toast(It.say);
    }
  }
  let Yt = (St) => {
      try {
        if (St) {
          sessionStorage.setItem("jx2_newbie_run", "1");
        } else {
          sessionStorage.removeItem("jx2_newbie_run");
        }
      } catch {}
    },
    Qt = false;
  try {
    Qt = v === "auto" && sessionStorage.getItem("jx2_newbie_run") === "1";
  } catch {}
  function zt(St) {
    if (St !== P) {
      P = St;
      le(true);
    }
  }
  function rn(St) {
    return !botController && !Tx(x0(St)) && Cx(St, j()).joined;
  }
  function dn() {
    if ($) return;
    let St = getState();
    if (St?.player) {
      if (rn(St) && !hasPaidAuto(St)) {
        Yt(false);
        openSubscription();
        return;
      }
      onAutoStart();
      $ = true;
      P = "Bắt đầu…";
      F?.reset();
      X.clear();
      ft = null;
      kn = [];
      Q = {
        id: 0,
        at: 0,
      };
      D = {
        at: 0,
        x: 0,
        y: 0,
      };
      V = 0;
      Yt(true);
      M = setInterval(() => {
        if (!E) {
          E = true;
          Un()
            .catch((gt) => console.warn("newbie guide", gt))
            .finally(() => {
              E = false;
            });
        }
      }, 400);
      le(true);
    }
  }
  function Sn(St) {
    ee();
    notifyStopped(St);
  }
  function ee(St) {
    if ($) {
      $ = false;
      C++;
      clearInterval(M);
      M = 0;
      P = "";
      On = 0;
      Yt(false);
      onAutoStop();
      if (St) {
        toast(St);
      }
      le(true);
    }
  }
  async function Un() {
    let St = getState();
    if (!St || !$) return;
    if (rn(St) && !hasPaidAuto(St)) {
      Sn(
        "Auto nhiệm vụ sau nhập môn cần gói trả phí còn hạn. Gói 30 ngày có giá 1.000 Xu.",
      );
      return;
    }
    let player = St.player,
      It = Date.now(),
      Ut = C;
    if (Gt(St)) return;
    let Xt = recoveryStatus?.();
    if (player.dead || Xt) {
      D.at = 0;
      V = 0;
      ft = null;
      kn = [];
      Q = {
        id: 0,
        at: 0,
      };
      F?.reset();
      zt(Xt || "Trọng thương · Về thành");
      if (!recoveryStatus && It - jt > 4e3) {
        jt = It;
        send("revive");
      }
      return;
    }
    if (recoverPotions?.(St)) return;
    if ([Mx, Cy].includes(x0(St)) && Cx(St, j()).pick) {
      kn = [];
      ft = null;
      zt("Chọn môn phái để tiếp tục");
      return;
    }
    let un = document.querySelector("#task-face [data-y]");
    if (un && It - ot > 1500) {
      ot = It;
      un.click();
      return;
    }
    if (St.dialog) return ae(St);
    if (fightAutoQuest?.(St, null, It)) {
      D.at = 0;
      return;
    }
    if (St.canLevelUp && It - xt > 1500) {
      xt = It;
      await send("levelUp");
      return;
    }
    if (!player.run && !player.mounted && It - st > 5e3) {
      st = It;
      await send("run", {
        enabled: true,
      });
      return;
    }
    if (St.freePoints > 0 && player.level <= 10) {
      let Vt = Math.ceil(St.freePoints / 2);
      await send("points", {
        stat: "str",
        count: Vt,
      });
      if ($ && Ut === C && St.freePoints - Vt > 0) {
        await send("points", {
          stat: "vit",
          count: St.freePoints - Vt,
        });
      }
      return;
    }
    if (
      !recoverPotions &&
      player.life < (St.stats?.maxLife || 1) * 0.4 &&
      !(player.medicineHpUntil > St.time) &&
      It - lt > 2e3
    ) {
      let Vt = Du(St);
      if (Vt) {
        lt = It;
        await send("item", {
          item: Vt.idx,
        });
        return;
      }
    }
    let hn = await $t(St);
    if (!(!$ || Ut !== C)) {
      if (!hn) {
        let Vt = la.find((Kn) => Kn.name === k),
          En = Vt && Ks(Vt, (Kn) => Go(St, Kn))?.stage,
          te = Vt
            ? En?.done
              ? `Đã hoàn thành chuỗi nhiệm vụ ${Vt.label || Vt.name}.`
              : `Chưa đủ điều kiện tiếp tục chuỗi nhiệm vụ ${Vt.label || Vt.name}.`
            : player.faction > 0
              ? "Chưa tìm được bước nhiệm vụ tiếp theo. Mở Trang nhiệm vụ để chọn chuỗi cần chạy hoặc kiểm tra điều kiện còn thiếu."
              : "Đã xong nhiệm vụ tân thủ";
        Sn(te);
        return;
      }
      zt(hn.say);
      if (!(hn.pick || hn.wait)) {
        if (hn.stuck) {
          Sn(hn.say);
          return;
        }
        if (!(await q.prepare(St, hn, send)) && !(!$ || Ut !== C)) {
          if (hn.hunt) return _e(St, hn.hunt);
          if (hn.tele) {
            await Wt(hn, player.map);
            return;
          }
          if (hn.go) {
            if (hn.go[0] != null) {
              tt(hn.go[0], hn.go[1]);
            }
            return;
          }
          if (hn.team) {
            await send("teamCreate");
            return;
          }
          if (hn.use) {
            if (It - ot > 3e3) {
              ot = It;
              await send("item", {
                item: hn.use,
              });
            }
            return;
          }
          if (
            hn.buy &&
            (St.shop.items[hn.buy.item]?.price || 0) * hn.buy.count >
              player.cash
          ) {
            Sn(`Không đủ tiền: ${hn.say}. Kiếm thêm tiền rồi bấm Tự động`);
            return;
          }
          if (hn.buy) {
            if (It - ot > 1500) {
              ot = It;
              let Vt = Math.min(99, hn.buy.count);
              if (
                !(await send("buy", {
                  shop: St.shop.id,
                  item: hn.buy.item,
                  count: Vt,
                  closeAfterBuy: Vt === hn.buy.count,
                })) &&
                $ &&
                Ut === C
              ) {
                Sn(
                  "Không mua được vật phẩm nhiệm vụ. Hãy kiểm tra tiền và chỗ trống trong hành trang.",
                );
              }
            }
            return;
          }
          if (hn.starterCraft) {
            if (St.lifeSkill?.busy || It - ot < 4e3) return;
            ot = It;
            let Vt = await send("compose", {
              recipe: hn.starterCraft,
              count: 1,
            });
            if (!$ || Ut !== C) return;
            On = Vt ? 0 : On + 1;
            if (On >= 3) {
              Sn(
                "Chưa thể chế Bánh Ngô hoặc Băng. Kiểm tra nguyên liệu và tinh lực.",
              );
            }
            return;
          }
          if (hn.npc) {
            kn = hn.picks || [];
            if (et(player, hn.npc.x, hn.npc.y) < My) {
              if (It - V > 2500) {
                V = It;
                await send("talk", {
                  target: hn.npc.idx,
                });
              }
            } else {
              tt(hn.npc.x, hn.npc.y, hn.npc.idx);
            }
          }
        }
      }
    }
  }
  let kn = [],
    Zn = 0,
    On = 0;
  async function ae(St) {
    let dialog = St.dialog;
    if (ft === dialog.id && Date.now() - Zn < 6e3) return;
    ft = dialog.id;
    Zn = Date.now();
    if (/Có tiền thì hãy ngồi xe/.test(readable(dialog.msg))) {
      await send("dismissDialog", {
        dialog: dialog.id,
      });
      Sn("Không đủ 3 lượng đi xe: kiếm thêm tiền rồi bấm Tự động");
      return;
    }
    if (dialog.kind === "talk") {
      await send("choose", {
        dialog: dialog.id,
        option: 0,
      });
      return;
    }
    let It = u7(dialog.options.map(readable), kn || []);
    if (It >= 0) {
      await send("choose", {
        dialog: dialog.id,
        option: It,
      });
    } else {
      await send("dismissDialog", {
        dialog: dialog.id,
      });
    }
  }
  async function _e(St, gt) {
    let player = St.player,
      Ut = Date.now();
    if (fightAutoQuest?.(St, null, Ut)) {
      if (Q.id) {
        Q.at = Ut;
      }
      D.at = 0;
      return;
    }
    let Xt = F && mountActionForRoute(player, St.equipment);
    if (Xt) {
      if (Ut - ot > 2e3) {
        ot = Ut;
        await send(...Xt);
      }
      return;
    }
    let un = St.ground
      ?.filter(
        (Te) =>
          Te.cash ||
          (gt.item &&
            Te.g === gt.item[0] &&
            Te.d === gt.item[1] &&
            Te.p === gt.item[2] &&
            !Tf(St.inventory, Te, ba(St))),
      )
      .filter((Te) => et(player, Te.x, Te.y) < 20)
      .sort((Te, ii) => et(player, Te.x, Te.y) - et(player, ii.x, ii.y))[0];
    if (un) {
      if (et(player, un.x, un.y) <= 3.5) {
        if (Ut - ot > 800) {
          ot = Ut;
          await send("pickup", {
            item: un.id,
          });
        }
      } else {
        tt(un.x, un.y);
      }
      return;
    }
    let hn = Q.id && St.npcs.find((Te) => Te.idx === Q.id);
    if (hn?.mon && !hn.mon.dead && Ut - Q.at < 25e3) {
      await bt(St, hn, Ut);
      return;
    }
    if (hn && Ut - Q.at >= 25e3) {
      X.set(Q.id, Ut);
    }
    let Vt = gt.mons?.map(_c),
      te = St.npcs
        .filter(
          (Te) =>
            Te.mon &&
            !Te.mon.dead &&
            kh(Te) === "monster" &&
            (Vt || !Te.mon.boss) &&
            !(Ut - (X.get(Te.idx) || 0) < 6e4) &&
            (Vt
              ? Vt.includes(_c(readable(Te.name)))
              : Te.mon.lvl <= player.level + 2),
        )
        .reduce((Te, ii) => {
          let yi = et(player, ii.x, ii.y) - ii.mon.lvl * 4;
          return !Te || yi < Te.v
            ? {
                x: ii,
                v: yi,
              }
            : Te;
        }, null)?.x;
    if (te) {
      Q = {
        id: te.idx,
        at: Ut,
        hit: false,
      };
      await bt(St, te, Ut);
      return;
    }
    Q = {
      id: 0,
      at: 0,
    };
    let Kn = gt.field?.hunt || gt.at,
      [Qn, Ke] = Kn || [player.x, player.y];
    if (Kn && et(player, Qn, Ke) > 12) {
      tt(Qn, Ke);
    } else {
      if (!player.moving && Ut - _t > 3e3) {
        _t = Ut;
        tt(
          Qn + Math.round(Math.random() * 60 - 30),
          Ke + Math.round(Math.random() * 60 - 30),
          null,
          true,
        );
      }
    }
  }
  async function bt(St, gt, It) {
    if (F) {
      let Ut = F.step(St, gt, {
        now: It,
        grid: getStage()?.grid,
      });
      if (Ut?.type === "travel") {
        tt(Ut.payload.x, Ut.payload.y, null, Ut.force);
      } else {
        if (Ut?.type) {
          await send(Ut.type, Ut.payload);
        }
      }
      if (!Ut?.stuck) return;
      F.reset();
    } else if (fightAutoQuest(St, gt, It) !== "stuck") return;
    X.set(gt.idx, It);
    Q = {
      id: 0,
      at: 0,
    };
  }
  let Lt = null,
    sn = 0,
    An = false;
  async function ce() {
    let St = getState();
    if (!(!St || An)) {
      An = true;
      try {
        Lt = await $t(St);
      } catch {
      } finally {
        An = false;
      }
      le(true);
    }
  }
  function le(St) {
    let gt = getState();
    if (!gt) return;
    if (!St && Date.now() - sn > 500) {
      sn = Date.now();
      ce();
    }
    let It = !!Lt;
    if (w.hidden === It) {
      w.hidden = !It;
    }
    if (!It) return;
    if (Qt && !gt.player.dead) {
      Qt = false;
      dn();
    }
    let Ut = gt.player.sex,
      pick = Lt.pick,
      un = j();
    if (pick && y) {
      y = false;
      b("jx2_newbie_fold", "0");
    }
    let hn = JSON.stringify([Lt.title, Lt.tip, Lt.say, pick, un, v, $, P, y]);
    if (!St && hn === S) return;
    S = hn;
    w.classList.toggle("run", $);
    w.classList.toggle("fold", y);
    let Vt = pick
        ? `<div class="ng-f">${Object.entries(factionJoinPlan)
            .filter(([, Qn]) => Xh(Qn, Ut))
            .map(
              ([Qn, Ke]) =>
                `<button type="button" data-ng-fac="${Qn}" class="${+Qn === un ? "on" : ""}">${a(Ke.name)}</button>`,
            )
            .join("")}</div>`
        : "",
      En = /bước (\d+)\/(\d+)/.exec(Lt.title || ""),
      te = /^(.*) · bước (.+)$/.exec(Lt.title || ""),
      Kn = te
        ? `<span>${a(te[1])}</span><span class="ng-ts"><span class="ng-tsep"> · bước </span>${a(te[2])}</span>`
        : a(Lt.title || "");
    w.innerHTML =
      `<div class="ng-h"><b>${Kn}</b><button type="button" class="ng-c" data-ng-fold aria-label="${y ? "Mở" : "Thu gọn"}">${y ? "▸" : "▾"}</button></div>` +
      (En
        ? `<div class="ng-p"><i style="width:${Math.min(100, Math.round((En[1] * 100) / En[2]))}%"></i></div>`
        : "") +
      `<div class="ng-t" data-ng-go title="${v === "auto" ? "Bấm để bắt đầu / dừng tự động" : "Bấm để tự tìm đường tới NPC"}"><small>${a(Lt.tip || "")}</small>` +
      ($
        ? `<i>⟳ ${a(P)}</i>`
        : pick
          ? ""
          : `<i>${v === "auto" ? "▶ Bấm để tự động làm" : "➜ Bấm để dẫn đường"}</i>`) +
      "</div>" +
      Vt +
      `<div class="ng-m"><button type="button" data-ng-mode="guide" class="${v === "guide" ? "on" : ""}">Dẫn đường</button><button type="button" data-ng-mode="auto" class="${v === "auto" ? "on" : ""}">Tự động</button></div>`;
  }
  w.addEventListener("click", (St) => {
    let gt = St.target.closest(
      "[data-ng-mode],[data-ng-go],[data-ng-fold],[data-ng-fac]",
    );
    if (gt) {
      if (gt.dataset.ngFold !== void 0) {
        y = !y;
        b("jx2_newbie_fold", y ? "1" : "0");
        le(true);
        return;
      }
      if (gt.dataset.ngFac) {
        b(B(), gt.dataset.ngFac);
        ce();
        return;
      }
      if (gt.dataset.ngMode) {
        v = gt.dataset.ngMode;
        b("jx2_newbie_mode", v);
        if (v === "auto") {
          dn();
        } else {
          ee("Đã tắt tự động");
          nn();
        }
        le(true);
        return;
      }
      if (v === "auto") {
        if ($) {
          ee("Đã dừng tự động");
        } else {
          dn();
        }
      } else {
        nn();
      }
    }
  });
  (document.getElementById("stage") || document.body).appendChild(w);
  return {
    sync() {
      let St = getState();
      if (St?.player && L?.guiding && !$) {
        Gt(St);
      }
      le(false);
    },
    interrupt() {
      if (L) {
        L.guiding = false;
      }
      if ($) {
        ee("Đã dừng tự động (bạn tự di chuyển)");
      }
    },
    isRunning: () => $,
    autoScope: () =>
      $ && !botController
        ? rn(getState())
          ? "quest"
          : Tx(x0(getState()))
            ? "teach"
            : "faction"
        : "",
    stop: ee,
    run(St, gt) {
      C++;
      kn = [];
      ft = null;
      k = la.some((It) => It.name === St) ? St : null;
      b("jx2_newbie_target", k);
      if (la.some((It) => It.name === St)) {
        T = St;
        b("jx2_newbie_prefer", St);
      }
      if (!gt) {
        if ($) {
          ee();
        }
        v = "guide";
        b("jx2_newbie_mode", v);
        nn();
        le(true);
        return;
      }
      v = "auto";
      b("jx2_newbie_mode", v);
      if ($) {
        ee();
      }
      dn();
      le(true);
    },
    plan: (St, gt = null) => $t(St, gt),
    select(St) {
      if (la.some((gt) => gt.name === St)) {
        T = St;
        b("jx2_newbie_prefer", St);
      }
    },
    el: w,
  };
}
var Sx = {
  1: [
    0,
    0,
    "Nhậm Giáo Chủ:  <enter/>    Chào các hạ! Tại hạ Giang Biệt Hạc, ngượng mộ đại danh của các hạ từ lâu, nghe nói giáo chủ đã giết chết ác ma Đông Phương Bất Bại, trấn chỉnh lại Nhật Nguyệt Thần Giáo, đa tạ Giáo Chủ  thay trời hành đạo diệt trừ đại ma đầu, tại hạ tin rằng Nhậm giáo chủ võ công cái thế, nhất định sẽ đưa Nhật Nguyệt Thần Giáo danh chấn giang hồ.<enter/>   Tại hạ được biết trong Thông Thiên Huyễn Cảnh có một Vạn Kiếm Trũng, ngọc ngà châu báu rất nhiều, biết được Nhậm giáo chủ đã từng vào trong đó, vì vậy thỉnh mời giáo chủ cùng tại hạ xông vào Vạn Kiếm Trũng, nếu chúng ta đồng tâm hiệp lực nhất định sẽ mở được Phong ấn, đến lúc đó ngọc ngà châu báu giáo chủ cứ lấy, tại hạ nhất định tuân theo sắp xếp của giáo chủ. Nếu được giáo chủ tương trợ đó là niềm vinh hạnh của tại hạ. <enter/>    mong sớm được diện kiến giáo chủ! <enter/><enter/>                          <color=green>Giang Biệt Hạc<color>",
  ],
  2: [
    0,
    0,
    "<color=green>các vị đồng đạo giang hồ: <color><enter/>    tại hạ Giang Biệt Hạc, gần đây có một việc vô cùng đau đầu, một mình tại hạ thì không thể làm được, vì vậy thỉnh mời võ lâm cao thủ giúp sức, nếu các vị nguyện cùng tại hạ hoàn thành việc lớn, Giang Biệt Hạc cảm kích vô cùng.  các vị có thể đến Phượng Tường Phủ tìm tại hạ cùng bàn luận kế sách. Đa tạ đồng đạo giang hồ!   <enter/>                       <color=green> Giang Biệt Hạc <color>",
  ],
  3: [
    0,
    4,
    "<color=green>    Thẩm Viên là một khu vườn nổi tiếng ở Thiệu Hưng, Chiết Giang. Nghe kể rằng, trên bức tường của Thẩm Viên từng có đề 2 bài từ mang tên Xoa Đầu Phượng. Bài thứ nhất là tác phẩm của danh gia Lục Du, còn bài thứ hai do vợ cũ của Lục Du là Đường Uyển viết để họa lại bài trước. Hai bài từ này, tuy tác giả khác nhau, nhưng đều chất chứa nỗi ai oán và bất lực của cùng một câu chuyện tình bi lụy.<enter/>    Lục Du là một nhà văn, nhà thơ nổi tiếng sống vào thời Nam Tống. Chàng sinh ra trong một gia đình có học vấn cao, nhưng từ nhỏ đã phải thường xuyên chạy nạn giặc giã. Đường Uyển là con gái của một người thân thích với nhà Lục Du, từ nhỏ đã thông minh hiền thục, tuy không giỏi nói năng, nhưng rất hiểu lòng người. Hai bên tâm đầu ý hợp, thanh mai trúc mã, tuy giữa lúc loạn lạc, vẫn cùng nhau trải qua tuổi thơ êm đềm, tình cảm giữa họ cũng lớn dần theo năm tháng.<enter/>    Đến tuổi thanh xuân, hai người đều giỏi văn thơ, thường cùng nhau trao đổi tâm tình, tựa như đôi bướm dưới trăng, quấn quít không rời. Cha mẹ hai bên đều bằng lòng, thế là nhà họ Lục dùng chiếc trâm phượng gia truyền làm tín vật đính ước, chẳng bao lâu sau cả hai đã nên duyên vợ chồng.<enter/>    <color>",
  ],
  4: [
    3,
    5,
    "<color=green>    Từ đó, Lục Du và Đường Uyển càng thêm keo sơn thắm thiết, họ chìm đắm trong hạnh phúc mặn nồng, xứng đôi vừa lứa. Lúc này, Lục Du đã bước đầu đạt được công danh, tiếp theo chàng sẽ phải đến Lâm An để chuẩn bị Thi Hội. Đang lúc tân hôn, Lục Du không muốn dứt tình đầm ấm, càng không bận tâm đến việc ứng thí. Mẹ chàng vốn là một người có tính khí ngang ngạnh, một lòng muốn con trai được ghi danh bảng vàng, rạng rỡ tổ tông, nên rất khó chịu trước việc này, nhiều lần dùng danh nghĩa bề trên lớn tiếng quát nạt Đường Uyển, buộc đôi vợ chồng trẻ phải lo nghĩ cho chuyện công danh.<enter/>    <color>",
  ],
  5: [
    4,
    6,
    "<color=green>    Thấy nói mãi mà không nghe, mẹ Lục Du càng thấy không vừa lòng, bà cho rằng chính Đường Uyển đã khiến cho Lục Du sa đà vào tình cảm, làm lỡ đường công danh. Thế là, bà đến Vô Lượng Am ở ngoại thành, nhờ bói một quẻ số mệnh cho cô con dâu này. Không ngờ người giải quẻ lại nói rằng Đường Uyển và Lục Du không hợp, nếu ở bên nhau lâu dài có thể nguy đến tính mạng! Mẹ Lục Du hoảng hồn, vội chạy về nhà, ép Lục Du viết ngay giấy từ vợ.<enter/>    Chữ tình chữ hiếu khó vẹn đôi đường, dù lòng đau như cắt, cuối cùng Lục Du vẫn phải từ vợ theo ý mẹ mình. Từ đó, uyên ương chia rẽ đôi đường, hai bên tuy đau khổ, nhưng không thể ở bên nhau. Lục Du âm thầm cất một khu nhà cho Đường Uyển, thi thoảng đến thăm, cùng than thở cho số phận oái oăm. Sự việc vỡ lở, mẹ Lục Du quyết liệt đòi con trai cắt đứt với Đường Uyển, đồng thời dạm hỏi một cô gái khác làm vợ cho con mình.<enter/>    <color>",
  ],
  6: [
    5,
    7,
    "<color=green>    Từ khi Đường Uyển và Lục Du chưa lấy nhau, một người cùng quê tên Triệu Sĩ Trình đã phải lòng Đường Uyển, chỉ tiếc không có cơ hội giãi bày, về sau càng không muốn chia rẽ đôi vợ chồng keo sơn, không ngờ nay lại có cơ hội bất ngờ.<enter/>    Việc Lục Du từ vợ rồi lại lấy vợ khác khiến nhà họ Đường cảm thấy mất mặt, cuối cùng cha của Đường Uyển đứng ra đồng ý gả Đường Uyển cho Triệu Sĩ Trình. Nhà họ Triệu là dòng dõi hoàng tộc, gia môn hiển hách, Triệu Sĩ Trình lại là người có học, trọng tình trọng nghĩa, tỏ ra rất quan tâm và thông càm cho tình cảnh của Đường Uyển, dần dần đã khiến nàng nguôi ngoai.<enter/>    Lục Du đau lòng, nhưng đành nghe lời mẹ chuyên tâm kinh sử, dốc sức học hành, đến năm 27 tuổi đã giành được Giải Nguyên. Không ngờ, người đỗ thứ hai sau Lục Du chính là cháu của tể tướng Tần Cối, vì vậy mà Lục Du bị Tần Cối hãm hại, cố ý đánh trượt bài Thi Hội của chàng, khiến con đường danh vọng của Lục Du ngay từ đầu đã khó khăn trắc trở trăm bề.<enter/>    <color>",
  ],
  7: [
    6,
    8,
    "<color=green>    Thi Hội chưa thành, Lục Du về quê, tuy cảnh như xưa mà người đã khác. Để khuây khỏa nỗi buồn, chàng du ngoạn sông núi, thăm thú phong cảnh, buông thả mình trong một khoảng thời gian dài.<enter/>    Một buổi nắng xuân chan hòa, Lục Du đến Thẩm Viên du ngoạn, không ngờ lại gặp được vợ cũ của mình ở đó. Thời khắc đó, cả hai như hóa đá, thật mà cứ ngỡ như mơ. Trong ánh mắt ẩn chứa tình cảm, oán giận, thương nhớ, đau khổ.<enter/>   Tình xưa nghĩa cũ, duyên số trắc trở, khiến hai người như tan nát cõi lòng.<enter/>   <color>",
  ],
  8: [
    7,
    9,
    '<color=green>    Lục Du tuy buông thả, nhưng chỉ để xua đi nỗi đau trong lòng. Nay có dịp gặp lại, người cũ giờ đã xa, Đường Uyển nay đã là vợ người ta. Nàng chậm rãi cất bước quay đi, về bên người chồng đang đợi, để lại Lục Du đứng sững giữa vườn hoa.<enter/>   Gió mát khiến Lục Du bừng tỉnh. Chàng đuổi theo bóng dáng của nàng, chỉ để thấy nàng đang đầm ấm bên duyên mới. Triệu Sĩ Trình cũng đã thấy Lục Du, liền ngỏ ý Đường Uyển bưng một chén rượu cho chàng. Cảnh đẹp rượu nồng, dáng ngọc như xưa, chỉ là người ở bên nàng không còn là mình nữa. Quá đau đớn và phẫn uất, Lục Du cầm bút đề một bài từ lên bức tường, tựa đề "Thoa Đầu Phượng-Hồng Tô Thủ"<enter/>   Tay ngọc ấm, chén rượu vàng. Liễu đào thơ thẩn đón xuân sang.<enter/>   Kiếp đa đoan, tình lỡ làng.<enter/>   Nửa đàng gánh gãy, một chén sầu cay!<enter/>   Sai! Sai! Sai!<enter/>   Xuân vẫn thế, người đâu hay! Lệ nhòa thấm đẫm vạt áo ai.<enter/>   Hoa tàn vội, bạc như vôi.<enter/>   Hẹn thề còn đó, ngàn thư không lời!<enter/>   Thôi! Thôi! Thôi!<enter/>   <color>',
  ],
  9: [
    8,
    10,
    "<color=green>    Viết xong, Lục Du nhìn Đường Uyển thêm lần nữa, rồi ảm đạm bước đi. Tuy đã chia cách nhiều năm, nhưng trong lòng chàng vẫn không thể buông bỏ mối tình! Nhưng, dù đau dù tiếc, nay nàng đã là vợ người, như cành liễu trong cung cấm, sắc xuân mơn mởn, nhưng thấy chỉ thêm đau!<enter/>   Tác phẩm của Lục Du đã thể hiện nỗi đau khổ, phẫn uất, đồng thời cũng là sự áy náy và tình cảm sâu đậm của chàng dành cho Đường Uyển.<enter/>   Không ngờ, bài Thoa Đầu Phượng này cũng trở thành tác phẩm tuyệt mệnh của Đường Uyển.<enter/>   Không lâu sau, Tần Cối qua đời, triều đình lại trọng dụng Lục Du, cho làm quan ở huyện Ninh Đức, từ đó rời xa quê nhà.<enter/>  Đến mùa xuân năm sau, Đường Uyển lại đến Thẩm Viên. Khi đến chỗ hành lang, thấy được bài từ của Lục Du viết trên tường. Nàng ngâm nga hồi lâu, nhớ lại những lúc mặn nồng hòa hợp, bất giác nước mắt lăn dài. Nàng liền cầm bút đề một bài từ, phụ họa sau bài của Lục Du.<enter/>  Đời đen bạc, tình hồng phai. Hoàng hôn hoa nở ngắm mưa bay.<enter/>  Lệ đã nhòa, vết còn đây.<enter/>  Lặng vin song cửa, lấy ai giãi bày.<enter/>  Sai! Sai! Sai!<enter/>  Người hai ngả, nay khác rồi. Hồn còn mơ tưởng thuở thiếu thời.<enter/>  Tơ đàn lạnh, ánh trăng trôi.<enter/>  Sợ người đến hỏi, giả vui nghẹn lời.<enter/>  Thôi! Thôi! Thôi!<enter/>  Không lâu sau đó, Đường Uyển mất trong đau buồn.<enter/>  <color>",
  ],
  10: [
    9,
    0,
    "<color=green>    Lúc này, Lục Du đang trên đà thăng tiến. Tài năng của chàng được vua xem trọng, cất nhắc lên nhiều chức vị quan trọng. Sau mấy mươi năm, tình cảm của Lục Du dành cho Đường Uyển vẫn không phai nhòa, chàng vẫn viết nhiều bài thơ tưởng nhớ đến nàng.<enter/>  Cả đời Lục Du chỉ bén duyên với Đường Uyển khoảng 20 năm, nhưng đã dùng hơn 60 năm cuộc đời để tưởng nhớ người xưa.<enter/>  Đường Uyển là một người rất trọng tình nghĩa, nhưng đáng tiếc cuộc tình của nàng với Lục Du đã bị hủy hoại bởi chính những lề thói cuộc đời.<enter/>  Có người nói, nếu hai bên đã buông xuôi, vậy thì cớ sao còn quyến luyến, để lỡ dỡ cả đôi đường? Từ nay trở thành người dưng không tốt hơn sao?<enter/>  Tình cảm của Triệu Sĩ Trình đã xoa dịu nỗi đau của Đường Uyển, nhưng mối tình của nàng với Lục Du vẫn mãi không phai mờ. Chính điều đó đã khiến nàng không thể bước khỏi ngõ cụt, để rồi chỉ để lại cho đời một câu chuyện tình buồn, khiến người không khỏi xuýt xoa thương cảm.<enter/>  Chúng ta hãy cùng trân trọng mối tình đã đến với mình! Chúc cả thiên hạ, người yêu nhau sẽ đến được với nhau!<color>",
  ],
};
installQuietDomUpdates();
var Ys = createPerformanceMonitor();
export { Ys, Sx, createNewbieGuide, Ly, Ny };
