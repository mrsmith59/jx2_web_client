/*! Copyright (c) VoLam2US. All rights reserved. */
// Recovered from the public release. Descriptive names inferred; see evidence/recovery.json.
/*! Copyright (c) VoLam2US. All rights reserved. */
import "/src/runtime/require-shim.js";
var D = [
  {
    id: 1,
    type: 1,
    name: "Nhậm Mạch",
    x: 2,
    y: 12,
    max: 12,
    ic: 0,
    bg: 1,
    fx: [
      {
        d: "Mở huyệt vị Nhậm Mạch tầng %d",
        v: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
      },
    ],
  },
  {
    id: 2,
    type: 2,
    name: "Đốc Mạch",
    x: 46,
    y: 12,
    max: 12,
    ic: 1,
    bg: 1,
    fx: [
      {
        d: "Mở huyệt vị Đốc Mạch tầng %d",
        v: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
      },
    ],
  },
  {
    id: 3,
    type: 3,
    name: "Đới Mạch",
    x: 2,
    y: 29,
    max: 12,
    ic: 2,
    bg: 1,
    fx: [
      {
        d: "Mở huyệt vị Đái Mạch tầng %d",
        v: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
      },
    ],
  },
  {
    id: 4,
    type: 4,
    name: "Xung Mạch",
    x: 46,
    y: 29,
    max: 12,
    ic: 3,
    bg: 1,
    fx: [
      {
        d: "Mở huyệt vị Xung Mạch tầng %d",
        v: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
      },
    ],
  },
  {
    id: 5,
    type: 1,
    name: "Khúc Cốt",
    x: 5,
    y: 12,
    max: 12,
    ic: 4,
    bg: 0,
    fx: [
      {
        d: "Giới hạn vác năng tăng %d%%",
        v: [10, 12, 14, 16, 18, 20, 25, 30, 35, 40, 45, 50],
      },
    ],
  },
  {
    id: 6,
    type: 1,
    name: "Trung Cực",
    x: 8,
    y: 12,
    max: 12,
    ic: 5,
    bg: 0,
    fx: [
      {
        d: "Giới hạn thể lực tăng %d điểm",
        v: [10, 14, 18, 22, 26, 30, 40, 50, 60, 70, 80, 90],
      },
    ],
  },
  {
    id: 7,
    type: 1,
    name: "Thần Quyết",
    x: 12,
    y: 12,
    max: 12,
    ic: 6,
    bg: 0,
    fx: [
      {
        d: "Tốc độ cộng thêm khi cưỡi ngựa tăng%d%%",
        v: [100, 120, 140, 160, 180, 200, 200, 200, 200, 200, 200, 200],
      },
      {
        d: "Giới hạn sinh lực tăng %d",
        v: [0, 0, 0, 0, 0, 0, 4e3, 8e3, 12e3, 16e3, 2e4, 24e3],
      },
    ],
  },
  {
    id: 8,
    type: 1,
    name: "Quan Nguyên",
    x: 8,
    y: 15,
    max: 12,
    ic: 7,
    bg: 0,
    fx: [
      {
        d: "kinh nghiệm nhận được tăng %d%%",
        v: [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60],
      },
    ],
  },
  {
    id: 9,
    type: 1,
    name: "Kiến Li",
    x: 12,
    y: 15,
    max: 12,
    ic: 8,
    bg: 0,
    fx: [
      {
        d: "Yêu cầu cấp độ của trang bị giảm %d",
        v: [3, 4, 5, 6, 7, 8, 9, 10, 10, 10, 10, 10],
      },
      {
        d: "Giới hạn sinh lực tăng %d",
        v: [0, 0, 0, 0, 0, 0, 0, 4e3, 8e3, 12e3, 16e3, 2e4],
      },
    ],
  },
  {
    id: 10,
    type: 1,
    name: "Cưu Vĩ",
    x: 16,
    y: 9,
    max: 12,
    ic: 9,
    bg: 0,
    fx: [
      {
        d: "Thời gian hỗ trợ công kích kéo dài %d%%",
        v: [5, 6, 7, 8, 9, 10, 15, 20, 25, 30, 35, 40],
      },
    ],
  },
  {
    id: 11,
    type: 1,
    name: "Thiên Trung",
    x: 16,
    y: 12,
    max: 12,
    ic: 10,
    bg: 0,
    fx: [
      {
        d: "Thời gian hỗ trợ phòng ngự kéo dài %d%%",
        v: [5, 6, 7, 8, 9, 10, 15, 20, 25, 30, 35, 40],
      },
    ],
  },
  {
    id: 12,
    type: 1,
    name: "Phong Trì",
    x: 20,
    y: 9,
    max: 12,
    ic: 11,
    bg: 0,
    fx: [
      {
        d: "Tốc độ di chuyển tăng %d%%",
        v: [10, 12, 14, 16, 18, 20, 20, 20, 20, 20, 20, 20],
      },
      {
        d: "Nội lực tăng %d",
        v: [10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 35],
      },
    ],
  },
  {
    id: 13,
    type: 1,
    name: "Bách Li",
    x: 2,
    y: 5,
    max: 12,
    ic: 12,
    bg: 2,
    fx: [
      {
        d: "Kỹ năng chủ động %d",
        v: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
        skill: 30122,
      },
    ],
  },
  {
    id: 14,
    type: 1,
    name: "Ngọc Đường",
    x: 20,
    y: 5,
    max: 12,
    ic: 13,
    bg: 0,
    fx: [
      {
        d: "Gân cốt tăng %d",
        v: [10, 16, 22, 28, 34, 40, 60, 80, 100, 120, 140, 160],
      },
      {
        d: "Võ công tiêu hao giảm %d%%",
        v: [0, 0, 0, 5, 10, 15, 15, 15, 15, 15, 15, 15],
      },
    ],
  },
  {
    id: 15,
    type: 1,
    name: "Tử Cung",
    x: 8,
    y: 2,
    max: 12,
    ic: 14,
    bg: 0,
    fx: [
      {
        d: "Sức mạnh tăng %d",
        v: [10, 16, 22, 28, 34, 40, 60, 80, 100, 120, 140, 160],
      },
      {
        d: "600 giây độ bền của áo phục hồi %d",
        v: [0, 0, 0, 2, 3, 4, 4, 4, 4, 4, 4, 4],
      },
    ],
  },
  {
    id: 16,
    type: 1,
    name: "Tuyền Ky",
    x: 12,
    y: 5,
    max: 12,
    ic: 15,
    bg: 0,
    fx: [
      {
        d: "Linh hoạt tăng %d",
        v: [10, 16, 22, 28, 34, 40, 60, 80, 100, 120, 140, 160],
      },
      {
        d: "600 giây độ bền của nón phục hồi %d",
        v: [0, 0, 0, 2, 3, 4, 4, 4, 4, 4, 4, 4],
      },
    ],
  },
  {
    id: 17,
    type: 1,
    name: "Liêm Tuyền",
    x: 8,
    y: 5,
    max: 12,
    ic: 16,
    bg: 0,
    fx: [
      {
        d: "Nội công tăng %d",
        v: [10, 16, 22, 28, 34, 40, 60, 80, 100, 120, 140, 160],
      },
      {
        d: "600 giây độ bền của vũ khí phục hồi %d",
        v: [0, 0, 0, 2, 3, 4, 4, 4, 4, 4, 4, 4],
      },
    ],
  },
  {
    id: 18,
    type: 1,
    name: "Thiên Đột",
    x: 12,
    y: 2,
    max: 12,
    ic: 17,
    bg: 0,
    fx: [
      {
        d: "Thân pháp tăng %d",
        v: [10, 16, 22, 28, 34, 40, 60, 80, 100, 120, 140, 160],
      },
      {
        d: "600 giây độ bền của quần phục hồi %d",
        v: [0, 0, 0, 2, 3, 4, 4, 4, 4, 4, 4, 4],
      },
    ],
  },
  {
    id: 19,
    type: 2,
    name: "Huyền Khu",
    x: 42,
    y: 9,
    max: 12,
    ic: 18,
    bg: 0,
    fx: [
      {
        d: "Độc sát tăng %d",
        v: [100, 116, 132, 212, 244, 276, 350, 424, 498, 572, 646, 720],
      },
    ],
  },
  {
    id: 20,
    type: 2,
    name: "Hậu Đỉnh",
    x: 39,
    y: 9,
    max: 12,
    ic: 19,
    bg: 0,
    fx: [
      {
        d: "Tấn công có tỷ lệ tăng độc sát %d",
        v: [150, 180, 210, 360, 420, 480, 660, 825, 990, 1155, 1320, 1485],
      },
    ],
  },
  {
    id: 21,
    type: 2,
    name: "á Môn",
    x: 32,
    y: 9,
    max: 12,
    ic: 20,
    bg: 0,
    fx: [
      {
        d: "Thân pháp tăng %d",
        v: [15, 20, 25, 30, 35, 40, 60, 80, 100, 120, 140, 160],
      },
    ],
  },
  {
    id: 22,
    type: 2,
    name: "Mệnh Môn",
    x: 28,
    y: 9,
    max: 12,
    ic: 21,
    bg: 0,
    fx: [
      {
        d: "Thân pháp tăng %d",
        v: [15, 20, 25, 30, 35, 40, 60, 80, 100, 120, 140, 160],
      },
      {
        d: "Giảm sát thương bạo kích tăng %d",
        v: [0, 0, 0, 15, 20, 25, 35, 45, 55, 65, 75, 85],
      },
    ],
  },
  {
    id: 23,
    type: 2,
    name: "Chí Dương",
    x: 42,
    y: 12,
    max: 12,
    ic: 22,
    bg: 0,
    fx: [
      {
        d: "Sát thương tăng %d",
        v: [90, 102, 114, 174, 198, 222, 400, 580, 760, 940, 1120, 1300],
      },
    ],
  },
  {
    id: 24,
    type: 2,
    name: "Bách Hội",
    x: 39,
    y: 12,
    max: 12,
    ic: 23,
    bg: 0,
    fx: [
      {
        d: "Tấn công có tỷ lệ tăng sát thương %d",
        v: [120, 144, 168, 288, 336, 384, 480, 600, 720, 840, 960, 1080],
      },
    ],
  },
  {
    id: 25,
    type: 2,
    name: "Trung Khu",
    x: 36,
    y: 12,
    max: 12,
    ic: 24,
    bg: 0,
    fx: [
      {
        d: "Linh hoạt tăng %d",
        v: [15, 20, 25, 30, 35, 40, 60, 80, 100, 120, 140, 160],
      },
      {
        d: "Phòng thủ bạo kích tăng %d",
        v: [0, 0, 0, 10, 15, 20, 30, 40, 50, 60, 70, 80],
      },
    ],
  },
  {
    id: 26,
    type: 2,
    name: "Thần Đạo",
    x: 32,
    y: 15,
    max: 12,
    ic: 25,
    bg: 0,
    fx: [
      {
        d: "Linh hoạt tăng %d",
        v: [15, 20, 25, 30, 35, 40, 60, 80, 100, 120, 140, 160],
      },
    ],
  },
  {
    id: 27,
    type: 2,
    name: "Thân Trụ",
    x: 42,
    y: 15,
    max: 12,
    ic: 26,
    bg: 0,
    fx: [
      {
        d: "Sát thương Cổ Độc tăng %d",
        v: [200, 240, 280, 480, 560, 640, 760, 880, 1e3, 1120, 1240, 1360],
      },
    ],
  },
  {
    id: 28,
    type: 2,
    name: "Phong Phủ",
    x: 39,
    y: 15,
    max: 12,
    ic: 27,
    bg: 0,
    fx: [
      {
        d: "Tấn công có tỷ lệ tăng sát thương Cổ Độc %d",
        v: [250, 300, 350, 600, 700, 800, 900, 1e3, 1100, 1200, 1300, 1400],
      },
    ],
  },
  {
    id: 29,
    type: 2,
    name: "Cân Túc",
    x: 32,
    y: 5,
    max: 12,
    ic: 28,
    bg: 0,
    fx: [
      {
        d: "Sức mạnh tăng %d",
        v: [15, 20, 25, 35, 45, 55, 75, 95, 115, 135, 155, 175],
      },
    ],
  },
  {
    id: 30,
    type: 2,
    name: "Yếu Du",
    x: 28,
    y: 5,
    max: 12,
    ic: 29,
    bg: 0,
    fx: [
      {
        d: "Nội công tăng %d",
        v: [15, 20, 25, 35, 45, 55, 75, 95, 115, 135, 155, 175],
      },
    ],
  },
  {
    id: 31,
    type: 2,
    name: "Tích Trung",
    x: 32,
    y: 2,
    max: 12,
    ic: 30,
    bg: 0,
    fx: [
      {
        d: "Tốc độ công kích % tăng %d%%",
        v: [10, 14, 18, 22, 26, 30, 30, 30, 30, 30, 30, 30],
      },
      {
        d: "Giới hạn sinh lực tăng %d",
        v: [0, 0, 0, 0, 0, 0, 5e3, 1e4, 15e3, 2e4, 25e3, 3e4],
      },
    ],
  },
  {
    id: 32,
    type: 2,
    name: "Linh Đài",
    x: 36,
    y: 2,
    max: 12,
    ic: 20,
    bg: 0,
    fx: [
      {
        d: "Né tránh tăng %d",
        v: [150, 200, 250, 300, 350, 400, 450, 500, 550, 600, 650, 700],
      },
    ],
  },
  {
    id: 33,
    type: 2,
    name: "Đại Trùy",
    x: 39,
    y: 2,
    max: 12,
    ic: 31,
    bg: 0,
    fx: [
      {
        d: "Sinh lực tăng %d",
        v: [
          750, 1200, 1650, 2100, 2550, 3e3, 8e3, 13e3, 18e3, 23e3, 28e3, 33e3,
        ],
      },
    ],
  },
  {
    id: 34,
    type: 2,
    name: "Âm Lăng",
    x: 42,
    y: 2,
    max: 12,
    ic: 32,
    bg: 0,
    fx: [
      {
        d: "Trị số hộ giáp nội phòng tăng %d",
        v: [15, 20, 25, 33, 40, 48, 55, 62, 69, 76, 83, 90],
      },
      {
        d: "Bạo kích cộng thêm tăng %d",
        v: [0, 0, 0, 0, 15, 20, 30, 40, 50, 60, 70, 80],
      },
    ],
  },
  {
    id: 35,
    type: 2,
    name: "Não Hộ",
    x: 42,
    y: 5,
    max: 12,
    ic: 33,
    bg: 0,
    fx: [
      {
        d: "Trị số hộ giáp ngoại phòng tăng %d",
        v: [15, 20, 25, 33, 40, 48, 55, 62, 69, 76, 83, 90],
      },
      {
        d: "Điểm bạo kích tăng %d",
        v: [0, 0, 0, 0, 10, 15, 25, 35, 45, 55, 65, 75],
      },
    ],
  },
  {
    id: 36,
    type: 2,
    name: "Tinh Minh",
    x: 46,
    y: 5,
    max: 12,
    ic: 34,
    bg: 2,
    fx: [
      {
        d: "Kỹ năng chủ động:",
        v: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
        skill: 30123,
      },
    ],
  },
  {
    id: 37,
    type: 3,
    name: "Ngoại Khâu",
    x: 5,
    y: 29,
    max: 12,
    ic: 35,
    bg: 0,
    fx: [
      {
        d: "Ngoại công tăng %d%%",
        v: [5, 8, 11, 14, 17, 20, 30, 40, 50, 60, 70, 80],
      },
    ],
  },
  {
    id: 38,
    type: 3,
    name: "Thiên Tông",
    x: 8,
    y: 29,
    max: 12,
    ic: 36,
    bg: 0,
    fx: [
      {
        d: "Tấn công có tỷ lệ tăng ngoại công %d%%",
        v: [10, 14, 18, 22, 26, 30, 40, 50, 60, 70, 80, 90],
      },
    ],
  },
  {
    id: 39,
    type: 3,
    name: "Kiên Tĩnh",
    x: 12,
    y: 27,
    max: 12,
    ic: 37,
    bg: 0,
    fx: [
      {
        d: "Gân cốt ảnh hương sinh lực tăng %d%%",
        v: [5, 8, 11, 14, 17, 20, 25, 30, 35, 40, 45, 50],
      },
    ],
  },
  {
    id: 40,
    type: 3,
    name: "Hoàn Cốt",
    x: 16,
    y: 27,
    max: 12,
    ic: 38,
    bg: 0,
    fx: [
      {
        d: "Gân cốt tăng %d",
        v: [15, 20, 25, 30, 35, 40, 60, 80, 100, 120, 140, 160],
      },
    ],
  },
  {
    id: 41,
    type: 3,
    name: "Chính Doanh",
    x: 12,
    y: 31,
    max: 12,
    ic: 39,
    bg: 0,
    fx: [
      {
        d: "Sức mạnh ảnh hưởng ngoại công tăng%d%%",
        v: [5, 8, 11, 14, 17, 20, 23, 25, 25, 25, 25, 25],
      },
      {
        d: "Giới hạn sinh lực tăng %d",
        v: [0, 0, 0, 0, 0, 0, 0, 0, 5e3, 1e4, 15e3, 2e4],
      },
    ],
  },
  {
    id: 42,
    type: 3,
    name: "Vi Đạo",
    x: 16,
    y: 31,
    max: 12,
    ic: 40,
    bg: 0,
    fx: [
      {
        d: "Sức mạnh tăng %d",
        v: [15, 20, 25, 35, 45, 55, 75, 95, 115, 135, 155, 175],
      },
    ],
  },
  {
    id: 43,
    type: 3,
    name: "Bổn Thần",
    x: 20,
    y: 31,
    max: 12,
    ic: 41,
    bg: 0,
    fx: [
      {
        d: "Thân pháp tăng %d",
        v: [15, 20, 25, 35, 45, 55, 75, 95, 115, 135, 155, 175],
      },
      {
        d: "Phòng thủ bạo kích tăng %d",
        v: [0, 0, 0, 15, 20, 25, 35, 45, 55, 65, 75, 85],
      },
    ],
  },
  {
    id: 44,
    type: 3,
    name: "Dương Bạch",
    x: 23,
    y: 31,
    max: 12,
    ic: 42,
    bg: 0,
    fx: [
      {
        d: "Nội công tăng %d",
        v: [15, 20, 25, 35, 45, 55, 75, 95, 115, 135, 155, 175],
      },
    ],
  },
  {
    id: 45,
    type: 3,
    name: "Thiên Xung",
    x: 20,
    y: 27,
    max: 12,
    ic: 43,
    bg: 0,
    fx: [
      {
        d: "Chính xác tăng %d",
        v: [200, 275, 350, 425, 500, 575, 650, 725, 800, 875, 950, 1025],
      },
      {
        d: "Giảm sát thương bạo kích tăng %d",
        v: [0, 0, 0, 10, 15, 20, 30, 40, 50, 60, 70, 80],
      },
    ],
  },
  {
    id: 46,
    type: 3,
    name: "Thừa Linh",
    x: 16,
    y: 21,
    max: 12,
    ic: 40,
    bg: 0,
    fx: [
      {
        d: "Thời gian ảnh hưởng giảm %d%%",
        v: [50, 60, 70, 80, 90, 100, 100, 100, 100, 100, 100, 100],
      },
      {
        d: "Giới hạn sinh lực tăng %d",
        v: [0, 0, 0, 0, 0, 0, 5e3, 1e4, 15e3, 2e4, 25e3, 3e4],
      },
    ],
  },
  {
    id: 47,
    type: 3,
    name: "Mục Song",
    x: 16,
    y: 24,
    max: 12,
    ic: 44,
    bg: 0,
    fx: [
      {
        d: "Tránh hiệu quả bị đẩy lùi tăng %d%%",
        v: [5, 6, 7, 8, 9, 10, 11, 12, 12, 12, 12, 12],
      },
      {
        d: "Giới hạn sinh lực tăng %d",
        v: [0, 0, 0, 0, 0, 0, 0, 0, 5e3, 1e4, 15e3, 2e4],
      },
    ],
  },
  {
    id: 48,
    type: 3,
    name: "Quang Minh",
    x: 12,
    y: 21,
    max: 12,
    ic: 45,
    bg: 0,
    fx: [
      {
        d: "Giới hạn sinh lực tăng %d",
        v: [
          1e3, 1600, 2200, 2800, 3400, 4e3, 9e3, 14e3, 19e3, 24e3, 29e3, 34e3,
        ],
      },
    ],
  },
  {
    id: 49,
    type: 3,
    name: "Huyền Chung",
    x: 8,
    y: 21,
    max: 12,
    ic: 46,
    bg: 0,
    fx: [
      {
        d: "Trị số hộ giáp ngoại phòng tăng %d",
        v: [20, 26, 32, 41, 50, 59, 68, 77, 86, 95, 104, 113],
      },
      {
        d: "Điểm bạo kích tăng %d",
        v: [0, 0, 0, 0, 10, 15, 25, 35, 45, 55, 65, 75],
      },
    ],
  },
  {
    id: 50,
    type: 3,
    name: "Ngũ Khưu",
    x: 8,
    y: 24,
    max: 12,
    ic: 47,
    bg: 0,
    fx: [
      {
        d: "Trị số hộ giáp nội phòng tăng %d",
        v: [20, 26, 32, 41, 50, 59, 68, 77, 86, 95, 104, 113],
      },
      {
        d: "Bạo kích cộng thêm tăng %d",
        v: [0, 0, 0, 0, 15, 20, 30, 40, 50, 60, 70, 80],
      },
    ],
  },
  {
    id: 51,
    type: 3,
    name: "Thiếu Xung",
    x: 2,
    y: 21,
    max: 12,
    ic: 48,
    bg: 2,
    fx: [
      {
        d: "Kỹ năng chủ động:",
        v: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
        skill: 30124,
      },
    ],
  },
  {
    id: 52,
    type: 4,
    name: "Đại Hách",
    x: 42,
    y: 29,
    max: 12,
    ic: 3,
    bg: 0,
    fx: [
      {
        d: "Sát thương nội công %d%%",
        v: [5, 8, 11, 14, 17, 20, 30, 40, 50, 60, 70, 80],
      },
    ],
  },
  {
    id: 53,
    type: 4,
    name: "Thương Khúc",
    x: 39,
    y: 29,
    max: 12,
    ic: 49,
    bg: 0,
    fx: [
      {
        d: "Tấn công có tỷ lệ tăng nội công %d%%",
        v: [10, 14, 18, 22, 26, 30, 40, 50, 60, 70, 80, 90],
      },
    ],
  },
  {
    id: 54,
    type: 4,
    name: "Âm Đô",
    x: 36,
    y: 29,
    max: 12,
    ic: 50,
    bg: 0,
    fx: [
      {
        d: "Nội công ảnh hưởng nội công tăng %d%%",
        v: [5, 8, 11, 14, 17, 20, 23, 25, 25, 25, 25, 25],
      },
      {
        d: "Giới hạn sinh lực tăng %d",
        v: [0, 0, 0, 0, 0, 0, 0, 0, 5e3, 1e4, 15e3, 2e4],
      },
    ],
  },
  {
    id: 55,
    type: 4,
    name: "Huyền Môn",
    x: 32,
    y: 27,
    max: 12,
    ic: 51,
    bg: 0,
    fx: [
      {
        d: "Nội công tăng %d",
        v: [15, 20, 25, 35, 45, 55, 75, 95, 115, 135, 155, 175],
      },
      {
        d: "Phòng thủ bạo kích tăng %d",
        v: [0, 0, 0, 15, 20, 25, 35, 45, 55, 65, 75, 85],
      },
    ],
  },
  {
    id: 56,
    type: 4,
    name: "Hoành Cốt",
    x: 28,
    y: 31,
    max: 12,
    ic: 52,
    bg: 0,
    fx: [
      {
        d: "Gân cốt tăng %d",
        v: [15, 20, 25, 30, 35, 40, 60, 95, 115, 135, 155, 175],
      },
    ],
  },
  {
    id: 57,
    type: 4,
    name: "Thái ất",
    x: 32,
    y: 31,
    max: 12,
    ic: 53,
    bg: 0,
    fx: [
      {
        d: "Linh hoạt tăng %d",
        v: [15, 20, 25, 35, 45, 55, 75, 95, 115, 135, 155, 175],
      },
    ],
  },
  {
    id: 58,
    type: 4,
    name: "Manh Du",
    x: 28,
    y: 27,
    max: 12,
    ic: 54,
    bg: 0,
    fx: [
      {
        d: "Thân pháp tăng %d",
        v: [15, 20, 25, 35, 45, 55, 75, 95, 115, 135, 155, 175],
      },
      {
        d: "Giảm sát thương bạo kích tăng %d",
        v: [0, 0, 0, 10, 15, 25, 35, 45, 55, 65, 75, 80],
      },
    ],
  },
  {
    id: 59,
    type: 4,
    name: "Tứ Mãn",
    x: 32,
    y: 21,
    max: 12,
    ic: 55,
    bg: 0,
    fx: [
      {
        d: "Hiệu quả thuốc kéo dài %d%%",
        v: [10, 14, 18, 22, 26, 30, 35, 40, 45, 50, 55, 60],
      },
    ],
  },
  {
    id: 60,
    type: 4,
    name: "Trung Chú",
    x: 32,
    y: 24,
    max: 12,
    ic: 56,
    bg: 0,
    fx: [
      {
        d: "Tốc độ thi triển tăng %d%%",
        v: [1, 2, 3, 4, 5, 6, 6, 6, 6, 6, 6, 6],
      },
      {
        d: "Giới hạn sinh lực tăng %d",
        v: [0, 0, 0, 0, 0, 0, 5e3, 1e4, 15e3, 2e4, 25e3, 3e4],
      },
    ],
  },
  {
    id: 61,
    type: 4,
    name: "Khí Huyệt",
    x: 36,
    y: 24,
    max: 12,
    ic: 57,
    bg: 0,
    fx: [
      {
        d: "Điểm nội lực tăng %d%%",
        v: [10, 14, 18, 22, 26, 30, 35, 40, 45, 50, 55, 60],
      },
    ],
  },
  {
    id: 62,
    type: 4,
    name: "Thạch Quan",
    x: 36,
    y: 21,
    max: 12,
    ic: 58,
    bg: 0,
    fx: [
      {
        d: "Điểm sinh lực tăng %d",
        v: [500, 800, 1100, 1400, 1700, 2e3, 7e3, 12e3, 17e3, 22e3, 27e3, 32e3],
      },
    ],
  },
  {
    id: 63,
    type: 4,
    name: "Thông Cốc",
    x: 42,
    y: 21,
    max: 12,
    ic: 59,
    bg: 0,
    fx: [
      {
        d: "Trị số hộ giáp nội phòng tăng %d",
        v: [10, 14, 18, 24, 30, 36, 45, 54, 63, 72, 81, 90],
      },
      {
        d: "Bạo kích cộng thêm tăng %d",
        v: [0, 0, 0, 0, 15, 20, 30, 40, 50, 60, 70, 80],
      },
    ],
  },
  {
    id: 64,
    type: 4,
    name: "Quan Môn",
    x: 42,
    y: 24,
    max: 12,
    ic: 60,
    bg: 0,
    fx: [
      {
        d: "Trị số hộ giáp ngoại phòng tăng %d",
        v: [10, 14, 18, 24, 30, 36, 45, 54, 63, 72, 81, 90],
      },
      {
        d: "Điểm bạo kích tăng %d",
        v: [0, 0, 0, 0, 10, 15, 25, 35, 45, 55, 65, 75],
      },
    ],
  },
  {
    id: 65,
    type: 4,
    name: "Khí Xung",
    x: 46,
    y: 21,
    max: 12,
    ic: 61,
    bg: 2,
    fx: [
      {
        d: "Kỹ năng bị động:",
        v: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
        skill: 30125,
      },
    ],
  },
  {
    id: 66,
    type: 1,
    name: "Hòa Cái",
    x: 5,
    y: 5,
    max: 12,
    ic: 62,
    bg: 0,
    fx: [
      {
        d: "Giới hạn điểm sinh lực tăng %d%%",
        v: [5, 8, 11, 14, 17, 20, 30, 40, 50, 60, 70, 80],
      },
    ],
  },
];
var Dt = [
  [1, 5, []],
  [5, 6, []],
  [6, 7, []],
  [5, 8, [[0, 3]]],
  [8, 9, []],
  [
    7,
    10,
    [
      [1, 0],
      [1, -3],
    ],
  ],
  [7, 11, []],
  [10, 12, []],
  [
    11,
    12,
    [
      [4, 0],
      [4, -3],
    ],
  ],
  [12, 14, []],
  [14, 16, []],
  [
    14,
    18,
    [
      [-5, 0],
      [-5, -3],
    ],
  ],
  [18, 15, []],
  [16, 17, []],
  [15, 66, [[-3, 0]]],
  [17, 66, []],
  [66, 13, []],
  [
    2,
    19,
    [
      [-2, 0],
      [-2, -3],
    ],
  ],
  [2, 23, []],
  [
    2,
    27,
    [
      [-2, 0],
      [-2, 3],
    ],
  ],
  [19, 20, []],
  [20, 25, [[-3, 0]]],
  [23, 24, []],
  [24, 25, []],
  [27, 28, []],
  [28, 25, [[-3, 0]]],
  [
    25,
    21,
    [
      [-2, 0],
      [-2, -3],
    ],
  ],
  [
    25,
    26,
    [
      [-2, 0],
      [-2, 3],
    ],
  ],
  [21, 22, []],
  [
    26,
    22,
    [
      [-2, 0],
      [-2, -6],
    ],
  ],
  [22, 30, []],
  [
    22,
    29,
    [
      [0, -2],
      [4, -2],
    ],
  ],
  [30, 31, [[0, -3]]],
  [29, 31, []],
  [31, 32, []],
  [32, 33, []],
  [33, 34, []],
  [33, 35, [[0, 3]]],
  [35, 36, []],
  [
    34,
    36,
    [
      [2, 0],
      [2, 3],
    ],
  ],
  [3, 37, []],
  [37, 38, []],
  [38, 39, [[0, -2]]],
  [38, 41, [[0, 2]]],
  [39, 40, []],
  [41, 42, []],
  [
    40,
    43,
    [
      [2, 0],
      [2, 4],
    ],
  ],
  [42, 43, []],
  [43, 44, []],
  [43, 45, []],
  [45, 47, [[0, -3]]],
  [45, 46, [[0, -6]]],
  [47, 48, [[-4, 0]]],
  [46, 48, []],
  [48, 49, []],
  [
    48,
    50,
    [
      [-2, 0],
      [-2, 3],
    ],
  ],
  [49, 51, []],
  [
    50,
    51,
    [
      [-3, 0],
      [-3, -3],
    ],
  ],
  [4, 52, []],
  [52, 53, []],
  [53, 54, []],
  [
    54,
    55,
    [
      [-2, 0],
      [-2, -2],
    ],
  ],
  [
    54,
    57,
    [
      [-2, 0],
      [-2, 2],
    ],
  ],
  [57, 56, []],
  [55, 58, []],
  [58, 60, [[0, -3]]],
  [60, 59, []],
  [60, 61, []],
  [61, 62, []],
  [62, 63, []],
  [
    62,
    64,
    [
      [3, 0],
      [3, 3],
    ],
  ],
  [63, 65, []],
  [
    64,
    65,
    [
      [2, 0],
      [2, -3],
    ],
  ],
];
var v = [
  {
    lv: 1,
    name: "Võ Hiền",
    cap: 15e4,
    attrMax: 201,
    body: ["b1-1", "b1-1", "b1-3", "b1-3"],
  },
  {
    lv: 2,
    name: "Võ Tướng",
    cap: 3e5,
    attrMax: 200,
    body: ["b2-1", "b2-1", "b2-3", "b2-3"],
  },
  {
    lv: 3,
    name: "Võ Vương",
    cap: 45e4,
    attrMax: 200,
    body: ["b3-1", "b3-1", "b3-3", "b3-3"],
  },
  {
    lv: 4,
    name: "Võ Tôn",
    cap: 6e5,
    attrMax: 200,
    body: ["b4-1", "b4-1", "b4-3", "b4-3"],
  },
  {
    lv: 5,
    name: "Võ Hoàng",
    cap: 75e4,
    attrMax: 200,
    body: ["b5-1", "b5-2", "b5-3", "b5-4"],
  },
  {
    lv: 6,
    name: "Võ Thánh",
    cap: 9e5,
    attrMax: 200,
    body: ["b6-1", "b6-2", "b6-3", "b5-4"],
  },
];
var q = 736;
var S = 520;
var St = 28;
var R = (c) => 8 + 15 * c;
var Q = (c) => 32 + 15 * c - St;
var zt = 243;
var Bt = 165 - St;
var lt = zt + 122.5;
var mt = Bt + 122.5;
var W = {
  1: "#8FCB9B",
  2: "#E6C27A",
  3: "#E8837A",
  4: "#7EA8DE",
};
var J = {
  1: "Nhậm",
  2: "Đốc",
  3: "Đới",
  4: "Xung",
};
var Wt = {
  标准男主角: 1,
  魁梧男主角: 2,
  性感女主角: 3,
  娇小女主角: 4,
};
var st = Object.fromEntries(D.map((c) => [c.id, c]));
var Jt = [1, 2, 3, 4].map((c) => D.filter((U) => U.type === c).length);
var Ut = [
  [1, "left:10px;top:118px"],
  [2, "right:10px;top:118px"],
  [3, "left:10px;bottom:16px"],
  [4, "right:10px;bottom:16px"],
];
var _t = (c) => `
#jxmer{left:50%;top:50%;transform:translate(-50%,-50%);width:min(1120px,calc(100vw - 12px));height:min(680px,calc(100dvh - 12px - var(--sa-t,0px) - var(--sa-b,0px)))}
#jxmer .jxp-head{height:44px!important}
#jxmer .jxp-body{display:flex!important;flex-direction:column;gap:10px;padding:10px!important;min-height:0;overflow:hidden;color:#F2F3F5;font:13px/1.35 var(--lg-font);font-variant-numeric:tabular-nums}
#jxmer .jxp-body>*{flex:none}
#jxmer .km-chip{position:absolute;left:12px;top:50%;transform:translateY(-50%);display:inline-flex;align-items:center;gap:5px;height:26px;padding:0 10px;border-radius:13px;background:#2A2C30;border:1px solid rgba(255,255,255,.10);font:600 12px/24px var(--lg-font);color:#E8EAED;white-space:nowrap;box-sizing:border-box}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxmer .km-chip b,html body #jxmer .km-chip b{padding:0!important;background:none!important;box-shadow:none!important;border:0!important;color:#F2D9A6!important;font:600 12px/24px var(--lg-font)!important;letter-spacing:0!important;text-shadow:none!important}
html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxmer .km-chip b::before,html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxmer .km-chip b::after{content:none!important}
#jxmer .km-hbtns{position:absolute;right:50px;top:50%;transform:translateY(-50%);display:flex;gap:8px;align-items:center}
.km-top{display:flex;align-items:center;gap:8px}
.km-leg{display:flex;gap:6px;flex-wrap:wrap}
.km-leg span{display:inline-flex;align-items:center;gap:5px;height:26px;padding:0 9px;border-radius:13px;background:#202225;border:1px solid rgba(255,255,255,.08);font:600 12px var(--lg-font);color:#E8EAED;white-space:nowrap;box-sizing:border-box}
.km-leg i{width:8px;height:8px;border-radius:50%}
.km-leg small{color:#8C9199;font-weight:500;font-size:11px}
.km-bars{flex:1;display:flex;gap:8px;min-width:0;margin-left:24px}
.km-stat{display:flex;flex-direction:column;justify-content:flex-end;gap:4px;min-width:0;flex:1}
.km-stat.qh{flex:0 0 150px}
.km-stat>div{display:flex;align-items:baseline;gap:6px;font-size:12px;white-space:nowrap}
.km-stat>div>span:first-child{color:#8C9199;flex:1}
.km-stat b{font-size:13px;font-weight:600}
.km-stat em{font-style:normal;color:#8C9199}
.km-bar{height:8px;border-radius:4px;background:rgba(255,255,255,.08);overflow:hidden}
.km-bar i{display:block;height:100%;border-radius:4px;background:linear-gradient(90deg,#C9A35A,#E6C27A)}
.km-stat.qh .km-bar i{background:linear-gradient(90deg,#4D8CEB,#7EA8DE)}
.km-main{flex:1 1 auto!important;min-height:0;display:flex;gap:8px}
.km-map{position:relative;flex:0 1 736px;min-width:0;overflow:hidden;border-radius:12px;border:1px solid rgba(255,255,255,.06);background:#18191C;touch-action:none;user-select:none;-webkit-user-select:none;cursor:default}
.km-plate{position:absolute;left:0;top:0;width:${q}px;height:${S}px;transform-origin:0 0;
  background-image:linear-gradient(90deg,rgba(255,255,255,.04) 1px,transparent 1px),linear-gradient(rgba(255,255,255,.04) 1px,transparent 1px);background-size:15px 15px;background-position:8px 4px}
.km-plate svg{position:absolute;left:0;top:0;overflow:visible;pointer-events:none}
.km-glow{position:absolute;left:${lt - 135}px;top:${mt - 135}px;width:270px;height:270px;border-radius:50%;background:radial-gradient(closest-side,rgba(230,194,122,.16),rgba(230,194,122,.07) 60%,transparent);pointer-events:none}
.km-ring,.km-body{position:absolute;left:${zt}px;top:${Bt}px;width:245px;height:245px;pointer-events:none}
.km-core{position:absolute;left:${lt - 92}px;top:${mt - 92}px;width:184px;height:184px;border-radius:50%;cursor:pointer}
.km-orb{position:absolute;width:56px;height:56px;background:url(${c}orbs.webp) no-repeat;pointer-events:none}
.km-n{position:absolute;width:38px;height:38px;margin:-19px 0 0 -19px;border-radius:50%;background:#202225;box-shadow:inset 0 0 0 1px #34373C;cursor:pointer}
.km-n.bg{box-shadow:inset 0 0 0 2px #4A4D53}
.km-n i{position:absolute;left:4px;top:4px;width:30px;height:30px;background:url(${c}icons.webp) no-repeat;opacity:.62}
.km-n.lit i{opacity:1}
.km-n:hover{filter:brightness(1.2)}
.km-n.sel::after{content:'';position:absolute;inset:-3px;border-radius:50%;border:2px solid #E6C27A;box-shadow:0 0 10px rgba(230,194,122,.45)}
.km-n b{position:absolute;left:27px;top:26px;min-width:14px;height:14px;padding:0 4px;box-sizing:border-box;border-radius:7px;background:#E6C27A;color:#1B1A17;font:700 10px/14px var(--lg-font);text-align:center;z-index:1}
.km-tag{position:absolute;font:600 11px/16px var(--lg-font);padding:1px 7px;border-radius:6px;background:rgba(24,25,28,.85);border:1px solid rgba(255,255,255,.1);pointer-events:none;white-space:nowrap}
.km-hint{position:absolute;right:6px;top:6px;font:600 11px/16px var(--lg-font);padding:1px 7px;border-radius:6px;background:rgba(24,25,28,.85);border:1px solid rgba(255,255,255,.1);color:#E8EAED;pointer-events:none;display:none}
.km-help{position:absolute;left:12px;right:12px;bottom:12px;padding:10px 12px;border-radius:10px;background:rgba(24,25,28,.94);border:1px solid rgba(255,255,255,.1);font-size:12.5px;line-height:1.5;color:#D5D8DD}
.km-help b{color:#E6C27A}
.km-side{flex:1 1 300px;min-width:0;display:flex;flex-direction:column;gap:10px;padding:12px;background:#18191C;border:1px solid rgba(255,255,255,.06);border-radius:12px;overflow:auto;scrollbar-width:thin;box-sizing:border-box}
.km-side>*{flex:none}
.km-info{display:flex;flex-direction:column;gap:10px;flex:1 0 auto!important}
.km-ptop{display:flex;gap:10px;align-items:center}
.km-pic{position:relative;width:52px;height:52px;border-radius:50%;background:#2A2C30;box-shadow:0 0 0 2px #E6C27A;flex:none;overflow:hidden}
.km-pic i{position:absolute;left:11px;top:11px;width:30px;height:30px;background:url(${c}icons.webp) no-repeat;transform:scale(1.34)}
.km-pic s{position:absolute;left:-2px;top:-2px;width:56px;height:56px;background:url(${c}orbs.webp) no-repeat}
.km-ptop div{min-width:0}
.km-ptop b{display:block;font-size:17px;font-weight:600;line-height:1.3}
.km-ptop small{font-size:12px;color:#8C9199}
.km-eff{display:grid;grid-template-columns:1fr auto 1fr;gap:6px;align-items:center;padding:10px;border-radius:10px;background:#202225}
.km-eff.one{grid-template-columns:1fr}
.km-eff>div{display:flex;flex-direction:column;gap:2px;font-size:12px;color:#8C9199;min-width:0}
.km-eff>div b{font-size:14px;font-weight:600;color:#F2F3F5}
.km-eff>div.nx b{color:#8FCB9B}
.km-eff>span{color:#8C9199}
.km-sec{font-size:10.5px;font-weight:700;letter-spacing:.05em;color:#8C9199;text-transform:uppercase}
.km-req{display:flex;flex-direction:column;gap:6px;font-size:12.5px}
.km-req>span{display:flex;gap:8px;align-items:baseline}
.km-req i{font-style:normal;width:16px;flex:none;text-align:center;color:#8C9199}
.km-req .ok i{color:#8FCB9B}
.km-req .no i,.km-req .no{color:#E8837A}
.km-req em{font-style:normal;color:#8C9199}
.km-msg{margin:0;font-size:12.5px;color:#E8837A}
.km-msg.good{color:#8FCB9B}
.km-wait{margin:0;color:#8C9199;font-size:12.5px}
.km-fill{flex:1 1 auto!important}
.km-tot{border-top:1px solid rgba(255,255,255,.06);padding-top:10px;flex:0 1 auto!important;min-height:0;overflow:auto;scrollbar-width:thin}
.km-tot>div{display:grid;grid-template-columns:1fr auto;gap:3px 10px;font-size:12px;color:#B9BDC4;margin-top:6px}
.km-tot>div b{color:#F2F3F5;font-weight:600;text-align:right}
.km-foot{margin:0;font-size:12px;color:#8C9199;text-align:center}
html.lg body #jxmer .km-go{height:44px!important;min-height:0!important;width:100%;padding:0 16px!important;border-radius:8px!important;border:1px solid #E6C27A!important;background:#E6C27A!important;
  color:#1B1A17!important;font:600 14px/1 var(--lg-font)!important;box-shadow:none!important;text-shadow:none!important;touch-action:manipulation}
html.lg body #jxmer .km-go:disabled{opacity:.4!important}
html.lg body #jxmer .km-rbtn{height:30px!important;min-height:0!important;padding:0 16px!important;border-radius:8px!important;border:1px solid #E6C27A!important;background:#2A2C30!important;
  color:#F2D9A6!important;font:600 13px/1 var(--lg-font)!important;box-shadow:none!important;text-shadow:none!important;white-space:nowrap}
html.lg body #jxmer .km-help-btn{width:32px!important;height:32px!important;min-width:0!important;min-height:0!important;padding:0!important;border-radius:8px!important;border:0!important;
  background:#2A2C30!important;color:#D5D8DD!important;font:600 14px/32px var(--lg-font)!important;box-shadow:none!important}
html.lg body #jxmer .km-help-btn.act{background:#43464C!important}
#jxmer .km-go{border:1px solid #E6C27A;background:#E6C27A;color:#1B1A17;border-radius:8px;height:44px;width:100%;font:600 14px var(--lg-font)}
#jxmer .km-rbtn{border:1px solid #E6C27A;background:#2A2C30;color:#F2D9A6;border-radius:8px;height:30px;padding:0 16px;font:600 13px var(--lg-font)}
#jxmer .km-help-btn{width:32px;height:32px;border:0;border-radius:8px;background:#2A2C30;color:#D5D8DD;font:600 14px var(--lg-font)}
/* phone held sideways (board: 844 × 390, window 44 px in from the sides, map ≈ 64 %) */
html[data-layout="phone-landscape"] #jxmer{width:min(760px,calc(100vw - 12px - var(--sa-l,0px) - var(--sa-r,0px)));height:calc(100dvh - 12px - var(--sa-t,0px) - var(--sa-b,0px))}
html[data-layout="phone-landscape"] #jxmer .jxp-head{height:38px!important}
html[data-layout="phone-landscape"] #jxmer .jxp-body{padding:6px 8px 8px!important;gap:6px}
html[data-layout="phone-landscape"] #jxmer .km-chip{height:24px;left:10px}
html[data-layout="phone-landscape"] #jxmer :is(.km-top,.km-foot,.km-tot,.km-rbtn){display:none!important}
html[data-layout="phone-landscape"] #jxmer .km-main{gap:6px}
html[data-layout="phone-landscape"] #jxmer .km-map{flex:0 1 62%}
html[data-layout="phone-landscape"] #jxmer .km-side{padding:9px;gap:7px}
html[data-layout="phone-landscape"] #jxmer .km-info{gap:7px}
html[data-layout="phone-landscape"] #jxmer .km-ptop b{font-size:15px}
html[data-layout="phone-landscape"] #jxmer .km-pic{width:44px;height:44px}
html[data-layout="phone-landscape"] #jxmer .km-pic i{left:7px;top:7px;transform:scale(1.1)}
html[data-layout="phone-landscape"] #jxmer .km-pic s{left:-6px;top:-6px}
html[data-layout="phone-landscape"] #jxmer .km-eff{padding:7px 9px}
html[data-layout="phone-landscape"] #jxmer .km-eff>div b{font-size:13px}
html[data-layout="phone-landscape"] #jxmer .km-req{gap:4px}
html[data-layout="phone-landscape"] #jxmer .km-go{position:sticky;bottom:0;box-shadow:0 -6px 10px #18191C!important}
html[data-layout="phone-landscape"] #jxmer .km-bars{margin:0}
html[data-layout="phone-landscape"] #jxmer .km-stat.qh{flex:1}
html.lg[data-layout="phone-landscape"] body #jxmer .km-go{height:40px!important}
html[data-layout^="phone"] #jxmer .km-hint{display:block}
html[data-layout="phone-landscape"] #jxmer .km-stat>div{white-space:normal;line-height:1.2;align-items:flex-start}
html[data-layout="phone-landscape"] #jxmer .km-stat>div>span:first-child{flex:0 1 auto;margin-right:auto}
html[data-layout="phone-landscape"] #jxmer .km-stat>div>span:last-child{text-align:right}
/* phone upright: one column scrolling inside the window */
html[data-layout="phone-portrait"] #jxmer{width:calc(100vw - 12px - var(--sa-l,0px) - var(--sa-r,0px));height:calc(100dvh - 12px - var(--sa-t,0px) - var(--sa-b,0px))}
html[data-layout="phone-portrait"] #jxmer .jxp-head{height:40px!important}
html[data-layout="phone-portrait"] #jxmer .jxp-body{overflow:auto!important;padding:8px!important;gap:8px}
html[data-layout="phone-portrait"] #jxmer :is(.km-foot,.km-rbtn){display:none!important}
html[data-layout="phone-portrait"] #jxmer .km-main{flex-direction:column;flex:none!important}
html[data-layout="phone-portrait"] #jxmer .km-map{flex:none;width:100%;aspect-ratio:${q}/${S}}
html[data-layout="phone-portrait"] #jxmer .km-side{flex:none;overflow:visible}
html[data-layout="phone-portrait"] #jxmer .km-bars{margin:0}
html[data-layout="phone-portrait"] #jxmer .km-stat.qh{flex:1}
`;
function createMeridian({
  frame,
  send,
  getState,
  text,
  escape: s = (z) => String(z ?? ""),
  icon,
  toast,
  assetBase = "/assets/ui/page3/km/",
}) {
  let z = assetBase;
  if (!document.getElementById("meridian-style")) {
    let t = document.createElement("style");
    t.id = "meridian-style";
    t.textContent = _t(z);
    document.head.appendChild(t);
  }
  let u = frame("jxmer", "Kinh mạch"),
    _ = u.querySelector(".jxp-body"),
    B = u.querySelector(".jxp-head"),
    Z = () => {
      u.hidden = true;
    };
  u.querySelector(".jxp-x").onclick = Z;
  B.insertAdjacentHTML("afterbegin", '<span class="km-chip">…</span>');
  B.insertAdjacentHTML(
    "beforeend",
    '<span class="km-hbtns"><button type="button" class="km-rbtn">Thăng cảnh giới</button><button type="button" class="km-help-btn" title="Hướng dẫn" aria-label="Hướng dẫn">?</button></span>',
  );
  _.innerHTML = `<div class="km-top"><div class="km-leg"></div><div class="km-bars"></div></div>
    <div class="km-main"><div class="km-map"><div class="km-plate"></div><span class="km-hint">✥ chụm 2 ngón để phóng to</span><div class="km-help" hidden></div></div>
      <div class="km-side"><div class="km-info"></div><div class="km-tot"></div></div></div>
    <p class="km-foot">Chạm một huyệt để xem; nhấp đôi (PC) hoặc bấm Xung huyệt để nâng cấp · phím J mở / đóng</p>`;
  let f = (t) => _.querySelector(t),
    b = f(".km-map"),
    tt = f(".km-plate"),
    nt = f(".km-info"),
    Ft = f(".km-tot"),
    K = f(".km-bars"),
    gt = f(".km-top"),
    ht = f(".km-side");
  f(".km-help").innerHTML =
    `<b>Kinh mạch</b> — 4 mạch Nhậm · Đốc · Đới · Xung, 66 huyệt, mỗi huyệt 12 tầng. Xung huyệt tốn chân khí trong Khí hải;
    tầng huyệt không vượt quá cảnh giới, huyệt sau cần huyệt trước đủ tầng; từ tầng 4 cần thêm Kinh Mạch Đồng Nhân và có tỉ lệ thành công.
    Thăng cảnh giới (bấm vòng giữa) nâng giới hạn Đan điền.<br>Chạm một huyệt để xem; nhấp đôi (PC) hoặc bấm Xung huyệt để nâng cấp · phím J mở / đóng.`;
  let y = null,
    P = "",
    l = 0,
    A = null,
    L = "",
    T = false,
    N = "",
    xt = false,
    bt = "",
    C = (t) => Math.trunc(Number(t) || 0).toLocaleString("vi-VN"),
    H = (t) => Number(y?.nodes?.[t] ?? y?.nodes?.[String(t)] ?? 0) || 0,
    G = () => Math.max(0, Math.min(v.length, Number(y?.level) || 0)),
    ut = () => document.documentElement.dataset.layout || "desktop",
    ft = (t, n) =>
      `-${(t % 8) * 60 + (n ? 30 : 0)}px -${Math.floor(t / 8) * 30}px`,
    it = (t, n) => `-${n * 56}px -${t * 56}px`;
  function et(t, n = {}) {
    return Promise.resolve()
      .then(() =>
        send("meridian", {
          op: t,
          ...n,
        }),
      )
      .then(
        (i) =>
          i || {
            ok: false,
            msg: "Không có phản hồi",
          },
        (i) => ({
          ok: false,
          msg: String(i?.message || i || "Lỗi"),
        }),
      )
      .then((i) => {
        if (i.meridian) {
          yt(i.meridian);
        }
        return i;
      });
  }
  let at = (t) => t?.msg || t?.error || "Chưa mở";
  function yt(t) {
    y = t;
    P = "";
  }
  function It() {
    return et("state").then((t) => {
      if (!t.ok && !t.state) {
        P = at(t);
      }
      E();
    });
  }
  function X(t) {
    L = "";
    return et("node", {
      node: t,
    }).then((n) => {
      if (t === l) {
        if (n.ok && n.node) {
          A = n.node;
        } else {
          A = null;
          L = at(n);
        }
        E();
      }
    });
  }
  function kt(t, n) {
    if (!T) {
      T = true;
      N = "";
      Nt();
      et(t, n).then((i) => {
        T = false;
        N = i.msg || (i.ok ? "" : at(i));
        xt = !!i.ok;
        if (i.ok && i.msg) {
          toast?.(i.msg);
        }
        if (l) {
          X(l);
        } else {
          E();
        }
      });
    }
  }
  let vt = (t) =>
    kt("up", {
      node: t,
    });
  function Pt() {
    let t = JSON.stringify([
      y?.nodes || {},
      G(),
      getState?.()?.player?.look?.type || "",
    ]);
    if (t === bt) return ot();
    bt = t;
    let n = [],
      i = [];
    for (let [a, d, r] of Dt) {
      let x = st[a],
        M = st[d];
      if (!x || !M) continue;
      let Y = [
        [R(x.x), Q(x.y)],
        ...r.map(([rt, Qt]) => [R(x.x + rt), Q(x.y + Qt)]),
        [R(M.x), Q(M.y)],
      ]
        .map((rt) => rt.join(","))
        .join(" ");
      if (H(a) > 0 && H(d) > 0) {
        n.push(
          `<polyline points="${Y}" stroke="${W[x.type]}" stroke-width="2"/>`,
        );
      } else {
        i.push(`<polyline points="${Y}" stroke="#404348" stroke-width="1"/>`);
      }
    }
    let e = G(),
      p = Wt[getState?.()?.player?.look?.type] || 1,
      o = v[Math.max(0, e - 1)],
      g = v
        .map((a, d) => {
          let r = ((222 + 53 * d) * Math.PI) / 180,
            x = lt + 70 * Math.cos(r),
            M = mt + 70 * Math.sin(r);
          return `<span class="km-orb" style="left:${x - 28}px;top:${M - 26}px;background-position:${it(d, 2)}"></span>
        <span class="km-orb" title="${s(a.name)}" style="left:${x - 28}px;top:${M - 28}px;background-position:${it(d, e > d ? 1 : 0)}"></span>`;
        })
        .join(""),
      h = D.map((a) => {
        let d = H(a.id),
          r = d > 0,
          x = a.bg && r ? `;box-shadow:inset 0 0 0 2px ${W[a.type]}` : "";
        return `<span class="km-n${a.bg ? " bg" : ""}${r ? " lit" : ""}" data-n="${a.id}" role="button" aria-label="${s(a.name)} tầng ${d}" title="${s(a.name)}"
        style="left:${R(a.x)}px;top:${Q(a.y)}px${x}"><i style="background-position:${ft(a.ic, r)}"></i>${r ? `<b>${d}</b>` : ""}</span>`;
      }).join("");
    tt.innerHTML = `<svg width="${q}" height="${S}" viewBox="0 0 ${q} ${S}" fill="none" stroke-linejoin="round" stroke-linecap="round">${i.join("")}${n.join("")}</svg>
      <span class="km-glow"></span><img class="km-ring" src="${z}ring.webp" alt="" draggable="false">
      <img class="km-body" src="${z}${o.body[p - 1]}.webp" alt="" draggable="false"><span class="km-core" data-realm role="button" aria-label="Cảnh giới"></span>${g}
      ${Ut.map(([a, d]) => `<span class="km-tag" style="${d};color:${W[a]}">${J[a]} mạch</span>`).join("")}${h}`;
    ot();
  }
  function ot() {
    for (let t of tt.querySelectorAll(".km-n"))
      t.classList.toggle("sel", Number(t.dataset.n) === l);
  }
  let pt = 1,
    F = 1,
    $ = 0,
    w = 0,
    dt = 0,
    $t = 0;
  function O() {
    let clientWidth = b.clientWidth,
      clientHeight = b.clientHeight,
      i = pt * F,
      e = q * i,
      p = S * i;
    $ =
      e <= clientWidth
        ? (clientWidth - e) / 2
        : Math.min(0, Math.max(clientWidth - e, $));
    w =
      p <= clientHeight
        ? (clientHeight - p) / 2
        : Math.min(0, Math.max(clientHeight - p, w));
    tt.style.transform = `translate(${$}px,${w}px) scale(${i})`;
  }
  function wt() {
    let clientWidth = b.clientWidth,
      clientHeight = b.clientHeight;
    if (!(
      !clientWidth ||
      !clientHeight ||
      (clientWidth === dt && clientHeight === $t)
    )) {
      dt = clientWidth;
      $t = clientHeight;
      pt = Math.min(clientWidth / q, clientHeight / S);
      F = 1;
      O();
    }
  }
  function Tt(t, n, i) {
    let e = Math.min(Math.max(1, 2.2 / pt), Math.max(1, F * t)),
      p = e / F;
    if (p !== 1) {
      $ = n - (n - $) * p;
      w = i - (i - w) * p;
      F = e;
      O();
    }
  }
  new ResizeObserver(() => {
    wt();
    Et();
  }).observe(b);
  let k = new Map(),
    m = null,
    j = null,
    Ct = "mouse",
    I = (t) => {
      let n = b.getBoundingClientRect();
      return {
        x: t.clientX - n.left,
        y: t.clientY - n.top,
      };
    },
    jt = () => {
      let [t, n] = [...k.values()];
      return {
        d: Math.hypot(t.x - n.x, t.y - n.y) || 1,
        x: (t.x + n.x) / 2,
        y: (t.y + n.y) / 2,
      };
    };
  b.addEventListener("pointerdown", (t) => {
    if (!(t.button > 0)) {
      Ct = t.pointerType;
      try {
        b.setPointerCapture(t.pointerId);
      } catch {}
      k.set(t.pointerId, I(t));
      if (k.size === 1) {
        m = {
          ...I(t),
          tx: $,
          ty: w,
          moved: false,
          target: t.target,
        };
      } else {
        j = jt();
        if (m) {
          m.moved = true;
        }
        f(".km-hint").style.opacity = "0";
      }
    }
  });
  b.addEventListener("pointermove", (t) => {
    if (k.has(t.pointerId)) {
      k.set(t.pointerId, I(t));
      if (k.size >= 2 && j) {
        let n = jt();
        $ += n.x - j.x;
        w += n.y - j.y;
        Tt(n.d / j.d, n.x, n.y);
        O();
        j = n;
      } else if (m) {
        let n = I(t),
          i = n.x - m.x,
          e = n.y - m.y;
        if (!m.moved && Math.hypot(i, e) > 6) {
          m.moved = true;
        }
        if (m.moved) {
          $ = m.tx + i;
          w = m.ty + e;
          O();
        }
      }
    }
  });
  let Mt = (t) => {
    if (k.has(t.pointerId)) {
      k.delete(t.pointerId);
      if (k.size === 1) {
        j = null;
        m = {
          ...[...k.values()][0],
          tx: $,
          ty: w,
          moved: true,
        };
        return;
      }
      if (!k.size) {
        if (m && !m.moved && t.type === "pointerup") {
          Xt(m.target);
        }
        m = null;
        j = null;
      }
    }
  };
  b.addEventListener("pointerup", Mt);
  b.addEventListener("pointercancel", Mt);
  b.addEventListener(
    "wheel",
    (t) => {
      t.preventDefault();
      let n = I(t);
      Tt(t.deltaY < 0 ? 1.15 : 0.8695652173913044, n.x, n.y);
    },
    {
      passive: false,
    },
  );
  b.addEventListener("dblclick", (t) => {
    if (Ct !== "mouse") return;
    let n = document
      .elementFromPoint(t.clientX, t.clientY)
      ?.closest?.("#jxmer [data-n]");
    if (n) {
      V(Number(n.dataset.n));
      vt(Number(n.dataset.n));
    }
  });
  function Xt(t) {
    let n = t?.closest?.("[data-n]");
    if (n) {
      V(Number(n.dataset.n));
    } else {
      if (t?.closest?.("[data-realm]")) {
        V(0);
      }
    }
  }
  function V(t) {
    if (!(t === l && !L)) {
      l = t;
      A = null;
      L = "";
      N = "";
      ot();
      E();
      if (t) {
        X(t);
      }
    }
  }
  function Et() {
    let t = ut().startsWith("phone");
    if (t && K.parentNode !== ht) {
      ht.prepend(K);
    } else {
      if (!t && K.parentNode !== gt) {
        gt.append(K);
      }
    }
  }
  function Ot() {
    let t = G(),
      n = v[t - 1];
    B.querySelector(".km-chip").innerHTML = ut().startsWith("phone")
      ? `${n ? s(n.name) : "Chưa nhập"} · ${t}/${v.length}`
      : `Cảnh giới <b>${n ? s(n.name) : "chưa nhập"}</b> · ${t}/${v.length}`;
  }
  function Vt() {
    let t = y || {},
      n = t.typeQi || [];
    f(".km-leg").innerHTML = [1, 2, 3, 4]
      .map((h) => {
        let a = D.filter((d) => d.type === h && H(d.id) > 0).length;
        return `<span title="${J[h]} mạch${n[h - 1] != null ? ` · chân khí ${C(n[h - 1])}` : ""}"><i style="background:${W[h]}"></i>${J[h]} <small>${a}/${Jt[h - 1]}</small></span>`;
      })
      .join("");
    let i = Number(t.cap) || v[G() - 1]?.cap || 0,
      e = Number(t.dantian) || 0,
      p = Number(t.qihai) || 0,
      o = Number(t.qihaiMax) || i,
      g = (h, a) => (a > 0 ? Math.max(0, Math.min(100, (h / a) * 100)) : 0);
    K.innerHTML = `<div class="km-stat"><div><span>Đan điền</span><span><b>${C(e)}</b> <em>/ ${C(i)}</em></span></div><div class="km-bar"><i style="width:${g(e, i)}%"></i></div></div>
      <div class="km-stat qh"><div><span>Khí hải</span><b>${C(p)}</b></div><div class="km-bar"><i style="width:${g(p, o)}%"></i></div></div>`;
  }
  let At = (t, n = "") =>
      (t?.length ? t : ["—"]).map((i) => `<b${n}>${s(i)}</b>`).join(""),
    Lt = (t) =>
      (t || [])
        .map(
          (n) =>
            `<span class="${n.ok ? "ok" : "no"}"><i>${n.ok ? "✓" : "✗"}</i>${s(n.text)}</span>`,
        )
        .join(""),
    Yt = (t) => {
      let n = Number(t);
      return n > 100 ? `${Math.round(n / 100)}%` : `${n}%`;
    };
  function Nt() {
    let t = N ? `<p class="km-msg${xt ? " good" : ""}">${s(N)}</p>` : "";
    if (!y) {
      nt.innerHTML = P
        ? `<p class="km-msg">${s(P)}</p>`
        : '<p class="km-wait">Đang tải…</p>';
      return;
    }
    if (!l) {
      let a = G(),
        d = v[a - 1],
        r = v[a],
        x = y.realmReq || [],
        M = r && x.every((Y) => Y.ok) && !T;
      nt.innerHTML = `<div class="km-ptop"><span class="km-pic"><s style="background-position:${it(Math.max(0, r ? a : a - 1), r ? 0 : 1)}"></s></span>
          <div><b>${d ? `Cảnh giới ${s(d.name)}` : "Chưa nhập cảnh giới"}</b><small>Cảnh giới ${a} / ${v.length}</small></div></div>
        <div class="km-eff${r ? "" : " one"}"><div><span>Hiện tại</span><b>${d ? s(d.name) : "—"}</b><span>Đan điền ${C(d?.cap || 0)}</span></div>
          ${r ? `<span>→</span><div class="nx"><span>Cảnh giới ${a + 1}</span><b>${s(r.name)}</b><span>Đan điền ${C(r.cap)}</span></div>` : ""}</div>
        ${r ? `<span class="km-sec">Điều kiện thăng cảnh giới</span><div class="km-req">${Lt(x) || "<span><i>·</i><em>Máy chủ kiểm tra khi thăng</em></span>"}</div>` : '<p class="km-wait">Đã đạt cảnh giới cao nhất.</p>'}
        ${t}<span class="km-fill"></span>
        ${r ? `<button type="button" class="km-go" data-km-realm ${M ? "" : "disabled"}>${T ? "Đang thăng…" : "Thăng cảnh giới"}</button>` : ""}`;
      return;
    }
    let n = st[l],
      i = H(l),
      e = A && A.id === l ? A : null,
      p = e?.max || n.max,
      o = e ? Number(e.level) || 0 : i,
      g = o >= p,
      h;
    if (e) {
      let a = o > 0 ? e.cur : ["Chưa thông"];
      h = `<div class="km-eff${g ? " one" : ""}"><div><span>Hiện tại</span>${At(a)}</div>
          ${g ? "" : `<span>→</span><div class="nx"><span>Tầng ${o + 1}</span>${At(e.next)}</div>`}</div>
        ${
          g
            ? '<p class="km-wait">Đã đạt tầng tối đa.</p>'
            : `<span class="km-sec">Điều kiện tầng ${o + 1}</span>
          <div class="km-req">${Lt(e.req)}${e.rate != null ? `<span><i>·</i><em>Tỉ lệ thành công ${Yt(e.rate)}</em></span>` : ""}</div>`
        }`;
    } else
      h = L
        ? `<p class="km-msg">${s(L)}</p>`
        : '<p class="km-wait">Đang tải…</p>';
    nt.innerHTML = `<div class="km-ptop"><span class="km-pic"><i style="background-position:${ft(n.ic, true)}"></i></span>
        <div><b>${s(e?.name || n.name)}</b><small>${J[n.type]} mạch · tầng ${o} / ${p}</small></div></div>
      ${h}${t}<span class="km-fill"></span>
      ${g ? "" : `<button type="button" class="km-go" data-km-up ${e?.canUp && !T ? "" : "disabled"}>${T ? "Đang xung…" : "Xung huyệt"}</button>`}`;
  }
  function Rt() {
    let t = [];
    if (Array.isArray(y?.totals))
      t = y.totals.map((n) =>
        Array.isArray(n) ? n : [n.name ?? n.text ?? "", n.value ?? ""],
      );
    else if (y) {
      let n = new Map(),
        i = [];
      for (let e of D) {
        let p = H(e.id);
        if (p)
          for (let o of e.fx) {
            if (o.skill) {
              i.push([`Kỹ năng ${e.name}`, `cấp ${p}`]);
              continue;
            }
            let g = o.v[Math.min(p, 12) - 1];
            if (!(!g || /^Mở huyệt vị/.test(o.d) || !o.d.includes("%d"))) {
              n.set(o.d, (n.get(o.d) || 0) + g);
            }
          }
      }
      for (let [e, p] of n) {
        let o = e.match(/^(.*?)\s*(tăng|giảm)?\s*%d(%%)?\s*(.*)$/);
        if (o) {
          let g = o[1].replace(/\s*%$/, "").trim();
          t.push([
            g.charAt(0).toUpperCase() + g.slice(1),
            `${o[2] === "giảm" ? "−" : "+"}${C(p)}${o[3] ? "%" : ""}${o[4] ? " " + o[4] : ""}`,
          ]);
        } else t.push([e.replace("%d", C(p)).replace(/%%/g, "%"), ""]);
      }
      t.push(...i);
    }
    Ft.innerHTML = `<span class="km-sec">Tổng kinh mạch</span><div>${t.length ? t.map(([n, i]) => `<span>${s(n)}</span><b>${s(i)}</b>`).join("") : '<span class="km-wait">Chưa thông huyệt nào</span><b></b>'}</div>`;
  }
  function E() {
    if (!u.hidden) {
      Et();
      Ot();
      Vt();
      Pt();
      Nt();
      Rt();
      wt();
    }
  }
  _.addEventListener("click", (t) => {
    let n = t.target.closest("button");
    if (!(!n || T)) {
      if (n.dataset.kmUp !== void 0 && l) {
        vt(l);
      } else {
        if (n.dataset.kmRealm !== void 0) {
          kt("realm");
        }
      }
    }
  });
  B.querySelector(".km-rbtn").onclick = () => V(0);
  B.querySelector(".km-help-btn").onclick = (t) => {
    let n = f(".km-help");
    n.hidden = !n.hidden;
    t.currentTarget.classList.toggle("act", !n.hidden);
  };
  addEventListener("resize", () => {
    if (!u.hidden) {
      E();
    }
  });
  let Ht = {
    open() {
      u.hidden = false;
      N = "";
      dt = 0;
      E();
      It().then(() => {
        if (l) {
          X(l);
        }
      });
    },
    close: Z,
    toggle() {
      if (u.hidden) {
        Ht.open();
      } else {
        Z();
      }
    },
    isOpen: () => !u.hidden,
    el: u,
    onEvent(t) {
      if (t) {
        yt(t.state || t);
        if (!u.hidden) {
          E();
          if (l) {
            X(l);
          }
        }
      }
    },
  };
  return Ht;
}
export { createMeridian };
