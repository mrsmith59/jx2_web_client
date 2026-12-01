import {
  ra,
  xx,
  kc,
  sx,
  t9,
  $c,
  Vr,
  Z8,
} from "/src/quests/chapters/yangzhou.js";
var n9 = {
  name: "Công Tôn Thư",
  stages: [
    {
      t: 140,
      v: 1,
      npc: "Công Tôn Thư",
      map: 350,
      award: 20,
      tip: "Mang thư của Khấu Chuẩn đến Tương Dương cho Công Tôn Thư",
    },
    {
      t: 140,
      v: 2,
      ...ra,
      tip: "Đến Võ Đang sơn tìm Tử Hạc Chân Nhân",
    },
    {
      t: 140,
      v: 3,
      npc: "Kiếm Đồng",
      map: 218,
      tip: "Tìm thư kiếm nhị đồng ở Linh Bảo sơn",
    },
    {
      t: 140,
      v: 4,
      ...ra,
      tip: "Về bẩm báo Tử Hạc Chân Nhân",
    },
    {
      t: 140,
      v: 5,
      kill: xx,
      tip: "Giết hổ dữ ở Linh Bảo sơn lấy 10 cái hổ cốt",
    },
    {
      t: 140,
      v: 6,
      ...ra,
      tip: "Mang 10 hổ cốt cho Tử Hạc Chân Nhân",
      need: [
        [
          2,
          0,
          55,
          10,
          {
            hunt: xx,
          },
        ],
      ],
    },
    {
      t: 140,
      v: 7,
      npc: "Kiếm Đồng",
      map: 218,
      tip: "Đem Hổ Cốt Mân sơn đơn cho thư kiếm nhị đồng",
    },
    {
      t: 140,
      v: 8,
      ...ra,
      tip: "Đem chuyện bẩm báo lại với Tử Hạc Chân Nhân",
    },
    {
      t: 140,
      v: 9,
      npc: "Công Tôn Thư",
      map: 350,
      award: 22,
      tip: "Thông báo cho Công Tôn Thư",
    },
    {
      t: 140,
      v: 10,
      kill: kc,
      tip: "Tìm Liệp hộ Linh Bảo sơn dò la tin tức",
    },
    {
      t: 140,
      v: 11,
      npc: "Công Tôn Thư",
      map: 350,
      tip: "Đem cờ tiêu cục về cho Công Tôn Thư",
      need: [
        [
          2,
          0,
          56,
          1,
          {
            hunt: kc,
          },
        ],
      ],
    },
    {
      t: 140,
      v: 12,
      kill: kc,
      tip: "Đến Linh Bảo sơn đánh Liệp hộ mang 20 kiện hàng về",
    },
    {
      t: 140,
      v: 13,
      npc: "Công Tôn Thư",
      map: 350,
      tip: "Đến Linh Bảo sơn đánh Liệp hộ mang 20 kiện hàng về",
      need: [
        [
          2,
          0,
          57,
          20,
          {
            hunt: kc,
          },
        ],
      ],
    },
    {
      t: 140,
      v: 14,
      ...ra,
      award: 24,
      tip: "Đem hàng hóa đến Võ Đang cho Tử Hạc Chân Nhân kiểm chứng",
    },
    {
      t: 140,
      v: 15,
      kill: sx,
      tip: "Buộc thương khách, kiếm khách Mộ Tuyết sơn trang nói ra ám hiệu",
    },
    {
      t: 140,
      v: 16,
      npc: "Gia đinh Mộ Tuyết",
      map: 326,
      tip: "Nói ám hiệu với gia đinh Mộ Tuyết sơn trang",
    },
    {
      t: 140,
      v: 17,
      kill: sx,
      tip: "Đánh Thương khách, Kiếm khách lấy 1 Lệnh bài",
    },
    {
      t: 140,
      v: 18,
      npc: "Kim Phụng",
      map: 326,
      tip: "Đem Lệnh bài cho Kim Phụng",
      need: [
        [
          2,
          0,
          58,
          1,
          {
            hunt: sx,
          },
        ],
      ],
    },
    {
      t: 140,
      v: 19,
      ...ra,
      tip: "Về bẩm báo Tử Hạc Chân Nhân",
    },
    {
      t: 140,
      v: 20,
      kill: {
        mons: ["Ngân Hồ"],
        spots: {
          324: [1822, 3005],
        },
      },
      award: 31,
      tip: "Đánh bại Ngân Hồ ở Thất Tinh động",
    },
    {
      t: 140,
      v: 21,
      ...ra,
      tip: "Về bẩm báo Tử Hạc Chân Nhân",
    },
    {
      t: 140,
      v: 22,
      npc: "Công Tôn Thư",
      map: 350,
      tip: "Về gặp Công Tôn Thư",
    },
    {
      t: 140,
      v: 23,
      foe: "Kim Phụng",
      map: 326,
      spots: [[1496, 2945]],
      tip: "Đánh bại Cửu Đầu Kim Phụng",
    },
    {
      t: 140,
      v: 24,
      foe: "Kim Phụng",
      map: 326,
      spots: [[1496, 2945]],
      tip: "Đánh bại Cửu Đầu Kim Phụng",
    },
    {
      t: 140,
      v: 25,
      npc: "Thác Bạt Kỳ",
      map: 310,
      award: 26,
      tip: "Đem thư cho Thác Bạt Kỳ ở Kiếm Môn quan",
    },
    {
      t: 140,
      v: 26,
      kill: t9,
      tip: "Đánh bại đội quân tiên phong của Tây Hạ (20 Tống đao binh, 20 Tống quân tử sĩ)",
    },
    {
      t: 140,
      v: 28,
      npc: "Công Tôn Thư",
      map: 350,
      tip: "Về bẩm báo Công Tôn Thư",
    },
    {
      t: 140,
      v: 29,
      kill: {
        mons: null,
        spots: {
          310: [1385, 2964],
        },
      },
      tip: "Tìm Bố Trận đồ Tây Hạ ở Kiếm Môn quan",
    },
    {
      t: 140,
      v: 30,
      npc: "Công Tôn Thư",
      map: 350,
      award: 28,
      tip: "Đem Bố Trận đồ cho Công Tôn Thư",
    },
    {
      t: 140,
      v: 31,
      kill: {
        mons: ["Tây Hạ Tướng Lĩnh"],
        spots: {
          310: [1357, 2928],
        },
      },
      tip: "Đánh bại 3 tên tướng lĩnh Tây Hạ ở Kiếm Môn quan",
    },
    {
      t: 140,
      v: 32,
      npc: "Công Tôn Thư",
      map: 350,
      tip: "Về gặp Công Tôn Thư",
    },
    {
      t: 140,
      v: 33,
      kill: $c,
      tip: "Tìm 10 Nhất Phẩm bài ở Kiếm Các Thục đạo",
    },
    {
      t: 140,
      v: 34,
      npc: "Công Tôn Thư",
      map: 350,
      tip: "Đem 10 Nhất Phẩm bài cho Công Tôn Thư",
      need: [
        [
          2,
          0,
          63,
          10,
          {
            hunt: $c,
          },
        ],
      ],
    },
    {
      t: 140,
      v: 35,
      npc: "Thác Bạt Kỳ",
      map: 310,
      award: 30,
      tip: "Đến Kiếm Môn quan gặp Thác Bạt Kỳ",
    },
    {
      t: 140,
      v: 36,
      kill: {
        mons: ["Gia Luật Bá Nham"],
        spots: {
          309: [1456, 3204],
        },
      },
      tip: "Đánh bại Gia Luật Bá Nham",
    },
    {
      t: 140,
      v: 37,
      npc: "Công Tôn Thư",
      map: 350,
      tip: "Về bẩm báo Công Tôn Thư",
    },
    {
      t: 140,
      v: 38,
      npc: "Độc Si",
      map: 305,
      tip: "Đến Đường Môn tìm Độc Si",
    },
    {
      t: 140,
      v: 39,
      kill: {
        mons: ["Nữ Hiệp Khách"],
        spots: {
          317: [1495, 2968],
        },
      },
      tip: "Lấy 10 phần độc dược từ Nữ Hiệp Khách ở Trúc Ty động",
    },
    {
      t: 140,
      v: 40,
      npc: "Độc Si",
      map: 305,
      tip: "Mang độc dược và dược liệu cho Độc Si",
      need: [
        [
          2,
          0,
          65,
          10,
          {
            hunt: {
              mons: ["Nữ Hiệp Khách"],
              spots: {
                317: [1495, 2968],
              },
            },
          },
        ],
        [1, 2, 3, 10, Vr("Cần 10 Hoàng liên")],
        [1, 3, 11, 5, Vr("Cần 5 dược liệu (1,3,11)")],
      ],
    },
    {
      t: 140,
      v: 41,
      kill: $c,
      tip: "Lấy được 5 phần thuốc giải từ Thích khách Nhất Phẩm đường",
    },
    {
      t: 140,
      v: 42,
      npc: "Công Tôn Thư",
      map: 350,
      tip: "Đem 5 phần thuốc giải cho Công Tôn Thư",
      need: [
        [
          2,
          0,
          66,
          5,
          {
            hunt: $c,
          },
        ],
      ],
    },
    {
      t: 140,
      v: 43,
      kill: {
        mons: ["Rương độc dược"],
        spots: {
          309: [1382, 3186],
        },
      },
      tip: "Phá hủy 5 rương độc dược ở Kiếm Các thục đạo",
    },
    {
      t: 140,
      v: 44,
      npc: "Công Tôn Thư",
      map: 350,
      tip: "Về bẩm báo Công Tôn Thư",
    },
    {
      t: 140,
      v: 45,
      npc: "Lạc Phách Sơn tặc",
      map: 311,
      award: 32,
      tip: "Đến Phục Ngưu sơn dò la tin tức",
    },
    {
      t: 140,
      v: 46,
      kill: Z8,
      tip: "Giết 15 Liêu đao binh, 15 Liêu thương quân, 15 Liêu Tiễn binh",
    },
    {
      t: 140,
      v: 49,
      npc: "Lạc Phách Sơn tặc",
      map: 311,
      tip: "Về gặp Lạc Phách Sơn tặc",
    },
    {
      t: 140,
      v: 50,
      ...ra,
      tip: "Tìm Tử Hạc Chân Nhân nghĩ cách",
    },
    {
      t: 140,
      v: 51,
      kill: {
        mons: ["Tà Tăng"],
        spots: {
          311: [1439, 3032],
        },
      },
      tip: "Tìm 10 Thiên Nhãn Chu, 5 Hắc Khuyển Linh huyết",
    },
    {
      t: 140,
      v: 52,
      ...ra,
      tip: "Tìm 10 Thiên Nhãn Chu, 5 Hắc Khuyển Linh huyết",
      need: [
        [
          2,
          0,
          68,
          10,
          {
            hunt: {
              mons: ["Tà Tăng"],
              spots: {
                311: [1439, 3032],
              },
            },
          },
        ],
        [2, 2, 33, 5, Vr("Cần 5 Hắc Khuyển Linh huyết")],
      ],
    },
    {
      t: 140,
      v: 53,
      npc: "Lạc Phách Sơn tặc",
      map: 311,
      tip: "Đem Thiên Linh Phá Tà Châu cho Lạc Phách Sơn tặc",
    },
    {
      t: 140,
      v: 54,
      npc: "Công Tôn Thư",
      map: 350,
      tip: "Mang bản đồ cho Công Tôn Thư",
    },
    {
      t: 144,
      v: 1,
      ...ra,
      award: 36,
      tip: "Hỏi Tử Hạc Chân Nhân cách phá pháp sư Tây Hạ",
    },
    {
      t: 144,
      v: 2,
      ...ra,
      tip: "Tìm 10 Huyền Hạc Linh huyết, 10 Bích Huyết sa cho Tử Hạc Chân Nhân",
      need: [
        [2, 2, 35, 10, Vr("Cần 10 Huyền Hạc Linh huyết")],
        [2, 2, 32, 10, Vr("Cần 10 Bích Huyết sa")],
      ],
    },
    {
      t: 144,
      v: 3,
      kill: {
        mons: ["Pháp Sư Tây Hạ"],
        spots: {
          311: [1352, 3117],
        },
      },
      tip: "Mang Phá Chú thủy tiêu diệt 3 Pháp Sư Tây Hạ",
    },
    {
      t: 141,
      v: 1,
      npc: "Tổng binh",
      map: 350,
      award: 34,
      tip: "Gặp Tổng binh Tương Dương",
    },
    {
      t: 141,
      v: 2,
      use: [2, 0, 70],
      map: 311,
      at: [1542, 3049],
      tip: "Phóng hỏa gác canh quân Liêu (Lầu canh Đông Sơn)",
    },
    {
      t: 143,
      v: 0,
      also: [
        [141, 2],
        [142, 1],
      ],
      use: [2, 0, 70],
      map: 311,
      at: [1354, 2856],
      tip: "Phóng hỏa gác canh quân Liêu (Lầu canh Tây Sơn)",
    },
    {
      t: 141,
      v: 3,
      npc: "Tổng binh",
      map: 350,
      tip: "Về báo cho Tổng binh Tương Dương",
    },
    {
      t: 141,
      v: 4,
      use: [2, 0, 70],
      map: 311,
      at: [1544, 2686],
      tip: "Phóng hỏa đốt lương thực quân Liêu",
    },
    {
      t: 140,
      v: 56,
      npc: "Công Tôn Thư",
      map: 350,
      tip: "Về bẩm báo Công Tôn Thư",
    },
    {
      t: 140,
      v: 57,
      npc: "Lạc Phách Sơn tặc",
      map: 311,
      award: 40,
      tip: "Đến Phục Ngưu sơn tìm Lạc Phách Sơn tặc hỏi thăm",
    },
    {
      t: 140,
      v: 58,
      kill: {
        mons: ["Đầu lĩnh Sơn tặc"],
        spots: {
          322: [1491, 3323],
        },
      },
      tip: "Đánh bại Phục Ngưu Sơn Đại Vương ở Long Hổ động",
    },
    {
      t: 140,
      v: 59,
      npc: "Công Tôn Thư",
      map: 350,
      tip: "Đem mật thư cho Công Tôn Thư",
    },
    {
      t: 140,
      v: 61,
      done: true,
    },
  ],
};
var Is = ["Nhiệm vụ Giang Tân thôn"];
var e9 = xx;
var lx = {
  327: [1471, 2942],
};
export { Is, e9, lx, n9 };
