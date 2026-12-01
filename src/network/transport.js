/*! Copyright (c) VoLam2US. All rights reserved. */
// Recovered from the public release. Descriptive names inferred; see evidence/recovery.json.
import { decodeMessagePack, encodeMessagePack } from "./messagepack.js";
function websocketOrigins(origin, pageLocation = location) {
  let t = `${pageLocation.protocol === "https:" ? "wss" : "ws"}://${pageLocation.host}`;
  try {
    let e = new URL(origin);
    return !["ws:", "wss:"].includes(e.protocol) ||
      (pageLocation.protocol === "https:" && e.protocol !== "wss:") ||
      e.username ||
      e.password ||
      e.search ||
      e.hash ||
      e.pathname !== "/"
      ? [t]
      : [...new Set([e.origin, t])];
  } catch {
    return [t];
  }
}
var GameTransport = class {
  constructor({ onState, onPing, onOpen, onClose }) {
    Object.assign(this, {
      onState,
      onPing,
      onOpen,
      onClose,
    });
    this.ws = null;
    this.ready = false;
    this.pending = new Map();
    this.retry = 0;
    this.timer = null;
    this.lastMessage = 0;
    this.stopped = true;
    this.hidden = false;
  }
  start(parameters) {
    this.params = parameters;
    this.relayFailures = 0;
    this.relayRetryAt = 0;
    this.stopped = false;
    this.connect();
  }
  stop() {
    this.stopped = true;
    clearTimeout(this.timer);
    this.drop();
  }
  connect() {
    clearTimeout(this.timer);
    this.timer = null;
    if (this.stopped || this.ws || typeof WebSocket === "undefined") return;
    let { csrf, since, wsOrigin } = this.params(),
      o = websocketOrigins(wsOrigin),
      a = o.length > 1 && performance.now() < this.relayRetryAt ? o[1] : o[0],
      r = () => {
        if (o.length > 1 && a === o[0] && ++this.relayFailures >= 2) {
          this.relayRetryAt = performance.now() + 3e4;
        }
      },
      l = "";
    try {
      l = sessionStorage.getItem("jx2_tab") || "";
    } catch {}
    let d = `${a}/api/ws?tab=${l}&csrf=${encodeURIComponent(csrf || "")}&since=${encodeURIComponent(since || "")}&d=${this.skillCalc ? 3 : 2}&k=2`,
      s;
    try {
      s = new WebSocket(d);
    } catch {
      r();
      this.schedule();
      return;
    }
    s.binaryType = "arraybuffer";
    this.binary = false;
    this.ws = s;
    let p = () => {
        clearTimeout(h);
        if (s === this.ws) {
          r();
          this.drop();
          this.schedule();
        }
      },
      h = setTimeout(p, 6e3);
    s.onopen = () => {
      clearTimeout(h);
      if (s === this.ws) {
        this.ready = true;
        this.retry = 0;
        this.pings = 0;
        this.lastMessage = performance.now();
        if (this.hidden) {
          this.post({
            hidden: true,
          });
        }
        this.onOpen?.();
      }
    };
    s.onmessage = (g) => {
      if (s !== this.ws) return;
      this.lastMessage = performance.now();
      let u;
      try {
        if (g.data instanceof ArrayBuffer) {
          this.binary = true;
          u = decodeMessagePack(g.data);
        } else {
          u = JSON.parse(g.data);
        }
      } catch {
        return;
      }
      if (a === o[0]) {
        this.relayFailures = 0;
        this.relayRetryAt = 0;
      }
      if (u.pong !== void 0) {
        this.onPing?.(performance.now() - u.pong);
        return;
      }
      if (u.r !== void 0) {
        let c = this.pending.get(u.r);
        if (!c) {
          if (u.state) {
            this.onState?.(u.state);
          }
          return;
        }
        this.pending.delete(u.r);
        clearTimeout(c.timer);
        if (u.error) {
          c.reject(new Error(u.error));
        } else {
          c.resolve(u);
        }
        return;
      }
      this.onState?.(u);
    };
    s.onclose = s.onerror = p;
  }
  schedule() {
    if (!(this.stopped || this.timer)) {
      this.timer = setTimeout(
        () => this.connect(),
        Math.min(5e3, 500 * 2 ** this.retry++),
      );
    }
  }
  drop() {
    let n = this.ws,
      ready = this.ready;
    this.ws = null;
    this.ready = false;
    if (n) {
      n.onopen = n.onmessage = n.onclose = n.onerror = null;
      try {
        n.close();
      } catch {}
    }
    for (let e of this.pending.values())
      (clearTimeout(e.timer), e.reject(new Error("Mất kết nối server")));
    this.pending.clear();
    if (ready) {
      this.onClose?.();
    }
  }
  check() {
    if (
      this.ready &&
      !this.hidden &&
      performance.now() - this.lastMessage > 3e3
    ) {
      this.drop();
      this.schedule();
    }
    if (
      this.ready &&
      performance.now() - (this.pingAt || 0) >
        ((this.pings || 0) < 5 ? 500 : 2e3)
    ) {
      this.pingAt = performance.now();
      this.pings = (this.pings || 0) + 1;
      this.post({
        ping: this.pingAt,
      });
    }
  }
  setHidden(hidden) {
    this.hidden = hidden;
    if (!hidden) {
      this.lastMessage = performance.now();
    }
    if (this.ready) {
      this.post({
        hidden,
      });
    }
  }
  get open() {
    return this.ready && this.ws?.readyState === 1;
  }
  post(message) {
    if (this.ws?.readyState !== 1) return false;
    try {
      this.ws.send(
        this.binary ? encodeMessagePack(message) : JSON.stringify(message),
      );
      return true;
    } catch {
      return false;
    }
  }
  command(command) {
    return new Promise((t, e) => {
      let o = setTimeout(() => {
        this.pending.delete(command.id);
        e(new Error("Máy chủ không trả lời"));
      }, 1e4);
      this.pending.set(command.id, {
        resolve: t,
        reject: e,
        timer: o,
      });
      if (!this.post(command)) {
        this.pending.delete(command.id);
        clearTimeout(o);
        e(new Error("Mất kết nối server"));
      }
    });
  }
};
export { websocketOrigins, GameTransport };
