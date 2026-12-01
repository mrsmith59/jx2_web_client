import { evaluateSkillCurve } from "/src/engine/assets-renderer.js";
import { calculateSkillTiming } from "/src/game/skill-rules.js";
var mc = Mo;
var B2 = Mo;
function fc() {
  let i = [
    "W4hcM8k2W5BdGa",
    "xmo4ha",
    "haNcK8oCWPu",
    "ymohFSozuq",
    "FfPLp8o/",
    "W4ebW4TRgG",
    "W6/cOmkInCkE",
    "W7yhrb3cPG",
    "W7ldJL7cKmk6",
    "W6tcV8oBia",
    "W4BcKmkJpCkE",
    "tSoShCoJW48",
    "u1HfpSo8",
    "WOddG8k3WO9K",
    "W5OZdCkamW",
    "kSkoDmkpwq",
    "WPtdJJWaaW",
    "W6RdSvRcRCk8",
    "W44pW4nPsa",
    "W4lcUuXVl8kCtSkilCk4",
    "W6ZcQmkuW4VdQW",
    "WRbXW78xW49ZW7aM",
    "WR52WPVdK8kx",
    "DmkyW6hdGCoUW73dVW",
    "n8kUWRaBbW",
    "W4BcVSkWnCkn",
    "WRq4W5tdGSk2",
    "WONdHSoRjmoP",
    "FmoqfsJcSG",
    "aHSrjgS",
    "WRyvW7S0jG",
    "iSkylexdOq",
    "FmoLasJcQa",
    "W7hdN03cU8k6",
    "uCoTW4Sguq",
    "W7ndW4hdTSoL",
    "W6uOW6uPW5a",
    "W5S7hCk8oW",
    "W7ldKvBcImkL",
    "cSkHifddSW",
    "amkguSkYlW",
    "m8oQnIX4",
    "W6ldLuZcKa",
    "kYRcRSoRWPW",
    "umoPW5Cewq",
    "nCkXs8krwW",
    "vCoJW4mAuG",
    "dmkYWQeXfW",
    "WOmSrWX/",
    "WPJcMf3cOuC",
    "WPb2deJdQCkLjgfbcCkz",
    "WRpdOfxdQtS",
    "WQ/dRXWKna",
    "WRZdSmoDi8oc",
    "CConWRhcSCkEWRNcG8kUWQhdVCknW6KDW58",
    "W6FcU8kvW4C",
    "WQddHY3cVmoX",
    "W4CUW61Ykq",
    "W4OfBHK",
    "vfzApa",
    "W4RcPmkDW7JdHq",
    "lY7cRSotWOO",
    "afifW75q",
    "W7OTWPxdTL8",
    "k8kxmxxdSa",
    "d08YW7nD",
    "W5ehDHldUW",
    "h8kqW67dTCoE",
    "WRBdTZBcVSkT",
    "WRHGWP7dMa",
    "pmkRaMVdGW",
    "WOeayZPR",
    "ncpcS8o1WP0",
    "W7uEW6iWW5e",
    "W58Kkq",
    "WQNdOYFcNSk1",
    "mmknW5pdLv0",
    "W4qXWPVdReG",
    "W7BcRmkBW5RdMW",
    "WQFdS8o8oCoS",
    "WRSmW7GzeW",
    "vmo/WOpdHdy",
    "jCkEW6JdQmoj",
    "BCoVWQ7dSq",
    "WPZdRIO5mq",
    "eCkcvmk1Cq",
    "W54pW5LShq",
    "WQ9cW5yPW4W",
    "mmkQWQSOeq",
    "ywvlg8oG",
    "WPpdPayJgW",
    "pmksevpdIq",
    "W7CGW7OSW5K",
    "W64YW7T4eW",
    "WQ/dGu3dSa8",
    "W47cRSkRpq",
    "W58lW4vUfq",
    "W7pcN8k+W5hdUG",
    "WPxdUGa+na",
    "h8kzw3VdOhG9WO5NDXRcImkmqa",
    "oSoYjsbx",
    "WRJcN8oD",
    "kmk6rCkRuq",
    "WQpcLe4",
    "W4b7bLaJWRhcVmkrDs/cRGDuuW",
    "BCoVWQ7dSCke",
    "WR4ZW4ldMSoM",
    "W4agvbxdSW",
    "jmkKWRy",
    "vmoKW6qzCa",
    "WRqIW4NdMSoW",
    "twnlbmo/",
    "WORdLSkIWPXO",
    "sCoLcmoJ",
    "wNFdVZvv",
    "jmkNWRC1dq",
    "WRH4WPZdMSkw",
    "W44jEW",
    "WOddG8k3WO8",
    "W6iUW6uT",
    "W6JdGfNcG8kA",
    "W4eWlmkAhq",
    "jSkZWPeHhG",
    "zepcNMKs",
    "n8kuW6S",
    "WPm2qbfV",
    "WR3cLN3cGu0",
    "WQ1RW4ulW5a",
    "pCksphBdVq",
    "l8ktW6m",
    "vfjEnCo1",
    "fq7cKCoqWQm",
    "WRhdGYVcU8kS",
    "tK7cMq",
    "WR9YWOFdKCkF",
    "cKm9WOm0",
    "s1XOn8oS",
    "s8oCE8oo",
    "W6GuWPvOW6rlsSkHxLu",
    "W586iSkFeG",
    "WOhdV8o8aSo+",
    "W48nCa",
    "WRuiW7q9jW",
    "uSoeCW",
    "W7GbEYlcOW",
    "aulcNq",
    "f8kCW7ZdLG",
    "WQRcMfe",
    "W5xcQmkyW4BdKq",
    "W67dJ8kyE2/dKq8VW6pdO8oJW4WMiW",
    "W5KVWP/dSfi",
    "WQZdJCoPWOdcNmozEYaNW4ZdTG",
    "uCo5j8oOW54",
    "cCo4lcT+",
    "m146WOO",
    "WQxcMfRcSa",
    "WPfrne7cPH4NW7VcMubDsZu",
    "xCoqECoyvG",
    "W7pcTCoBia",
    "AfhcUNJdNa",
    "cSkitG",
    "F29mfSot",
    "WPpdICk2WPHE",
    "amkitSk8",
    "t1ldVI50",
    "WRdcINNcI8k8xhRdRG",
    "ahmeWO0d",
    "W5hcRSkRo8ky",
    "WQtdVCoS",
    "lCkCW6ddOW",
    "DSokdmo/W68",
    "j0q9WP0L",
    "FSoLWQ/dPSk+",
    "WRNdVCo2nq",
    "WQT8WPO",
    "xM9rpCoa",
    "a1aSW79X",
    "WR0tW6qRia",
    "W7uAW5PhlG",
    "kr4kmh4",
    "W7tdLeVcJCkL",
    "WQxcJe/cS1u",
    "mmkiW7xdOh8",
    "DKD3o8oQ",
    "Dh54h8oE",
    "t8oNW4WlyG",
    "W64xW40uW5z7ymkX",
    "W4lcTSoRoGC",
    "A1pcICkl",
    "W5VdVNhcVSk6",
    "C05yjmol",
    "W6RcISkZW67dGa",
    "iCkwW7NdI1W",
    "iwGGWOC8",
    "ksdcQCoAWOS",
    "W5mnCr/dUG",
    "cr4Ao34",
    "W5dcPmkSmmkr",
    "nCo0mde",
    "k8kiexNdGW",
    "d0ZcLHLv",
    "AuNcLwK",
    "kCkOW7ldS8oE",
    "W7z7W4xdTmoq",
    "r8kIW7WpWQ3cVYhdK8oyWO7cHdaQ",
    "W4BcRmkQmSkz",
    "avy2WOi0",
    "WRK7W5tdQmo2",
    "W48uW7nYha",
    "W6xdM1lcHCkU",
    "tmoYW70oxa",
    "W7PzW7ZdSCoA",
    "a1mQW79Y",
    "WPddG8kPWP4",
    "WPvUW6WjW4K",
    "WQVcMfdcILy",
    "umo9fSoNW7q",
    "lSkZW6RdSCo9",
    "i8k4W6NdIwK",
    "W7GIW51NdW",
    "WR5vWO/dRmkg",
    "s8o8W4qnBG",
    "WRddHZFcUCkK",
    "WRToW5CQW4K",
    "A8oeACohrW",
    "W4utW61WcW",
    "p8k1W6ZcT8oVW6pcJsNcJxBcRrJdKfi",
    "yCoaWR7cLWJcLCkcyxldNSkWfG",
    "WRRdVSo6kCoQ",
    "W54JW6mRW48",
    "WQu8W5ldHCoO",
    "tmoqWRBdO8ki",
    "kdVcVCoaWOO",
    "W5OOa8kAcq",
    "W6RcOCkKW5NdIa",
    "wSoyhYW",
    "W6WGW7G4W6m",
    "WO5jWOxdM8kG",
    "WPuAW53dRSo8",
    "y8oHWQxdImk6",
    "WRhcU8oMbry",
    "kKmSW5Xo",
    "c0xcKbX6",
    "W73cU8oq",
    "t8oNW5O",
    "WPr+W6GXW4C",
    "WQldOfpdSWa",
    "r8o3W5Cdtq",
    "bcRcUSosWOO",
    "vXjPWQeXWQG2W5ddKNL5WQDoyW",
    "vbbMWQ5PW7ziWPtdHw8",
    "WPxdPSoYpCoQ",
    "oSkajx8",
    "W4O4jCkx",
    "WQFdMJBcImkJ",
    "qSkOW7OpW5xdOMRdKSoWWOu",
    "WQ/cLCoajY8",
    "AxBdRSkgW5/dTCk1rmo5FSkdWQW",
    "WOiNWPtdMh/cJCoI",
    "W4eWmW",
    "jmo0nITS",
    "WPWIxanl",
    "W6uKW6y",
    "tLtdNrX0",
    "W4CbCaZdSW",
    "W68hzbxdVa",
    "WPqYrWTR",
  ];
  fc = function () {
    return i;
  };
  return fc();
}
(function (i, n) {
  let t = Mo,
    e = Mo,
    o = i();
  for (;;)
    try {
      if (
        (-parseInt(t(455, "yS%0")) / 1) * (parseInt(t(428, "s9E&")) / 2) +
          (parseInt(t(424, "ZlJd")) / 3) * (-parseInt(t(276, "mv4#")) / 4) +
          (-parseInt(t(303, "roI$")) / 5) * (-parseInt(t(294, "vp0k")) / 6) +
          parseInt(e(365, "h)fZ")) / 7 +
          parseInt(t(459, "s9E&")) / 8 +
          parseInt(t(364, "#FS5")) / 9 +
          (parseInt(e(324, "mv4#")) / 10) * (-parseInt(t(504, "t%t&")) / 11) ===
        n
      )
        break;
      o.push(o.shift());
    } catch {
      o.push(o.shift());
    }
})(fc, 923990);
var bc = (i, n) =>
  Array[mc(363, "U0ff") + "ay"](i)
    ? i[mc(292, "vlCD")]((t) => t && t[0] === n)?.[1]
    : void 0;
var Ws = (i, n, t, e) => (bc(i, n) ? evaluateSkillCurve(bc(i, n), t) : e);
function q8(i, n, t) {
  let e = mc,
    o = mc,
    a = {
      nNmwP: function (d, s, p, h, g) {
        return d(s, p, h, g);
      },
      RlCnm: e(535, "wST%") + e(367, "HJtr") + o(372, "xBiv") + "e",
      BPkfS: function (d, s, p, h, g) {
        return d(s, p, h, g);
      },
      pCQXp:
        o(328, "ASNU") +
        e(386, "#kY&") +
        o(346, "U0ff") +
        e(309, "vlCD") +
        o(273, "vlCD"),
      yBLHq:
        o(493, "VJdo") +
        o(434, "h(Md") +
        e(353, "ATB7") +
        e(314, "1oWB") +
        o(473, "w*ud") +
        "e",
      WXvHF: o(528, "qO2z") + o(425, "W94f") + o(394, "a[I!"),
      KVtyD: function (d, s, p, h, g) {
        return d(s, p, h, g);
      },
      JcyYg: o(495, "ZlJd") + o(323, "vz$[") + o(300, "uKVd") + "nt",
      JSxrL: o(338, "0100") + o(502, "xBiv") + o(448, "#kY&") + o(487, "s9E&"),
      vyHiw: function (d, s, p) {
        return d(s, p);
      },
      CMfGx: o(533, "Y$*r") + o(472, "s9E&") + e(274, "wST%") + "m",
    },
    r = i?.[o(301, "3@%o")],
    l = i?.ms;
  return {
    burst: a[o(355, "s9E&")](Ws, r, a[o(325, "Ep1F")], t, n[e(295, "XE3x")]),
    persist: a[e(369, "#FS5")](Ws, r, a[e(476, "^a6q")], t, 0),
    display: a[o(375, "MAej")](Ws, r, a[o(519, "d28t")], t, 0),
    mana: Math[o(491, "U0ff")](
      a[o(499, "GDiU")](Ws, i?.[e(488, "#FS5")], a[o(450, "3@%o")], t, 0),
    ),
    manaPercent: a[o(308, "!5fY")](
      Ws,
      i?.[o(336, "EhDk")],
      a[e(486, "WtKj")],
      t,
      0,
    ),
    manaPerSecond: Ws(i?.[e(447, "roI$")], a[e(507, "3@%o")], t, 0),
    missiles: a[e(371, "&dZ6")](bc, l, a[e(376, "@n@E")])
      ? Math[o(397, "&dZ6")](
          1,
          Math[e(449, "vz$[")](
            evaluateSkillCurve(
              bc(l, o(368, "@n@E") + o(516, "hA)h") + o(290, "!5fY") + "m"),
              t,
            ),
          ),
        )
      : Math[o(382, "vz$[")](1, n.mn || 1),
  };
}
function Mo(i, n) {
  let t = fc();
  Mo = function (e, o) {
    e = e - 272;
    let a = t[e];
    if (Mo.sPDrqd === void 0) {
      var r = function (h) {
        let g =
            "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=",
          u = "",
          c = "";
        for (
          let m = 0, f, w, x = 0;
          (w = h.charAt(x++));
          ~w && ((f = m % 4 ? f * 64 + w : w), m++ % 4)
            ? (u += String.fromCharCode(255 & (f >> ((-2 * m) & 6))))
            : 0
        )
          w = g.indexOf(w);
        for (let m = 0, f = u.length; m < f; m++)
          c += "%" + ("00" + u.charCodeAt(m).toString(16)).slice(-2);
        return decodeURIComponent(c);
      };
      let p = function (h, g) {
        let u = [],
          c = 0,
          m,
          f = "";
        h = r(h);
        let w;
        for (w = 0; w < 256; w++) u[w] = w;
        for (w = 0; w < 256; w++)
          ((c = (c + u[w] + g.charCodeAt(w % g.length)) % 256),
            (m = u[w]),
            (u[w] = u[c]),
            (u[c] = m));
        w = 0;
        c = 0;
        for (let x = 0; x < h.length; x++)
          ((w = (w + 1) % 256),
            (c = (c + u[w]) % 256),
            (m = u[w]),
            (u[w] = u[c]),
            (u[c] = m),
            (f += String.fromCharCode(
              h.charCodeAt(x) ^ u[(u[w] + u[c]) % 256],
            )));
        return f;
      };
      Mo.GOwkIN = p;
      i = arguments;
      Mo.sPDrqd = true;
    }
    let l = t[0],
      d = e + l,
      s = i[d];
    if (s) {
      a = s;
    } else {
      if (Mo.wbEtTb === void 0) {
        Mo.wbEtTb = true;
      }
      a = Mo.GOwkIN(a, o);
      i[d] = a;
    }
    return a;
  };
  return Mo(i, n);
}
function L2(i) {
  let n = B2,
    t = B2,
    e = {
      cqyEG: n(533, "Y$*r") + t(408, "XE3x") + n(331, "vlCD") + "e",
      fpZhR: function (d, s, p, h, g) {
        return d(s, p, h, g);
      },
      dEIWG: t(384, "GDiU") + t(374, "HJtr") + t(394, "a[I!"),
      Oscuj: function (d, s, p, h, g) {
        return d(s, p, h, g);
      },
      UDPcR: n(418, "uKVd") + t(299, "hA)h") + n(438, "roI$") + t(343, "0(PN"),
      oloAr: function (d, s, p) {
        return d(s, p);
      },
      gfuqp: t(537, "w*ud") + t(516, "hA)h") + n(489, "ZlJd") + "m",
      CTptf: function (d, s, p) {
        return d(s, p);
      },
      wjVOE: function (d, s, p) {
        return d(s, p);
      },
      kvoAZ: function (d, s) {
        return d !== s;
      },
      kNApP: t(420, "3@%o"),
      ZDNZs: function (d) {
        return d();
      },
      DXuJb: function (d, s) {
        return d <= s;
      },
      nAOLM: function (d, s) {
        return d >>> s;
      },
      rkDIX: function (d, s) {
        return d & s;
      },
      endoa: function (d) {
        return d();
      },
      izfgS: function (d, s) {
        return d === s;
      },
      rLaQu: function (d, s) {
        return d === s;
      },
      eqDcR: t(465, "W94f"),
      zoTTk: function (d, s) {
        return d && s;
      },
      RDnap: function (d, s) {
        return d > s;
      },
      TBqev: function (d, s) {
        return d === s;
      },
      kCIDt: function (d, s) {
        return d >= s;
      },
      NAMdL: function (d) {
        return d();
      },
      nTGHs: function (d, s) {
        return d << s;
      },
      vSmnY: function (d, s, p, h) {
        return d(s, p, h);
      },
      YzvEW: function (d, s) {
        return d / s;
      },
      vbFsM: function (d, s) {
        return d * s;
      },
      lgMSP: function (d, s) {
        return d / s;
      },
      cnWil: function (d, s) {
        return d / s;
      },
      rRWqR: function (d, s) {
        return d !== s;
      },
      zqTkS: function (d, s) {
        return d !== s;
      },
      hdysb: function (d, s) {
        return d(s);
      },
      JIHSl: function (d, s) {
        return d + s;
      },
      LasJL: function (d, s) {
        return d / s;
      },
      kKeIu: function (d, s) {
        return d * s;
      },
      pAelQ: function (d, s) {
        return d / s;
      },
      BrDvP: function (d, s) {
        return d / s;
      },
      iUuus: function (d, s) {
        return d * s;
      },
      GFOhz: function (d, s) {
        return d + s;
      },
    },
    o = () => i[t(366, "O(bC") + "r"];
  function a() {
    let d = t,
      s = t;
    if (e[d(485, "IUy4")](e[s(462, "U0ff")], s(433, "t%t&"))) {
      let p = Date[d(306, "O(bC")]();
      for (let h of e[s(327, "roI$")](o)[s(319, "ATB7")] || []) {
        if (
          (h[d(460, "W94f")] || 0) > p ||
          e[d(444, "Y$*r")](h[d(318, "roI$")], p)
        )
          continue;
        let g = i[d(494, "hA)h") + d(468, "iotC")]?.[h.id]?.st?.[
          s(292, "vlCD")
        ](
          (m) =>
            m[d(484, "O(bC")] ===
            d(370, "#kY&") +
              s(291, "EhDk") +
              s(392, "w*ud") +
              d(288, "iotC") +
              s(454, "ATB7") +
              "ck",
        );
        if (!g) continue;
        let u = Math[s(427, "MAej")](
            e[d(345, "@n@E")](
              evaluateSkillCurve,
              g[d(347, "roI$") + s(415, "0(PN") + s(429, "VJdo")],
              h.lv || 1,
            ),
          ),
          c = e[s(378, "a[I!")](u, 16);
        if (c && i[d(490, "3@%o") + s(334, "h(Md")]?.[s(298, "3@%o")](c))
          return {
            id: c,
            lv: e[s(496, "Y$*r")](u, 65535) || h.lv || 1,
          };
      }
      return null;
    } else {
      let p = _0xd50f36?.[s(293, "ATB7")],
        h = _0x34101a?.ms;
      return {
        burst: _0x453a8c(
          p,
          e[s(320, "h)fZ")],
          _0x1d76c8,
          _0x1a7319[d(515, "@n@E")],
        ),
        persist: e[s(467, "1oWB")](
          _0x4fb73f,
          p,
          d(272, "MAej") +
            s(405, "xBiv") +
            d(481, "h)fZ") +
            s(482, "iotC") +
            d(389, "O(bC"),
          _0xfccd88,
          0,
        ),
        display: e[d(322, "hA)h")](
          _0x3be04b,
          p,
          d(443, "roI$") +
            d(457, "ZlJd") +
            d(436, "Y$*r") +
            s(314, "1oWB") +
            d(478, "HJtr") +
            "e",
          _0x2da0c8,
          0,
        ),
        mana: _0x35b5d1[d(471, "vp0k")](
          _0x4b9c7f(
            _0x21c922?.[s(524, "HJtr")],
            e[d(421, "ZlJd")],
            _0x369c13,
            0,
          ),
        ),
        manaPercent: e[d(452, "VJdo")](
          _0x1616c9,
          _0x461217?.[d(296, "Ep1F")],
          d(510, "#FS5") + s(354, "!5fY") + s(310, "#FS5") + "nt",
          _0x5985d5,
          0,
        ),
        manaPerSecond: _0x93cb93(
          _0x38443d?.[d(523, "uKVd")],
          e[s(304, "vlCD")],
          _0x55a5d1,
          0,
        ),
        missiles: e[s(477, "#kY&")](_0x15b567, h, e[d(520, "VJdo")])
          ? _0x5aac4b[d(281, "XE3x")](
              1,
              _0x52224c[d(332, "#kY&")](
                e[s(432, "O(bC")](
                  _0x323575,
                  e[s(442, "&dZ6")](_0xad1ef1, h, e[d(380, "0100")]),
                  _0x421675,
                ),
              ),
            )
          : _0x53a808[d(283, "0100")](1, _0x1135c5.mn || 1),
      };
    }
  }
  function r(d) {
    let s = t,
      p = n,
      h = {
        BRWzj: function (g) {
          return e[Mo(469, "Y$*r")](g);
        },
        KYLkb: function (g, u) {
          return e[Mo(359, "vz$[")](g, u);
        },
      };
    if (e[s(358, "MAej")](p(278, "O(bC"), e[s(337, "Y$*r")])) {
      let g = 0;
      for (let u of [
        o()[s(430, "0(PN")][s(461, "w*ud")],
        o()[s(404, "^a6q")][s(431, "@n@E")],
      ])
        for (let c of u?.[p(406, "!5fY")] || [])
          e[p(525, "roI$")](i[s(430, "0(PN") + "DB"]?.[c]?.k, d) && g++;
      return g;
    } else {
      let g = 0;
      for (let u of [
        h[s(498, "U0ff")](_0x57ea2b)[s(503, "ZlJd")][s(423, "U0ff")],
        _0x31f515()[s(385, "vz$[")][s(445, "3@%o")],
      ])
        for (let c of u?.[p(406, "!5fY")] || [])
          h[p(383, "mv4#")](
            _0xc82ee0[s(446, "EhDk") + "DB"]?.[c]?.k,
            _0x381e85,
          ) && g++;
      return g;
    }
  }
  function l(d, s = 0) {
    let p = t,
      h = t,
      g = i[p(501, "U0ff") + p(403, "vp0k")]?.[d],
      u = i[p(537, "w*ud") + h(344, "vlCD")]?.[h(506, "a[I!")](d);
    if (
      g?.[p(508, "ATB7")]?.[h(351, "uKVd")]((m) =>
        /^damage_life/[h(414, "Ep1F")](m[h(526, "&dZ6")] || ""),
      ) ||
      g?.[p(463, "vp0k")]?.[p(464, "wST%")](
        (m) =>
          m[h(410, "U0ff")] ===
          h(470, "1oWB") +
            h(505, "EhDk") +
            p(333, "vp0k") +
            p(348, "vz$[") +
            p(307, "s9E&"),
      ) ||
      (e[h(531, "ATB7")](!g, u) &&
        (e[h(437, "t%t&")](u[h(538, "PG1u")], 0) ||
          ((u[h(518, "!5fY")] === "0" ||
            e[p(517, "uKVd")](u[h(390, "Y$*r")], "1") ||
            u[h(390, "Y$*r")] === "-1") &&
            (e[h(412, "yS%0")](u[h(417, "wST%") + "t"], 1) ||
              e[h(532, "mv4#")](u[h(317, "h(Md") + "t"], 2)))))
    )
      return true;
    if (e[h(329, "W94f")](s, 4)) return false;
    let c = i[p(439, "vz$[") + p(284, "h)fZ")]?.[h(400, "HJtr")]?.[d];
    return (
      !!c &&
      [
        c[p(339, "qO2z")],
        c[p(435, "IUy4") + "w"],
        ...(c[p(479, "&dZ6")] || []),
      ][h(311, "O(bC")]((m) => m && m !== d && l(m, s + 1))
    );
  }
  return {
    basicSkillId() {
      let d = t,
        s = t,
        p = e[d(536, "#kY&")](a);
      if (p) return p.id;
      let h = o()[d(350, "1oWB")][d(483, "W94f") + "n"],
        g = e[d(409, "hA)h")](1, h ? h.d : 0),
        u = [
          ...(i[s(440, "VSNN") + s(286, "W94f")]?.[s(497, "HJtr") + "s"]() ||
            []),
        ][d(391, "&dZ6")](
          (c) => c[d(326, "$aQW")] === "-1" && c[s(451, "vz$[") + "n"] & g,
        );
      return u ? u.id : 2;
    },
    skillInfo(d, s) {
      let p = t,
        h = n,
        g = i[p(335, "0(PN") + p(362, "XE3x")]?.[h(312, "MAej")](d);
      if (!g) return null;
      let u = g[p(275, "XE3x")] === "-1",
        c = a(),
        m = c?.id === d,
        f = u
          ? 1
          : s ||
            e[p(282, "yS%0")](o)[h(368, "@n@E") + "s"][p(513, "VJdo")](d) ||
            (m ? c.lv : 0),
        w = i[h(413, "roI$")](),
        x = w[p(416, "!5fY")] || 100,
        b = i[p(277, "&dZ6") + h(411, "0(PN")]?.[d],
        v = e[h(341, "VSNN")](q8, b, g, Math[h(381, "Ep1F")](1, f)),
        y = Math[h(522, "vp0k")](
          160,
          Math[p(398, "EhDk")](
            e[h(316, "U0ff")](
              e[h(321, "ASNU")](
                e[h(302, "d28t")](v[p(530, "^a6q")] * 1e3, 18),
                100,
              ),
              e[h(512, "vp0k")](e[p(458, "O(bC")](g.bs || 100, x), 100),
            ),
          ),
        ),
        k =
          e[h(475, "Y$*r")](g[h(373, "t%t&")], "2") &&
          e[p(349, "VSNN")](g[p(474, "MAej")], "18") &&
          (g[p(466, "#kY&") + "t"] === 2 ||
            (e[p(357, "U0ff")](g[p(521, "MAej") + "t"], 1) &&
              e[h(511, "@n@E")](l, d)) ||
            u),
        C = u
          ? 0
          : Math[h(285, "ATB7")](
              0,
              Math[p(360, "w*ud")](
                e[p(352, "mv4#")](
                  v[p(500, "0(PN")],
                  e[p(379, "1oWB")](
                    w[h(377, "#FS5") + "na"] *
                      v[h(401, "d28t") + p(280, "IUy4") + "t"],
                    100,
                  ),
                ),
              ),
            );
      return {
        s: g,
        lv: f,
        basic: u,
        converted: m,
        attack: k,
        logic: b,
        range: g[h(305, "0(PN")] || 112,
        mana: C,
        manaPerSecond: v[h(399, "^a6q") + p(527, "VJdo") + p(534, "s9E&")],
        channel:
          g[p(474, "MAej")] === "10" && v[h(361, "mv4#") + "ay"] > 2
            ? e[p(514, "vz$[")](v[h(402, "vp0k") + "ay"], 1e3)
            : 0,
        cast: y,
        cd: g.ci
          ? Math[h(456, "GDiU")](
              e[p(313, "hA)h")](e[p(422, "roI$")](g.ci, 1000), 18),
            )
          : y,
        delay: g.mw
          ? Math[p(330, "h)fZ")](
              e[p(356, "h)fZ")](
                e[h(297, "PG1u")](e[h(480, "w*ud")](g.mw, 1000), 18) * 100,
                x,
              ),
            )
          : Math[p(453, "^a6q")](e[p(340, "s9E&")](y, 0.5)),
        missiles: v[h(315, "IUy4") + p(279, "vp0k")],
        persist: v[h(492, "mv4#") + "st"],
        display: v[h(441, "HJtr") + "ay"],
        inner: g[p(529, "h)fZ")] > 0,
        mult: e[h(407, "#kY&")](1, e[h(419, "&dZ6")](0.1, r(d))),
      };
    },
  };
}
(function (i, n) {
  let t = xi,
    e = xi,
    o = i();
  for (;;)
    try {
      if (
        (parseInt(t(275, "dmch")) / 1) * (parseInt(e(238, "nZF6")) / 2) +
          parseInt(e(224, "$a!s")) / 3 +
          (-parseInt(e(207, "R1*D")) / 4) * (-parseInt(e(153, "cQNa")) / 5) +
          -parseInt(e(321, "I]AE")) / 6 +
          -parseInt(t(231, "vO&m")) / 7 +
          parseInt(e(346, "#UCi")) / 8 +
          (parseInt(t(338, "K^8z")) / 9) * (-parseInt(e(180, "x2FC")) / 10) ===
        n
      )
        break;
      o.push(o.shift());
    } catch {
      o.push(o.shift());
    }
})(yc, 555412);
var P8 = (i, n = 1) => {
  let t = xi,
    e = xi,
    o = {
      cyXzZ: function (r, l) {
        return r(l);
      },
      FdgYO: function (r, l) {
        return r(l);
      },
    },
    a = (r) => Math[t(193, "9Y*1")]((r || 0) / n);
  return {
    ...i,
    cast: a(i[t(235, "$a!s")]),
    delay: o[t(322, "Pch^")](a, i[e(347, "0*np")]),
    channel: o[t(316, "LL*d")](a, i[t(202, "kLmZ") + "el"]),
    cd: o[e(166, "fV)h")](a, i.cd),
  };
};
function R8(i, n) {
  let t = xi,
    e = xi,
    o = {};
  o[t(293, "R1*D")] = function (d, s) {
    return d > s;
  };
  o[e(230, ")o@I")] = function (d, s) {
    return d < s;
  };
  let a = o,
    r = i?.[e(177, "Pch^") + t(162, ")o@I")]?.[n] || 0,
    l = i?.[e(245, "V4i3") + "s"]?.[e(197, "0*np")](n) || 0;
  return a[t(339, "s29K")](r, 0) && a[t(279, "65LI")](r, l) ? r : 0;
}
function _8(i) {
  let n = xi,
    t = xi,
    e = {};
  e[n(156, "#UCi")] = function (r, l) {
    return r !== l;
  };
  let o = e,
    a = new Set();
  for (let [r, l] of Object[n(185, "2SS@") + "es"](i?.[t(254, "u][f")] || {}))
    for (let d of [
      l[n(239, "s29K")],
      l[n(301, "jFkM") + "w"],
      ...(l[n(337, "@V!v")] || []),
    ])
      d && o[t(163, "WXbg")](d, +r) && a[t(329, "$V1v")](d);
  return a;
}
function D8(i, n, t, e) {
  let o = xi,
    a = xi,
    r = {
      aaGYe: function (f, w, x) {
        return f(w, x);
      },
      TNbzS: function (f, w) {
        return f === w;
      },
      OQgFo: function (f, w) {
        return f(w);
      },
    };
  if (!i) return null;
  let l = i.s?.id ?? i.id,
    { logic, timing, missileWaits, ...h } = i,
    g = r[o(303, "fp%w")](P8, h, n),
    u = {
      ...g,
    };
  u[o(282, "cQNa")] = 0;
  let c = JSON[a(217, "fp%w") + a(173, "o]Nn")](u),
    m = e[o(306, "2SS@")](l);
  if (r[a(283, "Pch^")](m?.[a(178, "XN1S")], c)) {
    g[a(151, "M@@c")] = m[a(229, "I]AE")];
  } else {
    e[o(334, "fV)h")](l, {
      rest: c,
      delay: g[a(295, "u][f")],
    });
  }
  return {
    id: l,
    ...g,
    bar:
      !r[a(214, "UkVP")](t, l) &&
      !["3", "-1", "0"][o(161, "RlYT") + o(320, "$V1v")](
        String(i.s?.[a(188, "ra4t")]),
      ),
  };
}
function N2(i) {
  let n = xi,
    t = xi,
    e = {
      peunI: function (v, y) {
        return v === y;
      },
      yfMom: n(313, "9Y*1"),
      xHUWl: function (v, y) {
        return v !== y;
      },
      Tgaaz: function (v, y, k, C) {
        return v(y, k, C);
      },
      osCVy: function (v, y) {
        return v / y;
      },
      xMHmo: function (v, y) {
        return v > y;
      },
      JEijr: function (v, y) {
        return v - y;
      },
      edyDR: n(244, "Zj1s"),
      NYJMg: t(226, "#E^2"),
      rToHk: function (v, y) {
        return v * y;
      },
      sukhU: function (v, y) {
        return v * y;
      },
      QaNSd: function (v, y) {
        return v > y;
      },
      ZiqAq: function (v, y) {
        return v && y;
      },
      dQGUg: function (v, y) {
        return v(y);
      },
      sIZoc: function (v, y, k, C, T) {
        return v(y, k, C, T);
      },
      JafWk: function (v, y) {
        return v(y);
      },
    },
    o = new Map(i[t(209, "jFkM") + "g"]),
    a = null,
    r = null,
    l = "",
    d = new Map(),
    s = () => {
      let v = n,
        y = n;
      if (e[v(318, "HrWm")](e[v(287, "#UCi")], y(269, "KYeM"))) {
        let k =
            a?.[v(253, "irfu") + y(179, "Zj1s")]?.[v(237, "M@@c") + "t"] || [],
          C = JSON[y(297, "Pch^") + y(240, "K^8z")](k);
        if (e[v(336, "G77Z")](C, l)) {
          l = C;
          d = e[v(183, "))Lq")](
            I8,
            i[v(315, "BHyP")],
            i[v(261, "x2FC") + y(176, "UkVP")],
            k,
          );
        }
        return d;
      } else
        ((_0x399893 = _0x4e0d39),
          (_0xeab26a = _0x35670b(
            _0x359887[v(344, "K^8z")],
            _0x3d1b24[y(333, "^iD*") + y(211, "KYeM")],
            _0x3a560a,
          )));
    },
    proxy = new Proxy(i[t(218, "Zj1s")] || {}, {
      get: (v, y) => s()[n(233, "XN1S")](String(y)) ?? v[y],
    }),
    h = {
      get player() {
        return r;
      },
    };
  h[t(255, "KYeM") + t(308, "@V!v")] = i[t(198, "@V!v") + t(211, "KYeM")];
  h[n(196, "o]Nn") + n(317, "$V1v")] = proxy;
  h[n(270, "I]AE") + n(223, "vO&m")] = i[t(300, "))Lq")];
  h[n(349, "R1*D") + "DB"] = i[n(228, "UkVP") + "da"];
  h[t(272, "iiDw")] = () => a[n(271, "kLmZ")];
  let g = h,
    u = e[n(199, "fp%w")](L2, g),
    c = {
      get player() {
        return r;
      },
    };
  c[t(351, "R1*D") + "t"] = u;
  let m = c,
    f = {};
  f[n(241, "$V1v") + n(160, ")o@I") + "g"] = o;
  e[t(311, "(]!I")](
    calculateSkillTiming,
    m,
    f,
    1,
    () => a[t(168, "LL*d") + t(216, "cQNa")] || {},
  );
  let w = u[n(206, "#UCi") + t(266, "$V1v")];
  u[n(245, "V4i3") + t(175, "K^8z")] = (v, y, ...k) => {
    let C = t,
      T = n,
      $ = {
        PUuGy: function (M, E) {
          return e[xi(273, "Zj1s")](M, E);
        },
        VxzbF: function (M, E) {
          return e[xi(250, "KYeM")](M, E);
        },
        cYbXV: function (M, E) {
          return e[xi(256, "cQNa")](M, E);
        },
      };
    if (e[C(234, "V4i3")] !== e[C(204, "u][f")]) {
      let M = w(v, y || R8(r, v) || void 0, ...k);
      if (!M) return M;
      let E = a?.[C(292, "2gBS") + C(191, "irfu")] || {};
      if (M[C(219, "HrWm")] > 0 && E[C(286, "c(*j") + "ct"]) {
        M[C(304, "2SS@")] = Math[C(265, "]B7K")](
          0,
          M[T(277, "G77Z")] +
            Math[C(152, "iiDw")](
              e[T(259, "Tyl0")](M[T(288, "Pch^")], E[C(187, "))Lq") + "ct"]) /
                100,
            ),
        );
      }
      if (e[C(264, "d&]s")](E[T(201, "65LI")], 0)) {
        let S = e[T(342, "V4i3")](
          e[T(182, "LL*d")](E[C(257, ")o@I")], 1e3),
          18,
        );
        if (M.cd > 0) {
          M.cd = Math[C(258, "ra4t")](0, M.cd - S);
        }
        if (e[C(289, "o]Nn")](M[T(325, ")o@I") + T(262, "iiDw")], 0)) {
          M[C(186, "Tyl0") + T(172, "Tyl0")] = Math[T(299, "V4i3")](
            0,
            M[T(276, "@V!v") + T(309, "^iD*")] - S,
          );
        }
      }
      return M;
    } else {
      let M = $[C(181, "cQNa")](_0x3b83b5[T(307, "iiDw")] * 1e3, 18);
      if ($[C(268, "#UCi")](_0x47611d.cd, 0)) {
        _0x567492.cd = _0x29f2e8[C(323, "^iD*")](
          0,
          $[T(251, "Tyl0")](_0x373db2.cd, M),
        );
      }
      if ($[C(327, "kLmZ")](_0x59793e[T(227, "x2FC") + T(154, "$V1v")], 0)) {
        _0x366631[C(326, "u][f") + C(155, "c(*j")] = _0x5614b6[T(330, "@V!v")](
          0,
          $[T(331, "WXbg")](_0x4fbc42[C(348, "]B7K") + C(247, "65LI")], M),
        );
      }
    }
  };
  let x = e[t(205, "c(*j")](_8, i[n(300, "))Lq")]),
    b = new Map();
  return {
    combat: u,
    list(v) {
      let y = n,
        k = n,
        C = {
          wofNE: function (M, E) {
            return e[xi(158, "s29K")](M, E);
          },
        };
      a = v;
      r = {
        ...v[y(263, "0*np") + "r"],
        skills: new Map(v[y(290, "nZF6") + "r"][y(190, "XN1S") + "s"]),
      };
      let T = [
          ...new Set([
            u[y(184, "LL*d") + y(194, "^iD*") + "Id"](),
            ...r[k(232, "u][f") + "s"][k(243, "9Y*1")](),
          ]),
        ],
        $ = v[k(310, "M@@c") + y(246, "2gBS")] || {};
      return T[k(281, "cQNa")]((M) => {
        let E = y,
          S = y,
          P = D8(
            u[E(232, "u][f") + S(225, "65LI")](M),
            v[E(335, "2gBS") + S(302, "s29K")] || 1,
            (q) => x[S(298, "jFkM")](q),
            b,
          );
        return C[E(285, "o]Nn")](P, {
          ...P,
          ...$[M],
        });
      })[k(260, "0*np") + "r"](Boolean);
    },
  };
}
var W8 = (i, n, t) => (n + (((((100 + t) * i) | 0) / 100) | 0)) | 0;
function I8(i, n, t) {
  let e = xi,
    o = xi,
    a = {
      qNnSp: function (l, d, s, p, h) {
        return l(d, s, p, h);
      },
      BRyRQ: function (l, d) {
        return l === d;
      },
      PxXQc: e(249, "d&]s"),
      qPLYH: e(159, "XN1S"),
      CrnDH: e(305, "(]!I"),
      iFfDV: o(343, "iiDw"),
      gDuQm: e(192, "iiDw"),
      EwSdk: function (l, d) {
        return l(d);
      },
    },
    r = new Map();
  for (let [l, d, s, p] of t)
    if (a[e(213, "0*np")](a[e(324, "Zj1s")], e(248, "c(*j"))) {
      let h = r[e(208, "nZF6")](String(l)) || i?.[l];
      if (!h) continue;
      let g = Math[o(345, "(]!I")](
          20,
          +n?.[e(167, "65LI")](+l)?.[e(299, "V4i3")] || 0,
        ),
        u = {
          ...h,
        },
        c = u;
      for (let m of [a[e(350, "d&]s")], a[e(171, "WXbg")], "ms"])
        if (a[e(267, "dmch")] !== a[e(200, "u][f")]) {
          if (!Array[o(195, "c(*j") + "ay"](c[m])) continue;
          let f = {};
          f[o(278, "K^8z") + "h"] = g;
          c[m] = c[m][e(341, "2SS@")]((w) =>
            w && w[0] === d && w[1]?.[o(296, "M@@c") + "h"]
              ? [
                  w[0],
                  Array[e(252, "c(*j")](f, (x, b) => [
                    b + 1,
                    W8(
                      Math[o(291, "Pch^")](evaluateSkillCurve(w[1], b + 1)),
                      s,
                      p,
                    ),
                  ]),
                ]
              : w,
          );
        } else {
          _0x4cda63 = _0x1f9f13;
          _0x59fbff = {
            ..._0x1e96b0[o(332, "u][f") + "r"],
            skills: new _0x59f27c(
              _0x55cbee[o(274, "2SS@") + "r"][o(169, "HrWm") + "s"],
            ),
          };
          let f = [
              ...new _0x367b43([
                _0x4bf835[o(170, "RlYT") + o(194, "^iD*") + "Id"](),
                ..._0x268612[e(328, "jFkM") + "s"][o(189, "M@@c")](),
              ]),
            ],
            w = _0x4cdeaf[e(232, "u][f") + o(212, "9Y*1")] || {};
          return f[e(312, "$V1v")]((x) => {
            let b = e,
              v = o,
              y = a[b(222, "BHyP")](
                _0x38f8a1,
                _0x1a826a[v(280, "9Y*1") + b(220, "#UCi")](x),
                _0x4448bf[v(157, "nZF6") + v(319, "M@@c")] || 1,
                (k) => _0x14cf79[v(203, "LL*d")](k),
                _0x11f9e1,
              );
            return (
              y && {
                ...y,
                ...w[x],
              }
            );
          })[o(174, "V4i3") + "r"](_0x20af11);
        }
      r[o(236, "Zj1s")](a[o(352, "))Lq")](String, l), c);
    } else return _0x399a42;
  return r;
}
function xi(i, n) {
  let t = yc();
  xi = function (e, o) {
    e = e - 151;
    let a = t[e];
    if (xi.JYqVcM === void 0) {
      var r = function (h) {
        let g =
            "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=",
          u = "",
          c = "";
        for (
          let m = 0, f, w, x = 0;
          (w = h.charAt(x++));
          ~w && ((f = m % 4 ? f * 64 + w : w), m++ % 4)
            ? (u += String.fromCharCode(255 & (f >> ((-2 * m) & 6))))
            : 0
        )
          w = g.indexOf(w);
        for (let m = 0, f = u.length; m < f; m++)
          c += "%" + ("00" + u.charCodeAt(m).toString(16)).slice(-2);
        return decodeURIComponent(c);
      };
      let p = function (h, g) {
        let u = [],
          c = 0,
          m,
          f = "";
        h = r(h);
        let w;
        for (w = 0; w < 256; w++) u[w] = w;
        for (w = 0; w < 256; w++)
          ((c = (c + u[w] + g.charCodeAt(w % g.length)) % 256),
            (m = u[w]),
            (u[w] = u[c]),
            (u[c] = m));
        w = 0;
        c = 0;
        for (let x = 0; x < h.length; x++)
          ((w = (w + 1) % 256),
            (c = (c + u[w]) % 256),
            (m = u[w]),
            (u[w] = u[c]),
            (u[c] = m),
            (f += String.fromCharCode(
              h.charCodeAt(x) ^ u[(u[w] + u[c]) % 256],
            )));
        return f;
      };
      xi.ehpyZZ = p;
      i = arguments;
      xi.JYqVcM = true;
    }
    let l = t[0],
      d = e + l,
      s = i[d];
    if (s) {
      a = s;
    } else {
      if (xi.UVFBTb === void 0) {
        xi.UVFBTb = true;
      }
      a = xi.ehpyZZ(a, o);
      i[d] = a;
    }
    return a;
  };
  return xi(i, n);
}
function yc() {
  let i = [
    "W7PclW",
    "es3dPGG",
    "W7GmW6ldVg4",
    "WQzDW5hdQq",
    "WQ3dVSkFaXi",
    "buldMYy",
    "W5rVW6Or",
    "d0BdGq",
    "W7yKzmoQdW",
    "cqBcN8oosW",
    "fSo+W4a",
    "W5DtWOuwWPm",
    "W4rjW4mkW4u",
    "nNFcTa",
    "WRNcHH1YW58",
    "W5GTp8kxnmoSiIK",
    "W6GbnCkzW7K",
    "WPz9W57cIei",
    "f3NcOWmz",
    "W6BdOL7cHc4",
    "W5rDWOKE",
    "p3pcTW",
    "WRVdUYJcGCoLwCkBWOjLW500FmoH",
    "l8kfqCoqW7C",
    "dCo+W5q",
    "WRtdPbzmjG",
    "ArrxWRqr",
    "waldKNJdLa",
    "WQNcH3dcGI4",
    "W60iW6FdVg0",
    "oNlcOa",
    "maBcHq",
    "sWlcS8olW44",
    "qqddH2tdGW",
    "e8o0W4vLea",
    "n00v",
    "WPZcObRcNIO",
    "kSk1WOJcR8kR",
    "lHlcNW",
    "kSkYbmkNE8kgwSot",
    "WRnFW4FdI8oU",
    "WRhcVIxdLCoynCobpWvN",
    "buldHq",
    "W7Hqfmk6WOq",
    "W7WYxSoDaq",
    "DmoQdmk5qG",
    "W5PHW6e",
    "k8oXm8kRu07cMCoZAsq",
    "pqNdNJZcHW",
    "W77cG8kHW4/cGG",
    "CtJdKq3cVq",
    "CalcGmk1FW",
    "DYBdIqBcRa",
    "md/dHr9b",
    "W4bDWOaBWOy",
    "W6eYuSoXga",
    "WPddUCksdSoAW6jega",
    "lxFcQa",
    "W6nzsa",
    "tmkpzmoXvG",
    "nCozl8k/W5e",
    "WOXrW4xdJmoq",
    "AsnWW4m",
    "vbnoWRGn",
    "W6NdO3BcJ8oB",
    "vqLg",
    "EX3cSSo5W7O",
    "umkuWOxdHCo5WOGbhwpdPmkMW75D",
    "EHSFWRymmbBdNfu2sK8",
    "aKWgWPL0",
    "WP/cP8ot",
    "WOzVW6/cNNq",
    "W6xdRelcHGS",
    "W6ldRgBcISon",
    "AYNcV8oxW5a",
    "p0Xc",
    "W77dMajQ",
    "W7fko8kyWPG",
    "uCoRdCk/",
    "cSoThCkxW74",
    "p8kxCmogW4e",
    "EsDWW5i",
    "WQxdQdPVnG",
    "W7xdMSkRpYvaoCkkCghcS8khjG",
    "W7BcNmkceCox",
    "WOzXW63cMK0",
    "is/dTXPq",
    "WPDLW7xcM3S",
    "du3dGtv7",
    "ienAW6Ph",
    "gcNdUbP6",
    "sYVcGSkF",
    "W49DWPuj",
    "EcLQW4RdRG",
    "bSoWW5X3W4a",
    "W4uhv8oQkW",
    "WOZcKYbyW5K",
    "m8o0W4vLea",
    "W7XlzqBdHW",
    "W6RdMG1/W74",
    "pGNdHG",
    "lGZcLmooqG",
    "WQJdJSkFdXa",
    "vIJdK0ZdIW",
    "WPVcPSoKW6RcLG",
    "WPZcL2VcJGy",
    "WP1LW7u",
    "FZxdRfddGq",
    "W59zqIpdNG",
    "BmkIBSo3wa",
    "jNdcLvpdTsXGfCkQWQBcUN8",
    "nCoDnG",
    "W6OkW6pdUw8",
    "mgVdV8oFd8o2WOxdImoouuFcLSkO",
    "WQnEw8o+tq",
    "WRVcHcfeW5W",
    "gZ7dIW/cRW",
    "eCoDgmk9W7q",
    "WQD3smoOixazyq",
    "W6FcVCkdjmoD",
    "WR/dQ8kQmXK",
    "WOJdSYL0jG",
    "W7VdPKxcIW",
    "vSkNyCo0",
    "W4NdUeBdJeevW6tcJmkrlv0L",
    "W7uGpmkJW6O",
    "j8oaW4ZcHq",
    "DSoCDCk0lqPVdtNdLYLTWQm",
    "WRhcRmobW7a",
    "W6FdMa7dNmkE",
    "WQJcHCoQA2i",
    "p8oOg8kEW7u",
    "W67cP3FdK8kK",
    "sGnqWOaV",
    "umktWO3dJ8o1WOHqhNFdHCk5W7u",
    "qGFdJ3hdIG",
    "BcD3",
    "W7jhlSkOWQ8",
    "jSkmp8oZ",
    "WPFdUtO",
    "W4vCWOypWOW",
    "y8klCSoSW7tcKmkaWRBcG3a",
    "WRHDW4ZdUq",
    "F8oSdCkP",
    "kh3cRqyw",
    "W4modmkJht3dQWSWW6hcG8kTWRe",
    "WPxcMsXf",
    "WP7dTHLvaG",
    "W6ripSkaWPe",
    "WR7cUqpcIrG",
    "WO7cO8ol",
    "W5HmzGZdLa",
    "tcBcJSkuvG",
    "WO9YCCo/rW",
    "kNrmW5DJ",
    "W7nksXK",
    "nmoVW4fPW58",
    "vqNdLG",
    "WOruumo+ra",
    "W6ZcJmkEpmoC",
    "yX5GWQqx",
    "uJpcIG",
    "o3LbW4DE",
    "pWxdNINcMW",
    "WRlcGmo3yNW",
    "W6mHsW",
    "kqddKYtcMW",
    "Er/cHmkbwa",
    "W7RcJmkT",
    "eNJcOGu",
    "W7HVW6b+WR8",
    "sCkXFCo5CG",
    "WRbfCCowsG",
    "W7NcQxldNSkX",
    "WOZcI2VcLbS",
    "W6y0rSoRca",
    "WOVdRW1lpa",
    "ge/dLd53",
    "WQiCWR9PWO3cHCoxamky",
    "naNcICohxa",
    "p8kCWRpcMq",
    "DmoGbCk3vq",
    "WRlcU8ouW47cRG",
    "WO3cLZXAW5e",
    "W4VcQmkh",
    "W4lcRmkBn8ox",
    "gmkYE8oqW74",
    "W4e8WRldGN/dMeOafbi",
    "W67dNGjDW5C",
    "W7HzsHxdPq",
    "zSkVsSo0wq",
    "iCkDD8ol",
    "W4JdKcPaW7y",
    "iSoui8kJW6C",
    "kSkqDSofW58",
    "WOJcQH7cLXu",
    "Cs7dLYlcGG",
    "WRDBA8kJW77cLYRcGgK",
    "vqNdINZdNW",
    "W4HDWOiDWOS",
    "p8kiA8odW4m",
    "W7ycW70",
  ];
  yc = function () {
    return i;
  };
  return yc();
}
var F8 = "Trạng thái phi chiến đấu không thể thi triển võ công hào quang.";
var O8 = "Võ công này không thể sử dụng tại đây!";
function ax(i, n, t) {
  return !i?.player ||
    Number(i.player.fight) ||
    !Array.isArray(i.cityCast) ||
    i.cityCast.includes(+n)
    ? ""
    : String(t?.type) === "15"
      ? F8
      : O8;
}
var j2 = {
  mons: ["Hổ"],
  spots: {
    204: [1755, 3309],
  },
};
var E2 = {
  mons: ["Quan sứ"],
  spots: {
    202: [1398, 2888],
  },
};
var z8 = {
  mons: ["Tống quân tử sĩ"],
  spots: {
    604: [1385, 2719],
  },
};
var vc = {
  npc: "Phiêu kỵ tướng quân Quách Quân Bằng",
  map: 400,
};
var Mr = {
  npc: "Mộc Quế Anh",
  map: 219,
};
var Ga = (i, n, t) => [
  2,
  1,
  i,
  n,
  {
    hunt: t,
  },
];
var Oe = (i, n, t, e, o = {}) => ({
  t: 1401,
  v: i,
  npc: n,
  map: t,
  tip: e,
  ...o,
});
export { Oe, Ga, j2, E2, z8, Mr, vc, ax, N2 };
