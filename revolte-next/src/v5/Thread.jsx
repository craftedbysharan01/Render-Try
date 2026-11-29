import { useLayoutEffect, useRef, useState } from 'react';
import { ShieldCheck, Check, GitBranch } from '@phosphor-icons/react';
import { gsap, ScrollTrigger, REDUCE, Logo } from '../shared.jsx';
import { LINE } from '../common.jsx';
import { HeadIcon } from './bits.jsx';

const ASK = 'Fix PAY-482. A retried card capture charges the customer twice.';

/* Revolte's sender line, shown once at the start of each run of replies. */
function From() {
  return <div className="t-from" aria-hidden="true"><Logo /></div>;
}

/* The single conversation. Scroll moves it forward; scrolling back takes it back. */
export default function Thread() {
  const root = useRef(null);
  const [stage, setStage] = useState(-1);

  useLayoutEffect(() => {
    const el = root.current;
    const items = [...el.querySelectorAll('.t-item')];
    const marks = [...el.querySelectorAll('[data-stage]')];
    let raf = 0;
    const track = () => {
      raf = 0;
      const line = innerHeight * 0.62;
      let s = -1;
      for (const m of marks) if (m.getBoundingClientRect().top < line) s = Math.max(s, +m.dataset.stage);
      setStage(s);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(track); };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    track();
    const off = () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
    if (REDUCE) return off;

    el.classList.add('mo');

    const ctx = gsap.context(() => {
      /* The engineer's message types itself as it crosses the viewport, and un-types on the way back. */
      const typed = el.querySelector('[data-typed]');
      const out = typed.querySelector('.t-typed-out');
      const n = ASK.length;
      const draw = p => {
        const k = Math.round(p * n);
        out.textContent = ASK.slice(0, k);
        typed.classList.toggle('done', k >= n);
      };
      const st = ScrollTrigger.create({ trigger: typed, start: 'top 88%', end: 'top 52%', onUpdate: s => draw(s.progress), onRefresh: s => draw(s.progress) });
      draw(st.progress);

      items.forEach((it, i) => {
        if (it.hasAttribute('data-typed')) return;
        const prev = items[i - 1];
        const reply = prev && prev.dataset.who === 'me' && it.dataset.who !== 'me';
        const delay = reply ? 0.6 : 0.1;
        const afterTyped = prev && prev.hasAttribute('data-typed');
        const enter = () => {
          it.style.transitionDelay = `${delay}s`;
          it.classList.add('in');
          const c = it.querySelector('[data-count]');
          if (c && !c._done) {
            c._done = true;
            const o = { v: 0 }, to = +c.dataset.count;
            gsap.to(o, { v: to, duration: 1.1, delay: delay + 0.15, ease: 'power3.out', onUpdate: () => { c.textContent = Math.round(o.v).toLocaleString('en-US'); } });
          }
        };
        const leave = () => { it.style.transitionDelay = '0s'; it.classList.remove('in'); };
        ScrollTrigger.create({
          trigger: afterTyped ? typed : it,
          start: afterTyped ? 'top 52%' : 'top 86%',
          onEnter: enter, onLeaveBack: leave,
        });
      });
    }, el);
    return () => { ctx.revert(); off(); el.classList.remove('mo'); };
  }, []);

  const jump = i => {
    const m = root.current.querySelector(`[data-stage="${i}"]`);
    if (!m) return;
    const y = m.getBoundingClientRect().top + scrollY - innerHeight * 0.42;
    scrollTo({ top: y, behavior: REDUCE ? 'auto' : 'smooth' });
  };

  const cur = Math.max(stage, 0);
  return (
    <section className="sec thread" id="thread" ref={root} aria-labelledby="thread-h">
      <div className="wrap">
        <header className="sec-head">
          <h2 id="thread-h">From a ticket <HeadIcon src="i-ticket.png" /> to production <HeadIcon src="i-box.png" /> in one thread</h2>
          <p>Scroll to move the conversation forward. Revolte does the work, and stops once for a person to sign off.</p>
        </header>
      </div>

      <div className="t-grid">
        <nav className="t-index" aria-label="Lifecycle stages">
          <ol>
            {LINE.map(([name, , out], i) => (
              <li key={name} className={i === stage ? 'on' : i < stage ? 'past' : ''} data-gate={i === 5 ? '' : undefined}>
                <button type="button" onClick={() => jump(i)} aria-current={i === stage ? 'step' : undefined}>
                  <span className="ti-n">{name}</span>
                  <span className="ti-o"><span>{out}</span></span>
                </button>
              </li>
            ))}
          </ol>
        </nav>

        <div className="t-chip" aria-hidden="true" data-gate={cur === 5 ? '' : undefined}>
          <i />{LINE[cur][0]}<span>{cur + 1} of 8</span>
        </div>

        <ol className="t-col" aria-label="Conversation between an engineer and Revolte">
          {/* Intake */}
          <li className="t-item me" data-who="me" data-typed="" data-stage="0">
            <div className="t-bub">
              <span className="sr">{ASK}</span>
              <span className="t-typed" aria-hidden="true">
                <span className="t-typed-ghost">{ASK}</span>
                <span className="t-typed-live"><span className="t-typed-out">{ASK}</span><i className="caret" /></span>
              </span>
              <span className="t-tick"><img src="./img/i-ticket.png" alt="" />PAY-482</span>
            </div>
          </li>

          {/* Plan */}
          <li className="t-item rv" data-who="rv" data-stage="1">
            <From />
            <p className="t-say">Read PAY-482 and <b className="num" data-count="2184">2,184</b> files in payments-api.</p>
            <div className="t-src">
              <span><img src="./logos/jira.svg" alt="" />Jira, PAY-482</span>
              <span><img src="./logos/github.svg" alt="" className="inv" />GitHub, acme/payments-api</span>
            </div>
          </li>

          <li className="t-item rv" data-who="rv" data-stage="1">
            <div className="card plan">
              <div className="card-h"><span>Plan</span><em>4 steps</em></div>
              <ol>
                <li><span className="tk"><Check size={11} weight="bold" /></span>Reproduce the double charge with a failing test</li>
                <li><span className="tk"><Check size={11} weight="bold" /></span>Key each capture by order and attempt, so a retry returns the first result</li>
                <li><span className="tk"><Check size={11} weight="bold" /></span>Re-scan the change for vulnerabilities and secrets</li>
                <li><span className="tk"><Check size={11} weight="bold" /></span>Stop for sign-off from the payments owner</li>
              </ol>
            </div>
          </li>

          <li className="t-item rv" data-who="rv" data-stage="1">
            <div className="card qcard">
              <p className="ask-q">How should a retried capture behave?</p>
              <p className="ask-why">The fix depends on this. Gateways retry on timeouts, so it will happen.</p>
              <ul>
                <li className="rec"><span className="rd" />Return the first capture&rsquo;s result<em>Recommended</em></li>
                <li><span className="rd" />Reject the retry with an error</li>
                <li><span className="rd" />Capture again, then refund the duplicate</li>
              </ul>
            </div>
          </li>

          <li className="t-item me" data-who="me" data-stage="1">
            <div className="t-bub">Return the first result. Never charge twice.</div>
          </li>

          {/* Build and test */}
          <li className="t-item rv" data-who="rv" data-stage="2">
            <From />
            <div className="card diff">
              <div className="card-h"><span className="mono"><GitBranch size={13} />src/capture.ts</span><em className="mono">+3 -1</em></div>
              <pre className="mono" aria-label="Code change in src/capture.ts">
                <span className="ln ctx">{'  async function capture(order, attempt) {'}</span>
                <span className="ln del">{'-   return gateway.capture(order.amount)'}</span>
                <span className="ln add">{'+   const key = `${order.id}:${attempt.id}`'}</span>
                <span className="ln add">{'+   const first = await captures.find(key)'}</span>
                <span className="ln add">{'+   return first ?? gateway.capture(order.amount, { key })'}</span>
                <span className="ln ctx">{'  }'}</span>
              </pre>
              <div className="test" data-stage="3">
                <img src="./img/i-flask.png" alt="" />
                <div>
                  <b>Failing test now passes</b>
                  <span className="mono">retried capture charges once</span>
                </div>
                <span className="state"><span className="fail">Failing</span><span className="pass"><Check size={11} weight="bold" />Passing</span></span>
              </div>
            </div>
          </li>

          {/* Secure */}
          <li className="t-item rv" data-who="rv" data-stage="4">
            <p className="t-say t-line"><ShieldCheck size={18} weight="regular" />Re-scan clean. No new vulnerabilities and no secrets in the change.</p>
          </li>

          {/* Sign-off */}
          <li className="t-item rv gate-item" data-who="rv" data-stage="5">
            <div className="card gate">
              <div className="gate-h">
                <img src="./img/i-seal.png" alt="" />
                <div>
                  <p className="gate-t"><span className="st-wait">Waiting for sign-off</span><span className="st-ok">Signed off</span></p>
                  <p className="gate-who">Meera Oduya, payments lead, decides before anything merges.</p>
                </div>
              </div>
              <dl>
                <div><dt>Diff</dt><dd>1 file, 3 lines added, 1 removed</dd></div>
                <div><dt>Tests</dt><dd>Red on main, green on the branch, 214 others passing</dd></div>
                <div><dt>Scan</dt><dd>Clean, no secrets</dd></div>
              </dl>
              <div className="gate-acts" aria-hidden="true">
                <span className="g-ok">Approve</span>
                <span className="g-back">Send back</span>
              </div>
            </div>
          </li>

          <li className="t-item sys approved" data-who="sys" data-stage="5">
            <p><Check size={14} weight="bold" />Approved by Meera O. <span className="mono">14:32</span></p>
          </li>

          {/* Ship */}
          <li className="t-item rv" data-who="rv" data-stage="6">
            <From />
            <p className="t-say t-line"><img className="t-ico" src="./img/i-box.png" alt="" />Merged and deployed to staging through your pipeline.</p>
          </li>

          {/* Evidence */}
          <li className="t-item rv" data-who="rv" data-stage="7">
            <div className="record">
              <p className="rec-t">PAY-482 closed on evidence</p>
              <dl>
                <div><dt>Before</dt><dd>Test failing on main</dd></div>
                <div><dt>After</dt><dd>Passing on the branch</dd></div>
                <div><dt>Re-scan</dt><dd>Clean</dd></div>
                <div><dt>Signed off</dt><dd>Meera Oduya</dd></div>
                <div><dt>Deployed</dt><dd>Staging, build 1.42.0</dd></div>
              </dl>
              <p className="rec-f">Record filed to the Jira ticket.</p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
