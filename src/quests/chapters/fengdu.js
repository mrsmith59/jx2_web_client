import { Vi, ux, rx, H2 } from "/src/quests/story-chapters.js";
import { Ga } from "/src/quests/pack-reader.js";
var G8 = {
  name: "Phong Đô Quỷ Thành",
  selectToStart: true,
  stages: [
    ...[0, 100].map((i) =>
      Vi(i, "Nạn dân", 300, "Gặp Nạn dân tại Thành Đô (cấp 40)", {
        level: 40,
      }),
    ),
    Vi(5, "Nạn dân", 300, "Mang 2 Bánh Ngô cho Nạn dân", {
      need: [
        [
          1,
          1,
          1,
          2,
          {
            craft: 1,
          },
        ],
      ],
    }),
    Vi(10, "Trương Đình", 306, "Tìm hiểu tình hình Giang Tân thôn", {
      picks: ["Tìm hiểu tình hình Giang Tân thôn"],
    }),
    Vi(15, "Trương Đình", 306, "Giao 10 Phá Ma Chú cho Trương Đình", {
      picks: ["Tìm hiểu tình hình Giang Tân thôn"],
      need: [[2, 3, 12, 10, ux("Tổ Văn Đạt", 204)]],
    }),
    Vi(20, "Dương Nguyệt sư thái", 303, "Đến Nga My gặp Dương Nguyệt sư thái"),
    Vi(25, "Dương Nguyệt sư thái", 303, "Giao 1 Xá Lợi Kim Đơn", {
      need: [rx(1)],
    }),
    Vi(
      30,
      "Dương Nguyệt sư thái",
      303,
      "Thu thập 10 U Hồn từ Du Hồn tại Phong Ma động tầng 2",
      {
        need: [
          Ga(51, 10, {
            mons: ["Du Hồn"],
            spots: {
              320: [1636, 2837],
            },
          }),
        ],
      },
    ),
    Vi(35, "Lam Dã Quỷ", 319, "Gặp Lam Dã Quỷ ở Phong Ma động tầng 1"),
    Vi(40, "Dương Nguyệt sư thái", 303, "Trở về gặp Dương Nguyệt sư thái"),
    Vi(
      45,
      "Dương Nguyệt sư thái",
      303,
      "Mang 2 Xá Lợi Kim Đơn, giữ lại 1 để vào Phong Đô",
      {
        need: [rx(2)],
      },
    ),
    Vi(50, "Huyền Diệt Tôn Giả", 204, "Gặp Huyền Diệt Tôn Giả tại Thiếu Lâm"),
    Vi(
      55,
      "Huyền Diệt Tôn Giả",
      204,
      "Mang 2 Thiên Phật Châu, giữ lại 1 để vào Phong Đô",
      {
        need: [H2(2)],
      },
    ),
    Vi(60, "Tạp Nguyên chân nhân", 312, "Gặp Tạp Nguyên chân nhân tại Võ Đang"),
    Vi(
      65,
      "Tạp Nguyên chân nhân",
      312,
      "Giao Chiết Xung Bút và Chu Sa để nhận Độn ẩn linh phù",
      {
        need: [
          [
            0,
            9,
            76,
            1,
            {
              none: "Cần 1 Chiết Xung Bút; mua tại tiệm vũ khí hoặc người chơi rồi tiếp tục",
            },
          ],
          [
            2,
            2,
            30,
            1,
            {
              none: "Cần 1 Chu sa từ kỹ năng sống hoặc người chơi rồi tiếp tục",
            },
          ],
        ],
      },
    ),
    Vi(
      70,
      null,
      306,
      "Mang đủ ba pháp khí và đi qua cổng Giang Tân vào Phong Đô",
      {
        cross: {
          from: 306,
          to: 307,
        },
        need: [
          [
            2,
            1,
            150,
            1,
            {
              none: "Cần Độn ẩn linh phù của Tạp Nguyên chân nhân để qua cổng",
            },
          ],
          rx(1),
          H2(1),
        ],
      },
    ),
    Vi(
      75,
      "Dương Nguyệt sư thái",
      303,
      "Đã vào Phong Đô, trở về báo Dương Nguyệt sư thái",
    ),
    Vi(80, "Vương Cẩn", 300, "Hỏi Vương Cẩn về Phong Đô Quỷ Thành", {
      picks: ["Ta đến tìm hiểu tình hình của Phong Đô Quỷ Thành"],
    }),
    Vi(85, null, 314, "Đánh bại Ngô Việt Lão Tổ tại Bạch Cốt động", {
      kill: {
        mons: ["Ngô Việt Lão Tổ"],
        spots: {
          314: [1582, 2902],
        },
      },
    }),
    Vi(90, null, null, "Đã hoàn thành Phong Đô Quỷ Thành", {
      done: true,
    }),
  ],
};
var Fs = {
  mons: ["Lưu Manh"],
  spots: {
    108: [1488, 3008],
    201: [1458, 3070],
    202: [1462, 2998],
    301: [1464, 2976],
    304: [1472, 3082],
  },
};
var q2 = {
  mons: ["Côn đồ"],
  spots: {
    105: [1431, 3051],
    201: [1563, 3066],
    301: [1484, 2892],
    304: [1502, 3117],
  },
};
export { Fs, q2, G8 };
