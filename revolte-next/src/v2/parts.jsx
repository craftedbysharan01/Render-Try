import { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { PROMPTS, REDUCE, gsap, ScrollTrigger } from '../shared.jsx';

export const EASE = 'expo.out';
export const ROMAN = ['I', 'II', 'III', 'IV', 'V'];

/* Seeded random so every tear is ragged but stable between renders. */
function rng(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function tearPaths(seed) {
  const r = rng(seed), N = 160, front = [], fibre = [];
  let y = 22;
  for (let i = 0; i <= N; i++) {
    const x = (i / N) * 1000;
    y += (r() - 0.5) * 6.5 + (22 - y) * 0.06;
    y = Math.max(8, Math.min(34, y));
    const spike = r() < 0.14 ? r() * 7 : 0;
    front.push(`${x.toFixed(1)} ${(y - spike).toFixed(1)}`);
    fibre.push(`${x.toFixed(1)} ${(y - spike - 1.5 - r() * 4.5).toFixed(1)}`);
  }
  return { front: `M0 48L${front.join('L')}L1000 48Z`, fibre: `M0 48L${fibre.join('L')}L1000 48Z` };
}

/* The ragged paper edge: a white fibre layer under the sheet colour, drawn as SVG. */
export function Tear({ seed = 1, side = 'top' }) {
  const p = useMemo(() => tearPaths(seed), [seed]);
  return (
    <svg className={`tear tear-${side}`} viewBox="0 0 1000 48" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d={p.fibre} className="tear-fibre" />
      <path d={p.front} className="tear-front" />
    </svg>
  );
}

/* Typed example prompts that run only while `on` is true. */
export function useTyped(on) {
  const [text, setText] = useState(REDUCE ? PROMPTS[0] : '');
  useEffect(() => {
    if (REDUCE || !on) return;
    let i = 0, n = 0, dir = 1, hold = 0, t;
    const tick = () => {
      const s = PROMPTS[i % PROMPTS.length];
      if (hold > 0) hold--;
      else { n += dir; if (n >= s.length) { dir = -1; hold = 46; } if (n <= 0 && dir === -1) { dir = 1; i++; hold = 8; } }
      setText(s.slice(0, Math.max(0, n)));
      t = setTimeout(tick, dir === 1 ? 36 : 12);
    };
    t = setTimeout(tick, 900);
    return () => clearTimeout(t);
  }, [on]);
  return text;
}

/* Runs `play` once when the element enters. Only hides it first if it starts below the fold,
   so the page is complete at rest when scripts or observers never run. */
export function useOnEnter(ref, hide, play, start = 'top 82%') {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || REDUCE) return;
    if (el.getBoundingClientRect().top < innerHeight * 0.9) return;
    const ctx = gsap.context(() => {
      hide(el);
      ScrollTrigger.create({ trigger: el, start, once: true, onEnter: () => play(el) });
    }, el);
    return () => ctx.revert();
  }, []);
}

/* The page's single reveal: a short blur-rise, used for sheet headings only. */
export function useReveal(ref) {
  useOnEnter(ref,
    el => gsap.set(el.querySelectorAll('[data-rv]'), { opacity: 0, y: 14, filter: 'blur(4px)' }),
    el => gsap.to(el.querySelectorAll('[data-rv]'), { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.8, ease: EASE, stagger: 0.1, clearProps: 'filter' }));
}

export function inView(el, cb) {
  const io = new IntersectionObserver(([e]) => cb(e.isIntersecting), { threshold: 0.15 });
  io.observe(el);
  return () => io.disconnect();
}
