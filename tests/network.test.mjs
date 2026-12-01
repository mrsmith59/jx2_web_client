import test from "node:test";
import assert from "node:assert/strict";
import {
  encodeMessagePack,
  decodeMessagePack,
} from "../src/network/messagepack.js";
import {
  mergeEntityDelta,
  mergeTupleDelta,
} from "../src/network/state-delta.js";
import { websocketOrigins, GameTransport } from "../src/network/transport.js";

test("MessagePack uses the upstream wire format for JSON and binary", () => {
  const vectors = [
    [null, [0xc0]],
    [false, [0xc2]],
    [true, [0xc3]],
    [127, [127]],
    [128, [0xcc, 128]],
    [-1, [255]],
    [-33, [0xd0, 223]],
    ["abc", [0xa3, 97, 98, 99]],
    [
      [1, 2],
      [0x92, 1, 2],
    ],
    [{ a: 1 }, [0x81, 0xa1, 97, 1]],
    [new Uint8Array([0, 255]), [0xc4, 2, 0, 255]],
  ];
  for (const [value, bytes] of vectors) {
    assert.deepEqual([...encodeMessagePack(value)], bytes);
    assert.deepEqual(decodeMessagePack(new Uint8Array(bytes)), value);
  }
  const state = {
    r: 27,
    state: {
      players: [{ id: 1, name: "Hiệp Khách", x: 1000, y: -320, alive: true }],
      inventory: [],
      mana: 0.25,
    },
  };
  assert.deepEqual(decodeMessagePack(encodeMessagePack(state)), state);
  for (const size of [256, 65536]) {
    const data = "a".repeat(size);
    assert.equal(decodeMessagePack(encodeMessagePack(data)), data);
  }
});
test("Entity and tuple deltas preserve existing state, add and remove records", () => {
  const previous = [
    { id: 1, x: 3, y: 5 },
    { id: 2, x: 10 },
  ];
  assert.deepEqual(
    mergeEntityDelta(
      previous,
      {
        u: [
          { id: 1, x: 4 },
          { id: 3, x: 7 },
        ],
        rm: [2],
      },
      "id",
    ),
    [
      { id: 1, x: 4, y: 5 },
      { id: 3, x: 7 },
    ],
  );
  assert.deepEqual(previous, [
    { id: 1, x: 3, y: 5 },
    { id: 2, x: 10 },
  ]);
  assert.deepEqual(
    mergeTupleDelta(
      [
        [1, "old"],
        [2, "gone"],
      ],
      {
        u: [
          [1, "new"],
          [3, "add"],
        ],
        rm: [2],
      },
    ),
    [
      [1, "new"],
      [3, "add"],
    ],
  );
});
test("WebSocket relay validation keeps the native secure fallback", () => {
  const location = { protocol: "https:", host: "webgame.volam2us.com" };
  assert.deepEqual(websocketOrigins("wss://relay.example", location), [
    "wss://relay.example",
    "wss://webgame.volam2us.com",
  ]);
  for (const bad of [
    "ws://relay.example",
    "https://relay.example",
    "wss://relay.example/x",
    "wss://user:pass@relay.example",
    "wss://relay.example/?x=1",
  ])
    assert.deepEqual(websocketOrigins(bad, location), [
      "wss://webgame.volam2us.com",
    ]);
});
test("Transport handles upstream MessagePack state and command correlation", async () => {
  const received = [];
  const transport = new GameTransport({ onState: (s) => received.push(s) });
  let sent;
  transport.ws = { readyState: 1, send: (data) => (sent = data) };
  transport.binary = true;
  const pending = transport.command({ id: 123, action: "move", x: 4, y: 5 });
  assert.deepEqual(decodeMessagePack(sent), {
    id: 123,
    action: "move",
    x: 4,
    y: 5,
  });
  const request = transport.pending.get(123);
  clearTimeout(request.timer);
  request.resolve({ r: 123, ok: true });
  transport.pending.delete(123);
  assert.deepEqual(await pending, { r: 123, ok: true });
});
