function createWakeLock({
  document: i = globalThis.document,
  navigator: n = globalThis.navigator,
  window: t = globalThis.window,
} = {}) {
  let e = false,
    o = false,
    a = false,
    r = false,
    l = null,
    d = !!(i && t && typeof n?.wakeLock?.request == "function"),
    s = () => e && !o && !a && i.visibilityState === "visible",
    p = async (m) => {
      try {
        await m?.release();
      } catch {}
    };
  async function h() {
    if (d) {
      if (!s()) {
        let m = l;
        l = null;
        await p(m);
        return;
      }
      if (l?.released) {
        l = null;
      }
      if (!(l || r)) {
        r = true;
        try {
          let m = await n.wakeLock.request("screen");
          if (!s()) {
            await p(m);
            return;
          }
          l = m;
          m.addEventListener(
            "release",
            () => {
              if (l === m) {
                l = null;
              }
            },
            {
              once: true,
            },
          );
        } catch {
        } finally {
          r = false;
        }
      }
    }
  }
  let g = () => {
      o = true;
      h();
    },
    u = () => {
      o = false;
      h();
    },
    c = () => {
      h();
    };
  if (d) {
    i.addEventListener("visibilitychange", c);
    i.addEventListener("pointerdown", c, {
      passive: true,
    });
    i.addEventListener("keydown", c);
    t.addEventListener("focus", c);
    t.addEventListener("pagehide", g);
    t.addEventListener("pageshow", u);
  }
  return {
    supported: d,
    setEnabled(m) {
      e = !!m;
      return h();
    },
    async destroy() {
      a = true;
      if (d) {
        i.removeEventListener("visibilitychange", c);
        i.removeEventListener("pointerdown", c);
        i.removeEventListener("keydown", c);
        t.removeEventListener("focus", c);
        t.removeEventListener("pagehide", g);
        t.removeEventListener("pageshow", u);
      }
      await h();
    },
  };
}
export { createWakeLock };
