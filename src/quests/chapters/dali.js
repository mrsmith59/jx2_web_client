import { uo, jo, _2, s9, Tc, p0 } from "/src/quests/chapters/tangmen.js";
var zs = {
  name: "Trịnh Quán Chi",
  label: "Đại Lý",
  stages: [
    {
      t: 1300,
      v: 0,
      ...uo,
      level: 10,
      cash: 15e4,
      award: 10,
      picks: ["Ta đi lại trong giang hồ"],
      tip: "Gặp Trịnh Quán Chi ở Đại Lý (15 Kim)",
    },
    {
      t: 1300,
      v: 1,
      ...uo,
      tip: "Giúp Trịnh Quán Chi tìm dược liệu (15 phần)",
      need: [
        [
          2,
          0,
          362,
          15,
          {
            hunt: {
              mons: ["Ngọc phong"],
              spots: {
                404: [1468, 2793],
              },
            },
          },
        ],
      ],
    },
    {
      t: 1300,
      v: 2,
      kill: {
        mons: ["Xi Hỏa Yêu Nữ"],
        spots: {
          404: [1346, 3144],
        },
      },
      tip: "Đến Thúy Yên tìm Xi Hỏa Yêu Nữ lấy hóa đơn",
    },
    {
      t: 1300,
      v: 3,
      ...uo,
      tip: "Đem hóa đơn về cho Trịnh Quán Chi",
    },
    {
      t: 1301,
      v: 0,
      also: [[1300, 4]],
      ...jo,
      level: 20,
      award: 20,
      tip: "Đến Đại Lý tìm Quốc công Cao Thăng Tuyền",
    },
    {
      t: 1301,
      v: 1,
      kill: {
        mons: ["Rết độc"],
        spots: {
          407: [1686, 3210],
        },
      },
      tip: "Vào Ngũ Độc giáo giết 20 rết độc",
    },
    {
      t: 1301,
      v: 2,
      ...jo,
      tip: "Về gặp Cao Thăng Tuyền",
    },
    {
      t: 1301,
      v: 3,
      use: [2, 0, 365],
      map: 407,
      summon: "Huyết Lân Độc Mãng",
      refetch: jo,
      tip: "Đến Ngũ Độc giáo dùng dược huyết để diệt Huyết Lân Độc Mãng",
    },
    {
      t: 1301,
      v: 4,
      ...jo,
      tip: "Về gặp Cao Thăng Tuyền",
    },
    {
      t: 1301,
      v: 5,
      ...jo,
      level: 50,
      tip: "Nghe Cao Thăng Tuyền nói về Ngũ Độc giáo",
    },
    {
      t: 1302,
      v: 1,
      npc: "Bạch Doanh Doanh",
      map: 407,
      picks: ["Bái kiến giáo chủ"],
      award: 30,
      tip: "Đến Ngũ Độc giáo tham kiến Bạch Doanh Doanh",
    },
    {
      t: 1302,
      v: 2,
      npc: "Bạch Doanh Doanh",
      map: 407,
      picks: ["Bái kiến giáo chủ"],
      tip: "Đến tầng 2 Mê cung lấy 20 hạt Thực Nhân Thảo",
      need: [
        [
          2,
          0,
          364,
          20,
          {
            hunt: {
              mons: ["Thực Nhân Thảo"],
              spots: {
                419: [1696, 3306],
              },
            },
          },
        ],
      ],
    },
    {
      t: 1302,
      v: 3,
      kill: {
        mons: ["Ngự Độc Âm Cơ"],
        spots: {
          419: [1774, 3129],
        },
      },
      tip: "Đến Mê cung tầng 2 tiêu trừ Ngự Độc Âm Cơ",
    },
    {
      t: 1302,
      v: 4,
      npc: "Bạch Doanh Doanh",
      map: 407,
      picks: ["Bái kiến giáo chủ"],
      tip: "Về gặp Bạch Doanh Doanh",
    },
    {
      t: 1302,
      v: 5,
      ...jo,
      tip: "Quay lại Đại Lý gặp Cao Thăng Tuyền",
    },
    {
      t: 1302,
      v: 6,
      ...jo,
      level: 52,
      picks: ["Đến Vũ Lăng sơn"],
      tip: "Nghe Cao Thăng Tuyền nói về Vũ Lăng sơn",
    },
    {
      t: 1303,
      v: 1,
      ..._2,
    },
    ...[1, 10].map((i) => ({
      t: 1304,
      v: i,
      also: [[1303, 1]],
      ...s9,
    })),
    {
      t: 1305,
      v: 1,
      also: [[1304, 2]],
      ..._2,
    },
    {
      t: 1303,
      v: 2,
      ...jo,
      tip: "Về gặp Cao Thăng Tuyền",
    },
    {
      t: 1303,
      v: 3,
      npc: "Bách Hiểu Sinh",
      map: 200,
      level: 35,
      picks: ["Vãn bối có nghe chuyện của Tây nam Đại Lý"],
      tip: "Đến Biện Kinh tìm Bách Hiểu Sinh",
    },
    {
      t: 1306,
      v: 1,
      npc: "Triệu Diên Niên",
      map: 200,
      award: 40,
      tip: "Đến Biện Kinh hỏi Triệu Diên Niên về việc hoàng đế mới lên ngôi",
    },
    {
      t: 1306,
      v: 2,
      ...Tc,
      tip: "Đến gặp Tộc trưởng Miêu Lĩnh",
    },
    {
      t: 1306,
      v: 3,
      kill: {
        mons: ["Miêu Lĩnh Dũng Sĩ"],
        spots: {
          408: [1321, 3004],
        },
      },
      tip: "Đến Miêu Lĩnh trại đánh bại Miêu Lĩnh Dũng sĩ",
    },
    {
      t: 1306,
      v: 4,
      ...Tc,
      tip: "Về gặp Tộc trưởng Miêu Lĩnh",
    },
    {
      t: 1306,
      v: 5,
      npc: "Triệu Diên Niên",
      map: 200,
      tip: "Quay về Biện Kinh gặp Triệu Diên Niên",
    },
    {
      t: 1306,
      v: 6,
      ...uo,
      level: 45,
      tip: "Đến Đại Lý tìm Trịnh Quán Chi",
    },
    {
      t: 1307,
      v: 1,
      ...uo,
      award: 45,
      tip: "Đến Yến Tử động tầng 1 đánh Miêu Lĩnh Hộ ấn thu thập 10 Da hươu",
      need: [
        [
          2,
          0,
          366,
          10,
          {
            hunt: {
              mons: ["Miêu Lĩnh Hộ ấn"],
              spots: {
                420: [1590, 3477],
              },
            },
          },
        ],
      ],
    },
    {
      t: 1307,
      v: 2,
      use: [2, 0, 367],
      map: 420,
      summon: "Miêu Lĩnh Lực Sĩ",
      refetch: uo,
      tip: "Đến Yến Tử động tầng 1 dùng tiếng sáo làm tín hiệu gọi sứ giả",
    },
    {
      t: 1307,
      v: 3,
      ...uo,
      tip: "Đem thư về cho Trịnh Quán Chi",
    },
    {
      t: 1307,
      v: 4,
      ...uo,
      level: 50,
      tip: "Nghe Trịnh Quán Chi nói",
    },
    {
      t: 1308,
      v: 1,
      npc: "Trần Lập Hành",
      map: 400,
      award: 50,
      tip: "Đến phía bắc của thành Đại Lý tìm Trần Lập Hành",
    },
    {
      t: 1308,
      v: 2,
      npc: "Trần Lập Hành",
      map: 400,
      tip: "Đến tầng 2 Yến Tử động giết Miêu Lĩnh Thổ Ty lấy 10 Bội Đao",
      need: [
        [
          2,
          0,
          368,
          10,
          {
            hunt: {
              mons: ["Miêu Lĩnh Thổ ty"],
              spots: {
                421: [1772, 3058],
              },
            },
          },
        ],
      ],
    },
    {
      t: 1308,
      v: 3,
      ...Tc,
      tip: "Đến gặp Tộc trưởng Miêu Lĩnh",
    },
    {
      t: 1308,
      v: 4,
      kill: {
        mons: ["Miêu Lĩnh Thủ lĩnh"],
        spots: {
          421: [1576, 3469],
        },
      },
      tip: "Đến Yến Tử động tầng 2 đánh bại tên đầu lĩnh lấy Miêu Lĩnh lệnh bài",
    },
    {
      t: 1308,
      v: 5,
      ...Tc,
      tip: "Đem lệnh bài cho Tộc trưởng Miêu Lĩnh",
    },
    {
      t: 1308,
      v: 6,
      ...uo,
      tip: "Quay về Đại Lý tìm Trịnh Quán Chi",
    },
    {
      t: 1308,
      v: 7,
      ...jo,
      level: 54,
      tip: "Đến gặp Cao Thăng Tuyền",
    },
    {
      t: 1309,
      v: 1,
      ...jo,
      award: 55,
      tip: "Đến Phụng Nhãn động thu thập 10 nanh Dạ Hổ và 10 lông Bạch Đầu Điêu",
      need: [
        [
          2,
          0,
          371,
          10,
          {
            hunt: {
              mons: ["Tử Dạ Hổ"],
              spots: {
                414: [1815, 3291],
              },
            },
          },
        ],
        [
          2,
          0,
          372,
          10,
          {
            hunt: {
              mons: ["Bạch Đầu Điêu"],
              spots: {
                414: [1711, 3417],
              },
            },
          },
        ],
      ],
    },
    {
      t: 1309,
      v: 2,
      npc: "Mạc Tam",
      map: 350,
      tip: "Đến Tương Dương tìm Mạc Tam chế tạo Phụng Hoàng Linh",
    },
    {
      t: 1309,
      v: 3,
      use: [2, 0, 373],
      map: 414,
      summon: "Phụng Hoàng",
      refetch: {
        npc: "Mạc Tam",
        map: 350,
      },
      tip: "Dùng Phụng Hoàng Linh gọi và đánh bại Phụng Hoàng (trong 30 phút)",
    },
    {
      t: 1309,
      v: 4,
      ...jo,
      tip: "Diệt được Phụng Hoàng, quay về gặp Cao Thăng Tuyền",
    },
    {
      t: 1309,
      v: 5,
      npc: "Đổng Già La",
      map: 400,
      tip: "Gặp Đổng Già La",
    },
    {
      t: 1309,
      v: 6,
      npc: "Xa Thái Quân",
      map: 219,
      picks: ["Thăm hỏi Thái Quân"],
      tip: "Đến Dương Môn tìm Xa Thái Quân đưa Đổng công tử về Đại Lý",
    },
    {
      t: 1309,
      v: 7,
      npc: "Đổng Già La",
      map: 400,
      cash: 25e4,
      tip: "Đưa Đổng Ca Minh đến các thành thị để mua vật phẩm",
      need: [
        [2, 0, 374, 1, p0(200)],
        [2, 0, 375, 1, p0(150)],
        [2, 0, 376, 1, p0(100)],
        [2, 0, 377, 1, p0(350)],
        [2, 0, 378, 1, p0(300)],
      ],
    },
    {
      t: 1309,
      v: 8,
      npc: "Đổng Già La",
      map: 400,
      level: 55,
      tip: "Nghe Đổng Quốc sư nói",
    },
    {
      t: 1311,
      v: 1,
      kill: {
        mons: ["Dơi độc"],
        spots: {
          416: [1745, 2813],
        },
      },
      award: 60,
      tip: "Đến Bạch Thủy động giết 20 Dơi độc",
    },
    {
      t: 1311,
      v: 2,
      npc: "Đổng Già La",
      map: 400,
      tip: "Về gặp Đổng Già La",
    },
    {
      t: 1311,
      v: 3,
      kill: {
        mons: ["Xi Hỏa ác tăng"],
        spots: {
          416: [1724, 2821],
        },
      },
      tip: "Đến Bạch Thủy động tầng 1 diệt Xi Hỏa ác Tăng",
    },
    {
      t: 1311,
      v: 4,
      npc: "Đổng Già La",
      map: 400,
      tip: "Về gặp Đổng Già La",
    },
    {
      t: 1311,
      v: 5,
      npc: "Đổng Già La",
      map: 400,
      tip: "Nghe Đổng Già La nói",
    },
    {
      t: 1311,
      v: 6,
      kill: {
        mons: ["Dạ Xoa"],
        spots: {
          417: [1815, 3412],
        },
      },
      tip: "Đến Bạch Thủy động tầng 2 đánh bại Dạ Xoa",
    },
    {
      t: 1311,
      v: 7,
      npc: "Đổng Già La",
      map: 400,
      tip: "Về gặp Đổng Già La",
    },
    {
      t: 1311,
      v: 8,
      ...uo,
      tip: "Đem ngân lượng đến Đại Lý cho Trịnh Quán Chi",
    },
    {
      t: 1312,
      v: 1,
      npc: "Vũ Nương",
      map: 300,
      award: 60,
      tip: "Đến Thành Đô đòi nợ Vũ Nương",
    },
    {
      t: 1312,
      v: 2,
      kill: {
        mons: ["Ngục Hỏa Cuồng Nhân"],
        spots: {
          401: [1568, 3085],
        },
      },
      tip: "Đến Điểm Thương Sơn đánh bại Ngục Hỏa Cuồng Nhân",
    },
    {
      t: 1312,
      v: 3,
      npc: "Vũ Nương",
      map: 300,
      tip: "Về gặp Vũ Nương ở Thành Đô",
    },
    {
      t: 1313,
      v: 1,
      npc: "Vũ Nương",
      map: 200,
      tip: "Đến Biện Kinh đòi nợ Vũ Nương",
    },
    {
      t: 1313,
      v: 2,
      npc: "Vũ Nương",
      map: 200,
      tip: "Đến Bạch Thủy động tầng 2 đánh ác là lấy 10 Huyết Nha Vũ",
      need: [
        [
          2,
          1,
          285,
          10,
          {
            hunt: {
              mons: ["ác Là"],
              spots: {
                417: [1804, 3428],
              },
            },
          },
        ],
      ],
    },
    {
      t: 1312,
      v: 5,
      also: [[1313, 4]],
      ...uo,
      picks: ["Lấy được rồi"],
      tip: "Đã đòi được nợ, quay lại tìm Trịnh Quán Chi",
    },
    {
      t: 1317,
      v: 0,
      also: [
        [1312, 6],
        [1313, 5],
      ],
      ...jo,
      award: 70,
      tip: "Gặp Cao Thăng Tuyền nhận chiến thư của Xi Hỏa giáo",
    },
    {
      t: 1317,
      v: 1,
      kill: {
        mons: ["A Tu La"],
        spots: {
          413: [1701, 3474],
        },
      },
      tip: "Đến tầng 2 Long Nhãn động diệt A Tu La",
    },
    {
      t: 1317,
      v: 2,
      use: [2, 0, 380],
      tip: "Đọc mật hàm của Xi Hỏa giáo",
    },
    {
      t: 1317,
      v: 3,
      ...jo,
      tip: "Đến Đại Lý thông báo cho Cao Quốc Công về nội dung trong thư",
    },
    {
      t: 1317,
      v: 4,
      npc: "Đổng Già La",
      map: 400,
      level: 80,
      tip: "Gặp Đổng Già La",
    },
    {
      t: 1318,
      v: 1,
      kill: {
        mons: ["Đoàn Thừa Ân"],
        spots: {
          403: [1537, 2967],
        },
      },
      award: 80,
      tip: "Đến phía nam Tây Song Bản Nạp đánh bại Đoàn Thừa Ân",
    },
    {
      t: 1318,
      v: 2,
      npc: "Nhị hoàng tử Đoàn Tố Thuận",
      map: 403,
      tip: "Gặp Nhị hoàng tử ở Tây Song Bản Nạp nam",
    },
    {
      t: 1318,
      v: 3,
      npc: "Đổng Già La",
      map: 400,
      tip: "Đem chiếu thư đến cho Đổng Quốc Sư",
    },
    {
      t: 1318,
      v: 4,
      npc: "Đổng Già La",
      map: 400,
      tip: "Đợi tin của Đổng Quốc Sư (20 phút)",
    },
    {
      t: 1318,
      v: 4,
      also: [[1319, 1]],
      kill: {
        mons: ["Kiền Đạt Bà"],
        spots: {
          409: [1849, 3598],
        },
      },
      tip: "Đến tầng 1 Thiên Tầm Tháp đánh bại Càn Đạt Bà",
    },
    {
      t: 1318,
      v: 5,
      npc: "Đổng Già La",
      map: 400,
      tip: "Về gặp Đổng Già La",
    },
    {
      t: 1318,
      v: 6,
      kill: {
        mons: ["Khẩn Na La"],
        spots: {
          410: [1693, 3183],
        },
      },
      tip: "Đến tầng 2 Thiên Tầm Tháp đánh bại Khẩn Na La",
    },
    {
      t: 1318,
      v: 7,
      npc: "Đổng Già La",
      map: 400,
      tip: "Về gặp Đổng Già La",
    },
    {
      t: 1318,
      v: 8,
      use: [2, 0, 384],
      map: 411,
      summon: "Tam Hoàng Tử Đoàn Tố Khánh",
      refetch: {
        npc: "Đổng Già La",
        map: 400,
      },
      tip: "Đến tầng 3 Thiên Tầm Tháp dùng pháo hiệu để gọi Tam Hoàng Tử",
    },
    {
      t: 1318,
      v: 9,
      npc: "Đổng Già La",
      map: 400,
      tip: "Đã đánh bại Tam Hoàng Tử, quay về Đại Lý hồi báo Đổng Quốc Sư",
    },
    {
      t: 1315,
      v: 0,
      also: [
        [1312, 6],
        [1313, 5],
      ],
      ...uo,
      award: 62,
      tip: "Nghe Trịnh Quán Chi nói về người làm mất tích",
    },
    {
      t: 1315,
      v: 1,
      kill: {
        mons: ["Khôi Lỗi Độc nhân"],
        spots: {
          412: [1711, 3134],
        },
      },
      tip: "Vào Long Nhãn động thăm dò",
    },
    {
      t: 1315,
      v: 2,
      ...uo,
      tip: "Về báo cho Trịnh Quán Chi",
    },
    {
      t: 1315,
      v: 3,
      kill: {
        mons: ["Khôi Lỗi Độc nhân", "Xi Hỏa trưởng lão"],
        spots: {
          412: [1711, 3134],
        },
        by: {
          "Khôi Lỗi Độc nhân": {
            412: [1711, 3134],
          },
          "Xi Hỏa trưởng lão": {
            412: [1679, 2956],
          },
        },
      },
      tip: "Giết 15 Khôi Lỗi Độc nhân và 15 Xi Hỏa trưởng lão ở Long Nhãn động",
    },
    {
      t: 1315,
      v: 4,
      ...uo,
      tip: "Về gặp Trịnh Quán Chi",
    },
    {
      t: 1315,
      v: 5,
      npc: "Bạch Doanh Doanh",
      map: 407,
      picks: ["Bái kiến giáo chủ"],
      tip: "Bạch Doanh Doanh giáo chủ Ngũ Độc giáo phái người đến tìm ngươi",
    },
    {
      t: 1316,
      v: 1,
      kill: {
        mons: ["Xi Hỏa Đại trưởng lão"],
        spots: {
          412: [1553, 2976],
        },
      },
      award: 75,
      tip: "Đến tầng 1 Long Nhãn động diệt Xi Hỏa đại Trưởng lão",
    },
    {
      t: 1316,
      v: 2,
      npc: "Bạch Doanh Doanh",
      map: 407,
      picks: ["Bái kiến giáo chủ"],
      tip: "Về gặp Bạch Doanh Doanh",
    },
    {
      t: 1316,
      v: 3,
      npc: "Bách Hiểu Sinh",
      map: 200,
      tip: "Đến tìm Bách Hiểu Sinh",
    },
    {
      t: 1316,
      v: 4,
      npc: "Lưu Điển",
      map: 400,
      tip: "Gặp Lưu Điển ở Đại Lý",
    },
    {
      t: 1316,
      v: 5,
      npc: "Lưu Điển",
      map: 400,
      tip: "Đến Tây Song Bản Nạp thu thập 10 tấm Đại Lý Cựu Chí",
      need: [
        [
          2,
          0,
          379,
          10,
          {
            hunt: {
              mons: ["Hắc Tinh Tinh"],
              spots: {
                402: [1490, 2941],
              },
            },
          },
        ],
      ],
    },
    {
      t: 1316,
      v: 6,
      ...uo,
      tip: "Đến Đại Lý hỏi về thân thế của Trịnh Quán Chi",
    },
    {
      t: 1316,
      v: 7,
      kill: {
        mons: ["Ma Hô La Già"],
        spots: {
          402: [1319, 2955],
        },
      },
      tip: "Đến Tây Song Bản Nạp giết Ma Hô La Ca",
    },
    {
      t: 1316,
      v: 8,
      ...uo,
      tip: "Về gặp Trịnh Quán Chi",
    },
    {
      t: 1318,
      v: 10,
      also: [[1316, 9]],
      done: true,
    },
  ],
};
var l9 = [
  [504, 1309, 3066],
  [504, 1283, 2921],
  [504, 1378, 2843],
  [504, 1409, 2917],
  [504, 1530, 2925],
  [504, 1582, 3009],
  [504, 1482, 3032],
  [504, 1383, 3141],
  [504, 1426, 2819],
  [504, 1578, 2867],
  [504, 1456, 2936],
  [504, 1405, 3124],
  [504, 1495, 3184],
  [504, 1534, 3145],
  [504, 1433, 3022],
  [504, 1511, 2886],
  [504, 1361, 2972],
  [504, 1317, 2816],
  [504, 1323, 3049],
  [504, 1580, 3115],
  [501, 1495, 2843],
  [501, 1424, 2851],
  [501, 1370, 2838],
  [501, 1296, 2832],
  [501, 1310, 2917],
  [501, 1298, 3103],
  [501, 1320, 2999],
  [501, 1356, 3173],
  [501, 1404, 3090],
  [501, 1545, 3136],
  [501, 1566, 2889],
  [501, 1575, 3050],
  [501, 1537, 2961],
  [501, 1414, 2972],
  [501, 1470, 2968],
  [501, 1485, 3066],
  [501, 1341, 3023],
  [501, 1375, 2959],
  [501, 1452, 3012],
  [501, 1539, 2845],
  [507, 1579, 3495],
  [507, 1579, 3397],
  [507, 1553, 3265],
  [507, 1595, 3200],
  [507, 1642, 3212],
  [507, 1713, 3185],
  [507, 1809, 3281],
  [507, 1777, 3361],
  [507, 1859, 3210],
  [507, 1888, 3361],
  [507, 1829, 3435],
  [507, 1755, 3457],
  [507, 1662, 3455],
  [507, 1610, 3285],
  [507, 1605, 3399],
  [507, 1833, 3391],
  [507, 1845, 3314],
  [507, 1735, 3311],
  [507, 1678, 3363],
  [507, 1755, 3264],
];
var dx = {
  t: 2033,
  list: l9,
};
var yo = {
  npc: "Âu Dương Họa",
  map: 500,
};
var sa = {
  npc: "Xa Luân Bá Vương",
  map: 507,
};
var Os = {
  npc: "Thác Bạt Hoằng",
  map: 500,
};
var Cc = {
  npc: "Tôn Nhị Liên",
  map: 507,
};
var Mc = {
  npc: "Tiểu nhị",
  map: 507,
};
var io = " (đeo danh hiệu Nhất Phẩm Đường)";
export { yo, Cc, Mc, sa, io, dx, Os, zs };
