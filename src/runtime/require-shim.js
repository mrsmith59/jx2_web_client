/*! Copyright (c) VoLam2US. All rights reserved. */
// Recovered from the public release. Descriptive names inferred; see evidence/recovery.json.
/*! Copyright (c) VoLam2US. All rights reserved. */
var d = ((a) =>
  typeof require !== "undefined"
    ? require
    : typeof Proxy !== "undefined"
      ? new Proxy(a, {
          get: (b, c) => (typeof require !== "undefined" ? require : b)[c],
        })
      : a)(function (a) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + a + '" is not supported');
});
export { d };
