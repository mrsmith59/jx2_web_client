var V8 = {
  name: "Phạm Trọng Yêm",
  stages: [
    {
      t: 120,
      v: 0,
      npc: "Phạm Trọng Yêm",
      map: 304,
      tip: "Gặp Phạm Trọng Yêm ở phía Nam Thành Đô",
    },
    {
      t: 121,
      v: 101,
      npc: "Đường Kỵ",
      map: 305,
      tip: "Đến Đường Môn tìm Đường Kỵ lấy Lang Cốt tửu",
    },
    {
      t: 121,
      v: 102,
      npc: "Đường Kỵ",
      map: 305,
      tip: "Thu thập Thổ Lang cốt, Thanh Lang cốt mỗi thứ 10 cái",
      need: [
        [
          2,
          0,
          74,
          10,
          {
            hunt: {
              mons: ["Sói xám"],
              spots: {
                305: [1613, 3008],
                304: [1541, 3172],
              },
            },
          },
        ],
        [
          2,
          0,
          75,
          10,
          {
            hunt: {
              mons: ["Sói xanh"],
              spots: {
                305: [1611, 3026],
              },
            },
          },
        ],
      ],
    },
    {
      t: 121,
      v: 103,
      npc: "Đường Kỵ",
      map: 305,
      picks: ["Đương nhiên! Ta đã mang Tử Tinh hoa về."],
      tip: "Đánh Bách Nhật Tiễn nhặt 8 đóa Tử tinh hoa giao cho Đường Kỵ",
      need: [
        [
          2,
          0,
          76,
          8,
          {
            hunt: {
              mons: ["Bách Nhật Tiễn"],
              spots: {
                305: [1568, 3143],
              },
            },
          },
        ],
      ],
    },
    {
      t: 122,
      v: 1,
      npc: "Phạm Trọng Yêm",
      map: 304,
      tip: "Đưa Lang Cốt tửu cho Phạm Trọng Yêm",
    },
    {
      t: 122,
      v: 2,
      npc: "Thái thú",
      map: 300,
      tip: "Đến Thành Đô tìm Thái Thú",
    },
    {
      t: 122,
      v: 3,
      npc: "Phạm Trọng Yêm",
      map: 304,
      tip: "Quay về tìm Phạm Trọng Yêm",
    },
    {
      t: 123,
      v: 1,
      npc: "Hồng Thất",
      map: 209,
      tip: "Bái kiến Hồng Thất ở Cái Bang",
    },
    {
      t: 123,
      v: 2,
      npc: "Đệ tử Cái Bang",
      map: 209,
      tip: "Đi tìm đệ tử Cái Bang",
    },
    {
      t: 123,
      v: 3,
      kill: {
        mons: ["Trộm vặt", "Phi tặc"],
        spots: {
          209: [1590, 3290],
        },
      },
      tip: "Đánh Phi tặc, Trộm vặt lấy lại hành lý bị thất lạc",
    },
    {
      t: 123,
      v: 4,
      npc: "Đệ tử Cái Bang",
      map: 209,
      tip: "Đưa hành lý cho đệ tử Cái Bang",
    },
    {
      t: 123,
      v: 5,
      npc: "Hồng Thất",
      map: 209,
      picks: ["Ta đã sẵn sàng. Phiền Hồng đại ca!"],
      tip: "Phục mệnh Hồng Thất",
    },
    {
      t: 123,
      v: 6,
      npc: "Hồng Thất",
      map: 209,
      picks: ["Ta đã sẵn sàng. Phiền Hồng đại ca!"],
      tip: "Nhờ Hồng Thất đưa về Thành Đô",
    },
    {
      t: 123,
      v: 7,
      npc: "Phạm Trọng Yêm",
      map: 304,
      tip: "Đem mật thư giao cho Phạm Trọng Yêm",
    },
    {
      t: 150,
      v: 1,
      npc: "Gia Cát Kỳ",
      map: 304,
      tip: "Mang tín vật tìm Gia Cát Kỳ",
    },
    {
      t: 150,
      v: 2,
      done: true,
    },
  ],
};
export { V8 };
