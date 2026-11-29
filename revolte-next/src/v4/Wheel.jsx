import { useLayoutEffect, useRef, useState } from 'react';
import { gsap, REDUCE, COMPONENTS } from '../shared.jsx';
import { Words } from './util.jsx';
import { DIAGRAMS } from './Diagrams.jsx';

const FIELD = ['coral', 'steel', 'moss', 'sky', 'amber', 'graphite'];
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

function Fragment({ i }) {
  if (i === 3) return (
    <div className="frag frag-run" aria-hidden="true">
      <b>Upgrade Spring Boot to 3.3</b><span>14 services, 3 waves</span><em>Run workflow</em>
    </div>
  );
  if (i === 5) return (
    <div className="frag frag-gate" aria-hidden="true"><i />Waiting for Meera to sign off</div>
  );
  return null;
}

function Card({ i, active }) {
  const D = DIAGRAMS[i];
  return (
    <div className={`wc f-${FIELD[i]}${active ? ' on' : ''}`} aria-hidden={active ? undefined : 'true'} style={{ backgroundImage: `url(./img/f-${FIELD[i]}.jpg)` }}>
      <svg viewBox="0 0 320 420" className="dg" role="img" aria-label={`${COMPONENTS[i][0]} diagram`}><D /></svg>
      <Fragment i={i} />
    </div>
  );
}

export function Wheel() {
  const root = useRef(null), stRef = useRef(null);
  const [act, setAct] = useState(0);
  useLayoutEffect(() => {
    if (REDUCE) return;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', () => {
      const st = gsap.timeline({ scrollTrigger: {
        trigger: root.current.querySelector('.wh-pin'), start: 'top top', end: '+=240%', pin: true, anticipatePin: 1,
        onUpdate: s => setAct(Math.min(5, Math.floor(s.progress * 6))),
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
    <section className="wh" id="platform" ref={root} aria-labelledby="wh-h">
      <div className="wh-pin">
        <div className="wh-head">
          <Words text="Six parts, one factory" id="wh-h" />
          <p>Every run uses all six. Governance wraps the other five.</p>
        </div>
        <div className="wh-grid">
          <div className="wh-list">
            <ol style={{ '--a': act }}>
              {COMPONENTS.map(([n], i) => (
                <li key={n}><button type="button" aria-current={i === act ? 'true' : undefined} onClick={() => go(i)}>{n}</button></li>
              ))}
            </ol>
          </div>
          <div className="wh-card">{COMPONENTS.map((_, i) => <Card key={i} i={i} active={i === act} />)}</div>
          <div className="wh-desc">
            {COMPONENTS.map(([n, d], i) => i === act && (
              <div key={n} className="wh-d">
                <h3>{n}</h3>
                <p>{d} {MORE[i]}</p>
                <ul>{FACTS[i].map(f => <li key={f}>{f}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="wh-stack">
        {COMPONENTS.map(([n, d], i) => (
          <article key={n} className="ws">
            <Card i={i} active />
            <h3>{n}</h3>
            <p>{d} {MORE[i]}</p>
            <ul>{FACTS[i].map(f => <li key={f}>{f}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}
