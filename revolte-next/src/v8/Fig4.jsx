import { useLayoutEffect, useRef } from 'react';
import { gsap, ScrollTrigger, REDUCE } from '../shared.jsx';
import { CYCLE } from './data.js';

/* Fig. 4. Proof inside a mood: two bars on one scale, set on a photograph. */
export function Fig4() {
  const root = useRef(null);
  useLayoutEffect(() => {
    if (REDUCE) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({ trigger: '.ch', start: 'top 72%', once: true, onEnter: () => root.current.classList.add('on') });
      gsap.fromTo('.f4-img', { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } });
    }, root);
    return () => ctx.revert();
  }, []);
  const bar = cls => (
    <div className={`ch-bar ${cls}`}>
      {CYCLE.map(([name, w, gate]) => <span key={name} className={gate ? 'gate' : ''} style={{ flexGrow: w }}><em>{name}</em></span>)}
    </div>
  );
  return (
    <section className={`fig f4${REDUCE ? ' on' : ''}`} id="fig-4" ref={root} aria-labelledby="f4-h">
      <div className="wrap">
        <div className="f4-plate">
          <img className="f4-img" src="./img/fb-amber.jpg" alt="" loading="lazy" />
          <div className="f4-grid" aria-hidden="true" />
          <div className="f4-in">
            <header className="f4-head">
              <p className="fh-n">Fig. 4</p>
              <h2 id="f4-h"><span className="f4-up">Up to</span> <span className="f4-8">8x</span> <span className="f4-rest">faster release cycles</span></h2>
              <p className="f4-p">Most of a cycle is waiting: queues, handoffs and rework. Revolte runs those stretches around the clock. The sign-off still belongs to a person.</p>
            </header>
            <figure className="ch">
              <div className="ch-row">
                <p className="ch-lab"><span>One release cycle today</span><span className="num">8 / 8</span></p>
                {bar('full')}
              </div>
              <div className="ch-row">
                <p className="ch-lab"><span>With Revolte running the lifecycle</span><span className="num">1 / 8</span></p>
                {bar('short')}
              </div>
              <ol className="ch-axis" aria-hidden="true">{[0, 1, 2, 3, 4, 5, 6, 7, 8].map(t => <li key={t}><span className="num">{t}</span></li>)}</ol>
              <div className="ch-meta">
                <p className="ch-key"><i className="dia" aria-hidden="true" />Human sign-off, present in both</p>
                <p className="ch-unit">Eighths of today’s cycle</p>
              </div>
              <figcaption>Illustration of the shape of one cycle, not measured customer data.</figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
