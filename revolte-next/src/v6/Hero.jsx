import { forwardRef, useLayoutEffect, useRef } from 'react';
import { ArrowUpRight, ArrowUp } from '@phosphor-icons/react';
import { gsap, REDUCE, DEMO, CUSTOMERS } from '../shared.jsx';
import { useGhost, toSignup } from '../common.jsx';
import { Words, SLOW } from './util.jsx';

/* The prompt: a double-bezel porcelain card. Outer shell is frosted, the core is white. */
export const Prompt = forwardRef(function Prompt({ id, value, onChange }, ref) {
  const ghost = useGhost(value);
  return (
    <form className="pc" onSubmit={e => { e.preventDefault(); toSignup(value || ghost); }}>
      <div className="pc-core">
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
          <button type="submit" className="btn btn-go" data-magnet>
            Start free<span className="btn-ic" aria-hidden="true"><ArrowUp size={13} weight="bold" /></span>
          </button>
        </div>
      </div>
    </form>
  );
});

export function DemoLink({ className = '' }) {
  return (
    <a className={`demo ${className}`} href={DEMO}>
      Book a demo<ArrowUpRight size={14} weight="regular" aria-hidden="true" />
    </a>
  );
}

export function Hero({ value, onChange, inputRef }) {
  const root = useRef(null);
  useLayoutEffect(() => {
    if (REDUCE) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.hero-img', { scale: 1.14, yPercent: 2 }, { scale: 1.02, yPercent: 0, duration: 2.6, ease: SLOW });
      gsap.fromTo('.hero-plate', { clipPath: 'inset(3% 3% 3% 3% round 40px)' }, { clipPath: 'inset(0% 0% 0% 0% round 28px)', duration: 1.8, ease: SLOW });
      gsap.from('.hero-cat, .hero .pc, .hero .demo', { opacity: 0, y: 16, duration: 1, ease: SLOW, stagger: 0.09, delay: 0.75 });
      const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true };
      gsap.to('.hero-media', { yPercent: 14, ease: 'none', scrollTrigger: st });
      gsap.to('.hero-copy', { y: -60, opacity: 0.0, ease: 'none', scrollTrigger: { ...st, end: '70% top' } });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section className="hero" ref={root} aria-labelledby="h1">
      <div className="hero-plate">
        <div className="hero-media"><img className="hero-img" src="./img/m-w-hero.jpg" alt="" fetchpriority="high" /></div>
        <div className="hero-copy">
          <p className="hero-cat">The AI SDLC Platform for engineering teams</p>
          <Words as="h1" id="h1" text="Your always-on / Software *Factory*" lead />
          <div className="pc-wrap"><Prompt id="p-hero" value={value} onChange={onChange} ref={inputRef} /></div>
          <DemoLink />
        </div>
      </div>
      <div className="logos">
        <p className="logos-h">Used by engineering teams at</p>
        <ul>
          {CUSTOMERS.slice(0, 7).map(([f, n]) => (
            <li key={f}><img src={`./logos/${f === 'DCB.svg' ? 'dcb-white.png' : f}`} alt={n} className={f === 'DCB.svg' ? 'raster' : undefined} /></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
