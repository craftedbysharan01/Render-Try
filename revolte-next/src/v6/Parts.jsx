import { useLayoutEffect, useRef, useState } from 'react';
import { gsap, REDUCE, COMPONENTS } from '../shared.jsx';
import { Words } from './util.jsx';
import { Wire } from './Wires.jsx';

const IMG = ['workflows', 'harness', 'context', 'idp', 'delivery', 'governance'];
const WIRE = ['torus', 'dome', 'graph', 'grid', 'bars', 'rings'];
/* Where the line drawing sits on each photograph, so it lands in the negative space. */
const SPOT = ['spot-tr', 'spot-tl', 'spot-tr', 'spot-tr', 'spot-tl', 'spot-tl'];
const MORE = [
  'Each workflow is a graph of agents, checks and one sign-off gate.',
  'Agents never touch your main branch or your production data.',
  'Agents read the graph before they read the code.',
  'Your platform team publishes golden paths; engineers run them.',
  'See where time goes, run by run and team by team.',
  'It wraps every other part, so nothing ships without a named decision.',
];
const FACTS = [
  ['33 workflows in the library', 'Edit any node, fork any template', 'Jira, GitHub and Figma native, the rest through MCP'],
  ['A fresh sandbox for every run', 'Short-lived, scoped permissions', 'Torn down on every exit path'],
  ['Services, owners and dependencies', 'Built from your repositories and tickets', 'Updated on every run'],
  ['Browse, run and read evidence', 'Golden paths your platform team owns', 'One portal for every team'],
  ['Cycle time for every run', 'Cost per outcome', 'Trends by team and repository'],
  ['Named approvers per workflow', 'One sign-off gate per run', 'An audit record that closes the ticket'],
];

function Plate({ i, state, live }) {
  return (
    <div className={`pt ${state}`} aria-hidden="true">
      <img src={`./img/m-w-${IMG[i]}.jpg`} alt="" loading="lazy" />
      <div className={`pt-wire ${SPOT[i]}`}>{live && <Wire kind={WIRE[i]} />}</div>
    </div>
  );
}

export function Parts() {
  const root = useRef(null), stRef = useRef(null);
  const [act, setAct] = useState(0);
  const [prev, setPrev] = useState(-1);
  const set = i => setAct(a => { if (a !== i) setPrev(a); return i; });
  useLayoutEffect(() => {
    if (REDUCE) return;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', () => {
      const st = gsap.timeline({ scrollTrigger: {
        trigger: root.current.querySelector('.pa-pin'), start: 'top top', end: '+=300%', pin: true, anticipatePin: 1,
        onUpdate: s => set(Math.min(5, Math.floor(s.progress * 6))),
      } }).scrollTrigger;
      stRef.current = st;
      return () => { stRef.current = null; };
    });
    return () => mm.revert();
  }, []);
  const go = i => {
    const st = stRef.current;
    if (!st) { set(i); return; }
    window.scrollTo({ top: st.start + ((i + 0.5) / 6) * (st.end - st.start), behavior: REDUCE ? 'auto' : 'smooth' });
  };
  return (
    <section className="pa" id="parts" ref={root} aria-labelledby="pa-h">
      <div className="pa-pin">
        <div className="pa-side">
          <Words text="Six parts, / one *factory*" id="pa-h" />
          <div className="pa-prog" aria-hidden="true"><i style={{ transform: `scaleY(${(act + 1) / 6})` }} /></div>
          <ol className="pa-list">
            {COMPONENTS.map(([n], i) => (
              <li key={n}><button type="button" aria-current={i === act ? 'true' : undefined} onClick={() => go(i)}>{n}</button></li>
            ))}
          </ol>
        </div>
        <div className="pa-stage">
          <div className="pa-plate">
            {COMPONENTS.map((_, i) => <Plate key={i} i={i} live={i === act} state={i === act ? 'on' : i === prev ? 'was' : ''} />)}
          </div>
          <div className="pa-desc">
            {COMPONENTS.map(([n, d], i) => i === act && (
              <div key={n} className="pa-d">
                <h3>{n}</h3>
                <p>{d} {MORE[i]}</p>
                <ul>{FACTS[i].map(f => <li key={f}>{f}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="pa-stack">
        {COMPONENTS.map(([n, d], i) => (
          <article key={n} className="ps">
            <div className="ps-plate">
              <img src={`./img/m-w-${IMG[i]}.jpg`} alt="" loading="lazy" />
              <div className={`pt-wire ${SPOT[i]}`}><Wire kind={WIRE[i]} /></div>
            </div>
            <h3>{n}</h3>
            <p>{d} {MORE[i]}</p>
            <ul>{FACTS[i].map(f => <li key={f}>{f}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}
