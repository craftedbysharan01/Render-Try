import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from '@phosphor-icons/react';
import { REDUCE, USE_CASES } from '../shared.jsx';
import { Words } from './util.jsx';

export const JOB_PROMPTS = [
  'Turn epic PAY-12 into stories with cost and risk for each',
  'Build PAY-490 and raise a reviewed pull request',
  'Migrate the checkout tests from Enzyme to Testing Library',
  'Fix every critical CVE in payments-api before Friday',
  'Upgrade Spring Boot to 3.3 across every payments service',
  'Roll the new logging library out to all 40 repositories in waves',
  'Triage incident INC-2207 against the live codebase',
  'Assess the ledger service and give me a ranked backlog',
];
const CROP = [['coral', '20% 60%'], ['steel', '50% 40%'], ['moss', '30% 70%'], ['amber', '70% 50%'], ['graphite', '50% 30%'], ['coral', '80% 30%'], ['steel', '10% 80%'], ['moss', '80% 40%']];
const DWELL = 6000;

export function Jobs({ onStart }) {
  const [act, setAct] = useState(0);
  const [hold, setHold] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [seen, setSeen] = useState(false);
  const root = useRef(null), tabs = useRef([]);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    io.observe(root.current);
    return () => io.disconnect();
  }, []);
  const running = !REDUCE && !hold && !userPaused && seen;
  const pick = (i, focus) => { setAct(i); if (focus) tabs.current[i]?.focus(); };
  const onKey = e => {
    const n = USE_CASES.length;
    const map = { ArrowRight: act + 1, ArrowDown: act + 1, ArrowLeft: act - 1, ArrowUp: act - 1, Home: 0, End: n - 1 };
    if (!(e.key in map)) return;
    e.preventDefault();
    pick((map[e.key] + n) % n, true);
  };
  const [name, line, count] = USE_CASES[act];
  return (
    <section className="jb" id="use-cases" ref={root} aria-labelledby="jb-h"
      onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}
      onFocus={() => setHold(true)} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setHold(false); }}>
      <div className="jb-head">
        <Words text="Eight jobs it already does" id="jb-h" />
        <button type="button" className="jb-pause" onClick={() => setUserPaused(p => !p)} hidden={REDUCE}>
          {userPaused ? <Play size={12} weight="fill" aria-hidden="true" /> : <Pause size={12} weight="fill" aria-hidden="true" />}
          {userPaused ? 'Play the tour' : 'Pause the tour'}
        </button>
      </div>
      <div className="jb-tabs" role="tablist" aria-label="Use cases" onKeyDown={onKey}>
        {USE_CASES.map(([n], i) => (
          <button key={n} ref={el => (tabs.current[i] = el)} role="tab" id={`jt-${i}`} aria-controls="jp" aria-selected={i === act}
            tabIndex={i === act ? 0 : -1} className="jb-tab" onClick={() => pick(i)}>
            {n}
            <span className="jb-bar" aria-hidden="true">
              {i === act && <i key={act} className={running ? 'run' : 'hold'} style={{ animationDuration: `${DWELL}ms` }}
                onAnimationEnd={() => setAct((act + 1) % USE_CASES.length)} />}
            </span>
          </button>
        ))}
      </div>
      <div className={`jb-panel f-${CROP[act][0]}`} id="jp" role="tabpanel" aria-labelledby={`jt-${act}`} style={{ backgroundImage: `url(./img/f-${CROP[act][0]}.jpg)`, backgroundPosition: CROP[act][1] }}>
        <div className="jb-in" key={act}>
          <p className="jb-count">{count} workflows</p>
          <p className="jb-name">{name}</p>
          <p className="jb-line">{line}</p>
          <button type="button" className="btn btn-w" onClick={() => onStart(JOB_PROMPTS[act])}>Start with this</button>
        </div>
      </div>
    </section>
  );
}
