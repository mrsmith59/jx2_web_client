var TextSpriteCache = class {
  constructor(size = 1024) {
    this.size = size;
    this.map = new Map();
    this.x = this.y = this.row = 0;
  }
  sheet() {
    if (this.ctx) return this.ctx;
    let n = globalThis.document?.createElement("canvas");
    return n
      ? ((n.width = n.height = this.size), (this.ctx = n.getContext("2d")))
      : null;
  }
  place(n, t) {
    if (this.x + n > this.size) {
      this.x = 0;
      this.y += this.row;
      this.row = 0;
    }
    if (this.y + t > this.size) {
      this.map.clear();
      this.ctx.clearRect(0, 0, this.size, this.size);
      this.x = this.y = this.row = 0;
    }
    let e = [this.x, this.y];
    this.x += n;
    this.row = Math.max(this.row, t);
    return e;
  }
  draw(n, t, e, o, a, r) {
    let textAlign = n.textAlign,
      d = `${n.font}|${textAlign}|${n.textBaseline}|${a}|${r}|${t}`,
      s = this.map.get(d);
    if (!s) {
      let p = this.sheet();
      if (!p) return false;
      let h = Math.ceil(3 * r),
        g = Math.ceil(parseFloat(n.font) * 1.5) + h * 2,
        width = n.measureText(t).width,
        c = Math.ceil(width) + h * 2;
      if (
        c > this.size / 2 ||
        g > this.size / 4 ||
        n.textBaseline !== "middle" ||
        (textAlign !== "center" && textAlign !== "left")
      )
        return false;
      let [m, f] = this.place(c, g);
      p.save();
      p.beginPath();
      p.rect(m, f, c, g);
      p.clip();
      p.font = n.font;
      p.textAlign = "left";
      p.textBaseline = "middle";
      p.lineJoin = "round";
      p.lineWidth = 3 * r;
      p.strokeStyle = "rgba(0,0,0,.9)";
      p.fillStyle = a;
      p.strokeText(t, m + h, f + g / 2);
      p.fillText(t, m + h, f + g / 2);
      p.restore();
      s = {
        x: m,
        y: f,
        w: c,
        h: g,
        dx: (textAlign === "center" ? width / 2 : 0) + h,
        dy: g / 2,
      };
      this.map.set(d, s);
    }
    n.drawImage(
      this.ctx.canvas,
      s.x,
      s.y,
      s.w,
      s.h,
      Math.round(e - s.dx),
      Math.round(o - s.dy),
      s.w,
      s.h,
    );
    return true;
  }
};
var Mp = {
  weapon: "Vũ khí",
  cap: "Mũ",
  cloth: "Áo",
  shoe: "Giày",
  outfitCap: "Phục trang nón",
  outfitCloth: "Áo khoác",
  outfitShoe: "Ngoại trang",
  badge: "Huy Hiệu",
  foot: "Đôi giày",
  token: "Lệnh Bài",
  vanQuan: "Văn Sức-Quán",
  vanY: "Hoa văn-y",
  vanTrang: "Hoa văn-trang",
  vanRing1: "Văn Sức-Giới chỉ 1",
  vanRing2: "Văn Sức-Giới chỉ 2",
  cape: "Áo choàng",
  jewel1: "Trang sức 1",
  jewel2: "Trang sức 2",
  horse: "Ngựa",
  assist: "Ám khí",
  book1: "Mật tịch",
  book2: "Phụ mật tịch",
};
var O3 = {
  str: "Sức mạnh",
  dex: "Thân pháp",
  vit: "Sinh khí",
  eng: "Nội công",
  obs: "Quan sát",
};
export { Mp, O3, TextSpriteCache };
