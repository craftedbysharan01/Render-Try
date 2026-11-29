/* Strata: a stack of seven stone plates, one per step of a Revolte run.
   Used live in the hero and in the pinned run section, and to pre-render the mobile loop. */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export const PLATES = [
  { n: '01', k: 'Intent', c: '#ECE7DE' },
  { n: '02', k: 'Plan', c: '#A9A39B' },
  { n: '03', k: 'Build', c: '#DED7CB' },
  { n: '04', k: 'Test', c: '#9C968E' },
  { n: '05', k: 'Secure', c: '#E2DBCF' },
  { n: '06', k: 'Sign-off', c: '#DC5A3E' },
  { n: '07', k: 'Evidence', c: '#7F7A73' },
];

function grainTexture(seed) {
  const s = 512, cv = document.createElement('canvas');
  cv.width = cv.height = s;
  const ctx = cv.getContext('2d'), img = ctx.createImageData(s, s);
  let r = seed * 9301 + 49297;
  const rnd = () => ((r = (r * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < s * s; i++) {
    const v = 236 + rnd() * 19;
    img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v; img.data[i * 4 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  for (let k = 0; k < 160; k++) { // small pits, like cast stone
    ctx.fillStyle = `rgba(0,0,0,${0.04 + rnd() * 0.08})`;
    ctx.beginPath(); ctx.arc(rnd() * s, rnd() * s, 0.6 + rnd() * 1.8, 0, 7); ctx.fill();
  }
  const t = new THREE.CanvasTexture(cv);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 2); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function createStack(canvas, o = {}) {
  const dark = o.theme === 'dark', mode = o.mode || 'hero';
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: !o.background, preserveDrawingBuffer: !!o.capture });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, o.dpr || 1.5));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = dark ? 0.95 : 1.0;
  const scene = new THREE.Scene();
  if (o.background) scene.background = new THREE.Color(o.background);
  const camera = new THREE.PerspectiveCamera(o.fov || 26, 1, 0.1, 100);

  scene.add(new THREE.HemisphereLight(0xfff6ec, dark ? 0x2b2825 : 0xb9b0a6, dark ? 1.05 : 1.55));
  const key = new THREE.DirectionalLight(0xfff2e4, dark ? 2.6 : 2.4);
  key.position.set(-5, 9, 6); key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 1, far: 30 });
  key.shadow.bias = -0.0004; key.shadow.normalBias = 0.02; key.shadow.radius = 4;
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xffffff, dark ? 0.9 : 0.5); rim.position.set(6, 3, -5); scene.add(rim);

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: dark ? 0.5 : 0.16 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

  const W = o.w || 4.4, H = 0.16, D = o.d || 2.9;
  const geo = new RoundedBoxGeometry(W, H, D, 3, 0.07);
  const group = new THREE.Group(); scene.add(group);
  const meshes = PLATES.map((p, i) => {
    const tex = grainTexture(i + 3);
    const col = dark && i === 6 ? '#6B6760' : p.c;
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: col, map: tex, bumpMap: tex, bumpScale: 1.2, roughness: 0.93, metalness: 0 }));
    m.castShadow = m.receiveShadow = true; group.add(m); return m;
  });

  const st = { spread: 0, progress: 0, t: 0, w: 1, h: 1 };
  const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

  function layout(t) {
    const n = PLATES.length;
    const breath = mode === 'hero' ? 0.5 - 0.5 * Math.cos((t / 6) * Math.PI * 2) : 0;
    const gap = 0.05 + breath * 0.03 + st.spread * 0.42;
    meshes.forEach((m, i) => {
      let y = 0.1 + (n - 1 - i) * (H + gap), z = 0, rx = 0;
      if (mode === 'run') {
        const p = st.progress;
        const a = sm(i - 0.2, i + 0.25, p) * (1 - sm(i + 0.8, i + 1.2, p));
        const done = sm(i + 0.8, i + 1.2, p);
        const topY = 0.1 + (n - 1) * (H + gap) + 0.55;
        z = a * 1.5; y = y + (topY - y) * a; rx = a * 0.42;
        m.material.emissive.setRGB(0, 0, 0);
        m.position.x = -done * 0.0;
      }
      m.position.y = y; m.position.z = z; m.rotation.x = rx;
      m.rotation.y = (i - 3) * (o.fan != null ? o.fan : 0.05);
    });
    if (mode === 'hero') group.rotation.y = (o.yaw0 != null ? o.yaw0 : 0.3) + Math.sin(t * (o.speed || Math.PI / 12)) * (o.swing != null ? o.swing : 0.42);
    else group.rotation.y = -0.42 + Math.sin(t * 0.25) * 0.05 + st.progress * 0.03;
  }

  function resize() {
    const w = canvas.clientWidth || canvas.width, h = canvas.clientHeight || canvas.height;
    st.w = w; st.h = h;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const narrow = Math.max(1, 1.35 / camera.aspect);
    const cam = o.camera || (mode === 'hero' ? [0, 6.2, 11.6] : [0, 4.8, 11]);
    camera.position.set(cam[0] * narrow, cam[1] * narrow, cam[2] * narrow);
    const look = o.look || (mode === 'hero' ? [0, 0.7, 0] : [0, 0.9, 0.6]);
    camera.lookAt(look[0], look[1], look[2]);
    camera.updateProjectionMatrix();
  }

  const v = new THREE.Vector3();
  function project(i) { // screen position of the right-most top corner of plate i
    const m = meshes[i]; let best = null;
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      v.set(sx * W / 2, H / 2, sz * D / 2); m.localToWorld(v); v.project(camera);
      const x = (v.x * 0.5 + 0.5) * st.w, y = (-v.y * 0.5 + 0.5) * st.h;
      if (!best || x > best.x) best = { x, y };
    }
    return best;
  }

  function renderAt(t) { st.t = t; group.updateMatrixWorld(); layout(t); group.updateMatrixWorld(true); renderer.render(scene, camera); o.onFrame && o.onFrame(api); }

  let raf = 0, last = 0, visible = true, t0 = performance.now();
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function loop(now) {
    raf = requestAnimationFrame(loop);
    if (!visible || now - last < 33) return; last = now;
    renderAt((now - t0) / 1000);
  }
  const api = {
    resize, project, renderAt, meshes, camera,
    setSpread(v) { st.spread = v; if (reduce) renderAt(st.t); },
    setProgress(v) { st.progress = v; if (reduce) renderAt(st.t); },
    get state() { return st; },
    start() {
      resize(); addEventListener('resize', () => { resize(); renderAt(st.t); });
      if (o.capture) return api;
      new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);
      if (reduce) renderAt(4); else raf = requestAnimationFrame(loop);
      return api;
    },
  };
  return api;
}
