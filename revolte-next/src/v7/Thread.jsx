import { useLayoutEffect, useRef } from 'react';
import { gsap, ScrollTrigger, REDUCE } from '../shared.jsx';
import { Words } from './util.jsx';

const SPEC = [
  ['Run', 'R-3214'],
  ['Ticket', 'PAY-482'],
  ['Repository', 'acme/payments'],
  ['Workflow', 'Jira bug to fix'],
  ['Sandbox', 'sbx-eu-west-2, scoped'],
  ['Approver', 'Meera Okafor'],
];

/* The run as one thread: request, plan, one question, diff, sign-off, evidence. Each entry lights as it reaches the reading line. */
export function Thread() {
  const root = useRef(null);
  useLayoutEffect(() => {
    const el = root.current;
    const items = el.querySelectorAll('.th-e');
    if (REDUCE) { items.forEach(i => i.classList.add('on')); return; }
    const ctx = gsap.context(() => {
      items.forEach(it => ScrollTrigger.create({ trigger: it, start: 'top 72%', onEnter: () => it.classList.add('on'), onLeaveBack: () => it.classList.remove('on') }));
      gsap.fromTo('.th-rail i', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.th-list', start: 'top 72%', end: 'bottom 72%', scrub: true } });
    }, el);
    return () => ctx.revert();
  }, []);
  return (
    <section className="th" ref={root} aria-labelledby="th-h">
      <div className="th-side">
        <Words text="One request, one thread" id="th-h" />
        <p className="th-lead">An engineer asks in plain words. Revolte answers with a plan, asks the one question that matters, does the work in a sandbox and waits for a person.</p>
        <dl className="spec">
          {SPEC.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
      </div>
      <div className="th-wrap">
      <span className="th-rail" aria-hidden="true"><i /></span>
      <ol className="th-list" aria-label="Run R-3214, as a thread">
        <li className="th-e th-ask">
          <p className="th-who"><b>Arjun Rao</b><span>Payments engineer</span><time>09:12</time></p>
          <p className="th-msg">Fix PAY-482. A retried card capture charges the customer twice.</p>
        </li>
        <li className="th-e">
          <p className="th-who"><b>Revolte</b><span>Plan</span><time>09:13</time></p>
          <ol className="th-plan">
            <li><span>Read the ticket and 2,184 files in acme/payments</span><em>done</em></li>
            <li><span>Reproduce the double charge with a failing test</span><em>done</em></li>
            <li><span>Add an idempotency key to the capture retry</span><em>done</em></li>
            <li><span>Run tests, security re-scan and parity check</span><em>done</em></li>
          </ol>
        </li>
        <li className="th-e">
          <p className="th-who"><b>Revolte</b><span>One question</span><time>09:14</time></p>
          <p className="th-msg">Should a retry reuse the original idempotency key, or should the gateway deduplicate?</p>
          <p className="th-reply"><b>Arjun</b> Reuse the key. Gateway deduplication is off in the EU region.</p>
        </li>
        <li className="th-e">
          <p className="th-who"><b>Revolte</b><span>Change</span><time>09:31</time></p>
          <div className="th-diff">
            <p className="th-diff-h"><span>src/payments/capture.ts</span><span><ins>+42</ins> <del>−9</del> across 3 files<span className="sr"> (42 lines added, 9 removed)</span></span></p>
            <pre tabIndex={0}><code><span className="d">- const res = await gateway.capture(intent.id)</span>{'\n'}<span className="a">+ const res = await retry(() =&gt;</span>{'\n'}<span className="a">+   gateway.capture(intent.id, {'{'} idempotencyKey {'}'}))</span></code></pre>
          </div>
        </li>
        <li className="th-e th-gate">
          <p className="th-who"><b>Sign-off</b><span>Named approver</span><time>09:40</time></p>
          <p className="th-g"><i aria-hidden="true" /><span className="th-g-txt"><span className="th-g-wait" aria-hidden="true">Waiting for Meera Okafor, Platform lead</span><span className="th-g-ok">Approved by Meera Okafor, Platform lead</span></span></p>
        </li>
        <li className="th-e th-ev">
          <p className="th-who"><b>Evidence</b><span>Recorded on exit</span><time>09:41</time></p>
          <p className="th-msg">Red on main, green on the branch. 248 tests passed, clean re-scan. Pull request #3172 merged and PAY-482 closed on the record.</p>
        </li>
      </ol>
      </div>
    </section>
  );
}
