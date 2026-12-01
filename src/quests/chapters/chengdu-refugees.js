import { Is, e9, lx } from "/src/quests/chapters/wudang.js";
import { Fs } from "/src/quests/chapters/fengdu.js";
import { Vr } from "/src/quests/chapters/yangzhou.js";
var i9 = {
  name: "Gia Cát Kỳ",
  stages: [
    {
      t: 150,
      v: 2,
      npc: "Nạn dân_Giáp",
      map: 300,
      picks: Is,
      award: 20,
      tip: "Tìm Nạn Dân giáp Thành Đô",
    },
    {
      t: 150,
      v: 3,
      npc: "Nạn dân_Giáp",
      map: 300,
      picks: [...Is, "20 bình rượu đây"],
      tip: "Tìm 20 bình Thiêu tửu về cho nạn dân Giáp",
      need: [
        [
          2,
          1,
          12,
          20,
          {
            hunt: Fs,
          },
        ],
      ],
    },
    {
      t: 151,
      v: 1,
      also: [[150, 4]],
      npc: "Nạn dân ất",
      map: 300,
      picks: Is,
      tip: "Đem Thiêu tửu chia cho nạn dân Ất",
      need: [
        [
          2,
          1,
          12,
          5,
          {
            hunt: Fs,
          },
        ],
      ],
    },
    {
      t: 152,
      v: 1,
      also: [[150, 4]],
      npc: "Nạn dân_Bính",
      map: 300,
      picks: Is,
      tip: "Đem Thiêu tửu chia cho nạn dân Bính",
      need: [
        [
          2,
          1,
          12,
          5,
          {
            hunt: Fs,
          },
        ],
      ],
    },
    {
      t: 153,
      v: 1,
      also: [[150, 4]],
      npc: "Nạn dân_Đinh",
      map: 300,
      picks: Is,
      tip: "Đem Thiêu tửu chia cho nạn dân Đinh",
      need: [
        [
          2,
          1,
          12,
          5,
          {
            hunt: Fs,
          },
        ],
      ],
    },
    {
      t: 150,
      v: 5,
      npc: "Nạn dân_Giáp",
      map: 300,
      picks: Is,
      tip: "Về gặp nạn dân Giáp",
    },
    {
      t: 150,
      v: 6,
      npc: "Trần Phi Dương",
      map: 309,
      award: 24,
      tip: "Đi Kiếm Các Thục đạo tìm Trần Phi Dương",
    },
    {
      t: 150,
      v: 7,
      npc: "Trần Phi Dương",
      map: 309,
      tip: "Lấy 10 hổ cốt cho Trần Phi Dương",
      need: [
        [
          2,
          0,
          55,
          10,
          {
            hunt: e9,
          },
        ],
      ],
    },
    {
      t: 150,
      v: 8,
      npc: "Gia Cát Kỳ",
      map: 304,
      award: 26,
      tip: "Mang pháp khí giao cho Gia Cát Kỳ",
    },
    {
      t: 150,
      v: 9,
      npc: "Gia Cát Kỳ",
      map: 304,
      tip: "Tìm 25 Oan hồn Hủ Thi và 15 Oan hồn Hành thi ở Giang Tân Thôn",
      need: [
        [
          2,
          0,
          85,
          25,
          {
            hunt: {
              mons: ["Hủ thi"],
              spots: {
                306: [1425, 2947],
              },
            },
          },
        ],
        [
          2,
          0,
          86,
          15,
          {
            hunt: {
              mons: ["Hành Thi"],
              spots: {
                306: [1447, 2949],
              },
            },
          },
        ],
      ],
    },
    {
      t: 150,
      v: 10,
      npc: "Vô Danh Tăng",
      map: 204,
      award: 28,
      tip: "Đem oan hồn đến Thiếu Lâm tìm cao tăng siêu độ",
    },
    {
      t: 150,
      v: 11,
      npc: "Vô Danh Tăng",
      map: 204,
      tip: "Đến Giang Tân Thôn tìm 5 đóa Vọng Giang Hồng",
      need: [
        [
          2,
          0,
          87,
          5,
          {
            hunt: {
              mons: ["Vọng Giang Hồng"],
              spots: {
                306: [1376, 3120],
              },
            },
          },
        ],
      ],
    },
    {
      t: 150,
      v: 12,
      npc: "Vô Danh Tăng",
      map: 204,
      tip: "Nghe Vô Danh Tăng nói",
    },
    {
      t: 150,
      v: 13,
      npc: "Gia Cát Kỳ",
      map: 304,
      tip: "Quay về gặp Gia Cát Kỳ",
    },
    {
      t: 150,
      v: 14,
      npc: "Gia Cát Kỳ",
      map: 304,
      tip: "Đánh Quạ đen ở Giang Tân Thôn lấy 4 sợi lông vũ",
      need: [
        [
          2,
          0,
          88,
          4,
          {
            hunt: {
              mons: ["Quạ Đen"],
              spots: {
                306: [1463, 2938],
                324: [1748, 2874],
              },
            },
          },
        ],
      ],
    },
    {
      t: 150,
      v: 15,
      kill: {
        mons: ["Thiếu nữ Ô Mông Bộ"],
        spots: lx,
      },
      tip: "Đến Ô Mông bộ đoạt vật phẩm",
    },
    {
      t: 150,
      v: 16,
      tip: "Đến Ô Mông bộ đoạt các trang thư",
      need: [
        [
          2,
          0,
          89,
          1,
          {
            hunt: {
              mons: ["Thiếu nữ Ô Mông Bộ"],
              spots: {
                327: [1357, 2991],
              },
            },
          },
        ],
        [
          2,
          0,
          90,
          1,
          {
            hunt: {
              mons: ["Thiếu nữ Ô Mông Bộ"],
              spots: {
                327: [1357, 2991],
              },
            },
          },
        ],
        [
          2,
          0,
          91,
          1,
          {
            hunt: {
              mons: ["Ô Mông Tộc Nhân"],
              spots: lx,
            },
          },
        ],
        [
          2,
          0,
          92,
          1,
          {
            hunt: {
              mons: ["Ô Mông Tộc Nhân"],
              spots: lx,
            },
          },
        ],
        [
          2,
          0,
          93,
          1,
          {
            hunt: {
              mons: ["Ô Mông Dũng Sĩ"],
              spots: {
                327: [1438, 2989],
              },
            },
          },
        ],
      ],
    },
    {
      t: 150,
      v: 17,
      npc: "Tống Giang",
      map: 208,
      award: 34,
      tip: "Đi Lương Sơn tìm Tống Giang hỏi cho ra lẽ",
    },
    {
      t: 150,
      v: 18,
      kill: {
        mons: ["Tống Vạn", "Lý Lập", "Cố Đại Tẩu"],
        spots: {
          208: [1508, 2757],
        },
      },
      tip: "Đánh bại Tống Vạn, Lý Lập, Cố Đại Tẩu",
    },
    {
      t: 150,
      v: 19,
      npc: "Tống Giang",
      map: 208,
      tip: "Về gặp Tống Giang",
    },
    {
      t: 150,
      v: 20,
      npc: "Huyền Từ",
      map: 204,
      picks: ["Vấn an Phương Trượng"],
      award: 36,
      tip: "Đến Thiếu Lâm gặp Phương Trượng",
    },
    {
      t: 150,
      v: 21,
      npc: "Huyền Từ",
      map: 204,
      picks: ["Vấn an Phương Trượng"],
      tip: "Đến mật thất Thiếu Lâm đánh bại đồng nhân tìm ra manh mối",
      need: [
        [
          2,
          0,
          94,
          8,
          {
            hunt: {
              mons: ["Đồng nhân"],
              spots: {
                214: [1666, 3167],
              },
            },
          },
        ],
      ],
    },
    {
      t: 150,
      v: 22,
      npc: "Gia Cát Kỳ",
      map: 304,
      award: 38,
      tip: "Về Giang Tân Thôn tìm Gia Cát Kỳ",
    },
    {
      t: 150,
      v: 23,
      npc: "Gia Cát Kỳ",
      map: 304,
      tip: "Mua 2 đĩa măng chay, 4 bánh ngô cho Gia Cát Kỳ",
      need: [
        [1, 1, 1, 4, Vr("Cần 4 Bánh Ngô")],
        [1, 1, 6, 2, Vr("Cần 2 đĩa Măng chay")],
      ],
    },
    {
      t: 150,
      v: 24,
      npc: "Trần Phi Dương",
      map: 309,
      award: 40,
      tip: "Đi Kiếm Các Thục đạo tìm Trần Phi Dương",
    },
    {
      t: 150,
      v: 25,
      kill: {
        mons: ["Kiếm Cuồng", "Đao Tuyệt"],
        spots: {
          309: [1386, 3060],
        },
        by: {
          "Kiếm Cuồng": {
            309: [1386, 3060],
          },
          "Đao Tuyệt": {
            309: [1332, 3092],
          },
        },
      },
      tip: "Đánh bại 10 tên Đao Tuyệt, 8 tên Kiếm Cuồng",
    },
    {
      t: 150,
      v: 27,
      foe: "Trần Phi Dương",
      map: 309,
      spots: [[1284, 2948]],
      tip: "Đánh bại Trần Phi Dương",
    },
    {
      t: 150,
      v: 28,
      foe: "Trần Phi Dương",
      map: 309,
      spots: [[1284, 2948]],
      tip: "Đánh bại Trần Phi Dương",
    },
    {
      t: 150,
      v: 30,
      npc: "Huyền Từ",
      map: 204,
      picks: ["Vấn an Phương Trượng"],
      tip: "Đem di thư Trần Phi Dương gửi cho Thiếu Lâm",
    },
    {
      t: 150,
      v: 31,
      npc: "Long Tại Thiên",
      map: 209,
      picks: ["Tham kiến Bang chủ"],
      tip: "Đem di thư Trần Phi Dương gửi cho Cái Bang",
    },
    {
      t: 150,
      v: 32,
      npc: "Gia Cát Kỳ",
      map: 304,
      tip: "Về gặp Gia Cát Kỳ",
    },
    {
      t: 150,
      v: 33,
      done: true,
    },
  ],
};
export { i9 };
