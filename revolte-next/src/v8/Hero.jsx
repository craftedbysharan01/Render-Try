import { forwardRef, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ArrowUp } from '@phosphor-icons/react';
import { gsap, REDUCE, DEMO } from '../shared.jsx';
import { useGhost, toSignup } from '../common.jsx';
import { LOGOS } from './data.js';

/* The prompt card: a real textarea, typed examples until the visitor types. */
export const Prompt = forwardRef(function Prompt({ id, value, onChange }, ref) {
  const ghost = useGhost(value);
  return (
    <form className="pc" onSubmit={e => { e.preventDefault(); toSignup(value || ghost); }}>
      <label className="sr" htmlFor={id}>Describe the work for Revolte</label>
      <div className="pc-f">
        <textarea ref={ref} id={id} rows={2} value={value} onChange={e => onChange(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); e.currentTarget.form.requestSubmit(); } }} />
        {!value && <div className="pc-g" aria-hidden="true">{ghost}<i /></div>}
      </div>
      <div className="pc-r">
        <span className="pc-src">
          <img src="./logos/jira.svg" alt="" /><img src="./logos/github.svg" alt="" /><img src="./logos/figma.svg" alt="" />
          <span>Reads Jira, GitHub and Figma</span>
        </span>
        <button type="submit" className="btn btn-w">Start free<ArrowUp size={14} weight="bold" aria-hidden="true" /></button>
      </div>
    </form>
  );
});

const STOPS = [['Intent', 0], ['Plan', 0.25], ['Build and test', 0.5], ['Approval gate', 0.75], ['Sign-off', 1]];
const RAMP = ' .·:-=+*#';

/* Small deterministic value noise for the globe's surface. */
function hash(x, y) { let h = (x * 374761393 + y * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
function noise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

/* Arc and globe geometry for a box of W by H pixels. */
function geometry(W, H, compact) {
  const small = W < 720;
  const aw = small ? W - 64 : Math.min(W * 0.72, compact ? 860 : 1040);
  const x0 = (W - aw) / 2, x1 = x0 + aw, cx = W / 2;
  const rise = Math.max(small ? 46 : 70, aw * 0.1);
  const yp = small ? 62 : 72, yb = yp + rise;
  const at = t => ({ x: x0 + aw * t, y: yb - 4 * t * (1 - t) * rise });
  /* The globe's limb passes just under the arc's peak and under both of its feet. */
  const gx = cx - (x0 - aw * 0.1), gy = yb + 10 - (yp + 14);
  const R = (gx * gx + gy * gy) / (2 * gy);
  return { W, H, small, x0, x1, cx, yp, yb, rise, at, R, gcy: yp + 14 + R, d: `M${x0} ${yb} Q${cx} ${yb - 2 * rise} ${x1} ${yb}` };
}

/* The horizon: a dithered globe on canvas, an arc with five stops in SVG over it. */
export function Horizon({ compact = false }) {
  const box = useRef(null), cv = useRef(null), svg = useRef(null);
  const [size, setSize] = useState(null);
  useLayoutEffect(() => {
    const el = box.current;
    const measure = () => setSize(s => (s && s[0] === el.clientWidth && s[1] === el.clientHeight) ? s : [el.clientWidth, el.clientHeight]);
    measure();
    const ro = new ResizeObserver(measure); ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const g = useMemo(() => size && size[0] > 0 ? geometry(size[0], size[1], compact) : null, [size, compact]);

  /* Globe: characters shaded as a sphere cap. On first view a thin halftone edge rises from the bottom and leaves the globe behind it. */
  useEffect(() => {
    if (!g) return;
    const c = cv.current, dpr = Math.min(2, window.devicePixelRatio || 1);
    c.width = Math.round(g.W * dpr); c.height = Math.round(g.H * dpr);
    const ctx = c.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const CW = g.small ? 6 : 7, CH = g.small ? 10 : 11;
    const cols = Math.ceil(g.W / CW), rows = Math.ceil(g.H / CH);
    const draw = (p, rot) => {
      ctx.clearRect(0, 0, g.W, g.H);
      ctx.fillStyle = '#0b0c0d';
      ctx.beginPath(); ctx.arc(g.cx, g.gcy, g.R, 0, Math.PI * 2); ctx.fill();
      ctx.font = `${g.small ? 9 : 10}px "Geist Mono", ui-monospace, monospace`;
      ctx.textBaseline = 'middle'; ctx.textAlign = 'center';
      const BAND = 64, front = (g.H + BAND) * (1 - p) - BAND;
      for (let j = 0; j < rows; j++) {
        const y = j * CH + CH / 2;
        if (y < front) continue;
        const k = Math.min(1, (y - front) / BAND);
        for (let i = 0; i < cols; i++) {
          const x = i * CW + CW / 2, dx = x - g.cx, dy = y - g.gcy, d2 = dx * dx + dy * dy;
          if (d2 > g.R * g.R) continue;
          const depth = g.R - Math.sqrt(d2);
          /* Distance over the surface from the limb, so rows compress towards the horizon. */
          const s = g.R * Math.asin(Math.min(1, Math.sqrt(2 * depth / g.R)));
          const n = noise(dx / 46 + rot, s / 15) * 0.65 + noise(dx / 9 + rot * 5, s / 5) * 0.35;
          const limb = Math.exp(-depth / (g.small ? 46 : 78));
          const b = (0.12 + 0.88 * limb) * (0.3 + 0.9 * n);
          if (p < 1 && k < 1) {
            /* Inside the rising edge the cells are halftone dots. */
            const r = (1 - k) * CW * 0.52 * (0.4 + b);
            ctx.fillStyle = `rgba(255,255,255,${0.16 + 0.5 * b})`;
            ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
            if (k < 0.55) continue;
          }
          const ci = Math.min(RAMP.length - 1, Math.floor(b * RAMP.length * 1.15));
          if (ci <= 0) continue;
          const a = Math.min(0.78, 0.1 + b * 0.8) * (p < 1 ? k : 1);
          const warm = limb * 0.75;
          ctx.fillStyle = `rgba(${255},${Math.round(255 - 62 * warm)},${Math.round(255 - 104 * warm)},${a.toFixed(3)})`;
          ctx.fillText(RAMP[ci], x, y);
        }
      }
    };
    if (REDUCE) { draw(1, 0); return; }
    let raf = 0, timer = 0, rot = 0, seen = false, vis = false, dead = false;
    const drift = () => { if (dead) return; if (vis && !document.hidden) { rot += 0.012; draw(1, rot); } timer = setTimeout(drift, 110); };
    const reveal = () => {
      const t0 = performance.now(), DUR = 1100;
      const frame = now => {
        if (dead) return;
        const t = Math.min(1, (now - t0) / DUR);
        draw(1 - Math.pow(1 - t, 3), 0);
        if (t < 1) raf = requestAnimationFrame(frame); else drift();
      };
      raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => {
      vis = e.isIntersecting;
      if (vis && !seen) { seen = true; (document.fonts?.ready || Promise.resolve()).then(() => setTimeout(reveal, compact ? 0 : 250)); }
    }, { threshold: 0.15 });
    io.observe(c);
    if (c.dataset.done) { seen = true; draw(1, 0); drift(); } else c.dataset.done = '1';
    return () => { dead = true; cancelAnimationFrame(raf); clearTimeout(timer); io.disconnect(); };
  }, [g]);

  /* Arc: draws left to right, stops pop in order, then a token loops and waits at the gate. */
  useLayoutEffect(() => {
    if (!g || REDUCE) return;
    const ctx = gsap.context(() => {
      const tok = svg.current.querySelector('.hz-tok'), gate = svg.current.querySelector('.hz-gate');
      const pos = { t: 0 };
      const place = () => { const q = g.at(pos.t); tok.setAttribute('transform', `translate(${q.x} ${q.y})`); };
      const loop = gsap.timeline({ repeat: -1, paused: true, repeatDelay: 0.6 });
      loop.set(pos, { t: 0, onComplete: place }).set(tok, { opacity: 0 })
        .to(tok, { opacity: 1, duration: 0.3 })
        .to(pos, { t: 0.75, duration: 4.2, ease: 'power1.inOut', onUpdate: place }, '<')
        .to(gate, { scale: 1.35, duration: 0.45, ease: 'power2.out', yoyo: true, repeat: 3, transformOrigin: '50% 50%' })
        .to(pos, { t: 1, duration: 1.4, ease: 'power1.inOut', onUpdate: place })
        .to(tok, { opacity: 0, duration: 0.4 });
      const intro = gsap.timeline({ paused: true, onComplete: () => loop.play() });
      intro.fromTo('.hz-arc', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.3, ease: 'power2.inOut' }, 0.5)
        .fromTo('.hz-node', { scale: 0 }, { scale: 1, duration: 0.45, ease: 'back.out(2.4)', stagger: 0.26, transformOrigin: '50% 50%' }, 0.6)
        .fromTo('.hz-lab', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', stagger: 0.26 }, 0.7);
      const io = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) { if (intro.progress() === 0) intro.play(); else if (intro.progress() === 1) loop.play(); } else loop.pause();
      }, { threshold: 0.2 });
      io.observe(svg.current);
      return () => io.disconnect();
    }, svg);
    return () => ctx.revert();
  }, [g]);

  return (
    <div className={`hz${compact ? ' hz-c' : ''}`} ref={box}>
      {g && <div className="hz-glow" style={{ top: g.yp + 14, width: g.small ? '150%' : Math.min(g.W, 1500) }} aria-hidden="true" />}
      <canvas ref={cv} className="hz-cv" aria-hidden="true" />
      {g && (
        <svg ref={svg} className="hz-svg" width={g.W} height={g.H} viewBox={`0 0 ${g.W} ${g.H}`} role="img"
          aria-label="A run rises from intent through plan, build and test, to an approval gate and a human sign-off">
          <path className="hz-arc" d={g.d} pathLength="1" />
          {STOPS.map(([name, t], i) => {
            const q = g.at(t), gate = i === 3;
            const lead = g.small ? (i === 2 ? 34 : 18) : 26;
            const anchor = g.small && i === 0 ? 'start' : g.small && i === 4 ? 'end' : 'middle';
            const tx = anchor === 'start' ? q.x - 4 : anchor === 'end' ? q.x + 4 : q.x;
            return (
              <g key={name}>
                <g className="hz-lab">
                  <line className="hz-lead" x1={q.x} y1={q.y - 10} x2={q.x} y2={q.y - 10 - lead} />
                  <text x={tx} y={q.y - 18 - lead} textAnchor={anchor} className={gate ? 'gate' : ''}>{name}</text>
                </g>
                {gate
                  ? <rect className="hz-node hz-gate" x={q.x - 6} y={q.y - 6} width="12" height="12" transform={`rotate(45 ${q.x} ${q.y})`} />
                  : <rect className="hz-node" x={q.x - 4} y={q.y - 4} width="8" height="8" />}
              </g>
            );
          })}
          <g className="hz-tok" opacity="0"><circle r="8" className="halo" /><circle r="3" /></g>
        </svg>
      )}
    </div>
  );
}

export function Hero({ value, onChange, inputRef }) {
  const root = useRef(null);
  useLayoutEffect(() => {
    if (REDUCE) return;
    const ctx = gsap.context(() => {
      gsap.from('.hero-cat, .hero h1, .pc-wrap, .hero-demo, .hero-logos', { opacity: 0, y: 10, duration: 0.8, ease: 'power3.out', stagger: 0.09, delay: 0.1, clearProps: 'transform' });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section className="hero" ref={root} data-nav="dark" aria-labelledby="h1">
      <div className="hero-mid">
        <p className="hero-cat">The AI SDLC Platform for engineering teams</p>
        <h1 id="h1">Your always-on Software Factory</h1>
        <div className="pc-wrap"><Prompt id="p-hero" value={value} onChange={onChange} ref={inputRef} /></div>
        <a className="hero-demo" href={DEMO}>Book a demo</a>
      </div>
      <Horizon />
      <div className="hero-logos">
        <p className="sr">Used by engineering teams at</p>
        <ul>
          {LOGOS.map(([f, n, h]) => <li key={f}><img src={`./logos/${f}`} alt={n} style={{ height: h }} /></li>)}
        </ul>
      </div>
    </section>
  );
}
