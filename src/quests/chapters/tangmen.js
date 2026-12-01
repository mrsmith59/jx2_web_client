var o9 = {
  name: "Đường Xuân",
  stages: [
    {
      t: 147,
      v: 0,
      use: [2, 0, 100],
      award: 36,
      tip: "Xem Phi Bộc Kim Châm lấy từ thi thể Lôi Thắng",
    },
    {
      t: 147,
      v: 1,
      npc: "Đường Xuân",
      map: 305,
      tip: "Đến Đường Môn tìm Đường Xuân",
    },
    {
      t: 147,
      v: 2,
      npc: "Đường Xuân",
      map: 305,
      tip: "Đến Vân Mộng Trạch lấy 20 cái đuôi bò cạp về cho Đường Xuân",
      need: [
        [
          2,
          0,
          102,
          20,
          {
            hunt: {
              mons: ["Bò cạp"],
              spots: {
                151: [1526, 2811],
              },
            },
          },
        ],
      ],
    },
    {
      t: 148,
      v: 1,
      npc: "Trương Bá Hán",
      map: 150,
      award: 45,
      tip: "Gặp Trương Bá Hán ở Dương Châu",
    },
    {
      t: 148,
      v: 2,
      npc: "Trương Bá Hán",
      map: 150,
      tip: "Đến Vũ Di sơn tìm tay nải Trương Bá Hán",
      need: [
        [
          2,
          0,
          144,
          1,
          {
            hunt: {
              mons: ["Túi tầm thường"],
              spots: {
                107: [1573, 2939],
              },
            },
          },
        ],
      ],
    },
    {
      t: 148,
      v: 3,
      npc: "Lý Tiến Dũng",
      map: 150,
      picks: ["Chuyện Vũ Di sơn"],
      tip: "Hỏi Lý Tiến Dũng chuyện Vũ Di Sơn",
    },
    {
      t: 148,
      v: 4,
      npc: "Lý Tiến Dũng",
      map: 150,
      picks: ["Chuyện Vũ Di sơn"],
      tip: "Đến Vũ Di sơn tìm tấm da Thương Viên về cho Lý Tiến Dũng",
      need: [
        [
          2,
          0,
          145,
          1,
          {
            hunt: {
              mons: ["Thương Viên"],
              spots: {
                107: [1373, 2890],
              },
            },
          },
        ],
      ],
    },
    {
      t: 148,
      v: 5,
      npc: "Lý Tiến Dũng",
      map: 150,
      picks: ["Chuyện Vũ Di sơn"],
      tip: "Đến Vũ Di sơn tìm 1 lông ngân hồ về cho Lý Tiến Dũng",
      need: [
        [
          2,
          0,
          146,
          1,
          {
            hunt: {
              mons: ["Ngân Hồ"],
              spots: {
                107: [1389, 3082],
              },
            },
          },
        ],
      ],
    },
    {
      t: 148,
      v: 6,
      npc: "Lưu Huyền Thanh",
      map: 150,
      tip: "Tìm Lưu Huyền Thanh hỏi chuyện Lưỡng Thủy động",
    },
    {
      t: 148,
      v: 7,
      kill: {
        mons: ["Thương Thần"],
        spots: {
          112: [1731, 2965],
        },
      },
      tip: "Giúp Lưu Huyền Thanh trừng trị 30 tên Thương thần",
    },
    {
      t: 148,
      v: 8,
      npc: "Lưu Huyền Thanh",
      map: 150,
      tip: "Về gặp Lưu Huyền Thanh",
    },
    {
      t: 148,
      v: 9,
      npc: "Lưu Huyền Thanh",
      map: 150,
      tip: "Đến gần (1694, 2987) ở Lưỡng Thủy động tầng 1 rồi dùng Bình rỗng để lấy cát",
      need: [
        [
          2,
          0,
          148,
          1,
          {
            use: {
              item: [2, 0, 147],
              map: 112,
              at: [1694, 2987],
              radius: 25,
            },
          },
        ],
      ],
    },
    {
      t: 148,
      v: 10,
      npc: "Thu Dung",
      map: 150,
      tip: "Đến Túy Xuân lầu Dương Châu tìm Thu Dung cô nương",
    },
    {
      t: 148,
      v: 11,
      npc: "Tưởng Duy",
      map: 150,
      tip: "Đến Dương Châu tìm Tưởng Duy hỏi Thiên Hương phấn",
    },
    {
      t: 148,
      v: 12,
      npc: "Tưởng Duy",
      map: 150,
      tip: "Tìm nguyên liệu Thiên Hương phấn cho Tưởng Duy",
      need: [
        [
          2,
          1,
          13,
          1,
          {
            hunt: {
              mons: ["Ong vàng"],
              spots: {
                202: [1465, 2908],
              },
            },
          },
        ],
        [
          2,
          1,
          57,
          1,
          {
            hunt: {
              mons: ["Nữ Kiếm hào"],
              spots: {
                325: [1557, 3250],
              },
            },
          },
        ],
        [
          2,
          1,
          26,
          1,
          {
            hunt: {
              mons: ["Âm Hồn", "Âm Hồn1"],
              spots: {
                306: [1428, 2754],
              },
            },
          },
        ],
        [
          2,
          2,
          30,
          1,
          {
            none: "Cần 1 Chu sa (không bán ở tiệm nào, phải tự kiếm)",
          },
        ],
      ],
    },
    {
      t: 148,
      v: 13,
      npc: "Thu Dung",
      map: 150,
      tip: "Mang Thiên Hương phấn cho Thu Dung",
    },
    {
      t: 148,
      v: 14,
      npc: "Thu Dung",
      map: 150,
      tip: "Đánh Xi Hỏa giáo đồ ở Lưỡng Thủy động tầng 2 lấy Tử Phụng Kim Thoa",
      need: [
        [
          2,
          0,
          303,
          1,
          {
            hunt: {
              mons: ["Xi Hỏa giáo đồ"],
              spots: {
                113: [1637, 3165],
              },
            },
          },
        ],
      ],
    },
    {
      t: 148,
      v: 15,
      kill: {
        mons: ["Thượng Cổ Hỏa Kỳ Lân"],
        spots: {
          113: [1669, 3225],
        },
      },
      award: 50,
      tip: "Đến Lưỡng Thủy động tầng 2 đánh bại Hỏa Kỳ lân",
    },
    {
      t: 148,
      v: 16,
      npc: "Thu Dung",
      map: 150,
      tip: "Về gặp Thu Dung",
    },
    {
      t: 147,
      v: 4,
      npc: "Đường Xuân",
      map: 305,
      tip: "Về Đường Môn gặp Đường Xuân",
    },
    {
      t: 147,
      v: 5,
      npc: "Đường Ninh",
      map: 107,
      tip: "Tìm Đường Ninh hỏi thăm",
    },
    {
      t: 147,
      v: 6,
      npc: "Hạ Hầu Cầm",
      map: 150,
      tip: "Đến Dương Châu tìm Hạ Hầu Cầm",
    },
    {
      t: 147,
      v: 7,
      npc: "Hạ Hầu Cầm",
      map: 150,
      picks: ["Liên quan Hạ Hầu Liên", "Máu của hỏa kỳ lân đây"],
      tip: "Đem máu Hỏa Kỳ Lân cho Hạ Hầu Cầm",
    },
    {
      t: 147,
      v: 8,
      done: true,
    },
  ],
};
var a9 = {
  name: "Phùng Đồng Nhi",
  stages: [
    {
      t: 146,
      v: 0,
      use: [2, 0, 101],
      tip: "Đọc bức thư lấy từ thi thể Lôi Thắng",
    },
    {
      t: 146,
      v: 1,
      npc: "Phùng Đồng Nhi",
      map: 150,
      tip: "Đem thư cho Phùng Đồng Nhi ở Dương Châu",
    },
    {
      t: 146,
      v: 2,
      done: true,
    },
  ],
};
var r9 = {
  name: "Viễn Tinh",
  stages: [
    {
      t: 149,
      v: 0,
      npc: "Viễn Tinh",
      map: 108,
      level: 50,
      tip: "Gặp Viễn Tinh ở Bắc Tuyền Châu",
    },
    {
      t: 149,
      v: 1,
      kill: {
        mons: ["Ngư Quái Đầu Mục"],
        spots: {
          103: [1673, 3431],
        },
      },
      tip: "Đến Đông Hải Hải Tân giết Đầu mục ngư quái",
    },
    {
      t: 149,
      v: 2,
      npc: "Viễn Tinh",
      map: 108,
      tip: "Đem ngọc bội về cho Viễn Tinh",
    },
    {
      t: 149,
      v: 3,
      npc: "Lý Tiến Dũng",
      map: 150,
      picks: ["Chuyện Đông Hải"],
      tip: "Đến Dương Châu tìm Lý Tiến Dũng hỏi thăm",
    },
    {
      t: 149,
      v: 4,
      npc: "Lý Tiến Dũng",
      map: 150,
      picks: ["Chuyện Đông Hải"],
      tip: "Lấy 5 áo, 5 quần của Đông Hải Thủy Tộc",
      need: [
        [
          2,
          0,
          305,
          5,
          {
            hunt: {
              mons: ["Đông Hải Thủy Tộc"],
              spots: {
                103: [1726, 3127],
              },
            },
          },
        ],
        [
          2,
          0,
          306,
          5,
          {
            hunt: {
              mons: ["Đông Hải Thủy Tộc Binh sĩ"],
              spots: {
                103: [1730, 3368],
              },
            },
          },
        ],
      ],
    },
    {
      t: 149,
      v: 5,
      npc: "Viễn Tinh",
      map: 108,
      picks: ["Nói sự thật"],
      tip: "Nói sự thật với Viễn Tinh",
    },
    {
      t: 149,
      v: 6,
      done: true,
    },
    {
      t: 149,
      v: 7,
      done: true,
    },
  ],
};
var uo = {
  npc: "Trịnh Quán Chi",
  map: 400,
};
var jo = {
  npc: "Cao Thăng Tuyền",
  map: 400,
};
var Tc = {
  npc: "Tộc trưởng Miêu Lĩnh",
  map: 408,
};
var p0 = (i) => ({
  talk: {
    npc: "Chủ tửu lầu",
    map: i,
    picks: ["Mua 1 phần"],
  },
});
var F2 = "Đánh bại giáo đồ Xi Hỏa ở Vũ Lăng";
var _2 = {
  kill: {
    mons: ["Xi Hỏa Xích giáo đồ"],
    spots: {
      406: [1473, 3004],
    },
  },
  award: 35,
  sharedTip: F2,
  tip: "Đến Vũ Lăng sơn đánh bại 15 tên Xi Hỏa Xích Giáo Đồ",
};
var s9 = {
  kill: {
    mons: ["Xi Hỏa Bạch giáo đồ", "Xi Hỏa Hắc giáo đồ"],
    spots: {
      405: [1472, 3089],
    },
  },
  award: 35,
  sharedTip: F2,
  tip: "Đến Chân núi Vũ Lăng đánh 10 Xi Hỏa Bạch Giáo Đồ và 10 Xi Hỏa Hắc Giáo Đồ",
};
export { uo, jo, _2, s9, Tc, p0, a9, o9, r9 };
