import { Oe, Ga, j2, E2, z8, Mr, vc } from "/src/quests/pack-reader.js";
var K8 = {
  name: "Thiên Môn Trận",
  stages: [
    Oe(
      0,
      "Tiểu nhị",
      200,
      "Gặp Tiểu nhị Biện Kinh, trả 15 Kim để hỏi chuyện Thiên Môn Trận",
      {
        level: 15,
        cash: 15e4,
        picks: ["Đưa 15 Kim cho hắn"],
      },
    ),
    Oe(5, "Nhân sĩ giang hồ", 200, "Nhận lời giúp Nhân sĩ giang hồ", {
      picks: ["Đồng ý"],
    }),
    Oe(10, "Nhân sĩ giang hồ", 200, "Lấy 5 Hổ vĩ giao Nhân sĩ giang hồ", {
      need: [Ga(19, 5, j2)],
    }),
    Oe(15, "Tào Đại Lực", 200, "Nhận lời giúp Tào Đại Lực", {
      picks: ["Đồng ý"],
    }),
    Oe(20, "Tào Đại Lực", 200, "Lấy 5 Quan phục ở Hạnh Hoa thôn", {
      need: [Ga(34, 5, E2)],
    }),
    Oe(
      25,
      "Tống quân trưởng hộ vệ",
      604,
      "Đến Nhạn Môn Quan gặp Tống quân trưởng hộ vệ",
    ),
    Oe(
      30,
      "Binh Bộ Thị Lang",
      200,
      "Về Biện Kinh nhận việc của Binh Bộ Thị Lang",
      {
        picks: ["Có thể"],
      },
    ),
    Oe(35, "Binh Bộ Thị Lang", 200, "Mang 1 Hổ vĩ cho Binh Bộ Thị Lang", {
      need: [Ga(19, 1, j2)],
    }),
    Oe(40, "Xa Thái Quân", 219, "Đến Thiên Ba Dương phủ bẩm báo Xa Thái Quân", {
      picks: ["Thăm hỏi Thái Quân", "Nhiệm vụ Thiên Môn trận"],
    }),
    Oe(45, "Dương Nghiệp", 604, "Đến Nhạn Môn Quan gặp Dương Nghiệp"),
    Oe(50, "Dương Nghiệp", 604, "Lấy 10 Mậu Mộc Bài từ Tống quân tử sĩ", {
      need: [Ga(64, 10, z8)],
    }),
    Oe(
      55,
      "Hàng xóm Hàn Trí Nhượng",
      200,
      "Về Biện Kinh hỏi hàng xóm Hàn Trí Nhượng",
    ),
    Oe(60, "Trương Vân", 202, "Đến Hạnh Hoa thôn gặp Trương Vân"),
    Oe(65, "Trương Vân", 202, "Mang 10 Quan phục cho Trương Vân", {
      need: [Ga(34, 10, E2)],
    }),
    Oe(70, "Hàn Trí Nhượng", 203, "Đến Biện Kinh phủ Tây tìm Hàn Trí Nhượng"),
    Oe(75, "Nhiêu Lân", 602, "Đến Đại Thảo Nguyên II tìm Nhiêu Lân"),
    Oe(
      80,
      "Thủ vệ bộ lạc",
      601,
      "Hỏi Thủ vệ bộ lạc, chọn quay về gặp Nhiêu Lân",
      {
        picks: ["Quay về gặp Nhiêu Lân nghĩ cách"],
      },
    ),
    Oe(85, "Nhiêu Lân", 602, "Nhận lời vận chuyển vật tư cho Nhiêu Lân"),
    Oe(
      90,
      "Mục Nghĩa",
      600,
      "Giao 20 Gấm vàng, 20 Mục Lôi Văn Đao, 15 Chỉ Nam Ngư cho Mục Nghĩa",
      {
        need: [
          Ga(54, 20, {
            mons: ["Huyền Võ Kiếm"],
            spots: {
              321: [1701, 3161],
            },
          }),
          Ga(75, 20, {
            mons: ["Đãng Đao Khách", "Huyền Võ Đao"],
            spots: {
              208: [1496, 2736],
              321: [1690, 3163],
            },
          }),
          Ga(96, 15, {
            mons: ["Lưu Khấu"],
            spots: {
              215: [1644, 2923],
              322: [1595, 2975],
            },
          }),
        ],
      },
    ),
    Oe(95, "Mục Nghĩa", 600, "Nói tiếp với Mục Nghĩa"),
    Oe(100, "Mục Nghĩa", 600, "Gặp Mục Nghĩa sau khi qua cửa bộ lạc"),
    Oe(105, "Dương Nghiệp", 604, "Báo tin cho Dương Nghiệp"),
    Oe(110, "Mục Nghĩa", 600, "Trở lại gặp Mục Nghĩa"),
    Oe(
      115,
      "Mục Nghĩa",
      600,
      "Lấy Liêu Thông Lệnh và Tống Phục rồi về gặp Mục Nghĩa",
      {
        need: [
          [
            2,
            0,
            3,
            1,
            {
              hunt: {
                mons: ["Sát thủ ngoại tộc"],
                spots: {
                  600: [1522, 2843],
                },
              },
            },
          ],
          [
            2,
            0,
            4,
            1,
            {
              hunt: {
                mons: ["Tống đao binh"],
                spots: {
                  604: [1294, 2733],
                },
              },
            },
          ],
        ],
      },
    ),
    Oe(
      120,
      "Tiêu Thiên Hựu",
      600,
      "Gặp Tiêu Thiên Hựu, chọn trợ giúp Tống Triều",
      {
        picks: ["Tống Triều"],
      },
    ),
    Oe(125, "Mộc Quế Anh", Mr.map, "Gặp Mục Quế Anh (nhánh Liêu Quốc)"),
    Oe(130, "Dương Nghiệp", 604, "Báo Dương Nghiệp việc trợ giúp Tống Triều"),
    Oe(135, Mr.npc, Mr.map, "Đến gặp Mục Quế Anh"),
    Oe(
      136,
      "Phiêu kỵ tướng quân Quách Quân Bằng",
      vc.map,
      "Gặp Quách Quân Bằng để nhận thử thách Thiên Môn Trận",
    ),
    Oe(137, vc.npc, vc.map, "Thắng Thiên Môn Trận rồi báo Quách Quân Bằng", {
      taskGate: {
        t: 380,
        min: 1e3,
        reason:
          "Cần thắng Thiên Môn Trận (cấp 70). GS0 hiện tắt menu đăng ký; chờ chiến trường mở lại.",
      },
    }),
    Oe(138, Mr.npc, Mr.map, "Về bẩm báo Mục Quế Anh sau chiến thắng"),
    Oe(
      139,
      null,
      604,
      "Đánh bại Liêu Quân Quan ở Nhạn Môn Quan để đoạt bản đồ",
      {
        kill: {
          mons: ["Liêu Quân Quan"],
          spots: {
            604: [1554, 3125],
          },
        },
      },
    ),
    Oe(140, Mr.npc, Mr.map, "Về báo Mục Quế Anh việc truy tìm bản đồ"),
    Oe(141, null, null, "Đã hoàn thành chuỗi Thiên Môn Trận", {
      done: true,
    }),
  ],
};
var Vi = (i, n, t, e, o = {}) => ({
  t: 1402,
  v: i,
  npc: n,
  map: t,
  tip: e,
  ...o,
});
var ux = (i, n) => ({
  buy: {
    npc: i,
    map: n,
    picks: ["Ta muốn mua một số vật dụng."],
  },
});
var rx = (i) => [2, 3, 7, i, ux("Diệp Tử Hinh", 303)];
var H2 = (i) => [2, 3, 4, i, ux("Tổ Văn Đạt", 204)];
export { Vi, ux, rx, H2, K8 };
