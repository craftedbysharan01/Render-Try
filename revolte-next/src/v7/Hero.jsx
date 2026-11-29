import { forwardRef, useLayoutEffect, useRef } from 'react';
import { ArrowUp } from '@phosphor-icons/react';
import { gsap, REDUCE, DEMO, CUSTOMERS } from '../shared.jsx';
import { useGhost, toSignup } from '../common.jsx';
import { Words, EASE } from './util.jsx';

/* The prompt: a double-bezel anodised card. Outer shell is the machined frame, inner core holds the textarea. */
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
          <button type="submit" className="btn btn-go">Start free<span className="btn-ic"><ArrowUp size={13} weight="bold" aria-hidden="true" /></span></button>
        </div>
      </div>
    </form>
  );
});

export function Logos() {
  return (
    <div className="logos">
      <p className="logos-h">Running in engineering teams at</p>
      <ul>
        {CUSTOMERS.slice(0, 7).map(([f, n]) => (
          <li key={f}><img src={`./logos/${f === 'DCB.svg' ? 'dcb-white.png' : f}`} alt={n} className={f === 'DCB.svg' ? 'raster' : undefined} /></li>
        ))}
      </ul>
    </div>
  );
}

/* Hero: centred copy over the black upper half of the module photograph; its lit edge runs under the prompt. */
export function Hero({ value, onChange, inputRef }) {
  const root = useRef(null);
  useLayoutEffect(() => {
    if (REDUCE) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.hero-plate', { opacity: 0, scale: 1.06, yPercent: 4 }, { opacity: 1, scale: 1, yPercent: 0, duration: 2.2, ease: EASE });
      gsap.from('.hero-cat, .pc-wrap, .hero-demo', { opacity: 0, y: 14, duration: 0.9, ease: EASE, stagger: 0.09, delay: 0.55 });
      const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true };
      gsap.to('.hero-plate', { yPercent: 10, ease: 'none', scrollTrigger: st });
      gsap.to('.hero-copy', { y: -60, opacity: 0.15, ease: 'none', scrollTrigger: { ...st, end: '60% top' } });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section className="hero" ref={root} aria-labelledby="h1">
      <div className="hero-plate" aria-hidden="true">
        <img className="hero-img" src="./img/m-b-hero.jpg" alt="" fetchpriority="high" />
        <div className="hero-sweep" style={{ '--m': 'url(./img/m-b-hero.jpg)' }} />
      </div>
      <div className="hero-copy">
        <p className="hero-cat">The AI SDLC Platform for engineering teams</p>
        <Words as="h1" id="h1" text="Your always-on Software Factory" lead />
        <div className="pc-wrap"><Prompt id="p-hero" value={value} onChange={onChange} ref={inputRef} /></div>
        <a className="hero-demo" href={DEMO}>Book a demo</a>
      </div>
      <div className="hero-spec" aria-hidden="true">
        <span>RV-07</span><span>anodised, 6061-T6</span><span>tol. ±0.01 mm</span>
      </div>
    </section>
  );
}
