/* Revolte Basalt: "Gates" scene.
   A stream of work (particles) flows through a series of thin frames, one per stage.
   It narrows to pass each stage, and gathers at the last frame (coral) until a person signs off.
   Modes: hero (arc across the hero), tunnel (looking down the line of gates), gate (close-up of the sign-off gate). */
import * as THREE from 'three';

const CORAL = new THREE.Color('#FF473A');

const MODES = {
  hero: {
    gates: [0.1, 0.27, 0.5, 0.73, 0.9], labels: ['Plan', 'Build', 'Test', 'Scan', 'You sign off'], hold: 4,
    cam: [0, 2.0, 24], look: [0, -1.2, 0], fov: 30, face: 0.6, below: [1, 3], count: 22000, gateW: 1.25, gateH: 1.8, rad: 0.62,
  },
  tunnel: {
    gates: [0.25, 0.36, 0.47, 0.58, 0.69], labels: ['', '', '', '', ''], hold: 3,
    cam: [17, 2.0, 0], look: [0, -0.4, -13], fov: 34, face: 0.65, count: 34000, gateW: 2.3, gateH: 3.1, rad: 0.95, halo: 0.04,
  },
  gate: {
    gates: [0.5], labels: [''], hold: 5,
    cam: [2.6, 0.5, 6.0], look: [0, 0, 0], fov: 34, count: 14000, gateW: 1.9, gateH: 2.6, rad: 1.05,
  },
};

/* Path for each mode, u in 0..1. Shared by JS (gates) and GLSL (particles). */
const PATH_GLSL = {
  hero: `vec3 P(float u){ float s=2.0*u-1.0; return vec3(s*11.5, -4.3+2.6*s*s, 3.0-10.0*s*s); }`,
  tunnel: `vec3 P(float u){ return vec3(0.5*sin(u*4.0), 0.2*sin(u*3.0+1.0), 12.0-u*52.0); }`,
  gate: `vec3 P(float u){ float s=2.0*u-1.0; return vec3(s*-7.5, 0.25*s, s*6.0+0.6*s*s); }`,
};
const PATH_JS = {
  hero: u => { const s = 2 * u - 1; return new THREE.Vector3(s * 11.5, -4.3 + 2.6 * s * s, 3 - 10 * s * s); },
  tunnel: u => new THREE.Vector3(0.5 * Math.sin(u * 4), 0.2 * Math.sin(u * 3 + 1), 12 - u * 52),
  gate: u => { const s = 2 * u - 1; return new THREE.Vector3(s * -7.5, 0.25 * s, s * 6 + 0.6 * s * s); },
};

function vert(mode, gates, hold, rad) {
  const gl = gates.map(g => g.toFixed(4));
  const pinch = gl.map(g => `r*=1.0-0.78*exp(-pow((u-${g})/0.016,2.0));`).join('');
  const gH = gl[gl.length - 1];
  return `
uniform float uT; uniform float uPx; uniform float uLoop;
attribute vec4 aSeed; attribute float aJit;
varying float vA; varying float vC;
${PATH_GLSL[mode]}
float F(float u){ return u + ${hold.toFixed(2)}*0.03*0.8862*(erf1((u-${gH})/0.03)+1.0); }
`.replace('float F', 'float erf1(float x){ float t=1.0/(1.0+0.47047*abs(x)); float y=1.0-t*(0.3480242+t*(-0.0958798+t*0.7478556))*exp(-x*x); return sign(x)*y; }\nfloat F') + `
void main(){
  float spd = aSeed.y;
  float v = fract(aSeed.x + uT*spd);
  /* inverse of the density CDF: particles slow down and gather at the sign-off gate */
  float tot = F(1.0) - F(0.0);
  float target = F(0.0) + v*tot;
  float u = v;
  for(int i=0;i<6;i++){ float d = 1.0 + ${hold.toFixed(2)}*exp(-pow((u-${gH})/0.03,2.0)); u = clamp(u - (F(u)-target)/d, 0.0, 1.0); }
  vec3 c = P(u);
  vec3 T = normalize(P(min(u+0.002,1.0)) - P(max(u-0.002,0.0)));
  vec3 N = normalize(cross(T, vec3(0.0,1.0,0.0)));
  vec3 B = cross(N, T);
  float r = ${'0.0'};
  r = 1.0; ${pinch}
  r *= smoothstep(0.0,0.08,u);
  float a = aSeed.z + u*7.0 + uT*0.25*uLoop;
  float rr = aSeed.w * r;
  vec3 p = c + N*cos(a)*rr*0.78 + B*sin(a)*rr*1.05 + aJit*0.03*vec3(sin(uT*1.3+aSeed.z*9.0), cos(uT*1.1+aSeed.x*7.0), 0.0);
  vec4 mv = modelViewMatrix*vec4(p,1.0);
  gl_Position = projectionMatrix*mv;
  float depth = -mv.z;
  gl_PointSize = uPx*(1.0+0.6*aJit)*clamp(14.0/depth,0.6,2.2);
  float ends = smoothstep(0.0,0.06,u)*smoothstep(1.0,0.93,u);
  vA = ends*clamp(1.5-depth/40.0,0.2,1.0)*(aSeed.w>${(rad*1.001).toFixed(3)}?0.35:1.0);
  vC = exp(-pow((u-${gH})/0.022,2.0));
}`;
}

const FRAG = `
uniform vec3 uCoral; uniform float uAlpha;
varying float vA; varying float vC;
void main(){
  vec2 q = gl_PointCoord-0.5; float d = dot(q,q);
  if(d>0.25) discard;
  float s = smoothstep(0.25,0.05,d);
  vec3 col = mix(vec3(0.93,0.92,0.9), uCoral, vC*0.9);
  gl_FragColor = vec4(col, s*vA*uAlpha*(0.55+0.45*vC));
}`;

export function mountGates(canvas, opts = {}) {
  const mode = opts.mode || 'hero';
  const M = { ...MODES[mode], ...(opts.override || {}) };
  const small = (opts.small != null) ? opts.small : innerWidth < 700;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: !!opts.capture });
  renderer.setClearColor(0x000000, 0);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(M.fov, 1, 0.1, 200);
  const look = new THREE.Vector3(...M.look);
  const camBase = new THREE.Vector3(...M.cam);
  if (small && mode === 'hero') { camBase.set(0, 6, 46); look.set(0, 5.2, 0); camera.fov = 56; }

  /* particles */
  const n = Math.round(M.count * (small ? 0.45 : 1));
  const seeds = new Float32Array(n * 4), jit = new Float32Array(n), pos = new Float32Array(n * 3);
  let rs = 1234567; const rnd = () => (rs = (rs * 16807) % 2147483647) / 2147483647;
  const loop = opts.loopSeconds || 0;
  for (let i = 0; i < n; i++) {
    seeds[i * 4] = rnd();
    seeds[i * 4 + 1] = loop ? (mode === 'tunnel' ? 1 + Math.floor(rnd() * 2) : 1) / loop : 0.018 + rnd() * 0.02;
    seeds[i * 4 + 2] = rnd() * 6.2832;
    const k = rnd(); seeds[i * 4 + 3] = M.rad * (k < 0.35 ? Math.pow(rnd(), 0.3) : k < 1 - (M.halo ?? 0.15) ? Math.pow(rnd(), 1.6) * 0.7 : 1 + rnd() * 1.4);
    jit[i] = rnd() < 0.08 ? 1 : 0;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 4));
  geo.setAttribute('aJit', new THREE.BufferAttribute(jit, 1));
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e4);
  const uniforms = { uT: { value: 0 }, uPx: { value: (opts.px || 1.6) * Math.min(devicePixelRatio || 1, 1.5) }, uCoral: { value: CORAL }, uAlpha: { value: opts.alpha || 0.85 }, uLoop: { value: loop ? 0 : 1 } };
  const mat = new THREE.ShaderMaterial({ vertexShader: vert(mode, M.gates, M.hold, M.rad), fragmentShader: FRAG, uniforms, transparent: true, depthWrite: false });
  scene.add(new THREE.Points(geo, mat));

  /* gates: thin frames, perpendicular to the path */
  const P = PATH_JS[mode];
  const gateObjs = M.gates.map((g, i) => {
    const last = i === M.gates.length - 1;
    const c = P(g), T = P(Math.min(g + 0.002, 1)).sub(P(g - 0.002)).normalize();
    const w = M.gateW, h = M.gateH;
    const pts = [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2], [-w / 2, -h / 2]].map(([x, y]) => new THREE.Vector3(x, y, 0));
    const fg = new THREE.BufferGeometry().setFromPoints(pts);
    const fm = new THREE.LineBasicMaterial({ color: last ? CORAL : 0xEDEBE6, transparent: true, opacity: last ? 0.95 : 0.46 });
    const frame = new THREE.Line(fg, fm);
    /* ticks at the corners for a precise, instrument-like feel */
    const tk = []; const k = 0.18;
    for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      const x = sx * (w / 2 + 0.08), y = sy * (h / 2 + 0.08);
      tk.push(new THREE.Vector3(x, y, 0), new THREE.Vector3(x - sx * k, y, 0), new THREE.Vector3(x, y, 0), new THREE.Vector3(x, y - sy * k, 0));
    }
    const tm = new THREE.LineBasicMaterial({ color: last ? CORAL : 0xEDEBE6, transparent: true, opacity: last ? 0.6 : 0.22 });
    const ticks = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(tk), tm);
    const grp = new THREE.Group(); grp.add(frame, ticks);
    grp.position.copy(c);
    /* turn each frame partly toward the viewer so it reads as a frame, not an edge */
    const toCam = new THREE.Vector3(...M.cam).sub(c).normalize();
    const nrm = T.clone().multiplyScalar(1 - (M.face || 0)).add(toCam.multiplyScalar(M.face || 0)); nrm.y = 0; nrm.normalize();
    grp.lookAt(c.clone().add(nrm));
    scene.add(grp);
    const below = (M.below || []).includes(i);
    return { grp, frame, fm, tm, last, below, top: new THREE.Vector3(0, below ? -h / 2 - 0.3 : h / 2 + 0.32, 0), label: M.labels[i] };
  });

  /* faint floor of dots for depth */
  if (opts.floor !== false && !small) {
    const fp = [];
    for (let x = -40; x <= 40; x += 1.5) for (let z = -40; z <= 10; z += 1.5) fp.push(x, mode === 'tunnel' ? -2.6 : -5.2, z);
    const fgeo = new THREE.BufferGeometry(); fgeo.setAttribute('position', new THREE.Float32BufferAttribute(fp, 3));
    const fmat = new THREE.PointsMaterial({ color: 0xEDEBE6, size: 1.2, sizeAttenuation: false, transparent: true, opacity: 0.09, depthWrite: false });
    scene.add(new THREE.Points(fgeo, fmat));
  }

  /* HTML labels projected onto the gates */
  let labelEls = [];
  if (opts.labelLayer) {
    opts.labelLayer.innerHTML = gateObjs.map(g => g.label ? `<span class="gl${g.last ? ' me' : ''}"><i></i>${g.label}</span>` : '<span></span>').join('');
    labelEls = [...opts.labelLayer.children];
  }

  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  if (opts.parallax) addEventListener('pointermove', e => { mouse.tx = e.clientX / innerWidth - 0.5; mouse.ty = e.clientY / innerHeight - 0.5; });

  function size() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, opts.dpr || 1.5));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  const v = new THREE.Vector3();
  function render(t) {
    uniforms.uT.value = t;
    mouse.x += (mouse.tx - mouse.x) * 0.04; mouse.y += (mouse.ty - mouse.y) * 0.04;
    camera.position.copy(camBase).add(new THREE.Vector3(mouse.x * 1.6, -mouse.y * 0.7, 0));
    if (mode === 'gate') { const a = t * (loop ? 6.2832 / loop : 0.12); camera.position.set(Math.sin(a) * 2.2 + 1.2, 0.5 + Math.sin(a * 2) * 0.15, 6.2 + Math.cos(a) * 0.6); }
    camera.lookAt(look);
    /* the sign-off gate breathes: a slow pulse, like a pending approval */
    gateObjs.forEach(g => { if (g.last) { const p = 0.5 + 0.5 * Math.sin(t * (loop ? 6.2832 * 2 / loop : 1.6)); g.fm.opacity = 0.6 + 0.4 * p; } });
    renderer.render(scene, camera);
    if (labelEls.length) {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      gateObjs.forEach((g, i) => {
        const el = labelEls[i]; if (!g.label) return;
        v.copy(g.top); g.grp.localToWorld(v); v.project(camera);
        el.style.transform = `translate(${((v.x + 1) / 2 * w).toFixed(1)}px,${((1 - v.y) / 2 * h).toFixed(1)}px) translate(-50%,${g.below ? '0%' : '-100%'})`;
      });
    }
  }
  size(); addEventListener('resize', size);

  if (opts.capture) return { render, size, renderer };

  let vis = true, last = 0, raf; const t0 = performance.now();
  new IntersectionObserver(([e]) => vis = e.isIntersecting).observe(canvas);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) { render(opts.stillAt || 14); return { render }; }
  (function loopF(now) {
    raf = requestAnimationFrame(loopF);
    if (!vis || document.hidden || now - last < 33) return; last = now;
    render((now - t0) / 1000 + (opts.startAt || 14));
  })(performance.now());
  return { render };
}
