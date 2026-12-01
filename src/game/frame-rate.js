/*! Copyright (c) VoLam2US. All rights reserved. */
// Recovered from the public release. Descriptive names inferred; see evidence/recovery.json.
var FrameRateLimiter = class {
  constructor(fps = 60) {
    this.interval = 1e3 / fps;
    this.reset();
  }
  reset() {
    this.next = null;
    this.sampleStart = null;
    this.frames = 0;
  }
  shouldRender(next, hidden = false) {
    return hidden
      ? (this.reset(), false)
      : this.next !== null && next + Math.min(4, this.interval / 4) < this.next
        ? false
        : ((this.next === null || next - this.next > this.interval * 2) &&
            (this.next = next),
          (this.next += this.interval),
          true);
  }
  record(sampleStart) {
    if (this.sampleStart === null)
      return ((this.sampleStart = sampleStart), null);
    this.frames++;
    let t = sampleStart - this.sampleStart;
    if (t < 1e3) return null;
    let e = (this.frames * 1e3) / t;
    this.sampleStart = sampleStart;
    this.frames = 0;
    return e;
  }
};
export { FrameRateLimiter };
