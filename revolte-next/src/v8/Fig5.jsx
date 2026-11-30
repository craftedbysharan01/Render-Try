import { useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight } from '@phosphor-icons/react';
import { ScrollTrigger, REDUCE } from '../shared.jsx';
import { JOBS, WORKFLOWS } from './data.js';
import { FigHead } from './parts.jsx';

/* Dial geometry: 33 ticks in eight arcs, one unit of angle per tick and a wider gap between arcs. */
const GAP = 1.6, UNIT = 360 / (WORKFLOWS.length + JOBS.length * GAP);
const TICKS = [], MID = [];
{
  let a = 0;
  JOBS.forEach((_, j) => {
    const mine = WORKFLOWS.map((w, i) => [w, i]).filter(([w]) => w[0] === j);
    a += (GAP * UNIT) / 2;
    const start = a;
    mine.forEach(([, i]) => { TICKS[i] = a + UNIT / 2; a += UNIT; });
    MID[j] = (start + a) / 2;
    a += (GAP * UNIT) / 2;
  });
}
const R = 300;

/* Fig. 5. A dial used as navigation: turn it to a job, read its workflows, send one to the prompt. */
export function Fig5({ onStart }) {
  const id = useId();
  const root = useRef(null), dial = useRef(null), tabs = useRef([]);
  const [sel, setSel] = useState(1);
  const [rot, setRot] = useState(-MID[1]);
  const [drag, setDrag] = useState(null);
  const [hotW, setHotW] = useState(-1);
  const list = useMemo(() => WORKFLOWS.map((w, i) => [w, i]).filter(([w]) => w[0] === sel), [sel]);
  /* Always turn the short way round. */
  const turnTo = j => {
    setSel(j);
    setRot(r => { let d = (-MID[j] - r) % 360; if (d > 180) d -= 360; if (d < -180) d += 360; return r + d; });
  };
  const key = e => {
    const k = e.key, n = JOBS.length;
    const j = k === 'ArrowDown' || k === 'ArrowRight' ? (sel + 1) % n : k === 'ArrowUp' || k === 'ArrowLeft' ? (sel + n - 1) % n : k === 'Home' ? 0 : k === 'End' ? n - 1 : -1;
    if (j < 0) return;
    e.preventDefault(); turnTo(j); tabs.current[j]?.focus({ preventScroll: true });
  };
  /* Drag to turn; on release the nearest job settles under the pointer line. */
  const angle = e => { const b = dial.current.getBoundingClientRect(); return Math.atan2(e.clientY - (b.top + b.height / 2), e.clientX - (b.left + b.width / 2)) * 180 / Math.PI; };
  const down = e => { if (e.button) return; setDrag({ a: angle(e), r: rot, moved: false }); };
  const move = e => {
    if (!drag) return;
    let d = angle(e) - drag.a; if (d > 180) d -= 360; if (d < -180) d += 360;
    if (!drag.moved && Math.abs(d) < 2) return;
    if (!drag.moved) { e.currentTarget.setPointerCapture?.(e.pointerId); setDrag({ ...drag, moved: true }); }
    setRot(drag.r + d);
  };
  const up = () => {
    if (!drag) return;
    if (drag.moved) {
      let best = 0, bd = 1e9;
      MID.forEach((m, j) => { let d = Math.abs(((m + rot) % 360 + 540) % 360 - 180); if (d < bd) { bd = d; best = j; } });
      turnTo(best);
    }
    setDrag(null);
  };
  useLayoutEffect(() => {
    if (REDUCE) return;
    const st = ScrollTrigger.create({ trigger: root.current, start: 'top 65%', once: true, onEnter: () => root.current.classList.add('on') });
    return () => st.kill();
  }, []);
  return (
    <section className={`fig f5${REDUCE ? ' on' : ''}`} id="fig-5" ref={root} aria-labelledby="f5-h">
      <div className="wrap">
        <div className="f5-plate">
          <img className="f5-img" src="./img/fb-sea.jpg" alt="" loading="lazy" />
          <div className="f5-grid" aria-hidden="true" />
          <div className="f5-in">
            <div className={`dl${drag?.moved ? ' dragging' : ''}`} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
              <div className="dl-turn" ref={dial} style={{ transform: `rotate(${rot}deg)` }}>
                <svg viewBox={`${-R - 60} ${-R - 60} ${2 * R + 120} ${2 * R + 120}`} aria-hidden="true">
                  <circle r={R - 34} className="dl-ring" />
                  <circle r="5" className="dl-hub" />
                  {TICKS.map((a, i) => {
                    const on = WORKFLOWS[i][0] === sel, hot = hotW === i;
                    return <line key={i} className={`dl-tick${on ? ' on' : ''}${hot ? ' hot' : ''}`} x1={R - 22} x2={R + (hot ? 12 : on ? 4 : -6)} transform={`rotate(${a})`} />;
                  })}
                  {MID.map((m, j) => <line key={j} className="dl-sep" x1={R - 34} x2={R + 12} transform={`rotate(${m - (WORKFLOWS.filter(w => w[0] === j).length + GAP) * UNIT / 2})`} />)}
                </svg>
                <ul className="dl-names" aria-hidden="true">
                  {WORKFLOWS.map((w, i) => <li key={w[1]} className={`${w[0] === sel ? 'on' : ''}${hotW === i ? ' hot' : ''}`} style={{ '--a': `${TICKS[i]}deg` }}>{w[1]}</li>)}
                </ul>
                <div role="tablist" aria-label="Jobs" aria-orientation="vertical" className="dl-tabs" onKeyDown={key}>
                  {JOBS.map(([name], j) => (
                    <button key={name} ref={el => { tabs.current[j] = el; }} role="tab" type="button" id={`${id}t${j}`} aria-selected={sel === j} aria-controls={`${id}p`}
                      tabIndex={sel === j ? 0 : -1} className={sel === j ? 'on' : ''} style={{ '--a': `${MID[j]}deg` }}
                      onClick={() => { if (!drag?.moved) turnTo(j); }}>
                      {name}<span className="num" aria-hidden="true">{String(WORKFLOWS.filter(w => w[0] === j).length).padStart(2, '0')}</span>
                    </button>
                  ))}
                </div>
              </div>
              <span className="dl-point" aria-hidden="true" />
            </div>
            <div className="f5-side">
              <FigHead n={5} id="f5-h" title="33 workflows, eight jobs" dark>
                Turn the dial to a job. Pick a workflow and it becomes your first prompt.
              </FigHead>
              <div role="tabpanel" id={`${id}p`} aria-labelledby={`${id}t${sel}`} className="wf" key={sel}>
                <p className="wf-job">{JOBS[sel][1]}</p>
                <ul>
                  {list.map(([w, i]) => (
                    <li key={w[1]}>
                      <button type="button" onClick={() => onStart(`Run the workflow "${w[1]}" on our main repository`)}
                        onPointerEnter={() => setHotW(i)} onPointerLeave={() => setHotW(-1)} onFocus={() => setHotW(i)} onBlur={() => setHotW(-1)}>
                        <span>{w[1]}</span><span className="wf-go">Use as prompt<ArrowUpRight size={14} aria-hidden="true" /></span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
