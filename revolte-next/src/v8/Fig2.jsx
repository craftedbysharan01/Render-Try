import { useLayoutEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, REDUCE } from '../shared.jsx';
import { PROOF } from './data.js';
import { FigHead } from './parts.jsx';

const SIDE = { repro: 'l', tests: 'r', scan: 'l', parity: 'r', approval: 'l', ticket: 'r' };

/* Fig. 2. One object, the merged pull request, explained by pointing at it. */
export function Fig2() {
  const root = useRef(null), stage = useRef(null);
  const [lines, setLines] = useState([]);
  /* Leader lines are measured from the page: each runs from its label to the exact row it describes. */
  useLayoutEffect(() => {
    const el = stage.current;
    const measure = () => {
      const o = el.getBoundingClientRect();
      if (getComputedStyle(el).getPropertyValue('--leaders').trim() !== '1') { setLines([]); return; }
      setLines(PROOF.map(([k]) => {
        const lab = el.querySelector(`[data-l="${k}"] .pf-k`).getBoundingClientRect();
        const t = el.querySelector(`[data-t="${k}"]`).getBoundingClientRect();
        const left = SIDE[k] === 'l';
        const lx = Math.round(left ? lab.right - o.left + 12 : lab.left - o.left - 12), ly = Math.round(lab.top + lab.height / 2 - o.top) + 0.5;
        const tx = Math.round(left ? t.left - o.left - 10 : t.right - o.left + 10), ty = Math.round(t.top + t.height / 2 - o.top) + 0.5;
        const card = el.querySelector('.pr').getBoundingClientRect();
        const ex = Math.round(left ? card.left - o.left - 28 : card.right - o.left + 28);
        return { k, d: `M${lx} ${ly} H${ex} L${tx} ${ty}`, tx, ty };
      }));
    };
    measure();
    const ro = new ResizeObserver(measure); ro.observe(el);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, []);
  useLayoutEffect(() => {
    if (REDUCE) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({ trigger: stage.current, start: 'top 62%', once: true, onEnter: () => root.current.classList.add('on') });
    }, root);
    return () => ctx.revert();
  }, []);
  const label = ([k, name, text], i) => (
    <li key={k} data-l={k} style={{ '--i': i }}>
      <p className="pf-k"><span>{i + 1}</span>{name}</p>
      <p className="pf-t">{text}</p>
    </li>
  );
  const mark = k => <b className="pr-ix" aria-hidden="true">{PROOF.findIndex(p => p[0] === k) + 1}</b>;
  return (
    <section className={`fig f2${REDUCE ? ' on' : ''}`} id="fig-2" ref={root} aria-labelledby="f2-h">
      <div className="wrap">
        <FigHead n={2} id="f2-h" title="What a run leaves behind">
          A merged pull request with the proof attached. Evidence closes the work, not a claim in a ticket.
        </FigHead>
        <div className="pf" ref={stage}>
          <svg className="pf-lines" aria-hidden="true">
            {lines.map((l, i) => (
              <g key={l.k} style={{ '--i': i }}>
                <path d={l.d} pathLength="1" />
                <circle cx={l.tx} cy={l.ty} r="3" />
              </g>
            ))}
          </svg>
          <ul className="pf-col pf-l">{PROOF.map((p, i) => SIDE[p[0]] === 'l' ? label(p, i) : null)}</ul>
          <article className="pr" aria-label="Pull request 3172, merged">
            <header className="pr-h">
              <p className="pr-repo"><img src="./logos/github.svg" alt="" />acme/payments-api<span className="num">#3172</span></p>
              <p className="pr-state">Merged</p>
              <h3>Make card capture idempotent on retry</h3>
              <p className="pr-meta num">3 files changed, +41 &minus;12, branch fix/pay-482</p>
            </header>
            <ul className="pr-rows">
              <li className="pr-repro">
                <p className="pr-name">{mark('repro')}Reproduction test</p>
                <p className="pr-val">capture_is_idempotent</p>
                <div className="pr-ba" data-t="repro">
                  <span className="fail"><i aria-hidden="true" />fails on main<em>9f2c1a</em></span>
                  <span className="pass"><i aria-hidden="true" />passes on fix<em>4be07d</em></span>
                </div>
              </li>
              <li><p className="pr-name">{mark('tests')}Tests</p><p className="pr-val" data-t="tests">248 passed, 0 failed, 0 skipped</p></li>
              <li><p className="pr-name">{mark('scan')}<span data-t="scan">Security scan</span></p><p className="pr-val">0 findings, re-run after fix</p></li>
              <li><p className="pr-name">{mark('parity')}Ledger parity</p><p className="pr-val" data-t="parity">entries match</p></li>
              <li className="pr-appr"><p className="pr-name">{mark('approval')}<span data-t="approval"><i className="dia" aria-hidden="true" />Approved</span></p><p className="pr-val">Meera Okafor, Platform lead</p></li>
              <li><p className="pr-name">{mark('ticket')}Closes</p><p className="pr-val" data-t="ticket"><img src="./logos/jira.svg" alt="" />PAY-482</p></li>
            </ul>
          </article>
          <ul className="pf-col pf-r">{PROOF.map((p, i) => SIDE[p[0]] === 'r' ? label(p, i) : null)}</ul>
        </div>
      </div>
    </section>
  );
}
