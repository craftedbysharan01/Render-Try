import { useLayoutEffect, useRef, useState } from 'react';
import { gsap, REDUCE, COMPONENTS } from '../shared.jsx';
import { Words } from './util.jsx';
import { Wire } from './Wires.jsx';

const IMG = ['workflows', 'harness', 'context', 'idp', 'delivery', 'governance'];
const WIRE = ['torus', 'dome', 'graph', 'grid', 'bars', 'rings'];
const PN = ['RV-101', 'RV-102', 'RV-103', 'RV-104', 'RV-105', 'RV-106'];
const MORE = [
  'Each workflow is a graph of agents, checks and one sign-off gate.',
  'Agents never touch your main branch or your production data.',
  'Agents read the graph before they read the code.',
  'Your platform team publishes golden paths; engineers run them.',
  'See where time goes, run by run and team by team.',
  'It wraps every other part, so nothing ships without a named decision.',
];
const FACTS = [
  [['Library', '33 workflows'], ['Editing', 'Any node, any template'], ['Sources', 'Jira, GitHub, Figma, MCP']],
  [['Sandbox', 'One per run'], ['Access', 'Short-lived, scoped'], ['Teardown', 'Every exit path']],
  [['Graph', 'Services, owners, dependencies'], ['Built from', 'Repositories and tickets'], ['Refresh', 'Every run']],
  [['Portal', 'Browse, run, read evidence'], ['Golden paths', 'Owned by your platform team'], ['Reach', 'One portal for every team']],
  [['Per run', 'Cycle time and outcome'], ['Cost', 'Per outcome'], ['Trends', 'By team and repository']],
  [['Approvers', 'Named, per workflow'], ['Gate', 'One sign-off per run'], ['Record', 'Closes the ticket']],
];
/* Engineering-drawing callouts, in the photographs' own 1400 x 1054 coordinates: [anchor x, anchor y, label x, label y, ref, text]. */
const CALL = [
  [[1096, 190, 1030, 500, 'N-03', 'Build agent, own sandbox'], [880, 360, 1030, 620, 'N-04', 'Test agent, 214 checks'], [600, 536, 1030, 740, 'N-05', 'Sign-off gate, one per run']],
  [[1056, 154, 470, 800, 'L-01', 'Lid: scoped permissions'], [940, 500, 470, 880, 'S-02', 'Seal: nothing leaves the run'], [580, 680, 470, 960, 'T-03', 'Torn down on every exit']],
  [[900, 166, 990, 470, 'P-01', 'Services and owners'], [520, 466, 990, 600, 'P-02', 'Dependencies, 412 edges'], [800, 726, 990, 730, 'P-03', 'Tickets and history']],
  [[940, 326, 980, 640, 'S-01', 'Slot: one golden path'], [760, 626, 980, 770, 'S-02', 'Socket: run from the portal'], [440, 856, 980, 900, 'S-03', 'Thread: evidence attached']],
  [[760, 300, 1150, 160, 'O-01', 'Outcome per run'], [880, 860, 1150, 290, 'T-02', 'Cycle time by team'], [1130, 650, 1150, 420, 'C-03', 'Cost per outcome']],
  [[700, 392, 860, 150, 'A-01', 'Named approver per workflow'], [1280, 352, 860, 215, 'G-02', 'One sign-off gate per run'], [700, 772, 860, 280, 'R-03', 'Audit record closes the ticket']],
];

function Callouts({ i }) {
  const items = CALL[i].map(([ax, ay, lx, ly, ref, txt]) => ({ ax, ay, lx, ly, ref, txt, w: (ref.length + txt.length + 2) * 8.7 + 24 }));
  return (
    <svg className="pt-call" viewBox="0 0 1400 1054" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {items.map(({ ax, ay, lx, ly, ref }, k) => (
        <g key={ref} className="pt-co" style={{ '--k': k }}>
          <path d={`M${ax} ${ay}L${lx - 36} ${ly - 5}H${lx - 6}`} pathLength="1" className="pt-lead" />
          <circle cx={ax} cy={ay} r="9" className="pt-ring" />
          <circle cx={ax} cy={ay} r="2.6" className="pt-dot" />
        </g>
      ))}
      {items.map(({ lx, ly, ref, txt, w }, k) => (
        <g key={ref} className="pt-co" style={{ '--k': k }}>
          <rect x={lx - 6} y={ly - 22} width={w} height="34" rx="4" className="pt-chip" />
          <text x={lx + 6} y={ly}><tspan className="pt-ref">{ref}</tspan>{'  '}{txt}</text>
        </g>
      ))}
    </svg>
  );
}

function Plate({ i, active }) {
  return (
    <div className={`pt-plate${active ? ' on' : ''}`} aria-hidden="true">
      <div className="pt-photo">
        <img src={`./img/m-b-${IMG[i]}.jpg`} alt="" loading={i === 0 ? 'eager' : 'lazy'} />
        <div className="pt-sweep" style={{ '--m': `url(./img/m-b-${IMG[i]}.jpg)` }} />
        <Callouts i={i} />
      </div>
    </div>
  );
}

function Spec({ i }) {
  return (
    <dl className="spec">
      {FACTS[i].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
    </dl>
  );
}

/* Fields' pinned wheel, machined: list and spec on the left, each part's photograph fills the stage with callouts and its wireframe. */
export function Parts() {
  const root = useRef(null), stRef = useRef(null);
  const [act, setAct] = useState(0);
  useLayoutEffect(() => {
    if (REDUCE) return;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', () => {
      const st = gsap.timeline({ scrollTrigger: {
        trigger: root.current.querySelector('.pt-pin'), start: 'top top', end: '+=300%', pin: true, anticipatePin: 1,
        onUpdate: s => {
          setAct(Math.min(5, Math.floor(s.progress * 6)));
          root.current.style.setProperty('--p', s.progress.toFixed(4));
        },
      } }).scrollTrigger;
      stRef.current = st;
      return () => { stRef.current = null; };
    });
    return () => mm.revert();
  }, []);
  const go = i => {
    const st = stRef.current;
    if (!st) { setAct(i); return; }
    window.scrollTo({ top: st.start + ((i + 0.5) / 6) * (st.end - st.start), behavior: REDUCE ? 'auto' : 'smooth' });
  };
  return (
    <section className="pt" id="parts" ref={root} aria-labelledby="pt-h">
      <div className="pt-pin">
        <div className="pt-stage">{IMG.map((_, i) => <Plate key={i} i={i} active={i === act} />)}</div>
        <div className="pt-left">
          <div className="pt-head">
            <Words text="Six parts, one factory" id="pt-h" />
            <p>Every run uses all six. Governance wraps the other five.</p>
          </div>
          <div className="pt-listwrap">
            <span className="pt-prog" aria-hidden="true"><i /></span>
            <ol className="pt-list">
              {COMPONENTS.map(([n], i) => (
                <li key={n}>
                  <button type="button" aria-current={i === act ? 'true' : undefined} onClick={() => go(i)}>
                    <span className="pt-pn">{PN[i]}</span>{n}
                  </button>
                </li>
              ))}
            </ol>
          </div>
          <div className="pt-desc">
            {COMPONENTS.map(([n, d], i) => i === act && (
              <div key={n} className="pt-d">
                <h3>{n}</h3>
                <p>{d} {MORE[i]}</p>
                <Spec i={i} />
              </div>
            ))}
          </div>
        </div>
        <figure className={`pt-fig${act === 3 ? ' top' : ''}`}>
          {WIRE.map((k, i) => <div key={k} className={`pt-wire${i === act ? ' on' : ''}`}>{i === act && <Wire kind={k} />}</div>)}
          <figcaption><span>fig. {act + 1}</span><span>{COMPONENTS[act][0]}, wireframe</span></figcaption>
        </figure>
      </div>
      <div className="pt-stack">
        {COMPONENTS.map(([n, d], i) => (
          <article key={n} className="ps">
            <div className="ps-photo">
              <img src={`./img/m-b-${IMG[i]}.jpg`} alt="" loading="lazy" />
              <div className="ps-wire"><Wire kind={WIRE[i]} /></div>
            </div>
            <p className="pt-pn">{PN[i]}</p>
            <h3>{n}</h3>
            <p>{d} {MORE[i]}</p>
            <Spec i={i} />
          </article>
        ))}
      </div>
    </section>
  );
}
