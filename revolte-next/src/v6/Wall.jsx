import { useLayoutEffect, useRef, useState } from 'react';
import { Flip } from 'gsap/Flip';
import { ArrowUpRight } from '@phosphor-icons/react';
import { gsap, ScrollTrigger, REDUCE, USE_CASES } from '../shared.jsx';
import { Words, EASE } from './util.jsx';

gsap.registerPlugin(Flip);

/* 33 workflows by job. Step strings: t trigger, a agent, p parallel agents, g sign-off gate, s ship, e evidence. */
const WORKFLOWS = [
  [0, 'Epic to stories', 'taage'], [0, 'Estimate and risk review', 'tapge'],
  [1, 'Jira bug to fix', 'taapgse'], [1, 'Figma frame to front end', 'tapagse'], [1, 'Feature from a spec', 'taapagse'],
  [1, 'API endpoint from a contract', 'taapgse'], [1, 'Pull request review', 'tapae'], [1, 'Feature flag rollout', 'tagsse'],
  [2, 'Unit tests for legacy code', 'tapage'], [2, 'Flaky test triage', 'taaae'], [2, 'Selenium to Playwright', 'tappgse'],
  [2, 'Contract tests from OpenAPI', 'tapgse'], [2, 'Regression suite refresh', 'tapae'],
  [3, 'Critical CVE fix', 'tapagse'], [3, 'Secrets sweep', 'tpage'], [3, 'Dependency upgrade', 'taapgse'],
  [3, 'Performance regression hunt', 'taapae'], [3, 'Accessibility fixes', 'tapagse'], [3, 'Licence compliance check', 'tape'],
  [4, 'Spring Boot upgrade', 'tappagse'], [4, 'AngularJS to React', 'tapppagse'], [4, 'Database migration with parity', 'taappgse'],
  [5, 'Fleet-wide config change', 'tpppgse'], [5, 'Logging library swap', 'tappgse'], [5, 'Node runtime upgrade', 'tpppgse'],
  [5, 'CI pipeline rollout', 'tappgse'], [5, 'Base image refresh', 'tppgse'],
  [6, 'Incident triage', 'taae'], [6, 'Alert to root cause', 'tapae'], [6, 'Runbook from an incident', 'taage'], [6, 'Rollback with evidence', 'tagse'],
  [7, 'Codebase health assessment', 'tpppae'], [7, 'Security posture review', 'tppage'],
];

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
      duration: 0.7, ease: EASE, absoluteOnLeave: true, prune: true,
      onEnter: els => gsap.fromTo(els, { opacity: 0, scale: 0.94, filter: 'blur(4px)' }, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.6, ease: EASE, stagger: 0.025, clearProps: 'filter' }),
      onLeave: els => gsap.to(els, { opacity: 0, scale: 0.94, duration: 0.25, ease: 'power1.out' }),
    });
    tl.eventCallback('onComplete', () => ScrollTrigger.refresh());
    return () => tl.progress(1);
  }, [job]);
  useLayoutEffect(() => {
    if (REDUCE) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.wf', { opacity: 0, y: 30, rotate: (i) => (i % 3 - 1) * 1.4 }, {
        opacity: 1, y: 0, rotate: 0, duration: 0.9, ease: EASE, stagger: { each: 0.018, from: 'start' }, clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '.wl-grid', start: 'top 80%', once: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section className="wl" id="use-cases" ref={root} aria-labelledby="wl-h">
      <div className="wl-side">
        <Words text="33 workflows, / ready to *run*" id="wl-h" />
        <p data-rise>Pick one to start with. It drops into the prompt at the top of the page, ready to run.</p>
        <div className="chips" role="group" aria-label="Filter workflows by job">
          <button type="button" aria-pressed={job < 0} onClick={() => pick(-1)}>All jobs<b>33</b></button>
          {USE_CASES.map(([name, , n], j) => (
            <button type="button" key={name} aria-pressed={job === j} onClick={() => pick(j)}>{name}<b>{n}</b></button>
          ))}
        </div>
      </div>
      <div className="wl-main">
        <p className="wl-count" role="status">
          <b>{shown}</b> {shown === 1 ? 'workflow' : 'workflows'}{job >= 0 ? ` in ${USE_CASES[job][0].toLowerCase()}` : ' across eight jobs'}
        </p>
        <ul className="wl-grid" ref={grid}>
          {WORKFLOWS.map(([j, name, steps]) => {
            const off = job >= 0 && j !== job;
            return (
              <li key={name} className={`wf${off ? ' off' : ''}`} data-flip-id={name} hidden={off || undefined}>
                <button type="button" onClick={() => onStart(`${name} on acme/payments`)}>
                  <span className="wf-top"><RunGlyph steps={steps} /><ArrowUpRight size={14} aria-hidden="true" className="wf-go" /></span>
                  <b>{name}</b>
                  <span className="wf-meta"><span>{USE_CASES[j][0]}</span><span className="mono">{steps.length} steps{steps.includes('g') ? ', 1 sign-off' : ''}</span></span>
                  <span className="sr">, start with this workflow</span>
                </button>
              </li>
            );
          })}
        </ul>
        <p className="wl-key" aria-hidden="true">
          <span><RunGlyph steps="a" />Agent step</span><span><RunGlyph steps="p" />Parallel sandboxes</span><span><RunGlyph steps="g" />Sign-off</span><span><RunGlyph steps="s" />Ship</span><span><RunGlyph steps="e" />Evidence</span>
        </p>
      </div>
    </section>
  );
}
