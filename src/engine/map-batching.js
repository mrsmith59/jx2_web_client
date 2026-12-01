import { $o, g5 } from "/src/engine/texture-frames.js";
import { Ag } from "/src/engine/astc-textures.js";
function createMapBatchRenderer(
  i,
  {
    BufferGeometry,
    BufferAttribute,
    Mesh,
    MeshBasicMaterial,
    Texture,
    DoubleSide,
  },
) {
  if (!i || i.prototype.batched) return false;
  try {
    if (globalThis.localStorage?.getItem("jx2web.nobatch") === "1")
      return false;
  } catch {}
  let prototype = i.prototype,
    { build, drop, tick, dispose } = prototype,
    texture = new Texture(),
    c = (y) =>
      (y.batching ||= {
        groups: new Map(),
        chunks: new Map(),
        dirty: new Set(),
        all: new Set(),
      });
  function m(y) {
    let meshBasicMaterial = new MeshBasicMaterial(
      y === "o"
        ? {
            map: texture,
            alphaTest: 0.02,
            transparent: true,
            depthWrite: true,
            side: DoubleSide,
          }
        : {
            map: texture,
            transparent: true,
            depthWrite: false,
            depthTest: true,
            side: DoubleSide,
          },
    );
    meshBasicMaterial.customProgramCacheKey = () => "jx2-map-batch";
    meshBasicMaterial.userData.rdy = new Float32Array($o);
    meshBasicMaterial.onBeforeCompile = (T) => {
      meshBasicMaterial.userData.shader = T;
      let M = `attribute float aTex;
varying float vTex;
`;
      T.vertexShader =
        M +
        T.vertexShader.replace(
          "#include <uv_vertex>",
          "#include <uv_vertex>\n\tvTex = aTex;",
        );
      let E =
        `varying float vTex;
uniform float uRdy[` +
        $o +
        "];\n";
      for (let P = 1; P < $o; P++)
        ((E +=
          "uniform sampler2D map" +
          P +
          `;
`),
          (T.uniforms["map" + P] = {
            value: null,
          }));
      T.uniforms.uRdy = {
        value: meshBasicMaterial.userData.rdy,
      };
      let S =
        "float sl = floor(vTex + 0.5);\n\tvec4 sampledDiffuseColor = vec4(0.0);\n\tfloat rdy = 0.0;\n";
      for (let P = 0; P < $o; P++)
        S +=
          "\t" +
          (P ? "else " : "") +
          "if (sl < " +
          P +
          ".5) { sampledDiffuseColor = textureLod(" +
          (P ? "map" + P : "map") +
          ", vMapUv, 0.0); rdy = uRdy[" +
          P +
          "]; }\n";
      S +=
        "\tsampledDiffuseColor.a *= rdy;\n\tdiffuseColor *= sampledDiffuseColor;";
      T.fragmentShader =
        E + T.fragmentShader.replace("#include <map_fragment>", S);
    };
    return meshBasicMaterial;
  }
  function f(y, k, C, T) {
    for (let E of C.batches) if (E.slots.includes(T)) return E;
    for (let E of C.batches)
      if (E.slots.includes(null) || E.slots.length < $o) return E;
    let M = {
      group: C,
      slots: [],
      refs: new Map(),
      chunks: new Set(),
      geometry: null,
      mat: m(C.kind),
      mesh: null,
      quads: 0,
    };
    M.mesh = new Mesh(new BufferGeometry(), M.mat);
    M.mesh.renderOrder = C.ro;
    M.mesh.frustumCulled = false;
    M.mesh.visible = false;
    M.mesh.matrixAutoUpdate = false;
    M.mesh.updateMatrix();
    y.group.add(M.mesh);
    C.batches.push(M);
    k.all.add(M);
    return M;
  }
  function w(y, k, C, T) {
    let M = T.kind + T.ro,
      E = k.groups.get(M);
    if (!E) {
      k.groups.set(
        M,
        (E = {
          kind: T.kind,
          ro: T.ro,
          batches: [],
        }),
      );
    }
    let S = f(y, k, E, T.tex),
      P = S.slots.indexOf(T.tex);
    if (P < 0) {
      P = S.slots.indexOf(null);
      if (P < 0) {
        P = S.slots.length;
      }
      S.slots[P] = T.tex;
    }
    T.batch = S;
    T.slot = P;
    S.refs.set(T.tex, (S.refs.get(T.tex) || 0) + 1);
    S.chunks.add(T);
    S.quads += T.n;
    k.dirty.add(S);
    (k.chunks.get(C) || k.chunks.set(C, []).get(C)).push(T);
  }
  function x(y, k) {
    let batching = y.batching,
      $ = batching?.chunks.get(k);
    if ($) {
      batching.chunks.delete(k);
      for (let M of $) {
        let batch = M.batch;
        batch.chunks.delete(M);
        batch.quads -= M.n;
        let S = (batch.refs.get(M.tex) || 1) - 1;
        if (S <= 0) {
          batch.refs.delete(M.tex);
          let P = batch.slots.indexOf(M.tex);
          if (P >= 0) {
            batch.slots[P] = null;
          }
        } else batch.refs.set(M.tex, S);
        batching.dirty.add(batch);
      }
    }
  }
  function b(y) {
    let geometry = y.mesh.geometry;
    if (!y.quads) {
      y.mesh.visible = false;
      y.mesh.geometry = new BufferGeometry();
      geometry.dispose();
      return;
    }
    let T = new Float32Array(y.quads * 12),
      $ = new Float32Array(y.quads * 8),
      M = new Float32Array(y.quads * 4),
      E = new Uint32Array(y.quads * 6),
      S = 0;
    for (let q of y.chunks)
      (T.set(q.pos, S * 12),
        $.set(q.uv, S * 8),
        M.fill(q.slot, S * 4, (S + q.n) * 4),
        (S += q.n));
    for (let q = 0, N = 0; q < y.quads; q++, N += 4)
      E.set([N, N + 1, N + 2, N, N + 2, N + 3], q * 6);
    let bufferGeometry = new BufferGeometry();
    bufferGeometry.setAttribute("position", new BufferAttribute(T, 3));
    bufferGeometry.setAttribute("uv", new BufferAttribute($, 2));
    bufferGeometry.setAttribute("aTex", new BufferAttribute(M, 1));
    bufferGeometry.setIndex(new BufferAttribute(E, 1));
    y.mesh.geometry = bufferGeometry;
    y.mesh.visible = true;
    geometry.dispose();
  }
  function v(y) {
    let C = y.mat,
      T = C.userData.rdy,
      shader = C.userData.shader;
    for (let M = 0; M < $o; M++) {
      let E = y.slots[M] || null;
      if (E && Ag && E.userData?.gpu !== true) {
        E = null;
      }
      T[M] = E?.userData?.ready ? 1 : 0;
      if (M === 0) {
        let S = E || texture;
        if (C.map !== S) {
          C.map = S;
        }
      } else
        shader &&
          shader.uniforms["map" + M].value !== E &&
          (shader.uniforms["map" + M].value = E);
    }
  }
  prototype.batched = true;
  prototype.build = function (y) {
    let C = this.built.has(y);
    build.call(this, y);
    if (C || !this.built.has(y)) return;
    let T = c(this),
      $ = this.built.get(y),
      M = new Set((this.anims?.get(y) || []).map((E) => E.m));
    for (let E = 0; E < $.length; E++) {
      let S = $[E],
        material = S.material;
      if (S.userData.baked) continue;
      if (M.has(S)) {
        S.matrixAutoUpdate = false;
        S.updateMatrix();
        continue;
      }
      let geometry = S.geometry,
        N = geometry.attributes.position?.array,
        D = geometry.attributes.uv?.array,
        V = material?.map;
      if (!(!N || !D || !V || !geometry.index || N.length % 12)) {
        w(this, T, y, {
          kind: material.alphaTest > 0 ? "o" : "g",
          ro: S.renderOrder,
          tex: V,
          pos: N,
          uv: D,
          n: N.length / 12,
        });
        this.group.remove(S);
        geometry.dispose();
        $[E] = {
          geometry: {
            dispose() {},
          },
          userData: {},
        };
      }
    }
  };
  prototype.drop = function (y) {
    x(this, y);
    return drop.call(this, y);
  };
  prototype.tick = function (y) {
    tick.call(this, y);
    let batching = this.batching;
    if (!batching) return;
    let T = 0;
    for (let $ of batching.dirty)
      if ((b($), batching.dirty.delete($), ++T >= g5)) break;
    for (let $ of batching.all) v($);
  };
  prototype.dispose = function () {
    dispose.call(this);
    let batching = this.batching;
    if (batching) {
      for (let C of batching.all)
        (this.group.remove(C.mesh), C.mesh.geometry.dispose(), C.mat.dispose());
      this.batching = null;
    }
  };
  return true;
}
export { createMapBatchRenderer };
