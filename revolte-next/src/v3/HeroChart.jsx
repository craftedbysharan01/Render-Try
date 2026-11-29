import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { heroRuns } from './data.js';
import { gsap, REDUCED } from './motion.js';

/* The hero's release chart. It builds itself once: axis, falling streaks, labelled runs,
   then a line through what shipped while everything else dims. The markup is the final state. */
const MAXH = 48;

function smooth(pts) {
  if (pts.length < 2) return '';
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d;
}

export default function HeroChart() {
  const wrap = useRef(null);
  const svg = useRef(null);
  const played = useRef(false);
  const [w, setW] = useState(0);
  const runs = useMemo(heroRuns, []);

  useLayoutEffect(() => {
    const el = wrap.current;
    const ro = new ResizeObserver(([e]) => setW(Math.round(e.contentRect.width)));
    ro.observe(el);
    setW(Math.round(el.getBoundingClientRect().width));
    return () => ro.disconnect();
  }, []);

  const narrow = w < 640;
  const h = narrow ? 230 : 300;
  const pad = { l: narrow ? 34 : 44, r: narrow ? 12 : 20, t: 18, b: 30 };
  const X = x => pad.l + x * (w - pad.l - pad.r);
  const Y = y => pad.t + (1 - y / MAXH) * (h - pad.t - pad.b);
  const ship = runs.filter(r => r.ship);
  const line = smooth(ship.map(r => [X(r.x), Y(r.y)]));
  /* Labels: shipped runs first, then a few others; skip any that would collide or sit in the faded top band. */
  const first = ship[0], last = ship[ship.length - 1];
  const boxes = [];
  const hit = b => boxes.some(o => b.x < o.x + o.w && b.x + b.w > o.x && b.y < o.y + o.h && b.y + b.h > o.y);
  const endBox = { x: X(last.x) - 130, y: Y(last.y) + 8, w: 132, h: 16 };
  boxes.push(endBox, { x: X(first.x) - 40, y: Y(first.y) - 6, w: 34, h: 14 });
  /* On wide screens the prompt box covers the top of the chart's centre. */
  const covered = b => !narrow && b.y < 96 && b.x + b.w > w * 0.22 && b.x < w * 0.78;
  const cand = [...ship.filter((_, i) => i % (narrow ? 2 : 1) === 0), ...(narrow ? [] : runs.filter((r, i) => !r.ship && i % 5 === 2))];
  const labels = [];
  for (const r of cand) {
    if (labels.length >= (narrow ? 4 : 13)) break;
    const tw = r.name.length * 6.7 + 2, x0 = X(r.x), y0 = Y(r.y);
    const right = x0 + 7 + tw < w - pad.r;
    const b = { x: right ? x0 + 6 : x0 - 6 - tw, y: y0 - 18, w: tw, h: 14 };
    if (b.y < pad.t || covered(b) || hit(b)) continue;
    boxes.push(b);
    labels.push({ r, right, x: right ? x0 + 7 : x0 - 7, y: y0 - 7 });
  }

  useLayoutEffect(() => {
    if (!w || played.current) return;
    played.current = true;
    if (REDUCED()) return;
    const q = gsap.utils.selector(svg.current);
    const tl = gsap.timeline({ defaults: { ease: 'tele' } });
    tl.fromTo(q('.hc-ax'), { opacity: 0 }, { opacity: 1, duration: 0.5, stagger: 0.03 }, 0)
      .fromTo(q('.hc-axis'), { scaleX: 0 }, { scaleX: 1, duration: 0.6, transformOrigin: '0 0' }, 0)
      .fromTo(q('.hc-st'), { opacity: 0, scaleY: 0 }, { opacity: 0.85, scaleY: 1, duration: 0.32, transformOrigin: '50% 0%', stagger: { each: 0.011, from: 'random' } }, 0.25)
      .to(q('.hc-st'), { opacity: 0, attr: (i, el) => ({ y1: el.getAttribute('y2') }), duration: 0.5, stagger: { each: 0.006, from: 'random' } }, 1.1)
      .fromTo(q('.hc-dot'), { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: 0.4, transformOrigin: 'center', stagger: { each: 0.006, from: 'random' } }, 1.15)
      .fromTo(q('.hc-lbl'), { opacity: 0, filter: 'blur(3px)' }, { opacity: 1, filter: 'blur(0px)', duration: 0.6, stagger: 0.035 }, 1.45)
      .fromTo(q('.hc-line'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.3, ease: 'power2.inOut' }, 1.85)
      .fromTo(q('.hc-dot.off'), { opacity: 1 }, { opacity: 0.32, duration: 0.6 }, 2.0)
      .fromTo(q('.hc-lbl.off'), { opacity: 1 }, { opacity: 0.34, duration: 0.6 }, 2.0)
      .fromTo(q('.hc-dot.on'), { fill: '#8f969e' }, { fill: '#b9d3e6', duration: 0.5, stagger: 0.1 }, 1.95)
      .fromTo(q('.hc-end'), { opacity: 0, filter: 'blur(3px)' }, { opacity: 1, filter: 'blur(0px)', duration: 0.6 }, 2.9);
    return () => tl.kill();
  }, [w]);

  const weeks = Array.from({ length: 12 }, (_, i) => i);
  return (
    <figure className="hc" ref={wrap}>
      {w > 0 && (
        <svg ref={svg} width={w} height={h} viewBox={`0 0 ${w} ${h}`} role="img"
          aria-label="Illustrative chart of one team's quarter. Each mark is a run. A line through the shipped releases falls from about 44 hours to about 6 hours from ticket to production.">
          {[12, 24, 36, 48].map(v => (
            <g key={v} className="hc-ax">
              <line x1={pad.l} x2={w - pad.r} y1={Y(v)} y2={Y(v)} className="hc-grid" />
              <text x={pad.l - 8} y={Y(v) + 4} textAnchor="end" className="hc-tick">{v}h</text>
            </g>
          ))}
          <line x1={pad.l} x2={w - pad.r} y1={h - pad.b} y2={h - pad.b} className="hc-axis" />
          {weeks.filter(i => !narrow || i % 3 === 0).map(i => (
            <text key={i} x={X((i + 0.5) / 12)} y={h - 10} textAnchor="middle" className="hc-tick hc-ax">Week {i + 1}</text>
          ))}
          {runs.map((r, i) => <line key={'s' + i} className="hc-st" x1={X(r.x)} x2={X(r.x)} y1={pad.t} y2={Y(r.y)} />)}
          <path d={line} className="hc-line-soft hc-line" pathLength="1" />
          <path d={line} className="hc-line" pathLength="1" />
          {runs.map((r, i) => <circle key={'d' + i} className={`hc-dot ${r.ship ? 'on' : 'off'}`} cx={X(r.x)} cy={Y(r.y)} r={r.ship ? 3.2 : 2.2} />)}
          {labels.map(({ r, right, x, y }) => (
            <text key={'l' + r.name + r.wk} className={`hc-lbl ${r.ship ? 'on' : 'off'}`} x={x} y={y} textAnchor={right ? 'start' : 'end'}>{r.name}</text>
          ))}
          <g className="hc-end">
            <text x={X(first.x) - 8} y={Y(first.y) + 4} textAnchor="end" className="hc-note">{Math.round(first.y)}h</text>
            <text x={X(last.x) + 2} y={Y(last.y) + 20} textAnchor="end" className="hc-note">{Math.round(last.y)}h to production</text>
          </g>
        </svg>
      )}
      {!w && <div style={{ height: 300 }} />}
      <figcaption>Illustration: one team's quarter, hours from ticket to production. Each mark is a run. The line follows what shipped.</figcaption>
    </figure>
  );
}
