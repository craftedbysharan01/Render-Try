import { useLayoutEffect, useRef } from 'react';
import { DEMO } from '../shared.jsx';
import Prompt from './Prompt.jsx';
import { gsap, REDUCED } from './motion.js';

/* Final CTA: small metric and artefact cards in columns that converge on a repeated prompt. */
const spark = pts => `M${pts.map((v, i) => `${i * 14},${30 - v}`).join(' L')}`;
const CARDS = [
  { k: 'Runs this week', v: '214', n: 'across 9 repositories' },
  { k: 'Cycle time', s: [6, 8, 7, 11, 12, 15, 14, 19, 21, 24], n: 'last 10 weeks, illustrative' },
  { k: 'Harness', rows: [['reproduce', 'done'], ['fix payments-api', 'done'], ['tests ledger', '82%'], ['re-scan', '40%']] },
  { k: 'Tests', v: '248', n: 'passed, 0 failed' },
  { k: 'Sign-off', gate: 'Waiting for Meera Oduya', n: 'Platform lead, payments-api' },
  { k: 'Pull request #3172', v: 'Merged', n: '3 files, +41 −12' },
  { k: 'Releases this quarter', bars: 22 },
  { k: 'Re-scan after fix', v: '0', n: 'new findings' },
  { k: 'Spring Boot 3.3', v: '14 of 18', n: 'services upgraded' },
  { k: 'Context', v: '2,184', n: 'files read for PAY-482' },
  { k: 'Plan', rows: [['Understand the ticket', '14s'], ['Reproduce the bug', '48s'], ['Fix in a sandbox', '1m 52s']] },
  { k: 'Evidence R-3214', rg: true, n: 'attached to PAY-482' },
  { k: 'Deployed to staging', v: '11:42', n: 'through your pipeline' },
  { k: 'Coverage', s: [10, 11, 11, 13, 14, 14, 16, 18, 19, 21], n: 'payments-api' },
  { k: 'Cost per run', v: '$0.38', n: 'PAY-482, model on auto' },
  { k: 'CVE-2026-1182', v: 'Fixed', n: 'in 31 repositories' },
];
const COLS = [[0, 1, 2, 3], [4, 5, 6, 7], [8, 9, 10], [11, 12, 13], [14, 15, 1, 7], [6, 9, 12, 2]];

function Card({ c }) {
  return (
    <div className={`mc${c.gate ? ' gate' : ''}`}>
      <span className="mc-k">{c.k}</span>
      {c.v && <b className="mc-v">{c.v}</b>}
      {c.gate && <b className="mc-g"><i />{c.gate}</b>}
      {c.s && <svg viewBox="0 0 126 32" className="mc-s"><path d={spark(c.s)} /></svg>}
      {c.bars && <span className="mc-bars">{Array.from({ length: c.bars }, (_, i) => <i key={i} style={{ height: `${40 + ((i * 37) % 60)}%` }} />)}</span>}
      {c.rows && <span className="mc-rows">{c.rows.map(([a, b]) => <span key={a}><span>{a}</span><em>{b}</em></span>)}</span>}
      {c.rg && <span className="mc-rg"><span>Red before</span><span>Green after</span></span>}
      {c.n && <span className="mc-n">{c.n}</span>}
    </div>
  );
}

export default function Mosaic() {
  const ref = useRef(null);
  useLayoutEffect(() => {
    if (REDUCED()) return;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', () => {
      const q = gsap.utils.selector(ref.current);
      const st = { trigger: ref.current, start: 'top bottom', end: 'center center', scrub: 0.6 };
      q('.mz-col').forEach((col, i) => {
        const d = i % 2 ? -1 : 1;
        gsap.fromTo(col, { y: 117 * d }, { y: 5 * d, ease: 'none', scrollTrigger: st });
      });
      gsap.fromTo(q('.mz-track'), { x: 80 }, { x: -80, ease: 'none', scrollTrigger: { ...st, end: 'bottom top' } });
    });
    return () => mm.revert();
  }, []);
  return (
    <section className="mz" ref={ref} aria-labelledby="mz-h">
      <div className="mz-track" aria-hidden="true">
        {COLS.map((col, i) => (
          <div key={i} className={`mz-col${i === 2 || i === 3 ? ' inner' : ''}`}>{col.map((k, j) => <Card key={j} c={CARDS[k]} />)}</div>
        ))}
      </div>
      <div className="mz-center">
        <h2 id="mz-h" data-reveal>Give the factory its first ticket</h2>
        <p data-reveal>Describe the work. Revolte plans it, runs it and brings it back for sign-off.</p>
        <div className="mz-prompt"><Prompt id="cta-prompt" label="Describe the first ticket for Revolte" /></div>
        <a href={DEMO} className="btn btn-s">Book a demo</a>
      </div>
    </section>
  );
}
