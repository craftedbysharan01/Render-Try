import { useLayoutEffect, useRef } from 'react';
import { ScrollTrigger, REDUCE } from '../shared.jsx';
import { Words } from './util.jsx';

const BY_HAND = [
  ['Handoffs between product, dev and QA', '2.5 days'],
  ['Building and testing the change', '2 days'],
  ['Waiting for code review', '3 days'],
  ['Re-running flaky tests', '1.5 days'],
  ['Security back-and-forth', '2 days'],
  ['Release paperwork', '1 day'],
];
const WITH = [
  ['Plan, build and test in sandboxes', '0.5 day'],
  ['Security re-scan and evidence', '0.25 day'],
  ['Waiting for sign-off: Meera O.', '0.5 day', true],
  ['Ship through your pipeline', '0.25 day'],
];

function Slip({ title, rows, total, className, base }) {
  return (
    <div className={`v1-slip ${className}`}>
      <h3>{title}</h3>
      <ul>
        {rows.map(([k, v, g], i) => (
          <li key={k} className={g ? 'gate' : ''} style={{ '--d': `${base + i * 280}ms` }}><div><span>{k}</span><b>{v}</b></div></li>
        ))}
        <li className="v1-slip-total" style={{ '--d': `${base + rows.length * 280 + 120}ms` }}><div><span>Total</span><b>{total}</b></div></li>
      </ul>
    </div>
  );
}

export function Receipt() {
  const root = useRef(null);
  useLayoutEffect(() => {
    if (REDUCE) return;
    const el = root.current;
    if (el.getBoundingClientRect().top < innerHeight * 0.7) return; // already in view: show the result as is
    el.classList.add('armed');
    const st = ScrollTrigger.create({ trigger: el, start: 'top 65%', once: true, onEnter: () => el.classList.add('play') });
    return () => { st.kill(); el.classList.remove('armed', 'play'); };
  }, []);
  return (
    <section className="v1-rc" ref={root}>
      <div className="v1-rc-l">
        <Words>Up to 8x faster release cycles</Words>
        <div className="v1-odo" aria-hidden="true">
          <span className="v1-odo-col"><span className="v1-odo-strip">{[1, 2, 3, 4, 5, 6, 7, 8].map(n => <span key={n}>{n}</span>)}</span></span>
          <span className="v1-odo-x">x</span>
        </div>
        <p>Most of a release cycle is waiting. Revolte takes the waiting out and keeps the one step that needs a person.</p>
        <p className="v1-note">Illustration of one typical cycle. Your numbers will differ.</p>
      </div>
      <div className="v1-rc-r">
        <Slip className="v1-slip-a" title="One release cycle, by hand" rows={BY_HAND} total="12 days" base={150} />
        <Slip className="v1-slip-b" title="The same change, with Revolte" rows={WITH} total="1.5 days" base={150 + 7 * 280 + 300} />
      </div>
    </section>
  );
}
