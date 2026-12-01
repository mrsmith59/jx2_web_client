import { Fs, q2 } from "/src/quests/chapters/fengdu.js";
var X8 = {
  name: "Khấu Chuẩn",
  stages: [
    {
      t: 110,
      v: 0,
      npc: "Khấu Chuẩn",
      map: 200,
      tip: "Chuyển thư cho Khấu Chuẩn dưới tháp trung tâm Biện Kinh",
    },
    {
      t: 110,
      v: 1,
      npc: "Xa Thái Quân",
      map: 219,
      picks: ["Thăm hỏi Thái Quân", "Nhiệm vụ Biện Kinh"],
      tip: "Tìm Xa Thái Quân ở Thiên Ba Dương phủ bàn bạc",
    },
    {
      t: 110,
      v: 2,
      kill: Fs,
      tip: "Trừng trị 20 tên Lưu Manh",
    },
    {
      t: 110,
      v: 3,
      npc: "Xa Thái Quân",
      map: 219,
      picks: ["Thăm hỏi Thái Quân", "Nhiệm vụ Biện Kinh"],
      tip: "Mang 10 bình Thiêu tửu cho Xa Thái Quân",
      need: [
        [
          2,
          1,
          12,
          10,
          {
            hunt: Fs,
          },
        ],
      ],
    },
    {
      t: 110,
      v: 4,
      kill: q2,
      tip: "Trừng trị 10 tên Côn đồ",
    },
    {
      t: 110,
      v: 5,
      npc: "Xa Thái Quân",
      map: 219,
      picks: ["Thăm hỏi Thái Quân", "Nhiệm vụ Biện Kinh"],
      tip: "Về gặp Xa Thái Quân",
    },
    {
      t: 110,
      v: 6,
      npc: "Xa Thái Quân",
      map: 219,
      picks: ["Thăm hỏi Thái Quân", "Nhiệm vụ Biện Kinh"],
      tip: "Bắt 5 tên Côn đồ lấy khẩu cung",
      need: [
        [
          2,
          0,
          46,
          5,
          {
            hunt: q2,
          },
        ],
      ],
    },
    {
      t: 110,
      v: 7,
      npc: "Bách Thúy Bình",
      map: 202,
      tip: "Đến Hạnh Hoa thôn bảo vệ Bách Thảo Ông",
    },
    {
      t: 110,
      v: 8,
      npc: "Bách Thúy Bình",
      map: 202,
      tip: "Tìm 5 Tổ Ong và 5 Cát Cánh cho Bách Thúy Bình",
      need: [
        [
          2,
          1,
          13,
          5,
          {
            hunt: {
              mons: ["Ong vàng"],
              spots: {
                202: [1486, 2926],
              },
            },
          },
        ],
        [
          1,
          2,
          2,
          5,
          {
            hunt: {
              mons: ["Thỏ xám"],
              spots: {
                201: [1467, 2935],
              },
            },
          },
        ],
      ],
    },
    {
      t: 110,
      v: 9,
      npc: "Bách Thúy Bình",
      map: 202,
      tip: "Tìm 10 Noãn trùng cho Bách Thúy Bình",
      need: [
        [
          2,
          1,
          6,
          10,
          {
            hunt: {
              mons: ["Thiết Giáp Trùng"],
              spots: {
                202: [1461, 2931],
              },
            },
          },
        ],
      ],
    },
    {
      t: 110,
      v: 10,
      use: [2, 0, 47],
      npc: "Bách Thúy Bình",
      map: 202,
      tip: "Dùng Mịch Tông Cổ ở Hạnh Hoa thôn tìm Bách Thảo Ông",
    },
    {
      t: 110,
      v: 11,
      foe: "Tiêu Hàn",
      map: 202,
      tip: "Hạ sát Tiêu Hàn",
      spots: [
        [1472, 2746],
        [1361, 2836],
        [1571, 3005],
        [1581, 2824],
        [1564, 2918],
        [1576, 3070],
        [1525, 3159],
        [1451, 3177],
        [1362, 3029],
        [1357, 2923],
      ],
    },
    {
      t: 110,
      v: 12,
      wait: true,
      tip: "Lấy mật thư của Tiêu Hàn",
    },
    {
      t: 110,
      v: 13,
      npc: "Khấu Chuẩn",
      map: 200,
      tip: "Mang mật thư về cho Khấu Chuẩn",
    },
    {
      t: 110,
      v: 14,
      done: true,
    },
  ],
};
var P2 = {
  mons: ["Lưu Manh", "Côn đồ"],
  spots: {
    108: [1488, 3008],
    105: [1431, 3051],
  },
  by: {
    "Lưu Manh": {
      108: [1488, 3008],
    },
    "Côn đồ": {
      105: [1431, 3051],
    },
  },
};
var U8 = {
  mons: ["Dược thảo"],
  spots: {
    105: [1520, 3019],
  },
};
export { P2, U8, X8 };
