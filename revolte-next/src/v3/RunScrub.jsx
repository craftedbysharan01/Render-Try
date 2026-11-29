import { useLayoutEffect, useRef, useState } from 'react';
import { mountConsole, consoleProgress } from '../console.js';
import '../console.css';
import { RUN_STEPS } from './data.js';
import { gsap, ScrollTrigger, REDUCED } from './motion.js';

/* The one full product screen. Scroll drives the run's progress; the step list follows in step. */
export default function RunScrub() {
  const root = useRef(null);
  const screen = useRef(null);
  const con = useRef(null);
  const [stage, setStage] = useState(REDUCED() ? 5 : 0);

  useLayoutEffect(() => {
    con.current = mountConsole(screen.current, 'run');
    screen.current.removeAttribute('aria-hidden');
    screen.current.setAttribute('role', 'img');
    screen.current.setAttribute('aria-label', 'The Revolte run view for PAY-482: the ticket thread on the left, a progress list and four sandbox lanes on the right.');
    const apply = p => {
      const t = Math.min(0.99, 0.02 + p * 0.97);
      consoleProgress(con.current, t);
      setStage(Math.min(5, Math.floor(t * 6)));
    };
    if (REDUCED()) { apply(1); return; }
    apply(0);
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', () => {
      ScrollTrigger.create({ trigger: root.current.querySelector('.run-pin'), start: 'top top', end: '+=150%', pin: true, scrub: true, onUpdate: s => apply(s.progress) });
    });
    mm.add('(max-width: 899px)', () => {
      ScrollTrigger.create({ trigger: screen.current, start: 'top 85%', end: 'bottom 25%', scrub: true, onUpdate: s => apply(s.progress) });
    });
    return () => mm.revert();
  }, []);

  return (
    <section className="run" ref={root} aria-labelledby="run-h">
      <div className="run-pin">
        <div className="wrap">
          <div className="run-head">
            <h2 id="run-h" data-reveal>From ticket to sign-off</h2>
            <p data-reveal>Follow one Jira bug through a real run. Scroll to move it forward. It stops at sign-off until a person decides.</p>
          </div>
          <div className="run-grid">
            <ol className="run-steps">
              {RUN_STEPS.map(([t, d], i) => (
                <li key={t} className={`${i === stage ? 'now' : ''}${i < stage ? ' done' : ''}${i === 5 ? ' gate' : ''}`} aria-current={i === stage ? 'step' : undefined}>
                  <span className="rs-i" aria-hidden="true">{i + 1}</span>
                  <span><b>{t}</b><small>{d}</small></span>
                </li>
              ))}
            </ol>
            <div className="run-screen"><div ref={screen} className="product" /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
