import { useEffect, useRef } from 'react';
import { REDUCE } from '../shared.jsx';

/* Line wireframes, ported from Daylight and redrawn in warm white on black.
   Each drawing is f(canvas, t). The component runs it only while on screen. */
const rY = (p, a) => { const c = Math.cos(a), s = Math.sin(a); return [p[0] * c + p[2] * s, p[1], -p[0] * s + p[2] * c]; };
const rX = (p, a) => { const c = Math.cos(a), s = Math.sin(a); return [p[0], p[1] * c - p[2] * s, p[1] * s + p[2] * c]; };
const circle = (n, f) => Array.from({ length: n + 1 }, (_, i) => f((i / n) * Math.PI * 2));
const INK = '238,232,220', BRASS = '217,168,119', CORAL = '255,74,61';

function view(cv) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2), w = cv.clientWidth, h = cv.clientHeight;
  if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
  const ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
  return { ctx, w, h, z: +(cv.dataset.zoom || 1) };
}
function projector(w, h, scale, tf, cy = 0.5) {
  const D = 4.2;
  return p => { const q = tf(p); const k = D / (D - q[2]); return [w / 2 + q[0] * k * scale, h * cy - q[1] * k * scale, q[2]]; };
}
function poly(ctx, pts, P, base = 0.5, w = 1, rgb = INK) {
  const q = pts.map(P);
  for (let i = 1; i < q.length; i++) {
    const z = (q[i][2] + q[i - 1][2]) / 2;
    ctx.strokeStyle = `rgba(${rgb},${Math.min(1, base * (0.3 + 0.7 * (z + 1.6) / 3.2)).toFixed(3)})`;
    ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(q[i - 1][0], q[i - 1][1]); ctx.lineTo(q[i][0], q[i][1]); ctx.stroke();
  }
  return q;
}
function dot(ctx, x, y, r = 3, a = 1, rgb = '245,241,234') { ctx.fillStyle = `rgba(${rgb},${a})`; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
function ring(ctx, x, y, r, a, rgb = BRASS) { ctx.strokeStyle = `rgba(${rgb},${a})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); }
function label(ctx, x, y, s, a = 0.8, rgb = INK) {
  ctx.font = '400 10.5px "Geist Mono", ui-monospace, monospace';
  const w = ctx.measureText(s).width;
  if (x + w > ctx.canvas.clientWidth - 6) x = ctx.canvas.clientWidth - 6 - w;
  if (x < 6) x = 6;
  ctx.fillStyle = `rgba(${rgb},${a})`; ctx.fillText(s, x, y);
}

/* Context graph nodes: a loose sphere of services, deterministic. */
const G_NODES = (() => {
  const out = [[0, 0.1, 0]];
  const names = ['ledger', 'checkout', 'card-gateway', 'fraud-rules', 'notify', 'auth', 'refunds', 'risk-score', 'webhooks', 'invoices', 'search'];
  for (let i = 0; i < names.length; i++) {
    const phi = Math.acos(1 - (2 * (i + 0.5)) / names.length), th = Math.PI * (1 + Math.sqrt(5)) * i;
    const r = 1.05 + ((i * 37) % 7) / 30;
    out.push([r * Math.sin(phi) * Math.cos(th), r * Math.cos(phi) * 0.8, r * Math.sin(phi) * Math.sin(th)]);
  }
  return { pts: out, names: ['payments-api', ...names] };
})();
const G_EDGES = [[0, 1], [0, 2], [0, 3], [0, 6], [0, 8], [1, 9], [1, 7], [2, 3], [2, 6], [3, 4], [3, 10], [4, 8], [5, 0], [5, 11], [6, 11], [7, 9], [8, 10], [9, 12 % 12], [10, 4], [11, 2]];
const G_PATH = [5, 0, 3, 4, 8, 10];

export const WIRES = {
  /* Workflows: a torus of steps, one ring lit as the run moves round. */
  torus(cv, t) {
    const { ctx, w, h, z } = view(cv); const sc = z * Math.min(w, h) * 0.34;
    const P = projector(w, h, sc, p => rX(rY(p, t * 0.22), 1.05), 0.52);
    const R = 1, r = 0.36, N = 30, hot = Math.floor((t * 2.2) % N);
    for (let i = 0; i < N; i++) {
      const u = (i / N) * Math.PI * 2;
      poly(ctx, circle(28, v => [(R + r * Math.cos(v)) * Math.cos(u), r * Math.sin(v), (R + r * Math.cos(v)) * Math.sin(u)]), P, i === hot ? 1.5 : 0.36, i === hot ? 1.4 : 1, i === hot ? BRASS : INK);
    }
    for (const v of [0, Math.PI / 2, Math.PI, -Math.PI / 2]) poly(ctx, circle(64, u => [(R + r * Math.cos(v)) * Math.cos(u), r * Math.sin(v), (R + r * Math.cos(v)) * Math.sin(u)]), P, 0.42);
    const hu = (hot / N) * Math.PI * 2, q = P([(R + r) * Math.cos(hu), 0, (R + r) * Math.sin(hu)]);
    dot(ctx, q[0], q[1], 3, 1, BRASS); label(ctx, q[0] + 10, q[1] - 8, 'run r-' + (3200 + Math.floor(t * 2.2) % 100));
  },
  /* Agents: three orbits around a small core. */
  orbit(cv, t) {
    const { ctx, w, h, z } = view(cv); const sc = z * Math.min(w, h) * 0.32;
    const P = projector(w, h, sc, p => rX(rY(p, 0.3 + Math.sin(t * 0.15) * 0.2), 0.42), 0.5);
    const orbs = [[1.25, 0, 0.35], [0.9, 0.5, 0.55], [1.5, -0.35, 0.22]];
    orbs.forEach(([R, tilt]) => poly(ctx, circle(90, a => rX([R * Math.cos(a), 0, R * Math.sin(a)], tilt)), P, 0.48));
    for (const k of [0, 1, 2]) poly(ctx, circle(30, a => rY([0.16 * Math.cos(a), 0.16 * Math.sin(a), 0], (k * Math.PI) / 3)), P, 0.8);
    orbs.forEach(([R, tilt, sp], i) => {
      for (let j = 0; j < 2; j++) {
        const a = t * sp + j * Math.PI + i, q = P(rX([R * Math.cos(a), 0, R * Math.sin(a)], tilt)), lead = i === 0 && j === 0;
        dot(ctx, q[0], q[1], lead ? 3.2 : 2.2, 0.45 + 0.55 * (q[2] + 1.6) / 3.2, lead ? BRASS : '245,241,234');
        if (lead) label(ctx, q[0] + 10, q[1] - 6, 'agent running ' + new Date((22000 + t * 60) * 1000).toISOString().substr(11, 8));
      }
    });
  },
  /* Harness: a dome over a sandbox cube, on a grid. */
  dome(cv, t) {
    const { ctx, w, h, z } = view(cv); const sc = z * Math.min(w, h) * 0.36;
    const P = projector(w, h, sc, p => rX(rY(p, t * 0.12), 0.5), 0.66);
    for (let i = -7; i <= 7; i++) { poly(ctx, [[i * 0.2, 0, -1.4], [i * 0.2, 0, 1.4]], P, 0.2); poly(ctx, [[-1.4, 0, i * 0.2], [1.4, 0, i * 0.2]], P, 0.2); }
    for (let k = 1; k <= 5; k++) { const a = (k / 6) * Math.PI / 2; poly(ctx, circle(60, u => [Math.cos(a) * Math.cos(u), Math.sin(a), Math.cos(a) * Math.sin(u)]), P, 0.46); }
    for (let m = 0; m < 12; m++) { const u = (m / 12) * Math.PI * 2; poly(ctx, Array.from({ length: 21 }, (_, i) => { const a = (i / 20) * Math.PI / 2; return [Math.cos(a) * Math.cos(u), Math.sin(a), Math.cos(a) * Math.sin(u)]; }), P, 0.46); }
    const s = 0.22, lift = 0.5 + 0.5 * Math.sin(t * 1.2);
    const b = [[-s, 0, -s], [s, 0, -s], [s, 0, s], [-s, 0, s]], tp = b.map(p => [p[0], s * 2, p[2]]);
    poly(ctx, [...b, b[0]], P, 1.3, 1.2, BRASS); poly(ctx, [...tp, tp[0]], P, 1.3, 1.2, BRASS); b.forEach((p, i) => poly(ctx, [p, tp[i]], P, 1.3, 1.2, BRASS));
    const top = P([0, 1, 0]); dot(ctx, top[0], top[1], 2.6); label(ctx, top[0] + 10, top[1] - 4, 'sandbox scoped, torn down on exit', 0.55 + 0.35 * lift);
  },
  /* Governance: rings on a rail, the run holds at the gate. */
  rings(cv, t) {
    const { ctx, w, h, z } = view(cv); const sc = z * Math.min(w, h) * 0.32;
    const P = projector(w, h, sc, p => rX(rY(p, 0.75 + Math.sin(t * 0.18) * 0.12), 0.2), 0.52);
    poly(ctx, [[-2, 0, 0], [2, 0, 0]], P, 0.7);
    const xs = [-1.4, -0.7, 0, 0.7, 1.4], gate = 3, cyc = (t % 6) / 6;
    let px;
    if (cyc < 0.45) px = -2 + (cyc / 0.45) * (xs[gate] + 2); else if (cyc < 0.65) px = xs[gate]; else px = xs[gate] + ((cyc - 0.65) / 0.35) * (2 - xs[gate]);
    xs.forEach((x, i) => {
      const isG = i === gate, held = isG && cyc >= 0.45 && cyc < 0.65;
      poly(ctx, circle(64, a => [x, 0.62 * Math.sin(a), 0.62 * Math.cos(a)]), P, isG ? (held ? 1.6 : 1) : 0.4, isG ? 1.3 : 1, isG ? CORAL : INK);
      if (isG) { const q = P([x, 0.62, 0]); label(ctx, q[0] - 40, q[1] - 12, held ? 'waiting for platform lead' : 'sign-off gate', held ? 1 : 0.65); }
    });
    const q = P([px, 0, 0]); dot(ctx, q[0], q[1], 3.4);
  },
  /* Context Management (new): services as nodes, dependencies as edges, a pulse along one path. */
  graph(cv, t) {
    const { ctx, w, h, z } = view(cv); const sc = z * Math.min(w, h) * 0.33;
    const P = projector(w, h, sc, p => rX(rY(p, t * 0.16), 0.32), 0.52);
    const q = G_NODES.pts.map(P);
    for (const [a, b] of G_EDGES) poly(ctx, [G_NODES.pts[a], G_NODES.pts[b]], P, 0.38);
    poly(ctx, circle(72, a => [1.25 * Math.cos(a), 0, 1.25 * Math.sin(a)]), P, 0.14);
    q.forEach(([x, y, z], i) => { if (i) { dot(ctx, x, y, 2.2, 0.35 + 0.6 * (z + 1.6) / 3.2); } });
    const seg = G_PATH.length - 1, f = (t * 0.55) % seg, k = Math.floor(f), u = f - k;
    for (let i = 0; i < k; i++) poly(ctx, [G_NODES.pts[G_PATH[i]], G_NODES.pts[G_PATH[i + 1]]], P, 1.2, 1.2, BRASS);
    const A = G_NODES.pts[G_PATH[k]], B = G_NODES.pts[G_PATH[k + 1]];
    const M = [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u, A[2] + (B[2] - A[2]) * u];
    poly(ctx, [A, M], P, 1.2, 1.2, BRASS);
    const m = P(M); dot(ctx, m[0], m[1], 3, 1, BRASS);
    const c = q[0]; dot(ctx, c[0], c[1], 4.2); ring(ctx, c[0], c[1], 10 + 2 * Math.sin(t * 2), 0.7);
    label(ctx, c[0] + 16, c[1] - 12, 'payments-api, owner: platform', 0.95);
    if (G_PATH[k + 1]) { const n = q[G_PATH[k + 1]]; label(ctx, n[0] + 8, n[1] + 16, G_NODES.names[G_PATH[k + 1]], 0.6); }
  },
  /* IDP and Platform (new): a socket plate in perspective, one golden path lit. */
  grid(cv, t) {
    const { ctx, w, h, z } = view(cv); const sc = z * Math.min(w, h) * 0.3;
    const P = projector(w, h, sc, p => rX(rY(p, -0.5 + Math.sin(t * 0.2) * 0.12), 0.72), 0.55);
    const n = 4, s = 0.5, o = -((n - 1) * s) / 2, hot = Math.floor(t * 0.6) % (n * n);
    poly(ctx, [[-1.25, 0, -1.25], [1.25, 0, -1.25], [1.25, 0, 1.25], [-1.25, 0, 1.25], [-1.25, 0, -1.25]], P, 0.6);
    poly(ctx, [[-1.25, -0.14, -1.25], [1.25, -0.14, -1.25], [1.25, -0.14, 1.25], [-1.25, -0.14, 1.25], [-1.25, -0.14, -1.25]], P, 0.25);
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const x = o + i * s, z = o + j * s, r = 0.18, on = i * n + j === hot;
      const sq = [[x - r, 0, z - r], [x + r, 0, z - r], [x + r, 0, z + r], [x - r, 0, z + r], [x - r, 0, z - r]];
      poly(ctx, sq, P, on ? 1.5 : 0.42, on ? 1.3 : 1, on ? BRASS : INK);
      if (on) {
        poly(ctx, sq.map(p => [p[0], 0.35, p[2]]), P, 1.2, 1.1, BRASS);
        sq.slice(0, 4).forEach(p => poly(ctx, [p, [p[0], 0.35, p[2]]], P, 1, 1, BRASS));
        const q = P([x, 0.35, z]); label(ctx, q[0] + 12, q[1] - 10, 'golden path ' + ['spring-boot-3.3', 'fix-a-cve', 'new-service', 'test-suite'][hot % 4]);
      }
    }
  },
  /* Delivery Intelligence (new): twelve weeks of cycle time as a bar field. */
  bars(cv, t) {
    const { ctx, w, h, z } = view(cv); const sc = z * Math.min(w, h) * 0.3;
    const P = projector(w, h, sc, p => rX(rY(p, -0.62 + Math.sin(t * 0.18) * 0.1), 0.35), 0.66);
    const N = 12, grow = Math.min(1, (t % 9) / 2.4);
    poly(ctx, [[-1.6, 0, -0.3], [1.6, 0, -0.3], [1.6, 0, 0.3], [-1.6, 0, 0.3], [-1.6, 0, -0.3]], P, 0.35);
    let last;
    for (let i = 0; i < N; i++) {
      const x = -1.5 + (i * 3) / (N - 1), hgt = (1.5 * Math.pow(0.82, i) + 0.12) * Math.min(1, grow * N / (i + 1) * 0.5 + 0.02), d = 0.07;
      const base = [[x - d, 0, -d], [x + d, 0, -d], [x + d, 0, d], [x - d, 0, d], [x - d, 0, -d]];
      const top = base.map(p => [p[0], hgt, p[2]]), on = i === N - 1;
      poly(ctx, top, P, on ? 1.4 : 0.55, 1, on ? BRASS : INK);
      base.slice(0, 4).forEach((p, k) => poly(ctx, [p, top[k]], P, on ? 1.2 : 0.4, 1, on ? BRASS : INK));
      last = P([x, hgt, 0]);
    }
    dot(ctx, last[0], last[1], 3, 1, BRASS); label(ctx, last[0] - 20, last[1] - 14, 'cycle time, week 12');
  },
};

/* A wireframe on a canvas: DPR aware, runs only while visible, one still frame under reduced motion. */
export function Wire({ kind, className = '', still = 4.2, label: aria, zoom }) {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current, f = WIRES[kind];
    let raf = 0, vis = false, t0 = performance.now() - still * 1000;
    const draw = () => f(cv, (performance.now() - t0) / 1000);
    const loop = () => { draw(); raf = vis ? requestAnimationFrame(loop) : 0; };
    if (REDUCE) {
      const once = () => f(cv, still);
      once();
      const ro = new ResizeObserver(once); ro.observe(cv);
      document.fonts?.ready.then(once);
      return () => ro.disconnect();
    }
    const io = new IntersectionObserver(([e]) => {
      vis = e.isIntersecting;
      if (vis && !raf) raf = requestAnimationFrame(loop);
    }, { rootMargin: '60px' });
    io.observe(cv);
    draw();
    return () => { io.disconnect(); cancelAnimationFrame(raf); vis = false; };
  }, [kind]);
  return <canvas ref={ref} data-zoom={zoom} className={`wire ${className}`} role={aria ? 'img' : undefined} aria-label={aria} aria-hidden={aria ? undefined : 'true'} />;
}
