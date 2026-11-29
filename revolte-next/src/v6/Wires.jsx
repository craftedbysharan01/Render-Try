import { useEffect, useRef } from 'react';
import { REDUCE } from '../shared.jsx';

/* Line wireframes, ported from Daylight and redrawn in ink for a white page.
   Each drawing is a function of (ctx, w, h, t, draw) where draw (0..1) traces the lines in on first view. */
const rY = (p, a) => { const c = Math.cos(a), s = Math.sin(a); return [p[0] * c + p[2] * s, p[1], -p[0] * s + p[2] * c]; };
const rX = (p, a) => { const c = Math.cos(a), s = Math.sin(a); return [p[0], p[1] * c - p[2] * s, p[1] * s + p[2] * c]; };
const circle = (n, f) => Array.from({ length: n + 1 }, (_, i) => f((i / n) * Math.PI * 2));

function projector(w, h, scale, tf, cy = 0.5, cx = 0.5) {
  const D = 4.2;
  return p => { const q = tf(p); const k = D / (D - q[2]); return [w * cx + q[0] * k * scale, h * cy - q[1] * k * scale, q[2]]; };
}

function make(ctx, ink, draw) {
  const rgba = a => `rgba(${ink},${Math.max(0, Math.min(1, a)).toFixed(3)})`;
  const poly = (pts, P, base = 0.5, lw = 1) => {
    const q = pts.map(P);
    const n = Math.max(1, Math.ceil((q.length - 1) * draw));
    for (let i = 1; i <= Math.min(n, q.length - 1); i++) {
      const z = (q[i][2] + q[i - 1][2]) / 2;
      ctx.strokeStyle = rgba(base * (0.3 + 0.7 * (z + 1.6) / 3.2));
      ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(q[i - 1][0], q[i - 1][1]); ctx.lineTo(q[i][0], q[i][1]); ctx.stroke();
    }
    return q;
  };
  const dot = (x, y, r = 3, a = 1, fill) => { ctx.fillStyle = fill || rgba(a * draw); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); };
  const ring = (x, y, r, a = 0.6) => { ctx.strokeStyle = rgba(a * draw); ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); };
  const label = (x, y, s, a = 0.85) => {
    ctx.font = '400 11px "Geist Mono", ui-monospace, monospace';
    const tw = ctx.measureText(s).width, W = ctx.canvas.clientWidth;
    if (x + tw + 10 > W) x = Math.max(8, x - tw - 34);
    if (y < 16) y = 16;
    ctx.fillStyle = `rgba(255,255,255,${(0.82 * draw).toFixed(3)})`;
    ctx.beginPath(); ctx.roundRect(x - 6, y - 12, tw + 12, 18, 5); ctx.fill();
    ctx.fillStyle = rgba(a * draw); ctx.fillText(s, x, y + 1);
  };
  return { poly, dot, ring, label };
}

const CORAL = 'rgba(255,74,61,1)';

export const WIRES = {
  /* Workflows: a torus of run loops, one ring lit per run. */
  torus(ctx, w, h, t, d, ink) {
    const { poly, dot, label } = make(ctx, ink, d);
    const sc = Math.min(w, h) * 0.34;
    const P = projector(w, h, sc, p => rX(rY(p, t * 0.18), 1.05), 0.5);
    const R = 1, r = 0.36, N = 28, hot = Math.floor((t * 1.6) % N);
    for (let i = 0; i < N; i++) {
      const u = (i / N) * Math.PI * 2;
      poly(circle(28, v => [(R + r * Math.cos(v)) * Math.cos(u), r * Math.sin(v), (R + r * Math.cos(v)) * Math.sin(u)]), P, i === hot ? 1.2 : 0.34, i === hot ? 1.4 : 0.9);
    }
    for (const v of [0, Math.PI / 2, Math.PI, -Math.PI / 2]) poly(circle(64, u => [(R + r * Math.cos(v)) * Math.cos(u), r * Math.sin(v), (R + r * Math.cos(v)) * Math.sin(u)]), P, 0.42);
    const hu = (hot / N) * Math.PI * 2, q = P([(R + r) * Math.cos(hu), 0, (R + r) * Math.sin(hu)]);
    dot(q[0], q[1], 3.2); label(q[0] + 12, q[1] - 10, 'run ' + (3200 + Math.floor(t * 1.6)));
  },
  /* Agents: three orbits around one workflow. */
  orbit(ctx, w, h, t, d, ink) {
    const { poly, dot, label } = make(ctx, ink, d);
    const sc = Math.min(w, h) * 0.32;
    const P = projector(w, h, sc, p => rX(rY(p, 0.3 + Math.sin(t * 0.15) * 0.2), 0.42), 0.5);
    const orbs = [[1.25, 0, 0.35], [0.9, 0.5, 0.55], [1.5, -0.35, 0.22]];
    orbs.forEach(([R, tilt]) => poly(circle(90, a => rX([R * Math.cos(a), 0, R * Math.sin(a)], tilt)), P, 0.5));
    for (const k of [0, 1, 2]) poly(circle(30, a => rY([0.16 * Math.cos(a), 0.16 * Math.sin(a), 0], (k * Math.PI) / 3)), P, 0.9);
    orbs.forEach(([R, tilt, sp], i) => {
      for (let j = 0; j < 2; j++) {
        const a = t * sp + j * Math.PI + i;
        const q = P(rX([R * Math.cos(a), 0, R * Math.sin(a)], tilt));
        dot(q[0], q[1], i === 0 && j === 0 ? 3.4 : 2.4, 0.45 + 0.55 * (q[2] + 1.6) / 3.2);
        if (i === 0 && j === 0) label(q[0] + 12, q[1] - 8, 'agent running');
      }
    });
  },
  /* Harness: a sandbox under a dome, on a ground grid. */
  dome(ctx, w, h, t, d, ink) {
    const { poly, dot, label } = make(ctx, ink, d);
    const sc = Math.min(w, h) * 0.36;
    const P = projector(w, h, sc, p => rX(rY(p, t * 0.12), 0.5), 0.66);
    for (let i = -7; i <= 7; i++) { poly([[i * 0.2, 0, -1.4], [i * 0.2, 0, 1.4]], P, 0.2); poly([[-1.4, 0, i * 0.2], [1.4, 0, i * 0.2]], P, 0.2); }
    for (let k = 1; k <= 5; k++) { const a = (k / 6) * Math.PI / 2; poly(circle(60, u => [Math.cos(a) * Math.cos(u), Math.sin(a), Math.cos(a) * Math.sin(u)]), P, 0.5); }
    for (let m = 0; m < 12; m++) { const u = (m / 12) * Math.PI * 2; poly(Array.from({ length: 21 }, (_, i) => { const a = (i / 20) * Math.PI / 2; return [Math.cos(a) * Math.cos(u), Math.sin(a), Math.cos(a) * Math.sin(u)]; }), P, 0.48); }
    const s = 0.22, lift = Math.max(0, Math.sin(t * 0.9)) * 0.18;
    const b = [[-s, 0, -s], [s, 0, -s], [s, 0, s], [-s, 0, s]], tp = b.map(p => [p[0], s * 2 + lift, p[2]]);
    poly([...b, b[0]], P, 1.1, 1.2); poly([...tp, tp[0]], P, 1.1, 1.2); b.forEach((p, i) => poly([p, [p[0], s * 2, p[2]]], P, 1.1, 1.2));
    const top = P([0, 1, 0]); dot(top[0], top[1], 2.6); label(top[0] + 12, top[1] - 4, 'sandbox r-3214, scoped');
  },
  /* Context Management: services as a node graph, a pulse travelling along dependencies. */
  graph(ctx, w, h, t, d, ink) {
    const { poly, dot, ring, label } = make(ctx, ink, d);
    const sc = Math.min(w * 0.85, h) * 0.36;
    const P = projector(w, h, sc, p => rX(rY(p, t * 0.14 + 0.4), 0.38), 0.52, 0.46);
    const N = [[0, 0.15, 0], [-1.05, 0.55, 0.3], [1.0, 0.45, -0.35], [-0.6, -0.55, -0.7], [0.75, -0.6, 0.6], [0.1, -0.15, 1.15], [-1.25, -0.25, -0.2], [0.25, 0.95, -0.9], [1.3, -0.1, 0.4]];
    const E = [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [1, 6], [3, 6], [2, 7], [0, 7], [4, 8], [2, 8], [5, 4], [1, 5]];
    const Q = N.map(P);
    const lerp = (a, b, n = 12) => Array.from({ length: n + 1 }, (_, k) => a.map((v, j) => v + (b[j] - v) * (k / n)));
    E.forEach(([a, b]) => poly(lerp(N[a], N[b]), P, 0.5, 0.9));
    Q.forEach((q, i) => { dot(q[0], q[1], i === 0 ? 4.2 : 2.6, 0.5 + 0.5 * (q[2] + 1.6) / 3.2); if (i !== 0) ring(q[0], q[1], 6, 0.25); });
    ring(Q[0][0], Q[0][1], 14 + Math.sin(t * 2) * 2, 0.45);
    const route = [[6, 1], [1, 0], [0, 4], [4, 8]], seg = (t * 0.7) % route.length, k = Math.floor(seg), f = seg - k;
    const [a, b] = route[k], pa = N[a], pb = N[b];
    const pq = P(pa.map((v, j) => v + (pb[j] - v) * f));
    dot(pq[0], pq[1], 3.4, 1);
    ring(pq[0], pq[1], 8, 0.35);
    label(Q[0][0] + 20, Q[0][1] - 14, 'payments-api, owner: platform');
    label(Q[8][0] + 12, Q[8][1] + 18, 'ledger', 0.7);
  },
  /* IDP and Platform: a socket grid of golden paths; one path rises when it is picked. */
  grid(ctx, w, h, t, d, ink) {
    const { poly, dot, label } = make(ctx, ink, d);
    const sc = Math.min(w, h) * 0.3;
    const P = projector(w, h, sc, p => rX(rY(p, -0.62 + Math.sin(t * 0.12) * 0.12), 0.62), 0.58);
    const cols = 5, rows = 4, s = 0.34, g = 0.1, W = cols * (s + g), H = rows * (s + g);
    const pick = Math.floor(t / 2.4) % (cols * rows), ph = (t % 2.4) / 2.4, up = Math.sin(Math.min(1, ph * 1.4) * Math.PI) * 0.32;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const x = -W / 2 + c * (s + g), z = -H / 2 + r * (s + g), on = r * cols + c === pick, y = on ? up : 0;
      const sq = [[x, y, z], [x + s, y, z], [x + s, y, z + s], [x, y, z + s], [x, y, z]];
      poly(sq, P, on ? 1.2 : 0.42, on ? 1.3 : 0.9);
      if (on && y > 0.01) { [[x, z], [x + s, z], [x + s, z + s], [x, z + s]].forEach(([a, b]) => poly([[a, 0, b], [a, y, b]], P, 0.8)); }
      if (on) { const q = P([x + s / 2, y, z + s / 2]); dot(q[0], q[1], 2.6); if (y > 0.05) label(q[0] + 14, q[1] - 16, 'golden path: spring-boot-3.3'); }
    }
    poly([[-W / 2 - 0.1, -0.06, -H / 2 - 0.1], [W / 2, -0.06, -H / 2 - 0.1], [W / 2, -0.06, H / 2], [-W / 2 - 0.1, -0.06, H / 2], [-W / 2 - 0.1, -0.06, -H / 2 - 0.1]], P, 0.5);
  },
  /* Delivery Intelligence: cycle time per release as bars, shortening week by week. */
  bars(ctx, w, h, t, d, ink) {
    const { poly, dot, label } = make(ctx, ink, d);
    const sc = Math.min(w, h) * 0.3;
    const P = projector(w, h, sc, p => rX(rY(p, -0.55 + Math.sin(t * 0.1) * 0.08), 0.32), 0.7);
    const n = 10, vals = Array.from({ length: n }, (_, i) => 1.5 * Math.pow(0.2 / 1.5, i / (n - 1)) + 0.1);
    const live = Math.floor(t * 1.2) % n;
    const pts = [];
    vals.forEach((v, i) => {
      const x = -1.5 + i * 0.33, s = 0.09, hh = v * Math.min(1, d * 1.2);
      const base = [[x - s, 0, -s], [x + s, 0, -s], [x + s, 0, s], [x - s, 0, s]];
      const top = base.map(p => [p[0], hh, p[2]]);
      const a = i === live ? 1.1 : 0.45;
      poly([...top, top[0]], P, a); base.forEach((p, k) => poly([p, top[k]], P, a * 0.8));
      pts.push([x, hh + 0.12, 0]);
    });
    poly([[-1.75, 0, 0.3], [1.65, 0, 0.3]], P, 0.4);
    poly(pts, P, 0.9, 1.2);
    const q = P(pts[live]); dot(q[0], q[1], 3);
    label(q[0] + 12, q[1] - 12, `cycle time, release ${live + 1}`);
  },
  /* Governance: rings around one line; the run waits at the sign-off ring. */
  rings(ctx, w, h, t, d, ink) {
    const { poly, dot, label } = make(ctx, ink, d);
    const sc = Math.min(w, h) * 0.31;
    const P = projector(w, h, sc, p => rX(rY(p, 0.75 + Math.sin(t * 0.18) * 0.12), 0.2), 0.52);
    poly([[-2, 0, 0], [2, 0, 0]], P, 0.7);
    const xs = [-1.4, -0.7, 0, 0.7, 1.4], gate = 3, cyc = (t % 6) / 6;
    let px;
    if (cyc < 0.45) px = -2 + (cyc / 0.45) * (xs[gate] + 2); else if (cyc < 0.65) px = xs[gate]; else px = xs[gate] + ((cyc - 0.65) / 0.35) * (2 - xs[gate]);
    const held = cyc >= 0.45 && cyc < 0.65;
    xs.forEach((x, i) => {
      const isG = i === gate;
      poly(circle(64, a => [x, 0.62 * Math.sin(a), 0.62 * Math.cos(a)]), P, isG ? (held ? 1.4 : 1) : 0.4, isG ? 1.3 : 0.9);
      if (isG) { const q = P([x, 0.62, 0]); label(q[0] - 40, q[1] - 14, held ? 'waiting for Meera Okafor' : 'sign-off gate', held ? 1 : 0.7); }
    });
    const q = P([px, 0, 0]);
    dot(q[0], q[1], 3.8, 1, held ? CORAL : undefined);
  },
};

/* A canvas drawing: DPR aware, paused off screen, one static frame under reduced motion. */
export function Wire({ kind, className = '', ink = '14,14,15', speed = 1, label }) {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current, f = WIRES[kind];
    if (!cv || !f) return;
    let raf = 0, vis = false, t0 = 0, drawStart = 0, last = 0;
    const paint = (t, d) => {
      const dpr = Math.min(devicePixelRatio || 1, 2), w = cv.clientWidth, h = cv.clientHeight;
      if (!w || !h) return;
      if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
      const ctx = cv.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h); ctx.lineCap = 'round';
      f(ctx, w, h, t, d, ink);
    };
    if (REDUCE) {
      const still = () => paint(3.1, 1);
      still();
      document.fonts?.ready.then(still);
      const ro = new ResizeObserver(still); ro.observe(cv);
      return () => ro.disconnect();
    }
    const loop = now => {
      raf = requestAnimationFrame(loop);
      if (!vis || document.hidden) return;
      if (!drawStart) { drawStart = now; t0 = now - 2000; }
      if (now - last < 1000 / 50) return;
      last = now;
      const d = Math.min(1, (now - drawStart) / 1600), ease = 1 - Math.pow(1 - d, 3);
      paint(((now - t0) / 1000) * speed, ease);
    };
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; }, { rootMargin: '80px' });
    io.observe(cv);
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, [kind]);
  return <canvas ref={ref} className={`wire ${className}`} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : 'true'} />;
}
