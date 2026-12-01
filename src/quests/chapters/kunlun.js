import { Sc, Ka, D2, x9, p9 } from "/src/quests/chapters/changge.js";
var u9 = {
  name: "Diệp Tử Thu",
  stages: [
    {
      t: 2032,
      v: 1,
      ...Sc,
      award: 75,
      tip: "Đến Quỷ Môn Hồi Lang điều tra chuyện đệ tử Côn Lôn đến Trung Nguyên",
    },
    {
      t: 2032,
      v: 2,
      ...Ka,
      tip: "Mang bình đựng hồn về Côn Lôn giao cho Diệp Tử Thu",
    },
    {
      t: 2032,
      v: 3,
      ...Sc,
      tip: "Đưa Côn Lôn Tiên Đơn cho các đệ tử Quỷ Môn Hồi Lang đang bị thương",
    },
    {
      t: 2032,
      v: 4,
      use: [2, 0, 757],
      map: 328,
      summon: "Chúa Oán Hồn",
      refetch: Sc,
      tip: "Dùng Cô Hồn Tôn dẫn dụ Chúa Oán Hồn xuất hiện và tiêu diệt",
    },
    {
      t: 2032,
      v: 5,
      ...Sc,
      tip: "Báo cho đệ tử Côn Lôn bị thương biết",
    },
    {
      t: 2032,
      v: 6,
      ...Ka,
      tip: "Đưa đạo phù cho Diệp Tử Thu",
    },
    {
      t: 2032,
      v: 7,
      ...D2,
      tip: "Đến Thiên Sư Mật Cảnh gặp đệ tử Côn Lôn",
    },
    {
      t: 2032,
      v: 8,
      foe: "Cô Lâu vương",
      map: 329,
      spots: [[1620, 3354]],
      picksBy: {
        t: 2036,
        list: x9,
      },
      tip: "Đọc chú giải phong ấn Cô Lâu vương rồi tiêu diệt nó",
    },
    {
      t: 2032,
      v: 9,
      ...D2,
      tip: "Giết Cô Lâu vương thành công, báo cho đệ tử Côn Lôn",
    },
    {
      t: 2032,
      v: 10,
      ...Ka,
      tip: "Báo cho Diệp Tử Thu về Thiên Sư Mật Cảnh",
    },
    {
      t: 2032,
      v: 11,
      npc: "Âu Dương Họa",
      map: 500,
      tip: "Nói rõ mục đích nhập thế của Côn Lôn với Âu Dương tiền bối",
    },
    {
      t: 2032,
      v: 12,
      npc: "Diệp Lão",
      map: 500,
      tip: "Thay Diệp Tử Thu đến vấn an Diệp lão",
    },
    {
      t: 2032,
      v: 13,
      ...Ka,
      level: 85,
      tip: "Nhận lời ủy thác của Diệp lão, đến giúp Diệp Tử Thu",
    },
    {
      t: 2032,
      v: 14,
      kill: {
        mons: ["Phi Thường Đạo nhân"],
        spots: {
          511: [1702, 3365],
        },
      },
      award: 85,
      tip: "Đến tầng 1 Cổ Dương Động giúp Diệp Tử Thu đánh bại Phi Thường Đạo Nhân",
    },
    {
      t: 2032,
      v: 15,
      ...Ka,
      tip: "Trở về Côn Lôn tìm Diệp Tử Thu",
    },
    {
      t: 2032,
      v: 16,
      ...Ka,
      tip: "Đến tầng 2 Cổ Dương Động tìm 10 Ly Long Tu và 10 đuôi Hỏa Hồ",
      need: [
        [
          2,
          0,
          702,
          10,
          {
            hunt: {
              mons: ["Xích Luyện Hỏa Hồ"],
              spots: {
                512: [1729, 3264],
              },
            },
          },
        ],
        [
          2,
          0,
          703,
          10,
          {
            hunt: {
              mons: ["Liệt Nhan Li Long"],
              spots: {
                512: [1952, 3409],
              },
            },
          },
        ],
      ],
    },
    {
      t: 2032,
      v: 17,
      kill: {
        mons: ["Cổ Dương Thú"],
        spots: {
          512: [1727, 3144],
        },
        call: {
          npc: "Côn Lôn môn nhân",
          map: 512,
        },
        around: p9,
      },
      tip: "Đưa Đào Mộc Kiếm cho đệ tử Côn Lôn ở tầng 2 Cổ Dương Động, đánh bại Cổ Dương Thú",
    },
    {
      t: 2032,
      v: 18,
      ...Ka,
      tip: "Đã đánh bại Cổ Dương Thú, trở về Côn Lôn gặp Diệp Tử Thu",
    },
    {
      t: 2032,
      v: 19,
      use: [2, 0, 706],
      map: 512,
      summon: "Huyết Ma Nhân",
      refetch: Ka,
      tip: "Đến tầng 2 Cổ Dương Động dùng Tụ Linh Thất Thủ khai phong ấn Huyết Ma Nhân",
    },
    {
      t: 2032,
      v: 20,
      ...Ka,
      tip: "Đã tiêu diệt Huyết Ma Nhân, về Côn Lôn báo cho Diệp Tử Thu",
    },
    {
      t: 2032,
      v: 21,
      done: true,
    },
  ],
};
var W2 = {
  513: [1698, 2916],
};
var g9 = [
  "Tây Trấn mộ Tướng quân",
  "Bắc Trấn mộ Tướng quân",
  "Đông Trấn mộ Tướng quân",
  "Nam Trấn mộ Tướng quân",
];
var Ac = {
  npc: "Ân Minh",
  map: 508,
};
var I2 = {
  npc: "Tư Mã Minh Phong",
  map: 500,
};
var Bc = {
  npc: "Liễu Tùng Vân",
  map: 500,
};
var px = {
  npc: "Lưu Tam",
  map: 505,
};
var hx = {
  npc: "Tôn Phương Nhân",
  map: 500,
};
export { Ac, I2, Bc, W2, g9, px, hx, u9 };
