import { useEffect, useLayoutEffect } from 'react';
import { gsap, ScrollTrigger, REDUCE } from '../shared.jsx';

/* cubic-bezier as a GSAP ease, so GSAP and CSS share one curve: (.22,1,.36,1). */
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
export const EASE = bezier(0.22, 1, 0.36, 1);
export const SLOW = bezier(0.16, 1, 0.3, 1);

/* A heading split into words. Words wrapped in *asterisks* are set in Zodiak italic. */
export function Words({ text, as: Tag = 'h2', className = '', id, lead = false }) {
  const parts = text.split(' ');
  return (
    <Tag className={className} id={id} data-words={lead ? 'lead' : ''}>
      {parts.map((w, i) => {
        const it = /^\*.*\*[.,]?$/.test(w);
        const clean = w.replace(/\*/g, '');
        const sp = i < parts.length - 1 ? ' ' : '';
        if (w === '/') return <br key={i} />;
        return <span key={i} className="wd">{it ? <em>{clean}</em> : clean}{parts[i + 1] === '/' ? '' : sp}</span>;
      })}
    </Tag>
  );
}

const HIDDEN = { opacity: 0, yPercent: 40, filter: 'blur(8px)' };
const SHOWN = { opacity: 1, yPercent: 0, filter: 'blur(0px)', duration: 1.1, stagger: 0.06, ease: EASE, clearProps: 'filter,transform' };

export function useReveal(scope) {
  useLayoutEffect(() => {
    if (REDUCE) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-words]').forEach(el => {
        const words = el.querySelectorAll('.wd');
        if (el.dataset.words === 'lead') { gsap.fromTo(words, HIDDEN, { ...SHOWN, delay: 0.25 }); return; }
        const r = el.getBoundingClientRect();
        if (r.top < innerHeight * 0.9) return;
        gsap.set(words, HIDDEN);
        ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: () => gsap.to(words, SHOWN) });
      });
      gsap.utils.toArray('[data-rise]').forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.top < innerHeight * 0.92) return;
        gsap.set(el, { opacity: 0, y: 24 });
        ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => gsap.to(el, { opacity: 1, y: 0, duration: 1, ease: EASE, clearProps: 'transform' }) });
      });
    }, scope);
    return () => ctx.revert();
  }, []);
}

/* Magnetic pull on primary buttons: up to 6px toward the pointer, springs back on leave. */
export function useMagnet(scope) {
  useEffect(() => {
    if (REDUCE || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const els = [...scope.current.querySelectorAll('[data-magnet]')];
    const offs = els.map(el => {
      const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
      const move = e => { const r = el.getBoundingClientRect(); xTo(((e.clientX - r.left) / r.width - 0.5) * 10); yTo(((e.clientY - r.top) / r.height - 0.5) * 8); };
      const leave = () => { xTo(0); yTo(0); };
      el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave);
      return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); };
    });
    return () => offs.forEach(f => f());
  }, []);
}
