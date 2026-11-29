import { useLayoutEffect, useRef, useState } from 'react';
import { Flip } from 'gsap/Flip';
import { gsap, ScrollTrigger, REDUCE, USE_CASES } from '../shared.jsx';
import { Words, EASE } from './util.jsx';
import { WORKFLOWS } from './data.js';

gsap.registerPlugin(Flip);

/* A run's shape as a glyph. t trigger, a agent, p parallel agents, g sign-off gate, s ship, e evidence. */
function RunGlyph({ steps }) {
  const gap = 13, w = steps.length * gap + 6;
  return (
    <svg className="glyph" width={w} height="22" viewBox={`0 0 ${w} 22`} aria-hidden="true">
      <line x1="5" x2={w - 5} y1="11" y2="11" />
      {[...steps].map((c, i) => {
        const x = 5 + i * gap;
        if (c === 't') return <circle key={i} cx={x} cy="11" r="3" className="g-t" />;
        if (c === 'p') return <g key={i} className="g-p"><circle cx={x} cy="4" r="2" /><circle cx={x} cy="11" r="2" /><circle cx={x} cy="18" r="2" /><line x1={x} x2={x} y1="4" y2="18" /></g>;
        if (c === 'g') return <rect key={i} x={x - 3} y="8" width="6" height="6" rx="1" className="g-g" />;
        if (c === 's') return <path key={i} d={`M${x - 3} 14 L${x} 8 L${x + 3} 14`} className="g-s" />;
        if (c === 'e') return <rect key={i} x={x - 3} y="8" width="6" height="6" rx="1" className="g-e" />;
        return <circle key={i} cx={x} cy="11" r="2.2" className="g-a" />;
      })}
    </svg>
  );
}

const promptFor = name => `Run the ${name.toLowerCase()} workflow on acme/payments`;

/* 33 workflows on a hairline grid. Filter by job; cards settle with FLIP; a card fills the hero prompt. */
export function Wall({ onStart }) {
  const [job, setJob] = useState(-1);
  const grid = useRef(null), flip = useRef(null), root = useRef(null);
  const shown = job < 0 ? WORKFLOWS.length : WORKFLOWS.filter(w => w[0] === job).length;
  const pick = j => {
    if (j === job) return;
    if (!REDUCE) flip.current = Flip.getState(grid.current.querySelectorAll('.wf'));
    setJob(j);
  };
  useLayoutEffect(() => {
    const state = flip.current;
    if (!state) { ScrollTrigger.refresh(); return; }
    flip.current = null;
    const tl = Flip.from(state, {
      duration: 0.6, ease: EASE, absoluteOnLeave: true, prune: true,
      onEnter: els => gsap.fromTo(els, { opacity: 0, y: 12, filter: 'blur(3px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.55, ease: EASE, stagger: 0.025, clearProps: 'filter' }),
      onLeave: els => gsap.to(els, { opacity: 0, duration: 0.2, ease: 'power1.out' }),
    });
    tl.eventCallback('onComplete', () => ScrollTrigger.refresh());
    return () => tl.progress(1);
  }, [job]);
  useLayoutEffect(() => {
    if (REDUCE) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.wf', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7, ease: EASE, stagger: { each: 0.018, from: 'start' },
        scrollTrigger: { trigger: '.wall-grid', start: 'top 82%', once: true } });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section className="wall" id="use-cases" ref={root} aria-labelledby="wall-h">
      <div className="wall-head">
        <Words text="33 workflows, ready to run" id="wall-h" />
        <p>Eight jobs across the lifecycle. Pick one and it becomes your first prompt.</p>
      </div>
      <div className="chips" role="group" aria-label="Filter workflows by job">
        <button type="button" aria-pressed={job < 0} onClick={() => pick(-1)}>All<b>33</b></button>
        {USE_CASES.map(([name, , n], j) => (
          <button type="button" key={name} aria-pressed={job === j} onClick={() => pick(j)}>{name}<b>{n}</b></button>
        ))}
      </div>
      <p className="wall-count" role="status">
        <b>{String(shown).padStart(2, '0')}</b> {shown === 1 ? 'workflow' : 'workflows'}{job >= 0 ? ` in ${USE_CASES[job][0].toLowerCase()}` : ' across eight jobs'}
      </p>
      <ul className="wall-grid" ref={grid}>
        {WORKFLOWS.map(([j, name, steps], idx) => {
          const off = job >= 0 && j !== job;
          return (
            <li key={name} className={`wf${off ? ' off' : ''}`} data-flip-id={name}>
              <button type="button" onClick={() => onStart(promptFor(name))} aria-label={`${name}. Use as my prompt`}>
                <span className="wf-top"><span className="wf-id">WF-{String(idx + 1).padStart(3, '0')}</span><RunGlyph steps={steps} /></span>
                <b>{name}</b>
                <span className="wf-meta"><span>{USE_CASES[j][0]}</span><span className="wf-n">{steps.length} steps{steps.includes('g') ? ', 1 sign-off' : ''}</span></span>
                <span className="wf-go" aria-hidden="true">Use as prompt</span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className="wall-key" aria-hidden="true">
        <span><RunGlyph steps="a" />Agent step</span><span><RunGlyph steps="p" />Parallel sandboxes</span><span><RunGlyph steps="g" />Sign-off</span><span><RunGlyph steps="s" />Ship</span><span><RunGlyph steps="e" />Evidence</span>
      </p>
    </section>
  );
}
