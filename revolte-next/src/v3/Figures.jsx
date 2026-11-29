import { useLayoutEffect, useRef, useState } from 'react';
import { USE_CASES } from '../shared.jsx';
import { LINE } from '../common.jsx';
import { WEEK, WORKFLOWS } from './data.js';
import { gsap, ScrollTrigger, Flip, REDUCED } from './motion.js';

/* a. Where the week goes: a 40-hour stacked bar whose non-coding slices hand over to Revolte. */
export function WeekFigure() {
  const ref = useRef(null);
  const [handed, setHanded] = useState(false);
  const auto = useRef(false);
  const total = WEEK.reduce((a, s) => a + s[1], 0);
  let acc = 0;
  const slices = WEEK.map(([name, hrs, code]) => { const s = { name, hrs, code, left: (acc / total) * 100, w: (hrs / total) * 100 }; acc += hrs; return s; });

  useLayoutEffect(() => {
    const st = ScrollTrigger.create({ trigger: ref.current, start: 'top 50%', once: true, onEnter: () => { if (!auto.current) { auto.current = true; setTimeout(() => setHanded(true), 350); } } });
    return () => st.kill();
  }, []);
  useLayoutEffect(() => {
    const q = gsap.utils.selector(ref.current);
    const moving = q('.wk-sl:not(.code)');
    const dy = () => q('.wk-track')[1].offsetTop - q('.wk-track')[0].offsetTop;
    if (REDUCED()) { gsap.set(moving, { y: handed ? dy() : 0 }); return; }
    const tw = gsap.to(moving, { y: handed ? dy() : 0, duration: 0.7, ease: 'tele', stagger: handed ? 0.07 : -0.05 });
    return () => tw.kill();
  }, [handed]);

  return (
    <div className={`fig wk${handed ? ' handed' : ''}`} ref={ref}>
      <div className="fig-top">
        <span className="fig-k">Illustration: one engineer's 40-hour week</span>
        <button type="button" className="tog" aria-pressed={handed} onClick={() => { auto.current = true; setHanded(h => !h); }}>
          {handed ? 'Show the week before' : 'Hand it to Revolte'}
        </button>
      </div>
      <div className="wk-rows">
        <div className="wk-row"><span className="wk-who">Your team</span><div className="wk-track"><span className="wk-free">Time back for design, review and decisions</span>
          <div className="wk-slices" aria-hidden="true">
          {slices.map((s, i) => (
            <span key={s.name} className={`wk-sl${s.code ? ' code' : ''}`} style={{ left: `${s.left}%`, width: `${s.w}%`, '--i': i }}>
              <b>{s.hrs}h</b>
            </span>
          ))}
        </div>
        </div></div>
        <div className="wk-row"><span className="wk-who">Revolte</span><div className="wk-track rv" /></div>
      </div>
      <ul className="wk-legend">
        {slices.map((s, i) => (
          <li key={s.name} className={s.code ? 'code' : ''}><i style={{ '--i': i }} /><span>{s.name}</span><b>{s.hrs}h</b></li>
        ))}
      </ul>
      <p className="sr" role="status">{handed ? 'Revolte takes 32 of 40 hours: handoffs, review waits, test re-runs, security back-and-forth and release paperwork. Writing code, 8 hours, stays with your team.' : 'Writing code is 8 of 40 hours. The other 32 go to handoffs, waiting and paperwork.'}</p>
    </div>
  );
}

/* b. One line, eight stations: who does each station, with a toggle. */
export function LineFigure() {
  const [mode, setMode] = useState('rv');
  const rv = mode === 'rv';
  return (
    <div className={`fig ln ${rv ? 'is-rv' : 'is-as'}`}>
      <div className="fig-top">
        <span className="fig-k" id="ln-k">Who runs each station</span>
        <div className="seg" role="group" aria-labelledby="ln-k">
          <button type="button" aria-pressed={!rv} onClick={() => setMode('as')}>An AI coding assistant</button>
          <button type="button" aria-pressed={rv} onClick={() => setMode('rv')}>Revolte</button>
        </div>
      </div>
      <ol className="ln-grid">
        {LINE.map(([name, , out], i) => {
          const gate = name === 'Sign-off';
          const who = rv ? (gate ? 'Meera signs off' : 'Revolte') : (name === 'Build' ? 'Assistant' : 'You');
          const lit = rv ? !gate : name === 'Build';
          return (
            <li key={name} className={`ln-c${lit ? ' lit' : ''}${gate && rv ? ' gate' : ''}`} style={{ '--i': i }}>
              <span className="ln-n">{name}</span>
              <span className="ln-who">{who}</span>
              <span className="ln-out">{rv ? out : name === 'Build' ? 'Code suggestions' : 'Manual'}</span>
              <span className="ln-bar" aria-hidden="true"><i /></span>
            </li>
          );
        })}
      </ol>
      <p className="ln-sum" role="status">{rv
        ? 'Revolte runs seven stations and stops once, at sign-off, for a named person.'
        : 'An AI coding assistant helps at one station. Your team carries the other seven.'}</p>
    </div>
  );
}

/* A tiny run-shape glyph: the steps of a workflow, with parallel agents stacked. */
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

/* c. The workflow wall: 33 cards, filter chips by job, FLIP on filter. */
export function WallFigure() {
  const [job, setJob] = useState(-1);
  const grid = useRef(null);
  const flip = useRef(null);
  const shown = job < 0 ? WORKFLOWS.length : WORKFLOWS.filter(w => w[0] === job).length;
  const pick = j => {
    if (j === job) return;
    if (!REDUCED()) flip.current = Flip.getState(grid.current.querySelectorAll('.wf'));
    setJob(j);
  };
  useLayoutEffect(() => {
    const state = flip.current;
    if (!state) return;
    flip.current = null;
    const tl = Flip.from(state, {
      duration: 0.55, ease: 'tele', absoluteOnLeave: true, prune: true,
      onEnter: els => gsap.fromTo(els, { opacity: 0, scale: 0.96, filter: 'blur(3px)' }, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.5, ease: 'tele', stagger: 0.02 }),
      onLeave: els => gsap.to(els, { opacity: 0, scale: 0.96, duration: 0.2, ease: 'power1.out' }),
    });
    tl.eventCallback('onComplete', () => ScrollTrigger.refresh());
    return () => tl.progress(1);
  }, [job]);
  useLayoutEffect(() => { if (REDUCED()) ScrollTrigger.refresh(); }, [job]);

  return (
    <div className="fig wall">
      <div className="chips" role="group" aria-label="Filter workflows by job">
        <button type="button" aria-pressed={job < 0} onClick={() => pick(-1)}>All<b>33</b></button>
        {USE_CASES.map(([name, , n], j) => (
          <button type="button" key={name} aria-pressed={job === j} onClick={() => pick(j)}>{name}<b>{n}</b></button>
        ))}
      </div>
      <p className="wall-count" role="status">
        <b>{shown}</b> {shown === 1 ? 'workflow' : 'workflows'}{job >= 0 ? ` in ${USE_CASES[job][0].toLowerCase()}` : ' across eight jobs'}
      </p>
      <ul className="wall-grid" ref={grid}>
        {WORKFLOWS.map(([j, name, steps]) => {
          const off = job >= 0 && j !== job;
          return (
            <li key={name} className={`wf${off ? ' off' : ''}`} data-flip-id={name} aria-hidden={off || undefined}>
              <RunGlyph steps={steps} />
              <b>{name}</b>
              <span className="wf-meta"><span>{USE_CASES[j][0]}</span><span className="wf-n">{steps.length} steps{steps.includes('g') ? ', 1 sign-off' : ''}</span></span>
            </li>
          );
        })}
      </ul>
      <p className="wall-key" aria-hidden="true">
        <span><RunGlyph steps="a" />Agent step</span><span><RunGlyph steps="p" />Parallel sandboxes</span><span><RunGlyph steps="g" />Sign-off</span><span><RunGlyph steps="s" />Ship</span><span><RunGlyph steps="e" />Evidence</span>
      </p>
    </div>
  );
}

/* d. Release cadence: a year of releases as a barcode, with an odometer for 8x. */
const hand = [5, 14, 23, 31, 40, 49];
const rv = Array.from({ length: 52 }, (_, i) => i).filter(i => ![0, 13, 26, 39].includes(i));
export function CadenceFigure() {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const q = gsap.utils.selector(ref.current);
    if (REDUCED()) { gsap.set(q('.odo-col'), { yPercent: -87.5 }); return; }
    const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 60%', once: true } });
    tl.fromTo(q('.cd-a i'), { scaleY: 0 }, { scaleY: 1, duration: 0.5, ease: 'tele', stagger: 0.09 }, 0)
      .fromTo(q('.cd-b i'), { scaleY: 0 }, { scaleY: 1, duration: 0.4, ease: 'tele', stagger: 0.022 }, 0.3)
      .fromTo(q('.odo-col'), { yPercent: 0 }, { yPercent: -87.5, duration: 1.6, ease: 'tele' }, 0.3);
    return () => tl.kill();
  }, []);
  return (
    <div className="fig cd" ref={ref}>
      <div className="cd-head">
        <div className="odo" aria-label="Up to 8x faster release cycles" role="img">
          <span className="odo-win" aria-hidden="true"><span className="odo-col">{[1, 2, 3, 4, 5, 6, 7, 8].map(n => <span key={n}>{n}</span>)}</span></span>
          <span className="odo-x" aria-hidden="true">x</span>
        </div>
        <p className="cd-claim">Up to 8x faster release cycles</p>
      </div>
      <div className="cd-rows">
        <div className="cd-row"><span className="cd-who">By hand<b>6 releases</b></span>
          <div className="cd-code cd-a" aria-hidden="true">{hand.map(i => <i key={i} style={{ left: `${(i + 0.5) / 52 * 100}%` }} />)}</div></div>
        <div className="cd-row"><span className="cd-who">With Revolte<b>48 releases</b></span>
          <div className="cd-code cd-b" aria-hidden="true">{rv.map(i => <i key={i} style={{ left: `${(i + 0.5) / 52 * 100}%` }} />)}</div></div>
        <div className="cd-axis" aria-hidden="true"><span>Jan</span><span>Apr</span><span>Jul</span><span>Oct</span><span>Dec</span></div>
      </div>
      <p className="fig-k">Illustration: a year of releases for one service. Each mark is a release.</p>
    </div>
  );
}
