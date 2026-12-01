import { P2, U8 } from "/src/quests/chapters/biankinh.js";
var Q8 = {
  name: "Vương Nghiệp Vĩ",
  stages: [
    {
      t: 104,
      v: 0,
      npc: "Vương Nghiệp Vĩ",
      map: 100,
      level: 10,
      picks: ["Tiếp nhận nhiệm vụ"],
      tip: "Nhận nhiệm vụ của Vương Nghiệp Vĩ ở Tuyền Châu",
    },
    {
      t: 104,
      v: 1,
      npc: "Vương Nghiệp Vĩ",
      map: 100,
      picks: ["Dùng Ngọc khí đổi thù lao"],
      tip: "Giúp Vương Nghiệp Vĩ thu thập 20 Ngọc khí (đánh Lưu Manh)",
      need: [
        [
          2,
          1,
          154,
          20,
          {
            hunt: {
              mons: ["Lưu Manh"],
              spots: {
                108: [1488, 3008],
              },
            },
          },
        ],
      ],
    },
    {
      t: 104,
      v: 2,
      kill: {
        mons: ["Diêu Lập Thành"],
        spots: {
          108: [1586, 3020],
        },
      },
      tip: "Đánh Diêu Lập Thành ở Bắc Tuyền Châu lấy sổ sách",
    },
    {
      t: 104,
      v: 3,
      npc: "Vương Nghiệp Vĩ",
      map: 100,
      tip: "Giao sổ sách cho Vương Nghiệp Vĩ",
    },
    {
      t: 105,
      v: 100,
      npc: "Hạ Kiệt",
      map: 100,
      tip: "Tìm Hạ Kiệt ở Tuyền Châu hỏi thăm tin tức",
    },
    {
      t: 105,
      v: 1,
      kill: P2,
      tip: "Đánh bại 10 Lưu Manh, 10 Côn đồ",
    },
    {
      t: 105,
      v: 2,
      kill: P2,
      tip: "Đánh bại 10 Lưu Manh, 10 Côn đồ",
    },
    {
      t: 105,
      v: 3,
      npc: "Hạ Kiệt",
      map: 100,
      tip: "Thu phục chúng xong, về gặp Hạ Kiệt",
    },
    {
      t: 105,
      v: 4,
      npc: "Hạ Kiệt",
      map: 100,
      tip: "Thu thập Dược thảo và 10 lông Sói xanh cho Hạ Kiệt",
      need: [
        ...[33, 34, 35, 36, 37].map((i) => [
          2,
          0,
          i,
          3,
          {
            hunt: U8,
          },
        ]),
        [
          2,
          1,
          5,
          10,
          {
            hunt: {
              mons: ["Sói xanh"],
              spots: {
                108: [1587, 3023],
              },
            },
          },
        ],
      ],
    },
    {
      t: 105,
      v: 5,
      npc: "Vương Nghiệp Vĩ",
      map: 100,
      tip: "Gặp Vương Nghiệp Vĩ ở Tuyền Châu tra xem sổ sách",
    },
    {
      t: 106,
      v: 100,
      npc: "Đại Chí Cường",
      map: 100,
      tip: "Gặp Đại Chí Cường chất vấn",
    },
    {
      t: 106,
      v: 1,
      npc: "Chu Bân Cử",
      map: 100,
      tip: "Gặp Chu Bân Cử khôi phục bức thư",
    },
    {
      t: 106,
      v: 2,
      npc: "Chu Bân Cử",
      map: 100,
      tip: "Tìm 1 Linh phù chỉ, 1 Chu sa, 1 Dã Trư mao cho Chu Bân Cử",
      need: [
        [
          2,
          2,
          65,
          1,
          {
            buy: {
              npc: "Chủ Tạp hóa",
              map: 100,
            },
          },
        ],
        [
          2,
          0,
          39,
          1,
          {
            hunt: {
              mons: ["Heo rừng"],
              spots: {
                105: [1494, 2897],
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
      t: 106,
      v: 3,
      npc: "Lưu quản gia",
      map: 105,
      tip: "Gặp Lưu quản gia ở Tây Tuyền Châu",
    },
    {
      t: 107,
      v: 100,
      npc: "Chung Phóng",
      map: 100,
      tip: "Đi hỏi Thợ Rèn Chung Phóng",
    },
    {
      t: 107,
      v: 1,
      kill: {
        mons: ["Chương Vĩ Cương"],
        spots: {
          108: [1438, 2892],
        },
      },
      tip: "Đánh bại Chương Vĩ Cương ở Bắc Tuyền Châu",
    },
    {
      t: 107,
      v: 2,
      npc: "Chung Phóng",
      map: 100,
      tip: "Dẫn Chung Thị về chỗ Chung Phóng (90 giây)",
    },
    {
      t: 107,
      v: 3,
      done: true,
    },
  ],
};
var R2 = ["Muốn thỉnh giáo chuyện về võ lâm truyền thuyết"];
var wc = (i, n, t, e, o) => [
  {
    t: i,
    v: 0,
    also: [[112, 2]],
    npc: "Bách Hiểu Sinh",
    map: 200,
    picks: [...R2, n],
    tip: o,
  },
  {
    t: i,
    v: 1,
    npc: "Bách Hiểu Sinh",
    map: 200,
    picks: [...R2, n],
    tip: o,
    need: [
      [
        2,
        0,
        t,
        9,
        {
          hunt: e,
        },
      ],
    ],
  },
];
export { wc, Q8 };
