var J8 = {
  name: "Hạ Hầu Cầm",
  stages: [
    {
      t: 117,
      v: 0,
      use: [2, 0, 40],
      award: 18,
      tip: "Đọc mật hàm của Chương Vĩ Cương",
    },
    {
      t: 117,
      v: 1,
      npc: "Hạ Hầu Cầm",
      map: 150,
      tip: "Đem mật hàm giao cho Hạ Hầu Cầm ở Dương Châu",
    },
    {
      t: 118,
      v: 1,
      npc: "Hạ Hầu Cầm",
      map: 150,
      tip: "Nghe Hạ Hầu Cầm kể chuyện Trường Ca Môn",
    },
    {
      t: 118,
      v: 2,
      kill: {
        mons: ["Hồ Ly"],
        spots: {
          106: [1436, 3083],
        },
      },
      tip: "Giết 20 con hồ ly ở Long Tuyền Thôn",
    },
    {
      t: 118,
      v: 3,
      npc: "Hạ Hầu Cầm",
      map: 150,
      tip: "Về gặp Hạ Hầu Cầm",
    },
    {
      t: 119,
      v: 1,
      npc: "Hạ Hầu Cầm",
      map: 150,
      tip: "Nhận thư của Hạ Hầu Cầm",
    },
    {
      t: 127,
      v: 1,
      npc: "Triệu Diên Niên",
      map: 200,
      tip: "Đưa thư của Hạ Hầu Cầm cho Triệu Diên Niên",
    },
    {
      t: 128,
      v: 1,
      npc: "Gia Cát Kỳ",
      map: 304,
      tip: "Đưa thư của Hạ Hầu Cầm cho Gia Cát Kỳ",
    },
    {
      t: 129,
      v: 1,
      npc: "Công Tôn Thư",
      map: 350,
      tip: "Đưa thư của Hạ Hầu Cầm cho Công Tôn Thư",
    },
    {
      t: 119,
      v: 5,
      npc: "Hạ Hầu Cầm",
      map: 150,
      tip: "Về phục mệnh Hạ Hầu Cầm",
    },
    {
      t: 119,
      v: 6,
      npc: "Hạ Hầu Cầm",
      map: 150,
      award: 20,
      tip: "Nghe Hạ Hầu Cầm nói về bệnh của Hạ Hầu Liên",
    },
    {
      t: 119,
      v: 7,
      npc: "Trần Mẫn",
      map: 150,
      tip: "Giúp Hạ Hầu Cầm tìm đại phu Trần Mẫn",
    },
    {
      t: 119,
      v: 8,
      kill: {
        mons: ["Hổ"],
        spots: {
          218: [1788, 3611],
          204: [1491, 3436],
        },
      },
      tip: "Tìm Hoàng hổ linh cốt cho Trần Mẫn",
    },
    {
      t: 119,
      v: 9,
      npc: "Trần Mẫn",
      map: 150,
      tip: "Tìm Hoàng hổ linh cốt cho Trần Mẫn",
      need: [
        [
          2,
          0,
          44,
          1,
          {
            hunt: {
              mons: ["Hổ"],
              spots: {
                218: [1788, 3611],
                204: [1491, 3436],
              },
            },
          },
        ],
      ],
    },
    {
      t: 119,
      v: 10,
      npc: "Hạ Hầu Liên",
      map: 150,
      tip: "Mang thuốc giải cho Hạ Hầu Liên",
    },
    {
      t: 119,
      v: 11,
      npc: "Hạ Hầu Cầm",
      map: 150,
      tip: "Về gặp Hạ Hầu Cầm",
    },
    {
      t: 119,
      v: 12,
      npc: "Hạ Hầu Cầm",
      map: 150,
      tip: "Nghe Hạ Hầu Cầm nói về giá binh khí",
    },
    {
      t: 119,
      v: 13,
      npc: "Mãnh Nham",
      map: 150,
      award: 25,
      tip: "Hỏi Mãnh Nham về nguyên liệu chế tạo binh khí",
    },
    {
      t: 119,
      v: 14,
      npc: "Mãnh Nham",
      map: 150,
      tip: "Đến Long Tuyền Thôn đánh thảo khấu lấy 20 Sinh Thiết",
      need: [
        [
          2,
          0,
          98,
          20,
          {
            hunt: {
              mons: ["Thảo Khấu"],
              spots: {
                106: [1429, 2955],
              },
            },
          },
        ],
      ],
    },
    {
      t: 119,
      v: 15,
      npc: "Hướng Ty Thanh",
      map: 106,
      award: 30,
      tip: "Đến Long Tuyền Thôn tìm Hướng Ti Thanh",
    },
    {
      t: 119,
      v: 16,
      npc: "Hướng Ty Thanh",
      map: 106,
      tip: "Đến Vân Mộng Trạch giết cóc độc lấy 3 cái Thiềm Tô",
      need: [
        [
          2,
          0,
          99,
          3,
          {
            hunt: {
              mons: ["Cóc độc"],
              spots: {
                151: [1513, 3047],
              },
            },
          },
        ],
      ],
    },
    {
      t: 119,
      v: 17,
      npc: "Trần Mẫn",
      map: 150,
      tip: "Tìm đại phu Trần Mẫn xem thử có phải thuốc giải không",
    },
    {
      t: 119,
      v: 18,
      npc: "Hạ Hầu Cầm",
      map: 150,
      tip: "Hỏi ý kiến Hạ Hầu Cầm",
    },
    {
      t: 119,
      v: 19,
      npc: "Hạ Hầu Liên",
      map: 150,
      tip: "Đem cao Thiên Thiềm Hóa Độc cho Liên Nhi",
    },
    {
      t: 119,
      v: 20,
      npc: "Hạ Hầu Cầm",
      map: 150,
      tip: "Đem sự việc nói lại với Hạ Hầu Cầm",
    },
    {
      t: 119,
      v: 21,
      npc: "Thi thể của Lôi Thắng",
      map: 111,
      award: 34,
      tip: "Đến Thanh Khê động giải vây Lôi Thắng",
    },
    {
      t: 119,
      v: 22,
      npc: "Hạ Hầu Cầm",
      map: 150,
      tip: "Hồi báo Hạ Hầu Cầm",
    },
    {
      t: 119,
      v: 23,
      npc: "Hạ Hầu Cầm",
      map: 150,
      tip: "Lục soát thi thể của Lôi Thắng",
      need: [
        [
          2,
          0,
          103,
          1,
          {
            talk: {
              npc: "Thi thể của Lôi Thắng",
              map: 111,
            },
          },
        ],
      ],
    },
    {
      t: 119,
      v: 24,
      npc: "Hạ Hầu Cầm",
      map: 150,
      tip: "Đánh Thiên Âm võ sĩ trong Thanh Khê động đoạt nửa tấm bản đồ",
      need: [
        [
          2,
          0,
          104,
          1,
          {
            hunt: {
              mons: ["Thiên Âm Võ Sĩ"],
              spots: {
                111: [1773, 3024],
              },
            },
          },
        ],
      ],
    },
    {
      t: 119,
      v: 25,
      use: [2, 0, 105],
      map: 107,
      at: [1337, 3132],
      tip: "Mang cuốc và bản đồ thần bí lên Vũ Di sơn tìm bảo vật",
      need: [
        [
          0,
          200,
          13,
          1,
          {
            buy: {
              npc: "Chủ Tạp hóa",
              map: 150,
            },
          },
        ],
      ],
    },
    {
      t: 119,
      v: 26,
      npc: "Hạ Hầu Cầm",
      map: 150,
      tip: "Mang bảo vật thần bí cho Hạ Hầu Cầm",
    },
    {
      t: 119,
      v: 27,
      npc: "Đường Ninh",
      map: 107,
      tip: "Đem bảo vật thần bí giao cho Đường Ninh ở Vũ Di sơn",
    },
    {
      t: 119,
      v: 28,
      npc: "Hạ Hầu Cầm",
      map: 150,
      tip: "Chuyển lời với Hạ Hầu Cầm",
    },
    {
      t: 119,
      v: 29,
      done: true,
    },
  ],
};
var ra = {
  npc: "Tử Hạc chân nhân",
  map: 312,
  picks: ["Vấn an chân nhân"],
};
var xx = {
  mons: ["Hổ"],
  spots: {
    218: [1788, 3611],
    204: [1491, 3436],
  },
};
var kc = {
  mons: ["Liệp Hộ"],
  spots: {
    218: [1612, 3364],
  },
};
var sx = {
  mons: null,
  spots: {
    326: [1504, 2929],
  },
};
var $c = {
  mons: null,
  spots: {
    309: [1386, 3060],
  },
};
var Z8 = {
  mons: ["Liêu đao binh", "Liêu thương quân", "Liêu tiễn binh"],
  spots: {
    311: [1502, 2867],
  },
  by: {
    "Liêu đao binh": {
      311: [1512, 2828],
    },
    "Liêu thương quân": {
      311: [1502, 2867],
    },
    "Liêu tiễn binh": {
      311: [1471, 2786],
    },
  },
};
var t9 = {
  mons: ["Tống đao binh", "Tống quân tử sĩ"],
  spots: {
    310: [1385, 2964],
  },
  by: {
    "Tống đao binh": {
      310: [1493, 3014],
    },
    "Tống quân tử sĩ": {
      310: [1385, 2964],
    },
  },
};
var Vr = (i) => ({
  none: `${i} (kỹ năng sống, phải tự kiếm)`,
});
export { ra, xx, kc, sx, t9, $c, Vr, Z8, J8 };
