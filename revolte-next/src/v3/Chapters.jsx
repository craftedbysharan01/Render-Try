import { useLayoutEffect, useRef, useState } from 'react';
import { SIGNUP } from '../shared.jsx';
import { CHAPTERS } from './data.js';
import { WeekFigure, LineFigure, WallFigure, CadenceFigure } from './Figures.jsx';
import { gsap, ScrollTrigger, REDUCED } from './motion.js';

const COPY = {
  week: ['Where the week goes', 'In a typical engineering week, writing code is the small slice. The rest goes to handoffs, waiting for review, re-running tests, security back-and-forth and release paperwork. That is the part Revolte takes.', WeekFigure],
  line: ['One line, eight stations', 'An AI coding assistant helps at one station: build. Revolte runs the whole line, from intake to evidence, and stops once for a named person to sign off.', LineFigure],
  wall: ['33 workflows, eight jobs', 'Every workflow is a run you can read step by step, fork and edit. Pick a job to see what is ready today.', WallFigure],
  cadence: ['Release cadence', 'When the work between commits runs on its own, releases stop waiting for the calendar. Teams ship small changes, often, with evidence attached.', CadenceFigure],
};

/* The chapter rail: sticky on the left, the current chapter lit; figures reveal by clip-path scrub. */
export default function Chapters() {
  const root = useRef(null);
  const [cur, setCur] = useState(0);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.chap').forEach((el, i) => {
        ScrollTrigger.create({ trigger: el, start: 'top 55%', end: 'bottom 55%', onToggle: s => s.isActive && setCur(i) });
      });
      if (REDUCED()) return;
      gsap.utils.toArray('.chap .fig-clip').forEach(el => {
        gsap.fromTo(el, { clipPath: 'inset(-30px -30px -30px 72%)' }, {
          clipPath: 'inset(-30px -30px -30px 0%)', ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 92%', end: 'top 55%', scrub: 0.6 },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const go = (e, id) => {
    e.preventDefault();
    document.getElementById(`ch-${id}`)?.scrollIntoView({ behavior: REDUCED() ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <section className="ch" ref={root} aria-labelledby="ch-h">
      <h2 id="ch-h" className="sr">How the factory changes an engineering week</h2>
      <div className="wrap ch-grid">
        <nav className="ch-rail" aria-label="Chapters">
          <ol>
            {CHAPTERS.map(([id, title, sub], i) => (
              <li key={id} className={i === cur ? 'cur' : i < cur ? 'past' : ''}>
                <a href={`#ch-${id}`} onClick={e => go(e, id)} aria-current={i === cur ? 'step' : undefined}>
                  <span className="ch-t">{title}</span><span className="ch-s">{sub}</span>
                </a>
              </li>
            ))}
          </ol>
          <a className="btn btn-p ch-cta" href={SIGNUP}>Start free</a>
        </nav>
        <div className="ch-body">
          {CHAPTERS.map(([id]) => {
            const [h, p, Fig] = COPY[id];
            return (
              <article key={id} id={`ch-${id}`} className={`chap chap-${id}`}>
                <h3 data-reveal>{h}</h3>
                <p data-reveal>{p}</p>
                <div className="fig-clip"><Fig /></div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
