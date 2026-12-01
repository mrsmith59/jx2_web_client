function installQuietDomUpdates(i = globalThis) {
  let n = i.Node?.prototype;
  if (!n || i.__quietDom) return;
  i.__quietDom = true;
  let t = Object.getOwnPropertyDescriptor(n, "textContent");
  if (t?.set) {
    Object.defineProperty(n, "textContent", {
      ...t,
      set(o) {
        let a = o == null ? "" : String(o);
        if (this.nodeType === 1 || this.nodeType === 11) {
          let firstChild = this.firstChild;
          if (
            firstChild
              ? firstChild === this.lastChild &&
                firstChild.nodeType === 3 &&
                firstChild.data === a
              : a === ""
          )
            return;
        } else if (this.nodeType === 3 && this.data === a) return;
        t.set.call(this, o);
      },
    });
  }
  let e = (o, a, r) => {
    let l = o && Object.getOwnPropertyDescriptor(o, a);
    if (l?.set && l.get) {
      Object.defineProperty(o, a, {
        ...l,
        set(d) {
          if (l.get.call(this) !== r(d)) {
            l.set.call(this, d);
          }
        },
      });
    }
  };
  e(i.HTMLElement?.prototype, "hidden", (o) => (o === "until-found" ? o : !!o));
  for (let o of [
    "HTMLButtonElement",
    "HTMLInputElement",
    "HTMLSelectElement",
    "HTMLTextAreaElement",
    "HTMLFieldSetElement",
    "HTMLOptionElement",
  ])
    e(i[o]?.prototype, "disabled", Boolean);
}
export { installQuietDomUpdates };
