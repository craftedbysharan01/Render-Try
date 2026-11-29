import { useLayoutEffect } from 'react';
import { gsap, ScrollTrigger, REDUCE } from '../shared.jsx';

/* cubic-bezier as a GSAP ease, so GSAP and CSS share one curve: (.16,1,.3,1). */
function bezier(x1, y1, x2, y2) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const sx = t => ((ax * t + bx) * t + cx) * t;
  const sy = t => ((ay * t + by) * t + cy) * t;
  const dx = t => (3 * ax * t + 2 * bx) * t + cx;
  return x => {
    if (x <= 0) return 0; if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 6; i++) { const d = dx(t); if (Math.abs(d) < 1e-6) break; t -= (sx(t) - x) / d; }
    return sy(Math.min(1, Math.max(0, t)));
  };
}
export const EASE = bezier(0.16, 1, 0.3, 1);

/* A heading split into words for the page's one reveal: per-word blur rise. */
export function Words({ text, as: Tag = 'h2', className = '', id, lead = false }) {
  const parts = text.split(' ');
  return (
    <Tag className={className} id={id} data-words={lead ? 'lead' : ''}>
      {parts.map((w, i) => <span key={i} className="wd">{w}{i < parts.length - 1 ? ' ' : ''}</span>)}
    </Tag>
  );
}

const HIDDEN = { opacity: 0, y: 12, filter: 'blur(6px)' };
const SHOWN = { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.7, stagger: 0.04, ease: EASE, clearProps: 'filter,transform' };

/* Headings only. Each one is hidden just before it enters, never left hidden if it is already on screen. */
export function useReveal(scope) {
  useLayoutEffect(() => {
    if (REDUCE) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-words]').forEach(el => {
        const words = el.querySelectorAll('.wd');
        if (el.dataset.words === 'lead') { gsap.fromTo(words, HIDDEN, { ...SHOWN, delay: 0.35 }); return; }
        const r = el.getBoundingClientRect();
        if (r.top < innerHeight * 0.9) return;
        gsap.set(words, HIDDEN);
        ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => gsap.to(words, SHOWN) });
      });
    }, scope);
    return () => ctx.revert();
  }, []);
}
