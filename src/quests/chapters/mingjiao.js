import { ys, Da } from "/src/ui/item-panels.js";
import { Ac, I2, Bc, W2, g9, px, hx, u9 } from "/src/quests/chapters/kunlun.js";
import { Os, io, sa, yo, zs } from "/src/quests/chapters/dali.js";
import { cx, c9, h9, d9 } from "/src/quests/chapters/changge.js";
import { V8 } from "/src/quests/chapters/fan-zhongyan.js";
import { X8 } from "/src/quests/chapters/biankinh.js";
import { Q8 } from "/src/quests/chapters/quanzhou.js";
import { Y8 } from "/src/quests/chapters/letter-delivery.js";
import { J8 } from "/src/quests/chapters/yangzhou.js";
import { n9 } from "/src/quests/chapters/wudang.js";
import { i9 } from "/src/quests/chapters/chengdu-refugees.js";
import { a9, o9, r9 } from "/src/quests/chapters/tangmen.js";
import { K8 } from "/src/quests/story-chapters.js";
import { G8 } from "/src/quests/chapters/fengdu.js";
var m9 = {
  name: "Thác Bạt Hoằng",
  stages: [
    {
      t: 2031,
      v: 1,
      ...Ac,
      award: 70,
      tip: "Đến Quang Minh đỉnh thăm dò Minh giáo từ Quang Minh tả sứ Ân Minh",
    },
    {
      t: 2031,
      v: 2,
      npc: "Thương nhân Ba Tư",
      map: 500,
      tip: "Tới Phượng Tường phủ tìm thương nhân Ba Tư mua rượu Bồ Đào cho Ân Minh",
    },
    {
      t: 2031,
      v: 3,
      ...Ac,
      tip: "Đến phía Nam Phượng Tường tìm Tây Bắc Yên Hán lấy 10 rượu Bồ Đào",
      need: [
        [
          2,
          0,
          708,
          10,
          {
            hunt: {
              mons: ["Tây Bắc Yên Hán"],
              spots: {
                501: [1437, 2926],
              },
            },
          },
        ],
      ],
    },
    {
      t: 2031,
      v: 4,
      ...Ac,
      tip: "Điều tra gian tế Minh giáo xem có tin tức về Xi Hỏa giáo không",
      need: [
        [
          2,
          0,
          709,
          1,
          {
            hunt: {
              mons: ["Gian Tế Minh giáo"],
              spots: {
                508: [1733, 3194],
              },
            },
          },
        ],
      ],
    },
    {
      t: 2031,
      v: 5,
      kill: {
        mons: ["Đệ Tử Minh giáo"],
        spots: {
          508: [1610, 3123],
        },
      },
      tip: "Tiêu diệt 30 đệ tử Minh giáo",
    },
    {
      t: 2031,
      v: 6,
      ...Ac,
      tip: "Về gặp Ân Minh",
    },
    {
      t: 2031,
      v: 7,
      ...Os,
      tip: "Về gặp Thác Bạt Hoằng báo cáo tình hình Minh giáo" + io,
    },
    {
      t: 2031,
      v: 8,
      ...sa,
      tip: "Báo với Xa Luân Bá Vương chuyện Minh giáo" + io,
    },
    {
      t: 2031,
      v: 9,
      ...yo,
      tip: "Thỉnh giáo Âu Dương Họa chuyện Tần Lăng",
    },
    {
      t: 2031,
      v: 10,
      kill: {
        mons: ["Nhất Phẩm Đường ám Sáy Sứ"],
        spots: {
          503: [1399, 3048],
        },
      },
      tip: "Đến Tần Lăng tiêu diệt 30 ám sát sứ của Nhất Phẩm đường",
    },
    {
      t: 2031,
      v: 11,
      ...yo,
      tip: "Đem công hàm về cho Âu Dương Họa",
    },
    {
      t: 2031,
      v: 12,
      ...sa,
      tip: "Đến Tần Lăng đánh người trộm mộ thu thập 10 Mặt nạ tơ vàng" + io,
      need: [
        [
          2,
          0,
          710,
          10,
          {
            hunt: {
              mons: ["Kẻ đào mộ"],
              spots: {
                503: [1505, 2852],
              },
            },
          },
        ],
      ],
    },
    {
      t: 2031,
      v: 13,
      kill: {
        mons: ["Đoạn Tý", "Lìa chân"],
        spots: {
          503: [1412, 2742],
        },
        by: {
          "Đoạn Tý": {
            503: [1412, 2742],
          },
          "Lìa chân": {
            503: [1588, 2976],
          },
        },
      },
      tip: "Tiêu diệt Đoạn Tý và Tàn Thoái bên ngoài Hoàng lăng",
    },
    {
      t: 2031,
      v: 14,
      ...sa,
      tip: "Hồi báo Xa Luân Bá Vương" + io,
    },
    {
      t: 2031,
      v: 15,
      ...Os,
      tip: "Giao Mặt nạ tơ vàng cho Thác Bạt Hoằng" + io,
    },
    {
      t: 2031,
      v: 16,
      ...I2,
      tip: "Giao 1 Mặt nạ tơ vàng cho Tư Mã Minh Phong",
    },
    {
      t: 2031,
      v: 17,
      ...yo,
      tip: "Hỏi Âu Dương Họa chuyện vào mộ",
    },
    {
      t: 2031,
      v: 18,
      ...Bc,
      level: 72,
      tip: "Hỏi Liễu Tùng Vân cách vào Hoàng Lăng mộ thất",
    },
    {
      t: 2031,
      v: 19,
      kill: {
        mons: ["Tượng binh mã Vũ Vệ", "Tượng binh mã Hộ Vệ"],
        spots: {
          513: [1710, 2857],
        },
        by: {
          "Tượng binh mã Vũ Vệ": {
            513: [1710, 2857],
          },
          "Tượng binh mã Hộ Vệ": {
            513: [1648, 2770],
          },
        },
      },
      tip: "Đến lăng mộ tầng 1 tiêu diệt 25 Võ vệ và 25 Hộ vệ tượng binh mã",
    },
    {
      t: 2031,
      v: 19,
      also: [
        [2033, 1],
        [2034, 1],
      ],
      kill: {
        mons: ["Thống lĩnh tượng binh mã"],
        spots: W2,
        call: Bc,
        around: cx,
      },
      tip: "Tiêu diệt Thống lĩnh tượng binh mã lấy Mô Kim Phù",
    },
    {
      t: 2031,
      v: 20,
      ...Bc,
      tip: "Giao Mô Kim Phù cho Liễu Tùng Vân",
    },
    {
      t: 2031,
      v: 21,
      ...Bc,
      tip: "Đến Dược Vương Cốc thu thập 4 Đoạn Thủy Chử và 1 La Canh từ võ sĩ Tây Hạ",
      need: [
        [
          2,
          0,
          713,
          4,
          {
            hunt: {
              mons: ["Tây Hạ Võ Sĩ"],
              spots: {
                505: [1394, 3027],
              },
            },
          },
        ],
        [
          2,
          0,
          714,
          1,
          {
            hunt: {
              mons: ["Tây Hạ Dũng Sĩ"],
              spots: {
                505: [1473, 2833],
              },
            },
          },
        ],
      ],
    },
    {
      t: 2031,
      v: 22,
      ...Os,
      tip: "Tìm Thác Bạt Hoằng điều tra về Trảo Vương" + io,
    },
    {
      t: 2031,
      v: 23,
      kill: {
        mons: ["Trảo Vương"],
        spots: {
          513: [1464, 2998],
        },
      },
      tip: "Đến Hoàng lăng mộ tầng 1 giết Trảo Vương lấy Phá phong chùy",
    },
    {
      t: 2031,
      v: 24,
      also: [[2033, 0]],
      use: [2, 0, 714],
      map: 513,
      tip: "Dùng La Canh tìm phong thủy huyệt",
    },
    {
      t: 2031,
      v: 24,
      unless: [[2033, 0]],
      use: [2, 0, 715],
      atBy: {
        t: 2033,
        list: cx,
        map: 513,
      },
      tip: "Dùng Phá phong chùy đóng Đoạn Thủy Chử vào phong thủy huyệt",
    },
    {
      t: 2031,
      v: 25,
      kill: {
        mons: ["Trấn Mộ Thú"],
        spots: W2,
        call: {
          npc: "Thủ mộ nhân",
          map: 513,
        },
        around: cx,
      },
      tip: "Tìm người Trấn Mộ và tiêu diệt Trấn Mộ thú để vào tầng 2",
    },
    {
      t: 2031,
      v: 26,
      kill: {
        mons: g9,
        spots: {
          514: [1475, 2977],
        },
        by: {
          "Tây Trấn mộ Tướng quân": {
            514: [1475, 2977],
          },
          "Bắc Trấn mộ Tướng quân": {
            514: [1624, 2822],
          },
          "Đông Trấn mộ Tướng quân": {
            514: [1803, 2983],
          },
          "Nam Trấn mộ Tướng quân": {
            514: [1629, 3169],
          },
        },
      },
      tip: "Đánh bại 4 Trấn mộ Tướng quân ở tầng 2",
    },
    {
      t: 2031,
      v: 27,
      kill: {
        mons: ["Quỷ Tướng Quân"],
        spots: {
          514: [1571, 3047],
        },
        call: {
          npc: "Thủ Mộ Tướng Quân",
          map: 514,
        },
        around: c9,
      },
      tip: "Nhờ Thủ Mộ Tướng Quân đánh thức Quỷ Tướng Quân rồi đánh bại",
    },
    {
      t: 2031,
      v: 28,
      ...I2,
      tip: "Mang cho Tư Mã Minh Phong những vật trong bảo rương",
    },
    {
      t: 2031,
      v: 29,
      ...Os,
      tip: "Hồi báo Thác Bạt Hoằng việc Tư Mã Minh Phong đồng ý tỷ võ" + io,
    },
    {
      t: 2031,
      v: 30,
      ...sa,
      tip: "Hồi báo Xa Luân Bá Vương về tình hình lăng mộ" + io,
    },
    {
      t: 2031,
      v: 31,
      ...yo,
      tip: "Tìm Âu Dương Họa thương lượng về Dược nhân",
    },
    {
      t: 2031,
      v: 32,
      kill: {
        mons: ["Dược Nhân"],
        spots: {
          510: [1394, 2953],
        },
      },
      tip: "Đến Dược Vương động tiêu diệt 30 Dược nhân",
    },
    {
      t: 2031,
      v: 33,
      ...yo,
      tip: "Hồi báo Âu Dương Họa tình hình Dược Nhân",
    },
    {
      t: 2031,
      v: 34,
      ...px,
      tip: "Đến Dược Vương Cốc tìm Lưu Tam",
    },
    {
      t: 2031,
      v: 35,
      ...px,
      tip: "Giúp Lưu Tam thu thập 20 cây Ô Mộc ngàn năm ở Dược Vương động",
      need: [
        [
          2,
          0,
          720,
          20,
          {
            hunt: {
              mons: ["Người cây"],
              spots: {
                510: [1488, 3031],
              },
            },
          },
        ],
      ],
    },
    {
      t: 2031,
      v: 36,
      npc: "Dược Nhân Thảo",
      map: 510,
      picks: ["Nhổ Dược Nhân Thảo"],
      tip: "Đến Dược Vương động thử tiêu diệt Dược Nhân Thảo",
    },
    {
      t: 2031,
      v: 37,
      ...yo,
      tip: "Đem Dược Nhân Thảo cho Âu Dương tiền bối xem",
    },
    {
      t: 2031,
      v: 38,
      ...hx,
      tip: "Tìm Tôn Phương Nhân hỏi cách tiêu diệt Dược Nhân Thảo",
    },
    {
      t: 2031,
      v: 39,
      ...hx,
      tip: "Lấy 10 tàn quyển Thiên Kim Dực Phương từ Hành giả sa mạc ở Mê cung sa mạc",
      need: [
        [
          2,
          0,
          722,
          10,
          {
            hunt: {
              mons: ["Sa Mạc Hành Nhân"],
              spots: {
                506: [1417, 3028],
              },
            },
          },
        ],
      ],
    },
    {
      t: 2031,
      v: 40,
      ...hx,
      tip: "Đến Mê cung sa mạc thu thập 10 Tích Dương Căn",
      need: [
        [
          2,
          0,
          723,
          10,
          {
            talk: {
              npc: "Tích Dương căn khôi",
              map: 506,
              picks: ["Lưỡi liềm"],
            },
          },
        ],
      ],
    },
    {
      t: 2031,
      v: 41,
      kill: {
        mons: ["Dược nhân vương"],
        spots: {
          510: [1557, 2925],
        },
        call: {
          npc: "Dược Nhân Thảo",
          map: 510,
          picks: ["Dùng Tích Dương Thủy"],
        },
        wait: 0,
        around: h9,
      },
      tip: "Cầm Tích Dương Thủy đến Dược Vương động tiêu diệt 5 Dược Nhân Thảo",
    },
    {
      t: 2031,
      v: 42,
      ...yo,
      tip: "Đã tiêu diệt Dược Nhân Thảo, về tìm Âu Dương tiền bối",
    },
    {
      t: 2031,
      v: 43,
      ...px,
      tip: "Đến Dược vương cốc hỏi Lưu Tam dung mạo cách ăn mặc của Dược vương",
    },
    {
      t: 2031,
      v: 44,
      ...yo,
      tip: "Báo Âu Dương Họa tướng mạo của Dược vương",
    },
    {
      t: 2031,
      v: 45,
      npc: "Đường Thiên Thiên",
      map: 500,
      tip: "Tìm Đường Thiên Thiên nhờ chế tạo đồ cải trang",
    },
    {
      t: 2031,
      v: 46,
      npc: "Đường Thiên Thiên",
      map: 500,
      tip: "Thu thập 100 Lãnh trùng tơ và 100 Da sư tử giao cho Đường Thiên Thiên",
      need: [
        [
          2,
          9,
          4,
          100,
          {
            none: "Cần 100 Lãnh trùng tơ (Rút tơ, kỹ năng sống)",
          },
        ],
        [
          2,
          2,
          47,
          100,
          {
            none: "Cần 100 Sơn sư bì (Thuộc da, kỹ năng sống)",
          },
        ],
      ],
    },
    {
      t: 2031,
      v: 47,
      blocked:
        "Phần sau (Dược Vương, Ngũ Hành trận, ảo ảnh sa mạc, yến tiệc Long Môn) làm tay",
      tip: "Cải trang lừa người canh gác Dược Vương động",
    },
  ],
};
var la = [V8, X8, Q8, Y8, J8, n9, i9, a9, o9, r9, zs, K8, d9, u9, m9, G8];
function Lc(i, n) {
  let t = [],
    e = new Map(),
    o = 0;
  for (let a of i) {
    let r = a.sharedTip || a;
    if (!e.has(r)) {
      e.set(r, t.length);
      t.push(a.sharedTip || a.tip);
    }
    if (a === n) {
      o = e.get(r);
      t[o] = a.tip;
    }
  }
  return {
    steps: t,
    step: o,
  };
}
var gx = [
  {
    t: 132,
    npc: "Phạm Trọng Yêm",
    map: 304,
    tip: "Chuyển thư cho Phạm Trọng Yêm ở Nam Thành Đô phủ",
  },
  {
    t: 131,
    npc: "Khấu Chuẩn",
    map: 200,
    tip: "Chuyển thư cho Khấu Chuẩn dưới tháp trung tâm Biện Kinh",
  },
  {
    t: 130,
    npc: "Vương Nghiệp Vĩ",
    map: 100,
    tip: "Chuyển thư cho Vương Nghiệp Vĩ ở Đông Bắc Tuyền Châu",
  },
];
function Ks(i, n) {
  for (let t = i.stages.length - 1; t >= 0; t--) {
    let e = i.stages[t];
    if (
      n(e.t) === e.v &&
      (e.also || []).every(([o, a]) => n(o) === a) &&
      !(e.unless || []).some(([o, a]) => n(o) === a)
    )
      return {
        stage: e,
        index: t,
      };
  }
  return null;
}
var { A, SERIF, GOLD, PILL } = ys;
var UI_HUD_REDRAW_NHIEMVU_BASE = "/assets/ui/hud-redraw/nhiemvu/";
var y9 = [
  [/chuyển sinh|phục sinh/i, `${UI_HUD_REDRAW_NHIEMVU_BASE}b-4`],
  [/danh vọng|thế lực|ba phe/i, `${A}t-danhvong`],
  [/khiêu chiến|vượt ải|cảnh giới|chiến cuồng/i, `${A}t-cap`],
  [/kiếm|vũ khí|hỏa phụng/i, `${UI_HUD_REDRAW_NHIEMVU_BASE}q-sword`],
  [/ngày|tuần/i, `${UI_HUD_REDRAW_NHIEMVU_BASE}q-censer`],
  [/thú cưng/i, `${UI_HUD_REDRAW_NHIEMVU_BASE}b-8`],
  [/văn sức|trang bị|họa cạnh/i, `${UI_HUD_REDRAW_NHIEMVU_BASE}b-7`],
  [/cdkey/i, `${A}t-giftcode`],
  [/quán trọ/i, `${UI_HUD_REDRAW_NHIEMVU_BASE}b-2`],
  [/đạp xuân/i, `${UI_HUD_REDRAW_NHIEMVU_BASE}b-12`],
];
var v9 = (i) =>
  `${(y9.find(([n]) => n.test(i || "")) || [0, `${UI_HUD_REDRAW_NHIEMVU_BASE}q-scroll`])[1]}.webp`;
var w9 = {
  "n:1": "q-book",
  "h:system": "q-world",
  "h:chain": "q-chain",
};
var k9 =
  '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
var $9 =
  globalThis.__JX2_DIST?.journal || "/client/generated/quest-journal.json";
var T9 =
  globalThis.__JX2_DIST?.chains ||
  "/client/generated/quest-journal-chains.json";
var O2 = null;
var z2 = null;
var Hc = () =>
  (O2 ||= fetch($9)
    .then((i) => {
      if (!i.ok) throw new Error(`HTTP ${i.status}`);
      return i.json();
    })
    .catch((i) => {
      O2 = null;
      throw i;
    }));
var C9 = () =>
  (z2 ||= fetch(T9)
    .then((i) => {
      if (!i.ok) throw new Error(`HTTP ${i.status}`);
      return i.json();
    })
    .catch((i) => {
      z2 = null;
      throw i;
    }));
var M9 = {
  yellow: "y",
  white: "w",
  green: "g",
  grey: "d",
  gray: "d",
  red: "r",
  blue: "b",
};
function ka(i, n) {
  let t = (l) => n(l).replace(/\t/g, "  "),
    e = "",
    o = 0,
    a = false,
    r = false;
  for (let l of String(i ?? "").matchAll(
    /<(\/?)(color|actionpoint|enter)(?:=([^>]*))?\s*\/?>/gi,
  )) {
    e += t(i.slice(o, l.index));
    o = l.index + l[0].length;
    let d = l[2].toLowerCase();
    if (d === "enter") {
      e += "<br>";
    } else {
      if (d === "color") {
        if (a) {
          e += "</span>";
          a = false;
        }
        if (l[3]) {
          e += `<span class="qj-c-${M9[l[3].trim().toLowerCase()] || "w"}">`;
          a = true;
        }
      } else {
        if (l[1]) {
          if (r) {
            e += "</a>";
            r = false;
          }
        } else {
          if (r) {
            e += "</a>";
          }
          e += `<a href="#" class="qj-ap" data-npc="${n((l[3] || "").split(",")[0].trim())}">`;
          r = true;
        }
      }
    }
  }
  return e + t(i.slice(o)) + (r ? "</a>" : "") + (a ? "</span>" : "");
}
var Gs = (i, ...n) => {
  let t = 0;
  return String(i).replace(/%-?\d*[sd]/g, () => String(n[t++] ?? ""));
};
function V2(i, n) {
  let t = new Map(i.tasks.map((o) => [o.id, o])),
    e = [];
  for (let o of i.vars) {
    let a = n[o];
    if (!a) continue;
    let r = i.steps.find((d) => d[0] === o && d[1] === a),
      l = r && t.get(r[2]);
    if (l) {
      e.push({
        task: l,
        step: r[3],
        finished: r[3] === l.finish,
        v: o,
      });
    }
  }
  return e;
}
var Ec = new Set(
  zs.stages.flatMap((i) => [
    i.t,
    ...(i.also || []).map(([n]) => n),
    ...(i.unless || []).map(([n]) => n),
  ]),
);
var fx = (i, n) =>
  i("questJournal", {
    vars: [...new Set([...n.vars, ...Ec])],
  });
function X2(i, n) {
  let t = V2(i, n),
    e = t.filter((r) => !Ec.has(r.v)),
    o = Ks(zs, (r) => n[r] || 0);
  if (o?.stage.done) return e;
  if (o?.index > 0)
    return [
      {
        v: o.stage.t,
        step: 0,
        finished: false,
        task: {
          name: zs.label,
          steps: [o.stage.tip],
        },
      },
      ...e,
    ];
  let a = t.filter((r) => Ec.has(r.v) && !r.finished).pop();
  return a
    ? [
        {
          ...a,
          task: {
            ...a.task,
            name: zs.label,
          },
        },
        ...e,
      ]
    : e;
}
function S9(i) {
  return ["Phong Đô Quỷ Thành", "Thiên Môn Trận", "Trịnh Quán Chi"].map(
    (n, t) => {
      let e = la.find((d) => d.name === n),
        o = Ks(e, (d) => i[d] || 0),
        a = e.stages.filter(
          (d) => !(n === "Phong Đô Quỷ Thành" && d.v === 100),
        ),
        { steps, step } = Lc(a, o?.stage);
      return {
        v: a[0].t,
        guidePart: n,
        step,
        finished: !!o?.stage.done,
        task: {
          id: `story-${t}`,
          name: e.label || n,
          brief:
            "Chọn Tự động để tiếp tục chuỗi. Điều kiện cấp, vật phẩm và chiến trường được kiểm tra theo nhiệm vụ gốc.",
          steps,
          finish: steps.length - 1,
        },
      };
    },
  );
}
var K2 = (i, n) =>
  i.chains
    .filter((t) => n[t.id])
    .map((t) => ({
      chain: t,
      node: n[t.id],
    }));
function A9(i, n, t, e) {
  let o = new Map();
  for (let [d, s, p] of i.tree)
    (o.has(p) || o.set(p, []),
      o.get(p).push({
        id: d,
        name: s,
        mother: p,
      }));
  let a = new Set(n.map((d) => i.gtask[d]?.[0]).filter((d) => d > 0)),
    r = [],
    l = (d, s) => {
      let p = false;
      for (let h of o.get(d) || []) {
        let g = r.length,
          u = !o.has(h.id);
        r.push({
          type: -1,
          key: `n:${h.id}`,
          id: h.id,
          name: h.name,
          depth: s,
          leaf: u,
        });
        if (u ? a.has(h.id) || h.mother === 0 : l(h.id, s + 1)) {
          p = true;
        } else {
          r.length = g;
        }
      }
      return p;
    };
  l(0, 0);
  r.push({
    type: 0,
    key: "h:system",
    name: i.labels.system,
    depth: 0,
  });
  t.forEach((d, s) =>
    r.push({
      type: 1,
      key: `s:${d.task.id}:${s}`,
      idx: s,
      name: d.task.name,
      depth: 1,
    }),
  );
  r.push({
    type: 0,
    key: "h:chain",
    name: i.labels.chain,
    depth: 0,
  });
  e.forEach((d, s) =>
    r.push({
      type: 2,
      key: `c:${d.chain.id}`,
      idx: s,
      name: d.chain.name,
      depth: 1,
    }),
  );
  return r;
}
var B9 = (i, n) => ((i < n + 11 && i > n - 6) || (i > 79 && n > 79) ? 1 : 2);
function bx(i, n, t, e) {
  let o = new Map(i.tree.map((l) => [l[0], l])),
    a = {
      1: [],
      2: [],
    },
    r = new Map((n || []).map((l) => [l[0], l]));
  for (let l of i.gtaskOrder) {
    let d = i.gtask[l],
      s = r.get(l);
    if (!s || d[3] < 0) continue;
    let p = o.get(o.get(d[0])?.[2])?.[1] || "";
    a[B9(d[3], t)].push({
      id: l,
      branch: p,
      name: e(s[1]),
      level: d[3],
      npc: e(s[2]),
    });
  }
  return a;
}
var L9 = {
  Exp: (i) => `Kinh nghiệm: ${Number(i).toLocaleString("vi-VN")}`,
  Money: (i) => `Tiền: ${Da(i)}`,
  ZhenQi: (i) => `Chân khí: ${i}`,
  ShiMenWeiWang: (i) => `Danh Vọng Sư Môn: ${i}`,
};
var U2 = (i, n = "") => `<div class="qj-line${n}">${i}</div>`;
var Q2 = (i, n) =>
  (i.prizes || [])
    .map((t) =>
      t.type === "Item"
        ? `${n(t.name)} ×${t.value}`
        : (L9[t.type]?.(t.value) ?? ""),
    )
    .filter(Boolean);
function N9(i, n, { text, escape: e }) {
  let labels = i.labels,
    a = i.gtask[n.id],
    r = (h) => U2(ka(h, e)),
    l = (h) =>
      text(h ?? "").replace(
        /\|/g,
        `
`,
      ),
    d = r(Gs(labels.TaskNameFormat, l(n.name)));
  if (a) {
    d += r(Gs(labels.TaskTargetFormat, a[1]));
  }
  for (let h of n.conditions || []) {
    let g = l(h.text).replace("%d", h.have ?? 0),
      u = h.have != null && h.have >= h.need;
    d += r(
      Gs(u ? labels.TaskOverConditionFormat : labels.TaskConditionFormat, g),
    );
  }
  let s = a ? a[2] : l(n.desc);
  if (s) {
    d += r(Gs(labels.TaskDescribeFormat, s));
  }
  let p = Q2(n, l);
  if (p.length) {
    d += r(Gs(labels.TaskPrizeFormat, ...p));
  }
  return d;
}
var h0 = (i) =>
  String(i ?? "")
    .replace(/<[^>]*>/g, "")
    .replace(/%-?\d*[sd]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/[:：]$/, "")
    .trim();
var j9 =
  '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>';
var E9 = (i) =>
  `<svg class="qj-chev${i ? " open" : ""}" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="${i ? "M6 9l6 6 6-6" : "M9 6l6 6-6 6"}"/></svg>`;
var jc = (i, n) =>
  `<div class="qj-st ${i}"><i>${i === "done" ? j9 : ""}</i><span>${n}</span></div>`;
var Xr = (i, n, t = "") =>
  `<div class="qj-sec${t ? ` ${t}` : ""}">${n(i)}</div>`;
function mx(i) {
  let n = i.task.steps.length;
  return !n || i.step >= n
    ? null
    : {
        n: i.step + 1,
        total: n,
        done: i.finished ? 1 : i.step / n,
      };
}
function H9(i, n, t = 4) {
  let { task, step, finished } = i,
    r = task.steps.length,
    l = (f) => ka(String(f ?? "").replace(/^\*/, ""), n),
    d = mx(i),
    s = task.steps.slice(0, Math.min(step, r)),
    p = task.steps[step],
    h = finished ? [] : task.steps.slice(step + 1, step + 1 + t),
    g = finished ? 0 : Math.max(0, r - step - 1 - h.length),
    u = `<div><div class="qj-title">${n(task.name)}</div>${d ? `<div class="qj-prog"><i style="width:${Math.round(d.done * 100)}%"></i></div>` : ""}</div>`;
  if (task.brief) {
    u += `<p class="qj-p">${l(task.brief)}</p>`;
  }
  let c =
      (p != null ? jc("now", l(p)) : "") +
      h.map((f) => jc("next", l(f))).join(""),
    m =
      (s.length
        ? `<div>${Xr("Đã xong", n)}${s.map((f) => jc("done", l(f))).join("")}</div>`
        : "") +
      (c
        ? `<div>${Xr(h.length ? "Bước hiện tại và tiếp theo" : "Bước hiện tại", n)}${c}</div>`
        : "");
  if (m) {
    u += `<div class="qj-cols${s.length && c ? "" : " one"}">${m}</div>`;
  }
  if (g) {
    u += `<p class="qj-more">Còn ${g} bước sau.</p>`;
  }
  return u;
}
function q9(i, n, { text, escape: e }) {
  let labels = i.labels,
    a = i.gtask[n.id],
    r = (h) =>
      text(h ?? "").replace(
        /\|/g,
        `
`,
      ),
    l = `<div class="qj-title">${ka(r(n.name), e)}</div>`,
    d = (n.conditions || [])
      .map((h) => {
        let g = r(h.text).replace("%d", h.have ?? 0),
          u = h.have != null && h.have >= h.need;
        return jc(u ? "done" : "now", ka(g, e));
      })
      .join("");
  if (a || d) {
    l += `<div>${Xr(h0(labels.TaskTargetFormat), e)}${a ? `<p class="qj-p">${ka(a[1], e)}</p>` : ""}${d ? `<div class="qj-steps">${d}</div>` : ""}</div>`;
  }
  let s = a ? a[2] : r(n.desc);
  if (s) {
    l += `<div>${Xr(h0(labels.TaskDescribeFormat), e)}<p class="qj-p">${ka(s, e)}</p></div>`;
  }
  let p = Q2(n, r);
  if (p.length) {
    l += `<div>${Xr(h0(labels.TaskPrizeFormat), e)}<div class="qj-prizes">${p.map((h) => `<span>${ka(h, e)}</span>`).join("")}</div></div>`;
  }
  return l;
}
function P9(i, n, t) {
  let e = (o, a) =>
    o.length
      ? o
          .map(
            (r, l) =>
              `<div class="qj-sug${a ? " dim" : ""}"><span class="qj-n"><b>${l + 1}</b></span><span class="qj-ic"><i style="--ti:url(${v9(r.branch)})"></i></span><span class="qj-sug-m"><b>${ka(r.name, t)}</b><small>${r.branch ? `${t(r.branch)} · ` : ""}Cấp ${r.level}</small></span>` +
              (r.npc
                ? `<a href="#" class="qj-ap" data-npc="${t(r.npc)}">${t(r.npc)}</a><a href="#" class="qj-ap qj-go" data-npc="${t(r.npc)}" aria-label="Dẫn đường tới ${t(r.npc)}">${k9}</a>`
                : "") +
              "</div>",
          )
          .join("")
      : `<p class="qj-more">${t(n.TaskCommendListNothing)}</p>`;
  return `<div>${Xr(h0(n.TaskCommendFormat), t, "tc")}${e(i[1], false)}</div><div>${Xr(h0(n.TaskUnCommendFormat), t, "cn")}${e(i[2], true)}</div>`;
}
var en = "html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxtask";
var R9 = `
#jxtask{left:50%;top:50%;transform:translate(-50%,-50%);width:min(1040px,calc(100vw - 12px));height:min(720px,calc(100dvh - 12px - var(--sa-t,0px) - var(--sa-b,0px)))}
#jxtask .jxp-head{justify-content:flex-start;height:48px;padding:0 56px 0 16px}
#jxtask .jxp-body{display:grid;grid-template-columns:minmax(0,300px) minmax(0,1fr);gap:12px;padding:14px;min-height:0}
#jxtask .qj-well{display:flex;flex-direction:column;min-height:0;min-width:0}
#jxtask .qj-left{padding:10px 8px}
#jxtask .qj-h{flex:none;display:block;text-align:left;padding:2px 10px 8px}
#jxtask .qj-tree{flex:1;min-height:0;overflow:auto;padding:0;display:flex;flex-direction:column;gap:2px}
#jxtask .qj-right{display:flex;flex-direction:column;gap:12px;min-height:0;min-width:0}
#jxtask .qj-right>.qj-well{flex:1;padding:16px 4px 14px 18px}
#jxtask .qj-top{flex:none;display:flex;align-items:baseline;gap:10px;padding-right:14px;margin-bottom:12px}
#jxtask .qj-top .qj-h{padding:0}
#jxtask .qj-stepn{margin-left:auto}
#jxtask .qj-msg{flex:1;min-height:0;overflow:auto;padding:0 14px 0 0;display:flex;flex-direction:column;gap:14px}
#jxtask .qj-row{display:flex;align-items:center;gap:6px;flex:none;height:32px;padding:0 10px 0 calc(10px + var(--d,0) * 18px);box-sizing:border-box}
#jxtask .qj-row .qj-nm{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#jxtask .qj-chev{flex:none}
#jxtask .qj-cnt{flex:none;margin-left:auto}
#jxtask .qj-cols{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:24px;row-gap:10px}
#jxtask .qj-cols.one{grid-template-columns:minmax(0,1fr)}
#jxtask .qj-st{display:flex;gap:10px;align-items:flex-start;padding:5px 0}
#jxtask .qj-st>i{flex:none;width:18px;height:18px;margin-top:1px;border-radius:50%;box-sizing:border-box;display:flex;align-items:center;justify-content:center}
#jxtask .qj-st>span{min-width:0;overflow-wrap:anywhere}
#jxtask .qj-prizes{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}
#jxtask .qj-sug{display:flex;align-items:center;gap:10px;padding:6px 0}
#jxtask .qj-sug-m{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}
#jxtask .qj-bar{flex:none;display:flex;align-items:center;gap:8px;flex-wrap:wrap}
#jxtask .qj-bar[hidden]{display:none}
#jxtask .qj-bar .qj-sp{flex:1}
${en} .lg-well.qj-well{background:#18191C!important;border:1px solid rgba(255,255,255,.06)!important;border-radius:12px!important;box-shadow:none!important}
${en} .jxp-x{top:8px!important;right:10px!important;width:32px!important;height:32px!important}
${en} .qj-h,${en} .qj-sec{color:#8C9199!important;font:700 10.5px/1.4 var(--lg-font)!important;letter-spacing:.06em;text-transform:uppercase;opacity:1}
${en} .qj-sec{margin:0 0 4px}
${en} .qj-stepn,${en} .qj-cnt{color:#B9BDC4;font:500 12px var(--lg-font);font-variant-numeric:tabular-nums}
${en} .qj-cnt{color:#8C9199;font-size:11px}
${en} .qj-row{border-radius:8px;background:transparent;color:#D5D8DD;font:500 13px var(--lg-font);opacity:1;cursor:pointer}
${en} .qj-row:hover{background:rgba(255,255,255,.05)}
${en} .qj-row.root{color:#F2F3F5;font-weight:600}
${en} .qj-row.on{background:#43464C;color:#F2F3F5;font-weight:600}
${en} .qj-row:focus-visible{outline:2px solid #E6C27A;outline-offset:-2px}
${en} .qj-chev{color:#8C9199}${en} .qj-chev.open{color:#B9BDC4}
${en} .qj-msg{color:#D5D8DD;font:400 13px/20px var(--lg-font)}
${en} .qj-title{color:#E6C27A;font:600 18px/1.35 var(--lg-font)}
${en} .qj-prog{margin-top:8px;height:4px;border-radius:2px;background:rgba(255,255,255,.08);overflow:hidden}
${en} .qj-prog>i{display:block;height:100%;border-radius:2px;background:#E6C27A}
${en} .qj-p{margin:0;max-width:640px;color:#D5D8DD;font:400 13px/20px var(--lg-font);white-space:pre-wrap;overflow-wrap:anywhere}
${en} .qj-st{font:400 13px/20px var(--lg-font)}
${en} .qj-st.done{color:#8C9199}${en} .qj-st.done>i{background:rgba(127,214,140,.16);color:#7FD68C}
${en} .qj-st.now{color:#F2F3F5;font-weight:600}${en} .qj-st.now>i{border:2px solid #E6C27A}
${en} .qj-st.next{color:#B9BDC4}${en} .qj-st.next>i{border:1.5px solid rgba(255,255,255,.18)}
${en} .qj-prizes>span{padding:4px 10px;border-radius:8px;background:#2A2C30;border:1px solid rgba(255,255,255,.08);color:#F2F3F5;font:500 12.5px/18px var(--lg-font);font-variant-numeric:tabular-nums}
${en} .qj-more{margin:0;color:#8C9199;font:400 12px/18px var(--lg-font)}
${en} .qj-n{flex:none;width:18px;color:#8C9199;font:600 12px var(--lg-font);font-variant-numeric:tabular-nums;text-align:right}
${en} .qj-sug b{color:#F2F3F5;font:600 13px/18px var(--lg-font)}${en} .qj-sug.dim b{color:#B9BDC4;font-weight:500}
${en} .qj-sug small{color:#8C9199;font:400 11.5px/16px var(--lg-font);font-variant-numeric:tabular-nums}
${en} .qj-sug a.qj-ap{flex:none;font-size:12.5px}
${en} a.qj-ap{color:#E6C27A!important;text-decoration:underline;text-underline-offset:2px}${en} a.qj-ap:hover{color:#F2D9A6!important}
${en} .qj-c-y{color:#E6C27A}${en} .qj-c-w{color:#F2F3F5}${en} .qj-c-g{color:#7FD68C}${en} .qj-c-d{color:#8C9199}${en} .qj-c-r{color:#FF9B91}
${en} .qj-ask{color:#F2F3F5;font:500 13px/18px var(--lg-font)}
${en} .qj-bar button{height:36px!important;min-height:0!important;padding:0 16px!important;border-radius:8px!important;border:1px solid rgba(255,255,255,.10)!important;background:#34373C!important;
  color:#F2F3F5!important;font:500 13px var(--lg-font)!important;box-shadow:none!important;text-shadow:none!important;filter:none!important}
${en} .qj-bar button:hover{background:#3C3F45!important}
${en} .qj-bar button.go{border-color:#E6C27A!important;background:rgba(230,194,122,.14)!important;color:#F2D9A6!important;font-weight:600!important}
${en} .qj-bar button.go:hover{background:rgba(230,194,122,.22)!important}
${en} .qj-bar button.qj-danger{border-color:rgba(229,84,75,.45)!important;background:rgba(229,84,75,.10)!important;color:#FF9B91!important;font-weight:600!important}
${en} .qj-bar button.qj-danger:hover{background:rgba(229,84,75,.18)!important}
${en} :is(.qj-tree,.qj-msg){scrollbar-width:thin;scrollbar-color:#43464C transparent}
@media (pointer:coarse){${en} .jxp-x{top:6px!important}${en} .qj-row{height:40px}${en} .qj-bar button{height:44px!important}}
@media (max-width:620px){#jxtask .jxp-body{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,34%) minmax(0,1fr);padding:10px;gap:10px}
  #jxtask .qj-cols{grid-template-columns:minmax(0,1fr)}#jxtask .qj-right>.qj-well{padding:12px 4px 12px 14px}#jxtask .qj-msg{padding-right:10px}
  #jxtask .qj-bar button{flex:1 1 auto}}
@media (max-height:500px) and (min-width:621px){#jxtask .jxp-body{grid-template-columns:minmax(0,230px) minmax(0,1fr);padding:8px 10px 10px;gap:10px}
  #jxtask .qj-right{gap:8px}#jxtask .qj-right>.qj-well{padding:10px 4px 10px 14px}#jxtask .qj-top{margin-bottom:8px}#jxtask .qj-msg{gap:10px;padding-right:10px}
  #jxtask .qj-cols{column-gap:16px}}
.qj-pane{flex:1;min-height:0;overflow:auto;padding:6px;scrollbar-width:thin;font-size:13px;line-height:1.45}
.qj-row{display:block;padding:3px 6px;border-radius:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer}
.qj-row.hd{cursor:default;font-weight:600;opacity:.8}
.qj-row.br{opacity:.75}
.qj-row.on{background:var(--lg-btn-on,rgba(240,190,110,.35))}
.qj-line{white-space:pre-wrap;overflow-wrap:anywhere;margin:0 0 4px}
.qj-step{padding-left:1em}
.qj-act{display:flex;gap:6px;justify-content:flex-end;align-items:center;flex-wrap:wrap;margin:0 0 6px}
.qj-c-y{color:var(--lg-bronze,#f2cd8a)}.qj-c-w{color:var(--lg-text,#fff)}.qj-c-g{color:var(--lg-jade,#a8aaae)}.qj-c-d{color:var(--lg-text-2,#aaa)}.qj-c-r{color:#ff8a80}.qj-c-b{color:#8ab4ff}
a.qj-ap{color:var(--lg-jade,#a8aaae);text-decoration:underline;cursor:pointer}
#task-face{position:fixed;z-index:9999;left:11px;top:72px;width:min(274px,calc(100vw - 22px));max-height:min(390px,calc(100dvh - 84px));display:flex;flex-direction:column;padding:34px 10px 10px;box-sizing:border-box;pointer-events:auto}
#task-face .qj-pane{max-height:310px}
#task-face .qj-btns{display:flex;justify-content:flex-end;gap:6px;margin-top:8px;flex:none}
@media (max-width:620px){#task-face{left:50%;transform:translateX(-50%)}}
/* the gold skin in grey of Thinh's mockup (2026-11-08, "nhiệm vụ", then "dùng nền gray"), as Ưu đãi and Ngự Các: a charcoal
   window in an antique gold frame, an ink-wash palace behind the title, the list's roots with ivory icons, the picked one a gold
   plate; numbered quest rows in a diamond, the branch's icon, the NPC with a pin and an arrow that walks there */
${en}{isolation:isolate;background:radial-gradient(130% 70% at 50% 0%,#2A2D31 0%,#202327 55%,#1A1D21 100%)!important;border:1px solid #C9A04F!important;border-radius:14px!important;
  box-shadow:0 0 0 1px #05060D,inset 0 0 0 1px rgba(0,0,0,.55),inset 0 0 0 3px rgba(214,170,90,.2),0 24px 60px rgba(0,0,0,.6)!important;color:#E9E1CB}
${en} .qw-cn{position:absolute;left:-1px;bottom:-1px;width:120px;height:85px;z-index:4;pointer-events:none;background:url(${A}corner.webp) left bottom/contain no-repeat;filter:drop-shadow(0 1px 2px #000)}
${en} .qw-cn.r{left:auto;right:-1px;transform:scaleX(-1)}
${en} .jxp-head{position:relative;z-index:2;height:64px;padding:0 64px 0 14px!important;border:0!important;
  background:linear-gradient(to bottom,transparent 60%,#24272B 100%),url(${A}scene.webp) right 70px center/auto 100% no-repeat,#1D2024!important}
${en} .jxp-head>b{position:relative;display:flex!important;align-items:center;gap:6px}
${en} .jxp-head>b img{position:relative;z-index:2;width:50px;height:50px;margin:-6px 0 -8px -4px;object-fit:contain;filter:drop-shadow(0 2px 3px rgba(0,0,0,.7))}
${en} .qw-br{position:absolute;z-index:0;left:28px;top:52%;width:220px;height:44px;transform:translateY(-50%);background:url(${A}brush.webp) left center/100% 100% no-repeat;opacity:.92;pointer-events:none}
${en} .qw-ttl{position:relative;z-index:1;padding:0 18px 0 4px;white-space:nowrap;font:700 29px/1.15 ${SERIF}!important;letter-spacing:.5px;color:#F7D67E;-webkit-text-fill-color:transparent!important;
  background:linear-gradient(180deg,#FFF6D2 0%,#F6D27A 46%,#C98E2E 100%);-webkit-background-clip:text;background-clip:text;filter:drop-shadow(0 1px 0 #3B1C06) drop-shadow(0 2px 3px rgba(0,0,0,.75))}
${en} .jxp-x{top:13px!important;right:12px!important;width:38px!important;height:38px!important;border-radius:50%!important;border:1.5px solid #D9B064!important;
  background:radial-gradient(circle at 50% 35%,#3A3D42,#1C1F23 72%)!important;color:#F6EBD0!important;font:400 18px/35px var(--lg-font)!important;
  box-shadow:0 0 0 1px #000,0 2px 6px rgba(0,0,0,.6),inset 0 0 0 1px rgba(255,230,160,.22)!important}
#jxtask .jxp-body{position:relative;z-index:1;padding:4px 12px 14px 10px}
${en} .lg-well.qj-well{border:1px solid rgba(214,170,90,.38)!important;border-radius:12px!important;background:linear-gradient(180deg,rgba(46,49,53,.97),rgba(33,36,40,.97))!important;
  box-shadow:inset 0 0 0 1px rgba(0,0,0,.4),inset 0 1px 0 rgba(255,235,180,.07),0 4px 14px rgba(0,0,0,.45)!important}
${en} .lg-well.qj-left{background:url(${UI_HUD_REDRAW_NHIEMVU_BASE}lantern.webp) 4px bottom/62% auto no-repeat,url(${A}mtn.webp) left bottom/230% auto no-repeat,linear-gradient(180deg,rgba(46,49,53,.97),rgba(33,36,40,.97))!important}
${en} .qj-right>.qj-well{position:relative}
${en} .qj-right>.qj-well::after{content:"";position:absolute;top:-8px;right:10px;width:118px;height:118px;background:url(${UI_HUD_REDRAW_NHIEMVU_BASE}scroll.webp) center/contain no-repeat;filter:drop-shadow(0 4px 6px rgba(0,0,0,.6));pointer-events:none}
${en} .qj-msg,${en} .qj-top{position:relative;z-index:1}
${en} .qj-h{display:flex!important;align-items:center;gap:8px;color:#E2B866!important;font:700 12.5px/1.4 var(--lg-font)!important;letter-spacing:.06em}
${en} .qj-h::before{content:"◈";font-size:10px;color:#C9A04F}
${en} .qj-left>.qj-h::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,rgba(201,160,79,.7),transparent)}
${en} .qj-top .qj-h{padding:0}
${en} .qj-stepn{color:#D6CFBB;margin-right:120px}
${en} .qj-tree{gap:6px;padding:4px 2px}
${en} .qj-row{display:flex;height:44px;border-radius:8px;border:1px solid transparent;color:#E4DCC6;font:500 14.5px var(--lg-font)}
${en} .qj-row:hover{background:rgba(255,255,255,.04)}
${en} .qj-row.root,${en} .qj-row.hd{color:#F2E6C8;font-weight:600;opacity:1;cursor:pointer}
${en} .qj-row.root:not(:first-child){margin-top:4px}
${en} .qj-row:not(.root){height:40px;margin:0 4px 0 calc(10px + var(--d,0) * 6px);padding-left:14px;background:rgba(24,27,31,.75);border-color:rgba(214,170,90,.12)}
${en} .qj-row.on{background:radial-gradient(120% 150% at 50% 50%,#5E4024 0%,#3C2814 75%)!important;border-color:#F2CF78;color:#FFF3D6;font-weight:600;
  box-shadow:0 0 0 1px #6B4818,0 0 10px rgba(242,190,90,.5),inset 0 0 9px rgba(255,210,120,.32)}
${en} .qj-row.on::after{content:"›";margin-left:auto;padding-left:8px;color:#FFE3A0;font:600 20px/1 var(--lg-font)}
${en} .qj-row.on .qj-cnt+*,${en} .qj-row.on:has(.qj-cnt)::after{display:none}
${en} .qj-ti{flex:none;width:26px;height:26px;background:var(--ti) center/contain no-repeat;filter:drop-shadow(0 1px 1px rgba(0,0,0,.6))}
${en} .qj-chev{color:#D8CDB0}${en} .qj-chev.open{color:#E2B866}
${en} .qj-row.root:not([data-fold]) .qj-chev{visibility:hidden}
${en} .qj-sec+.qj-more::first-letter{text-transform:uppercase}
${en} .qj-cnt{color:#D6CFBB;font-size:13px}
${en} .qj-msg{color:#E4DCC6;font:400 13.5px/21px var(--lg-font)}
${en} .qj-title{align-self:flex-start;padding:2px 34px 4px 8px;margin-right:120px;background:url(${A}brush.webp) left center/100% 100% no-repeat;
  color:#F6D27A;font:700 28px/1.3 ${SERIF};text-shadow:0 1px 0 #3B1C06,0 2px 4px rgba(0,0,0,.8)}
${en} .qj-msg>div:first-child>.qj-title{margin-bottom:2px}
${en} .qj-prog{height:8px;border-radius:5px;background:#15181B;box-shadow:inset 0 1px 2px rgba(0,0,0,.8),0 0 0 1px rgba(214,170,90,.45)}
${en} .qj-prog>i{border-radius:5px;background:linear-gradient(180deg,#FFF2B8,#F2C452 50%,#C98E2C);box-shadow:0 0 8px rgba(255,200,90,.6)}
${en} .qj-sec{display:flex!important;align-items:center;gap:10px;min-height:36px;margin:4px 0 10px -6px!important;padding:0 14px 0 26px;box-sizing:border-box;
  clip-path:polygon(14px 0,100% 0,100% 100%,14px 100%,0 50%);background:linear-gradient(90deg,rgba(64,67,72,.95),rgba(44,47,51,.35));
  color:#F2E6C8!important;font:700 13.5px/1.3 var(--lg-font)!important;letter-spacing:.03em}
${en} .qj-sec::before{content:"◈";font-size:11px;color:#E2B866}
${en} .qj-sec:is(.tc,.cn)::before{content:"";flex:none;width:24px;height:24px;background:url(${UI_HUD_REDRAW_NHIEMVU_BASE}q-target.webp) center/contain no-repeat}
${en} .qj-sec.cn::before{background-image:url(${A}t-sumon.webp)}
${en} .qj-sec+.qj-more{padding:10px 0 14px;text-align:center;color:#B0B3B8;font-size:14px}
${en} .qj-sug{display:grid;grid-template-columns:52px 54px minmax(0,1fr) auto 42px;align-items:center;gap:12px;min-height:72px;margin:0 0 8px;padding:6px 10px 6px 12px;box-sizing:border-box;
  border:1px solid rgba(214,170,90,.2);border-radius:10px;background:linear-gradient(180deg,rgba(54,57,61,.96),rgba(38,41,45,.96));box-shadow:inset 0 1px 0 rgba(255,255,255,.04),0 1px 3px rgba(0,0,0,.4)}
${en} .qj-sug.dim{opacity:.85}
${en} .qj-n{justify-self:center;width:32px;height:32px;display:grid;place-items:center;transform:rotate(45deg);border:1.5px solid #D9B064;border-radius:3px;
  background:radial-gradient(circle,#4E3D27,#2A2116 80%);box-shadow:0 0 6px rgba(242,190,90,.3)}
${en} .qj-sug .qj-n b{transform:rotate(-45deg);color:#FBE3A6;font:700 16px/1 ${SERIF}}
${en} .qj-ic{width:52px;height:52px;box-sizing:border-box;border:1.5px solid #C9A04F;border-radius:7px;background:radial-gradient(circle at 50% 40%,#2C2F33,#15181B);
  display:grid;place-items:center;box-shadow:inset 0 0 0 1px rgba(0,0,0,.5)}
${en} .qj-ic i{width:38px;height:38px;background:var(--ti) center/contain no-repeat;filter:drop-shadow(0 1px 2px rgba(0,0,0,.7))}
${en} .qj-sug b{color:#F3E9CF;font:600 16px/21px var(--lg-font)}${en} .qj-sug.dim b{color:#D6CFBB}
${en} .qj-sug small{color:#B0B3B8;font:400 13px/18px var(--lg-font)}
${en} .qj-sug a.qj-ap:not(.qj-go){display:flex;align-items:center;gap:6px;justify-self:end;font-size:14.5px}
${en} .qj-sug a.qj-ap:not(.qj-go)::before{content:"";flex:none;width:14px;height:18px;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 18'%3E%3Cpath d='M7 0a7 7 0 0 0-7 7c0 5 7 11 7 11s7-6 7-11a7 7 0 0 0-7-7z' fill='%23E6B85C'/%3E%3Ccircle cx='7' cy='7' r='2.6' fill='%232A2D31'/%3E%3C/svg%3E") center/contain no-repeat}
${en} a.qj-ap.qj-go{grid-column:5;width:40px;height:40px;box-sizing:border-box;display:grid;place-items:center;border-radius:50%;border:1.5px solid #D9B064;text-decoration:none;
  background:radial-gradient(circle at 50% 35%,#3A3D42,#1C1F23 72%);color:#F6EBD0!important;box-shadow:0 0 0 1px #000,0 2px 5px rgba(0,0,0,.5)}
${en} a.qj-ap.qj-go:hover{border-color:#FFE3A0;box-shadow:0 0 0 1px #000,0 0 10px rgba(255,205,110,.5)}
${en} a.qj-ap{color:#F2C462!important;text-decoration-color:rgba(242,196,98,.7)}
${en} .qj-st.now>i{border-color:#F2C462}${en} .qj-st.done>i{background:rgba(127,214,140,.18)}
${en} .qj-prizes>span{border:1px solid rgba(214,170,90,.5);background:linear-gradient(180deg,rgba(96,66,32,.45),rgba(52,38,26,.45));color:#F7E3B0}
${en} .qj-more{color:#B0B3B8}
${en} .qj-bar button{height:40px!important;border-radius:999px!important;border:1.5px solid #C9A04F!important;background:linear-gradient(180deg,#3A3D42,#1C1F23)!important;color:#F2E6C8!important}
${en} .qj-bar button:hover{border-color:#FFE3A0!important}
${en} .qj-bar button.go{${PILL};font:700 15px/1 ${SERIF}!important}
${en} .qj-bar button.go:hover{background:${GOLD}!important;filter:brightness(1.06)}
${en} .qj-bar button.qj-danger{border-color:rgba(229,84,75,.6)!important;background:rgba(229,84,75,.12)!important;color:#FF9B91!important}
${en} :is(.qj-tree,.qj-msg){scrollbar-color:#6B5530 transparent}
@media (max-width:620px){${en} .lg-well.qj-left{background:linear-gradient(180deg,rgba(46,49,53,.97),rgba(33,36,40,.97))!important}${en} .jxp-head{height:56px;background-position:0 0,right 60px center,0 0!important}${en} .jxp-head>b img{width:40px;height:40px}${en} .qw-ttl{font-size:23px!important}
  ${en} .qw-br{width:170px;height:34px}${en} .jxp-x{top:9px!important}
  ${en} .qj-sug{grid-template-columns:36px minmax(0,1fr) 40px;grid-template-areas:"n m g" "n a g";gap:2px 10px;min-height:64px}
  ${en} .qj-n{grid-area:n;width:26px;height:26px}${en} .qj-sug .qj-n b{font-size:13px}${en} .qj-ic{display:none}${en} .qj-sug-m{grid-area:m}
  ${en} .qj-sug a.qj-ap:not(.qj-go){grid-area:a;justify-self:start;font-size:13px}${en} a.qj-ap.qj-go{grid-area:g;grid-column:auto}
  ${en} .qj-title{font-size:22px;margin-right:70px}${en} .qj-right>.qj-well::after{width:72px;height:72px;top:-4px}${en} .qj-stepn{margin-right:70px}
  ${en} .qw-cn{width:72px;height:52px}}
@media (max-height:500px) and (min-width:621px){${en} .jxp-head{height:48px}${en} .jxp-head>b img{width:38px;height:38px}${en} .qw-ttl{font-size:22px!important}
  ${en} .qw-br{left:22px;width:160px;height:32px}${en} .jxp-x{top:5px!important}${en} .qj-row{height:38px}${en} .qj-row:not(.root){height:34px}
  ${en} .qj-sug{grid-template-columns:40px 44px minmax(0,1fr) auto 36px;min-height:56px;gap:8px}${en} .qj-ic{width:44px;height:44px}${en} .qj-ic i{width:32px;height:32px}
  ${en} a.qj-ap.qj-go{width:34px;height:34px}${en} .qj-title{font-size:21px}${en} .qj-right>.qj-well::after{width:80px;height:80px}
  ${en} .qw-cn{width:70px;height:50px}}
`;
var G2 = false;
var Y2 = () => {
  if (G2) return;
  G2 = true;
  let i = document.createElement("style");
  i.id = "quest-window-style";
  i.textContent = R9;
  document.head.appendChild(i);
};
async function J2(i, { getState, travelTalk, toast, findNpc }) {
  try {
    let a = await (await fetch("/api/map/npcs")).json(),
      r = getState()?.player,
      l = (a.npcs || []).filter((s) => s.name === i),
      d =
        r &&
        l.reduce(
          (s, p) =>
            !s ||
            Math.hypot(p.x - r.x, p.y - r.y) < Math.hypot(s.x - r.x, s.y - r.y)
              ? p
              : s,
          null,
        );
    if (d) {
      travelTalk(d.x, d.y, d.idx);
      return;
    }
  } catch {}
  if (findNpc) {
    findNpc(i);
  } else {
    toast?.(`Không thấy ${i} trên bản đồ này`);
  }
}
function Z2(
  i,
  { send, text, escape: e, getState, travelTalk, toast, findNpc },
) {
  Y2();
  document.getElementById("task-face")?.remove();
  if (!i?.id) return;
  let d = document.createElement("div");
  d.id = "task-face";
  let s = i.mode === 1,
    p = (h) => {
      let g = h?.labels || {
          accept: "Tiếp nhận nhiệm vụ",
          finish: "Hoàn thành nhiệm vụ",
          quit: "Thoát",
        },
        u = h
          ? N9(h, i, {
              text,
              escape: e,
            })
          : U2(e(text(i.name)));
      d.innerHTML = `<button type="button" class="jxp-x" data-n aria-label="Đóng"><span>✕</span></button><div class="qj-pane lg-well">${u}</div><div class="qj-btns"><button type="button" data-y class="go">${e(s ? g.accept : g.finish)}</button><button type="button" data-n>${e(g.quit)}</button></div>`;
      d.querySelector("[data-y]").onclick = () => {
        d.remove();
        send("gtask", {
          call: s ? 40 : 41,
          task: i.id,
        });
      };
      for (let c of d.querySelectorAll("[data-n]"))
        c.onclick = () => d.remove();
    };
  d.addEventListener("click", (h) => {
    let g = h.target.closest("a.qj-ap");
    if (g) {
      h.preventDefault();
      J2(g.dataset.npc, {
        getState,
        travelTalk,
        toast,
        findNpc,
      });
    }
  });
  for (let h of [
    "pointerdown",
    "pointerup",
    "mousedown",
    "touchstart",
    "touchend",
    "dblclick",
    "wheel",
  ])
    d.addEventListener(h, (g) => g.stopPropagation());
  p(null);
  document.body.appendChild(d);
  Hc()
    .then((h) => {
      if (d.isConnected) {
        p(h);
      }
    })
    .catch(() => {});
}
export {
  Y2,
  UI_HUD_REDRAW_NHIEMVU_BASE,
  S9,
  Ec,
  la,
  V2,
  K2,
  A9,
  fx,
  C9,
  bx,
  P9,
  Gs,
  q9,
  mx,
  H9,
  ka,
  E9,
  w9,
  J2,
  Hc,
  X2,
  gx,
  Ks,
  Lc,
  Z2,
};
