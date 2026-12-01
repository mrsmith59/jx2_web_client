import { Tr, Gh, Ik } from "/src/automation/tree-farming.js";
var factionJoinPlan = {
  1: {
    name: "Thiếu Lâm",
    envoy: "Thiếu Lâm",
    task: 1001,
    sex: 1,
    master: "Huyền Từ",
    done: 8,
    steps: {
      0: {
        npc: "Huyền Từ",
        picks: Tr("Thiếu Lâm"),
        tip: "Gặp Phương Trượng Huyền Từ xin nhập môn",
      },
      1: {
        npc: "Huyền Minh",
        tip: "Đi tìm Huyền Minh hỏi chuyện nhập môn",
      },
      2: {
        npc: "Hỏa Công Đầu",
        picks: ["Đưa 50 đồng"],
        tip: "Tìm Hỏa Công Đầu tẩy trần (50 đồng)",
      },
      3: {
        npc: "Huyền Minh",
        tip: "Quay về gặp Huyền Minh",
      },
      4: {
        npc: "Hương khách",
        tip: "Xuống chân núi tìm Hương khách xin cháo Lạp Bát",
      },
      5: {
        npc: "Hương khách",
        need: [1, 1, 1, 3],
        craft: 1,
        tip: "Làm 3 cái bánh ngô đổi cháo Lạp Bát",
      },
      6: {
        npc: "Huyền Minh",
        tip: "Mang cháo Lạp Bát về cho Huyền Minh",
      },
      7: {
        npc: "Huyền Từ",
        picks: ["Đồng ý"],
        tip: "Gặp Phương Trượng gia nhập Thiếu Lâm",
      },
    },
  },
  2: {
    name: "Võ Đang",
    envoy: "Võ Đang",
    task: 1002,
    master: "Tử Hạc chân nhân",
    done: 4,
    steps: {
      0: {
        npc: "Tử Hạc chân nhân",
        picks: Tr("Võ Đang"),
        tip: "Gặp Tử Hạc Chân Nhân xin nhập môn",
      },
      1: {
        npc: "Trương Ngọ Dương",
        picks: [
          "Để ta đọc thuộc Đạo Đức kinh",
          "Đạo Khả Đạo",
          "Huyền Tẵn",
          "Thủy",
          "Thanh Tịnh",
          "Tự nhiên",
        ],
        tip: "Gặp Trương Ngọ Dương, đọc thuộc Đạo Đức kinh",
      },
      2: {
        npc: "Trương Ngọ Dương",
        need: [
          [0, 2, 14, 1],
          [2, 1, 12, 1],
        ],
        buy: {
          npc: "Minh Nguyệt",
          picks: ["Ta muốn mua vật phẩm bái sư", "Mua"],
        },
        tip: "Mang Hiệp Thiếu Kiếm và Thiêu tửu bái sư",
      },
      3: {
        npc: "Tử Hạc chân nhân",
        tip: "Quay về gặp Chưởng môn gia nhập Võ Đang",
      },
    },
  },
  3: {
    name: "Nga My",
    envoy: "Nga My",
    task: 1003,
    sex: 2,
    master: "Chân Như sư thái",
    done: 6,
    steps: {
      0: {
        npc: "Chân Như sư thái",
        picks: Tr("Nga My"),
        tip: "Gặp Chân Như sư thái xin nhập môn",
      },
      1: {
        npc: "Chu Thiện Nhân",
        map: 300,
        tip: "Đi Thành Đô giúp Chu Thiện Nhân",
      },
      2: {
        npc: "Chu Thiện Nhân",
        map: 300,
        refugees: [
          ["Nạn dân_Giáp", 1006],
          ["Nạn dân ất", 1007],
          ["Nạn dân_Bính", 1008],
          ["Nạn dân_Đinh", 1011],
        ],
        picks: ["Nhiệm vụ Nga My phái"],
        tip: "Báo tin cho 4 nạn dân rồi về gặp Chu Thiện Nhân",
      },
      4: {
        npc: "Chu Thiện Nhân",
        map: 300,
        need: [2, 1, 12, 2],
        hunt: Gh,
        tip: "Giáo huấn Lưu Manh ở Tây Thành Đô, lấy 2 bình Thiêu tửu",
      },
      5: {
        npc: "Chân Như sư thái",
        tip: "Về Nga My gặp Chân Như sư thái",
      },
    },
  },
  4: {
    name: "Cái Bang",
    envoy: "Cái Bang",
    task: 1004,
    master: "Long Tại Thiên",
    done: 2,
    steps: {
      0: {
        npc: "Long Tại Thiên",
        picks: Tr("Cái Bang"),
        tip: "Gặp Bang chủ Long Tại Thiên xin nhập môn",
      },
      1: {
        npc: "Long Tại Thiên",
        need: [2, 1, 12, 1],
        hunt: Gh,
        give: {
          task: 1010,
          npcs: [
            "Hồng Thất",
            "Vưu Tri Vị",
            "Tống Nguyên An",
            "Mã Tịnh Sinh",
            "Trần Chung Hạc",
          ],
        },
        tip: "Tìm 6 bình Thiêu tửu, dâng cho các đệ tử và Bang chủ",
      },
    },
  },
  5: {
    name: "Đường Môn",
    envoy: "Đường Môn",
    task: 1005,
    master: "Đường Môn Lão Lão",
    done: 8,
    steps: {
      0: {
        npc: "Đường Môn Lão Lão",
        picks: Tr("Đường Môn"),
        tip: "Gặp Đường Môn Lão Lão xin nhập môn",
      },
      1: {
        npc: "Đường Thiên Tiếu",
        tip: "Đi tìm Đường Thiên Tiếu nhận thử thách",
      },
      2: {
        npc: "Đường Xuân",
        picks: ["Làm Tạp dịch", "Nhiệm vụ Đường Môn"],
        tip: "Tìm Tổng quản Dược phòng Đường Xuân",
      },
      3: {
        npc: "Đường Xuân",
        need: [2, 1, 3, 5],
        hunt: Ik,
        picks: ["Nhiệm vụ Đường Môn"],
        tip: "Mang 5 Răng sói xám cho Đường Xuân",
      },
      4: {
        npc: "Đường Vân",
        tip: "Tìm Đường Vân hỏi cách dùng Hóa Cốt Phấn",
      },
      5: {
        use: [2, 0, 6],
        at: [1600, 2816],
        tip: "Dùng xẻng đào 1 cái bẫy",
      },
      6: {
        npc: "Đường Vân",
        tip: "Quay về phục mệnh Đường Vân",
      },
      7: {
        npc: "Đường Môn Lão Lão",
        tip: "Đi tìm Đường Môn Lão Lão",
      },
    },
  },
  6: {
    name: "Thiên Ba Dương phủ",
    envoy: "Thiên Ba Dương phủ",
    task: (i) => (i === 1 ? 1031 : 1032),
    master: "Xa Thái Quân",
    done: 8,
    steps: (i) =>
      i === 1
        ? {
            0: {
              npc: "Xa Thái Quân",
              picks: Tr("Thiên Ba Dương phủ"),
              tip: "Gặp Xa Thái Quân xin nhập môn",
            },
            1: {
              npc: "Dương Tôn Bảo",
              tip: "Đi tìm Dương Tôn Bảo xin gia nhập Dương môn",
            },
            2: {
              npc: "Tào Bân",
              map: 200,
              tip: "Đi Biện Kinh tìm Tào Bân",
            },
            3: {
              npc: "Bán ngựa",
              map: 200,
              tip: "Tìm Bán ngựa ở Biện Kinh",
            },
            4: {
              npc: "Tào Bân",
              map: 200,
              tip: "Quay về gặp Tào Bân",
            },
            5: {
              npc: "Dương Tôn Bảo",
              tip: "Về gặp Dương Tôn Bảo",
            },
            6: {
              npc: "Dương Tôn Bảo",
              need: [1, 3, 2, 2],
              hunt: Gh,
              tip: "Tìm 2 phần thịt Gà cho Dương Tôn Bảo",
            },
            7: {
              npc: "Xa Thái Quân",
              tip: "Gặp Xa Thái Quân gia nhập Dương Môn",
            },
          }
        : {
            0: {
              npc: "Xa Thái Quân",
              picks: Tr("Thiên Ba Dương phủ"),
              tip: "Gặp Xa Thái Quân xin nhập môn",
            },
            1: {
              npc: "Mộc Quế Anh",
              tip: "Đi tìm Mộc Quế Anh xin gia nhập Dương môn",
            },
            2: {
              npc: "Triệu Phổ",
              map: 200,
              picks: ["Vãn bối muốn sắp xếp"],
              tip: "Đi Biện Kinh tìm Triệu Phổ",
            },
            3: {
              npc: "Cấm quân",
              map: 200,
              tip: "Đến cổng Hoàng cung tìm Cấm quân",
            },
            4: {
              npc: "Triệu Phổ",
              map: 200,
              picks: ["Vãn bối muốn sắp xếp"],
              tip: "Quay về gặp Triệu Phổ",
            },
            5: {
              npc: "Mộc Quế Anh",
              tip: "Về gặp Mộc Quế Anh",
            },
            6: {
              npc: "Mộc Quế Anh",
              need: [1, 0, 1, 5],
              craft: 2,
              tip: "Làm 5 cuộn băng cho Mộc Quế Anh",
            },
            7: {
              npc: "Xa Thái Quân",
              tip: "Gặp Xa Thái Quân gia nhập Dương Môn",
            },
          },
  },
  7: {
    name: "Ngũ Độc",
    envoy: "Ngũ Độc Giáo",
    task: 1033,
    master: "Bạch Doanh Doanh",
    done: 8,
    steps: {
      0: {
        npc: "Bạch Doanh Doanh",
        picks: Tr("Ngũ Độc"),
        tip: "Gặp Bạch Doanh Doanh xin nhập môn",
      },
      1: {
        npc: "Câu Sách",
        tip: "Tìm Thủ tọa Quỷ Sư Câu Sách",
      },
      2: {
        npc: "Phương Viên",
        picks: ["3.Phím V", "2.Phím L", "2.Phím Space"],
        tip: "Qua phòng bên tìm Phương Viên Quỷ Sư",
      },
      3: {
        npc: "Phương Viên",
        picks: ["1.Thiếu Lâm tục gia"],
        tip: "Trả lời câu hỏi của Phương Viên",
      },
      4: {
        npc: "Vưu Dung",
        picks: ["Đưa 1 lượng bạc"],
        tip: "Tìm Vưu Dung Quỷ Sư",
      },
      5: {
        npc: "Tây Đồ",
        picks: [
          "1.Tìm Xa phu",
          "2.Làm nhiệm vụ Thương hội",
          "2.Gửi ở rương chứa đồ",
        ],
        tip: "Tìm Tây Đồ Quỷ Sư",
      },
      6: {
        npc: "Câu Sách",
        tip: "Về gặp Câu Sách",
      },
      7: {
        npc: "Bạch Doanh Doanh",
        tip: "Gặp Bạch Doanh Doanh gia nhập Ngũ Độc giáo",
      },
    },
  },
  8: {
    name: "Côn Lôn",
    envoy: "Côn Lôn",
    closed: true,
    sex: 1,
    master: "Chu Bất Hoặc",
    gtask: [
      [132, "Chu Bất Hoặc", "Mã Bất Tiền"],
      [133, "Mã Bất Tiền", "Tần Bất Tri"],
      [134, "Tần Bất Tri", "Tần Bất Tri"],
      [135, "Tần Bất Tri", "Mã Bất Tiền"],
    ],
  },
  9: {
    name: "Minh giáo",
    envoy: "Minh giáo",
    closed: true,
    master: "Phương Lạp",
    gtask: [
      [406, "Phương Lạp", "Phương Thất Phật"],
      [407, "Phương Thất Phật", "Hầu Đôn"],
      [408, "Hầu Đôn", "Vương Dần"],
      [409, "Vương Dần", "Tư Hành Phương"],
      [410, "Tư Hành Phương", "Lệ Thiên Nhuận"],
      [411, "Lệ Thiên Nhuận", "Đặng Nguyên Gíác"],
      [412, "Đặng Nguyên Gíác", "Phương Lạp"],
      [413, "Phương Lạp", "Phương Lạp"],
    ],
  },
  10: {
    name: "Thúy Yên",
    envoy: "Thúy Yên",
    closed: true,
    sex: 2,
    master: "Sài Hoàng Nhi",
    gtask: [
      [136, "Sài Hoàng Nhi", "Chu Tử Văn"],
      [137, "Chu Tử Văn", "Tử Quyên"],
      [138, "Tử Quyên", "Chu Tử Văn"],
      [139, "Chu Tử Văn", "Hồ Man Thành"],
      [140, "Hồ Man Thành", "Hồ Man Thành"],
      [141, "Hồ Man Thành", "Sài Hoàng Nhi"],
    ],
  },
};
var ac = (i, n) => (typeof i.task == "function" ? i.task(n) : i.task);
var Vh = (i, n) => (typeof i.steps == "function" ? i.steps(n) : i.steps);
var Xh = (i, n) => !i.closed && (!i.sex || i.sex === n);
export { factionJoinPlan, ac, Vh, Xh };
