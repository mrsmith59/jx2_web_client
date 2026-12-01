import { vr, Pi, Fo } from "/src/ui/item-panels.js";
import { characterPicture } from "/src/engine/assets-renderer.js";
import { createGuildPanel, fy } from "/src/ui/guild.js";
function createSocialPanels({
  send,
  sendRaw = send,
  getState,
  text,
  escape: o,
  toast,
  chat,
  itemTip,
  hideTip,
  tradeWith = null,
  follow = null,
  browseStall = null,
  openLadder = null,
}) {
  vr.then(() => {
    K = "";
    Z();
  });
  let u = (U) => {
      let vt = U && Pi[`${U.g},${U.d},${U.p}`];
      return vt ? Fo(vt) : "";
    },
    c = (U) => o(text(U ?? "")),
    m = (U, vt) => {
      let At = document.createElement("section");
      At.id = U;
      At.className = "jxp";
      At.hidden = true;
      At.innerHTML = `<div class="jxp-head"><b>${vt}</b><button type="button" class="jxp-x" aria-label="Đóng"><span>✕</span></button></div><div class="jxp-body"></div>`;
      for (let it of [
        "pointerdown",
        "pointerup",
        "pointermove",
        "touchstart",
        "touchend",
        "mousedown",
        "dblclick",
        "wheel",
      ])
        At.addEventListener(it, (Et) => Et.stopPropagation());
      At.querySelector(".jxp-x").onclick = () => {
        At.hidden = true;
      };
      document.body.appendChild(At);
      return At;
    },
    f = (U, vt = {}) =>
      send("social", {
        action: U,
        data: vt,
      }),
    w = createGuildPanel({
      send,
      getState,
      text,
      escape: o,
      toast,
      frame: m,
      chat,
    }),
    x = (U) =>
      f("viewPlayer", {
        target: U.player.id,
      }).then((vt) => {
        if (vt?.exhibit) {
          dt(vt.exhibit);
        }
      }),
    b = null,
    v = null;
  function y() {
    v?.();
    v = null;
    b?.remove();
    b = null;
  }
  function k() {
    let U = b,
      vt = (Et) => {
        if (b === U && !U.contains(Et.target)) {
          y();
        }
      },
      At = (Et) => {
        if (!(b !== U || Et.key !== "Escape")) {
          Et.preventDefault();
          Et.stopImmediatePropagation();
          y();
        }
      },
      it = () => y();
    document.addEventListener("pointerdown", vt, true);
    document.addEventListener("keydown", At, true);
    addEventListener("resize", it);
    v = () => {
      document.removeEventListener("pointerdown", vt, true);
      document.removeEventListener("keydown", At, true);
      removeEventListener("resize", it);
    };
  }
  function C(U, vt) {
    if (document.documentElement.dataset.layout !== "desktop") {
      M(U);
    } else {
      T(U, vt);
    }
  }
  function T(U, vt) {
    let player = U.player,
      it = getState(),
      Et = c(player.name),
      Ft = it?.social || {},
      Wt = Ft.friends?.list?.some((zt) => zt.name === text(player.name)),
      Gt = Ft.friends?.black?.includes(text(player.name)),
      nn = it?.social?.tong?.tong;
    y();
    b = document.createElement("div");
    b.id = "pl-menu";
    let Yt = document.documentElement.dataset.layout === "desktop";
    if (Yt) {
      b.className = "pl-desktop";
    }
    b.setAttribute("aria-label", `Tương tác với ${text(player.name)}`);
    let Qt = (zt, rn, dn = "") =>
      `<button type="button" data-act="${zt}" ${dn}>${rn}</button>`;
    b.innerHTML =
      `<div class="pl-head"><b>${Et}</b><small>Cấp ${player.level}${player.tong ? ` · ${c(player.tong)}` : ""}</small>${Yt ? '<button type="button" data-act="close" class="pl-x" aria-label="Đóng">×</button>' : ""}</div>` +
      Qt("view", "Xem thông tin nhân vật") +
      Qt("team", $()) +
      Qt("trade", "Giao dịch") +
      Qt("friend", Wt ? "Đã là hảo hữu" : "Kết bạn", Wt ? "disabled" : "") +
      Qt(
        "tong",
        player.tong
          ? nn
            ? "Xem bang hội"
            : "Xin vào bang"
          : nn
            ? "Mời vào bang"
            : "Bang hội",
        player.tong || nn ? "" : "disabled",
      ) +
      Qt("whisper", "Tán gẫu") +
      Qt("duel", "Tỉ võ") +
      (Ft.mp?.role === 1 ? Qt("prentice", "Nhận làm đồ đệ") : "") +
      Qt("enemy", "Ghi cừu nhân") +
      Qt("follow", "Đi theo") +
      Qt("black", Gt ? "Bỏ chặn" : "Chặn") +
      (Yt
        ? ""
        : '<button type="button" data-act="close" class="pl-close">Đóng</button>');
    for (let zt of [
      "pointerdown",
      "pointerup",
      "mousedown",
      "touchstart",
      "wheel",
    ])
      b.addEventListener(zt, (rn) => rn.stopPropagation());
    b.onclick = (zt) => {
      let rn = zt.target.closest("[data-act]"),
        dn = rn?.dataset.act;
      if (!dn || rn.disabled) return;
      let Sn = player.id;
      switch (dn) {
        case "view":
          f("viewPlayer", {
            target: Sn,
          }).then((ee) => {
            if (ee?.exhibit) {
              dt(ee.exhibit);
            }
          });
          break;
        case "team":
          send("teamInvite", {
            target: Sn,
          });
          break;
        case "trade":
          if (tradeWith) {
            tradeWith(Sn, text(player.name));
          } else {
            toast("Giao dịch: chưa hỗ trợ trên bản web");
          }
          break;
        case "friend":
          f("friendAdd", {
            target: Sn,
          });
          break;
        case "tong":
          w.fromMenu(player, Sn);
          break;
        case "whisper":
          chat()?.whisperTo(text(player.name));
          break;
        case "duel":
          send("duelInvite", {
            target: Sn,
          });
          break;
        case "prentice":
          f("mpInvite", {
            target: Sn,
          });
          break;
        case "enemy":
          f("enemyAdd", {
            target: Sn,
          }).then(() =>
            toast(`${text(player.name)} đã vào danh sách cừu nhân.`),
          );
          break;
        case "follow":
          follow?.(Sn, text(player.name));
          break;
        case "black":
          if (Gt) {
            f("blackRemove", {
              name: text(player.name),
            }).then(() => toast(`Đã bỏ chặn ${text(player.name)}.`));
          } else {
            f("blackAdd", {
              target: Sn,
            }).then(() =>
              toast(
                `Đã chặn ${text(player.name)}: không nhận tin nhắn của người này nữa.`,
              ),
            );
          }
          break;
      }
      y();
    };
    document.body.appendChild(b);
    if (Yt) {
      let zt = b.getBoundingClientRect(),
        rn = 8,
        dn = Number.isFinite(vt?.clientX)
          ? vt.clientX
          : (innerWidth - zt.width) / 2,
        Sn = Number.isFinite(vt?.clientY)
          ? vt.clientY
          : (innerHeight - zt.height) / 2,
        ee = dn + 8 + zt.width <= innerWidth - rn ? dn + 8 : dn - zt.width - 8;
      b.style.left =
        Math.max(rn, Math.min(ee, innerWidth - rn - zt.width)) + "px";
      b.style.top =
        Math.max(rn, Math.min(Sn, innerHeight - rn - zt.height)) + "px";
      b.addEventListener("contextmenu", (Un) => Un.preventDefault());
    }
    k();
  }
  let $ = () => {
    let U = getState()?.team?.team;
    return U && U.captain !== U.self ? "Xin gia nhập đội" : "Mời tổ đội";
  };
  function M(U) {
    let player = U.player,
      At = c(player.name),
      it = player.id;
    y();
    b = document.createElement("div");
    b.id = "pl-menu";
    b.className = "pl-quick";
    b.innerHTML = `<div class="pl-head"><b>${At}</b><small>Cấp ${player.level ?? "?"}${player.tong ? ` · ${c(player.tong)}` : ""}</small></div><button type="button" data-act="view">Xem thông tin</button><button type="button" data-act="duel">Tỉ võ</button><button type="button" data-act="trade">Giao dịch</button><button type="button" data-act="team">${$()}</button><button type="button" data-act="more">Thêm…</button><button type="button" data-act="close" class="pl-close">Đóng</button>`;
    for (let Ft of [
      "pointerdown",
      "pointerup",
      "mousedown",
      "touchstart",
      "wheel",
    ])
      b.addEventListener(Ft, (Wt) => Wt.stopPropagation());
    let Et = false;
    b.addEventListener("pointerdown", () => {
      Et = true;
    });
    b.onclick = (Ft) => {
      let Wt = Ft.target.closest("[data-act]")?.dataset.act;
      if (!(!Wt || !Et)) {
        y();
        if (Wt === "view") {
          x(U);
        } else {
          if (Wt === "duel") {
            send("duelInvite", {
              target: it,
            });
          } else {
            if (Wt === "team") {
              send("teamInvite", {
                target: it,
              });
            } else {
              if (Wt === "trade") {
                if (tradeWith) {
                  tradeWith(it, text(player.name));
                } else {
                  toast("Giao dịch: chưa hỗ trợ trên bản web");
                }
              } else {
                if (Wt === "more") {
                  T(U);
                }
              }
            }
          }
        }
      }
    };
    document.body.appendChild(b);
    k();
  }
  let E = [
      ["trade", "Giao dịch", 15],
      ["team", "Tổ đội", 16],
      ["friend", "Hảo hữu", 17],
      ["stall", "Xem bày bán", 5],
      ["view", "Tìm hiểu", 19],
      ["follow", "Theo sau", 20],
      ["whisper", "Chat mật", 21],
    ],
    S = null;
  function P(U) {
    S?.remove();
    S = document.createElement("div");
    S.id = "pl-menu";
    S.className = "interact-menu";
    S.innerHTML =
      '<div class="pl-head"><b>Trao đổi nhanh</b><small>Chọn rồi bấm vào một người chơi</small></div>' +
      E.map(
        ([At, it]) =>
          `<button type="button" data-mode="${At}"><img class="interact-art" src="/assets/ui/hud-redraw/interact/${At}.webp" srcset="/assets/ui/hud-redraw/interact/${At}@2x.webp 2x, /assets/ui/hud-redraw/interact/${At}@3x.webp 3x" alt="" width="26" height="26">${it}</button>`,
      ).join("") +
      '<button type="button" data-mode="" class="pl-close">Đóng</button>';
    for (let At of [
      "pointerdown",
      "pointerup",
      "mousedown",
      "touchstart",
      "wheel",
    ])
      S.addEventListener(At, (it) => it.stopPropagation());
    S.onclick = (At) => {
      let it = At.target.closest("[data-mode]");
      if (it) {
        S.remove();
        S = null;
        if (it.dataset.mode) {
          U(it.dataset.mode);
        }
      }
    };
    document.body.appendChild(S);
    let vt = (At) => {
      if (S && !S.contains(At.target)) {
        S.remove();
        S = null;
      }
      document.removeEventListener("pointerdown", vt, true);
    };
    setTimeout(() => document.addEventListener("pointerdown", vt, true), 0);
  }
  function q(U, vt) {
    let player = vt.player,
      it = player.id,
      Et = text(player.name),
      Ft = !!getState()?.stall?.selling;
    switch (U) {
      case "trade":
        if (tradeWith) {
          tradeWith(it, Et);
        }
        break;
      case "team":
        send("teamInvite", {
          target: it,
        });
        break;
      case "friend":
        f("friendAdd", {
          target: it,
        });
        break;
      case "stall":
        if (player.stall && !Ft) {
          browseStall?.(it);
        } else {
          toast(
            Ft
              ? "Đang bày bán, không xem được cửa hiệu khác."
              : `${Et} không bày bán.`,
          );
        }
        break;
      case "view":
        x(vt);
        break;
      case "follow":
        follow?.(it, Et);
        break;
      case "whisper":
        chat()?.whisperTo(Et);
        break;
    }
  }
  let N = (U) => E.find((vt) => vt[0] === U)?.[2] ?? 0,
    D = m("jxfriends", "Hảo hữu"),
    V = D.querySelector(".jxp-body"),
    ft = "friends",
    Q = "",
    X = "";
  function lt() {
    let U = getState();
    if (D.hidden || !U) return;
    let vt = {
        black: [],
        ...(U.social?.friends || {
          list: [],
          enemies: [],
        }),
      },
      At = JSON.stringify([ft, Q, vt]);
    if (At === X) return;
    X = At;
    if (ft === "friends" && !vt.list.some((Ft) => Ft.name === Q)) {
      Q = "";
    }
    if (ft === "enemies" && !vt.enemies.includes(Q)) {
      Q = "";
    }
    if (ft === "black" && !vt.black.includes(Q)) {
      Q = "";
    }
    let it =
        ft === "friends"
          ? vt.list
              .map(
                (Ft) =>
                  `<button type="button" class="fr-row${Ft.name === Q ? " on" : ""}" data-pick="${o(Ft.name)}"><i class="dot${Ft.online ? " on" : ""}"></i><b>${o(Ft.name)}</b><small>${Ft.level ? `cấp ${Ft.level}` : ""}${Ft.faction ? ` · ${o(Ft.faction)}` : ""}${Ft.online && Ft.map ? ` · ${o(text(Ft.map))}` : Ft.online ? "" : " · rời mạng"}${Ft.f ? ` · thân ${Ft.f}` : ""}</small></button>`,
              )
              .join("") ||
            `<p class="tm-empty">Chưa có hảo hữu. ${fy()}, chọn Kết bạn.</p>`
          : ft === "black"
            ? vt.black
                .map(
                  (Ft) =>
                    `<button type="button" class="fr-row${Ft === Q ? " on" : ""}" data-pick="${o(Ft)}"><i class="dot"></i><b>${o(Ft)}</b><small>đã chặn</small></button>`,
                )
                .join("") ||
              `<p class="tm-empty">Chưa chặn ai. ${fy()}, chọn Chặn.</p>`
            : vt.enemies
                .map(
                  (Ft) =>
                    `<button type="button" class="fr-row${Ft === Q ? " on" : ""}" data-pick="${o(Ft)}"><i class="dot"></i><b>${o(Ft)}</b><small>cừu nhân</small></button>`,
                )
                .join("") || '<p class="tm-empty">Không có cừu nhân.</p>',
      Et = ft === "friends" ? vt.list.find((Ft) => Ft.name === Q) : null;
    V.innerHTML = `<div class="fr-tabs"><button type="button" data-tab="friends" class="${ft === "friends" ? "on" : ""}">Hảo hữu (${vt.list.length})</button><button type="button" data-tab="enemies" class="${ft === "enemies" ? "on" : ""}">Cừu nhân (${vt.enemies.length})</button><button type="button" data-tab="black" class="${ft === "black" ? "on" : ""}">Sổ đen (${vt.black.length})</button></div><div class="fr-list">${it}</div><div class="fr-btns">${ft === "friends" ? `<button type="button" data-act="whisper" ${Q ? "" : "disabled"}>Mật đàm</button><button type="button" data-act="team" ${Et?.online ? "" : "disabled"}>Mời tổ đội</button><button type="button" data-act="remove" ${Q ? "" : "disabled"}>Xóa</button>` : ft === "black" ? `<button type="button" data-act="unblack" ${Q ? "" : "disabled"}>Bỏ chặn</button>` : `<button type="button" data-act="whisper" ${Q ? "" : "disabled"}>Mật đàm</button><button type="button" data-act="unenemy" ${Q ? "" : "disabled"}>Xóa</button>`}</div><div class="fr-opts"><label class="tm-check"><input type="checkbox" data-opt="hide" ${vt.hide ? "checked" : ""}>Đăng nhập ẩn</label><label class="tm-check"><input type="checkbox" data-opt="refuseFriends" ${vt.refuseFriends ? "checked" : ""}>Từ chối kết bạn</label><label class="tm-check"><input type="checkbox" data-opt="refuseWhisper" ${vt.refuseWhisper ? "checked" : ""}>Từ chối mật đàm</label></div>`;
  }
  V.addEventListener("click", (U) => {
    let vt = U.target.closest("[data-pick],[data-tab],[data-act]");
    if (!vt) return;
    let dataset = vt.dataset,
      it = getState(),
      Et = it?.social?.friends?.list?.find((Ft) => Ft.name === Q);
    if (dataset.tab) {
      ft = dataset.tab;
      Q = "";
    } else {
      if (dataset.pick !== void 0) {
        Q = Q === dataset.pick ? "" : dataset.pick;
      } else {
        if (dataset.act === "whisper" && Q) {
          chat()?.whisperTo(Q);
          D.hidden = true;
        } else {
          if (dataset.act === "team" && Et?.zid) {
            send("teamInvite", {
              target: Et.zid,
            });
          } else {
            if (dataset.act === "remove" && Q) {
              f("friendRemove", {
                name: Q,
              });
            } else {
              if (dataset.act === "unenemy" && Q) {
                f("enemyRemove", {
                  name: Q,
                });
              } else {
                if (dataset.act === "unblack" && Q) {
                  f("blackRemove", {
                    name: Q,
                  });
                }
              }
            }
          }
        }
      }
    }
    X = "";
    lt();
  });
  V.addEventListener("change", (U) => {
    let vt = U.target.closest("[data-opt]");
    if (vt) {
      f("friendSetting", {
        [vt.dataset.opt]: vt.checked,
      });
    }
  });
  let jt = (U = true) => {
      D.hidden = U ? !D.hidden : false;
      X = "";
      lt();
    },
    _t = [
      [
        "team",
        (U) => U?.team?.invite?.kind === "invite" && U.team.invite,
        "%s mời bạn nhập đội!",
        "%s mời bạn nhập đội",
        (U) =>
          send("teamAnswer", {
            accept: U,
          }),
      ],
      [
        "apply",
        (U) => U?.team?.invite?.kind === "apply" && U.team.invite,
        "%s xin phép gia nhập",
        "%s xin phép nhập đội!",
        (U) =>
          send("teamAnswer", {
            accept: U,
          }),
      ],
      [
        "friend",
        (U) => U?.social?.friends?.ask,
        "%s mời bạn kết hảo hữu.",
        "%s muốn kết hảo hữu với bạn!",
        (U) =>
          f("friendAnswer", {
            accept: U,
          }),
      ],
      [
        "trade",
        (U) => U?.tradeApply,
        "%s xin phép giao dịch với bạn!",
        "%s xin phép cùng bạn giao dịch!",
        (U) =>
          send("tradeReply", {
            accept: U,
          }),
      ],
      [
        "tong",
        (U) => U?.social?.tong?.ask,
        (U) =>
          U.apply
            ? `${text(U.name)} xin gia nhập bang hội [${text(U.tong)}].`
            : `${text(U.name)} mời bạn gia nhập bang hội [${text(U.tong)}].`,
        (U) =>
          U.apply
            ? st("%s xin phép gia nhập bang hội!", text(U.name))
            : `${text(U.name)} mời bạn gia nhập bang hội [${text(U.tong)}].`,
        (U) =>
          f("tongAnswer", {
            accept: U,
          }),
      ],
      [
        "duel",
        (U) => U?.duel?.invite,
        "%s muốn cùng bạn tỷ võ!",
        "Bạn xin phép %s cùng tỷ võ?",
        (U) =>
          send("duelAnswer", {
            accept: U,
          }),
      ],
      [
        "prentice",
        (U) => U?.social?.mp?.ask,
        "%s muốn nhận bạn làm đồ đệ.",
        (U) =>
          `${text(U.name)} [Cấp: ${U.level}, cấp thụ nghiệp: ${U.tlevel}, kèm đồ đệ: ${U.count}, nhiều nhất có thể kèm đồ đệ: ${U.max}] thu nhận ngươi làm đồ đệ, có chấp nhận không?`,
        (U) =>
          f("mpAnswer", {
            accept: U,
          }),
      ],
      [
        "summon",
        (U) => U?.social?.mp?.summon,
        "Sư phụ %s muốn kêu gọi bạn đến bên cạnh.",
        "Sư phụ %s muốn kêu gọi bạn đến bên cạnh.",
        (U) =>
          f("mpSummonAnswer", {
            accept: U,
          }),
      ],
    ],
    st = (U, vt) => U.replace("%s", vt),
    ot = (U, vt) =>
      typeof U == "function" ? U(vt) : st(U, text(vt.name ?? "")),
    xt = [],
    I = new Set(),
    A = "",
    B = document.createElement("div");
  B.id = "sysmsg";
  B.hidden = true;
  B.innerHTML =
    '<span class="sm-text"></span><button type="button" class="sm-icon" aria-label="Lời mời"></button>';
  let j = document.createElement("div");
  j.id = "invite-box";
  j.hidden = true;
  j.innerHTML =
    '<p></p><div class="ib-row"><button type="button" data-a="1">Đồng ý</button><button type="button" data-a="0">Cự tuyệt</button><button type="button" data-a="">Phớt lờ</button></div>';
  for (let U of [B, j]) {
    for (let vt of [
      "pointerdown",
      "pointerup",
      "mousedown",
      "touchstart",
      "touchend",
      "dblclick",
      "wheel",
    ])
      U.addEventListener(vt, (At) => At.stopPropagation());
    document.body.appendChild(U);
  }
  let F = () => {
      j.hidden = true;
      A = "";
      B.classList.remove("open");
    },
    J = (U) => {
      let vt = j.querySelector("p"),
        At = U.name ? U.ask.indexOf(U.name) : -1;
      if (At < 0) {
        vt.textContent = U.ask;
        return;
      }
      let it = document.createElement("b");
      it.textContent = U.name;
      vt.replaceChildren(
        U.ask.slice(0, At),
        it,
        U.ask.slice(At + U.name.length),
      );
    },
    _ = (U) => {
      I.add(U);
      if (A === U) {
        F();
      }
      et();
    };
  B.querySelector(".sm-icon").onclick = () => {
    if (!j.hidden) {
      F();
      return;
    }
    let U = xt[0];
    if (U) {
      A = U.key;
      J(U);
      j.hidden = false;
      B.classList.add("open");
    }
  };
  B.querySelector(".sm-icon").oncontextmenu = (U) => {
    U.preventDefault();
    if (xt[0]) {
      _(xt[0].key);
    }
  };
  j.onclick = (U) => {
    let vt = U.target.closest("[data-a]");
    if (!vt) return;
    let At = xt.find((it) => it.key === A);
    F();
    if (At) {
      if (vt.dataset.a) {
        I.add(At.key);
        Promise.resolve(At.answer(vt.dataset.a === "1")).catch(() => {});
      } else {
        I.add(At.key);
      }
      et();
    }
  };
  function et() {
    let U = getState(),
      vt = [];
    for (let [At, it, Et, Ft, Wt] of _t) {
      let Gt = it(U);
      if (!Gt) continue;
      let nn = `${At}:${Gt.from ?? Gt.name}:${Gt.expires}`;
      if (!I.has(nn)) {
        vt.push({
          key: nn,
          name: text(Gt.name ?? ""),
          line: ot(Et, Gt),
          ask: ot(Ft, Gt),
          answer: Wt,
        });
      }
    }
    xt = [
      ...xt.filter((At) => vt.some((it) => it.key === At.key)),
      ...vt.filter((At) => !xt.some((it) => it.key === At.key)),
    ];
    if (A && !xt.some((At) => At.key === A)) {
      F();
    }
    if (I.size > 40) {
      I = new Set([...I].slice(-20));
    }
    B.hidden = !xt.length;
    B.querySelector(".sm-text").textContent = xt[0]?.line ?? "";
    B.querySelector(".sm-icon").title =
      xt.length > 1 ? `${xt.length} lời mời` : "";
  }
  let O = [
      ["cap", "Đầu khôi"],
      ["cloth", "Áo"],
      ["shoe", "Quần"],
      ["jewel1", "Trang sức 1"],
      ["jewel2", "Trang sức 2"],
      ["weapon", "Vũ khí"],
    ],
    ct = [
      ["outfitCap", "Nón phục trang"],
      ["outfitCloth", "Áo khoác"],
      ["outfitShoe", "Ngoại trang"],
    ],
    yt = [
      ["book1", "Mật tịch"],
      ["book2", "Phụ mật tịch"],
      ["horse", "Ngựa"],
      ["assist", "Ám khí"],
      ["pet", "Linh thú"],
    ],
    at = "html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg body #jxexhibit.jxp";
  if (!document.getElementById("jxexhibit-style")) {
    let U = document.createElement("style");
    U.id = "jxexhibit-style";
    U.textContent = `
${at} { --s:52px; width:min(420px, calc(100vw - 12px)) !important; max-height:calc(100dvh - 12px); }
${at} .jxp-body { flex-direction:column !important; gap:10px !important; padding:12px !important; overflow:auto; overscroll-behavior:contain; }
${at} .ex-main { display:flex; gap:8px; }
${at} :is(.ex-main, .ex-row, .ex-info, .ex-acts) { flex:none; }
${at} .ex-col { display:flex; flex-direction:column; justify-content:space-between; gap:6px; }
${at} .ex-col.out { justify-content:flex-end; }
${at} .ex-fig { flex:1 1 auto; min-width:0; min-height:calc(var(--s) * 6 + 30px); display:flex; flex-direction:column; justify-content:flex-end; padding:0; overflow:hidden; border-radius:10px; position:relative;
  background:#24262A; border:1px solid rgba(255,255,255,.06); font:400 12.5px/20px var(--lg-font); color:#B9BDC4; }
${at} .ex-fig img.fig { position:absolute; inset:0; width:100%; height:100%; object-fit:contain; object-position:50% 30%; pointer-events:none; }
${at} .ex-fig .ov { position:relative; display:flex; flex-direction:column; gap:2px; padding:28px 10px 9px; background:linear-gradient(to top, rgba(12,13,15,.86) 0%, rgba(12,13,15,.55) 60%, rgba(12,13,15,0) 100%); }
${at} .ex-fig .ov div { min-width:0; overflow-wrap:anywhere; }
${at} .ex-fig b { color:#F2F3F5; font:600 13.5px/20px var(--lg-font); }
${at} .ex-fig b.mate { color:#E7A6D9; }
${at} .ex-fig b.dim { color:#9CA1A9; }
${at} .ex-row { display:flex; justify-content:center; gap:6px; flex-wrap:wrap; }
${at} .ex-sl { position:relative; flex:none; width:var(--s); height:var(--s); min-width:0 !important; min-height:0 !important; box-sizing:border-box; display:flex; align-items:center;
  justify-content:center; padding:3px !important; border-radius:10px !important; background:#2A2C30 !important; border:1px solid rgba(255,255,255,.08) !important; box-shadow:none !important;
  cursor:pointer; touch-action:manipulation; }
${at} .ex-sl img { width:100%; height:100%; object-fit:contain; pointer-events:none; }
${at} .ex-sl.empty { background:#202225 !important; border:1px dashed rgba(255,255,255,.14) !important; cursor:default; }
${at} .ex-sl span { font:400 9.5px/11px var(--lg-font); color:#8C9199; text-align:center; pointer-events:none; }
${at} .ex-sl i { position:absolute; top:1px; right:3px; font:700 10.5px/14px var(--lg-font); font-style:normal; color:#F2D9A6; text-shadow:0 1px 2px #000; pointer-events:none; }
${at} .ex-info { display:grid; grid-template-columns:1fr 1fr; column-gap:16px; padding:6px 12px; border-radius:12px; background:#18191C; border:1px solid rgba(255,255,255,.06); }
${at} .ex-info div { display:flex; justify-content:space-between; align-items:baseline; gap:8px; min-width:0; font:400 13px/24px var(--lg-font); }
${at} .ex-info span { flex:none; color:#B9BDC4; }
${at} .ex-info b { min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; color:#F2F3F5; font-weight:600; font-variant-numeric:tabular-nums; }
${at} .ex-info b.dim { color:#9CA1A9; }
${at} .ex-info div.wide { grid-column:1 / -1; }
${at} .ex-info button.ex-link { flex:none; min-width:0 !important; min-height:0 !important; padding:0 !important; border:0 !important; background:none !important; box-shadow:none !important;
  color:#E6C27A !important; font:600 13px/24px var(--lg-font) !important; text-shadow:none !important; cursor:pointer; touch-action:manipulation; }
${at} .ex-info button.ex-link:hover { text-decoration:underline; filter:none; }
${at} .ex-acts { display:grid; grid-template-columns:repeat(4, minmax(0, 1fr)); gap:6px; }
${at} .ex-acts button { height:40px; min-width:0 !important; min-height:0 !important; padding:0 6px !important; border-radius:10px !important; border:1px solid rgba(255,255,255,.10) !important;
  background:#2A2C30 !important; box-shadow:none !important; color:#F2F3F5 !important; font:600 12.5px var(--lg-font) !important; text-shadow:none !important; cursor:pointer;
  white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
${at} .ex-acts button:hover:not(:disabled) { background:#34373C !important; filter:none; }
${at} .ex-acts button:disabled { opacity:.45; cursor:default; }
@media (max-width:430px), (max-height:500px) { ${at} { --s:44px; } }
/* a sideways phone has no height for the stack: slots and figure box on the left, stats and actions on the right. The row's first three (books, horse) fill the outfit column up to 6 like the gear column; ám khí, linh thú and an áo choàng are not shown here (Thinh 2026-11-09). 108 = window margin 12, head 42, padding 24, 5 gaps 30 */
@media (orientation:landscape) and (max-height:640px) and (min-width:560px) {
  ${at} { --s:min(52px, calc((100dvh - 108px) / 6)); width:min(640px, calc(100vw - 12px)) !important; }
  ${at} .jxp-body { display:grid !important; grid-auto-flow:column; grid-template-columns:var(--s) clamp(100px, 18vw, 150px) var(--s) minmax(0, 1fr); grid-template-rows:repeat(6, var(--s)); gap:6px !important; }
  ${at} :is(.ex-main, .ex-col, .ex-row) { display:contents; }
  ${at} .ex-row .ex-sl { order:1; }
  ${at} .ex-row .ex-sl:nth-child(n+4) { display:none; }
  ${at} .ex-col.out .ex-sl { order:2; }
  ${at} .ex-fig { grid-area:1 / 2 / span 6; min-height:0; }
  ${at} .ex-info { grid-area:1 / 4 / span 6; grid-template-columns:minmax(0, 1.25fr) minmax(0, 1fr); margin-left:6px; align-content:space-evenly; }
  ${at} .ex-info:not(:last-child) { margin-bottom:calc(min(40px, var(--s)) + 6px); }
  ${at} .ex-acts { grid-area:6 / 4; align-self:end; margin-left:6px; }
  ${at} .ex-acts button { height:min(40px, var(--s)); }
}`;
    document.head.appendChild(U);
  }
  let tt = m("jxexhibit", "Thông tin nhân vật"),
    Y = tt.querySelector(".jxp-body"),
    L = null,
    K = "",
    kt = {
      key: "",
      src: "",
    },
    Bt = () => L && text(L.name ?? "") === text(getState()?.player?.name ?? ""),
    Nt = () =>
      !!L &&
      !!getState()?.social?.friends?.list?.some(
        (U) => U.name === text(L.name ?? ""),
      ),
    ht = null,
    Kt = 0,
    $t = null,
    Ct = () => {
      if (!($t || Date.now() - Kt < 6e4)) {
        $t = fetch("/api/ladder", {
          cache: "no-store",
        })
          .then((U) => (U.ok ? U.json() : null))
          .then((U) => {
            if (U) {
              ht = U;
            }
          })
          .catch(() => {})
          .finally(() => {
            Kt = Date.now();
            $t = null;
            K = "";
            Z();
          });
      }
    },
    Ot = () => {
      let U = text(L?.name ?? "").trim();
      if (!ht || !U) return 0;
      let vt = Number(ht.places?.[U]);
      return vt > 0
        ? vt
        : (ht.lists?.["1"] || []).findIndex(
            (it) => text(it?.[0] ?? "").trim() === U,
          ) + 1;
    };
  function Z() {
    if (tt.hidden || !L) return;
    let U = Bt(),
      vt = Nt(),
      At = Ot(),
      it = JSON.stringify([L, Object.keys(Pi).length, U, vt, At]);
    if (it === K) return;
    K = it;
    let Et = ([Yt, Qt]) => {
        let zt = L.equipment?.[Yt],
          rn = u(zt);
        return `<button type="button" class="ex-sl${zt ? "" : " empty"}" data-slot="${Yt}" title="${zt ? c(zt.name) : Qt}" aria-label="${zt ? c(zt.name) : Qt}">${rn ? `<img src="${rn}" alt="">` : zt ? "" : `<span>${Qt}</span>`}${zt?.enh ? `<i>+${o(String(zt.enh))}</i>` : ""}</button>`;
      },
      Ft = yt.concat(L.equipment?.cape ? [["cape", "Áo choàng"]] : []),
      Wt =
        Number.isFinite(Number(L.reputation)) && L.reputation != null
          ? Math.trunc(Number(L.reputation))
          : null,
      Gt = (Yt, Qt, zt = false) =>
        `<div><span>${Yt}</span><b class="${zt ? "dim" : ""}">${Qt}</b></div>`,
      nn = U
        ? ""
        : `<div class="ex-acts"><button type="button" data-ex="whisper">Mật đàm</button><button type="button" data-ex="team">Tổ đội</button><button type="button" data-ex="trade">Giao dịch</button><button type="button" data-ex="friend" ${vt ? "disabled" : ""}>${vt ? "Đã là hảo hữu" : "Kết bạn"}</button></div>`;
    Y.innerHTML = `<div class="ex-main"><div class="ex-col">${O.map(Et).join("")}</div>
        <div class="ex-fig">${nt() === kt.key && kt.src ? `<img class="fig" src="${kt.src}" alt="">` : ""}<div class="ov"><div>Phối ngẫu ${L.mate ? `<b class="mate">${c(L.mate)}</b>` : `<b class="dim">${L.mate === "" ? "Chưa" : "—"}</b>`}</div><div>Tên <b>${c(L.name)}</b></div></div></div>
        <div class="ex-col out">${ct.map(Et).join("")}</div></div>
      <div class="ex-row">${Ft.map(Et).join("")}</div>
      <div class="ex-info">${Gt("Cấp", o(String(L.level ?? "")))}${Gt("Bang hội", L.tong ? c(L.tong) : "Chưa", !L.tong)}${Gt("Môn phái", L.faction ? o(L.faction) : "Chưa nhập môn", !L.faction)}${Gt("Trị PK", o(String(L.pk ?? 0)))}${Gt("Danh vọng", Wt != null ? Wt.toLocaleString("vi-VN") : "—", Wt == null)}${Gt("Hạng", At > 0 ? String(At) : "—", !(At > 0))}${openLadder ? '<div class="wide"><span>Bảng xếp hạng</span><button type="button" class="ex-link" data-ex="ladder">Xem ›</button></div>' : ""}</div>
      ${nn}`;
    R();
  }
  Y.addEventListener("click", (U) => {
    let vt = U.target.closest("[data-ex]")?.dataset.ex;
    if (vt && L) {
      let Et = L.id,
        Ft = text(L.name ?? "");
      if (vt === "ladder") {
        openLadder?.();
      } else {
        if (vt === "whisper") {
          chat()?.whisperTo(Ft);
        } else {
          if (vt === "team") {
            send("teamInvite", {
              target: Et,
            });
          } else {
            if (vt === "trade") {
              if (tradeWith) {
                tradeWith(Et, Ft);
              } else {
                toast("Giao dịch: chưa hỗ trợ trên bản web");
              }
            } else {
              if (vt === "friend") {
                f("friendAdd", {
                  target: Et,
                });
              }
            }
          }
        }
      }
      return;
    }
    let At = U.target.closest("[data-slot]"),
      it = At && L?.equipment?.[At.dataset.slot];
    if (it && itemTip) {
      itemTip(it, At, "exhibit");
    }
  });
  Y.addEventListener("pointerleave", () => hideTip?.());
  let nt = () => (L?.preview ? JSON.stringify(L.preview) : "");
  function R() {
    let U = nt();
    if (!(!U || kt.key === U)) {
      kt = {
        key: U,
        src: "",
      };
      characterPicture(L.preview, 220, 400).then((vt) => {
        if (!vt || kt.key !== U) return;
        kt.src = vt;
        let At = Y.querySelector(".ex-fig");
        if (At && !At.querySelector("img.fig") && nt() === U) {
          At.insertAdjacentHTML(
            "afterbegin",
            `<img class="fig" src="${vt}" alt="">`,
          );
        }
      });
    }
  }
  let dt = (U) => {
    L = U;
    K = "";
    tt.hidden = false;
    Z();
    Ct();
  };
  return {
    playerMenu: C,
    quickMenu: M,
    viewPlayer: x,
    openFriends: jt,
    openExhibit: dt,
    openTong: w.open,
    interactMenu: P,
    interact: q,
    interactCursor: N,
    refresh: () => {
      lt();
      et();
      Z();
      w.refresh();
    },
  };
}
var t7 = [
  null,
  [
    "Hoàn thành nhiệm vụ sư môn sơ cấp 2 lần hoặc hoàn thành nhiệm vụ thương hội 20 lần",
    "Cống hiến sư môn 15 điểm (phần thưởng Danh vọng cho Vô môn phái 50 điểm)",
    "Sư môn",
  ],
  [
    "Hoàn thành nhiệm vụ sát thủ 5 lần hoặc hoàn thành nhiệm vụ thương hội 20 lần",
    "Danh vọng 50 điểm",
    "Sát thủ",
  ],
  [
    "Hoàn thành chiến trường 1 lần hoặc hoàn thành nhiệm vụ thương hội 20 lần",
    "Quân công 150 điểm (phần thưởng kinh nghiệm cho Vô môn phái Đẳng cấp*Đẳng cấp*110)",
    "Chiến trường",
  ],
  [
    "Tàng Kiếm qua 2 cửa hoặc hoàn thành nhiệm vụ thương hội 20 lần",
    "Kinh nghiệm (Đẳng cấp*Đẳng cấp*110)",
    "Tàng Kiếm",
  ],
  [
    "Thái Hư qua 4 quái hoặc hoàn thành nhiệm vụ thương hội 20 lần",
    "Kinh nghiệm (Đẳng cấp*Đẳng cấp*120)",
    "Thái Hư",
  ],
  [
    "Thực hiện Long chu 4 lần hoặc hoàn thành nhiệm vụ thương hội 20 lần",
    "Kinh nghiệm (Đẳng cấp*Đẳng cấp*110)",
    "Long chu",
  ],
  [
    "Tham gia Lôi đài đơn đấu 5 lần hoặc hoàn thành nhiệm vụ thương hội 20 lần",
    "Kinh nghiệm (Đẳng cấp*Đẳng cấp*100)",
    "Lôi đài",
  ],
];
var n7 =
  "Đồ đệ cấp 73 trở lên thì phần thưởng giảm phân nửa, không có phần thưởng cho cấp 80 trở lên.";
var wx = 604800;
var e7 = ["Phản bội sư môn", "Trục xuất sư môn", "Xuất sư"];
var wy = ":is(html,html.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg.lg)";
var se = `${wy} body #jxsudo.jxp`;
var qc = (i) => `${wy}${i} body #jxsudo.jxp`;
var i7 = qc(':not([data-layout="desktop"])');
var yy = qc('[data-layout="phone-landscape"]');
var Vs = qc('[data-layout="phone-portrait"]');
var vy = qc('[data-layout="desktop"]');
var o7 = `
${se} { left:50%; top:50%; transform:translate(-50%,-50%); width:min(760px, calc(100vw - 12px - var(--sa-l,0px) - var(--sa-r,0px))) !important;
  max-height:min(600px, calc(100dvh - 12px - var(--sa-t,0px) - var(--sa-b,0px))); color:#F2F3F5; font:400 13px/18px var(--lg-font); }
${se} .jxp-body { flex:1 1 auto; min-height:0; display:flex; flex-direction:row; gap:12px; padding:12px; overflow:hidden; }
${se} .sd-col { flex:1 1 0; min-width:0; min-height:0; display:flex; flex-direction:column; gap:10px; overflow:auto; overscroll-behavior:contain; scrollbar-width:thin; scroll-padding-bottom:56px; }
${se} .sd-foot { flex:none; display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin-top:auto; }
/* two columns: the buttons stay in sight at the end of the right one while it scrolls under them */
${se} .sd-col > .sd-foot { position:sticky; bottom:0; z-index:1; padding-top:8px; background:#1F2124; }
${se} > .sd-foot { margin:0; padding:10px 12px 12px; border-top:1px solid rgba(255,255,255,.07); }
${se} .sd-sum { flex:none; display:flex; flex-wrap:wrap; gap:6px; }
${se} .sd-chip { display:flex; align-items:center; height:26px; padding:0 10px; border-radius:999px; background:#2A2C30; color:#B9BDC4; font-size:12px; white-space:nowrap; }
${se} .sd-chip b { margin-left:5px; color:#F2F3F5; font-weight:600; font-variant-numeric:tabular-nums; }
${se} .sd-chip.g { background:rgba(230,194,122,.14); color:#F2D9A6; }
${se} .sd-chip.g b { color:#F2D9A6; }
${se} .sd-list { flex:none; border:1px solid rgba(255,255,255,.06); border-radius:12px; background:#18191C; overflow:hidden; }
${se} .sd-th, ${se} .sd-r { display:grid; grid-template-columns:minmax(0,1.4fr) 34px minmax(0,1.3fr); align-items:center; column-gap:8px; padding:0 12px; text-align:left; }
${se} .sd-th { height:28px; border-bottom:1px solid rgba(255,255,255,.06); color:#8C9199; font-size:11px; }
${se} .sd-r { width:100%; min-width:0 !important; height:38px; min-height:0 !important; margin:0; border:0 !important; border-bottom:1px solid rgba(255,255,255,.05) !important; border-radius:0 !important;
  background:none !important; box-shadow:none !important; color:#F2F3F5 !important; font:400 13px/16px var(--lg-font) !important; text-shadow:none !important; cursor:pointer; touch-action:manipulation; }
${se} .sd-r:last-child { border-bottom:0 !important; }
${se} .sd-r.on { background:rgba(230,194,122,.14) !important; }
${se} .sd-r.on b { color:#F2D9A6; }
${se} .sd-r b { display:flex; align-items:baseline; min-width:0; font-weight:600; white-space:nowrap; }
${se} .sd-r b strong { min-width:0; overflow:hidden; font-weight:inherit; text-overflow:ellipsis; }
${se} .sd-r.sub b { padding-left:12px; }
${se} .sd-r b small { flex:none; margin-left:4px; color:#8C9199; font-size:11px; font-weight:400; }
${se} .sd-r i { color:#B9BDC4; font-style:normal; font-variant-numeric:tabular-nums; }
${se} .sd-r span { overflow:hidden; color:#D5D8DD; font-size:12px; line-height:15px; }
/* the state under the kind: real names leave no room for both on one line */
${se} .sd-r span em { display:block; overflow:hidden; color:#8C9199; font-size:11px; font-style:normal; text-overflow:ellipsis; white-space:nowrap; }
${se} .sd-r span em.on { color:#9FD6A8; }
${se} .sd-act { flex:none; display:flex; flex-wrap:wrap; gap:6px; }
${se} .sd-bt { box-sizing:border-box; flex:none; min-width:0 !important; height:36px; min-height:0 !important; padding:0 12px !important; border:1px solid transparent !important; border-radius:10px !important;
  background:#34373C !important; box-shadow:none !important; color:#F2F3F5 !important; font:600 12.5px/1 var(--lg-font) !important; text-shadow:none !important; white-space:nowrap; cursor:pointer;
  touch-action:manipulation; }
${se} .sd-bt.gold { border-color:#E6C27A !important; background:rgba(230,194,122,.14) !important; color:#F2D9A6 !important; }
${se} .sd-bt.red { color:#F0A08A !important; }
${se} .sd-bt:disabled { background:#2A2C30 !important; border-color:transparent !important; color:#8C9199 !important; opacity:1 !important; cursor:default; }
${se} .sd-bt.grow { flex:1 1 auto; }
${se} .sd-bt:focus-visible, ${se} .sd-r:focus-visible { outline:2px solid #E6C27A; outline-offset:-2px; }
${se} .sd-card { flex:none; display:flex; flex-direction:column; gap:6px; padding:10px 12px; border:1px solid rgba(255,255,255,.06); border-radius:12px; background:#18191C; }
${se} .sd-card h4 { display:flex; flex-wrap:wrap; align-items:baseline; justify-content:space-between; gap:0 8px; margin:0; color:#E6C27A; font:600 13px/18px var(--lg-font); white-space:nowrap; }
${se} .sd-card h4 span { color:#B9BDC4; font-size:11.5px; font-weight:400; font-variant-numeric:tabular-nums; white-space:normal; }
${se} .sd-kv { display:flex; gap:8px; font-size:12.5px; line-height:18px; }
${se} .sd-kv span { flex:none; width:82px; color:#8C9199; }
${se} .sd-kv b { min-width:0; color:#F2F3F5; font-weight:400; overflow-wrap:anywhere; }
${se} .sd-note { margin:0; color:#8C9199; font-size:11.5px; line-height:16px; }
${se} .sd-pg { display:flex; align-items:center; gap:8px; color:#B9BDC4; font-size:12px; }
${se} .sd-pg span { flex:none; width:82px; }
${se} .sd-pg b { flex:none; min-width:38px; color:#F2F3F5; font-weight:600; font-variant-numeric:tabular-nums; text-align:right; }
${se} .sd-bar { position:relative; flex:1 1 auto; height:6px; border-radius:3px; background:#2A2C30; }
${se} .sd-bar i { position:absolute; left:0; top:0; bottom:0; border-radius:3px; background:#E6C27A; }
${se} .sd-ck { flex:1 1 0; min-width:0; display:flex; align-items:center; gap:8px; min-height:36px; color:#F2F3F5; font-size:12.5px; cursor:pointer; }
${se} .sd-ck input { flex:none; width:20px; height:20px; margin:0; accent-color:#E6C27A; }
${se} .sd-cf { flex:none; display:flex; flex-direction:column; gap:8px; padding:10px 12px; border:1px solid rgba(230,194,122,.5); border-radius:12px; background:rgba(230,194,122,.08);
  font-size:13px; line-height:19px; overflow-wrap:anywhere; }
${se} .sd-cf b { color:#F2D9A6; font-weight:600; }
${se} .sd-cf div { display:flex; gap:8px; }
${se} .sd-wr { display:flex; align-items:center; gap:8px; min-height:36px; border-top:1px solid rgba(255,255,255,.05); }
${se} .sd-wr b { flex:1 1 auto; min-width:0; overflow:hidden; font-weight:600; text-overflow:ellipsis; white-space:nowrap; }
${se} .sd-wr i { flex:none; color:#B9BDC4; font-size:12px; font-style:normal; white-space:nowrap; }
${se} .sd-in { box-sizing:border-box; width:100%; height:36px; padding:0 10px; border:1px solid rgba(255,255,255,.10); border-radius:10px; background:#16171A; color:#F2F3F5;
  font:400 16px/1 var(--lg-font); }
/* phones: rows and buttons a finger can hit; sideways two columns as on the desktop, upright one column whose body scrolls
   while the last row of buttons stays in the window */
${i7} { max-height:calc(100dvh - 12px - var(--sa-t,0px) - var(--sa-b,0px)); }
${yy} :is(.sd-r, .sd-bt, .sd-in) { height:40px; }
${yy} :is(.sd-ck, .sd-wr) { min-height:40px; }
${Vs} .jxp-body { flex-direction:column; gap:10px; overflow:auto; overscroll-behavior:contain; }
${Vs} .sd-col { flex:none; overflow:visible; }
${Vs} :is(.sd-r, .sd-bt, .sd-in) { height:44px; }
${Vs} :is(.sd-ck, .sd-wr) { min-height:44px; }
${Vs} .sd-bt { font-size:13px !important; }
${Vs} .sd-act { display:grid; grid-template-columns:1fr 1fr; }
/* a narrow desktop window: one column too */
@media (max-width:640px) { ${vy} .jxp-body { flex-direction:column; overflow:auto; } ${vy} .sd-col { flex:none; overflow:visible; } }
`;
export { o7, wx, e7, t7, n7, createSocialPanels };
