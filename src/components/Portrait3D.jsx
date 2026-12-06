import { useEffect, useRef } from "react";
import * as THREE from "three";
import me from "../assets/me.webp";

const GREEN = "#39C95A";
const RED = "#A31C1B";

/* Box blur on a Float32Array (in place), used to turn the photo's cut-out into a soft 3D dome. */
function blur(a, w, h, r, passes) {
  const b = new Float32Array(w * h), n = 2 * r + 1;
  const cx = (x) => Math.min(w - 1, Math.max(0, x)), cy = (y) => Math.min(h - 1, Math.max(0, y));
  for (let p = 0; p < passes; p++) {
    for (let y = 0; y < h; y++) {
      const o = y * w; let s = 0;
      for (let x = -r; x <= r; x++) s += a[o + cx(x)];
      for (let x = 0; x < w; x++) { b[o + x] = s / n; s += a[o + cx(x + r + 1)] - a[o + cx(x - r)]; }
    }
    for (let x = 0; x < w; x++) {
      let s = 0;
      for (let y = -r; y <= r; y++) s += b[cy(y) * w + x];
      for (let y = 0; y < h; y++) { a[y * w + x] = s / n; s += b[cy(y + r + 1) * w + x] - b[cy(y - r) * w + x]; }
    }
  }
  return a;
}

/* Depth map from the photo: the cut-out silhouette inflated into a dome + a little light/dark detail (nose, eyes, hair). */
function buildDepth(img) {
  const W = 256, H = Math.round((W * img.height) / img.width);
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d", { willReadFrequently: true });
  g.drawImage(img, 0, 0, W, H);
  const px = g.getImageData(0, 0, W, H).data;
  const al = new Float32Array(W * H), lu = new Float32Array(W * H);
  for (let i = 0; i < W * H; i++) {
    al[i] = px[i * 4 + 3] / 255;
    lu[i] = ((0.3 * px[i * 4] + 0.59 * px[i * 4 + 1] + 0.11 * px[i * 4 + 2]) / 255) * al[i];
  }
  const dome = blur(al.slice(), W, H, 15, 3);
  const det = blur(lu, W, H, 2, 1);
  const out = new Uint8Array(W * H * 4);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x;
    let d = Math.pow(Math.min(1, Math.max(0, (dome[i] - 0.5) * 2)), 0.7) + (0.5 - det[i]) * 0.16 * al[i];
    d = Math.min(1, Math.max(0, d));
    const o = ((H - 1 - y) * W + x) * 4; // DataTexture rows start at the bottom
    out[o] = out[o + 1] = out[o + 2] = Math.round(d * 255); out[o + 3] = 255;
  }
  const t = new THREE.DataTexture(out, W, H, THREE.RGBAFormat);
  t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true;
  return t;
}

const VERT = /* glsl */ `
  uniform sampler2D uDepth; uniform float uAmp;
  varying vec2 vUv; varying vec3 vPos;
  void main() {
    vUv = uv;
    vec3 p = position;
    p.z += texture2D(uDepth, uv).r * uAmp;
    vPos = (modelViewMatrix * vec4(p, 1.0)).xyz;
    gl_Position = projectionMatrix * vec4(vPos, 1.0);
  }`;

const FRAG_SOLID = /* glsl */ `
  uniform sampler2D uMap; uniform vec3 uGreen, uRed; uniform float uOpacity;
  varying vec2 vUv; varying vec3 vPos;
  void main() {
    vec4 tex = texture2D(uMap, vUv);
    if (tex.a < 0.5) discard;
    vec3 n = normalize(cross(dFdx(vPos), dFdy(vPos)));
    if (n.z < 0.0) n = -n;
    float g = max(dot(n, normalize(vec3(-0.7, 0.4, 0.6))), 0.0);
    float r = max(dot(n, normalize(vec3(0.8, -0.2, 0.5))), 0.0);
    float rim = pow(1.0 - n.z, 3.0);
    vec3 col = tex.rgb * (0.62 + 0.35 * g * uGreen * 1.4 + 0.45 * r * uRed * 2.2) + uGreen * rim * 0.55;
    float fade = smoothstep(0.0, 0.14, vUv.y);
    gl_FragColor = vec4(col, uOpacity * fade);
  }`;

const FRAG_WIRE = /* glsl */ `
  uniform sampler2D uMap; uniform vec3 uGreen; uniform float uOpacity;
  varying vec2 vUv; varying vec3 vPos;
  void main() {
    if (texture2D(uMap, vUv).a < 0.5) discard;
    gl_FragColor = vec4(uGreen, uOpacity * 0.55 * smoothstep(0.0, 0.14, vUv.y));
  }`;

/*
  3D portrait built from the photo in src/assets/me.webp.
  mode="hero"   -> finished coloured 3D portrait, follows the pointer
  mode="scroll" -> reads state.mix (0 wireframe -> 1 solid) and state.turn (radians) set by GSAP in Showcase.jsx
*/
export default function Portrait3D({ mode = "hero", state, label = "3D portrait" }) {
  const host = useRef(null);
  const stateRef = useRef(state);
  stateRef.current = state;

  useEffect(() => {
    const el = host.current;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1));
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.cssText = "display:block;width:100%;height:100%";
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
    camera.position.set(0, 0, 8);
    const rig = new THREE.Group(); scene.add(rig);

    scene.add(new THREE.AmbientLight(0xffffff, 0.5));
    const lg = new THREE.PointLight(GREEN, 60, 0, 2); lg.position.set(-3.5, 2, 3.5); scene.add(lg);
    const lr = new THREE.PointLight(RED, 70, 0, 2); lr.position.set(3.5, -1, 3.5); scene.add(lr);

    // satellites that orbit the portrait: React, .NET, MySQL, React Native
    const sats = [];
    const satMat = (c, wire) => new THREE.MeshStandardMaterial({ color: c, metalness: 0.5, roughness: 0.3, wireframe: wire, emissive: c, emissiveIntensity: wire ? 0.9 : 0.18 });
    [[new THREE.IcosahedronGeometry(0.34, 1), GREEN, true], [new THREE.OctahedronGeometry(0.36), RED, false],
     [new THREE.TorusKnotGeometry(0.24, 0.08, 80, 12), GREEN, false], [new THREE.BoxGeometry(0.46, 0.46, 0.46), RED, true]]
      .forEach(([geo, c, wire], i) => { const m = new THREE.Mesh(geo, satMat(c, wire)); rig.add(m); sats.push({ m, i }); });

    // dust
    const N = 140, pos = new Float32Array(N * 3), col = new Float32Array(N * 3), cg = new THREE.Color(GREEN), cr = new THREE.Color(RED);
    for (let i = 0; i < N; i++) {
      const r = 2 + Math.random() * 2.2, a = Math.random() * 6.28;
      pos.set([Math.cos(a) * r, (Math.random() - 0.5) * 5, Math.sin(a) * r * 0.6 - 0.5], i * 3);
      (Math.random() < 0.5 ? cg : cr).toArray(col, i * 3);
    }
    const dg = new THREE.BufferGeometry();
    dg.setAttribute("position", new THREE.BufferAttribute(pos, 3)); dg.setAttribute("color", new THREE.BufferAttribute(col, 3));
    const dust = new THREE.Points(dg, new THREE.PointsMaterial({ size: 0.045, vertexColors: true, transparent: true, opacity: 0.8, depthWrite: false }));
    rig.add(dust);

    let solid, wire, disposed = false, raf;
    const disposables = [renderer, dg];
    new THREE.TextureLoader().load(me, (map) => {
      if (disposed) { map.dispose(); return; }
      const depth = buildDepth(map.image);
      const H = 4.6, W = H * (map.image.width / map.image.height);
      const geo = new THREE.PlaneGeometry(W, H, 200, Math.round(200 * (H / W)));
      const base = { uMap: { value: map }, uDepth: { value: depth }, uAmp: { value: 0.75 }, uGreen: { value: new THREE.Color(GREEN) }, uRed: { value: new THREE.Color(RED) } };
      const mk = (frag, wf) => new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: frag, uniforms: { ...base, uOpacity: { value: 1 } }, transparent: true, side: THREE.DoubleSide, wireframe: wf, depthWrite: !wf });
      solid = new THREE.Mesh(geo, mk(FRAG_SOLID, false));
      wire = new THREE.Mesh(geo, mk(FRAG_WIRE, true));
      wire.position.z = 0.002;
      solid.position.y = wire.position.y = 0.1;
      rig.add(solid, wire);
      disposables.push(geo, solid.material, wire.material, depth, map);
    });

    const resize = () => {
      const w = el.clientWidth || 1, h = el.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.position.z = camera.aspect < 0.85 ? 8 / Math.max(0.6, camera.aspect / 0.85) : 8;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize); ro.observe(el); resize();

    let px = 0, py = 0;
    const move = (e) => { px = (e.clientX / innerWidth - 0.5) * 2; py = (e.clientY / innerHeight - 0.5) * 2; };
    addEventListener("pointermove", move);

    const clock = new THREE.Clock();
    const tick = () => {
      const t = reduce ? 0 : clock.getElapsedTime();
      const s = stateRef.current || {};
      const mix = mode === "scroll" ? (s.mix ?? 0) : 1;
      const turn = s.turn || 0;
      rig.rotation.y += ((px * 0.4 + turn) - rig.rotation.y) * 0.06;
      rig.rotation.x += ((py * 0.15) - rig.rotation.x) * 0.06;
      rig.position.y = Math.sin(t * 0.9) * 0.06;
      if (solid) { solid.material.uniforms.uOpacity.value = THREE.MathUtils.smoothstep(mix, 0.25, 0.95); wire.material.uniforms.uOpacity.value = 1 - THREE.MathUtils.smoothstep(mix, 0.3, 1); }
      sats.forEach(({ m, i }) => {
        const a = t * 0.45 + (i * Math.PI) / 2;
        m.position.set(Math.cos(a) * 2.7, Math.sin(t * 0.8 + i * 1.7) * 0.5 + (i % 2 ? -0.9 : 1.1), Math.sin(a) * 1.4 + 0.7);
        m.rotation.x = t * 0.7 + i; m.rotation.y = t * 0.9;
        m.scale.setScalar(Math.max(0.001, mode === "scroll" ? THREE.MathUtils.smoothstep(mix, 0.5, 1) : 1));
      });
      dust.rotation.y = t * 0.05;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      disposed = true; cancelAnimationFrame(raf); ro.disconnect(); removeEventListener("pointermove", move);
      sats.forEach(({ m }) => { m.geometry.dispose(); m.material.dispose(); });
      dust.material.dispose();
      disposables.forEach((d) => d.dispose?.());
      renderer.domElement.remove();
    };
  }, [mode]);

  return <div ref={host} role="img" aria-label={label} style={{ position: "absolute", inset: 0 }} />;
}
