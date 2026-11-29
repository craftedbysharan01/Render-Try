import { useLayoutEffect, useRef, useState } from 'react';
import { gsap, REDUCE } from '../shared.jsx';
import { Words } from './util.jsx';

/* The run as one thread: an engineer asks, Revolte replies with plan, question, diff, sign-off and evidence.
   Desktop pins the section and lets scroll advance the thread; mobile and reduced motion show it whole. */
const STEPS = 6;

function Msg({ i, step, who, time, me, children, className = '' }) {
  return (
    <li className={`th-m${me ? ' me' : ''} ${className}${i <= step ? ' in' : ''}`}>
      <p className="th-who"><b>{who}</b><span className="mono">{time}</span></p>
      <div className="th-body">{children}</div>
    </li>
  );
}

export function Thread() {
  const root = useRef(null);
  const [step, setStep] = useState(REDUCE ? STEPS : 1);
  const win = useRef(null), list = useRef(null);
  /* Keep the newest message in view, like a chat: slide the list up when it outgrows the window. */
  useLayoutEffect(() => {
    const w = win.current, l = list.current;
    if (!w || !l) return;
    const ins = l.querySelectorAll('.th-m.in');
    const last = ins[ins.length - 1];
    if (!last) { l.style.transform = ''; return; }
    const over = last.offsetTop + last.offsetHeight + 24 - w.clientHeight;
    l.style.transform = over > 0 ? `translateY(${-over}px)` : '';
  }, [step]);
  useLayoutEffect(() => {
    if (REDUCE) return;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', () => {
      setStep(1);
      const st = gsap.timeline({ scrollTrigger: {
        trigger: root.current.querySelector('.th-pin'), start: 'top top', end: '+=170%', pin: true, anticipatePin: 1,
        onUpdate: s => setStep(Math.min(STEPS, 1 + Math.floor(s.progress * (STEPS - 0.4)))),
      } });
      return () => st.kill();
    });
    mm.add('(max-width: 899px)', () => { setStep(STEPS); });
    return () => mm.revert();
  }, []);
  return (
    <section className="th" ref={root} aria-labelledby="th-h">
      <div className="th-pin">
        <div className="th-side">
          <Words text="One request, / one *thread*" id="th-h" />
          <p>Ask in plain words. Revolte answers with a plan, asks the one question that changes the work, and stops before anything merges.</p>
          <ol className="th-key" aria-hidden="true">
            {['Request', 'Plan', 'Question', 'Change', 'Sign-off', 'Evidence'].map((s, i) => (
              <li key={s} className={i <= step ? 'on' : ''}><i className={i === 4 ? 'gate' : ''} />{s}</li>
            ))}
          </ol>
        </div>
        <div className="th-card">
          <div className="th-bar"><span className="mono">PAY-482</span><span>acme/payments</span></div>
          <div className="th-win" ref={win}><ul className="th-list" ref={list}>
            <Msg i={0} step={step} who="Arjun Rao" time="09:12" me>
              <p>Fix PAY-482. A retried card capture charges the customer twice.</p>
            </Msg>
            <Msg i={1} step={step} who="Revolte" time="09:14">
              <p>Read the ticket and 2,184 files. Here is the plan:</p>
              <ol className="th-plan">
                <li>Reproduce it with a failing test</li>
                <li>Add an idempotency key to the capture retry</li>
                <li>Test and re-scan in a fresh sandbox</li>
                <li>Stop for a named approver</li>
              </ol>
            </Msg>
            <Msg i={2} step={step} who="Revolte" time="09:15" className="q">
              <p>One question first: should a retry reuse the key for 24 hours, or for the life of the payment intent?</p>
              <p className="th-reply"><b>Arjun</b> For the life of the intent.</p>
            </Msg>
            <Msg i={3} step={step} who="Revolte" time="09:38">
              <div className="th-diff mono">
                <p><span>capture.ts</span><em className="add">+14</em><em className="del">-3</em></p>
                <p><span>capture.test.ts</span><em className="add">+38</em><em className="del">-0</em></p>
              </div>
              <p className="th-note">248 tests pass. The new test fails on main and passes on this branch.</p>
            </Msg>
            <Msg i={4} step={step} who="Meera Okafor" time="09:40" className="gate">
              <p><span className="th-gate"><i />Approved</span>Platform lead, named approver for payments</p>
            </Msg>
            <Msg i={5} step={step} who="Revolte" time="10:02" className="ev">
              <p>Merged as PR #3172 and deployed to staging. PAY-482 closed with the evidence attached: red before, green after, clean re-scan.</p>
            </Msg>
          </ul></div>
        </div>
      </div>
    </section>
  );
}
