import { wc } from "/src/quests/chapters/quanzhou.js";
var Y8 = {
  name: "Triệu Diên Niên",
  stages: [
    {
      t: 111,
      v: 101,
      npc: "Triệu Diên Niên",
      map: 200,
      award: 20,
      tip: "Mang thư của Khấu Chuẩn cho Triệu Diên Niên ở Biện Kinh",
    },
    {
      t: 124,
      v: 1,
      npc: "Hạ Hầu Cầm",
      map: 150,
      tip: "Báo cho Hạ Hầu Cầm ở Dương Châu đề phòng dị tộc võ sĩ",
    },
    {
      t: 125,
      v: 1,
      npc: "Công Tôn Thư",
      map: 350,
      tip: "Báo cho Công Tôn Thư ở Tương Dương đề phòng dị tộc võ sĩ",
    },
    {
      t: 126,
      v: 1,
      npc: "Gia Cát Kỳ",
      map: 304,
      tip: "Báo cho Gia Cát Kỳ đề phòng dị tộc võ sĩ",
    },
    {
      t: 112,
      v: 1,
      npc: "Bách Hiểu Sinh",
      map: 200,
      picks: ["Vãn bối có nghe chuyện của Trường Ca Môn"],
      tip: "Tìm Bách Hiểu Sinh hỏi chuyện Trường Ca Môn",
    },
    ...wc(
      113,
      "Muốn biết về kết cấu tổ chức",
      51,
      {
        mons: null,
        spots: {
          217: [1797, 3048],
        },
      },
      "Đến Dã Trư Lâm tìm 9 Trường Môn Sách thất lạc",
    ),
    ...wc(
      114,
      "Muốn hiểu chuyện của Thiên Âm giáo",
      52,
      {
        mons: ["Liệp Hộ"],
        spots: {
          218: [1612, 3364],
        },
      },
      "Đến Linh Bảo sơn đoạt về 9 Thiên Âm giáo tạp thư",
    ),
    ...wc(
      115,
      "Muốn hiểu chuyện của Xi Hỏa giáo",
      53,
      {
        mons: null,
        spots: {
          327: [1471, 2942],
        },
      },
      "Đến Ô Mông Bộ đoạt về 9 sách Xi Hỏa giáo dân tục",
    ),
    ...wc(
      116,
      "Muốn hiểu chuyện Tây Hạ Nhất Phẩm Đường",
      54,
      {
        mons: null,
        spots: {
          326: [1504, 2929],
        },
      },
      "Đến Mộ Tuyết sơn trang đoạt về 9 Nhất Phẩm Đường bí sự",
    ),
    {
      t: 116,
      v: 2,
      also: [
        [113, 2],
        [114, 2],
        [115, 2],
      ],
      done: true,
    },
  ],
};
export { Y8 };
