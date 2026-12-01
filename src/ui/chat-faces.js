var CHAT_FACES = {
  show: 84,
  cols: 11,
  rows: 4,
  faces: [
    [":)", "Cười khẽ", 20, 20, 2, 250],
    [":D", "Cười lớn", 20, 20, 1, 1],
    [":o", "Giật mình", 20, 20, 1, 1],
    [":(", "Buồn khóc", 20, 20, 1, 1],
    [":L", "Đau khổ", 20, 20, 2, 250],
    [":B", "Mắc cỡ", 20, 20, 2, 250],
    [":@", "Phẫn nộ", 20, 20, 2, 250],
    [":0", "Mỹ nữ", 20, 20, 2, 200],
    [":$", "Giật mình", 20, 20, 2, 250],
    ["@@", "Ngất đi", 20, 20, 1, 1],
    [":H", "Lạnh……", 20, 20, 1, 1],
    ["^^", "Mồ hôi", 20, 20, 1, 1],
    [":P", "Mặt quỷ", 20, 20, 1, 1],
    [":M", "Buồn bã", 20, 20, 1, 1],
    [":S", "Không lời", 20, 20, 1, 1],
    [":T", "Khinh miệt", 20, 20, 1, 1],
    [":Z", "Suy nghĩ", 20, 20, 1, 1],
    [":F", "Uy hiếp", 20, 20, 1, 1],
    [":<", "Chán nản", 20, 20, 1, 1],
    [":\\", "Bị đánh bại", 20, 20, 1, 1],
    [":E", "Cười xấu", 20, 20, 1, 1],
    [":!", "Bảo mật", 20, 20, 1, 1],
    [":I", "Nghe tôi nói", 20, 20, 1, 1],
    ["^m^", "Hey Hey", 20, 20, 1, 1],
    ["^0^", "Thân mật 1", 20, 20, 1, 1],
    ["^o^", "Thân mật 2", 20, 20, 1, 1],
    [":U", "Nước dãi", 20, 20, 1, 1],
    [":-", "Ngủ", 20, 20, 1, 1],
    [":K", "Khốc", 20, 20, 1, 1],
    [":W", "Bị đánh", 20, 20, 1, 1],
    ["(dz)", "Đao", 20, 20, 4, 100],
    ["(dh)", "Điện thoại", 20, 20, 1, 1],
    ["(dd)", "Run rẩy", 20, 20, 5, 30],
    ["(gz)", "Vỗ tay", 20, 20, 2, 100],
    ["(K)", "Kiss", 20, 20, 2, 500],
    ["(qd)", "Đánh", 20, 20, 2, 150],
    ["(shan)", "Người nhấp nháy", 20, 20, 5, 250],
    ["(sx)", "Đau lòng", 20, 20, 3, 300],
    ["(:Z)", "Ngủ", 20, 20, 2, 300],
    ["(:=)", "Phun", 20, 20, 6, 200],
    ["(ws)", "Bắt tay", 20, 20, 2, 100],
    ["(bye)", "88", 20, 20, 2, 250],
    ["(zt)", "Đầu heo", 20, 20, 1, 1],
    ["(xy)", "Mưa", 20, 20, 4, 100],
    ["(wh)", "Dấu hỏi", 20, 20, 4, 200],
    ["(sd)", "Sấm", 20, 20, 7, 200],
    ["(gt)", "Cảm thán", 20, 20, 6, 150],
    ["(qt)", "Nắm đấm", 20, 20, 5, 100],
    ["(dm)", "Ngón cái", 20, 20, 1, 1],
    ["(hx)", "Trái tim", 20, 20, 1, 1],
    ["(gw1)", "Cống hoàn 1", 20, 20, 1, 1],
    ["(gw2)", "Cống hoàn 2", 20, 20, 1, 1],
    ["(gw3)", "Cống hoàn 3", 20, 20, 1, 1],
    ["(gw4)", "Cống hoàn 4", 20, 20, 1, 1],
    ["(gw5)", "Cống hoàn 5", 20, 20, 1, 1],
    ["(jt)", "Hủ rượu", 20, 20, 1, 1],
    ["(xm)", "Ngón út", 20, 20, 1, 1],
    ["(xh)", "Hoa tươi", 20, 20, 1, 1],
    ["(gg)", "Ca Ca", 9, 14, 1, 1],
    ["(mm)", "Đẹp", 9, 14, 1, 1],
    ["(tb)", "Tiền đồng", 16, 13, 1, 1],
    ["(yz)", "Bạc", 11, 14, 1, 1],
    ["(jz)", "Vàng", 19, 12, 1, 1],
    ["(bl)", "Khóm", 20, 20, 1, 1],
    ["(bz)", "Bánh bao", 20, 20, 1, 1],
    ["(hz)", "Lạnh~", 20, 20, 1, 1],
    ["(kl)", "Đầu lâu", 20, 20, 1, 1],
    ["(pg)", "Táo", 20, 20, 1, 1],
    ["(tl)", "Thái Dương", 20, 20, 1, 1],
    ["(sl)", "Chiến thắng", 20, 20, 1, 1],
    ["(xg)", "Dưa hấu", 20, 20, 1, 1],
    ["(xj)", "Chuối", 20, 20, 1, 1],
    ["(db)", "Bánh bao", 20, 20, 1, 1],
    ["(yl)", "Mặt trăng", 20, 20, 1, 1],
    ["(red0)", "0", 17, 24, 1, 1],
    ["(red1)", "1", 17, 24, 1, 1],
    ["(red2)", "2", 17, 24, 1, 1],
    ["(red3)", "3", 17, 24, 1, 1],
    ["(red4)", "4", 17, 24, 1, 1],
    ["(red5)", "5", 17, 24, 1, 1],
    ["(red6)", "6", 17, 24, 1, 1],
    ["(red7)", "7", 17, 24, 1, 1],
    ["(red8)", "8", 17, 24, 1, 1],
    ["(red9)", "9", 17, 24, 1, 1],
    ["(redmiss)", "miss", 56, 36, 1, 1],
    ["(white0)", "0", 17, 24, 1, 1],
    ["(white1)", "1", 17, 24, 1, 1],
    ["(white2)", "2", 17, 24, 1, 1],
    ["(white3)", "3", 17, 24, 1, 1],
    ["(white4)", "4", 17, 24, 1, 1],
    ["(white5)", "5", 17, 24, 1, 1],
    ["(white6)", "6", 17, 24, 1, 1],
    ["(white7)", "7", 17, 24, 1, 1],
    ["(white8)", "8", 17, 24, 1, 1],
    ["(white9)", "9", 17, 24, 1, 1],
    ["(whitemiss)", "miss", 56, 36, 1, 1],
    ["(yellow0)", "0", 17, 24, 1, 1],
    ["(yellow1)", "1", 17, 24, 1, 1],
    ["(yellow2)", "2", 17, 24, 1, 1],
    ["(yellow3)", "3", 17, 24, 1, 1],
    ["(yellow4)", "4", 17, 24, 1, 1],
    ["(yellow5)", "5", 17, 24, 1, 1],
    ["(yellow6)", "6", 17, 24, 1, 1],
    ["(yellow7)", "7", 17, 24, 1, 1],
    ["(yellow8)", "8", 17, 24, 1, 1],
    ["(yellow9)", "9", 17, 24, 1, 1],
    ["(yellowmiss)", "miss", 77, 28, 1, 1],
    ["(green0)", "0", 17, 24, 1, 1],
    ["(green1)", "1", 17, 24, 1, 1],
    ["(green2)", "2", 17, 24, 1, 1],
    ["(green3)", "3", 17, 24, 1, 1],
    ["(green4)", "4", 17, 24, 1, 1],
    ["(green5)", "5", 17, 24, 1, 1],
    ["(green6)", "6", 17, 24, 1, 1],
    ["(green7)", "7", 17, 24, 1, 1],
    ["(green8)", "8", 17, 24, 1, 1],
    ["(green9)", "9", 17, 24, 1, 1],
    ["(greenmiss)", "miss", 77, 28, 1, 1],
    ["(blue0)", "0", 17, 24, 1, 1],
    ["(blue1)", "1", 17, 24, 1, 1],
    ["(blue2)", "2", 17, 24, 1, 1],
    ["(blue3)", "3", 17, 24, 1, 1],
    ["(blue4)", "4", 17, 24, 1, 1],
    ["(blue5)", "5", 17, 24, 1, 1],
    ["(blue6)", "6", 17, 24, 1, 1],
    ["(blue7)", "7", 17, 24, 1, 1],
    ["(blue8)", "8", 17, 24, 1, 1],
    ["(blue9)", "9", 17, 24, 1, 1],
    ["(bluemiss)", "miss", 77, 28, 1, 1],
    ["(exp0)", "0", 17, 24, 1, 1],
    ["(exp1)", "1", 17, 24, 1, 1],
    ["(exp2)", "2", 17, 24, 1, 1],
    ["(exp3)", "3", 17, 24, 1, 1],
    ["(exp4)", "4", 17, 24, 1, 1],
    ["(exp5)", "5", 17, 24, 1, 1],
    ["(exp6)", "6", 17, 24, 1, 1],
    ["(exp7)", "7", 17, 24, 1, 1],
    ["(exp8)", "8", 17, 24, 1, 1],
    ["(exp9)", "9", 17, 24, 1, 1],
    ["(exp)", "Kinh nghiệm", 48, 24, 1, 1],
    ["(reddy)", "Chống cự", 56, 36, 1, 1],
    ["(whitedy)", "Chống cự", 56, 36, 1, 1],
    ["(sy)", "Tiền lẻ", 24, 24, 1, 1],
    ["(master_point)", "Điểm thụ nghiệp", 0, 0, 0, 100],
    ["(gov_pop)", "Danh vọng Xu Mật Viện", 0, 0, 0, 100],
    ["(sixdoor_pop)", "Danh vọng Lục Phiến Môn", 0, 0, 0, 100],
    ["(tranunit_pop)", "Danh vọng Tiêu Cục", 0, 0, 0, 100],
    ["(businessunit_pop)", "Danh vọng Thương hội", 0, 0, 0, 100],
    ["(wulinunit_pop)", "Danh vọng Võ Lâm Minh", 0, 0, 0, 100],
    ["(zhecongshe_pop)", "Danh vọng Chiết Xung Xã", 0, 0, 0, 100],
    ["(damingfu_pop)", "Danh vọng Đại Danh Phủ", 0, 0, 0, 100],
    ["(ziluoshan_pop)", "Danh vọng Tử La Sơn", 0, 0, 0, 100],
    ["(wuxiangzong_pop)", "Danh vọng Vô Tương Tông", 0, 0, 0, 100],
    ["(huiningfu_pop)", "Danh vọng Hội Ninh Phủ", 0, 0, 0, 100],
    ["(qilinzhai_pop)", "Danh vọng Kỳ Lân Trai", 0, 0, 0, 100],
    ["(jianmeng_pop)", "Danh vọng Kiếm Minh", 0, 0, 0, 100],
    ["(bingbu_pop)", "Danh vọng Binh Bộ", 0, 0, 0, 100],
  ],
};
var wl = (i) => `/assets/ui/faces/${i}.png`;
var gs = (i) =>
  String(i).replace(
    /[&<>"]/g,
    (n) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
      })[n],
  );
function zu(i) {
  let faces = CHAT_FACES.faces,
    t = "";
  for (let e = 0; e < i.length;) {
    if (i.charCodeAt(e) < 127) {
      let o = faces.findIndex((a) => a[0] && a[2] && i.startsWith(a[0], e));
      if (o >= 0) {
        t += `<pic=${o}>`;
        e += faces[o][0].length;
        continue;
      }
    }
    t += i[e++];
  }
  return t;
}
function Ku(i) {
  let n = CHAT_FACES.faces[i];
  if (!n?.[2]) return "";
  let [, t, e, o, a, r] = n,
    l = a > 1 ? `;--n:${a};--w:${e}px;animation-duration:${a * r}ms` : "";
  return `<i class="chface"${a > 1 ? " data-anim" : ""} role="img" aria-label="${gs(t)}" title="${gs(t)}" style="width:${e}px;height:${o}px;background-image:url(${wl(i)})${l}"></i>`;
}
var X0 = (i) => i.replace(/&lt;pic=(\d{1,3})&gt;/g, (n, t) => Ku(+t) || n);
var Gu = (i) => X0(gs(i));
var Ou = false;
function U0() {
  if (Ou) return;
  Ou = true;
  let i = document.createElement("style");
  i.id = "chat-face-style";
  i.textContent = `.chface{display:inline-block;vertical-align:middle;background-repeat:no-repeat;background-position:0 0;image-rendering:auto;margin:0 1px}
.chface[data-anim]{animation:chface 1s steps(var(--n)) infinite}
@keyframes chface{to{background-position:calc(var(--w) * var(--n) * -1) 0}}
@media (prefers-reduced-motion:reduce){.chface[data-anim]{animation:none}}`;
  document.head.appendChild(i);
}
function Vu(i, n) {
  U0();
  let facePickerElement = document.getElementById("face-picker"),
    e = CHAT_FACES.cols * CHAT_FACES.rows - 2,
    o = Math.max(1, Math.ceil(CHAT_FACES.show / e));
  if (!facePickerElement) {
    facePickerElement = document.createElement("div");
    facePickerElement.id = "face-picker";
    facePickerElement.hidden = true;
    facePickerElement.setAttribute("role", "dialog");
    facePickerElement.setAttribute("aria-label", "Biểu tượng cảm xúc");
    document.body.appendChild(facePickerElement);
    facePickerElement.addEventListener("click", (r) => {
      let l = r.target.closest("[data-face]"),
        d = r.target.closest("[data-fpage]");
      if (l) {
        facePickerElement.hidden = true;
        n(CHAT_FACES.faces[+l.dataset.face][0]);
      } else {
        if (d) {
          a(+facePickerElement.dataset.page + +d.dataset.fpage);
        }
      }
    });
    for (let r of ["pointerdown", "pointerup", "contextmenu", "wheel"])
      facePickerElement.addEventListener(r, (l) => l.stopPropagation());
    addEventListener("pointerdown", (r) => {
      if (!facePickerElement.hidden && !r.target.closest("#chat-face")) {
        facePickerElement.hidden = true;
      }
    });
    addEventListener(
      "keydown",
      (r) => {
        if (r.key === "Escape" && !facePickerElement.hidden) {
          facePickerElement.hidden = true;
          r.stopPropagation();
        }
      },
      true,
    );
  }
  function a(r) {
    r = Math.max(0, Math.min(o - 1, r));
    facePickerElement.dataset.page = r;
    let l = r * e,
      d = [];
    for (let s = l; s < Math.min(CHAT_FACES.show, l + e); s++)
      d.push(
        `<button type="button" data-face="${s}" title="${gs(CHAT_FACES.faces[s][1])} ${gs(CHAT_FACES.faces[s][0])}" aria-label="${gs(CHAT_FACES.faces[s][1])}">${Ku(s)}</button>`,
      );
    for (; d.length < e;) d.push("<span></span>");
    d.push(
      `<button type="button" class="fp-nav" data-fpage="-1" title="Trang trước" aria-label="Trang trước" ${r ? "" : "disabled"}>‹</button>`,
      `<button type="button" class="fp-nav" data-fpage="1" title="Trang sau" aria-label="Trang sau" ${r < o - 1 ? "" : "disabled"}>›</button>`,
    );
    facePickerElement.innerHTML = `<div class="fp-grid" style="--cols:${CHAT_FACES.cols}">${d.join("")}</div>`;
  }
  if (!facePickerElement.hidden) {
    facePickerElement.hidden = true;
    return;
  }
  a(+facePickerElement.dataset.page || 0);
  facePickerElement.hidden = false;
  if (matchMedia("(pointer:coarse)").matches)
    ((facePickerElement.style.left = ""), (facePickerElement.style.top = ""));
  else {
    let r = i.getBoundingClientRect(),
      l = facePickerElement.getBoundingClientRect();
    facePickerElement.style.left = `${Math.max(4, Math.min(innerWidth - l.width - 4, r.right - l.width))}px`;
    facePickerElement.style.top = `${Math.max(4, r.top - l.height - 4)}px`;
  }
}
export { CHAT_FACES, wl, Gu, U0, zu, Vu, X0 };
