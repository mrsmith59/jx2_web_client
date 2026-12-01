/*! Copyright (c) VoLam2US. All rights reserved. */
// Recovered from the public release. Descriptive names inferred; see evidence/recovery.json.
/*! Copyright (c) VoLam2US. All rights reserved. */
import { formatMoneyText } from "/src/ui/item-helpers.js";
import "/src/runtime/require-shim.js";
var o = {
  elements: ["Kim", "Mộc", "Thủy", "Hỏa", "Thổ"],
  slots: [
    [96, 4],
    [173, 57],
    [144, 152],
    [48, 152],
    [18, 57],
  ],
  star: [225, 212],
  suits: {
    1: "Huyết Sát",
    2: "Phá Thế",
    3: "Truy Mệnh",
    4: "Loạn Đấu",
    5: "Hộ Thể",
    6: "Phản Quan",
    7: "Kỳ Tập",
    8: "Kỳ Kinh",
    9: "Huyết Nhậm",
    10: "U Minh",
    11: "Lược Nhật",
    12: "Tiến Kích",
    13: "Vân Tán",
    14: "Toái Cảnh",
  },
  seal: {
    1: [1, 1],
    2: [1, 2],
    3: [1, 3],
    4: [1, 4],
    5: [1, 5],
    6: [1, 6],
    7: [1, 7],
    8: [1, 8],
    9: [1, 9],
    10: [2, 1],
    11: [2, 2],
    12: [2, 3],
    13: [2, 4],
    14: [2, 5],
    15: [2, 6],
    16: [2, 7],
    17: [2, 8],
    18: [2, 9],
    19: [3, 1],
    20: [3, 2],
    21: [3, 3],
    22: [3, 4],
    23: [3, 5],
    24: [3, 6],
    25: [3, 7],
    26: [3, 8],
    27: [3, 9],
    28: [4, 1],
    29: [4, 2],
    30: [4, 3],
    31: [4, 4],
    32: [4, 5],
    33: [4, 6],
    34: [4, 7],
    35: [4, 8],
    36: [4, 9],
    37: [5, 1],
    38: [5, 2],
    39: [5, 3],
    40: [5, 4],
    41: [5, 5],
    42: [5, 6],
    43: [5, 7],
    44: [5, 8],
    45: [5, 9],
    46: [6, 1],
    47: [6, 2],
    48: [6, 3],
    49: [6, 4],
    50: [6, 5],
    51: [6, 6],
    52: [6, 7],
    53: [6, 8],
    54: [6, 9],
  },
  unid: {
    "2,95,4561": 1,
    "2,95,4562": 2,
    "2,95,4563": 3,
    "2,95,4564": 4,
    "2,95,4565": 5,
    "2,95,31690": 1,
    "2,95,31691": 2,
    "2,95,31692": 3,
    "2,95,31709": 4,
    "2,95,31710": 5,
    "2,1,31816": 6,
    "2,1,31817": 6,
  },
  mats: {
    frag: {
      gdp: "2,95,4583",
      name: "Mảnh chiến ấn",
    },
    stone: {
      gdp: "2,95,4824",
      name: "Đá luyện ấn",
    },
    basket: {
      gdp: "2,102,206",
      name: "Giỏ Mây (Kho Chiến ấn)",
    },
  },
  enhance: [
    [
      [1e5, 114],
      [1e5, 129],
      [1e5, 138],
      [1e5, 150],
      [1e5, 180],
      [1e5, 216],
    ],
    [
      [15e4, 204],
      [15e4, 231],
      [15e4, 249],
      [15e4, 270],
      [15e4, 324],
      [15e4, 389],
    ],
    [
      [2e5, 282],
      [2e5, 318],
      [2e5, 345],
      [2e5, 375],
      [2e5, 450],
      [2e5, 540],
    ],
    [
      [25e4, 396],
      [25e4, 447],
      [25e4, 483],
      [25e4, 525],
      [25e4, 630],
      [25e4, 756],
    ],
    [
      [3e5, 504],
      [3e5, 573],
      [3e5, 621],
      [3e5, 675],
      [3e5, 810],
      [3e5, 972],
    ],
    [
      [35e4, 618],
      [35e4, 702],
      [35e4, 759],
      [35e4, 825],
      [35e4, 990],
      [35e4, 1188],
    ],
    [
      [4e5, 732],
      [4e5, 828],
      [4e5, 897],
      [4e5, 975],
      [4e5, 1170],
      [4e5, 1404],
    ],
    [
      [45e4, 846],
      [45e4, 957],
      [45e4, 1035],
      [45e4, 1125],
      [45e4, 1350],
      [45e4, 1620],
    ],
    [
      [5e5, 957],
      [5e5, 1083],
      [5e5, 1173],
      [5e5, 1275],
      [5e5, 1530],
      [5e5, 1836],
    ],
    [
      [55e4, 1068],
      [55e4, 1212],
      [55e4, 1311],
      [55e4, 1425],
      [55e4, 1710],
      [55e4, 2052],
    ],
    [
      [6e5, 1239],
      [6e5, 1404],
      [6e5, 1518],
      [6e5, 1650],
      [6e5, 1980],
      [6e5, 2376],
    ],
    [
      [65e4, 1464],
      [65e4, 1659],
      [65e4, 1794],
      [65e4, 1950],
      [65e4, 2340],
      [65e4, 2808],
    ],
    [
      [7e5, 1689],
      [7e5, 1914],
      [7e5, 2070],
      [7e5, 2250],
      [7e5, 2700],
      [7e5, 3240],
    ],
    [
      [75e4, 1914],
      [75e4, 2169],
      [75e4, 2346],
      [75e4, 2550],
      [75e4, 3060],
      [75e4, 3672],
    ],
    [
      [8e5, 2250],
      [8e5, 2550],
      [8e5, 2760],
      [8e5, 3e3],
      [8e5, 3600],
      [8e5, 4320],
    ],
  ],
  subAttrAt: [3, 6, 9, 12, 15],
  refine: [
    [5, 20, 20, 100],
    [5, 15, 15, 100],
    [8, 12, 12, 90],
    [8, 10, 10, 85],
    [12, 8, 8, 80],
    [12, 6, 6, 75],
    [15, 5, 5, 70],
    [15, 4, 4, 65],
    [20, 2, 3, 60],
    [20, 2, 2, 50],
  ],
  split: [
    [20, 25, 30, 35, 40, 80],
    [114, 131, 143, 157, 187, 252],
    [287, 327, 354, 387, 462, 582],
    [527, 598, 648, 706, 845, 1041],
    [864, 978, 1058, 1152, 1380, 1684],
    [1292, 1465, 1586, 1726, 2069, 2510],
    [1817, 2061, 2231, 2427, 2910, 3520],
    [2440, 2765, 2994, 3256, 3905, 4713],
    [3159, 3579, 3873, 4212, 5052, 6090],
    [3972, 4499, 4871, 5296, 6353, 7651],
    [4880, 5529, 5985, 6507, 7806, 9395],
    [5933, 6723, 7275, 7909, 9489, 11415],
    [7177, 8133, 8800, 9567, 11478, 13801],
    [8613, 9760, 10560, 11479, 13773, 16555],
    [10240, 11603, 12554, 13647, 16374, 19677],
    [12152, 13771, 14900, 16197, 19434, 23349],
  ],
  splitList: [
    [2, 95, 4561],
    [2, 95, 4562],
    [2, 95, 4563],
    [2, 95, 4564],
    [0, 123, -1],
    [0, 124, -1],
    [0, 125, -1],
    [0, 126, -1],
    [0, 127, -1],
    [2, 95, 4565],
    [2, 95, 31690],
    [2, 95, 31691],
    [2, 95, 31692],
    [2, 95, 31709],
    [2, 95, 31710],
    [2, 1, 31816],
    [2, 1, 31817],
  ],
};
var UI_PAGE3_CA_BASE = "/assets/ui/page3/ca/";
var J = ["#E8E2C8", "#8FCB9B", "#7EA8DE", "#E8837A", "#C9A35A"];
var js = [
  ["info", "Thông tin"],
  ["enhance", "Cường hóa"],
  ["refine", "Tinh luyện"],
  ["identify", "Giám định"],
  ["split", "Tách"],
];
var P = 32;
var ls = [
  [
    "Nhận ấn",
    "Tham gia phó bản Kiếm Đảng Yến Vân sẽ nhận được Ngũ Hành ấn chưa giám định.",
  ],
  [
    "Giám định ấn",
    "Ngũ Hành ấn chưa giám định sau khi giám định sẽ nhận được thuộc tính, bao gồm <b>thuộc tính chính, thuộc tính phụ và thuộc tính bộ</b>.",
  ],
  [
    "Tách ấn",
    "Nếu không hài lòng với thuộc tính đã giám định, có thể tách ấn thành mảnh ấn. <b>Ngũ Hành ấn 1, 2, 3, 4, 5 sao chưa giám định và đã giám định</b> có thể tách nhanh để nhận mảnh.",
  ],
  [
    "Cường hóa ấn",
    "Có thể dùng mảnh ấn để cường hóa ấn, tối đa tăng đến <b>cấp 15</b>. Ngũ Hành ấn cứ cường hóa 1 cấp, thuộc tính chính sẽ được tăng thêm. Khi ấn cường hóa đến cấp <b>3, 6, 9, 12, 15</b>, 1 dòng thuộc tính phụ ngẫu nhiên sẽ được tăng 1 lần. Hiệu quả bộ sẽ không tăng lên theo cấp cường hóa của ấn.",
  ],
  [
    "Bộ ấn",
    "Ngũ Hành ấn cùng tên có thể kích hoạt hiệu quả bộ, việc kích hoạt hiệu quả bộ không liên quan đến cấp sao của ấn, trang bị đủ số lượng ấn như yêu cầu của bộ thì sẽ kích hoạt hiệu quả bộ tương ứng.",
  ],
  [
    "Tinh luyện ấn",
    "Dùng Đá luyện ấn để tinh luyện, mỗi ấn tối đa được tinh luyện đến cấp 10. Mỗi cấp tinh luyện sẽ tăng thêm hiệu quả bộ ấn, cần trang bị đủ 5 ấn đã tinh luyện mới có thể kích hoạt hiệu quả tinh luyện. Trong số 5 ấn đã tinh luyện đó, ấn có cấp tinh luyện thấp nhất chính là cấp của hiệu quả bộ được kích hoạt.",
  ],
];
var ws = `
#jxseal{left:50%;top:50%;transform:translate(-50%,-50%);width:min(820px,calc(100vw - 12px));height:min(620px,calc(100dvh - 12px - var(--sa-t,0px) - var(--sa-b,0px)));--k:1.55;
  background:#1F2124;border:1px solid rgba(255,255,255,.10);border-radius:14px;box-shadow:0 1px 0 rgba(255,255,255,.06) inset,0 18px 40px rgba(0,0,0,.55);color:#F2F3F5;font:13px/1.4 var(--lg-font)}
#jxseal[data-mode=land]{width:min(756px,calc(100vw - 24px - var(--sa-l,0px) - var(--sa-r,0px)));height:calc(100dvh - 12px - var(--sa-t,0px) - var(--sa-b,0px));--k:1}
#jxseal[data-mode=port]{width:calc(100vw - 12px);height:calc(100dvh - 12px - var(--sa-t,0px) - var(--sa-b,0px));--k:1.25}
html body #jxseal#jxseal{background:#1F2124!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;border:1px solid rgba(255,255,255,.10)!important;border-radius:14px!important;
  box-shadow:0 1px 0 rgba(255,255,255,.06) inset,0 18px 40px rgba(0,0,0,.55)!important;color:#F2F3F5!important}
#jxseal .jxp-head{height:44px;border-bottom:1px solid rgba(255,255,255,.07)}
#jxseal[data-mode=land] .jxp-head{height:38px}
#jxseal .jxp-head b{font:600 16px/1.3 var(--lg-font)}
#jxseal .sl-hl{position:absolute;left:12px;top:50%;transform:translateY(-50%);display:flex;gap:6px;z-index:1}
#jxseal .sl-hr{position:absolute;right:48px;top:50%;transform:translateY(-50%);display:flex;gap:6px;z-index:1}
#jxseal .sl-chip{display:inline-flex;align-items:center;gap:5px;height:26px;padding:0 10px;border-radius:13px;background:#2A2C30;border:1px solid rgba(255,255,255,.10);font:600 12px/24px var(--lg-font);color:#E8EAED;white-space:nowrap;box-sizing:border-box}
#jxseal .sl-chip .v{color:#F2D9A6}
html body #jxseal#jxseal [hidden]{display:none!important}
#jxseal .jxp-body{flex-direction:column;gap:10px;padding:0 10px 10px;min-height:0;overflow:hidden}
#jxseal .jxp-body>*{flex:none}
#jxseal .sl-tabs{display:flex;gap:4px;margin:0 -10px;padding:0 10px;border-bottom:1px solid rgba(255,255,255,.07)}
#jxseal .sl-main{flex:1 1 auto;min-height:0;display:flex;gap:12px;align-items:stretch}
#jxseal .sl-left{flex:none;width:400px;display:grid;place-items:center;overflow:hidden}
#jxseal .sl-idl{flex:1 1 0;min-width:0;width:auto;overflow:auto}
#jxseal .sl-right{flex:1;min-width:0;display:flex;flex-direction:column;gap:10px;overflow:auto;scrollbar-width:thin}
#jxseal .sl-right>*{flex:none}
#jxseal .sl-well{background:#18191C;border:1px solid rgba(255,255,255,.06);border-radius:12px}
#jxseal .sl-pad{padding:12px}
#jxseal .sl-row{display:flex;align-items:center;gap:8px}
#jxseal .sl-fill{flex:1 1 auto!important}
#jxseal .sl-sec{font-size:10.5px;font-weight:700;letter-spacing:.05em;color:#8C9199;text-transform:uppercase}
#jxseal .sl-muted{color:#8C9199}
#jxseal .sl-hi{color:#F2D9A6}
#jxseal .sl-ok{color:#8FCB9B}
#jxseal .sl-bad{color:#E8837A}
#jxseal .sl-note{margin:0;padding:12px 14px;font-size:12px;line-height:18px;color:#D5D8DD;background:#18191C;border:1px solid rgba(255,255,255,.06);border-radius:12px}
#jxseal .sl-note b{color:#E6C27A}
#jxseal .sl-msg{margin:0;min-height:18px;font-size:12.5px;color:#F2D9A6;text-align:right}
#jxseal .sl-msg.bad{color:#E8837A}
#jxseal .sl-empty{margin:18px 0;color:#8C9199;text-align:center;font-size:12.5px}
/* pentagram: 青铜五角星.spr is 225 × 212, the slot frames 48 px; scaled by --k */
#jxseal .sl-star{position:relative;width:calc(225px * var(--k));height:calc(212px * var(--k) + 30px)}
#jxseal .sl-star svg{position:absolute;left:0;top:0;width:calc(225px * var(--k));height:calc(212px * var(--k))}
#jxseal .sl-seal{position:absolute;left:calc(var(--x) * var(--k) * 1px);top:calc(var(--y) * var(--k) * 1px - 21px * var(--k));width:90px;margin-left:-45px;display:flex;flex-direction:column;align-items:center;gap:3px}
#jxseal .sl-seal b{font-size:12px;font-weight:600;color:var(--e)}
#jxseal .sl-mid{position:absolute;left:50%;top:calc(110px * var(--k));transform:translate(-50%,-50%);text-align:center;font-size:11.5px;color:#8C9199;line-height:16px;white-space:nowrap;pointer-events:none}
#jxseal .sl-mid b{display:block;font-size:13px;color:#F2D9A6}
/* every button of the window: flat Mực đá, not the glass capsule */
html body #jxseal#jxseal button{all:unset;box-sizing:border-box;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;
  border-radius:8px!important;border:1px solid rgba(255,255,255,.10)!important;background:#2A2C30!important;box-shadow:none!important;color:#F2F3F5!important;
  font:600 13px/1.2 var(--lg-font)!important;text-shadow:none!important;transition:filter .15s ease!important;filter:none}
html body #jxseal#jxseal button:hover:not(:disabled){filter:brightness(1.15)!important}
html body #jxseal#jxseal button:active:not(:disabled){transform:scale(.96)!important}
html body #jxseal#jxseal button:disabled{opacity:.4!important;cursor:default}
html body #jxseal#jxseal .jxp-x{position:absolute;top:6px!important;right:8px!important;width:32px!important;height:32px!important;border-radius:8px!important;border:0!important;box-shadow:none!important;background:#2A2C30!important;color:#D5D8DD!important;display:grid;place-items:center;padding:0!important;font:600 14px/1 var(--lg-font)!important;cursor:pointer;transform:none!important}
html body #jxseal#jxseal[data-mode=land] .jxp-x{top:3px!important}
html body #jxseal#jxseal .jxp-x span{transform:none!important}
html body #jxseal#jxseal .sl-ic{width:32px;height:32px;display:grid;place-items:center;border:0!important;color:#D5D8DD!important;font-size:14px!important}
html body #jxseal#jxseal .sl-btn{height:34px;padding:0 16px;display:inline-flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap}
html body #jxseal#jxseal .sl-pri{background:#E6C27A!important;border-color:#E6C27A!important;color:#1B1A17!important}
html body #jxseal#jxseal .sl-big{height:46px;min-width:110px;padding:0 18px;font-size:15px!important;border-radius:10px!important}
html body #jxseal#jxseal .sl-tabs button{height:34px;padding:0 14px;border:0!important;border-bottom:2px solid transparent!important;border-radius:9px 9px 0 0!important;background:none!important;color:#B9BDC4!important}
html body #jxseal#jxseal .sl-tabs button.sel{color:#F2D9A6!important;border-bottom-color:#E6C27A!important;background:rgba(255,255,255,.03)!important}
html body #jxseal#jxseal .sl-quick button{height:26px;padding:0 10px;border-radius:13px!important;font-size:12px!important}
html body #jxseal#jxseal .sl-quick button.sel{border-color:#E6C27A!important;color:#F2D9A6!important}
/* seal slot on the star */
html body #jxseal#jxseal .sl-s{position:relative;width:calc(42.5px * var(--k));height:calc(42.5px * var(--k));border-radius:calc(9px * var(--k))!important;background:#202225!important;border:2px solid var(--e)!important;box-shadow:0 0 16px -6px var(--e)!important;display:grid;place-items:center;color:#6E737B!important;font-size:11px!important;font-weight:500!important}
html body #jxseal#jxseal .sl-s.empty{background:#18191C!important;border-style:dashed!important;box-shadow:none!important;white-space:normal;text-align:center;line-height:1.15;padding:2px}
html body #jxseal#jxseal .sl-s.sel{outline:2px solid #E6C27A;outline-offset:3px}
#jxseal .sl-s img{width:85%;height:85%;object-fit:contain;pointer-events:none}
#jxseal .sl-s em{position:absolute;right:-6px;top:-6px;height:18px;padding:0 5px;border-radius:9px;background:#E6C27A;color:#1B1A17;font:700 10.5px/18px var(--lg-font);font-style:normal}
#jxseal .sl-s u{position:absolute;left:3px;bottom:2px;text-decoration:none;font-size:9px;color:#F2D9A6;letter-spacing:-1px;text-shadow:0 1px 2px #000}
/* item cells */
html body #jxseal#jxseal button.sl-cell{position:relative;width:48px;height:48px;border-radius:8px!important;background:#2A2C30!important;border:1px solid rgba(255,255,255,.10)!important;display:grid;place-items:center;overflow:hidden;flex:none}
html body #jxseal#jxseal .sl-grid button.sl-cell{width:44px;height:44px}
html body #jxseal#jxseal .sl-grid8 button.sl-cell{width:40px;height:40px}
html body #jxseal#jxseal button.sl-cell.pick{border-color:#E6C27A!important;box-shadow:0 0 0 2px rgba(230,194,122,.3)!important}
#jxseal .sl-cell{position:relative;width:48px;height:48px;border-radius:8px;background:#2A2C30;border:1px solid rgba(255,255,255,.10);display:grid;place-items:center;overflow:hidden;flex:none;box-sizing:border-box}
#jxseal .sl-cell img{width:100%;height:100%;object-fit:contain;pointer-events:none}
#jxseal .sl-cell.blank{background:#18191C;border:1px dashed rgba(255,255,255,.13)}
#jxseal .sl-cell small{position:absolute;right:3px;bottom:1px;font:700 10px var(--lg-font);color:#F2F3F5;text-shadow:0 1px 2px #000;pointer-events:none}
#jxseal .sl-grid{display:grid;grid-template-columns:repeat(auto-fill,44px);gap:5px}
#jxseal .sl-grid .sl-cell{width:44px;height:44px}
#jxseal .sl-grid8{display:grid;grid-template-columns:repeat(8,40px);gap:5px;align-content:start}
#jxseal .sl-grid8 .sl-cell{width:40px;height:40px}
/* seal card */
#jxseal .sl-card{display:flex;gap:12px}
#jxseal .sl-card .sl-cell{width:64px;height:64px;border-color:var(--e)}
#jxseal .sl-name{font-size:16px;font-weight:600;color:#F2D9A6}
#jxseal .sl-stars{color:#E6C27A;letter-spacing:1px;font-size:13px}
#jxseal .sl-stars span{letter-spacing:0;font-size:12px;color:#8C9199}
#jxseal .sl-attrs{display:grid;grid-template-columns:1fr auto;gap:4px 12px;margin-top:4px;font-size:12.5px;color:#D5D8DD}
#jxseal .sl-attrs b{text-align:right;font-weight:600}
#jxseal .sl-attrs .w{grid-column:1/-1}
#jxseal .sl-costs{display:flex;flex-direction:column;gap:8px}
#jxseal .sl-costs .sl-row{font-size:12.5px;gap:10px}
#jxseal .sl-costs .sl-cell{width:42px;height:42px}
#jxseal .sl-coin{font-size:18px;color:#E6C27A}
#jxseal .sl-kv{display:flex;align-items:baseline;gap:8px;font-size:12.5px}
#jxseal .sl-kv>span:first-child{color:#8C9199;flex:none}
#jxseal .sl-kv>span:last-child{margin-left:auto;text-align:right}
#jxseal .sl-lvl{display:flex;gap:4px}
#jxseal .sl-lvl i{width:22px;height:8px;border-radius:4px;background:rgba(255,255,255,.1)}
#jxseal .sl-lvl i.got{background:#E6C27A}
#jxseal .sl-foot{display:flex;justify-content:flex-end;gap:8px;margin-top:auto!important;padding-top:4px}
#jxseal .sl-help{position:absolute;inset:44px 0 0;z-index:2;padding:14px 16px;overflow:auto;background:#1F2124;border-radius:0 0 14px 14px;font-size:13px;line-height:20px;color:#D5D8DD}
#jxseal .sl-help h4{margin:10px 0 2px;font-size:13px;color:#8FCB9B}
#jxseal .sl-help b{color:#E6C27A;font-weight:600}
/* phone sideways (board 844 × 390): segmented tabs, a smaller star, the two wells side by side */
#jxseal[data-mode=land] .jxp-head b{font-size:15px}
#jxseal[data-mode=land] .jxp-body{gap:6px;padding:6px 8px 8px}
#jxseal[data-mode=land] .sl-tabs{align-self:flex-start;margin:0;padding:3px;gap:2px;border:0;border-radius:9px;background:#141518}
html body #jxseal#jxseal[data-mode=land] .sl-tabs button{height:28px;padding:0 12px;border:0!important;border-radius:7px!important;font-weight:500!important;font-size:12.5px!important}
html body #jxseal#jxseal[data-mode=land] .sl-tabs button.sel{background:#43464C!important;color:#F2F3F5!important;font-weight:600!important}
#jxseal[data-mode=land] .sl-main{gap:8px}
#jxseal[data-mode=land] .sl-left{width:auto;padding:0 10px}
#jxseal[data-mode=land] .sl-right{gap:7px}
#jxseal[data-mode=land] .sl-pad{padding:9px}
#jxseal[data-mode=land] .sl-name{font-size:14px}
html body #jxseal#jxseal[data-mode=land] .sl-big{height:40px;font-size:14px!important}
#jxseal[data-mode=land] .sl-msg{min-height:0}
#jxseal[data-mode=land] .sl-card .sl-cell{width:48px;height:48px}
#jxseal[data-mode=land] .sl-attrs{font-size:12px;gap:2px 10px}
html body #jxseal#jxseal[data-mode=land] .sl-s{font-size:9.5px!important;line-height:1.1}
#jxseal:is([data-mode=land],[data-mode=port]) .sl-right>.sl-foot{position:sticky;bottom:0;z-index:1;padding:8px 0 0;background:#1F2124}
#jxseal[data-mode=land] .sl-right.sl-well>.sl-foot{background:#18191C}
#jxseal[data-mode=land] .sl-help{inset:38px 0 0}
/* phone upright: everything in one column, the body scrolls */
#jxseal[data-mode=port] .jxp-body{overflow:auto;padding:0 8px 8px}
#jxseal[data-mode=port] .sl-tabs{overflow-x:auto;scrollbar-width:none;flex-wrap:nowrap;margin:0 -8px;padding:0 8px}
html body #jxseal#jxseal[data-mode=port] .sl-tabs button{padding:0 4px;flex:1 0 auto;font-size:12.5px!important}
#jxseal[data-mode=port] .sl-main{flex-direction:column;flex:none}
#jxseal[data-mode=port] .sl-left{width:auto;padding:8px 0}
#jxseal[data-mode=port] .sl-right{overflow:visible}
#jxseal[data-mode=port] .sl-idl{flex:none}
#jxseal[data-mode=port] .sl-hl{display:none}
#jxseal[data-mode=port] .sl-grid8{grid-template-columns:repeat(auto-fill,40px)}
`;
function createWarSeal({
  frame,
  send,
  getState,
  text,
  escape: g,
  icon,
  toast,
}) {
  let I = document.createElement("style");
  I.id = "war-seal-style";
  I.textContent = ws;
  document.head.appendChild(I);
  let b = frame("jxseal", "Ngũ Hành Chiến Ấn"),
    Z = b.querySelector(".jxp-body"),
    ss = b.querySelector(".jxp-head");
  ss.insertAdjacentHTML(
    "beforeend",
    '<span class="sl-hl"></span><span class="sl-hr"><button type="button" class="sl-btn" data-sl-basket>Kho chiến ấn</button><button type="button" class="sl-ic" data-sl-help title="Giúp đỡ">?</button></span>',
  );
  b.querySelector(".jxp-x").onclick = () => {
    b.hidden = true;
  };
  let u = "info",
    f = 0,
    W = null,
    M = false,
    w = "",
    G = false,
    E = false,
    q = false,
    A = {
      key: "",
      data: null,
    },
    r = new Set(),
    N = {
      key: "",
      data: null,
    },
    L = 0;
  async function O(s, n = {}) {
    let t;
    try {
      t = await send("seal", {
        op: s,
        ...n,
      });
    } catch (error) {
      t = {
        ok: false,
        msg: String(error?.message || error || ""),
      };
    }
    if (t?.seal) {
      W = t.seal;
      M = true;
    }
    return t && typeof t == "object"
      ? t
      : {
          ok: false,
        };
  }
  async function T(s, n, t) {
    if (E) return null;
    E = true;
    w = "";
    c();
    let a = await O(s, n);
    E = false;
    G = !a.ok;
    w = a.msg || (a.ok ? "" : "Chưa mở");
    if (a.ok) {
      t?.();
      if (a.msg) {
        toast?.(a.msg);
      }
    }
    A.key = "";
    N.key = "";
    c();
    return a;
  }
  let B = (s) => Math.trunc(Number(s) || 0).toLocaleString("vi-VN"),
    z = (s) => text(s || "").replace(/<[^>]*>/g, ""),
    K = () => {
      let s = W?.slots || [];
      return [0, 1, 2, 3, 4].map((n) => s[n] || null);
    },
    y = (s) =>
      s && s.g === 0 && s.d >= 123 && s.d <= 127 && o.seal[s.p]
        ? {
            el: s.d - 123,
            star: o.seal[s.p][0],
            suit: o.seal[s.p][1],
          }
        : null,
    k = (s) => (s && o.unid[`${s.g},${s.d},${s.p}`]) || 0,
    Y = (s) =>
      o.splitList.some(
        ([n, t, a]) => s.g === n && s.d === t && (a === -1 || s.p === a),
      ) &&
      (y(s) || k(s)),
    S = () => getState?.()?.inventory || [],
    H = (s) =>
      S().reduce(
        (n, t) => n + (`${t.g},${t.d},${t.p}` === s ? t.n || t.count || 1 : 0),
        0,
      );
  function cs(s) {
    let n = `${s.g},${s.d},${s.p}`,
      t = y(s),
      a = k(s);
    if (t) return `${UI_PAGE3_CA_BASE}seal${t.star}-${t.suit}.webp`;
    if (a) return `${UI_PAGE3_CA_BASE}unid${a}.webp`;
    for (let [d, p] of Object.entries(o.mats))
      if (p.gdp === n) return `${UI_PAGE3_CA_BASE}${d}.webp`;
    return icon?.(s) || "";
  }
  let F = (s) => {
      let n = cs(s);
      return n ? `<img src="${n}" alt="">` : "";
    },
    Q = (s) => "★".repeat(Math.max(0, s || 0)),
    ts = (s, n) =>
      s?.name
        ? g(z(s.name))
        : `${o.suits[n?.suit] || "Chiến ấn"} · ${o.elements[n?.el] || ""}`,
    hs = {
      yellow: "#F2D9A6",
      gold: "#F2D9A6",
      green: "#8FCB9B",
      red: "#E8837A",
      blue: "#7EA8DE",
      pink: "#E8A0C8",
      orange: "#E6A85A",
      white: "#D5D8DD",
      gray: "#8C9199",
    };
  function xs(s) {
    return (s || [])
      .map((n) => {
        let t = z(n?.text ?? n),
          a = n?.color
            ? hs[String(n.color).toLowerCase()] ||
              (/^#[0-9a-f]{3,8}$/i.test(n.color) ? n.color : "")
            : "",
          d = a ? ` style="color:${a}"` : "",
          p = /^(.*?)[\s:]+([+-]?[\d.,]+%?(?:\s*[▲▼])?)$/.exec(t);
        return p
          ? `<span${d}>${g(p[1])}</span><b${d}>${g(p[2])}</b>`
          : `<span class="w"${d}>${g(t)}</span>`;
      })
      .join("");
  }
  function ms(s) {
    let n = K(),
      t = o.slots.map(([i, l]) => [i + 24, l + 24]),
      a = [0, 3, 1, 4, 2, 0]
        .map((i, l) => `${l ? "L" : "M"}${t[i][0]},${t[i][1]}`)
        .join(" "),
      d = [0, 1, 2, 3, 4, 0]
        .map((i, l) => `${l ? "L" : "M"}${t[i][0]},${t[i][1]}`)
        .join(" "),
      p = n
        .map((i, l) => {
          let e =
              i &&
              (y(i) || {
                el: l,
                star: i.star,
                suit: 0,
              }),
            m = s === "refine" ? i?.refine : i?.enhance,
            $ = i
              ? `${F(i)}${m ? `<em>${s === "refine" ? "" : "+"}${m}</em>` : ""}<u>${Q(i.star ?? e.star)}</u>`
              : "Đặt vào";
          return `<div class="sl-seal" style="--x:${t[l][0]};--y:${t[l][1]};--e:${J[l]}"><button type="button" class="sl-s${i ? "" : " empty"}${l === f ? " sel" : ""}" data-sl-slot="${l}" title="Ngũ Hành-${o.elements[l]}">${$}</button><b>${o.elements[l]}</b></div>`;
        })
        .join(""),
      h = {};
    for (let i of n) {
      let l = y(i);
      if (l) {
        h[l.suit] = (h[l.suit] || 0) + 1;
      }
    }
    let x = Object.entries(h).sort((i, l) => l[1] - i[1])[0],
      v = M
        ? x
          ? `<b>${g(o.suits[x[0]] || "")}</b>${x[1]} / 5 ấn bộ`
          : "Chưa đeo ấn"
        : "<b>Chưa mở</b>";
    return `<div class="sl-star"><svg viewBox="0 0 225 212" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" fill="none" stroke="rgba(255,255,255,.07)" stroke-width="1.5" vector-effect="non-scaling-stroke"/><path d="${a}" fill="none" stroke="rgba(230,194,122,.28)" stroke-width="1.5" vector-effect="non-scaling-stroke"/></svg>${p}<div class="sl-mid">${v}</div></div>`;
  }
  function U(s, n) {
    let t = y(s) || {
      el: f,
      star: s.star,
    };
    return `<div class="sl-well sl-pad sl-card" style="--e:${J[t.el]}"><span class="sl-cell">${F(s)}</span>
      <div class="sl-fill" style="display:flex;flex-direction:column;gap:4px;min-width:0"><span class="sl-name">${ts(s, t)}</span>
      <span class="sl-stars">${Q(s.star ?? t.star)} <span>${n}</span></span>${s.attrs?.length ? `<div class="sl-attrs">${xs(s.attrs)}</div>` : ""}</div></div>`;
  }
  function ns(s) {
    let t = S()
      .filter((a) => y(a)?.el === s)
      .map(
        (a) =>
          `<button type="button" class="sl-cell" data-sl-wear="${a.idx}" title="${g(z(a.name))}">${F(a)}<small>${y(a).star}★</small></button>`,
      )
      .join("");
    return `<div class="sl-well sl-pad"><div class="sl-row" style="margin-bottom:8px"><span class="sl-sec">Ấn hành ${o.elements[s]} trong hành trang</span><span class="sl-fill"></span><span class="sl-muted" style="font-size:12px">chạm để đeo</span></div>
      ${t ? `<div class="sl-grid">${t}</div>` : `<p class="sl-empty" style="margin:6px 0">Không có ấn hành ${o.elements[s]} trong hành trang.</p>`}</div>`;
  }
  let gs = (s) =>
      `<div class="sl-well sl-pad"><span class="sl-name" style="color:${J[s]}">Ô ${o.elements[s]} trống</span><p class="sl-muted" style="margin:4px 0 0;font-size:12.5px">Ngũ Hành-${o.elements[s]}: đặt ấn hành ${o.elements[s]} vào ô này.</p></div>${ns(s)}`,
    as = (s, n, t) =>
      `<div class="sl-row"><span class="sl-cell">${F(s)}</span><span><b>${B(n)}</b> ${g(z(s.name))} <span class="${t != null && t < n ? "sl-bad" : "sl-muted"}">(có ${B(t ?? 0)})</span></span></div>`,
    R = (s, n) =>
      (n || [])
        .map(
          (t, a) =>
            `<div class="sl-kv"><span>${a ? "" : s}</span><span>${g(z(t))}</span></div>`,
        )
        .join("");
  function bs(s) {
    let n = y(s) || {
        star: s.star,
      },
      t = s.enhance || 0,
      a = s.maxEnhance || o.enhance.length,
      d = `cường hóa +${t} / ${a}`;
    if (t >= a)
      return `${U(s, d)}<p class="sl-note">Ấn đã cường hóa tối đa (+${a}).</p>`;
    let p = o.enhance[t]?.[(n.star || 1) - 1] || [0, 0],
      h = A.data,
      frag = o.mats.frag,
      [v, i, l] = frag.gdp.split(",").map(Number),
      e = h?.items || [
        {
          g: v,
          d: i,
          p: l,
          name: frag.name,
          n: p[1],
          have: H(frag.gdp),
        },
      ],
      m = h ? h.money : p[0],
      $ = h?.rate ?? 100,
      j = t + 1,
      V = o.subAttrAt.includes(j),
      D = h?.onSuccess || [
        `cường hóa +${j}`,
        ...(V ? ["1 thuộc tính phụ ngẫu nhiên tăng 1 lần"] : []),
      ];
    return `${U(s, d)}
      <div class="sl-well sl-pad"><div class="sl-row" style="margin-bottom:8px"><span class="sl-sec">Lên +${j}</span><span class="sl-fill"></span><span class="sl-ok" style="font-size:12px">${$ >= 100 ? "Chắc chắn thành công" : `Thành công ${$}%`}</span></div>
        <div class="sl-costs">${e.map((C) => as(C, C.n, C.have ?? H(`${C.g},${C.d},${C.p}`))).join("")}
          ${m ? `<div class="sl-row"><span class="sl-cell sl-coin">◆</span><span><b>${formatMoneyText(m)}</b></span></div>` : ""}</div>
        <div style="margin-top:8px;display:flex;flex-direction:column;gap:3px">${R("Khi thành công", D)}${R("Khi thất bại", h?.onFail)}</div>
        <p class="sl-muted" style="margin:8px 0 0;font-size:11.5px">${o.subAttrAt.map((C) => `+${C}`).join(" · ")}: thêm sức mạnh cho 1 thuộc tính phụ ngẫu nhiên.${!h && A.key ? " …" : ""}</p></div>
      <div class="sl-foot"><button type="button" class="sl-btn sl-pri sl-big" data-sl-go="enhance" ${E ? "disabled" : ""}>Tăng cường</button></div>`;
  }
  function us(s) {
    let n = s.refine || 0,
      t = s.maxRefine || o.refine.length,
      a = `<div class="sl-lvl">${Array.from(
        {
          length: t,
        },
        (D, C) => `<i class="${C < n ? "got" : ""}"></i>`,
      ).join("")}</div>`,
      d = `<div class="sl-row"><span class="sl-name" style="font-size:15px">${ts(s, y(s))}</span><span class="sl-fill"></span><span class="sl-muted" style="font-size:12px">tinh luyện ${n} / ${t}</span></div>`,
      p =
        '<p class="sl-note">Hiệu quả tinh luyện của bộ chỉ có khi cả 5 ấn đều đã tinh luyện, tính theo ấn thấp nhất.</p>';
    if (n >= t)
      return `<div class="sl-well sl-pad" style="display:flex;flex-direction:column;gap:8px">${d}${a}<span class="sl-ok">Ấn đã tinh luyện tối đa.</span></div>${p}`;
    let [h, x, v, i] = o.refine[n] || [0, 0, 0, 0],
      l = A.data,
      stone = o.mats.stone,
      [m, $, j] = stone.gdp.split(",").map(Number),
      V = l?.items || [
        {
          g: m,
          d: $,
          p: j,
          name: stone.name,
          n: h,
          have: H(stone.gdp),
        },
      ];
    return `<div class="sl-well sl-pad" style="display:flex;flex-direction:column;gap:8px">${d}${a}
        <div class="sl-kv"><span>Thành công</span><span><b>${l?.rate ?? x}%</b> <span class="sl-ok">+${v}% cộng dồn mỗi lần trượt, tối đa ${i}%</span></span></div>
        ${R("Khi thành công", l?.onSuccess || ["Cấp tinh luyện +1"])}${R("Khi thất bại", l?.onFail || ["Cấp tinh luyện không đổi"])}</div>
      <div class="sl-well sl-pad sl-costs"><span class="sl-sec">Tiêu hao</span>${V.map((D) => as(D, D.n, D.have ?? H(`${D.g},${D.d},${D.p}`))).join("")}${l?.money ? `<div class="sl-row"><span class="sl-cell sl-coin">◆</span><span><b>${formatMoneyText(l.money)}</b></span></div>` : ""}</div>
      ${p}<div class="sl-foot"><button type="button" class="sl-btn sl-pri sl-big" data-sl-go="refine" ${E ? "disabled" : ""}>Tinh luyện</button></div>`;
  }
  function fs() {
    let s = K()[f];
    return M
      ? s
        ? u === "enhance"
          ? bs(s)
          : u === "refine"
            ? us(s)
            : `${U(s, `cường hóa +${s.enhance || 0} / ${s.maxEnhance || 15} · tinh luyện ${s.refine || 0} / ${s.maxRefine || 10}`)}
      <div class="sl-row"><span class="sl-fill"></span><button type="button" class="sl-btn" data-sl-off ${E ? "disabled" : ""}>Tháo ấn</button></div>${ns(f)}<p class="sl-note"><b>Bộ ấn</b> · ${ls[4][1]}</p>`
        : gs(f)
      : `<p class="sl-empty">${g(w || "Chưa mở")}</p>`;
  }
  function ys() {
    let s = S().filter(k),
      n = s.find((a) => a.idx === L),
      t = s
        .map(
          (a) =>
            `<button type="button" class="sl-cell${a.idx === L ? " pick" : ""}" data-sl-unid="${a.idx}" title="${g(z(a.name))}">${F(a)}<small>${k(a)}★</small></button>`,
        )
        .join("");
    return `<div class="sl-left sl-idl sl-well sl-pad" style="place-items:stretch;align-content:start;gap:10px"><p class="sl-muted" style="margin:0;font-size:12.5px;line-height:19px">Giám định ấn: đặt ấn chưa giám định vào ô giám định, nhấp Giám định. Thông tin ấn nhận được có thể xem ở phía dưới. Nếu không hài lòng với ấn đã giám định được, có thể tiến hành tách luôn.</p>
        <span class="sl-sec">Ấn chưa giám định trong hành trang</span>${t ? `<div class="sl-grid">${t}</div>` : '<p class="sl-empty">Không có ấn chưa giám định.</p>'}</div>
      <div class="sl-right">${n ? `<div class="sl-well sl-pad sl-card"><span class="sl-cell">${F(n)}</span><div><span class="sl-name">${g(z(n.name))}</span><div class="sl-stars">${Q(k(n))}</div></div></div>` : '<div class="sl-well sl-pad"><p class="sl-empty">Chọn một ấn chưa giám định.</p></div>'}
        <div class="sl-foot"><button type="button" class="sl-btn sl-pri sl-big" data-sl-go="identify" ${n && !E ? "" : "disabled"}>Giám định</button></div></div>`;
  }
  function $s() {
    let s = S().filter(Y);
    for (let e of [...r]) s.some((m) => m.idx === e) || r.delete(e);
    let n = (e) => y(e)?.star || k(e),
      t = s
        .map(
          (e) =>
            `<button type="button" class="sl-cell${r.has(e.idx) ? " pick" : ""}" data-sl-pick="${e.idx}" title="${g(z(e.name))}">${F(e)}<small>${n(e)}★</small></button>`,
        )
        .join(""),
      a = '<span class="sl-cell blank"></span>'.repeat(
        Math.max(0, 24 - s.length),
      ),
      d = [1, 2, 3, 4, 5, 6]
        .map((e) => {
          let m = s.filter((j) => n(j) === e);
          return `<button type="button" class="${m.length && m.every((j) => r.has(j.idx)) ? "sel" : ""}" data-sl-quick="${e}" ${m.length ? "" : "disabled"} title="Chiến ấn ${e} sao">${e}★</button>`;
        })
        .join(""),
      p = [...r].reduce((e, m) => {
        let $ = s.find((j) => j.idx === m);
        return (
          e + (o.split[$?.enhance || 0]?.[n($) - 1] || 0) * ((k($) && $.n) || 1)
        );
      }, 0),
      frag = o.mats.frag,
      [x, v, i] = frag.gdp.split(",").map(Number),
      l =
        N.data?.gets ||
        (r.size
          ? [
              {
                g: x,
                d: v,
                p: i,
                name: frag.name,
                n: p,
                guess: true,
              },
            ]
          : []);
    return `<div class="sl-left sl-well sl-pad" style="width:auto;place-items:stretch;align-content:start;gap:6px"><span class="sl-sec">Chạm ấn để chọn tách</span><div class="sl-grid8">${t}${a}</div></div>
      <div class="sl-right sl-well sl-pad" style="gap:7px"><span class="sl-sec">Chọn nhanh</span><div class="sl-quick" style="display:flex;flex-wrap:wrap;gap:5px">${d}</div>
        ${l.map((e) => `<div class="sl-row" style="font-size:12.5px;gap:8px;margin-top:4px"><span class="sl-cell" style="width:40px;height:40px">${F(e)}</span><span>Nhận ${e.guess ? "≈" : ""}<b>${B(e.n)}</b> ${g(z(e.name).replace(/^Mảnh chiến ấn$/, "mảnh"))}<br><span class="sl-muted">${r.size} ấn đã chọn</span></span></div>`).join("") || `<p class="sl-muted" style="margin:4px 0 0;font-size:12.5px">Chọn tối đa ${P} ấn.</p>`}
        <div class="sl-foot" style="justify-content:stretch"><button type="button" class="sl-btn sl-fill" data-sl-clear ${r.size ? "" : "disabled"}>Hủy bỏ</button><button type="button" class="sl-btn sl-pri sl-fill" style="height:40px" data-sl-go="split" ${r.size && !E ? "" : "disabled"}>Tách nhanh</button></div></div>`;
  }
  function c() {
    if (b.hidden) return;
    let layout = document.documentElement.dataset.layout,
      n = innerWidth,
      t = innerHeight;
    b.dataset.mode =
      layout === "phone-portrait" || (!layout && n <= 760 && t > n)
        ? "port"
        : layout === "phone-landscape" || (!layout && t <= 500)
          ? "land"
          : "pc";
    let a = b.dataset.mode !== "pc";
    b.querySelector(".sl-hl").innerHTML =
      `<span class="sl-chip">Mảnh <span class="v">${B(H(o.mats.frag.gdp))}</span>${a ? "" : ` · Đá luyện <span class="v">${B(H(o.mats.stone.gdp))}</span>`}</span>`;
    b.querySelector("[data-sl-basket]").hidden = a;
    let d = `<div class="sl-tabs" role="tablist">${js.map(([x, v]) => `<button type="button" role="tab" class="${x === u ? "sel" : ""}" data-sl-tab="${x}">${v}</button>`).join("")}</div>`,
      p =
        u === "split"
          ? $s()
          : u === "identify"
            ? ys()
            : `<div class="sl-left sl-well">${ms(u)}</div><div class="sl-right">${fs()}</div>`,
      h = q
        ? `<div class="sl-help">${ls.map(([x, v]) => `<h4>${x}</h4>${v}`).join("")}</div>`
        : "";
    Z.innerHTML = `${d}${w && M ? `<p class="sl-msg${G ? " bad" : ""}">${g(w)}</p>` : ""}<div class="sl-main">${p}</div>${h}`;
    vs();
  }
  function vs() {
    let s = K()[f];
    if ((u === "enhance" || u === "refine") && s) {
      let n = `${u}:${f}:${s.idx}:${s.enhance}:${s.refine}`;
      if (A.key !== n) {
        A = {
          key: n,
          data: null,
        };
        O(`${u}Info`, {
          slot: f,
        }).then((t) => {
          if (A.key === n) {
            A.data = t.ok ? t : null;
            if (!t.ok) {
              A.key = n;
            }
            c();
          }
        });
      }
    }
    if (u === "split") {
      let n = [...r].sort((a, d) => a - d),
        t = n.join(",");
      if (N.key !== t) {
        N = {
          key: t,
          data: null,
        };
        if (n.length) {
          O("splitInfo", {
            idxs: n,
          }).then((a) => {
            if (N.key === t && a.ok) {
              N.data = a;
              c();
            }
          });
        }
      }
    }
  }
  Z.addEventListener("click", (s) => {
    let n = s.target.closest("button");
    if (!n || n.disabled) return;
    let dataset = n.dataset;
    if (dataset.slTab) ((u = dataset.slTab), (w = ""), (q = false), c());
    else if (dataset.slSlot) ((f = Number(dataset.slSlot)), (w = ""), c());
    else if (dataset.slWear)
      T("wear", {
        idx: Number(dataset.slWear),
      });
    else if (dataset.slOff !== void 0)
      T("off", {
        slot: f,
      });
    else if (dataset.slUnid) ((L = Number(dataset.slUnid)), c());
    else if (dataset.slPick) {
      let a = Number(dataset.slPick);
      if (r.has(a)) {
        r.delete(a);
      } else {
        if (r.size < P) {
          r.add(a);
        } else {
          w = `Mỗi lần tách tối đa ${P} ấn.`;
          G = true;
        }
      }
      c();
    } else if (dataset.slQuick) {
      let a = Number(dataset.slQuick),
        d = S()
          .filter(Y)
          .filter((p) => (y(p)?.star || k(p)) === a);
      if (d.every((p) => r.has(p.idx))) d.forEach((p) => r.delete(p.idx));
      else for (let p of d) r.size < P && r.add(p.idx);
      c();
    } else
      dataset.slClear !== void 0
        ? (r.clear(), c())
        : dataset.slGo === "enhance" || dataset.slGo === "refine"
          ? T(dataset.slGo, {
              slot: f,
            })
          : dataset.slGo === "identify"
            ? T(
                "identify",
                {
                  idx: L,
                },
                () => {
                  L = 0;
                },
              )
            : dataset.slGo === "split" &&
              T(
                "split",
                {
                  idxs: [...r],
                },
                () => r.clear(),
              );
  });
  ss.addEventListener("click", (s) => {
    if (s.target.closest("[data-sl-help]")) {
      q = !q;
      c();
    } else {
      if (s.target.closest("[data-sl-basket]")) {
        T("basket", {});
      }
    }
  });
  addEventListener("resize", () => {
    if (!b.hidden) {
      c();
    }
  });
  return {
    open() {
      b.hidden = false;
      q = false;
      w = "";
      c();
      O("state").then((s) => {
        if (s.ok) {
          if (!K()[f]) {
            f = Math.max(0, K().findIndex(Boolean));
          }
        } else {
          w = s.msg || "Chưa mở";
          G = true;
        }
        c();
      });
    },
    isOpen: () => !b.hidden,
    el: b,
    onEvent(s) {
      if (s?.slots) {
        W = s;
        M = true;
      }
      c();
    },
    refresh: c,
    canPut: (s) => !b.hidden && !!(y(s) || k(s)),
    put(s) {
      let n = S().find((t) => t.idx === s);
      if (n) {
        if (u === "split" && Y(n)) {
          if (!r.delete(s) && r.size < P) {
            r.add(s);
          }
          c();
        } else {
          if (k(n)) {
            u = "identify";
            L = s;
            c();
          } else {
            if (y(n)) {
              f = y(n).el;
              T("wear", {
                idx: s,
              });
            }
          }
        }
      }
    },
  };
}
export { createWarSeal };
